var ti=Object.defineProperty;var si=(i,e,t)=>e in i?ti(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var h=(i,e,t)=>si(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const m={EMPTY:0,WALL:1,FEED:2,CRYSTAL:3,MESH:4,REPLICATOR:5,HEATER:6},Jt={0:"Empty",1:"Wall",2:"Feed",3:"Crystal",4:"Mesh",5:"Replicator",6:"Heater"},ke={CRYSTAL_MELT:.72,CRYSTAL_GROW_MAX:.55,MESH_BURN:.8,MESH_REPAIR_MAX:.6,REPL_KILL_BASE:.45,REPL_KILL_STEP:.12},et=i=>i&7,st=i=>i>>3&3,Ve=i=>i>>5&7,ii=i=>50+Ve(i)*25,oi=i=>500+Ve(i)*60,ai=i=>ke.REPL_KILL_BASE+st(i)*ke.REPL_KILL_STEP,he=[1,1,0,-1,-1,-1,0,1],ue=[0,1,1,1,0,-1,-1,-1],Ls=[[0,2,4,6],[1,3,5,7],[0,1,3,4,5,7],[0,1,2,3,4,5,6,7]];function ri(i){const e=new Uint32Array(4);let t=i>>>0;for(let o=0;o<4;o++){t=t+2654435769>>>0;let s=t;s=Math.imul(s^s>>>16,2246822507)>>>0,s=Math.imul(s^s>>>13,3266489909)>>>0,e[o]=(s^s>>>16)>>>0}return(e[0]|e[1]|e[2]|e[3])===0&&(e[0]=1),e}function Gt(i){const e=Math.imul(es(Math.imul(i[1],5),7),9)>>>0,t=i[1]<<9;return i[2]^=i[0],i[3]^=i[1],i[1]^=i[2],i[0]^=i[3],i[2]^=t,i[3]=es(i[3],11),e}function es(i,e){return(i<<e|i>>>32-e)>>>0}function re(i,e){return(Gt(i)>>>16)*e>>>16}function Le(i,e){return Gt(i)>>>16<e}function tt(i,e){if(e.k==="param"){ni(i,e.key,e.value);return}const t=Math.max(0,Math.min(8,e.r|0)),o=t*t+t,s=e.x|0,a=e.y|0;for(let r=-t;r<=t;r++)for(let n=-t;n<=t;n++){if(n*n+r*r>o)continue;const c=s+n,l=a+r;c<0||l<0||c>=i.w||l>=i.h||ci(i,e,l*i.w+c)}}function ni(i,e,t){const o=i.params;e==="gx"||e==="gy"?o[e]=t>0?1:t<0?-1:0:e==="mutation"?o.mutation=Math.max(0,Math.min(1e3,Math.round(t))):e==="ambient"&&(o.ambient=Math.max(0,Math.min(1,Math.fround(t))))}function ts(i,e){i.type[e]=m.EMPTY,i.energy[e]=0,i.gene[e]=0,i.age[e]=0}function le(i,e,t,o=0){i.type[e]=t,i.gene[e]=o&255,i.age[e]=0,i.energy[e]=t===m.MESH?60:t===m.REPLICATOR?40:0,i.blue[e]=t===m.MESH?m.MESH:0}function ci(i,e,t){switch(e.tool){case"draw":{const o=e.mat??m.FEED,s=i.type[t];o===m.FEED?s===m.EMPTY&&Le(i.rng,32768)&&le(i,t,o):(s===m.EMPTY||s===m.FEED||o===m.WALL||o===m.HEATER)&&le(i,t,o,e.gene??0);break}case"erase":ts(i,t),i.blue[t]=0;break;case"cut":i.type[t]!==m.WALL&&i.type[t]!==m.HEATER&&ts(i,t);break;case"heat":i.temp[t]=Math.min(1,i.temp[t]+.35);break;case"cool":i.temp[t]=Math.max(0,i.temp[t]-.35);break;case"push":{const o=Math.sign(e.dx??0),s=Math.sign(e.dy??0);i.fx[t]=o*6,i.fy[t]=s*6;break}}}const li=.2,hi=.0015,ui=40,fi=220,ss=30;function Yt(i){di(i),pi(i),mi(i),i.tick++}function di(i){const{w:e,h:t,temp:o,tempB:s,type:a}=i,r=i.params.ambient;for(let n=0;n<t;n++){const c=n*e;for(let l=0;l<e;l++){const u=c+l;if(a[u]===m.HEATER){s[u]=1;continue}const f=o[u],d=l>0?o[u-1]:f,v=l<e-1?o[u+1]:f,g=n>0?o[u-e]:f,x=n<t-1?o[u+e]:f;let p=f+li*((d+v+g+x)*.25-f);p+=hi*(r-p),s[u]=p<0?0:p>1?1:p}}i.temp.set(s)}function mi(i){const{fx:e,fy:t,n:o}=i;for(let s=0;s<o;s++){const a=e[s];a!==0&&(e[s]=a>0?a-1:a+1);const r=t[s];r!==0&&(t[s]=r>0?r-1:r+1)}}function pi(i){const e=i.w,t=i.h,o=i.type,s=i.stamp,a=i.tick+1>>>0,r=i.params.gy,n=(i.tick&1)===0,c=r>0||r===0&&(i.tick&2)===0;for(let l=0;l<t;l++){const u=c?t-1-l:l;for(let f=0;f<e;f++){const d=n?f:e-1-f,v=u*e+d;if(s[v]===a)continue;switch(o[v]){case m.FEED:$t(i,d,u,v,a);break;case m.CRYSTAL:vi(i,d,u,v,a);break;case m.MESH:gi(i,d,u,v,a);break;case m.REPLICATOR:bi(i,d,u,v,a);break}}}}function Ke(i,e,t,o){i.type[t]=i.type[e],i.energy[t]=i.energy[e],i.gene[t]=i.gene[e],i.age[t]=i.age[e],i.type[e]=m.EMPTY,i.energy[e]=0,i.gene[e]=0,i.age[e]=0,i.stamp[t]=o}function Ze(i,e,t){return e>=0&&t>=0&&e<i.w&&t<i.h&&i.type[t*i.w+e]===m.EMPTY}function $t(i,e,t,o,s){let a=i.fx[o],r=i.fy[o];if(a=a>0?1:a<0?-1:0,r=r>0?1:r<0?-1:0,a===0&&r===0&&(a=i.params.gx,r=i.params.gy),a===0&&r===0){if(!Le(i.rng,16384))return!1;const f=re(i.rng,4)*2;return a=he[f],r=ue[f],Ze(i,e+a,t+r)?(Ke(i,o,(t+r)*i.w+e+a,s),!0):!1}if(Ze(i,e+a,t+r))return Ke(i,o,(t+r)*i.w+e+a,s),!0;let n,c,l,u;if(a===0||r===0?(n=a===0?-1:a,c=r===0?-1:r,l=a===0?1:a,u=r===0?1:r):(n=a,c=0,l=0,u=r),Gt(i.rng)&1){const f=n,d=c;n=l,c=u,l=f,u=d}return Ze(i,e+n,t+c)?(Ke(i,o,(t+c)*i.w+e+n,s),!0):Ze(i,e+l,t+u)?(Ke(i,o,(t+u)*i.w+e+l,s),!0):!1}function vi(i,e,t,o,s){const a=i.temp[o];if(a>ke.CRYSTAL_MELT){i.type[o]=m.FEED,i.energy[o]=0,i.stamp[o]=s;return}if(a>ke.CRYSTAL_GROW_MAX)return;const r=Math.floor((ke.CRYSTAL_GROW_MAX-a)*4e4);if(!Le(i.rng,r))return;const n=Ls[i.gene[o]&3],c=n[re(i.rng,n.length)],l=e+he[c],u=t+ue[c];if(l<0||u<0||l>=i.w||u>=i.h)return;const f=u*i.w+l;i.type[f]===m.FEED&&(i.type[f]=m.CRYSTAL,i.gene[f]=i.gene[o],i.energy[f]=0,i.age[f]=0,i.stamp[f]=s)}function gi(i,e,t,o,s){const a=i.w;if(i.temp[o]>ke.MESH_BURN){i.type[o]=m.FEED,i.energy[o]=0,i.stamp[o]=s;return}let r=0;for(let d=0;d<8;d+=2){const v=e+he[d],g=t+ue[d];if(v<0||g<0||v>=a||g>=i.h)continue;const x=i.type[g*a+v];(x===m.MESH||x===m.WALL)&&r++}if(r===0){i.blue[o]=0,$t(i,e,t,o,s);return}const n=re(i.rng,4)*2,c=e+he[n],l=t+ue[n];if(c<0||l<0||c>=a||l>=i.h)return;const u=l*a+c,f=i.type[u];if(f===m.FEED&&i.energy[o]<fi)i.type[u]=m.EMPTY,i.energy[o]=Math.min(255,i.energy[o]+ui),i.stamp[u]=s;else if(f===m.MESH){const d=i.energy[o]+i.energy[u],v=d>>1;i.energy[o]=v,i.energy[u]=d-v}else f===m.EMPTY&&i.blue[u]===m.MESH&&i.energy[o]>=ss&&i.temp[u]<ke.MESH_REPAIR_MAX&&(i.type[u]=m.MESH,i.energy[o]-=ss,i.energy[u]=0,i.gene[u]=0,i.age[u]=0,i.stamp[u]=s)}function bi(i,e,t,o,s){const a=i.w,r=i.gene[o],n=i.age[o]+1;if(i.age[o]=n>65535?65535:n,i.temp[o]>ai(r)||n>oi(r)){i.type[o]=m.FEED,i.energy[o]=0,i.gene[o]=0,i.age[o]=0,i.stamp[o]=s;return}if((n&1)===0){const f=3-st(r),d=i.energy[o]+f;i.energy[o]=d>255?255:d}if(i.energy[o]>=ii(r)){const f=et(r),d=Le(i.rng,32768)?f:re(i.rng,8);for(let v=0;v<8;v++){const g=d+v&7,x=e+he[g],p=t+ue[g];if(x<0||p<0||x>=a||p>=i.h)continue;const b=p*a+x;if(i.type[b]!==m.FEED)continue;let y=r;i.params.mutation>0&&re(i.rng,1e3)<i.params.mutation&&(y=r^1<<re(i.rng,8));const A=i.energy[o]>>1;i.type[b]=m.REPLICATOR,i.gene[b]=y,i.energy[b]=A,i.age[b]=0,i.energy[o]-=A,i.stamp[b]=s,i.stamp[o]=s;return}}if(i.fx[o]!==0||i.fy[o]!==0){$t(i,e,t,o,s);return}if(!Le(i.rng,16384))return;const c=Le(i.rng,32768)?et(r):re(i.rng,8),l=e+he[c],u=t+ue[c];Ze(i,l,u)&&Ke(i,o,u*a+l,s)}const yi=128,Fs=176;function Cs(){return{gx:0,gy:1,mutation:10,ambient:.2}}function Ds(i,e=yi,t=Fs,o=Cs()){const s=e*t,a={w:e,h:t,n:s,tick:0,type:new Uint8Array(s),energy:new Uint8Array(s),gene:new Uint8Array(s),age:new Uint16Array(s),blue:new Uint8Array(s),temp:new Float32Array(s),fx:new Int8Array(s),fy:new Int8Array(s),rng:ri(i),params:{...o},tempB:new Float32Array(s),stamp:new Uint32Array(s)};return a.temp.fill(o.ambient),a}function vt(i){return{w:i.w,h:i.h,n:i.n,tick:i.tick,type:i.type.slice(),energy:i.energy.slice(),gene:i.gene.slice(),age:i.age.slice(),blue:i.blue.slice(),temp:i.temp.slice(),fx:i.fx.slice(),fy:i.fy.slice(),rng:i.rng.slice(),params:{...i.params},tempB:new Float32Array(i.n),stamp:new Uint32Array(i.n)}}function Ps(i,e){i.tick=e.tick,i.type.set(e.type),i.energy.set(e.energy),i.gene.set(e.gene),i.age.set(e.age),i.blue.set(e.blue),i.temp.set(e.temp),i.fx.set(e.fx),i.fy.set(e.fy),i.rng.set(e.rng),i.params={...e.params},i.stamp.fill(0)}function xi(i,e){let t=0;const o=i.type;for(let s=0;s<i.n;s++)o[s]===e&&t++;return t}const Ie=i=>Math.round(Fs*i),nt={bridgeDeckY:Ie(.6),fireLatticeTop:Ie(.2),fireLatticeBottom:Ie(.76),fireFloorY:Ie(.9)};function wi(i){for(let e=0;e<i.w;e++)le(i,e,m.WALL),le(i,(i.h-1)*i.w+e,m.WALL);for(let e=0;e<i.h;e++)le(i,e*i.w,m.WALL),le(i,e*i.w+i.w-1,m.WALL)}function ne(i,e,t,o,s,a,r=0){for(let n=t;n<=s;n++)for(let c=e;c<=o;c++)c>=0&&n>=0&&c<i.w&&n<i.h&&le(i,n*i.w+c,a,r)}function Te(i,e,t,o,s,a,r){for(let n=t;n<=s;n++)for(let c=e;c<=o;c++){const l=n*i.w+c;i.type[l]===m.EMPTY&&Le(i.rng,r)&&le(i,l,a)}}function Ne(i,e){const t=Ds(i,void 0,void 0,{...Cs(),...e});return wi(t),t}const mt=[{id:"crystal-garden",name:"Crystal Garden",blurb:"Seeds capture drifting feed and grow lattices.",hint:"Draw crystal seeds or heat a branch to melt it.",build(i){const e=Ne(i,{gx:0,gy:0,ambient:.15});Te(e,1,1,e.w-2,e.h-2,m.FEED,Math.floor(65536*.28));for(let t=0;t<6;t++){const o=12+re(e.rng,e.w-24),s=20+re(e.rng,e.h-40);le(e,s*e.w+o,m.CRYSTAL,t&3)}return e}},{id:"healing-bridge",name:"Self-Healing Bridge",blurb:"Bonded mesh stores feed and rebuilds missing cells.",hint:"Use Cut on the bridge and watch it regrow.",build(i){const e=Ne(i,{gx:0,gy:1,ambient:.2}),t=nt.bridgeDeckY;ne(e,1,t,14,e.h-2,m.WALL),ne(e,e.w-15,t,e.w-2,e.h-2,m.WALL),ne(e,15,t-4,e.w-16,t+1,m.MESH);for(let o=20;o<e.w-20;o+=12)ne(e,o,t-14,o+1,t-5,m.MESH);return ne(e,15,t-16,e.w-16,t-15,m.MESH),Te(e,16,12,e.w-17,t-40,m.FEED,Math.floor(65536*.4)),e}},{id:"fire-lattice",name:"Fire Lattice",blurb:"Heat burns mesh to debris; it rebuilds once it cools.",hint:"Heat the lattice, or erase the heater to let it heal.",build(i){const e=Ne(i,{gx:0,gy:1,ambient:.2}),t=nt.fireLatticeTop,o=nt.fireLatticeBottom,s=nt.fireFloorY;for(let a=t;a<=o;a+=10)ne(e,10,a,e.w-11,a+1,m.MESH);for(let a=10;a<=e.w-11;a+=12)ne(e,a,t,a+1,o+1,m.MESH);return ne(e,1,s,e.w-2,e.h-2,m.WALL),Te(e,2,o+8,e.w-3,s-1,m.FEED,Math.floor(65536*.6)),Te(e,2,3,e.w-3,t-6,m.FEED,Math.floor(65536*.3)),ne(e,58,s-4,69,s-1,m.HEATER),e}},{id:"replicator-soup",name:"Replicator Soup",blurb:"Replicators copy their genome into feed, with mutation.",hint:"Colours are lineages. Raise mutation in the menu.",build(i){const e=Ne(i,{gx:0,gy:0,ambient:.2,mutation:25});Te(e,1,1,e.w-2,e.h-2,m.FEED,Math.floor(65536*.33));for(let t=0;t<8;t++){const o=8+re(e.rng,e.w-16),s=8+re(e.rng,e.h-16);le(e,s*e.w+o,m.REPLICATOR,t*37&231)}return e}},{id:"avalanche",name:"Avalanche",blurb:"Loose matter under gravity, deflected by shelves.",hint:"Push matter around or change gravity in the menu.",build(i){const e=Ne(i,{gx:0,gy:1,ambient:.2});Te(e,20,3,e.w-21,Ie(.3),m.FEED,Math.floor(65536*.7));for(let t=0;t<6;t++){const o=Ie(.36)+t*16,s=t%2===0;for(let a=0;a<50;a++){const r=s?8+a:e.w-9-a;ne(e,r,o+(a>>2),r,o+(a>>2),m.WALL)}}return ne(e,40,e.h-12,87,e.h-10,m.MESH),e}},{id:"selection-pressure",name:"Selection Pressure",blurb:"A hot zone lets only heat-tolerant lineages survive.",hint:"Watch new colours take the warm side over time.",build(i){const e=Ne(i,{gx:0,gy:0,ambient:.2,mutation:60});ne(e,1,1,2,e.h-2,m.HEATER);for(const t of[18,34,50])for(let o=3;o<e.h-3;o+=5)le(e,o*e.w+t,m.HEATER);Te(e,3,1,e.w-2,e.h-2,m.FEED,Math.floor(65536*.35));for(let t=0;t<10;t++){const o=70+re(e.rng,50),s=10+re(e.rng,e.h-20);le(e,s*e.w+o,m.REPLICATOR,2|(t&1)<<6)}for(let t=0;t<e.h;t++)for(let o=0;o<e.w;o++){const s=.2+.75*Math.max(0,1-o/64);e.temp[t*e.w+o]=Math.fround(s)}return e}}];function xe(i){const e=mt.find(t=>t.id===i);if(!e)throw new Error(`Unknown experiment: ${i}`);return e}function fe(i,e){for(let t=0;t<e.length;t++)i^=e[t],i=Math.imul(i,16777619);return i>>>0}const de=i=>new Uint8Array(i.buffer,i.byteOffset,i.byteLength);function it(i){let e=2166136261;e=fe(e,de(i.type)),e=fe(e,de(i.energy)),e=fe(e,de(i.gene)),e=fe(e,de(i.age)),e=fe(e,de(i.blue)),e=fe(e,de(i.temp)),e=fe(e,de(i.fx)),e=fe(e,de(i.fy)),e=fe(e,de(i.rng));const t=i.params,o=new Float64Array([i.tick,i.w,i.h,t.gx,t.gy,t.mutation,t.ambient]);return e=fe(e,de(o)),e.toString(16).padStart(8,"0")}class Je{constructor(e,t){h(this,"world");h(this,"base");h(this,"log",[]);h(this,"experimentId");h(this,"seed");h(this,"pending",[]);this.experimentId=e,this.seed=t,this.world=xe(e).build(t),this.base=vt(this.world)}static fromWorlds(e,t,o,s,a){const r=Object.create(Je.prototype);return r.experimentId=e,r.seed=t,r.world=o,r.base=s,r.log=a.slice(),r.pending=[],r}reset(e=this.experimentId,t=this.seed){this.experimentId=e,this.seed=t,this.world=xe(e).build(t),this.base=vt(this.world),this.log=[],this.pending=[]}queue(e){this.pending.push({...e,t:this.world.tick})}flush(){if(this.pending.length!==0){for(const e of this.pending)e.t=this.world.tick,tt(this.world,e),this.log.push(e);this.pending.length=0}}tick(){this.flush(),Yt(this.world)}hash(){return it(this.world)}replay(e=this.world.tick){return Bs(this.base,this.log,e)}}function Bs(i,e,t){const o=vt(i);Ps(o,i);let s=0;for(;s<e.length&&e[s].t<o.tick;)s++;for(;o.tick<t;){for(;s<e.length&&e[s].t===o.tick;)tt(o,e[s++]);Yt(o)}for(;s<e.length&&e[s].t===o.tick;)tt(o,e[s++]);return o}const Ns="morph-save",Ft=1;function ve(i){const e=new Uint8Array(i.buffer,i.byteOffset,i.byteLength);let t="";const o=32768;for(let s=0;s<e.length;s+=o)t+=String.fromCharCode.apply(null,e.subarray(s,s+o));return btoa(t)}function Ei(i){const e=atob(i),t=new Uint8Array(e.length);for(let o=0;o<e.length;o++)t[o]=e.charCodeAt(o);return t}function ge(i,e,t){const o=Ei(e);if(o.byteLength!==i.byteLength)throw new Error(`Save is corrupt: ${t} has wrong size`);new Uint8Array(i.buffer,i.byteOffset,i.byteLength).set(o)}function is(i){return{w:i.w,h:i.h,tick:i.tick,params:{...i.params},rng:ve(i.rng),type:ve(i.type),energy:ve(i.energy),gene:ve(i.gene),age:ve(i.age),blue:ve(i.blue),temp:ve(i.temp),fx:ve(i.fx),fy:ve(i.fy)}}function os(i){if(!(i.w>0&&i.h>0&&i.w*i.h<=1<<20))throw new Error("Save is corrupt: bad grid size");const e=Ds(0,i.w,i.h,i.params);return e.tick=i.tick,ge(e.rng,i.rng,"rng"),ge(e.type,i.type,"type"),ge(e.energy,i.energy,"energy"),ge(e.gene,i.gene,"gene"),ge(e.age,i.age,"age"),ge(e.blue,i.blue,"blue"),ge(e.temp,i.temp,"temp"),ge(e.fx,i.fx,"fx"),ge(e.fy,i.fy,"fy"),e}function _i(i,e,t,o,s,a){return{format:Ns,version:1,name:i,createdAt:new Date().toISOString(),experimentId:e,seed:t,hash:it(o),current:is(o),base:is(s),log:a.slice()}}const as={};function Ai(i){if(!i||typeof i!="object")throw new Error("Not a MORPH save");let e=i;if(e.format!==Ns)throw new Error("Not a MORPH save");for(;typeof e.version=="number"&&e.version<Ft&&as[e.version];)e=as[e.version](e);if(e.version!==Ft)throw new Error(`Unsupported save version ${String(e.version)} (this build reads version ${Ft})`);const t=e,o=os(t.current),s=os(t.base),a=it(o);if(a!==t.hash)throw new Error("Save is corrupt: state hash mismatch");return{name:t.name,createdAt:t.createdAt,experimentId:t.experimentId,seed:t.seed,hash:a,current:o,base:s,log:t.log}}async function Us(i,e){const t=new Response(new Blob([i]).stream().pipeThrough(e));return new Uint8Array(await t.arrayBuffer())}async function Ti(i){const e=new TextEncoder().encode(JSON.stringify(i));return Us(e,new CompressionStream("gzip"))}async function Mi(i){let e;try{e=new TextDecoder().decode(await Us(i,new DecompressionStream("gzip")))}catch{throw new Error("Save is corrupt: cannot decompress")}let t;try{t=JSON.parse(e)}catch{throw new Error("Save is corrupt: bad JSON")}return Ai(t)}const rs=1,ns=8,ct=(i,e,t)=>i<e?e:i>t?t:i;class Ri{constructor(e,t){h(this,"zoom",1);h(this,"cx");h(this,"cy");h(this,"tz",1);h(this,"tcx");h(this,"tcy");this.gw=e,this.gh=t,this.cx=this.tcx=e/2,this.cy=this.tcy=t/2}get isZoomed(){return this.tz>1.001||this.zoom>1.001}clampTarget(){this.tz=ct(this.tz,rs,ns);const e=this.gw/(2*this.tz),t=this.gh/(2*this.tz);this.tcx=ct(this.tcx,e,this.gw-e),this.tcy=ct(this.tcy,t,this.gh-t)}zoomAt(e,t,o,s=!1){const a=ct(this.tz*e,rs,ns),r=a/this.tz;this.tcx=t-(t-this.tcx)/r,this.tcy=o-(o-this.tcy)/r,this.tz=a,this.clampTarget(),s&&this.snap()}pan(e,t,o=!1){this.tcx-=e,this.tcy-=t,this.clampTarget(),o&&this.snap()}reset(e=!1){this.tz=1,this.tcx=this.gw/2,this.tcy=this.gh/2,e&&this.snap()}copyFrom(e){this.tz=e.tz,this.tcx=e.tcx,this.tcy=e.tcy,this.snap()}snap(){this.zoom=this.tz,this.cx=this.tcx,this.cy=this.tcy}update(e){const t=1-Math.exp(-e*.016),o=this.tz-this.zoom,s=this.tcx-this.cx,a=this.tcy-this.cy;return Math.abs(o)<1e-4&&Math.abs(s)<.001&&Math.abs(a)<.001?(this.snap(),!1):(this.zoom+=o*t,this.cx+=s*t,this.cy+=a*t,!0)}view(e){const t=e.scale*this.zoom;return{x:e.x+e.w/2-this.cx*t,y:e.y+e.h/2-this.cy*t,w:this.gw*t,h:this.gh*t,scale:t}}}function Si(i,e,t,o,s=0,a=0,r=0,n=0){const c=Math.max(i/2,t-r-n),l=Math.max(e/2,o-s-a),u=Math.min(c/i,l/e),f=i*u,d=e*u;return{x:n+(c-f)/2,y:s+(l-d)/2,w:f,h:d,scale:u}}function ki(i,e,t,o,s){const a=Math.floor((o-i.x)/i.scale),r=Math.floor((s-i.y)/i.scale);return a<0||r<0||a>=e||r>=t?null:{x:a,y:r}}class yt{constructor(e,t){h(this,"camera");h(this,"fit",{x:0,y:0,w:1,h:1,scale:1});h(this,"cssW",1);h(this,"cssH",1);h(this,"dpr",1);this.gw=e,this.gh=t,this.camera=new Ri(e,t)}layout(e,t,o,s=0,a=0,r=0,n=0){this.cssW=e,this.cssH=t,this.dpr=o,this.fit=Si(this.gw,this.gh,e,t,s,a,r,n)}get rect(){return this.camera.view(this.fit)}toCell(e,t){return ki(this.rect,this.gw,this.gh,e,t)}toGrid(e,t){const o=this.rect;return{x:(e-o.x)/o.scale,y:(t-o.y)/o.scale}}}const oe=(i,e,t)=>(255<<24|t<<16|e<<8|i)>>>0,be=i=>i<0?0:i>255?255:i|0;function Li(i,e,t){const o=e*Math.min(t,1-t),s=a=>{const r=(a+i/30)%12;return t-o*Math.max(-1,Math.min(r-3,9-r,1))};return[s(0)*255,s(8)*255,s(4)*255]}const Ue=[6,8,15];function Is(i){const e=st(i),t=[190,140,40,0][e]+et(i)*6-Ve(i)*4;return Li((t+360)%360,.85,.52+Ve(i)*.02)}class lt{constructor(e,t,o){h(this,"kind","classic");h(this,"canvas");h(this,"view");h(this,"ctx");h(this,"off");h(this,"offCtx");h(this,"img");h(this,"px");h(this,"replPal",new Uint32Array(256));h(this,"crystalPal");h(this,"thermal",new Uint32Array(256));h(this,"heatView",!1);h(this,"dpr",1);this.canvas=e,this.view=new yt(t,o);const s=e.getContext("2d",{alpha:!1});if(!s)throw new Error("Canvas 2D unavailable");this.ctx=s,this.off=document.createElement("canvas"),this.off.width=t,this.off.height=o;const a=this.off.getContext("2d");if(!a)throw new Error("Canvas 2D unavailable");this.offCtx=a,this.img=a.createImageData(t,o),this.px=new Uint32Array(this.img.data.buffer);for(let r=0;r<256;r++){const[n,c,l]=Is(r);this.replPal[r]=oe(n,c,l)}this.crystalPal=new Uint32Array([oe(120,220,255),oe(140,255,210),oe(190,170,255),oe(235,245,255)]);for(let r=0;r<256;r++){const n=r/255,c=n<.35?0:n<.7?(n-.35)/.35*255:255,l=n<.7?0:n<.9?(n-.7)/.2*230:230+(n-.9)/.1*25,u=n<.35?(.35-n)/.35*200:n>.9?(n-.9)/.1*255:0;this.thermal[r]=oe(be(c),be(l),be(u))}}resize(e,t,o,s=0,a=0,r=0,n=0){this.dpr=o,this.canvas.width=Math.max(1,Math.round(e*o)),this.canvas.height=Math.max(1,Math.round(t*o)),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.view.layout(e,t,o,s,a,r,n)}get rect(){return this.view.rect}setTouch(){}stats(){return{renderer:"classic"}}dispose(){}draw(e,t=0,o=0){const{px:s,replPal:a,crystalPal:r,thermal:n}=this,{type:c,temp:l,energy:u,gene:f,blue:d}=e,v=e.w,g=this.heatView,x=Ue[0],p=Ue[1],b=Ue[2];for(let _=0;_<e.n;_++){const R=c[_],k=l[_];let E;switch(R){case m.EMPTY:{if(d[_]===m.MESH)E=oe(34,24,60);else{let T=x,S=p,M=b;if(k>.3){const L=(k-.3)*1.4;T+=120*L,S+=30*L*L}else k<.12&&(M+=(.12-k)*260);E=oe(be(T),be(S),be(M))}break}case m.WALL:{const T=64+(_%v*7+(_/v|0)*13&7)*2;E=oe(T,T+6,T+22);break}case m.FEED:{const T=(_*2654435761>>>28)*3;E=oe(150+T,118+T,78+(T>>1));break}case m.CRYSTAL:E=r[f[_]&3];break;case m.MESH:{const T=.55+u[_]/255*.45;E=oe(be(150*T),be(96*T),be(255*T));break}case m.REPLICATOR:E=a[f[_]];break;case m.HEATER:E=oe(255,96+(_*31&31),40);break;default:E=oe(255,0,255)}if(g){const T=n[k*255|0],S=(T&255)*.6+(E&255)*.4|0,M=(T>>8&255)*.6+(E>>8&255)*.4|0,L=(T>>16&255)*.6+(E>>16&255)*.4|0;E=oe(S,M,L)}s[_]=E}this.offCtx.putImageData(this.img,0,0);const y=this.ctx,A=this.dpr;y.fillStyle=`rgb(${Ue[0]},${Ue[1]},${Ue[2]})`,y.fillRect(0,0,this.canvas.width,this.canvas.height),y.imageSmoothingEnabled=!1;const w=this.rect;y.drawImage(this.off,Math.round(w.x*A),Math.round(w.y*A),Math.round(w.w*A),Math.round(w.h*A))}}const Oe=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:150,detail:0},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:350,detail:.6},{name:"High",pixelRatio:2,bloomLevels:2,particles:600,detail:1},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:900,detail:1}],Ct=2,Fi=90,Ci=1500,Di=500,Pi=20,Bi=17.6,Ni=2e3,Ui=100,Ii=8e3,zi=3e4;class Oi{constructor(e=Ct){h(this,"level");h(this,"mode","auto");h(this,"changes",[]);h(this,"buf",[]);h(this,"lastChange",0);h(this,"failedAt",new Map);h(this,"bufMs",0);h(this,"settleUntil",0);this.level=e}setMode(e,t=0){this.mode=e,this.buf=[],this.bufMs=0,this.lastChange=t,e!=="auto"?this.level=e:this.level=Math.min(this.level,Ct)}sample(e,t){if(this.mode!=="auto")return!1;if(e>1e3)return this.buf=[],this.bufMs=0,!1;if(t<this.settleUntil)return!1;const o=Math.min(e,250);this.buf.push(o),this.bufMs+=o;const s=this.buf.length>=3&&Math.min(...this.buf.slice(-3))>=Ui;if(this.buf.length<Fi&&!(this.bufMs>=Ci&&this.buf.length>=10)&&!s)return!1;const a=this.buf.slice().sort((c,l)=>c-l);this.buf=[],this.bufMs=0;const r=a[Math.floor(a.length*.9)],n=t-this.lastChange;if(r>Pi&&this.level>0&&n>Ni)return this.failedAt.set(this.level,t),this.change(this.level-1,t,r);if(r<Bi&&this.level<Ct&&n>Ii){const c=this.failedAt.get(this.level+1);if(c===void 0||t-c>zi)return this.change(this.level+1,t,r)}return!1}change(e,t,o){return this.changes.push({at:Math.round(t),from:this.level,to:e,p90:Math.round(o*10)/10}),this.changes.length>20&&this.changes.shift(),this.level=e,this.lastChange=t,this.settleUntil=t+Di,!0}get current(){return Oe[this.level]}}const He=7;class zs{constructor(e=1200){h(this,"data");h(this,"vx");h(this,"vy");h(this,"life");h(this,"maxLife");h(this,"drag");h(this,"grav");h(this,"col");h(this,"size");h(this,"x");h(this,"y");h(this,"count",0);h(this,"cap",600);this.max=e,this.data=new Float32Array(e*He),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.x=new Float32Array(e),this.y=new Float32Array(e)}spawn(e,t,o,s,a,r,n,c,l,u=0,f=1.5){if(this.count>=this.cap||this.count>=this.max)return;const d=this.count++;this.x[d]=e,this.y[d]=t,this.vx[d]=o,this.vy[d]=s,this.life[d]=this.maxLife[d]=a,this.col[d*3]=r,this.col[d*3+1]=n,this.col[d*3+2]=c,this.size[d]=l,this.grav[d]=u,this.drag[d]=f}burst(e,t,o,s,a,r,n,c,l,u=0){for(let f=0;f<o;f++){const d=Math.random()*Math.PI*2,v=s*(.4+Math.random()*.6);this.spawn(e,t,Math.cos(d)*v,Math.sin(d)*v,a*(.6+Math.random()*.4),r,n,c,l,u)}}update(e,t,o){let s=0;const a=this.data;for(let r=0;r<this.count;r++){const n=this.life[r]-e;if(n<=0)continue;const c=Math.exp(-this.drag[r]*e);let l=this.vx[r]*c+t*this.grav[r]*e,u=this.vy[r]*c+o*this.grav[r]*e;const f=this.x[r]+l*e,d=this.y[r]+u*e;this.x[s]=f,this.y[s]=d,this.vx[s]=l,this.vy[s]=u,this.life[s]=n,this.maxLife[s]=this.maxLife[r],this.drag[s]=this.drag[r],this.grav[s]=this.grav[r],this.size[s]=this.size[r],this.col[s*3]=this.col[r*3],this.col[s*3+1]=this.col[r*3+1],this.col[s*3+2]=this.col[r*3+2];const v=s*He,g=n/this.maxLife[s];a[v]=f,a[v+1]=d,a[v+2]=this.col[s*3],a[v+3]=this.col[s*3+1],a[v+4]=this.col[s*3+2],a[v+5]=g*g*(3-2*g),a[v+6]=this.size[s],s++,l=u=0}this.count=s}clear(){this.count=0}}function cs(i,e,t,o){const s=i.createShader(e);if(!s)throw new Error("createShader failed");if(i.shaderSource(s,t),i.compileShader(s),!i.getShaderParameter(s,i.COMPILE_STATUS)&&!i.isContextLost()){const a=i.getShaderInfoLog(s);throw i.deleteShader(s),new Error(`${o} shader: ${a}`)}return s}function G(i,e,t,o,s=[]){const a=i.createProgram();if(!a)throw new Error("createProgram failed");const r=cs(i,i.VERTEX_SHADER,e,o+".vs"),n=cs(i,i.FRAGMENT_SHADER,t,o+".fs");if(i.attachShader(a,r),i.attachShader(a,n),s.forEach((u,f)=>i.bindAttribLocation(a,f,u)),i.linkProgram(a),!i.getProgramParameter(a,i.LINK_STATUS)&&!i.isContextLost())throw new Error(`${o} link: ${i.getProgramInfoLog(a)}`);i.deleteShader(r),i.deleteShader(n);const c={},l=i.getProgramParameter(a,i.ACTIVE_UNIFORMS);for(let u=0;u<l;u++){const f=i.getActiveUniform(a,u);f&&(c[f.name.replace(/\[0\]$/,"")]=i.getUniformLocation(a,f.name))}return{prog:a,u:c}}function Re(i,e,t,o,s=null,a=i.RGBA8,r=i.RGBA){const n=i.createTexture();if(!n)throw new Error("createTexture failed");return i.bindTexture(i.TEXTURE_2D,n),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,o?i.LINEAR:i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,o?i.LINEAR:i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texImage2D(i.TEXTURE_2D,0,a,e,t,0,r,i.UNSIGNED_BYTE,s),n}function ae(i,e,t,o,s=1){const a=i.createFramebuffer();if(!a)throw new Error("createFramebuffer failed");i.bindFramebuffer(i.FRAMEBUFFER,a);const r=[],n=[];for(let l=0;l<s;l++){const u=Re(i,e,t,o);i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+l,i.TEXTURE_2D,u,0),r.push(u),n.push(i.COLOR_ATTACHMENT0+l)}i.drawBuffers(n);const c=i.checkFramebufferStatus(i.FRAMEBUFFER);if(c!==i.FRAMEBUFFER_COMPLETE&&!i.isContextLost())throw new Error("framebuffer incomplete: 0x"+c.toString(16));return i.bindFramebuffer(i.FRAMEBUFFER,null),{fb:a,tex:r,w:e,h:t}}function Se(i,e){e&&(i.deleteFramebuffer(e.fb),e.tex.forEach(t=>i.deleteTexture(t)))}const We=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Os=`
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
`,Vi=`#version 300 es
precision highp float;
precision highp int;
${Os}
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
}`,Hi=`#version 300 es
precision highp float;
precision highp int;
${Os}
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
}`,qi=`#version 300 es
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
}`,Gi=`#version 300 es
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
}`,Yi=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel; // 1 / source size
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,$i=`#version 300 es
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
}`,Wi=`#version 300 es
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
}`,Xi=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function ji(i,e,t){const o=e*Math.min(t,1-t),s=a=>{const r=(a+i/30)%12;return t-o*Math.max(-1,Math.min(r-3,9-r,1))};return[s(0),s(8),s(4)]}function Ki(i){const e=[190,140,40,0][st(i)]+et(i)*6-Ve(i)*4;return ji((e+360)%360,.85,.55)}class Zi{constructor(e,t,o,s){h(this,"kind","gl");h(this,"canvas");h(this,"view");h(this,"heatView",!1);h(this,"onLost",null);h(this,"lost",!1);h(this,"gl");h(this,"quad");h(this,"pAnim");h(this,"pScene");h(this,"pPart");h(this,"pDown");h(this,"pBlur");h(this,"pComp");h(this,"stateCur");h(this,"statePrev");h(this,"blueTex");h(this,"black");h(this,"anim");h(this,"animIdx",0);h(this,"scene",null);h(this,"b1",[]);h(this,"b2",[]);h(this,"glow");h(this,"partVao");h(this,"partBuf");h(this,"pack");h(this,"lastType");h(this,"lastWorld",null);h(this,"lastTick",-1);h(this,"needReset",!0);h(this,"particles",new zs);h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"time",0);h(this,"gw");h(this,"gh");h(this,"fboScale",1);h(this,"levelApplied",-1);h(this,"packMs",0);this.quality=s,this.canvas=e,this.gw=t,this.gh=o,this.view=new yt(t,o);const a=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!a)throw new Error("WebGL 2 unavailable");this.gl=a,e.addEventListener("webglcontextlost",f=>{f.preventDefault(),this.lost=!0,this.onLost?.()}),this.pAnim=G(a,We,Vi,"anim",["aPos"]),this.pScene=G(a,We,Hi,"scene",["aPos"]),this.pPart=G(a,qi,Gi,"particles",["aPos","aCol","aSize"]),this.pDown=G(a,We,Yi,"down",["aPos"]),this.pBlur=G(a,We,$i,"blur",["aPos"]),this.pComp=G(a,We,Wi,"composite",["aPos"]);const r=a.createVertexArray(),n=a.createBuffer();if(!r||!n)throw new Error("buffer alloc failed");this.quad=r,a.bindVertexArray(r),a.bindBuffer(a.ARRAY_BUFFER,n),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0);const c=a.createVertexArray(),l=a.createBuffer();if(!c||!l)throw new Error("buffer alloc failed");this.partVao=c,this.partBuf=l,a.bindVertexArray(c),a.bindBuffer(a.ARRAY_BUFFER,l),a.bufferData(a.ARRAY_BUFFER,this.particles.data.byteLength,a.DYNAMIC_DRAW);const u=He*4;a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,u,0),a.enableVertexAttribArray(1),a.vertexAttribPointer(1,4,a.FLOAT,!1,u,8),a.enableVertexAttribArray(2),a.vertexAttribPointer(2,1,a.FLOAT,!1,u,24),a.bindVertexArray(null),a.pixelStorei(a.UNPACK_ALIGNMENT,1),this.pack=new Uint8Array(t*o*4),this.lastType=new Uint8Array(t*o),this.stateCur=Re(a,t,o,!1,this.pack),this.statePrev=Re(a,t,o,!1,this.pack),this.blueTex=Re(a,t,o,!1,new Uint8Array(t*o),a.R8,a.RED),this.black=Re(a,1,1,!0,new Uint8Array([0,0,0,255])),this.glow=this.black,this.anim=[ae(a,t,o,!1,2),ae(a,t,o,!1,2)]}resize(e,t,o,s=0,a=0,r=0,n=0){this.view.layout(e,t,o,s,a,r,n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.gl,t=this.quality.level;if(t===this.levelApplied)return;this.levelApplied=t;const o=Oe[t],s=this.view,a=s.dpr,r=o.pixelRatio===0?a:Math.min(a,o.pixelRatio),n=Math.max(1,Math.round(s.cssW*r)),c=Math.max(1,Math.round(s.cssH*r));(this.canvas.width!==n||this.canvas.height!==c)&&(this.canvas.width=n,this.canvas.height=c),this.fboScale=r,Se(e,this.scene),this.b1.forEach(f=>Se(e,f)),this.b2.forEach(f=>Se(e,f)),this.scene=ae(e,n,c,!0,2);const l=Math.max(1,Math.round(n/4)),u=Math.max(1,Math.round(c/4));this.b1=[ae(e,l,u,!0),ae(e,l,u,!0)],this.b2=o.bloomLevels>1?[ae(e,Math.max(1,l>>1),Math.max(1,u>>1),!0),ae(e,Math.max(1,l>>1),Math.max(1,u>>1),!0)]:[],this.glow=this.black,this.particles.cap=o.particles}setTouch(e,t,o){this.touch.x=e,this.touch.y=t,this.touch.on=o}upload(e,t){const o=performance.now(),{type:s,energy:a,gene:r,temp:n,blue:c}=e,l=this.pack,u=this.lastType,f=this.particles,d=e.w,v=!t&&f.count<f.cap;for(let p=0;p<e.n;p++){const b=s[p],y=p<<2;l[y]=b,l[y+1]=a[p],l[y+2]=r[p];const A=n[p];l[y+3]=A<=0?0:A>=1?255:A*255|0;const w=u[p];if(v&&b!==w)this.events(p%d,p/d|0,w,b,r[p],A,c[p]);else if(v&&b===m.HEATER&&Math.random()<.004){const _=p%d,R=p/d|0;f.spawn(_+Math.random(),R+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.6,1,.45,.15,.55,-6,.8)}u[p]=b}const g=this.gl,x=this.statePrev;this.statePrev=this.stateCur,this.stateCur=x,g.bindTexture(g.TEXTURE_2D,this.stateCur),g.texSubImage2D(g.TEXTURE_2D,0,0,0,this.gw,this.gh,g.RGBA,g.UNSIGNED_BYTE,l),t&&(g.bindTexture(g.TEXTURE_2D,this.statePrev),g.texSubImage2D(g.TEXTURE_2D,0,0,0,this.gw,this.gh,g.RGBA,g.UNSIGNED_BYTE,l)),g.bindTexture(g.TEXTURE_2D,this.blueTex),g.texSubImage2D(g.TEXTURE_2D,0,0,0,this.gw,this.gh,g.RED,g.UNSIGNED_BYTE,c),this.packMs=this.packMs*.9+(performance.now()-o)*.1}events(e,t,o,s,a,r,n){const c=this.particles,l=e+.5,u=t+.5,f=Math.random();if(s===m.CRYSTAL&&o===m.FEED){if(f<.3){const d=Xi[a&3];c.burst(l,u,1,3,.7,d[0]*1.2,d[1]*1.2,d[2]*1.2,.35)}}else if(s===m.MESH&&n===m.MESH&&o!==m.MESH)f<.6&&c.burst(l,u,2,5,.6,.75,.6,1.4,.4);else if(s===m.REPLICATOR&&o===m.FEED){if(f<.35){const d=Ki(a);c.burst(l,u,1,2.5,.9,d[0]*1.3,d[1]*1.3,d[2]*1.3,.45)}}else o===m.MESH&&s===m.FEED&&r>.7?f<.7&&c.burst(l,u,2,7,1,1.2,.5,.12,.45,-5):o===m.CRYSTAL&&s===m.FEED?f<.3&&c.burst(l,u,1,2,.8,.5,.75,1,.4,-3):s===m.EMPTY&&(o===m.MESH||o===m.CRYSTAL||o===m.WALL)&&f<.25&&c.burst(l,u,1,6,.5,.6,.65,.9,.3,4)}fullscreen(){const e=this.gl;e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,o){const s=this.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,t),o&&s.uniform1i(o,e)}draw(e,t,o){const s=this.gl;if(this.lost||s.isContextLost())return;this.applyQuality();const a=this.scene,r=Math.min(Math.max(o,0),100)/1e3;this.time=(this.time+r)%3600;const n=this.needReset||e!==this.lastWorld||e.tick<this.lastTick||e.tick-this.lastTick>16;this.needReset=!1,n&&this.particles.clear(),this.lastWorld=e,this.lastTick=e.tick,this.upload(e,n);const c=this.anim[this.animIdx],l=this.anim[this.animIdx^1];this.animIdx^=1,s.disable(s.BLEND),s.bindFramebuffer(s.FRAMEBUFFER,l.fb),s.viewport(0,0,this.gw,this.gh);let u=this.pAnim;s.useProgram(u.prog),this.bindTex(0,this.stateCur,u.u.uCur),this.bindTex(1,this.statePrev,u.u.uPrev),this.bindTex(2,this.blueTex,u.u.uBlue),this.bindTex(3,c.tex[0],u.u.uAnimA),this.bindTex(4,c.tex[1],u.u.uAnimB),s.uniform1f(u.u.uDt,r),s.uniform1f(u.u.uReset,n?1:0),s.uniform2i(u.u.uGrid,this.gw,this.gh),this.fullscreen();const f=this.fboScale,d=this.view.rect;s.bindFramebuffer(s.FRAMEBUFFER,a.fb),s.viewport(0,0,a.w,a.h),u=this.pScene,s.useProgram(u.prog),this.bindTex(0,l.tex[0],u.u.uAnimA),this.bindTex(1,l.tex[1],u.u.uAnimB),this.bindTex(2,this.glow,u.u.uGlow),s.uniform2i(u.u.uGrid,this.gw,this.gh),s.uniform2f(u.u.uRes,a.w,a.h),s.uniform3f(u.u.uView,d.x*f,d.y*f,d.scale*f),s.uniform1f(u.u.uTime,this.time);const v=this.touch;v.s+=((v.on?1:0)-v.s)*(1-Math.exp(-r*(v.on?14:4))),s.uniform4f(u.u.uTouch,v.x,v.y,v.s,0),s.uniform1f(u.u.uHeatView,this.heatView?1:0),s.uniform1f(u.u.uDetail,Oe[this.quality.level].detail),this.fullscreen();const g=this.particles;g.update(r,e.params.gx*20,e.params.gy*20),g.count>0&&(s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE),u=this.pPart,s.useProgram(u.prog),s.uniform2f(u.u.uRes,a.w,a.h),s.uniform3f(u.u.uView,d.x*f,d.y*f,d.scale*f),s.bindVertexArray(this.partVao),s.bindBuffer(s.ARRAY_BUFFER,this.partBuf),s.bufferSubData(s.ARRAY_BUFFER,0,g.data,0,g.count*He),s.drawArrays(s.POINTS,0,g.count),s.disable(s.BLEND));const x=(y,A,w,_)=>{s.bindFramebuffer(s.FRAMEBUFFER,_.fb),s.viewport(0,0,_.w,_.h);const R=this.pDown;s.useProgram(R.prog),this.bindTex(0,y,R.u.uSrc),s.uniform2f(R.u.uTexel,1/A,1/w),this.fullscreen()},p=y=>{const A=this.pBlur;s.useProgram(A.prog),s.bindFramebuffer(s.FRAMEBUFFER,y[1].fb),s.viewport(0,0,y[1].w,y[1].h),this.bindTex(0,y[0].tex[0],A.u.uSrc),s.uniform2f(A.u.uDir,1/y[0].w,0),this.fullscreen(),s.bindFramebuffer(s.FRAMEBUFFER,y[0].fb),this.bindTex(0,y[1].tex[0],A.u.uSrc),s.uniform2f(A.u.uDir,0,1/y[0].h),this.fullscreen()};x(a.tex[1],a.w,a.h,this.b1[0]),p(this.b1);const b=this.b2.length===2;b&&(x(this.b1[0].tex[0],this.b1[0].w,this.b1[0].h,this.b2[0]),p(this.b2)),s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,this.canvas.width,this.canvas.height),u=this.pComp,s.useProgram(u.prog),this.bindTex(0,a.tex[0],u.u.uScene),this.bindTex(1,this.b1[0].tex[0],u.u.uBloom1),this.bindTex(2,b?this.b2[0].tex[0]:this.black,u.u.uBloom2),s.uniform1f(u.u.uBloom2On,b?1:0),s.uniform1f(u.u.uBloomGain,1),s.uniform2f(u.u.uRes,this.canvas.width,this.canvas.height),this.fullscreen(),this.glow=b?this.b2[0].tex[0]:this.b1[0].tex[0]}snap(){this.needReset=!0}stats(){return{renderer:"gl",quality:Oe[this.quality.level].name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],particles:this.particles.count,packMs:Math.round(this.packMs*1e3)/1e3,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const Vs=1,Hs=2,Ot=5,ls=6e3,Qi=7,Ji=3,eo=3.2,Dt=(()=>{const i=[];for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++){if(t===0&&e===0)continue;const o=t*t+e*e;o<=10&&i.push([t,e,o])}return i.sort((e,t)=>e[2]-t[2]||Math.abs(e[0]*e[1])-Math.abs(t[0]*t[1])||e[1]-t[1]||e[0]-t[0]),i.map(([e,t])=>[e,t])})();function hs(i){let e=i+2654435769|0;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)&255}class to{constructor(e,t){h(this,"ox");h(this,"oy");h(this,"grow");h(this,"seed");h(this,"prevType");h(this,"events",new Int32Array(ls*Ot));h(this,"eventCount",0);h(this,"moves",0);h(this,"births",0);h(this,"deaths",0);h(this,"pOx");h(this,"pOy");h(this,"pGrow");h(this,"pSeed");h(this,"dep");h(this,"frame",0);h(this,"started",!1);this.w=e,this.h=t;const o=e*t;this.ox=new Float32Array(o),this.oy=new Float32Array(o),this.grow=new Float32Array(o),this.seed=new Uint8Array(o),this.prevType=new Uint8Array(o),this.pOx=new Float32Array(o),this.pOy=new Float32Array(o),this.pGrow=new Float32Array(o),this.pSeed=new Uint8Array(o),this.dep=new Int32Array(o)}reset(e){const t=e.n;this.prevType.set(e.type),this.ox.fill(0),this.oy.fill(0),this.grow.fill(1);for(let o=0;o<t;o++)this.seed[o]=hs(o);this.dep.fill(0),this.eventCount=0,this.started=!0}emit(e,t,o,s){if(this.eventCount>=ls)return;const a=this.eventCount++*Ot,r=this.events;r[a]=e,r[a+1]=t%this.w,r[a+2]=t/this.w|0,r[a+3]=o,r[a+4]=s}update(e,t,o=!1){if(o||!this.started){this.reset(e);return}const s=this.w,a=this.h,r=e.n,n=e.type,c=this.prevType,l=this.dep,u=++this.frame;this.eventCount=0,this.moves=this.births=this.deaths=0,this.pOx.set(this.ox),this.pOy.set(this.oy),this.pGrow.set(this.grow),this.pSeed.set(this.seed);for(let p=0;p<r;p++){const b=c[p];b!==m.EMPTY&&n[p]!==b&&(l[p]=u)}for(let p=0;p<r;p++){const b=n[p],y=c[p];if(b===y||b===m.EMPTY)continue;const A=p%s,w=p/s|0;let _=-1;for(let R=0;R<Dt.length;R++){const k=A+Dt[R][0],E=w+Dt[R][1];if(k<0||E<0||k>=s||E>=a)continue;const T=E*s+k;if(l[T]===u&&c[T]===b){_=T;break}}if(_>=0){l[_]=-u;let R=this.pOx[_]+(_%s-A),k=this.pOy[_]+((_/s|0)-w);Math.hypot(R,k)>Ji&&(R=k=0),this.ox[p]=R,this.oy[p]=k,this.grow[p]=this.pGrow[_],this.seed[p]=this.pSeed[_],this.moves++}else this.ox[p]=0,this.oy[p]=0,this.grow[p]=0,this.seed[p]=hs(p+e.tick*7919),this.births++,this.emit(Vs,p,b,y)}for(let p=0;p<r;p++)l[p]===u&&n[p]===m.EMPTY&&(this.deaths++,this.emit(Hs,p,c[p],m.EMPTY),this.ox[p]=this.oy[p]=0);const f=Math.exp(-22*Math.max(0,Math.min(t,.1))),d=eo*Math.max(0,Math.min(t,.1)),v=this.ox,g=this.oy,x=this.grow;for(let p=0;p<r;p++){if(n[p]===m.EMPTY){(v[p]!==0||g[p]!==0)&&(v[p]=g[p]=0);continue}let b=v[p],y=g[p];(b!==0||y!==0)&&(b*=f,y*=f,b*b+y*y<1e-5&&(b=y=0),v[p]=b,g[p]=y),x[p]<1&&(x[p]=Math.min(1,x[p]+d))}c.set(n)}}function so(i,e,t){const o=i.w,s=i.h,a=t*o+e,r=i.type[a];let n=0;if(r===m.WALL)for(let c=0;c<8;c++){const l=e+he[c],u=t+ue[c];l>=0&&u>=0&&l<o&&u<s&&i.type[u*o+l]===m.WALL&&(n|=1<<c)}else if(r===m.MESH)for(let c=0;c<8;c+=2){const l=e+he[c],u=t+ue[c];if(l<0||u<0||l>=o||u>=s)continue;const f=i.type[u*o+l];(f===m.MESH||f===m.WALL)&&(n|=1<<c)}else if(r===m.CRYSTAL){const c=i.gene[a]&3,l=Ls[c];for(let u=0;u<l.length;u++){const f=l[u],d=e+he[f],v=t+ue[f];if(d<0||v<0||d>=o||v>=s)continue;const g=v*o+d;i.type[g]===m.CRYSTAL&&(i.gene[g]&3)===c&&(n|=1<<f)}}else if(r===m.REPLICATOR||r===m.HEATER){const c=i.gene[a];for(let l=0;l<8;l++){const u=e+he[l],f=t+ue[l];if(u<0||f<0||u>=o||f>=s)continue;const d=f*o+u;i.type[d]===r&&(r===m.HEATER||i.gene[d]===c)&&(n|=1<<l)}}else if(r===m.EMPTY&&i.blue[a]===m.MESH)for(let c=0;c<8;c+=2){const l=e+he[c],u=t+ue[c];if(l<0||u<0||l>=o||u>=s)continue;const f=u*o+l;(i.blue[f]===m.MESH||i.type[f]===m.MESH)&&(n|=1<<c)}return n}const Wt=`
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
`,Xe=`#version 300 es
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,io=`#version 300 es
precision highp float;
${Wt}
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
}`,oo=`#version 300 es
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
}`,ao=`#version 300 es
precision highp float;
${Wt}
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
}`,us=`#version 300 es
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
}`,ro=`#version 300 es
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
}`,no=`#version 300 es
precision mediump float;
in vec4 vCol;
out vec4 o;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  o = vec4(vCol.rgb * exp(-r2 * 4.0) * vCol.a * 0.55, 0.0);
}`,co=`#version 300 es
precision mediump float;
uniform vec4 uColor;
out vec4 o;
void main() { o = uColor; }`,lo=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel;
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,ho=`#version 300 es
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
}`,uo=`#version 300 es
precision highp float;
${Wt}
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
}`,Vt=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:300,detail:0,trails:!1,distort:!1,shadows:!1},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:900,detail:.6,trails:!0,distort:!1,shadows:!0},{name:"High",pixelRatio:2,bloomLevels:2,particles:1800,detail:1,trails:!0,distort:!0,shadows:!0},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:2600,detail:1,trails:!0,distort:!0,shadows:!0}],Me=20,fo=3e3,fs=260,mo=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function po(i,e,t){const o=e*Math.min(t,1-t),s=a=>{const r=(a+i/30)%12;return t-o*Math.max(-1,Math.min(r-3,9-r,1))};return[s(0),s(8),s(4)]}function ds(i){const e=[190,140,40,0][st(i)]+et(i)*6-Ve(i)*4;return po((e+360)%360,.85,.55)}const vo=[0,255,170,235,235,210,220,0];class go{constructor(e,t,o,s){h(this,"kind","living");h(this,"canvas");h(this,"view");h(this,"heatView",!1);h(this,"onLost",null);h(this,"onRestored",null);h(this,"lost",!1);h(this,"restores",0);h(this,"s");h(this,"gw");h(this,"gh");h(this,"tracker");h(this,"inst");h(this,"f32");h(this,"u8");h(this,"i8");h(this,"fieldData");h(this,"count",0);h(this,"particles",new zs(fo));h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"time",0);h(this,"lastWorld",null);h(this,"lastTick",-1);h(this,"needReset",!0);h(this,"levelApplied",-1);h(this,"fboScale",1);h(this,"trailClear",!0);h(this,"ticksPerFrame",1);h(this,"totals",{moves:0,births:0,deaths:0,resets:0,frames:0});h(this,"packMs",0);h(this,"skip",0);h(this,"trackMs",0);this.quality=s,this.canvas=e,this.gw=t,this.gh=o,this.view=new yt(t,o);const a=t*o;this.tracker=new to(t,o),this.inst=new ArrayBuffer(a*Me),this.f32=new Float32Array(this.inst),this.u8=new Uint8Array(this.inst),this.i8=new Int8Array(this.inst),this.fieldData=new Uint8Array(a*2);const r=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!r)throw new Error("WebGL 2 unavailable");this.initGL(r),e.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(r),this.lost=!1,this.restores++,this.levelApplied=-1,this.needReset=!0,this.onRestored?.()}catch(n){console.warn("v3 renderer could not rebuild after context restore",n)}})}initGL(e){const t=(d,v)=>{if(!d)throw new Error(v+" alloc failed");return d},o=t(e.createVertexArray(),"vao");e.bindVertexArray(o);const s=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const a=t(e.createVertexArray(),"vao");e.bindVertexArray(a);const r=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const n=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,this.inst.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,Me,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!1,Me,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!1,Me,12),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,2,e.BYTE,!0,Me,16),e.vertexAttribDivisor(4,1);const c=t(e.createVertexArray(),"vao");e.bindVertexArray(c);const l=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,this.particles.data.byteLength,e.DYNAMIC_DRAW);const u=He*4;e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,u,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,u,8),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,u,24),e.bindVertexArray(null),e.pixelStorei(e.UNPACK_ALIGNMENT,1);const f=Re(e,1,1,!0,new Uint8Array([0,0,0,255]));this.s={gl:e,quad:o,bodyVao:a,bodyBuf:n,partVao:c,partBuf:l,pBg:G(e,Xe,io,"v3.background"),pBody:G(e,oo,ao,"v3.body"),pPart:G(e,us,ro,"v3.particles"),pTrail:G(e,us,no,"v3.trail"),pSolid:G(e,Xe,co,"v3.solid"),pDown:G(e,Xe,lo,"v3.down"),pBlur:G(e,Xe,ho,"v3.blur"),pComp:G(e,Xe,uo,"v3.composite"),field:Re(e,this.gw,this.gh,!0,this.fieldData,e.RG8,e.RG),black:f,scene:null,b1:[],b2:[],trail:null,glow:f}}get level(){return Vt[this.quality.level]}resize(e,t,o,s=0,a=0,r=0,n=0){this.view.layout(e,t,o,s,a,r,n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.quality.level;if(e===this.levelApplied)return;this.levelApplied=e;const t=this.s,o=t.gl,s=Vt[e],a=this.view,r=s.pixelRatio===0?a.dpr:Math.min(a.dpr,s.pixelRatio),n=Math.max(1,Math.round(a.cssW*r)),c=Math.max(1,Math.round(a.cssH*r));(this.canvas.width!==n||this.canvas.height!==c)&&(this.canvas.width=n,this.canvas.height=c),this.fboScale=r,Se(o,t.scene),t.b1.forEach(f=>Se(o,f)),t.b2.forEach(f=>Se(o,f)),Se(o,t.trail),t.scene=ae(o,n,c,!0,2);const l=Math.max(1,Math.round(n/4)),u=Math.max(1,Math.round(c/4));t.b1=[ae(o,l,u,!0),ae(o,l,u,!0)],t.b2=s.bloomLevels>1?[ae(o,Math.max(1,l>>1),Math.max(1,u>>1),!0),ae(o,Math.max(1,l>>1),Math.max(1,u>>1),!0)]:[],t.trail=s.trails?ae(o,Math.max(1,n>>1),Math.max(1,c>>1),!0):null,this.trailClear=!0,t.glow=t.black,this.particles.cap=s.particles}setTouch(e,t,o){this.touch.x=e,this.touch.y=t,this.touch.on=o}pack(e){const t=performance.now(),{type:o,energy:s,gene:a,temp:r,blue:n}=e,c=e.w,l=this.tracker,u=this.f32,f=this.u8,d=this.i8,v=this.fieldData,g=this.particles,x=g.count<g.cap;let p=0;for(let b=0;b<e.n;b++){const y=o[b],A=r[b],w=A<=0?0:A>=1?255:A*255|0;v[b*2+1]=w;const _=y===m.EMPTY&&n[b]===m.MESH;if(y===m.EMPTY&&!_){v[b*2]=0;continue}const R=_?Qi:y;v[b*2]=vo[R];const k=b%c,E=b/c|0,T=l.ox[b],S=l.oy[b],M=p*5;u[M]=k+.5+T,u[M+1]=E+.5+S;const L=p*Me;f[L+8]=R,f[L+9]=s[b],f[L+10]=a[b],f[L+11]=w,f[L+12]=so(e,k,E),f[L+13]=l.seed[b],f[L+14]=_?255:l.grow[b]*255|0,f[L+15]=0;const N=T*42,D=S*42;d[L+16]=N>127?127:N<-127?-127:N|0,d[L+17]=D>127?127:D<-127?-127:D|0,p++,x&&y===m.HEATER&&Math.random()<.006&&g.spawn(k+Math.random(),E+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.7,1.3,.5,.15,.5,-6,.8)}this.count=p,this.packMs=this.packMs*.9+(performance.now()-t)*.1}events(e){const t=this.tracker,o=this.particles,s=t.eventCount;if(s===0||o.count>=o.cap)return;const a=s>fs?fs/s:1,r=t.events,n=e.w;for(let c=0;c<s;c++){if(a<1&&Math.random()>a)continue;const l=c*Ot,u=r[l],f=r[l+1],d=r[l+2],v=r[l+3],g=r[l+4],x=f+.5,p=d+.5,b=d*n+f;if(u===Vs)if(v===m.CRYSTAL&&g===m.FEED){const y=mo[e.gene[b]&3];o.burst(x,p,2,2.6,.55,y[0]*1.5,y[1]*1.5,y[2]*1.5,.32)}else if(v===m.MESH&&e.blue[b]===m.MESH&&g===m.EMPTY)for(let y=0;y<4;y++){const A=Math.random()*Math.PI*2,w=1.3+Math.random()*.6;o.spawn(x+Math.cos(A)*w,p+Math.sin(A)*w,-Math.cos(A)*w*3.2,-Math.sin(A)*w*3.2,.32,.9,.75,1.7,.36,0,.6)}else if(v===m.REPLICATOR&&g===m.FEED){const y=ds(e.gene[b]);o.burst(x,p,2,2.2,.8,y[0]*1.4,y[1]*1.4,y[2]*1.4,.38)}else v===m.FEED&&g===m.MESH?(o.burst(x,p,3,6,1,1.4,.55,.14,.42,-5),o.burst(x,p,1,4,.7,.6,.45,1,.3,6)):v===m.FEED&&g===m.CRYSTAL?o.burst(x,p,2,2.5,.8,.55,.85,1.2,.3,4):g===m.EMPTY&&this.ticksPerFrame<=2&&Math.random()<.35&&o.burst(x,p,1,1.2,.35,.7,.75,.95,.3);else if(u===Hs)if(v===m.FEED)for(let y=0;y<8;y+=2){const A=f+(y===0?1:y===4?-1:0),w=d+(y===2?1:y===6?-1:0);if(A<0||w<0||A>=n||w>=e.h)continue;if(e.type[w*n+A]===m.MESH){o.spawn(x,p,(A-f)*5,(w-d)*5,.28,.95,.75,1.3,.32,0,.5);break}}else if(v===m.MESH||v===m.CRYSTAL||v===m.WALL){const y=v===m.MESH?[.6,.48,1.1]:v===m.CRYSTAL?[.5,.9,1.2]:[.45,.5,.62];o.burst(x,p,3,5,.9,y[0],y[1],y[2],.34,7)}else if(v===m.REPLICATOR){const y=ds(e.gene[b]);o.burst(x,p,1,1.5,1.1,y[0]*.6,y[1]*.6,y[2]*.6,.4,-1)}else v===m.HEATER&&o.burst(x,p,3,4,.8,1.4,.5,.15,.4,-4);if(o.count>=o.cap)break}}fullscreen(){const e=this.s.gl;e.bindVertexArray(this.s.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,o){const s=this.s.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,t),o&&s.uniform1i(o,e)}draw(e,t,o){const s=this.s,a=s.gl;if(this.lost||a.isContextLost())return;this.applyQuality();const r=s.scene,n=this.level,c=Math.min(Math.max(o,0),100)/1e3;this.time=(this.time+c)%3600;const l=e.tick-this.lastTick,u=this.needReset||e!==this.lastWorld||l<0||l>48;this.ticksPerFrame=l>0&&!u?l:this.ticksPerFrame,this.needReset=!1,u&&(this.particles.clear(),this.trailClear=!0),this.lastWorld=e,this.lastTick=e.tick;const f=performance.now();this.tracker.update(e,c,u);const d=this.totals;d.frames++,u?d.resets++:(d.moves+=this.tracker.moves,d.births+=this.tracker.births,d.deaths+=this.tracker.deaths),u||this.events(e),this.trackMs=this.trackMs*.9+(performance.now()-f)*.1,this.pack(e),this.particles.update(c,e.params.gx*20,e.params.gy*20),a.bindTexture(a.TEXTURE_2D,s.field),a.texSubImage2D(a.TEXTURE_2D,0,0,0,this.gw,this.gh,a.RG,a.UNSIGNED_BYTE,this.fieldData),a.bindBuffer(a.ARRAY_BUFFER,s.bodyBuf),a.bufferSubData(a.ARRAY_BUFFER,0,this.u8,0,this.count*Me);const v=this.particles;v.count>0&&(a.bindBuffer(a.ARRAY_BUFFER,s.partBuf),a.bufferSubData(a.ARRAY_BUFFER,0,v.data,0,v.count*He));const g=this.fboScale,x=this.view.rect,p=x.x*g,b=x.y*g,y=x.scale*g,A=this.touch;A.s+=((A.on?1:0)-A.s)*(1-Math.exp(-c*(A.on?14:4))),a.disable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,r.fb),a.viewport(0,0,r.w,r.h);let w=s.pBg;a.useProgram(w.prog),a.uniform2f(w.u.uRes,r.w,r.h),a.uniform3f(w.u.uView,p,b,y),a.uniform2f(w.u.uGrid,this.gw,this.gh),this.bindTex(0,s.field,w.u.uField),this.bindTex(1,s.glow,w.u.uGlow),a.uniform1f(w.u.uTime,this.time),a.uniform4f(w.u.uTouch,A.x,A.y,A.s,0),a.uniform1f(w.u.uShadows,n.shadows?1:0),a.uniform1f(w.u.uDetail,n.detail),this.fullscreen(),this.count>0&&!(this.skip&1)&&(a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),w=s.pBody,a.useProgram(w.prog),a.uniform2f(w.u.uRes,r.w,r.h),a.uniform3f(w.u.uView,p,b,y),a.uniform1f(w.u.uScale,y),a.uniform1f(w.u.uTime,this.time),this.bindTex(0,s.glow,w.u.uGlow),a.uniform4f(w.u.uTouch,A.x,A.y,A.s,0),a.uniform1f(w.u.uDetail,n.detail),a.uniform1f(w.u.uHeatView,this.heatView?1:0),a.bindVertexArray(s.bodyVao),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,this.count)),v.count>0&&!(this.skip&2)&&(a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE),w=s.pPart,a.useProgram(w.prog),a.uniform2f(w.u.uRes,r.w,r.h),a.uniform3f(w.u.uView,p,b,y),a.uniform1f(w.u.uSizeK,2.4),a.bindVertexArray(s.partVao),a.drawArrays(a.POINTS,0,v.count));const _=s.trail;if(_){a.bindFramebuffer(a.FRAMEBUFFER,_.fb),a.viewport(0,0,_.w,_.h),this.trailClear&&(a.clearColor(0,0,0,1),a.clear(a.COLOR_BUFFER_BIT),this.trailClear=!1),a.enable(a.BLEND),w=s.pSolid,a.useProgram(w.prog);const M=1-Math.pow(1-.16,c*60);if(a.blendFunc(a.ZERO,a.ONE_MINUS_SRC_ALPHA),a.uniform4f(w.u.uColor,0,0,0,Math.min(1,Math.max(.02,M))),this.fullscreen(),a.blendEquation(a.FUNC_REVERSE_SUBTRACT),a.blendFunc(a.ONE,a.ONE),a.uniform4f(w.u.uColor,1.5/255,1.5/255,1.5/255,0),this.fullscreen(),a.blendEquation(a.FUNC_ADD),v.count>0){w=s.pTrail,a.useProgram(w.prog),a.uniform2f(w.u.uRes,_.w,_.h);const L=_.w/r.w;a.uniform3f(w.u.uView,p*L,b*L,y*L),a.uniform1f(w.u.uSizeK,2),a.bindVertexArray(s.partVao),a.drawArrays(a.POINTS,0,v.count)}}a.disable(a.BLEND);const R=(S,M,L,N)=>{a.bindFramebuffer(a.FRAMEBUFFER,N.fb),a.viewport(0,0,N.w,N.h);const D=s.pDown;a.useProgram(D.prog),this.bindTex(0,S,D.u.uSrc),a.uniform2f(D.u.uTexel,1/M,1/L),this.fullscreen()},k=S=>{const M=s.pBlur;a.useProgram(M.prog),a.bindFramebuffer(a.FRAMEBUFFER,S[1].fb),a.viewport(0,0,S[1].w,S[1].h),this.bindTex(0,S[0].tex[0],M.u.uSrc),a.uniform2f(M.u.uDir,1/S[0].w,0),this.fullscreen(),a.bindFramebuffer(a.FRAMEBUFFER,S[0].fb),this.bindTex(0,S[1].tex[0],M.u.uSrc),a.uniform2f(M.u.uDir,0,1/S[0].h),this.fullscreen()};R(r.tex[1],r.w,r.h,s.b1[0]),k(s.b1);const E=s.b2.length===2;E&&(R(s.b1[0].tex[0],s.b1[0].w,s.b1[0].h,s.b2[0]),k(s.b2)),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,this.canvas.width,this.canvas.height),w=s.pComp,a.useProgram(w.prog),this.bindTex(0,r.tex[0],w.u.uScene),this.bindTex(1,s.b1[0].tex[0],w.u.uBloom1),this.bindTex(2,E?s.b2[0].tex[0]:s.black,w.u.uBloom2),this.bindTex(3,_?_.tex[0]:s.black,w.u.uTrail),this.bindTex(4,s.field,w.u.uField),a.uniform1f(w.u.uBloom2On,E?1:0),a.uniform1f(w.u.uTrailOn,_?1:0),a.uniform1f(w.u.uDistort,n.distort?1:0),a.uniform2f(w.u.uRes,this.canvas.width,this.canvas.height);const T=this.canvas.width/r.w;a.uniform3f(w.u.uView,p*T,b*T,y*T),a.uniform2f(w.u.uGrid,this.gw,this.gh),a.uniform1f(w.u.uTime,this.time),this.fullscreen(),s.glow=E?s.b2[0].tex[0]:s.b1[0].tex[0]}snap(){this.needReset=!0}stats(){const e=this.level;return{renderer:"living",engine:"v3",quality:e.name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],bodies:this.count,particles:this.particles.count,moves:this.tracker.moves,births:this.tracker.births,deaths:this.tracker.deaths,ticksPerFrame:this.ticksPerFrame,totals:{...this.totals},packMs:Math.round(this.packMs*1e3)/1e3,trackMs:Math.round(this.trackMs*1e3)/1e3,trails:e.trails,distort:e.distort,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.s.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const ht=()=>{const i=new Float32Array(16);return i[0]=i[5]=i[10]=i[15]=1,i};function bo(i,e,t){for(let o=0;o<4;o++){const s=t[o*4],a=t[o*4+1],r=t[o*4+2],n=t[o*4+3];i[o*4]=e[0]*s+e[4]*a+e[8]*r+e[12]*n,i[o*4+1]=e[1]*s+e[5]*a+e[9]*r+e[13]*n,i[o*4+2]=e[2]*s+e[6]*a+e[10]*r+e[14]*n,i[o*4+3]=e[3]*s+e[7]*a+e[11]*r+e[15]*n}return i}function yo(i,e,t,o,s,a=0,r=0){const n=1/Math.tan(e/2);return i.fill(0),i[0]=n/t,i[5]=n,i[8]=-a,i[9]=-r,i[10]=(s+o)/(o-s),i[11]=-1,i[14]=2*s*o/(o-s),i}function xo(i,e,t,o,s,a,r,n=0,c=1,l=0){let u=e-s,f=t-a,d=o-r,v=Math.hypot(u,f,d)||1;u/=v,f/=v,d/=v;let g=c*d-l*f,x=l*u-n*d,p=n*f-c*u;v=Math.hypot(g,x,p)||1,g/=v,x/=v,p/=v;const b=f*p-d*x,y=d*g-u*p,A=u*x-f*g;return i[0]=g,i[1]=b,i[2]=u,i[3]=0,i[4]=x,i[5]=y,i[6]=f,i[7]=0,i[8]=p,i[9]=A,i[10]=d,i[11]=0,i[12]=-(g*e+x*t+p*o),i[13]=-(b*e+y*t+A*o),i[14]=-(u*e+f*t+d*o),i[15]=1,i}function wo(i,e){const t=e[0],o=e[1],s=e[2],a=e[3],r=e[4],n=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],v=e[11],g=e[12],x=e[13],p=e[14],b=e[15],y=t*n-o*r,A=t*c-s*r,w=t*l-a*r,_=o*c-s*n,R=o*l-a*n,k=s*l-a*c,E=u*x-f*g,T=u*p-d*g,S=u*b-v*g,M=f*p-d*x,L=f*b-v*x,N=d*b-v*p;let D=y*N-A*L+w*M+_*S-R*T+k*E;return D?(D=1/D,i[0]=(n*N-c*L+l*M)*D,i[1]=(s*L-o*N-a*M)*D,i[2]=(x*k-p*R+b*_)*D,i[3]=(d*R-f*k-v*_)*D,i[4]=(c*S-r*N-l*T)*D,i[5]=(t*N-s*S+a*T)*D,i[6]=(p*w-g*k-b*A)*D,i[7]=(u*k-d*w+v*A)*D,i[8]=(r*L-n*S+l*E)*D,i[9]=(o*S-t*L-a*E)*D,i[10]=(g*R-x*w+b*y)*D,i[11]=(f*w-u*R-v*y)*D,i[12]=(n*T-r*M-c*E)*D,i[13]=(t*M-o*T+s*E)*D,i[14]=(x*A-g*_-p*y)*D,i[15]=(u*_-f*A+d*y)*D,i):null}const Ht=(i,e,t)=>i<e?e:i>t?t:i,Eo=(i,e,t)=>{const o=Ht((t-i)/(e-i),0,1);return o*o*(3-2*o)},ms=1.2;class _o extends yt{constructor(){super(...arguments);h(this,"proj",ht());h(this,"viewM",ht());h(this,"viewProj",ht());h(this,"inv",ht());h(this,"eye",[0,0,1]);h(this,"fovy",34*Math.PI/180);h(this,"basePitch",.2);h(this,"macroPitch",.58);h(this,"orbit",{yaw:0,pitch:0});h(this,"near",1);h(this,"far",2e3)}update(){const t=this.fit,o=this.camera,s=t.scale*o.zoom,a=Math.tan(this.fovy/2),r=this.cssH/(s*2*a),n=Ht(this.basePitch+this.macroPitch*Eo(1,6,o.zoom)+this.orbit.pitch,-.2,1.2),c=Ht(this.orbit.yaw,-.9,.9),l=o.cx,u=-o.cy,f=ms,d=l+r*Math.sin(c)*Math.cos(n),v=u+r*Math.sin(n),g=f+r*Math.cos(n)*Math.cos(c);this.eye=[d,v,g];const x=t.x+t.w/2,p=t.y+t.h/2,b=x/this.cssW*2-1,y=1-p/this.cssH*2;this.near=Math.max(.5,r*.05),this.far=r*4+400,yo(this.proj,this.fovy,this.cssW/this.cssH,this.near,this.far,b,y),xo(this.viewM,d,v,g,l,u,f),bo(this.viewProj,this.proj,this.viewM),wo(this.inv,this.viewProj)}toGrid(t,o){this.update();const s=t/this.cssW*2-1,a=1-o/this.cssH*2,r=ps(this.inv,s,a,-1),n=ps(this.inv,s,a,1),c=n[2]-r[2],l=Math.abs(c)<1e-9?0:(ms-r[2])/c,u=r[0]+(n[0]-r[0])*l,f=r[1]+(n[1]-r[1])*l;return{x:u,y:-f}}toCell(t,o){const s=this.toGrid(t,o),a=Math.floor(s.x),r=Math.floor(s.y);return a<0||r<0||a>=this.gw||r>=this.gh?null:{x:a,y:r}}project(t,o,s){const a=this.viewProj,r=a[0]*t+a[4]*o+a[8]*s+a[12],n=a[1]*t+a[5]*o+a[9]*s+a[13],c=a[3]*t+a[7]*o+a[11]*s+a[15];return{x:(r/c+1)/2*this.cssW,y:(1-n/c)/2*this.cssH}}}function ps(i,e,t,o){const s=i[0]*e+i[4]*t+i[8]*o+i[12],a=i[1]*e+i[5]*t+i[9]*o+i[13],r=i[2]*e+i[6]*t+i[10]*o+i[14],n=i[3]*e+i[7]*t+i[11]*o+i[15];return[s/n,a/n,r/n]}const gt=1,Xt=2,qe=new Uint8Array(8);qe[m.MESH]=1;qe[m.CRYSTAL]=1;qe[m.REPLICATOR]=1;qe[m.WALL]=1;class Ao{constructor(e,t,o=600){h(this,"n");h(this,"presence");h(this,"visMat");h(this,"prevType");h(this,"field");h(this,"attr");h(this,"cls");h(this,"dyn");h(this,"wv");h(this,"waveAcc",0);h(this,"waveGain",0);h(this,"touch",{x:0,y:0,on:!1});h(this,"events");h(this,"lastTick",-1);h(this,"frames",0);h(this,"maxDepth",4);h(this,"shapes",[]);this.w=e,this.h=t,this.eventCap=o,this.n=e*t,this.presence=new Float32Array(this.n),this.visMat=new Uint8Array(this.n),this.prevType=new Uint8Array(this.n),this.field=new Uint8Array(this.n*4),this.attr=new Uint8Array(this.n*4),this.cls=new Uint8Array(this.n*4),this.dyn=new Float32Array(this.n*2),this.wv=new Float32Array(this.n),this.events={count:0,x:new Int16Array(o),y:new Int16Array(o),mat:new Uint8Array(o),kind:new Uint8Array(o)}}update(e,t){const o=this.n,s=e.type,a=this.presence,r=this.visMat,n=this.prevType,c=this.events;c.count=0;const l=this.lastTick<0||e.tick<this.lastTick||e.tick-this.lastTick>48,u=l?1:1-Math.exp(-t/65),f=l?1:1-Math.exp(-t/50),d=this.w;if(!l&&e.tick!==this.lastTick)for(let R=0;R<o;R++){const k=n[R],E=s[R];if(k!==E){if(c.count>=this.eventCap)break;if(qe[k]&&k!==m.WALL){const T=c.count++;c.x[T]=R%d,c.y[T]=R/d|0,c.mat[T]=k,c.kind[T]=gt}else if(qe[E]&&E!==m.WALL){const T=c.count++;c.x[T]=R%d,c.y[T]=R/d|0,c.mat[T]=E,c.kind[T]=Xt}}}const v=this.shapes,g=this.maxDepth,x=this.field,p=this.attr,b=this.cls,y=e.temp,A=e.energy,w=e.gene,_=e.params.ambient;for(let R=0;R<o;R++){const k=s[R];let E=a[R];k!==0?(r[R]!==k&&(r[R]===0&&(E=l?1:E),r[R]=k),E+=(1-E)*u):(E-=E*f,E<.004&&(E=0,r[R]=0)),a[R]=E,n[R]=k;const T=r[R],S=v[T],M=R*4;if(T===0||!S)x[M]=0,x[M+1]=0,x[M+3]=0;else{const D=E*S.cover;x[M]=D*255+.5|0,x[M+1]=D*S.depth/g*255+.5|0,x[M+3]=E*S.grain*255+.5|0}let L=(y[R]-Math.max(_,.3))*1.6;k===m.HEATER&&(L=1),x[M+2]=L<=0?0:L>=1?255:L*255|0;const N=E*255+.5|0;b[M]=T===m.REPLICATOR?N:0,b[M+1]=T===m.CRYSTAL?N:0,b[M+2]=T===m.MESH?N:0,b[M+3]=T===m.WALL||T===m.FEED||T===m.HEATER?N:0,p[M]=T,p[M+1]=A[R],p[M+2]=w[R],p[M+3]=Math.min(255,Math.max(0,y[R]*255))|0}return this.closeGaps(),this.deform(l?0:t),this.lastTick=e.tick,this.frames++,l}deform(e){const t=this.n,o=this.w,s=this.h,a=this.dyn,r=this.wv,n=this.events,c=this.presence;if(e<=0){a.fill(0),r.fill(0),this.waveAcc=0;return}const l=Math.exp(-e/280);for(let f=0;f<t;f++)a[f*2+1]*=l;const u=this.waveGain;for(let f=0;f<n.count;f++){const d=n.y[f]*o+n.x[f],v=n.kind[f]===gt;a[d*2+1]=Math.max(a[d*2+1],v?.8:1),u>0&&(r[d]+=v?-40:30)}if(!(u<=0)){if(this.touch.on){const f=this.touch.x|0,d=this.touch.y|0;for(let v=-2;v<=2;v++)for(let g=-2;g<=2;g++){const x=f+g,p=d+v;x>0&&p>0&&x<o-1&&p<s-1&&(r[p*o+x]-=3*e/16.7)}}for(this.waveAcc=Math.min(this.waveAcc+e,67);this.waveAcc>=16.7;){this.waveAcc-=16.7;for(let f=1;f<s-1;f++){let d=f*o+1;for(let v=1;v<o-1;v++,d++){const g=a[d*2],x=a[(d-1)*2]+a[(d+1)*2]+a[(d-o)*2]+a[(d+o)*2]-4*g,p=c[d]>.3?.9:.55;r[d]=(r[d]+x*.2*60)*p-g*1.5}}for(let f=0;f<t;f++){const d=a[f*2]+r[f]/60;a[f*2]=d>1.5?1.5:d<-1.5?-1.5:d}}}}closeGaps(){const e=this.w,t=this.h,o=this.field,s=this.visMat,a=this.presence,r=this.maxDepth;for(let n=1;n<t-1;n++)for(let c=1;c<e-1;c++){const l=n*e+c,u=s[l];if(u===m.CRYSTAL||u===m.MESH||u===m.WALL)continue;const f=s[l-1],d=s[l+1],v=s[l-e],g=s[l+e],x=f===m.WALL||f===m.MESH||f===m.CRYSTAL?f:d===m.WALL||d===m.MESH||d===m.CRYSTAL?d:0;if(x&&(v===x||g===x?x:0)&&u!==m.FEED){const E=this.shapes[x];if(E&&E.cover>0){const T=.42*E.cover,S=l*4,M=T*255+.5|0;M>o[S]&&(o[S]=M,o[S+1]=Math.max(o[S+1],T*E.depth/r*255+.5|0))}}let b=0,y=0,A=0;for(let E=-1;E<=1;E++)for(let T=-1;T<=1;T++){if(!T&&!E)continue;const S=l+E*e+T,M=s[S];(M===m.CRYSTAL||M===m.MESH)&&(y===0||M===y)&&(y=M,b++,A+=a[S])}if(b<5)continue;const w=this.shapes[y];if(!w)continue;const _=A/b*.9*w.cover,R=l*4,k=_*255+.5|0;k>o[R]&&(o[R]=k,o[R+1]=Math.max(o[R+1],_*w.depth/r*255+.5|0),o[R+3]=0)}}}const vs={metal:0,organic:1,nano:2,materials:3},Qe={shape:{depth:0,cover:0,grain:0},albedo:[0,0,0],metal:0,rough:1,emit:0,emitColor:[0,0,0],special:0,sss:0},q=i=>({...Qe,...i});function ut(i){const e=Math.hypot(i[0],i[1],i[2]);return[i[0]/e,i[1]/e,i[2]/e]}const gs={metal:{id:"metal",name:"A · Programmable metal",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:ut([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const i=[];return i[m.EMPTY]=Qe,i[m.WALL]=q({shape:{depth:3.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),i[m.FEED]=q({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.46,special:3}),i[m.CRYSTAL]=q({shape:{depth:2.9,cover:1,grain:0},albedo:[.14,.62,.58],metal:.15,rough:.05,special:1,emit:.1,emitColor:[.3,1,.85]}),i[m.MESH]=q({shape:{depth:2.3,cover:1,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),i[m.REPLICATOR]=q({shape:{depth:2.1,cover:1,grain:.15},albedo:[.92,.94,.97],metal:1,rough:.16,special:2}),i[m.HEATER]=q({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:.55,emitColor:[1,.42,.12]}),i})()},organic:{id:"organic",name:"B · Artificial biology",maxDepth:4,iso:[.08,.66,.5,1],plate:[.02,0,.6,1],light:{dir:ut([-.45,.7,.6]),color:[1,.95,.9]},exposure:1.15,bloom:.7,mats:(()=>{const i=[];return i[m.EMPTY]=Qe,i[m.WALL]=q({shape:{depth:3.2,cover:1,grain:0},albedo:[.62,.52,.42],rough:.5,sss:.9}),i[m.FEED]=q({shape:{depth:1.9,cover:.95,grain:.85},albedo:[.92,.85,.42],rough:.3,special:3,sss:.6}),i[m.CRYSTAL]=q({shape:{depth:2.8,cover:1,grain:0},albedo:[.5,.95,.95],rough:.15,special:1,sss:.75,emit:.2,emitColor:[.3,1,.9]}),i[m.MESH]=q({shape:{depth:2.4,cover:1,grain:0},albedo:[.85,.38,.82],rough:.35,special:4,sss:.55}),i[m.REPLICATOR]=q({shape:{depth:2.5,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.5}),i[m.HEATER]=q({shape:{depth:2.6,cover:1,grain:0},albedo:[1,.32,.22],rough:.4,special:5,emit:1.4,emitColor:[1,.3,.12],sss:.8}),i})()},nano:{id:"nano",name:"C · Nanostructures",maxDepth:4,iso:[.16,.6,0,.35],plate:[.085,.35,.48,1],light:{dir:ut([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const i=[];return i[m.EMPTY]=Qe,i[m.WALL]=q({shape:{depth:2.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),i[m.FEED]=q({shape:{depth:0,cover:0,grain:0},albedo:[.95,.72,.38],metal:1,rough:.28,special:3}),i[m.CRYSTAL]=q({shape:{depth:0,cover:0,grain:0},albedo:[.3,.95,.82],metal:.2,rough:.06,special:1}),i[m.MESH]=q({shape:{depth:0,cover:0,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),i[m.REPLICATOR]=q({shape:{depth:0,cover:0,grain:0},albedo:[.92,.94,.97],metal:1,rough:.12,special:2}),i[m.HEATER]=q({shape:{depth:0,cover:0,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:1.6,emitColor:[1,.42,.12]}),i})()},materials:{id:"materials",name:"v5 · Advanced materials",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:ut([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.6,wave:.45,shell:3.3,phys:1,mats:(()=>{const i=[];return i[m.EMPTY]=Qe,i[m.WALL]=q({shape:{depth:3.4,cover:1,grain:0},albedo:[.46,.48,.52],metal:1,rough:.3}),i[m.FEED]=q({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.42,special:3}),i[m.CRYSTAL]=q({shape:{depth:3.2,cover:1,grain:0},albedo:[.14,.62,.58],metal:0,rough:.03,special:1,emit:.12,emitColor:[.3,1,.85]}),i[m.MESH]=q({shape:{depth:.9,cover:1,grain:0},albedo:[.56,.46,1],metal:.7,rough:.32,special:4}),i[m.REPLICATOR]=q({shape:{depth:2.6,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.55}),i[m.HEATER]=q({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.56,.36],metal:1,rough:.36,special:5,emit:.6,emitColor:[1,.42,.12]}),i})()}};function bs(i){const e=new Float32Array(32),t=new Float32Array(32),o=new Float32Array(24);return i.mats.forEach((s,a)=>{s&&(e.set([...s.albedo,s.metal],a*4),t.set([s.rough,s.emit,s.special,s.sss],a*4),o.set(s.emitColor,a*3))}),{A:e,B:t,E:o}}function To(i,e,t,o,s){const a=Math.round((t-i)*s)+1,r=Math.round((o-e)*s)+1,n=new Float32Array(a*r*2);for(let u=0;u<r;u++)for(let f=0;f<a;f++){const d=(u*a+f)*2;n[d]=i+f/(a-1)*(t-i),n[d+1]=e+u/(r-1)*(o-e)}const c=new Uint32Array((a-1)*(r-1)*6);let l=0;for(let u=0;u<r-1;u++)for(let f=0;f<a-1;f++){const d=u*a+f,v=d+1,g=d+a,x=g+1;f+u&1?(c[l++]=d,c[l++]=g,c[l++]=v,c[l++]=v,c[l++]=g,c[l++]=x):(c[l++]=d,c[l++]=g,c[l++]=x,c[l++]=d,c[l++]=x,c[l++]=v)}return{pos:n,idx:c}}class Ee{constructor(){h(this,"p",[]);h(this,"n",[]);h(this,"i",[])}tri(e,t,o,s=!1,a){const r=this.p.length/3;let n,c,l;const u=t[0]-e[0],f=t[1]-e[1],d=t[2]-e[2],v=o[0]-e[0],g=o[1]-e[1],x=o[2]-e[2];n=f*x-d*g,c=d*v-u*x,l=u*g-f*v;const p=Math.hypot(n,c,l)||1;n/=p,c/=p,l/=p;for(const b of[e,t,o])if(this.p.push(b[0],b[1],b[2]),s&&a){const y=b[0]-a[0],A=b[1]-a[1],w=b[2]-a[2],_=Math.hypot(y,A,w)||1;this.n.push(y/_,A/_,w/_)}else this.n.push(n,c,l);this.i.push(r,r+1,r+2)}build(){return{pos:new Float32Array(this.p),nrm:new Float32Array(this.n),idx:new Uint16Array(this.i)}}}function Mo(i){const e=(1+Math.sqrt(5))/2;let t=[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]].map(s=>{const a=Math.hypot(s[0],s[1],s[2]);return[s[0]/a,s[1]/a,s[2]/a]}),o=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let s=0;s<i;s++){const a=new Map,r=(c,l)=>{const u=c<l?`${c}_${l}`:`${l}_${c}`,f=a.get(u);if(f!==void 0)return f;const d=[(t[c][0]+t[l][0])/2,(t[c][1]+t[l][1])/2,(t[c][2]+t[l][2])/2],v=Math.hypot(d[0],d[1],d[2]);return t.push([d[0]/v,d[1]/v,d[2]/v]),a.set(u,t.length-1),t.length-1},n=[];for(const[c,l,u]of o){const f=r(c,l),d=r(l,u),v=r(u,c);n.push([c,f,v],[l,d,f],[u,v,d],[f,d,v])}o=n,t=t.slice()}return{v:t,f:o}}function Pt(i,e,t,o){const{v:s,f:a}=Mo(o);for(const[r,n,c]of a){const l=[r,n,c].map(f=>[e[0]+s[f][0]*t[0],e[1]+s[f][1]*t[1],e[2]+s[f][2]*t[2]]),u=i.p.length/3;for(let f=0;f<3;f++){const d=[r,n,c][f];i.p.push(l[f][0],l[f][1],l[f][2]);const v=s[d][0]/t[0],g=s[d][1]/t[1],x=s[d][2]/t[2],p=Math.hypot(v,g,x);i.n.push(v/p,g/p,x/p)}i.i.push(u,u+1,u+2)}}function Bt(i,e,t,o,s,a,r,n){const c=s/2,l=a/2,u=[];for(const f of[-1,1])for(const d of[-1,1])for(const v of[0,1]){const g=e+f*c,x=t+d*l,p=o+v*r;u.push([g-f*n,x,p],[g,x-d*n,p],[g,x,p-(v?1:-1)*n])}pt(i,u)}function ys(i,e,t,o,s,a){const r=[];for(const n of[-1,1])for(const c of[-1,1])for(const l of[0,1])r.push([i+n*o/2,e+c*s/2,t+l*a]);return r}function pt(i,e){const t=e.length,o=[0,0,0];for(const n of e)o[0]+=n[0]/t,o[1]+=n[1]/t,o[2]+=n[2]/t;const s=[];for(let n=0;n<t;n++)for(let c=n+1;c<t;c++)for(let l=c+1;l<t;l++){const u=e[n],f=e[c],d=e[l],v=f[0]-u[0],g=f[1]-u[1],x=f[2]-u[2],p=d[0]-u[0],b=d[1]-u[1],y=d[2]-u[2];let A=g*y-x*b,w=x*p-v*y,_=v*b-g*p;const R=Math.hypot(A,w,_);if(R<1e-9)continue;A/=R,w/=R,_/=R;let k=0,E=0;for(let M=0;M<t;M++){const L=(e[M][0]-u[0])*A+(e[M][1]-u[1])*w+(e[M][2]-u[2])*_;if(L>1e-6?k++:L<-1e-6&&E++,k&&E)break}if(k&&E)continue;const T=(o[0]-u[0])*A+(o[1]-u[1])*w+(o[2]-u[2])*_,S=`${Math.round(A*1e4)},${Math.round(w*1e4)},${Math.round(_*1e4)}`;s.push([n,c,l,T>0?1:0,0]),s[s.length-1].key=S}const a=new Map,r=new Map;for(const n of s){const c=n.key,l=a.get(c)??new Set;l.add(n[0]),l.add(n[1]),l.add(n[2]),a.set(c,l),r.set(c,n[3])}for(const[n,c]of a){const[l,u,f]=n.split(",").map(k=>Number(k)/1e4);let d=[l,u,f];r.get(n)&&(d=[-l,-u,-f]);const v=[...c],g=[0,0,0];for(const k of v)g[0]+=e[k][0]/v.length,g[1]+=e[k][1]/v.length,g[2]+=e[k][2]/v.length;const x=Math.abs(d[0])<.9?[1,0,0]:[0,1,0];let p=d[1]*x[2]-d[2]*x[1],b=d[2]*x[0]-d[0]*x[2],y=d[0]*x[1]-d[1]*x[0];const A=Math.hypot(p,b,y);p/=A,b/=A,y/=A;const w=d[1]*y-d[2]*b,_=d[2]*p-d[0]*y,R=d[0]*b-d[1]*p;v.sort((k,E)=>{const T=e[k],S=e[E],M=Math.atan2((T[0]-g[0])*w+(T[1]-g[1])*_+(T[2]-g[2])*R,(T[0]-g[0])*p+(T[1]-g[1])*b+(T[2]-g[2])*y),L=Math.atan2((S[0]-g[0])*w+(S[1]-g[1])*_+(S[2]-g[2])*R,(S[0]-g[0])*p+(S[1]-g[1])*b+(S[2]-g[2])*y);return M-L});for(let k=1;k+1<v.length;k++){const E=e[v[0]],T=e[v[k]],S=e[v[k+1]],M=i.p.length/3;i.p.push(...E,...T,...S),i.n.push(...d,...d,...d);const L=(T[1]-E[1])*(S[2]-E[2])-(T[2]-E[2])*(S[1]-E[1]),N=(T[2]-E[2])*(S[0]-E[0])-(T[0]-E[0])*(S[2]-E[2]),D=(T[0]-E[0])*(S[1]-E[1])-(T[1]-E[1])*(S[0]-E[0]);L*d[0]+N*d[1]+D*d[2]>=0?i.i.push(M,M+1,M+2):i.i.push(M,M+2,M+1)}}}function Ro(){const i=[];{const e=new Ee;Pt(e,[0,0,.4],[.42,.42,.36],1),i.push(e.build())}{const e=new Ee,t=[];for(let o=0;o<6;o++){const s=o/6*Math.PI*2;t.push([Math.cos(s)*.48,Math.sin(s)*.48,.62])}pt(e,[...t,[0,0,1.55],[0,0,.05]]),i.push(e.build())}{const e=new Ee;Bt(e,0,0,.35,.5,.5,.5,.1),i.push(e.build())}{const e=new Ee;Pt(e,[0,0,.42],[.46,.34,.32],1),Pt(e,[.22,0,.62],[.15,.15,.12],1),i.push(e.build())}{const e=new Ee;Bt(e,0,0,0,.94,.94,.9,.16),i.push(e.build())}{const e=new Ee;Bt(e,.5,0,.5,1,.16,.16,.04),i.push(e.build())}{const e=new Ee;pt(e,ys(0,0,.35,.5,.5,.5)),i.push(e.build())}{const e=new Ee;pt(e,ys(.5,0,.5,1,.16,.16)),i.push(e.build())}return i}const ze=8;class xs{constructor(e){h(this,"x");h(this,"y");h(this,"z");h(this,"vx");h(this,"vy");h(this,"vz");h(this,"life");h(this,"max");h(this,"size");h(this,"r");h(this,"g");h(this,"b");h(this,"tx");h(this,"ty");h(this,"kind");h(this,"gs");h(this,"out");h(this,"count",0);h(this,"cap");this.capacity=e;const t=()=>new Float32Array(e);this.x=t(),this.y=t(),this.z=t(),this.vx=t(),this.vy=t(),this.vz=t(),this.life=t(),this.max=t(),this.size=t(),this.r=t(),this.g=t(),this.b=t(),this.tx=t(),this.ty=t(),this.kind=new Uint8Array(e),this.gs=t(),this.out=new Float32Array(e*ze),this.cap=e}spawn(e,t,o,s,a,r,n,c,l,u,f,d=NaN,v=NaN,g=0,x=1){if(this.count>=this.cap)return;const p=this.count++;this.kind[p]=g,this.gs[p]=x,this.x[p]=e,this.y[p]=t,this.z[p]=o,this.vx[p]=s,this.vy[p]=a,this.vz[p]=r,this.life[p]=this.max[p]=n,this.size[p]=c,this.r[p]=l,this.g[p]=u,this.b[p]=f,this.tx[p]=d,this.ty[p]=v}step(e,t,o,s,a){let r=0;const n=Math.exp(-a*e);for(;r<this.count;){if(this.life[r]-=e,this.life[r]<=0){this.kill(r);continue}if(this.tx[r]===this.tx[r]){const c=1-Math.exp(-e*9);this.x[r]+=(this.tx[r]-this.x[r])*c,this.y[r]+=(this.ty[r]-this.y[r])*c,this.z[r]+=(.9-this.z[r])*c}else{const c=s*this.gs[r];this.vx[r]=this.vx[r]*n+t*c*e,this.vy[r]=this.vy[r]*n+o*c*e,this.vz[r]=this.vz[r]*n-c*.6*e,this.x[r]+=this.vx[r]*e,this.y[r]+=this.vy[r]*e,this.z[r]+=this.vz[r]*e,this.z[r]<.15&&(this.z[r]=.15,this.vz[r]=Math.abs(this.vz[r])*.35,this.vx[r]*=.6,this.vy[r]*=.6)}r++}return this.count}kill(e){const t=--this.count;e!==t&&(this.x[e]=this.x[t],this.y[e]=this.y[t],this.z[e]=this.z[t],this.vx[e]=this.vx[t],this.vy[e]=this.vy[t],this.vz[e]=this.vz[t],this.life[e]=this.life[t],this.max[e]=this.max[t],this.size[e]=this.size[t],this.r[e]=this.r[t],this.g[e]=this.g[t],this.b[e]=this.b[t],this.tx[e]=this.tx[t],this.ty[e]=this.ty[t],this.kind[e]=this.kind[t],this.gs[e]=this.gs[t])}pack(e){const t=this.out;for(let o=0;o<this.count;o++){const s=this.life[o]/this.max[o],a=o*ze;t[a]=this.x[o],t[a+1]=this.y[o],t[a+2]=this.z[o],t[a+3]=this.size[o]*(e?.4+.6*s:1),t[a+4]=this.r[o],t[a+5]=this.g[o],t[a+6]=this.b[o],t[a+7]=this.kind[o]+Math.min(.999,s*2.5)}return this.count}clear(){this.count=0}}const jt={k:0,c:0,damp:.5,sag:0,burst:0,pull:0,crack:0},pe=[];pe[m.EMPTY]=jt;pe[m.WALL]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};pe[m.HEATER]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};pe[m.FEED]={k:70,c:50,damp:.86,sag:2,burst:10,pull:4,crack:0};pe[m.CRYSTAL]={k:420,c:260,damp:.9,sag:0,burst:16,pull:8,crack:18};pe[m.MESH]={k:170,c:190,damp:.93,sag:1,burst:12,pull:10,crack:7};pe[m.REPLICATOR]={k:42,c:120,damp:.965,sag:7,burst:9,pull:7,crack:0};const qs=new Float32Array(8),Gs=new Float32Array(8),Ys=new Float32Array(8),$s=new Float32Array(8),Ws=new Float32Array(8);for(let i=0;i<8;i++){const e=pe[i]??jt;qs[i]=e.k,Gs[i]=e.c,Ys[i]=e.damp,$s[i]=e.sag,Ws[i]=i===m.CRYSTAL?1.6:i===m.MESH?1.2:i===m.REPLICATOR?.7:1}const ws=32896,_e=1.3,Ae=1/60,Nt=160,ft=64;class So{constructor(e,t){h(this,"n");h(this,"phys");h(this,"phys32");h(this,"flow");h(this,"ux");h(this,"uy");h(this,"vx");h(this,"vy");h(this,"dmg");h(this,"energy");h(this,"tFast");h(this,"tSlow");h(this,"front");h(this,"heal");h(this,"melt");h(this,"scratch");h(this,"walkers",[]);h(this,"acc",0);h(this,"lastTouch",{x:0,y:0,on:!1});h(this,"settled",!1);h(this,"parity",0);h(this,"debris",{count:0,x:new Float32Array(ft),y:new Float32Array(ft),mat:new Uint8Array(ft)});h(this,"gain",1);h(this,"idle",!1);h(this,"rnd",2654435769);this.w=e,this.h=t;const o=this.n=e*t;this.phys=new Uint8Array(o*4),this.phys32=new Uint32Array(this.phys.buffer);for(let s=0;s<o;s++)this.phys32[s]=ws;this.flow=new Uint8Array(o*4),this.ux=new Float32Array(o),this.uy=new Float32Array(o),this.vx=new Float32Array(o),this.vy=new Float32Array(o),this.dmg=new Float32Array(o),this.energy=new Float32Array(o),this.tFast=new Float32Array(o),this.tSlow=new Float32Array(o),this.front=new Float32Array(o),this.heal=new Float32Array(o),this.melt=new Float32Array(o),this.scratch=new Float32Array(o)}rand(){let e=this.rnd;return e^=e<<13,e^=e>>>17,e^=e<<5,this.rnd=e>>>0,this.rnd/4294967296}reset(e){this.ux.fill(0),this.uy.fill(0),this.vx.fill(0),this.vy.fill(0),this.dmg.fill(0),this.front.fill(0),this.heal.fill(0),this.melt.fill(0),this.walkers.length=0,this.acc=0;const t=e.temp,o=e.energy,s=e.type;for(let a=0;a<this.n;a++)this.tFast[a]=this.tSlow[a]=t[a],this.energy[a]=s[a]===m.MESH||s[a]===m.REPLICATOR?o[a]/255:0;this.settled=!1}update(e,t,o,s,a){s&&this.reset(e);const r=this.n,n=this.w,c=this.h,l=t.presence,u=t.visMat,f=this.ux,d=this.uy,v=this.vx,g=this.vy,x=Math.min(Math.max(o,0),100)/1e3,p=this.gain;this.debris.count=0;const b=t.events;if(!s){const O=Math.min(b.count,220);for(let V=0;V<O;V++){const P=b.count<=O?V:Math.floor(V*b.count/O),B=b.x[P],U=b.y[P],C=b.mat[P],I=pe[C]??jt,Y=b.kind[P]===gt,z=(Y?I.burst:-I.pull)*p;if(z!==0)for(let J=-2;J<=2;J++)for(let j=-2;j<=2;j++){if(!j&&!J)continue;const Z=B+j,Q=U+J;if(Z<1||Q<1||Z>=n-1||Q>=c-1)continue;const H=Math.hypot(j,J);if(H>2.3)continue;const ee=Q*n+Z,se=z/H*(1-H/3);v[ee]+=j/H*se,g[ee]+=J/H*se}const K=U*n+B;Y?(I.crack>0&&this.walkers.length<Nt&&this.rand()<(C===m.CRYSTAL?.35:.2)&&this.startCrack(B,U,C),this.dmg[K]=Math.max(this.dmg[K],.8)):b.kind[P]===Xt&&(this.heal[K]=1)}}this.stepCracks(t);const y=e.temp,A=e.energy,w=e.type,_=x*2,R=1-Math.exp(-_/.12),k=1-Math.exp(-_/.9),E=1-Math.exp(-_/.25),T=1-Math.exp(-_/.35),S=Math.exp(-_/2.4),M=Math.exp(-_/1.6),L=Math.exp(-_/.8),N=Math.exp(-_/.7),D=_*1.6,$=this.energy,Fe=this.scratch,Ce=this.tFast,W=this.tSlow,_t=this.front,De=this.melt,at=this.dmg,At=this.heal;let Tt=0;this.parity^=1;for(let O=this.parity;O<c;O+=2){const V=(O+1)*n;for(let P=O*n;P<V;P++){const B=y[P],U=Ce[P]+=(B-Ce[P])*R,C=W[P]+=(B-W[P])*k,I=(U-C)*6;_t[P]=I>0?I>1?1:I:0;const Y=w[P],z=Y===m.MESH||Y===m.REPLICATOR?A[P]*(1/255):0;$[P]+=(z-$[P])*E;const K=u[P];let J=0;if(B>.5&&(K===m.CRYSTAL||K===m.MESH||K===m.REPLICATOR||K===m.FEED)){const H=B>=.8?1:(B-.5)*3.3333333333333335;J=H*H*(3-2*H)*l[P]}const j=De[P];if(J!==0||j!==0){const H=j+(J-j)*T;De[P]=H<.004?0:H}let Z=at[P];Z>0&&(Z*=K===m.CRYSTAL?S:K===m.MESH?M:L,Z-=At[P]*D,at[P]=Z<.01?0:Z,Tt++);const Q=At[P];Q!==0&&(At[P]=Q<.01?0:Q*N)}}for(let O=1;O<c-1;O++){let V=O*n+1;for(let P=1;P<n-1;P++,V++){if(l[V]<.3){Fe[V]=$[V]*.9;continue}const B=$[V-1]+$[V+1]+$[V-n]+$[V+n]-4*$[V];Fe[V]=$[V]+B*.12}}for(let O=1;O<c-1;O++)for(let V=1,P=O*n+1;V<n-1;V++,P++)$[P]=Fe[P];const Kt=e.params.gx,Zt=e.params.gy;this.acc=Math.min(this.acc+x,Ae*2);let Mt=0,Rt=0;a.on&&this.lastTouch.on&&(Mt=a.x-this.lastTouch.x,Rt=a.y-this.lastTouch.y),this.lastTouch.on=a.on,this.lastTouch.x=a.x,this.lastTouch.y=a.y;let St=0;for(;this.acc>=Ae;){if(this.acc-=Ae,a.on){const U=a.x,C=a.y,I=4.5,Y=Math.max(1,Math.floor(U-I)),z=Math.min(n-2,Math.ceil(U+I)),K=Math.max(1,Math.floor(C-I)),J=Math.min(c-2,Math.ceil(C+I));for(let j=K;j<=J;j++)for(let Z=Y;Z<=z;Z++){const Q=Z+.5-U,H=j+.5-C,ee=Math.hypot(Q,H);if(ee>I)continue;const se=j*n+Z;if(l[se]<.1)continue;const ie=1-ee/I,we=150*ie*p*Ae;ee>.3&&(v[se]+=Q/ee*we,g[se]+=H/ee*we),v[se]+=Mt*7*ie*p,g[se]+=Rt*7*ie*p}Mt=Rt=0}const O=30*p,V=this.melt,P=this.dmg,B=Zt*n+Kt;for(let U=1;U<c-1;U++){let C=U*n+1;for(let I=1;I<n-1;I++,C++){const Y=l[C],z=u[C];if(Y<.05||z===0){if(f[C]!==0||d[C]!==0){const Be=f[C]*.7,Lt=d[C]*.7;f[C]=Be<.002&&Be>-.002?0:Be,d[C]=Lt<.002&&Lt>-.002?0:Lt,v[C]=0,g[C]=0}continue}const K=V[C],J=qs[z]*(1-.8*K),j=f[C],Z=d[C];let Q=0,H=0,ee=0;l[C-1]>.05&&(Q+=f[C-1],H+=d[C-1],ee++),l[C+1]>.05&&(Q+=f[C+1],H+=d[C+1],ee++),l[C-n]>.05&&(Q+=f[C-n],H+=d[C-n],ee++),l[C+n]>.05&&(Q+=f[C+n],H+=d[C+n],ee++);const se=Gs[z]*(1-.5*K)*(1-.7*P[C]);let ie=-J*j+se*(Q-ee*j)-(y[C+1]-y[C-1])*O,we=-J*Z+se*(H-ee*Z)-(y[C+n]-y[C-n])*O;const Pe=($s[z]+40*K)*Y*p;if(Pe>0){const Be=l[C+B]>.3?Pe*.35:Pe;ie+=Kt*Be,we+=Zt*Be}const $e=Ys[z],Js=(v[C]+ie*Ae)*$e,ei=(g[C]+we*Ae)*$e;v[C]=Js,g[C]=ei}}for(let U=0;U<r;U++){const C=v[U],I=g[U];if(C===0&&I===0){(f[U]!==0||d[U]!==0)&&St++;continue}let Y=f[U]+C*Ae,z=d[U]+I*Ae;Y=Y>_e?_e:Y<-_e?-_e:Y,z=z>_e?_e:z<-_e?-_e:z,Y<.002&&Y>-.002&&C<.05&&C>-.05&&(Y=0,v[U]=0),z<.002&&z>-.002&&I<.05&&I>-.05&&(z=0,g[U]=0),f[U]=Y,d[U]=z,(Y!==0||z!==0)&&St++}}const Qt=this.phys32,rt=this.flow,Ye=this.dmg,js=this.front,Ks=this.heal,Zs=this.melt,Qs=Tt>0||this.walkers.length>0;let kt=Tt+this.walkers.length+St;for(let O=0;O<c;O++){const V=O===0||O===c-1;for(let P=0,B=O*n;P<n;P++,B++){const U=f[B],C=d[B];let I=0;if(!V&&P>0&&P<n-1&&l[B]>.05){const Q=(f[B+1]-f[B-1])*.5,H=(d[B+n]-d[B-n])*.5,ee=(f[B+n]-f[B-n]+d[B+1]-d[B-1])*.25,se=Q*Q+H*H+2*ee*ee;if(se>1e-6&&(I=Math.sqrt(se)*4*Ws[u[B]]),Qs){let ie=Ye[B-1];const we=Ye[B+1],Pe=Ye[B-n],$e=Ye[B+n];we>ie&&(ie=we),Pe>ie&&(ie=Pe),$e>ie&&(ie=$e),I+=ie*.45}I>1&&(I=1)}const Y=Ye[B];U===0&&C===0&&I===0&&Y===0?Qt[B]=ws:Qt[B]=128.5+U*98&255|(128.5+C*98&255)<<8|(I*255+.5&255)<<16|(Y*255+.5&255)<<24;const z=B*4,K=$[B];rt[z]=K<=0?0:K>=1?255:K*255|0;const J=js[B],j=Ks[B],Z=Zs[B];rt[z+1]=J*255|0,rt[z+2]=j*255|0,rt[z+3]=Z*255|0,(J>.02||j>0||Z>.02)&&kt++}}this.idle=this.settled&&kt===0,this.settled=kt===0}startCrack(e,t,o){const s=pe[o];let a;o===m.CRYSTAL?a=Math.floor(this.rand()*6)*(Math.PI/3)+(this.rand()-.5)*.25:a=Math.floor(this.rand()*4)*(Math.PI/2);const r=s.crack*(.5+this.rand());this.walkers.push({x:e+.5,y:t+.5,dx:Math.cos(a),dy:Math.sin(a),mat:o,life:r,branch:o===m.CRYSTAL?2:0,grace:4}),this.walkers.length<Nt&&this.walkers.push({x:e+.5,y:t+.5,dx:-Math.cos(a),dy:-Math.sin(a),mat:o,life:r*.7,branch:0,grace:4})}stepCracks(e){const t=this.w,o=this.h,s=e.presence,a=e.visMat,r=this.walkers,n=2;for(let c=r.length-1;c>=0;c--){const l=r[c];let u=!0;for(let f=0;f<n&&u;f++){l.x+=l.dx,l.y+=l.dy;const d=(this.rand()-.5)*(l.mat===m.CRYSTAL?.12:.05),v=l.dx-l.dy*d,g=l.dy+l.dx*d,x=Math.hypot(v,g);l.dx=v/x,l.dy=g/x;const p=l.x|0,b=l.y|0;if(p<1||b<1||p>=t-1||b>=o-1){u=!1;break}const y=b*t+p;if(a[y]!==l.mat||s[y]<.3){if(l.grace>0){l.grace--,this.dmg[y]=Math.max(this.dmg[y],.9);continue}u=!1;break}l.grace=2,this.dmg[y]=1;const A=-l.dy,w=l.dx,_=(l.mat===m.CRYSTAL?14:9)*this.gain;for(let k=-1;k<=1;k+=2)for(let E=1;E<=2;E++){const T=Math.round(l.x+A*k*E-.5),S=Math.round(l.y+w*k*E-.5);if(T<1||S<1||T>=t-1||S>=o-1)continue;const M=S*t+T;this.vx[M]+=A*k*_/E,this.vy[M]+=w*k*_/E}const R=this.debris;if(R.count<ft&&this.rand()<.22){const k=R.count++;R.x[k]=l.x,R.y[k]=l.y,R.mat[k]=l.mat}if(--l.life<=0){u=!1;break}if(l.branch>0&&this.rand()<.12&&r.length<Nt){l.branch--;const k=(this.rand()<.5?1:-1)*(Math.PI/3),E=Math.cos(k),T=Math.sin(k);r.push({x:l.x,y:l.y,dx:l.dx*E-l.dy*T,dy:l.dx*T+l.dy*E,mat:l.mat,life:l.life*.6,branch:0,grace:0})}}u||(r[c]=r[r.length-1],r.pop())}}}const te=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,Ge=`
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

#ifdef DYN
// v6 matter dynamics: per-cell displacement (cells), stress, damage; energy, thermal front, heal, melt
uniform sampler2D u_phys;
uniform sampler2D u_flow;
// backward warp: the matter seen at plate position g came from g - u(g)
// displacement is stored as unorm8 around 128 (98 steps per cell, range +-1.3 cells)
vec2 wp(vec2 g) { return g - (textureLod(u_phys, g / u_grid, 0.0).xy * 255.0 - 128.0) / 98.0; }
float fhash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float fnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(fhash(i), fhash(i + vec2(1, 0)), u.x), mix(fhash(i + vec2(0, 1)), fhash(i + vec2(1, 1)), u.x), u.y);
}
// crack mask from the damage field: a jagged line about half a cell wide along the walker's path
float crackMask(vec2 g, float D) {
  if (D < 0.05) return 0.0;
  return smoothstep(0.55, 0.8, D + (fnoise(g * 2.7) - 0.5) * 0.3 * D);
}
#else
vec2 wp(vec2 g) { return g; }
#endif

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
  float d = F.g / max(c, 1e-3) * u_maxDepth;
#if STYLE == 3 && defined(DYN)
  // v6 surface tension: organic and molten matter behave as liquids. Their coverage is pulled toward a
  // blurred copy, so nearby bodies join through rounded bridges (menisci) and sharp corners bead up.
  float meltT = textureLod(u_flow, g / u_grid, 0.0).a;
  float tens = max(textureLod(u_cls, g / u_grid, 0.0).r * 0.8, meltT);
  if (tens > 0.01) {
    vec4 Fb = fieldLin(g, 1.0);
    c = mix(c, max(c, Fb.r * 1.25), tens);
    d = mix(Fb.g / max(Fb.r, 1e-3) * u_maxDepth, d, smoothstep(0.02, 0.2, F.r));
  }
#endif
  float s = shapeOf(c);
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
#if STYLE == 3 && defined(DYN)
  // melting slumps the body; fracture cuts a groove whose walls the cache shades, shadows and occludes
  h *= 1.0 - 0.45 * meltT;
  {
    float D = textureLod(u_phys, g / u_grid, 0.0).a;
    h -= crackMask(g, D) * min(h * 0.75, 1.6);
  }
#endif
  if (u_wave > 0.0) h += texture(u_dyn, g / u_grid).r * u_wave * smoothstep(0.1, 0.6, s);
  if (u_touch.z > 0.0) {
    vec2 dv = g - u_touch.xy;
    h -= u_touch.z * s * exp(-dot(dv, dv) / (u_touch.w * u_touch.w)) * 1.4;
  }
  return max(h, 0.0) * inside(g);
}

float heightAt(vec2 g) { vec2 q = wp(g); return heightF(q, fieldB(q)); }

/** Cheap height (single bilinear fetch) for shadow and AO marching. */
float heightLin(vec2 g, float lod) {
#ifdef DYN
  if (lod < 0.5) g = wp(g);
#endif
  vec4 F = fieldLin(g, lod);
  return F.g / max(F.r, 1e-3) * u_maxDepth * shapeOf(F.r) * inside(g);
}
`,xt=`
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
`,ot=`
vec3 aces(vec3 x) {
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}
vec3 toSRGB(vec3 c) { return pow(c, vec3(1.0 / 2.2)); }
`,ko=`${te}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,Xs=`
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
`,Lo=`
float shellAt(vec2 g) {
  g = wp(g);
  float c = textureLod(u_cls, g / u_grid, 1.1).r;
  float s = smoothstep(0.18, 0.62, c);
  float breathe = 1.0 + 0.05 * sin(u_time * 1.6 + g.x * 0.37 + g.y * 0.23);
  return u_shell * s * (0.55 + 0.45 * s) * breathe * inside(g);
}
`;function Fo(i){return`${te}#define STYLE ${i}
#define CACHE_PASS 1
${Ge}
${Xs}
#define heightLin shadowH
${xt}
#undef heightLin
${Lo}
uniform vec4 u_cacheRect; // grid x0, y0, x1, y1 covered by the cache
in vec2 v_uv;
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;
void main() {
  vec2 g = mix(u_cacheRect.xy, u_cacheRect.zw, v_uv);
  vec2 gm = wp(g); // v6: the cache stores the deformed surface at plate positions
  vec4 F = fieldB(gm);
  float h = heightF(gm, F);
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
}`}const wt=`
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
`;function Co(i,e){return`${te}#define STYLE ${i}
${e?"#define CACHE 1":""}
${Ge}
${wt}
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
}`}function Do(i,e,t){return`${te}#define STYLE ${i}
${e?"#define DIRECT 1":""}
${t?"#define CACHE 1":""}
${Ge}
${wt}
${Xs}
#define heightLin shadowH
${xt}
#undef heightLin
${ot}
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
float g_h = 0.0; // surface height at the shaded point (v6 volumetric layers)
#ifdef DYN
vec4 g_ph = vec4(0.0); // displacement xy, stress, damage
vec4 g_fl = vec4(0.0); // energy, thermal front, heal, melt
#endif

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


#if STYLE == 3 && defined(DYN)
// v6 physically dynamic matter: fracture interiors and healing seams, stress, energy transport, thermal fronts
// and molten surfaces, layered over the v5 material systems.
vec3 dynamicsV6(vec3 m, vec2 g, vec3 N, vec3 V, vec3 alb, vec3 replAlb, vec3 crysAlb, float wMetal, float wCrystal, float wRepl, float wMesh) {
  float D = g_ph.w, st = g_ph.z;
  float E = g_fl.x, fr = g_fl.y, hl = g_fl.z, mt = g_fl.w;
  // fracture: the groove is dark, its interior shows the material's inside (hot metal core, lit crystal
  // body, inner tissue, live circuitry), brightest while the break is fresh
  float cr = crackMask(g, D);
  if (cr > 0.0) {
    // crystal: a dark, deep fissure whose walls catch a bright refracted rim; others glow from inside
    float rim = cr * (1.0 - cr) * 4.0;
    vec3 inner = wMetal * vec3(1.0, 0.42, 0.12) * 2.0 * D
               + wCrystal * (mix(crysAlb, vec3(0.75, 0.95, 1.0), 0.5) * rim * 2.2)
               + wRepl * mix(replAlb, vec3(0.95, 0.3, 0.4), 0.6) * 0.8
               + wMesh * vec3(0.4, 0.8, 1.0) * 1.8 * D;
    float dark = mix(0.65, 0.92, wCrystal);
    m = mix(m, m * 0.12, cr * dark) + inner * cr * (0.3 + 0.7 * D);
  }
  // reconstruction: assembling matter welds the crack shut with a bright seam
  if (hl > 0.01) {
    vec3 seam = mix(vec3(1.0, 0.85, 0.55), alb + 0.3, 0.4);
    m += seam * hl * (cr * 1.6 + 0.18);
  }
  // stress: metal and nanotech sheen cold-white where strained, living matter thins and brightens when stretched
  m += vec3(0.55, 0.72, 1.0) * smoothstep(0.35, 1.0, st) * 0.22 * (wMetal + wMesh);
  m += replAlb * st * 0.35 * wRepl;
  // energy transport: a flow map advects thin streaks along the energy gradient (two phases cross-faded); where the
  // field is flat a slow swirl keeps the internal circulation visible
  if (E > 0.03 && u_detail > 0.0) {
    vec2 uv = g / u_grid, px = 1.0 / u_grid;
    vec2 gE = vec2(texture(u_flow, uv + vec2(px.x, 0.0)).r - texture(u_flow, uv - vec2(px.x, 0.0)).r,
                   texture(u_flow, uv + vec2(0.0, px.y)).r - texture(u_flow, uv - vec2(0.0, px.y)).r);
    float sw = fnoise(g * 0.12 + 3.7) * 6.2832;
    vec2 dir = normalize(-gE * 12.0 + vec2(cos(sw), sin(sw)) * 0.35 + vec2(0.0, 1e-4));
    vec2 nrm = vec2(-dir.y, dir.x);
    float t = u_time * 0.6;
    float p0 = fract(t), p1 = fract(t + 0.5);
    // streak coordinates: fine across the flow, long along it
    vec2 sc = vec2(dot(g, nrm) * 2.2, dot(g, dir) * 0.32);
    float n0 = fnoise(sc - vec2(0.0, p0 * 1.6));
    float n1 = fnoise(sc - vec2(0.0, p1 * 1.6) + vec2(17.3, 5.1));
    float n = mix(n0, n1, abs(2.0 * p0 - 1.0));
    float streak = smoothstep(0.66, 0.95, n);
    // streak colour keeps each lineage's hue (saturated, not whitened) so energy never washes out identity colours
    vec3 rs = replAlb / max(max(replAlb.r, max(replAlb.g, replAlb.b)), 0.05);
    vec3 ec = wMesh * vec3(0.55, 0.8, 1.0) + wRepl * rs * rs + wMetal * vec3(1.0, 0.8, 0.5);
    m += ec * E * (0.015 + streak * 0.6) * u_detail;
  }
  // thermal propagation: where temperature is rising, a bright incandescent front runs through the matter
  if (fr > 0.01) m += blackbody(0.35 + 0.6 * fr) * fr * 0.55;
  // melting: the surface turns to a glossy, glowing liquid
  if (mt > 0.01) {
    vec3 molten = blackbody(0.3 + 0.5 * mt) * 1.1 + envStudio(reflect(-V, N), 0.04) * 0.5;
    m = mix(m, molten, mt * 0.55);
  }
  return m;
}
#endif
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
#ifdef DYN
  // v6 volumetric plate: thick metal is laminated; steep faces (bevels, crack walls) show the layer lines
  {
    float slope = 1.0 - N.z;
    float lay = abs(fract(g_h * 2.2 + 0.15) - 0.5) * 2.0;
    float line = smoothstep(0.82, 0.97, lay) * smoothstep(0.2, 0.55, slope);
    m *= 1.0 - 0.45 * line * wWall;
    m += a * smoothstep(0.55, 0.75, lay) * (1.0 - smoothstep(0.75, 0.85, lay)) * smoothstep(0.3, 0.6, slope) * 0.12 * wWall;
  }
#endif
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
#ifdef DYN
    // v6 internal cavities: gas bubbles trapped at three depths; their rims flash by total internal reflection
    if (u_detail > 0.0) {
      vec2 bp = p * 0.85 + float(k) * 5.3;
      vec2 bi = floor(bp), bf = fract(bp);
      vec2 bc = vec2(fhash(bi), fhash(bi + 3.7)) * 0.36 + 0.32;
      float br = 0.12 + 0.18 * fhash(bi + 9.1);
      float dd = length(bf - bc) / br;
      float cav = step(0.6, fhash(bi + 1.3)) * (1.0 - smoothstep(0.85, 1.0, dd));
      float rimC = cav * smoothstep(0.5, 0.95, dd);
      inc += (vec3(0.85, 0.93, 1.0) * rimC * 1.4 - alb * cav * 0.4) * exp(-sigma * d * 1.5) / float(k);
    }
#endif
  }
#ifdef DYN
  // v6 photoelastic stress: strained crystal shows interference fringes (colour bands follow stress and depth)
  {
    float st = g_ph.z;
    float ph = st * 3.0 + depth * 0.06;
    float band = 1.0 - smoothstep(0.0, 0.16, abs(fract(ph) - 0.5));
    trans += hue2rgb(fract(ph * 0.5 + 0.1)) * band * smoothstep(0.12, 0.45, st) * 0.32;
  }
#endif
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
#ifdef DYN
  // v6 depth: organelles suspended deeper in the body, seen through the translucent wall with parallax
  if (u_detail > 0.0 && th > 0.15) {
    vec2 pdir = vec2(-V.x, V.y) / max(V.z, 0.35);
    vec2 q = (g + pdir * h * 0.55) * 1.35 + 11.0;
    vec2 qi = floor(q), qf = fract(q);
    vec2 qc = vec2(fhash(qi), fhash(qi + 5.1)) * 0.4 + 0.3;
    float qd = length(qf - qc) / (0.14 + 0.1 * fhash(qi + 2.9));
    float org = step(0.45, fhash(qi + 7.7)) * (1.0 - smoothstep(0.6, 1.0, qd));
    float rim = smoothstep(0.55, 0.85, qd) * (1.0 - smoothstep(0.85, 1.05, qd)) * step(0.45, fhash(qi + 7.7));
    body = mix(body, deep * 0.6 + a * 0.18 * (0.5 + energy * 2.0), org * 0.7 * th);
    body += a * rim * 0.22 * th;
  }
#endif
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
#ifdef DYN
  m = dynamicsV6(m, g, N0, V, alb, replAlb, crysAlb, wMetal, wCrystal, wRepl, wMesh);
#endif
  return m;
}
#endif

void main() {
  vec2 gp = v_g;   // plate position
  vec2 g = wp(gp); // material position (v6: the matter seen here came from g, deformed)
  vec4 F = fieldB(g);
#ifdef DYN
  g_ph = texture(u_phys, g / u_grid);
  g_fl = texture(u_flow, g / u_grid);
#endif
#ifdef CACHE
  vec2 cuv = cacheUV(gp);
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
  vec2 gr = (heightAt(gp + D0 * e) * D0 + heightAt(gp + D1 * e) * D1 + heightAt(gp + D2 * e) * D2) * (2.0 / (3.0 * e));
  vec3 N = normalize(vec3(-gr.x, gr.y, 1.0));
  float ao = fieldAO(gp, h);
  float sh = u_shadowSteps > 0 ? softShadow(vec3(gp, h + 0.06)) : 1.0;
#endif
  g_h = h;
  vec3 P = vec3(gp.x, -gp.y, h);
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
  vec3 plate = plateColor(gp, V, sh, ao);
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
}`}const Po=`${te}#define STYLE 3
${Ge}
${wt}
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
}`,Bo=`${te}#define STYLE 3
${Ge}
${wt}
${xt}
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
}`,No=`
uniform sampler2D u_occ;
float shadowH(vec2 g, float lod) {
  float o = textureLod(u_occ, g / u_grid, lod).r;
  return max(heightLin(g, lod), smoothstep(0.15, 0.7, o) * 1.15 * inside(g));
}
#define heightLin shadowH
${xt}
#undef heightLin
`,Uo=`${te}
uniform mat4 u_viewProj;
uniform float u_time;
uniform int u_kind; // mesh kind: 0 bead, 1 crystal, 2 node, 3 bot, 4 heater, 5 bond
uniform float u_zBase; // v5: microstructure sits on a nanotech substrate instead of the bare plate
#ifdef DYN
uniform sampler2D u_phys;
uniform vec2 u_grid;
#endif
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
#ifdef DYN
  // v6: nodes and struts ride the matter's displacement field
  jit += (textureLod(u_phys, (a_i0.xy + 0.5) / u_grid, 0.0).xy * 255.0 - 128.0) / 98.0;
#endif
  vec3 wp = vec3(a_i0.x + 0.5 + jit.x + local.x, -(a_i0.y + 0.5 + jit.y) + local.y, local.z + zoff + bob + u_zBase);
  v_wp = wp;
  v_n = R * a_nrm;
  v_lp = a_pos;
  v_i1 = a_i1;
  v_p = p;
  gl_Position = u_viewProj * vec4(wp, 1.0);
}`,Io=`${te}
${Ge}
${No}
${ot}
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
}`,Es=`${te}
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
}`,zo=`${te}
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
}`,Oo=`${te}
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
${ot}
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
}`,dt=`${te}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,Vo=`${te}
uniform int u_style;
uniform int u_direct;
in vec2 v_uv;
out vec4 o;
${ot}
void main() {
  vec3 top = u_style == 1 ? vec3(0.004, 0.016, 0.02) : vec3(0.012, 0.014, 0.02);
  vec3 bot = u_style == 1 ? vec3(0.002, 0.006, 0.008) : vec3(0.004, 0.005, 0.008);
  vec3 c = mix(bot, top, v_uv.y);
  if (u_direct == 1) c = toSRGB(aces(c));
  o = vec4(c, 1.0);
}`,Ho=`${te}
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
}`,qo=`${te}
uniform sampler2D u_src;
uniform vec2 u_dir;
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = texture(u_src, v_uv).rgb * 0.227;
  c += (texture(u_src, v_uv + u_dir * 1.385).rgb + texture(u_src, v_uv - u_dir * 1.385).rgb) * 0.316;
  c += (texture(u_src, v_uv + u_dir * 3.231).rgb + texture(u_src, v_uv - u_dir * 3.231).rgb) * 0.07;
  o = vec4(c, 1.0);
}`,Go=`${te}
uniform sampler2D u_scene;
uniform sampler2D u_bloom1;
uniform sampler2D u_bloom2;
uniform float u_bloom;
uniform float u_exposure;
in vec2 v_uv;
out vec4 o;
${ot}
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
}`,qt=[{name:"Low",pixelRatio:1,density:1,shadowSteps:5,bloom:!1,detail:0,shards:250,sparks:300,cache:2},{name:"Medium",pixelRatio:1.6,density:2,shadowSteps:7,bloom:!0,detail:.6,shards:600,sparks:700,cache:3},{name:"High",pixelRatio:2,density:2,shadowSteps:9,bloom:!0,detail:1,shards:1e3,sparks:1200,cache:4},{name:"Ultra",pixelRatio:0,density:3,shadowSteps:11,bloom:!0,detail:1,shards:1600,sparks:2e3,cache:5}],me=8,_s=[-1,-1,0,1,2,3,4];function Yo(i){let e=i*2654435761>>>0;return e^=e>>>15,e=Math.imul(e,2246822519)>>>0,e^=e>>>13,(e>>>8)/16777216}class $o{constructor(e,t,o,s,a="materials"){h(this,"kind","engine");h(this,"view");h(this,"heatView",!1);h(this,"fieldF");h(this,"fieldHalf",!0);h(this,"lost",!1);h(this,"onLost",null);h(this,"onRestored",null);h(this,"style");h(this,"gl");h(this,"hdr",!1);h(this,"direct",!1);h(this,"vs");h(this,"occ");h(this,"levelApplied",-1);h(this,"time",0);h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"shards");h(this,"sparks");h(this,"frameMs",0);h(this,"uploadMs",0);h(this,"drawCalls",0);h(this,"tris",0);h(this,"instCount",0);h(this,"restores",0);h(this,"profile",!1);h(this,"phases",{});h(this,"syncPx",new Uint8Array(4));h(this,"skip",new Set);h(this,"P",{});h(this,"texField");h(this,"texAttr");h(this,"texOcc");h(this,"texCls");h(this,"texDyn");h(this,"texPhys");h(this,"texFlow");h(this,"dyn6");h(this,"dynamics",!0);h(this,"dynBuilt",!1);h(this,"physZero",!0);h(this,"physMs",0);h(this,"cache",null);h(this,"useCache",!1);h(this,"cacheEnabled",!0);h(this,"quad");h(this,"relief",new Map);h(this,"micro",[]);h(this,"instBuf");h(this,"instF32");h(this,"instU8");h(this,"instAB");h(this,"kindCount",new Int32Array(6));h(this,"kindOff",new Int32Array(6));h(this,"partVao");h(this,"partBuf");h(this,"scene",null);h(this,"bloomA",[]);h(this,"bloomB",[]);h(this,"mats");this.canvas=e,this.gw=t,this.gh=o,this.quality=s,this.view=new _o(t,o),this.style=gs[a],this.mats=bs(this.style),this.vs=new Ao(t,o),this.dyn6=new So(t,o),this.fieldF=new Float32Array(t*o*4),this.applyStyleShapes(),this.occ=new Uint8Array(t*o);const r=t*o*3;this.instAB=new ArrayBuffer(r*20),this.instF32=new Float32Array(this.instAB),this.instU8=new Uint8Array(this.instAB),this.shards=new xs(1600),this.sparks=new xs(2e3);const n=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!n)throw new Error("WebGL 2 unavailable");this.initGL(n),e.addEventListener("webglcontextlost",c=>{c.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(n),this.lost=!1,this.restores++,this.levelApplied=-1,this.onRestored?.()}catch(c){console.warn("engine rebuild failed",c)}})}mark(e,t){if(!this.profile)return t;this.gl.readPixels(0,0,1,1,this.gl.RGBA,this.gl.UNSIGNED_BYTE,this.syncPx);const o=performance.now();return this.phases[e]=(this.phases[e]??0)*.8+(o-t)*.2,o}applyStyleShapes(){this.vs.shapes=this.style.mats.map(e=>e?e.shape:{depth:0,cover:0,grain:0}),this.vs.maxDepth=this.style.maxDepth,this.vs.waveGain=this.style.wave??0}setStyle(e){this.style.id!==e&&(this.style=gs[e],this.mats=bs(this.style),this.applyStyleShapes(),this.vs.lastTick=-1,this.buildPrograms())}initGL(e){this.gl=e,this.relief.clear();const t=e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float");this.hdr=!!t,this.direct=!this.hdr,this.buildPrograms();const o=(r,n,c,l,u,f,d=e.UNSIGNED_BYTE)=>{const v=e.createTexture();return e.bindTexture(e.TEXTURE_2D,v),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,u?f?e.LINEAR_MIPMAP_LINEAR:e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,u?e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,c,r,n,0,l,d,null),f&&e.generateMipmap(e.TEXTURE_2D),v};e.pixelStorei(e.UNPACK_ALIGNMENT,1),this.fieldHalf=this.hdr,this.texField=this.fieldHalf?o(this.gw,this.gh,e.RGBA16F,e.RGBA,!0,!0,e.FLOAT):o(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texAttr=o(this.gw,this.gh,e.RGBA8,e.RGBA,!1,!1),this.texOcc=o(this.gw,this.gh,e.R8,e.RED,!0,!0),this.texCls=o(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texDyn=o(this.gw,this.gh,e.RG16F,e.RG,!0,!1,e.FLOAT),this.texPhys=o(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.texFlow=o(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.physZero=!1,this.cache=null,this.quad=e.createVertexArray(),e.bindVertexArray(this.quad);const s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.instBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.bufferData(e.ARRAY_BUFFER,this.instAB.byteLength,e.DYNAMIC_DRAW),this.micro=Ro().map(r=>{const n=e.createVertexArray();e.bindVertexArray(n);const c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,r.pos,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);const l=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,r.nrm,e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,0,0);const u=e.createBuffer();return e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,u),e.bufferData(e.ELEMENT_ARRAY_BUFFER,r.idx,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.enableVertexAttribArray(2),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribDivisor(3,1),{vao:n,count:r.idx.length}}),this.partVao=e.createVertexArray(),e.bindVertexArray(this.partVao);const a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.partBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.partBuf),e.bufferData(e.ARRAY_BUFFER,2e3*ze*4,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,ze*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,ze*4,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null),this.scene=null,this.bloomA=[],this.bloomB=[]}get physOn(){return this.dynamics&&(this.style.phys??0)>0}buildPrograms(){const e=this.gl,t=vs[this.style.id];for(const r of Object.values(this.P))e.deleteProgram(r.prog);const o=this.useCache,s=this.physOn;this.dynBuilt=s;const a=r=>s?r.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
#define DYN 1
`):r;this.P={surface:G(e,a(Co(t,o)),a(Do(t,this.direct,o)),"surface"),cache:G(e,ko,a(Fo(t)),"cache"),...o&&t===3?{shell:G(e,a(Po),a(Bo),"shell")}:{},nano:G(e,a(Uo),a(Io),"nano"),spark:G(e,Es,zo,"spark"),shard:G(e,Es,Oo,"shard"),bg:G(e,dt,Vo,"bg"),bright:G(e,dt,Ho,"bright"),blur:G(e,dt,qo,"blur"),comp:G(e,dt,Go,"composite")}}reliefMesh(e){const t=this.relief.get(e);if(t)return t;const o=this.gl,s=To(-me,-me,this.gw+me,this.gh+me,e),a=o.createVertexArray();o.bindVertexArray(a);const r=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,r),o.bufferData(o.ARRAY_BUFFER,s.pos,o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);const n=o.createBuffer();o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n),o.bufferData(o.ELEMENT_ARRAY_BUFFER,s.idx,o.STATIC_DRAW),o.bindVertexArray(null);const c={vao:a,count:s.idx.length,type:o.UNSIGNED_INT};return this.relief.set(e,c),c}get level(){return qt[this.quality.level]}resize(e,t,o,s=0,a=0,r=0,n=0){this.view.layout(e,t,o,s,a,r,n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}freeT(e){if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.tex),e.depth&&t.deleteRenderbuffer(e.depth)}makeT(e,t,o){const s=this.gl,a=s.createTexture();s.bindTexture(s.TEXTURE_2D,a),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texImage2D(s.TEXTURE_2D,0,s.RGBA16F,e,t,0,s.RGBA,s.HALF_FLOAT,null);const r=s.createFramebuffer();s.bindFramebuffer(s.FRAMEBUFFER,r),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,a,0);let n=null;o&&(n=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,n),s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_COMPONENT24,e,t),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,n));const c=s.checkFramebufferStatus(s.FRAMEBUFFER)===s.FRAMEBUFFER_COMPLETE;s.bindFramebuffer(s.FRAMEBUFFER,null);const l={fb:r,tex:a,depth:n,w:e,h:t};return c?l:(this.freeT(l),null)}applyQuality(){const e=this.quality.level;if(e===this.levelApplied)return;this.levelApplied=e;const t=qt[e],o=this.view,s=t.pixelRatio===0?o.dpr:Math.min(o.dpr,t.pixelRatio),a=Math.max(1,Math.round(o.cssW*s)),r=Math.max(1,Math.round(o.cssH*s));if((this.canvas.width!==a||this.canvas.height!==r)&&(this.canvas.width=a,this.canvas.height=r),this.freeT(this.scene),this.bloomA.forEach(n=>this.freeT(n)),this.bloomB.forEach(n=>this.freeT(n)),this.scene=null,this.bloomA=[],this.bloomB=[],this.hdr)if(this.scene=this.makeT(a,r,!0),!this.scene)this.hdr=!1,this.direct=!0,this.buildPrograms();else for(const n of[2,4,8]){const c=this.makeT(Math.max(1,Math.round(a/n)),Math.max(1,Math.round(r/n)),!1),l=this.makeT(Math.max(1,Math.round(a/n)),Math.max(1,Math.round(r/n)),!1);c&&l&&(this.bloomA.push(c),this.bloomB.push(l))}this.buildCache(t.cache),this.shards.cap=Math.min(this.shards.capacity,t.shards),this.sparks.cap=Math.min(this.sparks.capacity,t.sparks)}freeCache(){const e=this.cache;if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.a),t.deleteTexture(e.b),this.cache=null}buildCache(e){const t=this.gl;this.freeCache();let o=this.hdr&&this.cacheEnabled;if(o){const s=(this.gw+me*2)*e+1,a=(this.gh+me*2)*e+1,r=()=>{const u=t.createTexture();return t.bindTexture(t.TEXTURE_2D,u),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,s,a,0,t.RGBA,t.HALF_FLOAT,null),u},n=r(),c=r(),l=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,l),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT1,t.TEXTURE_2D,c,0),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),o=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),o?this.cache={fb:l,a:n,b:c,w:s,h:a}:(t.deleteFramebuffer(l),t.deleteTexture(n),t.deleteTexture(c))}o!==this.useCache&&(this.useCache=o,this.buildPrograms())}snap(){this.vs.lastTick=-1}setTouch(e,t,o){this.touch.on=o,o&&(this.touch.x=e,this.touch.y=t),this.vs.touch.on=o,o&&(this.vs.touch.x=e,this.vs.touch.y=t)}spawnEvents(e){const t=this.vs.events,o=this.style,s=this.level,a=Math.min(t.count,s.shards>500?140:60);for(let n=0;n<a;n++){const c=t.count<=a?n:Math.floor(n*t.count/a),l=t.x[c]+.5,u=t.y[c]+.5,f=t.mat[c],d=o.mats[f]?.albedo??[1,1,1],v=o.id==="materials";if(t.kind[c]===gt){const g=e.temp[t.y[c]*e.w+t.x[c]]>.6;if(v&&f===m.CRYSTAL){for(let x=0;x<3;x++){const p=Math.random()*Math.PI*2,b=4+Math.random()*6;this.shards.spawn(l,u,1.4,Math.cos(p)*b,Math.sin(p)*b-2,4+Math.random()*5,.7+Math.random()*.7,.22+Math.random()*.2,d[0]*.8+.2,d[1]*.8+.2,d[2]*.8+.2,NaN,NaN,1)}this.sparks.spawn(l,u,1.8,0,0,0,.45,1.1,d[0],d[1],d[2],NaN,NaN,3,0)}else if(v&&f===m.REPLICATOR){const x=Math.random()*Math.PI*2,p=1.5+Math.random()*2.5;this.shards.spawn(l,u,1.2,Math.cos(x)*p,Math.sin(x)*p,2+Math.random()*2,.9+Math.random()*.7,.26+Math.random()*.18,d[0],d[1],d[2],NaN,NaN,2,.6),Math.random()<.6&&this.sparks.spawn(l,u,1.6,(Math.random()-.5)*2,(Math.random()-.5)*2,1+Math.random(),1.4+Math.random()*1.2,.18,.5,.95,.75,NaN,NaN,1,-.15)}else if(v&&f===m.MESH){for(let x=0;x<2;x++){const p=Math.random()*Math.PI*2,b=2+Math.random()*4;this.shards.spawn(l,u,1,Math.cos(p)*b,Math.sin(p)*b-1,2+Math.random()*3,.6+Math.random()*.6,.2,.5,.52,.6,NaN,NaN,3)}this.sparks.spawn(l,u,1.3,(Math.random()-.5)*4,(Math.random()-.5)*4,1.5,.6,.2,.55,.7,1,NaN,NaN,2,.1)}else{const x=f===m.REPLICATOR?1:2;for(let p=0;p<x;p++){const b=Math.random()*Math.PI*2,y=2+Math.random()*5;this.shards.spawn(l,u,1.2,Math.cos(b)*y,Math.sin(b)*y-2,3+Math.random()*5,.7+Math.random()*.8,.16+Math.random()*.18,d[0],d[1],d[2])}}g&&this.sparks.spawn(l,u,1.5,(Math.random()-.5)*6,-3-Math.random()*4,2+Math.random()*3,.5+Math.random()*.5,.35,1,.45,.12)}else if(t.kind[c]===Xt){const g=Math.random()*Math.PI*2,x=2+Math.random()*2.5,p=v?f===m.CRYSTAL?3:f===m.REPLICATOR?1:f===m.MESH?2:0:0,b=p===2?x*1.8:x;this.sparks.spawn(l+Math.cos(g)*b,u+Math.sin(g)*b,2.5,0,0,0,.32,p===2?.25:.4,d[0]*.9+.2,d[1]*.9+.2,d[2]*.9+.2,l,u,p)}}const r=this.vs.field;for(let n=0;n<24;n++){const c=Math.random()*e.n|0;if(r[c*4+2]>170&&Math.random()<.5){const l=e.params.gx,u=e.params.gy;this.sparks.spawn(c%e.w+Math.random(),(c/e.w|0)+Math.random(),1+Math.random()*2,-l*3+(Math.random()-.5)*2,-u*3-Math.random()*3-(u===0?2:0),1+Math.random()*2,.8+Math.random()*.9,.22,1,.42+Math.random()*.2,.1)}}}spawnDebris(){const e=this.dyn6.debris,t=this.style;for(let o=0;o<e.count;o++){const s=e.mat[o],a=t.mats[s]?.albedo??[1,1,1],r=Math.random()*Math.PI*2,n=1.5+Math.random()*3;s===m.CRYSTAL?this.shards.spawn(e.x[o],e.y[o],1.6,Math.cos(r)*n,Math.sin(r)*n,3+Math.random()*4,.6+Math.random()*.6,.18+Math.random()*.14,a[0]*.8+.2,a[1]*.8+.2,a[2]*.8+.2,NaN,NaN,1):this.shards.spawn(e.x[o],e.y[o],1.4,Math.cos(r)*n,Math.sin(r)*n,2+Math.random()*3,.5+Math.random()*.5,.16,.5,.52,.6,NaN,NaN,3)}}packInstances(e){const t=this.vs,o=t.presence,s=t.visMat,a=this.gw,r=e.n,n=this.kindCount,c=this.style.id==="materials";n.fill(0);for(let g=0;g<r;g++){const x=s[g];if(x===0||o[g]<.02||c&&x!==m.MESH)continue;const p=_s[x];if(!(p<0)&&(n[p]++,x===m.MESH)){const y=g%a+1<a?e.type[g+1]:0,A=g+a<r?e.type[g+a]:0;(y===m.MESH||y===m.WALL)&&n[5]++,(A===m.MESH||A===m.WALL)&&n[5]++}}let l=0;for(let g=0;g<6;g++)this.kindOff[g]=l,l+=n[g];const u=this.kindOff.slice(),f=this.instF32,d=this.instU8,v=(g,x,p,b,y,A,w)=>{const _=u[g]++;f[_*5]=x,f[_*5+1]=p,f[_*5+2]=b,f[_*5+3]=y;const R=_*20+16;d[R]=w,d[R+1]=e.energy[A],d[R+2]=e.gene[A],d[R+3]=Math.min(255,e.temp[A]*255)|0};for(let g=0;g<r;g++){const x=s[g];if(x===0||o[g]<.02||c&&x!==m.MESH)continue;const p=_s[x];if(p<0)continue;const b=g%a,y=g/a|0;if(v(p,b,y,o[g],Yo(g),g,x),x===m.MESH){const A=b+1<a?e.type[g+1]:0,w=g+a<r?e.type[g+a]:0;(A===m.MESH||A===m.WALL)&&v(5,b,y,o[g],0,g,x),(w===m.MESH||w===m.WALL)&&v(5,b,y,o[g],-Math.PI/2,g,x)}}return l}hasOrganic(){const e=this.vs.cls;for(let t=0;t<e.length;t+=4)if(e[t]>40)return!0;return!1}bindCommon(e){const t=this.gl,o=e.u,s=this.style,a=this.level;t.useProgram(e.prog),t.uniformMatrix4fv(o.u_viewProj,!1,this.view.viewProj),t.uniform2f(o.u_grid,this.gw,this.gh),t.uniform1f(o.u_maxDepth,s.maxDepth),t.uniform4fv(o.u_iso,s.iso),t.uniform4f(o.u_touch,this.touch.x,this.touch.y,this.touch.s,3.5),t.uniform1f(o.u_time,this.time),t.uniform3fv(o.u_eye,this.view.eye),t.uniform3fv(o.u_lightDir,s.light.dir),t.uniform3fv(o.u_lightCol,s.light.color),t.uniform1f(o.u_detail,a.detail),t.uniform1i(o.u_shadowSteps,a.shadowSteps),t.uniform4fv(o.u_mA,this.mats.A),t.uniform4fv(o.u_mB,this.mats.B),t.uniform3fv(o.u_mE,this.mats.E),t.uniform4fv(o.u_plate,s.plate),t.uniform1i(o.u_direct,this.direct?1:0),t.uniform1f(o.u_heatView,this.heatView?1:0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texField),t.uniform1i(o.u_field,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.texAttr),t.uniform1i(o.u_attr,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.texOcc),t.uniform1i(o.u_occ,2),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.texCls),t.uniform1i(o.u_cls,3),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,this.texDyn),t.uniform1i(o.u_dyn,4),o.u_phys&&(t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,this.texPhys),t.uniform1i(o.u_phys,7)),o.u_flow&&(t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,this.texFlow),t.uniform1i(o.u_flow,8)),t.uniform1f(o.u_wave,s.wave??0),t.uniform1f(o.u_shell,s.shell??0);const r=.5/a.cache;t.uniform4f(o.u_cacheRect,-me-r,-me-r,this.gw+me+r,this.gh+me+r),this.cache&&o.u_cacheA&&(t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,this.cache.a),t.uniform1i(o.u_cacheA,5),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,this.cache.b),t.uniform1i(o.u_cacheB,6))}draw(e,t,o){const s=this.gl;if(this.lost||s.isContextLost())return;const a=performance.now();let r=this.mark("pre",a);this.applyQuality();const n=this.level,c=Math.min(Math.max(o,0),100)/1e3;this.time=(this.time+c)%3600,this.touch.s+=((this.touch.on?1:0)-this.touch.s)*(1-Math.exp(-c*14));const l=this.vs.update(e,Math.min(o,100));if(l?(this.shards.clear(),this.sparks.clear()):this.spawnEvents(e),this.physOn!==this.dynBuilt&&this.buildPrograms(),this.physOn){const S=performance.now();this.dyn6.update(e,this.vs,Math.min(o,100),l,this.vs.touch),this.spawnDebris(),this.dyn6.idle&&this.physZero||(s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,this.texPhys),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.dyn6.phys),s.bindTexture(s.TEXTURE_2D,this.texFlow),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.dyn6.flow),this.physZero=this.dyn6.idle),this.physMs=this.physMs*.9+(performance.now()-S)*.1}const u=this.vs.presence,f=this.style.id==="nano"||this.style.id==="materials";if(this.style.id==="nano")for(let S=0;S<this.occ.length;S++)this.occ[S]=u[S]*255|0;else if(f){const S=this.vs.visMat;for(let M=0;M<this.occ.length;M++)this.occ[M]=S[M]===m.MESH?u[M]*255|0:0}if(s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,this.texField),this.fieldHalf){const S=this.vs.field,M=this.fieldF;for(let L=0;L<S.length;L++)M[L]=S[L]*(1/255);s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.FLOAT,this.fieldF)}else s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.field);s.generateMipmap(s.TEXTURE_2D),s.bindTexture(s.TEXTURE_2D,this.texAttr),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.attr),s.bindTexture(s.TEXTURE_2D,this.texCls),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.cls),s.generateMipmap(s.TEXTURE_2D),s.bindTexture(s.TEXTURE_2D,this.texDyn),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RG,s.FLOAT,this.vs.dyn);const d=f;d&&(s.bindTexture(s.TEXTURE_2D,this.texOcc),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RED,s.UNSIGNED_BYTE,this.occ),s.generateMipmap(s.TEXTURE_2D));let v=0;d&&(v=this.packInstances(e),s.bindBuffer(s.ARRAY_BUFFER,this.instBuf),s.bufferSubData(s.ARRAY_BUFFER,0,this.instU8,0,v*20)),this.instCount=v,this.shards.step(c,e.params.gx,e.params.gy,14,1.2),this.sparks.step(c,e.params.gx,e.params.gy,2,1.8);const g=this.shards.pack(!1),x=this.sparks.pack(!0);this.uploadMs=performance.now()-a,r=this.mark("upload",r);let p=0;const b=this.view;b.update();const y=b.viewM,A=[y[0],y[4],y[8]],w=[y[1],y[5],y[9]];if(this.cache&&this.useCache){const S=this.cache;s.bindFramebuffer(s.FRAMEBUFFER,S.fb),s.viewport(0,0,S.w,S.h),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.activeTexture(s.TEXTURE5),s.bindTexture(s.TEXTURE_2D,null),s.activeTexture(s.TEXTURE6),s.bindTexture(s.TEXTURE_2D,null);const M=this.P.cache;s.useProgram(M.prog),this.bindCommon(M),s.bindVertexArray(this.quad),s.drawArrays(s.TRIANGLE_STRIP,0,4),p++,r=this.mark("cache",r)}const _=this.scene;s.bindFramebuffer(s.FRAMEBUFFER,_?_.fb:null),s.viewport(0,0,this.canvas.width,this.canvas.height),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.depthMask(!0),s.clear(s.DEPTH_BUFFER_BIT);let R=p,k=0;s.useProgram(this.P.bg.prog),s.uniform1i(this.P.bg.u.u_style,vs[this.style.id]),s.uniform1i(this.P.bg.u.u_direct,this.direct?1:0),s.bindVertexArray(this.quad),s.drawArrays(s.TRIANGLE_STRIP,0,4),R++,s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL);const E=this.reliefMesh(n.density);if(this.bindCommon(this.P.surface),s.bindVertexArray(E.vao),this.skip.has("surface")||s.drawElements(s.TRIANGLES,E.count,E.type,0),R++,k+=E.count/3,r=this.mark("surface",r),d&&v>0){const S=this.P.nano;this.bindCommon(S);for(let M=0;M<6;M++){const L=this.kindCount[M];if(!L)continue;const N=this.style.id==="materials"&&(M===2||M===5)&&(n.detail<1||L>2500),D=this.micro[N?M===2?6:7:M];s.bindVertexArray(D.vao),s.bindBuffer(s.ARRAY_BUFFER,this.instBuf);const $=this.kindOff[M]*20;s.vertexAttribPointer(2,4,s.FLOAT,!1,20,$),s.vertexAttribPointer(3,4,s.UNSIGNED_BYTE,!0,20,$+16),s.uniform1i(S.u.u_kind,M),s.uniform1f(S.u.u_zBase,this.style.id==="materials"?.55:0),s.uniform1i(S.u.u_v5,this.style.id==="materials"?1:0),s.drawElementsInstanced(s.TRIANGLES,D.count,s.UNSIGNED_SHORT,0,L),R++,k+=D.count/3*L}}const T=this.P.shell;if(T&&n.detail>0&&(this.style.shell??0)>0&&this.hasOrganic()&&(this.bindCommon(T),s.bindVertexArray(E.vao),s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.depthMask(!1),s.drawElements(s.TRIANGLES,E.count,E.type,0),s.depthMask(!0),s.disable(s.BLEND),R++,k+=E.count/3),r=this.mark("micro",r),g+x>0){s.bindVertexArray(this.partVao),s.bindBuffer(s.ARRAY_BUFFER,this.partBuf);const S=(M,L,N)=>{s.bufferSubData(s.ARRAY_BUFFER,0,M.out,0,L*ze),s.useProgram(N.prog),s.uniformMatrix4fv(N.u.u_viewProj,!1,b.viewProj),s.uniform3fv(N.u.u_camR,A),s.uniform3fv(N.u.u_camU,w),s.uniform3fv(N.u.u_eye,b.eye),s.uniform3fv(N.u.u_lightDir,this.style.light.dir),s.uniform3fv(N.u.u_lightCol,this.style.light.color),s.uniform1i(N.u.u_direct,this.direct?1:0),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,L),R++,k+=L*2};g&&(s.enable(s.BLEND),s.blendFunc(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA),S(this.shards,g,this.P.shard)),x&&(s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE),s.depthMask(!1),S(this.sparks,x,this.P.spark),s.depthMask(!0)),s.disable(s.BLEND)}if(s.disable(s.DEPTH_TEST),r=this.mark("particles",r),_){const S=n.bloom&&this.bloomA.length===3&&!this.skip.has("bloom");if(s.bindVertexArray(this.quad),S){const L=(W,_t,De,at)=>{s.bindFramebuffer(s.FRAMEBUFFER,De.fb),s.viewport(0,0,De.w,De.h),s.useProgram(W.prog),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,_t),s.uniform1i(W.u.u_src,0),at(W.u),s.drawArrays(s.TRIANGLE_STRIP,0,4),R++},[N,D,$]=this.bloomA,[,Fe,Ce]=this.bloomB;L(this.P.bright,_.tex,N,W=>s.uniform2f(W.u_texel,.5/_.w,.5/_.h)),L(this.P.blur,N.tex,D,W=>s.uniform2f(W.u_dir,1/N.w,0)),L(this.P.blur,D.tex,Fe,W=>s.uniform2f(W.u_dir,1/D.w,0)),L(this.P.blur,Fe.tex,D,W=>s.uniform2f(W.u_dir,0,1/D.h)),L(this.P.blur,D.tex,$,W=>s.uniform2f(W.u_dir,1/D.w,0)),L(this.P.blur,$.tex,Ce,W=>s.uniform2f(W.u_dir,0,1/$.h)),L(this.P.blur,Ce.tex,$,W=>s.uniform2f(W.u_dir,2/$.w,0)),L(this.P.blur,$.tex,Ce,W=>s.uniform2f(W.u_dir,0,2/$.h))}s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,this.canvas.width,this.canvas.height);const M=this.P.comp;s.useProgram(M.prog),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,_.tex),s.uniform1i(M.u.u_scene,0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,S?this.bloomA[1].tex:_.tex),s.uniform1i(M.u.u_bloom1,1),s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,S?this.bloomB[2].tex:_.tex),s.uniform1i(M.u.u_bloom2,2),s.uniform1f(M.u.u_bloom,S?this.style.bloom:0),s.uniform1f(M.u.u_exposure,this.style.exposure),s.drawArrays(s.TRIANGLE_STRIP,0,4),R++}s.bindVertexArray(null),r=this.mark("post",r),this.drawCalls=R,this.tris=Math.round(k),this.frameMs=performance.now()-a}stats(){return{renderer:"engine",engine:"v6",dynamics:this.physOn,physMs:+this.physMs.toFixed(2),style:this.style.id,quality:this.level.name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],hdr:this.hdr,draws:this.drawCalls,triangles:this.tris,instances:this.instCount,shards:this.shards.count,sparks:this.sparks.count,cpuMs:Math.round(this.frameMs*100)/100,uploadMs:Math.round(this.uploadMs*100)/100,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const Wo="morph",bt="saves";function Xo(){return new Promise((i,e)=>{const t=indexedDB.open(Wo,1);t.onupgradeneeded=()=>{t.result.objectStoreNames.contains(bt)||t.result.createObjectStore(bt,{keyPath:"id"})},t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error??new Error("IndexedDB unavailable"))})}async function Et(i,e){const t=await Xo();try{return await new Promise((o,s)=>{const a=t.transaction(bt,i),r=e(a.objectStore(bt));a.oncomplete=()=>o(r.result),a.onerror=()=>s(a.error??new Error("Storage error")),a.onabort=()=>s(a.error??new Error("Storage aborted (quota?)"))})}finally{t.close()}}const As=i=>Et("readwrite",e=>e.put(i)).then(()=>{}),jo=i=>Et("readonly",e=>e.get(i)),Ko=i=>Et("readwrite",e=>e.delete(i)).then(()=>{});async function Zo(){return(await Et("readonly",e=>e.getAll())??[]).map(({bytes:e,...t})=>({...t,size:e.byteLength})).sort((e,t)=>t.createdAt.localeCompare(e.createdAt))}async function Qo(){try{return await navigator.storage?.persist?.()??!1}catch{return!1}}const ce=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`,ye={zoomOut:ce('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6"/>'),expand:ce('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),collapse:ce('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),draw:ce('<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16l-1 4z"/>'),erase:ce('<path d="M7 21h10M5 15l7-7 6 6-5 5H9z"/><path d="M12 8l3-3 6 6-3 3"/>'),cut:ce('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>'),heat:ce('<path d="M12 22a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-3-2 2-3 4-3 7a6 6 0 0 0 6 6z"/>'),cool:ce('<path d="M12 2v20M4.9 6l14.2 12M19.1 6L4.9 18M9 4l3 2 3-2M9 20l3-2 3 2"/>'),push:ce('<path d="M5 12h14M13 6l6 6-6 6"/>'),play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l13-7.5z"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',step:ce('<path d="M6 5v14l9-7zM18 5v14"/>'),reset:ce('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),menu:ce('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>')},Ut=1e3/60,Ts=16,Jo=70,je=[.25,.5,1,2,4],ea=[m.FEED,m.CRYSTAL,m.MESH,m.REPLICATOR,m.WALL,m.HEATER],ta={[m.FEED]:"radial-gradient(circle at 35% 30%, #d9b27a, #8a6438)",[m.CRYSTAL]:"linear-gradient(135deg, #e8fbff 0%, #6fdcff 45%, #2a6f9c 100%)",[m.MESH]:"linear-gradient(160deg, #f2eeff 0%, #a497d8 40%, #4b3f82 100%)",[m.REPLICATOR]:`radial-gradient(circle at 40% 40%, #fff 0 12%, rgb(${Is(2).map(i=>i|0).join(",")}) 30%, #12331f 100%)`,[m.WALL]:"linear-gradient(160deg, #5c6478, #2a3040)",[m.HEATER]:"radial-gradient(circle at 50% 50%, #fff3c0 0 10%, #ff9a30 35%, #ff2d55 100%)"},sa=2500,ia=2,Ms="morph.v6.renderer",Rs="morph.quality",Ss="morph.v6.dynamics";function It(i){try{return localStorage.getItem(i)}catch{return null}}function zt(i,e){try{localStorage.setItem(i,e)}catch{}}const oa=[{id:"draw",label:"Draw"},{id:"erase",label:"Erase"},{id:"cut",label:"Cut"},{id:"heat",label:"Heat"},{id:"cool",label:"Cool"},{id:"push",label:"Push"}],F=(i,e=document)=>e.querySelector(i),X=i=>{const e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstElementChild};class aa{constructor(e){h(this,"engine");h(this,"renderer");h(this,"quality",new Oi);h(this,"rendererPref","engine");h(this,"rebuilds",0);h(this,"restoreTimer",0);h(this,"rendererNote","");h(this,"immersive",!1);h(this,"tool","draw");h(this,"mat",m.FEED);h(this,"brush",2);h(this,"playing",!0);h(this,"speedIdx",2);h(this,"strokeCount",0);h(this,"replay",null);h(this,"dirty",!1);h(this,"fps",0);h(this,"stepMs",0);h(this,"drawMs",0);h(this,"frameTimes",[]);h(this,"bench",null);h(this,"acc",0);h(this,"last",0);h(this,"pointers",new Map);h(this,"touches",new Map);h(this,"gesture",null);h(this,"gestureLock",!1);h(this,"pendingStroke",null);h(this,"root");h(this,"toastTimer",0);h(this,"frame",e=>{const t=this.last?Math.min(e-this.last,250):Ut;this.last=e,this.frameTimes.push(t),this.bench?.rec&&this.bench.rec.push(t),this.frameTimes.length>240&&this.frameTimes.shift();const o=performance.now();if(this.replay)this.advanceReplay(Math.max(1,je[this.speedIdx]*4));else if(this.playing){this.acc+=t*je[this.speedIdx];let c=0;for(;this.acc>=Ut&&c<Ts;)this.engine.tick(),this.acc-=Ut,c++;c===Ts&&(this.acc=0),c>0&&(this.dirty=!0)}else this.engine.flush();const s=performance.now(),a=this.renderer.view.camera;a.update(t);const r=F("#zoom-reset");r.hidden===a.isZoomed&&(r.hidden=!a.isZoomed),this.quality.sample(t,e)&&this.syncMenu(),this.renderer.draw(this.replay?this.replay.world:this.engine.world,e,t);const n=performance.now();this.stepMs=this.stepMs*.9+(s-o)*.1,this.drawMs=this.drawMs*.9+(n-s)*.1,this.bench?.work&&this.bench.work.push(n-o),this.fps=this.fps*.95+1e3/Math.max(t,1)*.05,((this.engine.world.tick&15)===0||!this.playing)&&(F("#st-a").textContent=`tick ${this.engine.world.tick}`,F("#st-b").textContent=this.renderer.kind!=="classic"?`${this.fps.toFixed(0)} fps · ${this.quality.current.name}`:`${this.fps.toFixed(0)} fps`),requestAnimationFrame(this.frame)});e.innerHTML="",this.root=e,this.engine=new Je(mt[0].id,1);const t=new URLSearchParams(location.search),o=t.get("renderer");this.rendererPref=ks(o)??ks(It(Ms))??"engine";const s=t.get("quality")??It(Rs)??"auto";this.quality.setMode(s==="auto"||!/^[0-3]$/.test(s)?"auto":Number(s)),this.renderer=this.makeRenderer(this.rendererPref),this.buildUI(e),this.onResize(),window.addEventListener("resize",()=>this.onResize()),window.visualViewport?.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&this.autosave()}),window.addEventListener("pagehide",()=>void this.autosave()),setInterval(()=>void this.autosave(),15e3)}makeRenderer(e){const t=X('<canvas id="world" aria-label="Simulation canvas"></canvas>'),o=document.getElementById("world");o?o.replaceWith(t):this.root.prepend(t);const{w:s,h:a}=this.engine.world;let r;if(this.rendererNote="",e==="engine")try{const n=new $o(t,s,a,this.quality,"materials");n.dynamics=It(Ss)!=="0",n.onLost=()=>this.onGpuLost(n,"engine"),n.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},r=n}catch(n){console.warn("MORPH Engine unavailable, using Classic",n),this.rendererNote="The MORPH Engine needs WebGL 2; using Classic.";const c=X('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),r=new lt(c,s,a)}else if(e==="living")try{const n=new go(t,s,a,this.quality);n.onLost=()=>this.onGpuLost(n,"living"),n.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},r=n}catch(n){console.warn("v3 renderer unavailable, using Classic",n),this.rendererNote="Living graphics need WebGL 2; using Classic.";const c=X('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),r=new lt(c,s,a)}else if(e==="enhanced")try{const n=new Zi(t,s,a,this.quality);n.onLost=()=>{this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)},r=n}catch(n){console.warn("WebGL 2 renderer unavailable, using Classic",n),this.rendererNote="Enhanced graphics need WebGL 2; using Classic.";const c=X('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),r=new lt(c,s,a)}else r=new lt(t,s,a);return this.renderer&&(r.view.camera.copyFrom(this.renderer.view.camera),r.heatView=this.renderer.heatView,this.renderer.dispose()),this.bindCanvas(r.canvas),r}onGpuLost(e,t){window.clearTimeout(this.restoreTimer),this.restoreTimer=window.setTimeout(()=>{this.renderer!==e||!e.lost||(this.rebuilds<ia?(this.rebuilds++,this.rendererNote="",this.switchRenderer(t,!1)):(this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)))},sa)}switchRenderer(e,t=!0){this.rendererPref=e,t&&zt(Ms,e),this.renderer=this.makeRenderer(e),this.onResize(),this.syncMenu()}setQuality(e){this.quality.setMode(e,performance.now()),zt(Rs,String(e)),this.syncMenu()}setImmersive(e){this.immersive=e,document.body.classList.toggle("immersive",e),this.onResize()}buildUI(e){e.append(X(`<div class="hud-top">
        <button class="pill" id="exp-btn" aria-haspopup="dialog"><span id="exp-name"></span><span class="caret">▼</span></button>
        <div class="stats" id="stats" aria-live="off"><div id="st-a">tick 0</div><div id="st-b">-- fps</div></div>
        <button class="icon-btn" id="zoom-reset" aria-label="Reset zoom" hidden>${ye.zoomOut}</button>
        <button class="icon-btn" id="immersive-btn" aria-label="Immersive view">${ye.expand}</button>
        <button class="icon-btn" id="menu-btn" aria-label="Menu">${ye.menu}</button>
      </div>`),X(`<button class="icon-btn exit-immersive" id="exit-immersive" aria-label="Show controls">${ye.collapse}</button>`),X('<div class="replay-banner" id="replay-banner">Replaying…</div>'),X('<div class="toast" id="toast" role="status"></div>'),X('<div class="bench-ov" id="bench-ov" role="status"><div><p>Benchmark running</p><p class="muted small" id="bench-msg"></p><p class="muted small">Keep the phone still and the screen on.</p><button class="btn" id="bench-stop">Stop</button></div></div>'),X('<div id="safe-probe" aria-hidden="true"></div>'));const t=X('<div class="dock" id="dock"></div>'),o=X('<div class="row mats" id="mats" role="toolbar" aria-label="Material"></div>');for(const r of ea)o.append(X(`<button class="chip" data-mat="${r}" aria-pressed="false"><span class="sw" style="background:${ta[r]}"></span>${Jt[r]}</button>`));const s=X('<div class="row tools" id="tools" role="toolbar" aria-label="Tools"></div>');for(const r of oa)s.append(X(`<button class="tool" data-tool="${r.id}" aria-pressed="false">${ye[r.id]}<span>${r.label}</span></button>`));const a=X(`<div class="row transport">
      <button class="tbtn" id="reset-btn" aria-label="Reset experiment">${ye.reset}</button>
      <button class="tbtn" id="step-btn" aria-label="Single step">${ye.step}</button>
      <button class="tbtn primary" id="play-btn" aria-label="Pause"></button>
      <button class="tbtn" id="speed-btn" aria-label="Speed">1x</button>
      <button class="tbtn" id="brush-btn" aria-label="Brush size"><span class="brush-dot"></span></button>
    </div>`);t.append(o,s,a),e.append(t),e.append(X('<div class="scrim" id="scrim"></div>')),e.append(this.buildExperimentSheet(),this.buildMenuSheet(),this.buildBenchSheet()),F("#exp-btn").addEventListener("click",()=>this.openSheet("exp-sheet")),F("#menu-btn").addEventListener("click",()=>{this.refreshSlots(),this.syncMenu(),this.openSheet("menu-sheet")}),F("#scrim").addEventListener("click",()=>this.closeSheets()),F("#zoom-reset").addEventListener("click",()=>this.renderer.view.camera.reset()),F("#immersive-btn").addEventListener("click",()=>this.setImmersive(!0)),F("#exit-immersive").addEventListener("click",()=>this.setImmersive(!1)),o.addEventListener("click",r=>{const n=r.target.closest("[data-mat]");n&&(this.mat=Number(n.dataset.mat),this.tool="draw",this.syncControls())}),s.addEventListener("click",r=>{const n=r.target.closest("[data-tool]");n&&(this.tool=n.dataset.tool,this.syncControls())}),F("#play-btn").addEventListener("click",()=>{this.playing=!this.playing,this.syncControls()}),F("#step-btn").addEventListener("click",()=>{this.replay||(this.playing=!1,this.engine.tick(),this.dirty=!0,this.syncControls())}),F("#speed-btn").addEventListener("click",()=>{this.speedIdx=(this.speedIdx+1)%je.length,this.syncControls()}),F("#brush-btn").addEventListener("click",()=>{this.brush=this.brush%4+1,this.syncControls()}),F("#reset-btn").addEventListener("click",()=>this.loadExperiment(this.engine.experimentId,this.engine.seed)),this.syncControls()}buildExperimentSheet(){const e=X('<div class="sheet" id="exp-sheet" role="dialog" aria-label="Experiments"><div class="grab"></div><h2>Experiments</h2><div class="cards" id="exp-cards"></div></div>'),t=F("#exp-cards",e);return mt.forEach((o,s)=>{const a=X(`<button class="card" data-exp="${o.id}"><span class="t">${s+1}. ${o.name}</span><span class="d">${o.blurb}</span></button>`);a.addEventListener("click",()=>{this.loadExperiment(o.id,1),this.closeSheets()}),t.append(a)}),e}buildBenchSheet(){const e=X(`<div class="sheet" id="bench-sheet" role="dialog" aria-label="Benchmark results"><div class="grab"></div>
      <h2>Benchmark</h2>
      <pre class="bench-out" id="bench-out"></pre>
      <div class="btn-row"><button class="btn accent" id="bench-copy">Copy results</button><button class="btn" id="bench-close">Close</button></div>
    </div>`);return F("#bench-copy",e).addEventListener("click",()=>{const t=F("#bench-out").textContent??"",o=()=>this.toast("Results copied","ok"),s=()=>{const a=document.createRange();a.selectNodeContents(F("#bench-out"));const r=window.getSelection();r?.removeAllRanges(),r?.addRange(a),this.toast(document.execCommand?.("copy")?"Results copied":"Select the text to copy it","")};navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(o,s):s()}),F("#bench-close",e).addEventListener("click",()=>this.closeSheets()),e}buildMenuSheet(){const e=X(`<div class="sheet" id="menu-sheet" role="dialog" aria-label="Menu"><div class="grab"></div>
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
        <button data-q="auto">Auto</button>${Oe.map((t,o)=>`<button data-q="${o}">${t.name}</button>`).join("")}
      </div>
      <p class="muted small" id="gfx-note"></p>
      <div class="row-between"><span>Matter dynamics</span><button class="switch" id="dyn-view" role="switch" aria-checked="true" aria-label="Matter dynamics"></button></div>
      <div class="row-between"><span>Heat overlay</span><button class="switch" id="heat-view" role="switch" aria-checked="false" aria-label="Heat overlay"></button></div>
      <h3>Run</h3>
      <div class="btn-row"><button class="btn" id="reseed-btn">New random seed</button><button class="btn" id="bench-btn">Benchmark</button></div>
      <p class="muted" id="about"></p>
    </div>`);return F("#save-btn",e).addEventListener("click",()=>void this.saveSlot()),F("#replay-btn",e).addEventListener("click",()=>{this.closeSheets(),this.startReplay()}),F("#grav",e).addEventListener("click",t=>{const o=t.target.closest("[data-g]");if(!o)return;const[s,a]=(o.dataset.g??"0,1").split(",").map(Number);this.engine.queue({k:"param",key:"gx",value:s}),this.engine.queue({k:"param",key:"gy",value:a}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),F("#mut",e).addEventListener("change",t=>{this.engine.queue({k:"param",key:"mutation",value:Number(t.target.value)}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),F("#rend",e).addEventListener("click",t=>{const o=t.target.closest("[data-r]");o&&this.switchRenderer(o.dataset.r)}),F("#qual",e).addEventListener("click",t=>{const o=t.target.closest("[data-q]");o&&this.setQuality(o.dataset.q==="auto"?"auto":Number(o.dataset.q))}),F("#heat-view",e).addEventListener("click",()=>{this.renderer.heatView=!this.renderer.heatView,this.syncMenu()}),F("#dyn-view",e).addEventListener("click",()=>{const t=this.renderer;this.renderer.kind!=="engine"||t.dynamics===void 0||(t.dynamics=!t.dynamics,zt(Ss,t.dynamics?"1":"0"),this.syncMenu())}),F("#bench-btn",e).addEventListener("click",()=>void this.runBenchmark()),F("#reseed-btn",e).addEventListener("click",()=>{this.loadExperiment(this.engine.experimentId,Date.now()%1e6+2),this.closeSheets()}),e}openSheet(e){this.closeSheets(),F("#scrim").classList.add("open"),F("#"+e).classList.add("open")}closeSheets(){F("#scrim").classList.remove("open"),document.querySelectorAll(".sheet.open").forEach(e=>e.classList.remove("open"))}syncControls(){document.querySelectorAll("[data-tool]").forEach(a=>a.setAttribute("aria-pressed",String(a.dataset.tool===this.tool))),document.querySelectorAll("[data-mat]").forEach(a=>a.setAttribute("aria-pressed",String(this.tool==="draw"&&Number(a.dataset.mat)===this.mat)));const e=F("#play-btn");e.innerHTML=this.playing?`${ye.pause}<span>Pause</span>`:`${ye.play}<span>Play</span>`,e.setAttribute("aria-label",this.playing?"Pause":"Play"),e.classList.toggle("paused",!this.playing),F("#speed-btn").textContent=`${je[this.speedIdx]}x`;const t=F(".brush-dot"),o=4+this.brush*4;t.style.width=t.style.height=`${o}px`,F("#brush-btn").setAttribute("aria-label",`Brush size ${this.brush}`);const s=xe(this.engine.experimentId);F("#exp-name").textContent=s.name,document.querySelectorAll("[data-exp]").forEach(a=>a.setAttribute("aria-current",String(a.dataset.exp===s.id)))}syncMenu(){const e=this.engine.world.params;document.querySelectorAll("#grav [data-g]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.g===`${e.gx},${e.gy}`))),F("#mut").value=String(e.mutation),F("#mut-val").textContent=`(${(e.mutation/10).toFixed(1)}%)`,F("#heat-view").setAttribute("aria-checked",String(this.renderer.heatView));const t=this.renderer.kind,o=F("#dyn-view");o.setAttribute("aria-checked",String(t==="engine"&&this.renderer.dynamics)),o.disabled=t!=="engine",F("#bench-btn").disabled=t!=="engine";const s=t!=="classic",a=t==="engine"?"engine":t==="living"?"living":t==="gl"?"enhanced":"classic";document.querySelectorAll("#rend [data-r]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.r===a))),document.querySelectorAll("#qual [data-q]").forEach(n=>{n.setAttribute("aria-pressed",String(n.dataset.q===String(this.quality.mode))),n.disabled=!s}),F("#gfx-note").textContent=this.rendererNote||(s?`${t==="engine"?"MORPH Engine (3D)":t==="living"?"Living matter (v3)":"WebGL 2 (v2)"} · ${(t==="engine"?qt:t==="living"?Vt:Oe)[this.quality.level].name}${this.quality.mode==="auto"?" (auto)":""}`:"Canvas 2D (v1 look)");const r="serviceWorker"in navigator?navigator.serviceWorker.controller?"Available offline.":"Offline cache not active yet.":"Offline mode not supported here.";F("#about").textContent=`v6.0.0-rc.1 · seed ${this.engine.seed} · ${r}`}toast(e,t="",o=2600){const s=F("#toast");s.textContent=e,s.className=`toast show ${t}`,clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>s.classList.remove("show"),o)}loadExperiment(e,t){this.replay=null,F("#replay-banner").classList.remove("on"),this.engine.reset(e,t),this.renderer.snap?.(),this.acc=0,this.dirty=!0,this.syncControls(),this.toast(xe(e).hint,"",3600)}currentSaveBytes(){const e=this.engine;return Ti(_i(xe(e.experimentId).name,e.experimentId,e.seed,e.world,e.base,e.log))}async autosave(){if(!(!this.dirty||this.replay||this.bench)){this.dirty=!1;try{const e=await this.currentSaveBytes();await As({id:"autosave",name:"Autosave",createdAt:new Date().toISOString(),experimentId:this.engine.experimentId,tick:this.engine.world.tick,bytes:e})}catch(e){this.dirty=!0,console.warn("autosave failed",e)}}}async saveSlot(){try{const e=await this.currentSaveBytes(),t=`slot-${Date.now()}`,o=xe(this.engine.experimentId);await As({id:t,name:o.name,createdAt:new Date().toISOString(),experimentId:o.id,tick:this.engine.world.tick,bytes:e}),Qo(),this.toast(`Saved ${o.name} at tick ${this.engine.world.tick}`,"ok"),await this.refreshSlots()}catch(e){this.toast(`Save failed: ${e.message}`,"err",4e3)}}async loadSlot(e,t=!1){try{const o=await jo(e);if(!o)throw new Error("Save not found");const s=await Mi(o.bytes);return xe(s.experimentId),this.engine=Je.fromWorlds(s.experimentId,s.seed,s.current,s.base,s.log),this.renderer.snap?.(),this.replay=null,this.acc=0,this.syncControls(),t||(this.toast(`Loaded ${s.name} · tick ${s.current.tick}`,"ok"),this.closeSheets()),!0}catch(o){return t||this.toast(`Could not load: ${o.message}`,"err",4e3),!1}}async refreshSlots(){const e=F("#slots");let t=[];try{t=await Zo()}catch{e.innerHTML='<p class="muted">Storage is unavailable in this browser mode.</p>';return}e.innerHTML=t.length?"":'<p class="muted">No saves yet.</p>';for(const o of t){const s=new Date(o.createdAt).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),a=X(`<div class="slot" data-slot="${o.id}"><div class="meta"><div class="n"></div><div class="s"></div></div>
        <button class="btn" data-act="load">Load</button>${o.id==="autosave"?"":'<button class="btn del" data-act="del" aria-label="Delete save">✕</button>'}</div>`);F(".n",a).textContent=o.name,F(".s",a).textContent=`${s} · tick ${o.tick} · ${(o.size/1024).toFixed(0)} KB`,a.addEventListener("click",async r=>{const n=r.target.closest("[data-act]");n&&(n.dataset.act==="load"?await this.loadSlot(o.id):(await Ko(o.id),await this.refreshSlots()))}),e.append(a)}}startReplay(){this.engine.flush();const e=this.engine;if(e.world.tick===e.base.tick){this.toast("Nothing to replay yet.");return}const t=vt(e.base);for(Ps(t,e.base),this.replay={world:t,log:e.log.slice(),li:0,target:e.world.tick,expectHash:e.hash()};this.replay.li<this.replay.log.length&&this.replay.log[this.replay.li].t<t.tick;)this.replay.li++;F("#replay-banner").classList.add("on")}advanceReplay(e){const t=this.replay;if(t){for(let o=0;o<e&&t.world.tick<t.target;o++){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)tt(t.world,t.log[t.li++]);Yt(t.world)}if(F("#replay-banner").textContent=`Replaying ${t.world.tick} / ${t.target}`,t.world.tick>=t.target){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)tt(t.world,t.log[t.li++]);const o=it(t.world),s=o===t.expectHash;this.replay=null,F("#replay-banner").classList.remove("on"),window.__morphLastReplay={ok:s,got:o,expected:t.expectHash,tick:t.target},this.toast(s?`Replay matched exactly (hash ${o})`:`Replay mismatch: ${o} ≠ ${t.expectHash}`,s?"ok":"err",4200)}}}bindCanvas(e){const t=r=>{const n=e.getBoundingClientRect();return{x:r.clientX-n.left,y:r.clientY-n.top}},o=()=>{const r=[...this.touches.values()],n=r[0],c=r[1];return{cx:(n.x+c.x)/2,cy:(n.y+c.y)/2,d:Math.max(8,Math.hypot(n.x-c.x,n.y-c.y))}},s=r=>{const n=this.pendingStroke;!n||n.id!==r||(clearTimeout(n.timer),this.pendingStroke=null,!(this.replay||this.gestureLock)&&(this.strokeCount++,this.pointers.set(r,n.c),this.brushAt(n.c.x,n.c.y,0,0)))};e.addEventListener("pointerdown",r=>{if(r.preventDefault(),e.setPointerCapture(r.pointerId),this.touches.set(r.pointerId,t(r)),this.touches.size>=2){this.pendingStroke&&clearTimeout(this.pendingStroke.timer),this.pendingStroke=null,this.pointers.clear(),this.gestureLock=!0,this.renderer.setTouch(0,0,!1),this.gesture=o();return}if(this.replay||this.gestureLock)return;const n=t(r),c=this.renderer.view.toCell(n.x,n.y);if(!c)return;const l=this.renderer.view.toGrid(n.x,n.y);if(this.renderer.setTouch(l.x,l.y,!0),r.pointerType!=="touch"){this.strokeCount++,this.pointers.set(r.pointerId,c),this.brushAt(c.x,c.y,0,0);return}const u=r.pointerId;this.pendingStroke={id:u,c,timer:window.setTimeout(()=>s(u),Jo)}}),e.addEventListener("pointermove",r=>{if(this.touches.has(r.pointerId)&&this.touches.set(r.pointerId,t(r)),this.gesture&&this.touches.size>=2){r.preventDefault();const p=o(),b=this.renderer.view.camera,y=this.renderer.view.toGrid(this.gesture.cx,this.gesture.cy);b.zoomAt(p.d/this.gesture.d,y.x,y.y,!0);const A=this.renderer.view.rect.scale;b.pan((p.cx-this.gesture.cx)/A,(p.cy-this.gesture.cy)/A,!0),this.gesture=p;return}if(this.pendingStroke?.id===r.pointerId){const p=t(r),b=this.renderer.view.toCell(p.x,p.y),y=this.pendingStroke.c;b&&(b.x!==y.x||b.y!==y.y)&&s(r.pointerId)}const n=this.pointers.get(r.pointerId);if(!n||this.replay)return;r.preventDefault();const c=t(r),l=this.renderer.view.toGrid(c.x,c.y);this.renderer.setTouch(l.x,l.y,!0);const u=this.renderer.view.toCell(c.x,c.y);if(!u)return;const f=u.x-n.x,d=u.y-n.y,v=Math.max(Math.abs(f),Math.abs(d));if(v===0)return;const g=Math.max(1,Math.floor(this.brush/2)),x=Math.ceil(v/g);for(let p=1;p<=x;p++)this.brushAt(Math.round(n.x+f*p/x),Math.round(n.y+d*p/x),f,d);this.pointers.set(r.pointerId,u)});const a=r=>{r.type==="pointerup"?s(r.pointerId):this.pendingStroke?.id===r.pointerId&&(clearTimeout(this.pendingStroke.timer),this.pendingStroke=null),this.pointers.delete(r.pointerId),this.touches.delete(r.pointerId),this.touches.size<2&&(this.gesture=null),this.touches.size===0&&(this.gestureLock=!1),this.pointers.size===0&&this.renderer.setTouch(0,0,!1)};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("wheel",r=>{r.preventDefault();const n=e.getBoundingClientRect(),c=this.renderer.view.toGrid(r.clientX-n.left,r.clientY-n.top);this.renderer.view.camera.zoomAt(Math.exp(-r.deltaY*.0015),c.x,c.y)},{passive:!1}),document.addEventListener("gesturestart",r=>r.preventDefault())}brushAt(e,t,o,s){if(this.tool==="push"&&o===0&&s===0)return;const a=this.mat===m.CRYSTAL?this.strokeCount&3:this.mat===m.REPLICATOR?2:0;this.engine.queue({k:"brush",tool:this.tool,mat:this.tool==="draw"?this.mat:void 0,gene:a,x:e,y:t,r:this.brush-1,dx:Math.sign(o),dy:Math.sign(s)}),this.dirty=!0}onResize(){const e=window.visualViewport,t=Math.round(e?.width??window.innerWidth),o=Math.round(e?.height??window.innerHeight),s=F(".hud-top").getBoundingClientRect().bottom-4,a=F("#dock").getBoundingClientRect(),r=Math.min(window.devicePixelRatio||1,3);if(this.immersive)this.renderer.resize(t,o,r,0,0);else if(a.top<o/2){const n=F("#safe-probe").getBoundingClientRect();this.renderer.resize(t,o,r,Math.max(0,s),n.height+4,Math.max(0,t-a.left+2),n.width)}else this.renderer.resize(t,o,r,Math.max(0,s),Math.max(0,o-a.top+2))}start(){const e=t=>t.addEventListener("scroll",()=>{(t.scrollTop||t.scrollLeft)&&t.scrollTo(0,0)},{passive:!0});e(document.documentElement),e(document.body),e(this.root),window.addEventListener("scroll",()=>{(window.scrollX||window.scrollY)&&window.scrollTo(0,0)},{passive:!0}),requestAnimationFrame(this.frame)}async runBenchmark(e={}){if(this.bench||this.renderer.kind!=="engine"||this.replay)return"";const t=e.settle??1500,o=e.measure??6e3,s=mt.filter(b=>!e.scenes||e.scenes.includes(b.id));await this.autosave(),this.closeSheets();const a=this.renderer,r={engine:this.engine,playing:this.playing,speedIdx:this.speedIdx,mode:this.quality.mode,dyn:a.dynamics},n=this.bench={rec:null,work:null,stop:!1},c=F("#bench-ov");c.classList.add("on"),F("#bench-stop").onclick=()=>{n.stop=!0};const l=b=>new Promise(y=>setTimeout(y,b)),u=[],f=s.length*2;let d=0;try{for(const b of s){const y={id:b.id,name:b.name,fps:[],p95:[],work:[],phys:0};u.push(y);for(const A of[!1,!0]){if(n.stop)break;d++,F("#bench-msg").textContent=`${d}/${f} · ${b.name} · ${A?"v6 dynamics":"v5 look"}`,a.dynamics=A,this.engine=new Je(b.id,1);for(let E=0;E<300;E++)this.engine.tick();a.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.playing=!0,this.speedIdx=je.indexOf(1),this.quality.setMode(2,performance.now()),await l(t),n.rec=[],n.work=[],await l(o);const w=n.rec.slice(1),_=n.work.slice(1);n.rec=n.work=null;const R=w.reduce((E,T)=>E+T,0),k=w.slice().sort((E,T)=>E-T);y.fps.push(w.length?w.length*1e3/R:0),y.p95.push(k[Math.floor(k.length*.95)]??0),y.work.push(_.length?_.reduce((E,T)=>E+T,0)/_.length:0),A&&(y.phys=Number(a.stats().physMs??0))}}}finally{this.engine=r.engine,a.dynamics=r.dyn,this.quality.setMode(r.mode,performance.now()),this.playing=r.playing,this.speedIdx=r.speedIdx,a.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.bench=null,c.classList.remove("on"),this.syncControls(),this.syncMenu()}const v=b=>b===void 0||b<=0?"  n/a":b.toFixed(1).padStart(5),g=[`MORPH v6.0.0-rc.1 benchmark ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC${n.stop?" (stopped early)":""}`,`Device: ${navigator.userAgent.replace(/^Mozilla\/5\.0 /,"").slice(0,110)}`,`Screen ${screen.width}x${screen.height} @${devicePixelRatio}x, quality High (fixed), sim 1x, ${o/1e3} s per run`,"Scene               v5 look fps (p95 ms) | v6 fps (p95 ms) | v6 frame CPU ms | dynamics ms"],x=u.filter(b=>b.fps.length===2);for(const b of u)g.push(`${b.name.padEnd(19)} ${v(b.fps[0])} (${v(b.p95[0])})       | ${v(b.fps[1])} (${v(b.p95[1])}) | ${v(b.work[1])}           | ${b.phys.toFixed(2)}`);if(x.length){const b=y=>x.reduce((A,w)=>A+w.fps[y],0)/x.length;g.push(`Average fps: v5 look ${b(0).toFixed(1)}, v6 dynamics ${b(1).toFixed(1)}`)}const p=g.join(`
`);return F("#bench-out").textContent=p,this.openSheet("bench-sheet"),p}debug(){const e=this.engine.world,t=this.frameTimes.slice().sort((o,s)=>o-s);return{experiment:this.engine.experimentId,tick:e.tick,hash:this.engine.hash(),playing:this.playing,tool:this.tool,mat:this.mat,logLength:this.engine.log.length,counts:Object.fromEntries([1,2,3,4,5,6].map(o=>[Jt[o],xi(e,o)])),fps:this.fps,stepMs:this.stepMs,drawMs:this.drawMs,frameP50:t[Math.floor(t.length*.5)]??0,frameP95:t[Math.floor(t.length*.95)]??0,rect:this.renderer.view.rect,zoom:this.renderer.view.camera.zoom,render:this.renderer.stats(),replaying:!!this.replay,swControlled:!!navigator.serviceWorker?.controller}}}async function ra(){const i=new aa(document.getElementById("app"));window.__morph=i,await i.loadSlot("autosave",!0)?i.toast(`Resumed ${xe(i.engine.experimentId).name} at tick ${i.engine.world.tick}`):i.toast(xe(i.engine.experimentId).hint,"",3600),i.start();try{sessionStorage.removeItem("morph.v6.bridge")}catch{}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(t=>console.warn("SW registration failed",t))}ra();window.__morphReplayLog=Bs;window.__morphHash=it;function ks(i){return i==="engine"||i==="v4"||i==="v5"||i==="v6"?"engine":i==="living"||i==="v3"?"living":i==="enhanced"||i==="gl"||i==="v2"?"enhanced":i==="classic"?"classic":null}
