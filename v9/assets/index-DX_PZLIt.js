var $i=Object.defineProperty;var Hi=(i,e,t)=>e in i?$i(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var h=(i,e,t)=>Hi(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&a(n)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();const Gi="modulepreload",Yi=function(i,e){return new URL(i,e).href},xs={},Xi=function(e,t,a){let s=Promise.resolve();if(t&&t.length>0){let n=function(f){return Promise.all(f.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const r=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");s=n(t.map(f=>{if(f=Yi(f,a),f in xs)return;xs[f]=!0;const u=f.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(!!a)for(let b=r.length-1;b>=0;b--){const v=r[b];if(v.href===f&&(!u||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${d}`))return;const g=document.createElement("link");if(g.rel=u?"stylesheet":Gi,u||(g.as="script"),g.crossOrigin="",g.href=f,l&&g.setAttribute("nonce",l),document.head.appendChild(g),u)return new Promise((b,v)=>{g.addEventListener("load",b),g.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${f}`)))})}))}function o(n){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=n,window.dispatchEvent(r),!r.defaultPrevented)throw n}return s.then(n=>{for(const r of n||[])r.status==="rejected"&&o(r.reason);return e().catch(o)})},p={EMPTY:0,WALL:1,FEED:2,CRYSTAL:3,MESH:4,REPLICATOR:5,HEATER:6},ys={0:"Empty",1:"Wall",2:"Feed",3:"Crystal",4:"Mesh",5:"Replicator",6:"Heater"},tt={CRYSTAL_MELT:.72,CRYSTAL_GROW_MAX:.55,MESH_BURN:.8,MESH_REPAIR_MAX:.6,REPL_KILL_BASE:.45,REPL_KILL_STEP:.12},Mt=i=>i&7,Ft=i=>i>>3&3,vt=i=>i>>5&7,Wi=i=>50+vt(i)*25,ji=i=>500+vt(i)*60,Ki=i=>tt.REPL_KILL_BASE+Ft(i)*tt.REPL_KILL_STEP,Le=[1,1,0,-1,-1,-1,0,1],Ce=[0,1,1,1,0,-1,-1,-1],gi=[[0,2,4,6],[1,3,5,7],[0,1,3,4,5,7],[0,1,2,3,4,5,6,7]];function Qi(i){const e=new Uint32Array(4);let t=i>>>0;for(let a=0;a<4;a++){t=t+2654435769>>>0;let s=t;s=Math.imul(s^s>>>16,2246822507)>>>0,s=Math.imul(s^s>>>13,3266489909)>>>0,e[a]=(s^s>>>16)>>>0}return(e[0]|e[1]|e[2]|e[3])===0&&(e[0]=1),e}function hs(i){const e=Math.imul(Es(Math.imul(i[1],5),7),9)>>>0,t=i[1]<<9;return i[2]^=i[0],i[3]^=i[1],i[1]^=i[2],i[0]^=i[3],i[2]^=t,i[3]=Es(i[3],11),e}function Es(i,e){return(i<<e|i>>>32-e)>>>0}function Re(i,e){return(hs(i)>>>16)*e>>>16}function st(i,e){return hs(i)>>>16<e}function kt(i,e){if(e.k==="param"){Zi(i,e.key,e.value);return}const t=Math.max(0,Math.min(8,e.r|0)),a=t*t+t,s=e.x|0,o=e.y|0;for(let n=-t;n<=t;n++)for(let r=-t;r<=t;r++){if(r*r+n*n>a)continue;const c=s+r,l=o+n;c<0||l<0||c>=i.w||l>=i.h||Ji(i,e,l*i.w+c)}}function Zi(i,e,t){const a=i.params;e==="gx"||e==="gy"?a[e]=t>0?1:t<0?-1:0:e==="mutation"?a.mutation=Math.max(0,Math.min(1e3,Math.round(t))):e==="ambient"&&(a.ambient=Math.max(0,Math.min(1,Math.fround(t))))}function _s(i,e){i.type[e]=p.EMPTY,i.energy[e]=0,i.gene[e]=0,i.age[e]=0}function Se(i,e,t,a=0){i.type[e]=t,i.gene[e]=a&255,i.age[e]=0,i.energy[e]=t===p.MESH?60:t===p.REPLICATOR?40:0,i.blue[e]=t===p.MESH?p.MESH:0}function Ji(i,e,t){switch(e.tool){case"draw":{const a=e.mat??p.FEED,s=i.type[t];a===p.FEED?s===p.EMPTY&&st(i.rng,32768)&&Se(i,t,a):(s===p.EMPTY||s===p.FEED||a===p.WALL||a===p.HEATER)&&Se(i,t,a,e.gene??0);break}case"erase":_s(i,t),i.blue[t]=0;break;case"cut":i.type[t]!==p.WALL&&i.type[t]!==p.HEATER&&_s(i,t);break;case"heat":i.temp[t]=Math.min(1,i.temp[t]+.35);break;case"cool":i.temp[t]=Math.max(0,i.temp[t]-.35);break;case"push":{const a=Math.sign(e.dx??0),s=Math.sign(e.dy??0);i.fx[t]=a*6,i.fy[t]=s*6;break}}}const ea=.2,ta=.0015,sa=40,ia=220,ws=30;function fs(i){aa(i),na(i),oa(i),i.tick++}function aa(i){const{w:e,h:t,temp:a,tempB:s,type:o}=i,n=i.params.ambient;for(let r=0;r<t;r++){const c=r*e;for(let l=0;l<e;l++){const f=c+l;if(o[f]===p.HEATER){s[f]=1;continue}const u=a[f],d=l>0?a[f-1]:u,m=l<e-1?a[f+1]:u,g=r>0?a[f-e]:u,b=r<t-1?a[f+e]:u;let v=u+ea*((d+m+g+b)*.25-u);v+=ta*(n-v),s[f]=v<0?0:v>1?1:v}}i.temp.set(s)}function oa(i){const{fx:e,fy:t,n:a}=i;for(let s=0;s<a;s++){const o=e[s];o!==0&&(e[s]=o>0?o-1:o+1);const n=t[s];n!==0&&(t[s]=n>0?n-1:n+1)}}function na(i){const e=i.w,t=i.h,a=i.type,s=i.stamp,o=i.tick+1>>>0,n=i.params.gy,r=(i.tick&1)===0,c=n>0||n===0&&(i.tick&2)===0;for(let l=0;l<t;l++){const f=c?t-1-l:l;for(let u=0;u<e;u++){const d=r?u:e-1-u,m=f*e+d;if(s[m]===o)continue;switch(a[m]){case p.FEED:us(i,d,f,m,o);break;case p.CRYSTAL:ra(i,d,f,m,o);break;case p.MESH:ca(i,d,f,m,o);break;case p.REPLICATOR:la(i,d,f,m,o);break}}}}function wt(i,e,t,a){i.type[t]=i.type[e],i.energy[t]=i.energy[e],i.gene[t]=i.gene[e],i.age[t]=i.age[e],i.type[e]=p.EMPTY,i.energy[e]=0,i.gene[e]=0,i.age[e]=0,i.stamp[t]=a}function Tt(i,e,t){return e>=0&&t>=0&&e<i.w&&t<i.h&&i.type[t*i.w+e]===p.EMPTY}function us(i,e,t,a,s){let o=i.fx[a],n=i.fy[a];if(o=o>0?1:o<0?-1:0,n=n>0?1:n<0?-1:0,o===0&&n===0&&(o=i.params.gx,n=i.params.gy),o===0&&n===0){if(!st(i.rng,16384))return!1;const u=Re(i.rng,4)*2;return o=Le[u],n=Ce[u],Tt(i,e+o,t+n)?(wt(i,a,(t+n)*i.w+e+o,s),!0):!1}if(Tt(i,e+o,t+n))return wt(i,a,(t+n)*i.w+e+o,s),!0;let r,c,l,f;if(o===0||n===0?(r=o===0?-1:o,c=n===0?-1:n,l=o===0?1:o,f=n===0?1:n):(r=o,c=0,l=0,f=n),hs(i.rng)&1){const u=r,d=c;r=l,c=f,l=u,f=d}return Tt(i,e+r,t+c)?(wt(i,a,(t+c)*i.w+e+r,s),!0):Tt(i,e+l,t+f)?(wt(i,a,(t+f)*i.w+e+l,s),!0):!1}function ra(i,e,t,a,s){const o=i.temp[a];if(o>tt.CRYSTAL_MELT){i.type[a]=p.FEED,i.energy[a]=0,i.stamp[a]=s;return}if(o>tt.CRYSTAL_GROW_MAX)return;const n=Math.floor((tt.CRYSTAL_GROW_MAX-o)*4e4);if(!st(i.rng,n))return;const r=gi[i.gene[a]&3],c=r[Re(i.rng,r.length)],l=e+Le[c],f=t+Ce[c];if(l<0||f<0||l>=i.w||f>=i.h)return;const u=f*i.w+l;i.type[u]===p.FEED&&(i.type[u]=p.CRYSTAL,i.gene[u]=i.gene[a],i.energy[u]=0,i.age[u]=0,i.stamp[u]=s)}function ca(i,e,t,a,s){const o=i.w;if(i.temp[a]>tt.MESH_BURN){i.type[a]=p.FEED,i.energy[a]=0,i.stamp[a]=s;return}let n=0;for(let d=0;d<8;d+=2){const m=e+Le[d],g=t+Ce[d];if(m<0||g<0||m>=o||g>=i.h)continue;const b=i.type[g*o+m];(b===p.MESH||b===p.WALL)&&n++}if(n===0){i.blue[a]=0,us(i,e,t,a,s);return}const r=Re(i.rng,4)*2,c=e+Le[r],l=t+Ce[r];if(c<0||l<0||c>=o||l>=i.h)return;const f=l*o+c,u=i.type[f];if(u===p.FEED&&i.energy[a]<ia)i.type[f]=p.EMPTY,i.energy[a]=Math.min(255,i.energy[a]+sa),i.stamp[f]=s;else if(u===p.MESH){const d=i.energy[a]+i.energy[f],m=d>>1;i.energy[a]=m,i.energy[f]=d-m}else u===p.EMPTY&&i.blue[f]===p.MESH&&i.energy[a]>=ws&&i.temp[f]<tt.MESH_REPAIR_MAX&&(i.type[f]=p.MESH,i.energy[a]-=ws,i.energy[f]=0,i.gene[f]=0,i.age[f]=0,i.stamp[f]=s)}function la(i,e,t,a,s){const o=i.w,n=i.gene[a],r=i.age[a]+1;if(i.age[a]=r>65535?65535:r,i.temp[a]>Ki(n)||r>ji(n)){i.type[a]=p.FEED,i.energy[a]=0,i.gene[a]=0,i.age[a]=0,i.stamp[a]=s;return}if((r&1)===0){const u=3-Ft(n),d=i.energy[a]+u;i.energy[a]=d>255?255:d}if(i.energy[a]>=Wi(n)){const u=Mt(n),d=st(i.rng,32768)?u:Re(i.rng,8);for(let m=0;m<8;m++){const g=d+m&7,b=e+Le[g],v=t+Ce[g];if(b<0||v<0||b>=o||v>=i.h)continue;const x=v*o+b;if(i.type[x]!==p.FEED)continue;let y=n;i.params.mutation>0&&Re(i.rng,1e3)<i.params.mutation&&(y=n^1<<Re(i.rng,8));const M=i.energy[a]>>1;i.type[x]=p.REPLICATOR,i.gene[x]=y,i.energy[x]=M,i.age[x]=0,i.energy[a]-=M,i.stamp[x]=s,i.stamp[a]=s;return}}if(i.fx[a]!==0||i.fy[a]!==0){us(i,e,t,a,s);return}if(!st(i.rng,16384))return;const c=st(i.rng,32768)?Mt(n):Re(i.rng,8),l=e+Le[c],f=t+Ce[c];Tt(i,l,f)&&wt(i,a,f*o+l,s)}const ha=128,bi=176;function xi(){return{gx:0,gy:1,mutation:10,ambient:.2}}function yi(i,e=ha,t=bi,a=xi()){const s=e*t,o={w:e,h:t,n:s,tick:0,type:new Uint8Array(s),energy:new Uint8Array(s),gene:new Uint8Array(s),age:new Uint16Array(s),blue:new Uint8Array(s),temp:new Float32Array(s),fx:new Int8Array(s),fy:new Int8Array(s),rng:Qi(i),params:{...a},tempB:new Float32Array(s),stamp:new Uint32Array(s)};return o.temp.fill(a.ambient),o}function $t(i){return{w:i.w,h:i.h,n:i.n,tick:i.tick,type:i.type.slice(),energy:i.energy.slice(),gene:i.gene.slice(),age:i.age.slice(),blue:i.blue.slice(),temp:i.temp.slice(),fx:i.fx.slice(),fy:i.fy.slice(),rng:i.rng.slice(),params:{...i.params},tempB:new Float32Array(i.n),stamp:new Uint32Array(i.n)}}function Ei(i,e){i.tick=e.tick,i.type.set(e.type),i.energy.set(e.energy),i.gene.set(e.gene),i.age.set(e.age),i.blue.set(e.blue),i.temp.set(e.temp),i.fx.set(e.fx),i.fy.set(e.fy),i.rng.set(e.rng),i.params={...e.params},i.stamp.fill(0)}function fa(i,e){let t=0;const a=i.type;for(let s=0;s<i.n;s++)a[s]===e&&t++;return t}const ht=i=>Math.round(bi*i),Nt={bridgeDeckY:ht(.6),fireLatticeTop:ht(.2),fireLatticeBottom:ht(.76),fireFloorY:ht(.9)};function ua(i){for(let e=0;e<i.w;e++)Se(i,e,p.WALL),Se(i,(i.h-1)*i.w+e,p.WALL);for(let e=0;e<i.h;e++)Se(i,e*i.w,p.WALL),Se(i,e*i.w+i.w-1,p.WALL)}function Me(i,e,t,a,s,o,n=0){for(let r=t;r<=s;r++)for(let c=e;c<=a;c++)c>=0&&r>=0&&c<i.w&&r<i.h&&Se(i,r*i.w+c,o,n)}function Ke(i,e,t,a,s,o,n){for(let r=t;r<=s;r++)for(let c=e;c<=a;c++){const l=r*i.w+c;i.type[l]===p.EMPTY&&st(i.rng,n)&&Se(i,l,o)}}function ot(i,e){const t=yi(i,void 0,void 0,{...xi(),...e});return ua(t),t}const je=[{id:"crystal-garden",name:"Crystal Garden",blurb:"Seeds capture drifting feed and grow lattices.",hint:"Draw crystal seeds or heat a branch to melt it.",build(i){const e=ot(i,{gx:0,gy:0,ambient:.15});Ke(e,1,1,e.w-2,e.h-2,p.FEED,Math.floor(65536*.28));for(let t=0;t<6;t++){const a=12+Re(e.rng,e.w-24),s=20+Re(e.rng,e.h-40);Se(e,s*e.w+a,p.CRYSTAL,t&3)}return e}},{id:"healing-bridge",name:"Self-Healing Bridge",blurb:"Bonded mesh stores feed and rebuilds missing cells.",hint:"Use Cut on the bridge and watch it regrow.",build(i){const e=ot(i,{gx:0,gy:1,ambient:.2}),t=Nt.bridgeDeckY;Me(e,1,t,14,e.h-2,p.WALL),Me(e,e.w-15,t,e.w-2,e.h-2,p.WALL),Me(e,15,t-4,e.w-16,t+1,p.MESH);for(let a=20;a<e.w-20;a+=12)Me(e,a,t-14,a+1,t-5,p.MESH);return Me(e,15,t-16,e.w-16,t-15,p.MESH),Ke(e,16,12,e.w-17,t-40,p.FEED,Math.floor(65536*.4)),e}},{id:"fire-lattice",name:"Fire Lattice",blurb:"Heat burns mesh to debris; it rebuilds once it cools.",hint:"Heat the lattice, or erase the heater to let it heal.",build(i){const e=ot(i,{gx:0,gy:1,ambient:.2}),t=Nt.fireLatticeTop,a=Nt.fireLatticeBottom,s=Nt.fireFloorY;for(let o=t;o<=a;o+=10)Me(e,10,o,e.w-11,o+1,p.MESH);for(let o=10;o<=e.w-11;o+=12)Me(e,o,t,o+1,a+1,p.MESH);return Me(e,1,s,e.w-2,e.h-2,p.WALL),Ke(e,2,a+8,e.w-3,s-1,p.FEED,Math.floor(65536*.6)),Ke(e,2,3,e.w-3,t-6,p.FEED,Math.floor(65536*.3)),Me(e,58,s-4,69,s-1,p.HEATER),e}},{id:"replicator-soup",name:"Replicator Soup",blurb:"Replicators copy their genome into feed, with mutation.",hint:"Colours are lineages. Raise mutation in the menu.",build(i){const e=ot(i,{gx:0,gy:0,ambient:.2,mutation:25});Ke(e,1,1,e.w-2,e.h-2,p.FEED,Math.floor(65536*.33));for(let t=0;t<8;t++){const a=8+Re(e.rng,e.w-16),s=8+Re(e.rng,e.h-16);Se(e,s*e.w+a,p.REPLICATOR,t*37&231)}return e}},{id:"avalanche",name:"Avalanche",blurb:"Loose matter under gravity, deflected by shelves.",hint:"Push matter around or change gravity in the menu.",build(i){const e=ot(i,{gx:0,gy:1,ambient:.2});Ke(e,20,3,e.w-21,ht(.3),p.FEED,Math.floor(65536*.7));for(let t=0;t<6;t++){const a=ht(.36)+t*16,s=t%2===0;for(let o=0;o<50;o++){const n=s?8+o:e.w-9-o;Me(e,n,a+(o>>2),n,a+(o>>2),p.WALL)}}return Me(e,40,e.h-12,87,e.h-10,p.MESH),e}},{id:"selection-pressure",name:"Selection Pressure",blurb:"A hot zone lets only heat-tolerant lineages survive.",hint:"Watch new colours take the warm side over time.",build(i){const e=ot(i,{gx:0,gy:0,ambient:.2,mutation:60});Me(e,1,1,2,e.h-2,p.HEATER);for(const t of[18,34,50])for(let a=3;a<e.h-3;a+=5)Se(e,a*e.w+t,p.HEATER);Ke(e,3,1,e.w-2,e.h-2,p.FEED,Math.floor(65536*.35));for(let t=0;t<10;t++){const a=70+Re(e.rng,50),s=10+Re(e.rng,e.h-20);Se(e,s*e.w+a,p.REPLICATOR,2|(t&1)<<6)}for(let t=0;t<e.h;t++)for(let a=0;a<e.w;a++){const s=.2+.75*Math.max(0,1-a/64);e.temp[t*e.w+a]=Math.fround(s)}return e}}];function Ue(i){const e=je.find(t=>t.id===i);if(!e)throw new Error(`Unknown experiment: ${i}`);return e}function Pe(i,e){for(let t=0;t<e.length;t++)i^=e[t],i=Math.imul(i,16777619);return i>>>0}const Be=i=>new Uint8Array(i.buffer,i.byteOffset,i.byteLength);function Lt(i){let e=2166136261;e=Pe(e,Be(i.type)),e=Pe(e,Be(i.energy)),e=Pe(e,Be(i.gene)),e=Pe(e,Be(i.age)),e=Pe(e,Be(i.blue)),e=Pe(e,Be(i.temp)),e=Pe(e,Be(i.fx)),e=Pe(e,Be(i.fy)),e=Pe(e,Be(i.rng));const t=i.params,a=new Float64Array([i.tick,i.w,i.h,t.gx,t.gy,t.mutation,t.ambient]);return e=Pe(e,Be(a)),e.toString(16).padStart(8,"0")}class ft{constructor(e,t){h(this,"world");h(this,"base");h(this,"log",[]);h(this,"experimentId");h(this,"seed");h(this,"pending",[]);this.experimentId=e,this.seed=t,this.world=Ue(e).build(t),this.base=$t(this.world)}static fromWorlds(e,t,a,s,o){const n=Object.create(ft.prototype);return n.experimentId=e,n.seed=t,n.world=a,n.base=s,n.log=o.slice(),n.pending=[],n}reset(e=this.experimentId,t=this.seed){this.experimentId=e,this.seed=t,this.world=Ue(e).build(t),this.base=$t(this.world),this.log=[],this.pending=[]}queue(e){this.pending.push({...e,t:this.world.tick})}flush(){if(this.pending.length!==0){for(const e of this.pending)e.t=this.world.tick,kt(this.world,e),this.log.push(e);this.pending.length=0}}tick(){this.flush(),fs(this.world)}hash(){return Lt(this.world)}replay(e=this.world.tick){return _i(this.base,this.log,e)}}function _i(i,e,t){const a=$t(i);Ei(a,i);let s=0;for(;s<e.length&&e[s].t<a.tick;)s++;for(;a.tick<t;){for(;s<e.length&&e[s].t===a.tick;)kt(a,e[s++]);fs(a)}for(;s<e.length&&e[s].t===a.tick;)kt(a,e[s++]);return a}const wi="morph-save",Zt=1;function Ve(i){const e=new Uint8Array(i.buffer,i.byteOffset,i.byteLength);let t="";const a=32768;for(let s=0;s<e.length;s+=a)t+=String.fromCharCode.apply(null,e.subarray(s,s+a));return btoa(t)}function da(i){const e=atob(i),t=new Uint8Array(e.length);for(let a=0;a<e.length;a++)t[a]=e.charCodeAt(a);return t}function ze(i,e,t){const a=da(e);if(a.byteLength!==i.byteLength)throw new Error(`Save is corrupt: ${t} has wrong size`);new Uint8Array(i.buffer,i.byteOffset,i.byteLength).set(a)}function Ts(i){return{w:i.w,h:i.h,tick:i.tick,params:{...i.params},rng:Ve(i.rng),type:Ve(i.type),energy:Ve(i.energy),gene:Ve(i.gene),age:Ve(i.age),blue:Ve(i.blue),temp:Ve(i.temp),fx:Ve(i.fx),fy:Ve(i.fy)}}function As(i){if(!(i.w>0&&i.h>0&&i.w*i.h<=1<<20))throw new Error("Save is corrupt: bad grid size");const e=yi(0,i.w,i.h,i.params);return e.tick=i.tick,ze(e.rng,i.rng,"rng"),ze(e.type,i.type,"type"),ze(e.energy,i.energy,"energy"),ze(e.gene,i.gene,"gene"),ze(e.age,i.age,"age"),ze(e.blue,i.blue,"blue"),ze(e.temp,i.temp,"temp"),ze(e.fx,i.fx,"fx"),ze(e.fy,i.fy,"fy"),e}function ma(i,e,t,a,s,o){return{format:wi,version:1,name:i,createdAt:new Date().toISOString(),experimentId:e,seed:t,hash:Lt(a),current:Ts(a),base:Ts(s),log:o.slice()}}const Rs={};function pa(i){if(!i||typeof i!="object")throw new Error("Not a MORPH save");let e=i;if(e.format!==wi)throw new Error("Not a MORPH save");for(;typeof e.version=="number"&&e.version<Zt&&Rs[e.version];)e=Rs[e.version](e);if(e.version!==Zt)throw new Error(`Unsupported save version ${String(e.version)} (this build reads version ${Zt})`);const t=e,a=As(t.current),s=As(t.base),o=Lt(a);if(o!==t.hash)throw new Error("Save is corrupt: state hash mismatch");return{name:t.name,createdAt:t.createdAt,experimentId:t.experimentId,seed:t.seed,hash:o,current:a,base:s,log:t.log}}async function Ti(i,e){const t=new Response(new Blob([i]).stream().pipeThrough(e));return new Uint8Array(await t.arrayBuffer())}async function va(i){const e=new TextEncoder().encode(JSON.stringify(i));return Ti(e,new CompressionStream("gzip"))}async function ga(i){let e;try{e=new TextDecoder().decode(await Ti(i,new DecompressionStream("gzip")))}catch{throw new Error("Save is corrupt: cannot decompress")}let t;try{t=JSON.parse(e)}catch{throw new Error("Save is corrupt: bad JSON")}return pa(t)}const Ms=1,ks=8,Pt=(i,e,t)=>i<e?e:i>t?t:i;class ba{constructor(e,t){h(this,"zoom",1);h(this,"cx");h(this,"cy");h(this,"tz",1);h(this,"tcx");h(this,"tcy");this.gw=e,this.gh=t,this.cx=this.tcx=e/2,this.cy=this.tcy=t/2}get isZoomed(){return this.tz>1.001||this.zoom>1.001}clampTarget(){this.tz=Pt(this.tz,Ms,ks);const e=this.gw/(2*this.tz),t=this.gh/(2*this.tz);this.tcx=Pt(this.tcx,e,this.gw-e),this.tcy=Pt(this.tcy,t,this.gh-t)}zoomAt(e,t,a,s=!1){const o=Pt(this.tz*e,Ms,ks),n=o/this.tz;this.tcx=t-(t-this.tcx)/n,this.tcy=a-(a-this.tcy)/n,this.tz=o,this.clampTarget(),s&&this.snap()}pan(e,t,a=!1){this.tcx-=e,this.tcy-=t,this.clampTarget(),a&&this.snap()}reset(e=!1){this.tz=1,this.tcx=this.gw/2,this.tcy=this.gh/2,e&&this.snap()}copyFrom(e){this.tz=e.tz,this.tcx=e.tcx,this.tcy=e.tcy,this.snap()}snap(){this.zoom=this.tz,this.cx=this.tcx,this.cy=this.tcy}update(e){const t=1-Math.exp(-e*.016),a=this.tz-this.zoom,s=this.tcx-this.cx,o=this.tcy-this.cy;return Math.abs(a)<1e-4&&Math.abs(s)<.001&&Math.abs(o)<.001?(this.snap(),!1):(this.zoom+=a*t,this.cx+=s*t,this.cy+=o*t,!0)}view(e){const t=e.scale*this.zoom;return{x:e.x+e.w/2-this.cx*t,y:e.y+e.h/2-this.cy*t,w:this.gw*t,h:this.gh*t,scale:t}}}function xa(i,e,t,a,s=0,o=0,n=0,r=0){const c=Math.max(i/2,t-n-r),l=Math.max(e/2,a-s-o),f=Math.min(c/i,l/e),u=i*f,d=e*f;return{x:r+(c-u)/2,y:s+(l-d)/2,w:u,h:d,scale:f}}function ya(i,e,t,a,s){const o=Math.floor((a-i.x)/i.scale),n=Math.floor((s-i.y)/i.scale);return o<0||n<0||o>=e||n>=t?null:{x:o,y:n}}class Xt{constructor(e,t){h(this,"camera");h(this,"fit",{x:0,y:0,w:1,h:1,scale:1});h(this,"cssW",1);h(this,"cssH",1);h(this,"dpr",1);this.gw=e,this.gh=t,this.camera=new ba(e,t)}layout(e,t,a,s=0,o=0,n=0,r=0){this.cssW=e,this.cssH=t,this.dpr=a,this.fit=xa(this.gw,this.gh,e,t,s,o,n,r)}get rect(){return this.camera.view(this.fit)}toCell(e,t){return ya(this.rect,this.gw,this.gh,e,t)}toGrid(e,t){const a=this.rect;return{x:(e-a.x)/a.scale,y:(t-a.y)/a.scale}}}const we=(i,e,t)=>(255<<24|t<<16|e<<8|i)>>>0,Oe=i=>i<0?0:i>255?255:i|0;function Ea(i,e,t){const a=e*Math.min(t,1-t),s=o=>{const n=(o+i/30)%12;return t-a*Math.max(-1,Math.min(n-3,9-n,1))};return[s(0)*255,s(8)*255,s(4)*255]}const nt=[6,8,15];function Ai(i){const e=Ft(i),t=[190,140,40,0][e]+Mt(i)*6-vt(i)*4;return Ea((t+360)%360,.85,.52+vt(i)*.02)}class Bt{constructor(e,t,a){h(this,"kind","classic");h(this,"canvas");h(this,"view");h(this,"ctx");h(this,"off");h(this,"offCtx");h(this,"img");h(this,"px");h(this,"replPal",new Uint32Array(256));h(this,"crystalPal");h(this,"thermal",new Uint32Array(256));h(this,"heatView",!1);h(this,"dpr",1);this.canvas=e,this.view=new Xt(t,a);const s=e.getContext("2d",{alpha:!1});if(!s)throw new Error("Canvas 2D unavailable");this.ctx=s,this.off=document.createElement("canvas"),this.off.width=t,this.off.height=a;const o=this.off.getContext("2d");if(!o)throw new Error("Canvas 2D unavailable");this.offCtx=o,this.img=o.createImageData(t,a),this.px=new Uint32Array(this.img.data.buffer);for(let n=0;n<256;n++){const[r,c,l]=Ai(n);this.replPal[n]=we(r,c,l)}this.crystalPal=new Uint32Array([we(120,220,255),we(140,255,210),we(190,170,255),we(235,245,255)]);for(let n=0;n<256;n++){const r=n/255,c=r<.35?0:r<.7?(r-.35)/.35*255:255,l=r<.7?0:r<.9?(r-.7)/.2*230:230+(r-.9)/.1*25,f=r<.35?(.35-r)/.35*200:r>.9?(r-.9)/.1*255:0;this.thermal[n]=we(Oe(c),Oe(l),Oe(f))}}resize(e,t,a,s=0,o=0,n=0,r=0){this.dpr=a,this.canvas.width=Math.max(1,Math.round(e*a)),this.canvas.height=Math.max(1,Math.round(t*a)),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.view.layout(e,t,a,s,o,n,r)}get rect(){return this.view.rect}setTouch(){}stats(){return{renderer:"classic"}}dispose(){}draw(e,t=0,a=0){const{px:s,replPal:o,crystalPal:n,thermal:r}=this,{type:c,temp:l,energy:f,gene:u,blue:d}=e,m=e.w,g=this.heatView,b=nt[0],v=nt[1],x=nt[2];for(let A=0;A<e.n;A++){const T=c[A],S=l[A];let R;switch(T){case p.EMPTY:{if(d[A]===p.MESH)R=we(34,24,60);else{let w=b,E=v,L=x;if(S>.3){const N=(S-.3)*1.4;w+=120*N,E+=30*N*N}else S<.12&&(L+=(.12-S)*260);R=we(Oe(w),Oe(E),Oe(L))}break}case p.WALL:{const w=64+(A%m*7+(A/m|0)*13&7)*2;R=we(w,w+6,w+22);break}case p.FEED:{const w=(A*2654435761>>>28)*3;R=we(150+w,118+w,78+(w>>1));break}case p.CRYSTAL:R=n[u[A]&3];break;case p.MESH:{const w=.55+f[A]/255*.45;R=we(Oe(150*w),Oe(96*w),Oe(255*w));break}case p.REPLICATOR:R=o[u[A]];break;case p.HEATER:R=we(255,96+(A*31&31),40);break;default:R=we(255,0,255)}if(g){const w=r[S*255|0],E=(w&255)*.6+(R&255)*.4|0,L=(w>>8&255)*.6+(R>>8&255)*.4|0,N=(w>>16&255)*.6+(R>>16&255)*.4|0;R=we(E,L,N)}s[A]=R}this.offCtx.putImageData(this.img,0,0);const y=this.ctx,M=this.dpr;y.fillStyle=`rgb(${nt[0]},${nt[1]},${nt[2]})`,y.fillRect(0,0,this.canvas.width,this.canvas.height),y.imageSmoothingEnabled=!1;const _=this.rect;y.drawImage(this.off,Math.round(_.x*M),Math.round(_.y*M),Math.round(_.w*M),Math.round(_.h*M))}}const pt=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:150,detail:0},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:350,detail:.6},{name:"High",pixelRatio:2,bloomLevels:2,particles:600,detail:1},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:900,detail:1}],Ut=2,_a=90,wa=1500,Ta=500,Ss=20,Fs=17.6,Jt=2e3,Aa=100,Ls=8e3,Cs=3e4,rt=[1,.9,.8],Ra=4e3,Ma=6e4,ka=12e4,Ds=3e5,Sa=150,Fa=1e3,Ns=[!1,!0,!1,!1];class La{constructor(e=Ut){h(this,"level");h(this,"mode","auto");h(this,"changes",[]);h(this,"fine",!1);h(this,"scaleIdx",0);h(this,"thermal",!1);h(this,"holdUntil",0);h(this,"fails",new Map);h(this,"buf",[]);h(this,"lastChange",0);h(this,"failedAt",new Map);h(this,"bufMs",0);h(this,"settleUntil",0);h(this,"v8",!1);h(this,"changeCount",0);h(this,"held",0);h(this,"forceScale");this.level=e}setMode(e,t=0){this.mode=e,this.buf=[],this.bufMs=0,this.lastChange=t,this.scaleIdx=0,this.thermal=!1,this.holdUntil=0,this.held=0,e!=="auto"?this.level=e:this.level=Math.min(this.level,Ut)}get scale(){return this.fine?this.forceScale??rt[this.scaleIdx]:1}sample(e,t){if(this.mode!=="auto")return!1;if(e>1e3)return this.buf=[],this.bufMs=0,!1;if(t<this.settleUntil)return!1;const a=Math.min(e,250);this.buf.push(a),this.bufMs+=a;const s=this.buf.length>=3&&Math.min(...this.buf.slice(-3))>=Aa;if(this.buf.length<_a&&!(this.bufMs>=wa&&this.buf.length>=10)&&!s)return!1;const o=this.buf.slice().sort((l,f)=>l-f);this.buf=[],this.bufMs=0;const n=o[Math.floor(o.length*.9)],r=t-this.lastChange,c=this.decide(n,t,r);return!c&&r>Jt&&this.held++,c}decide(e,t,a){if(this.fine)return this.fineStep(e,t,a);if(e>Ss&&this.level>0&&a>Jt)return this.failedAt.set(this.level,t),this.change(this.level-1,t,e);if(e<Fs&&this.level<Ut&&a>Ls){const s=this.failedAt.get(this.level+1);if(s===void 0||t-s>Cs)return this.change(this.level+1,t,e)}return!1}fineStep(e,t,a){const s=this.v8&&this.scaleIdx<rt.length-1?Fa:Jt;if(e>Ss&&a>s&&(this.level>0||this.scaleIdx<rt.length-1)){const o=a>Ma,n=this.level*10+this.scaleIdx,r=(this.fails.get(n)??[]).filter(c=>t-c<Ds);return r.push(t),this.fails.set(n,r),this.failedAt.set(n,t),o&&(this.thermal=!0,this.holdUntil=t+ka),this.scaleIdx<rt.length-1?this.change(this.level,t,e,this.scaleIdx+1):this.change(this.level-1,t,e,this.v8&&Ns[this.level-1]?1:0)}if(e<Fs&&a>Ra&&t>=this.holdUntil){this.thermal=!1;let o=this.level,n=this.scaleIdx-1;if(this.v8&&n===0&&Ns[o]&&(n=-1),n<0){if(this.level>=Ut||a<=Ls)return!1;o=this.level+1,n=rt.length-1}const r=o*10+n,c=(this.fails.get(r)??[]).filter(f=>t-f<Ds),l=this.failedAt.get(r);return c.length>=2||l!==void 0&&t-l<Cs?!1:this.change(o,t,e,n)}return!1}change(e,t,a,s=0){const o={at:Math.round(t),from:this.level,to:e,p90:Math.round(a*10)/10};return this.fine&&(o.scale=rt[s],this.thermal&&(o.thermal=!0)),this.changeCount++,this.held=0,this.changes.push(o),this.scaleIdx=this.fine?s:0,this.changes.length>20&&this.changes.shift(),this.level=e,this.lastChange=t,this.settleUntil=t+(this.v8&&e===o.from?Sa:Ta),!0}get current(){return pt[this.level]}}const gt=7;class Ri{constructor(e=1200){h(this,"data");h(this,"vx");h(this,"vy");h(this,"life");h(this,"maxLife");h(this,"drag");h(this,"grav");h(this,"col");h(this,"size");h(this,"x");h(this,"y");h(this,"count",0);h(this,"cap",600);this.max=e,this.data=new Float32Array(e*gt),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.x=new Float32Array(e),this.y=new Float32Array(e)}spawn(e,t,a,s,o,n,r,c,l,f=0,u=1.5){if(this.count>=this.cap||this.count>=this.max)return;const d=this.count++;this.x[d]=e,this.y[d]=t,this.vx[d]=a,this.vy[d]=s,this.life[d]=this.maxLife[d]=o,this.col[d*3]=n,this.col[d*3+1]=r,this.col[d*3+2]=c,this.size[d]=l,this.grav[d]=f,this.drag[d]=u}burst(e,t,a,s,o,n,r,c,l,f=0){for(let u=0;u<a;u++){const d=Math.random()*Math.PI*2,m=s*(.4+Math.random()*.6);this.spawn(e,t,Math.cos(d)*m,Math.sin(d)*m,o*(.6+Math.random()*.4),n,r,c,l,f)}}update(e,t,a){let s=0;const o=this.data;for(let n=0;n<this.count;n++){const r=this.life[n]-e;if(r<=0)continue;const c=Math.exp(-this.drag[n]*e);let l=this.vx[n]*c+t*this.grav[n]*e,f=this.vy[n]*c+a*this.grav[n]*e;const u=this.x[n]+l*e,d=this.y[n]+f*e;this.x[s]=u,this.y[s]=d,this.vx[s]=l,this.vy[s]=f,this.life[s]=r,this.maxLife[s]=this.maxLife[n],this.drag[s]=this.drag[n],this.grav[s]=this.grav[n],this.size[s]=this.size[n],this.col[s*3]=this.col[n*3],this.col[s*3+1]=this.col[n*3+1],this.col[s*3+2]=this.col[n*3+2];const m=s*gt,g=r/this.maxLife[s];o[m]=u,o[m+1]=d,o[m+2]=this.col[s*3],o[m+3]=this.col[s*3+1],o[m+4]=this.col[s*3+2],o[m+5]=g*g*(3-2*g),o[m+6]=this.size[s],s++,l=f=0}this.count=s}clear(){this.count=0}}function Ps(i,e,t,a){const s=i.createShader(e);if(!s)throw new Error("createShader failed");if(i.shaderSource(s,t),i.compileShader(s),!i.getShaderParameter(s,i.COMPILE_STATUS)&&!i.isContextLost()){const o=i.getShaderInfoLog(s);throw i.deleteShader(s),new Error(`${a} shader: ${o}`)}return s}function Z(i,e,t,a,s=[]){const o=i.createProgram();if(!o)throw new Error("createProgram failed");const n=Ps(i,i.VERTEX_SHADER,e,a+".vs"),r=Ps(i,i.FRAGMENT_SHADER,t,a+".fs");if(i.attachShader(o,n),i.attachShader(o,r),s.forEach((f,u)=>i.bindAttribLocation(o,u,f)),i.linkProgram(o),!i.getProgramParameter(o,i.LINK_STATUS)&&!i.isContextLost())throw new Error(`${a} link: ${i.getProgramInfoLog(o)}`);i.deleteShader(n),i.deleteShader(r);const c={},l=i.getProgramParameter(o,i.ACTIVE_UNIFORMS);for(let f=0;f<l;f++){const u=i.getActiveUniform(o,f);u&&(c[u.name.replace(/\[0\]$/,"")]=i.getUniformLocation(o,u.name))}return{prog:o,u:c}}function Je(i,e,t,a,s=null,o=i.RGBA8,n=i.RGBA){const r=i.createTexture();if(!r)throw new Error("createTexture failed");return i.bindTexture(i.TEXTURE_2D,r),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,a?i.LINEAR:i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,a?i.LINEAR:i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texImage2D(i.TEXTURE_2D,0,o,e,t,0,n,i.UNSIGNED_BYTE,s),r}function Ae(i,e,t,a,s=1){const o=i.createFramebuffer();if(!o)throw new Error("createFramebuffer failed");i.bindFramebuffer(i.FRAMEBUFFER,o);const n=[],r=[];for(let l=0;l<s;l++){const f=Je(i,e,t,a);i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+l,i.TEXTURE_2D,f,0),n.push(f),r.push(i.COLOR_ATTACHMENT0+l)}i.drawBuffers(r);const c=i.checkFramebufferStatus(i.FRAMEBUFFER);if(c!==i.FRAMEBUFFER_COMPLETE&&!i.isContextLost())throw new Error("framebuffer incomplete: 0x"+c.toString(16));return i.bindFramebuffer(i.FRAMEBUFFER,null),{fb:o,tex:n,w:e,h:t}}function et(i,e){e&&(i.deleteFramebuffer(e.fb),e.tex.forEach(t=>i.deleteTexture(t)))}const Et=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Mi=`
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
`,Ca=`#version 300 es
precision highp float;
precision highp int;
${Mi}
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
}`,Da=`#version 300 es
precision highp float;
precision highp int;
${Mi}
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
}`,Na=`#version 300 es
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
}`,Pa=`#version 300 es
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
}`,Ba=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel; // 1 / source size
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,Ua=`#version 300 es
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
}`,Ia=`#version 300 es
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
}`,Va=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function za(i,e,t){const a=e*Math.min(t,1-t),s=o=>{const n=(o+i/30)%12;return t-a*Math.max(-1,Math.min(n-3,9-n,1))};return[s(0),s(8),s(4)]}function Oa(i){const e=[190,140,40,0][Ft(i)]+Mt(i)*6-vt(i)*4;return za((e+360)%360,.85,.55)}class qa{constructor(e,t,a,s){h(this,"kind","gl");h(this,"canvas");h(this,"view");h(this,"heatView",!1);h(this,"onLost",null);h(this,"lost",!1);h(this,"gl");h(this,"quad");h(this,"pAnim");h(this,"pScene");h(this,"pPart");h(this,"pDown");h(this,"pBlur");h(this,"pComp");h(this,"stateCur");h(this,"statePrev");h(this,"blueTex");h(this,"black");h(this,"anim");h(this,"animIdx",0);h(this,"scene",null);h(this,"b1",[]);h(this,"b2",[]);h(this,"glow");h(this,"partVao");h(this,"partBuf");h(this,"pack");h(this,"lastType");h(this,"lastWorld",null);h(this,"lastTick",-1);h(this,"needReset",!0);h(this,"particles",new Ri);h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"time",0);h(this,"gw");h(this,"gh");h(this,"fboScale",1);h(this,"levelApplied",-1);h(this,"packMs",0);this.quality=s,this.canvas=e,this.gw=t,this.gh=a,this.view=new Xt(t,a);const o=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!o)throw new Error("WebGL 2 unavailable");this.gl=o,e.addEventListener("webglcontextlost",u=>{u.preventDefault(),this.lost=!0,this.onLost?.()}),this.pAnim=Z(o,Et,Ca,"anim",["aPos"]),this.pScene=Z(o,Et,Da,"scene",["aPos"]),this.pPart=Z(o,Na,Pa,"particles",["aPos","aCol","aSize"]),this.pDown=Z(o,Et,Ba,"down",["aPos"]),this.pBlur=Z(o,Et,Ua,"blur",["aPos"]),this.pComp=Z(o,Et,Ia,"composite",["aPos"]);const n=o.createVertexArray(),r=o.createBuffer();if(!n||!r)throw new Error("buffer alloc failed");this.quad=n,o.bindVertexArray(n),o.bindBuffer(o.ARRAY_BUFFER,r),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);const c=o.createVertexArray(),l=o.createBuffer();if(!c||!l)throw new Error("buffer alloc failed");this.partVao=c,this.partBuf=l,o.bindVertexArray(c),o.bindBuffer(o.ARRAY_BUFFER,l),o.bufferData(o.ARRAY_BUFFER,this.particles.data.byteLength,o.DYNAMIC_DRAW);const f=gt*4;o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,f,0),o.enableVertexAttribArray(1),o.vertexAttribPointer(1,4,o.FLOAT,!1,f,8),o.enableVertexAttribArray(2),o.vertexAttribPointer(2,1,o.FLOAT,!1,f,24),o.bindVertexArray(null),o.pixelStorei(o.UNPACK_ALIGNMENT,1),this.pack=new Uint8Array(t*a*4),this.lastType=new Uint8Array(t*a),this.stateCur=Je(o,t,a,!1,this.pack),this.statePrev=Je(o,t,a,!1,this.pack),this.blueTex=Je(o,t,a,!1,new Uint8Array(t*a),o.R8,o.RED),this.black=Je(o,1,1,!0,new Uint8Array([0,0,0,255])),this.glow=this.black,this.anim=[Ae(o,t,a,!1,2),Ae(o,t,a,!1,2)]}resize(e,t,a,s=0,o=0,n=0,r=0){this.view.layout(e,t,a,s,o,n,r),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.gl,t=this.quality.level;if(t===this.levelApplied)return;this.levelApplied=t;const a=pt[t],s=this.view,o=s.dpr,n=a.pixelRatio===0?o:Math.min(o,a.pixelRatio),r=Math.max(1,Math.round(s.cssW*n)),c=Math.max(1,Math.round(s.cssH*n));(this.canvas.width!==r||this.canvas.height!==c)&&(this.canvas.width=r,this.canvas.height=c),this.fboScale=n,et(e,this.scene),this.b1.forEach(u=>et(e,u)),this.b2.forEach(u=>et(e,u)),this.scene=Ae(e,r,c,!0,2);const l=Math.max(1,Math.round(r/4)),f=Math.max(1,Math.round(c/4));this.b1=[Ae(e,l,f,!0),Ae(e,l,f,!0)],this.b2=a.bloomLevels>1?[Ae(e,Math.max(1,l>>1),Math.max(1,f>>1),!0),Ae(e,Math.max(1,l>>1),Math.max(1,f>>1),!0)]:[],this.glow=this.black,this.particles.cap=a.particles}setTouch(e,t,a){this.touch.x=e,this.touch.y=t,this.touch.on=a}upload(e,t){const a=performance.now(),{type:s,energy:o,gene:n,temp:r,blue:c}=e,l=this.pack,f=this.lastType,u=this.particles,d=e.w,m=!t&&u.count<u.cap;for(let v=0;v<e.n;v++){const x=s[v],y=v<<2;l[y]=x,l[y+1]=o[v],l[y+2]=n[v];const M=r[v];l[y+3]=M<=0?0:M>=1?255:M*255|0;const _=f[v];if(m&&x!==_)this.events(v%d,v/d|0,_,x,n[v],M,c[v]);else if(m&&x===p.HEATER&&Math.random()<.004){const A=v%d,T=v/d|0;u.spawn(A+Math.random(),T+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.6,1,.45,.15,.55,-6,.8)}f[v]=x}const g=this.gl,b=this.statePrev;this.statePrev=this.stateCur,this.stateCur=b,g.bindTexture(g.TEXTURE_2D,this.stateCur),g.texSubImage2D(g.TEXTURE_2D,0,0,0,this.gw,this.gh,g.RGBA,g.UNSIGNED_BYTE,l),t&&(g.bindTexture(g.TEXTURE_2D,this.statePrev),g.texSubImage2D(g.TEXTURE_2D,0,0,0,this.gw,this.gh,g.RGBA,g.UNSIGNED_BYTE,l)),g.bindTexture(g.TEXTURE_2D,this.blueTex),g.texSubImage2D(g.TEXTURE_2D,0,0,0,this.gw,this.gh,g.RED,g.UNSIGNED_BYTE,c),this.packMs=this.packMs*.9+(performance.now()-a)*.1}events(e,t,a,s,o,n,r){const c=this.particles,l=e+.5,f=t+.5,u=Math.random();if(s===p.CRYSTAL&&a===p.FEED){if(u<.3){const d=Va[o&3];c.burst(l,f,1,3,.7,d[0]*1.2,d[1]*1.2,d[2]*1.2,.35)}}else if(s===p.MESH&&r===p.MESH&&a!==p.MESH)u<.6&&c.burst(l,f,2,5,.6,.75,.6,1.4,.4);else if(s===p.REPLICATOR&&a===p.FEED){if(u<.35){const d=Oa(o);c.burst(l,f,1,2.5,.9,d[0]*1.3,d[1]*1.3,d[2]*1.3,.45)}}else a===p.MESH&&s===p.FEED&&n>.7?u<.7&&c.burst(l,f,2,7,1,1.2,.5,.12,.45,-5):a===p.CRYSTAL&&s===p.FEED?u<.3&&c.burst(l,f,1,2,.8,.5,.75,1,.4,-3):s===p.EMPTY&&(a===p.MESH||a===p.CRYSTAL||a===p.WALL)&&u<.25&&c.burst(l,f,1,6,.5,.6,.65,.9,.3,4)}fullscreen(){const e=this.gl;e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,a){const s=this.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,t),a&&s.uniform1i(a,e)}draw(e,t,a){const s=this.gl;if(this.lost||s.isContextLost())return;this.applyQuality();const o=this.scene,n=Math.min(Math.max(a,0),100)/1e3;this.time=(this.time+n)%3600;const r=this.needReset||e!==this.lastWorld||e.tick<this.lastTick||e.tick-this.lastTick>16;this.needReset=!1,r&&this.particles.clear(),this.lastWorld=e,this.lastTick=e.tick,this.upload(e,r);const c=this.anim[this.animIdx],l=this.anim[this.animIdx^1];this.animIdx^=1,s.disable(s.BLEND),s.bindFramebuffer(s.FRAMEBUFFER,l.fb),s.viewport(0,0,this.gw,this.gh);let f=this.pAnim;s.useProgram(f.prog),this.bindTex(0,this.stateCur,f.u.uCur),this.bindTex(1,this.statePrev,f.u.uPrev),this.bindTex(2,this.blueTex,f.u.uBlue),this.bindTex(3,c.tex[0],f.u.uAnimA),this.bindTex(4,c.tex[1],f.u.uAnimB),s.uniform1f(f.u.uDt,n),s.uniform1f(f.u.uReset,r?1:0),s.uniform2i(f.u.uGrid,this.gw,this.gh),this.fullscreen();const u=this.fboScale,d=this.view.rect;s.bindFramebuffer(s.FRAMEBUFFER,o.fb),s.viewport(0,0,o.w,o.h),f=this.pScene,s.useProgram(f.prog),this.bindTex(0,l.tex[0],f.u.uAnimA),this.bindTex(1,l.tex[1],f.u.uAnimB),this.bindTex(2,this.glow,f.u.uGlow),s.uniform2i(f.u.uGrid,this.gw,this.gh),s.uniform2f(f.u.uRes,o.w,o.h),s.uniform3f(f.u.uView,d.x*u,d.y*u,d.scale*u),s.uniform1f(f.u.uTime,this.time);const m=this.touch;m.s+=((m.on?1:0)-m.s)*(1-Math.exp(-n*(m.on?14:4))),s.uniform4f(f.u.uTouch,m.x,m.y,m.s,0),s.uniform1f(f.u.uHeatView,this.heatView?1:0),s.uniform1f(f.u.uDetail,pt[this.quality.level].detail),this.fullscreen();const g=this.particles;g.update(n,e.params.gx*20,e.params.gy*20),g.count>0&&(s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE),f=this.pPart,s.useProgram(f.prog),s.uniform2f(f.u.uRes,o.w,o.h),s.uniform3f(f.u.uView,d.x*u,d.y*u,d.scale*u),s.bindVertexArray(this.partVao),s.bindBuffer(s.ARRAY_BUFFER,this.partBuf),s.bufferSubData(s.ARRAY_BUFFER,0,g.data,0,g.count*gt),s.drawArrays(s.POINTS,0,g.count),s.disable(s.BLEND));const b=(y,M,_,A)=>{s.bindFramebuffer(s.FRAMEBUFFER,A.fb),s.viewport(0,0,A.w,A.h);const T=this.pDown;s.useProgram(T.prog),this.bindTex(0,y,T.u.uSrc),s.uniform2f(T.u.uTexel,1/M,1/_),this.fullscreen()},v=y=>{const M=this.pBlur;s.useProgram(M.prog),s.bindFramebuffer(s.FRAMEBUFFER,y[1].fb),s.viewport(0,0,y[1].w,y[1].h),this.bindTex(0,y[0].tex[0],M.u.uSrc),s.uniform2f(M.u.uDir,1/y[0].w,0),this.fullscreen(),s.bindFramebuffer(s.FRAMEBUFFER,y[0].fb),this.bindTex(0,y[1].tex[0],M.u.uSrc),s.uniform2f(M.u.uDir,0,1/y[0].h),this.fullscreen()};b(o.tex[1],o.w,o.h,this.b1[0]),v(this.b1);const x=this.b2.length===2;x&&(b(this.b1[0].tex[0],this.b1[0].w,this.b1[0].h,this.b2[0]),v(this.b2)),s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,this.canvas.width,this.canvas.height),f=this.pComp,s.useProgram(f.prog),this.bindTex(0,o.tex[0],f.u.uScene),this.bindTex(1,this.b1[0].tex[0],f.u.uBloom1),this.bindTex(2,x?this.b2[0].tex[0]:this.black,f.u.uBloom2),s.uniform1f(f.u.uBloom2On,x?1:0),s.uniform1f(f.u.uBloomGain,1),s.uniform2f(f.u.uRes,this.canvas.width,this.canvas.height),this.fullscreen(),this.glow=x?this.b2[0].tex[0]:this.b1[0].tex[0]}snap(){this.needReset=!0}stats(){return{renderer:"gl",quality:pt[this.quality.level].name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],particles:this.particles.count,packMs:Math.round(this.packMs*1e3)/1e3,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const ki=1,Si=2,ns=5,Bs=6e3,$a=7,Ha=3,Ga=3.2,es=(()=>{const i=[];for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++){if(t===0&&e===0)continue;const a=t*t+e*e;a<=10&&i.push([t,e,a])}return i.sort((e,t)=>e[2]-t[2]||Math.abs(e[0]*e[1])-Math.abs(t[0]*t[1])||e[1]-t[1]||e[0]-t[0]),i.map(([e,t])=>[e,t])})();function Us(i){let e=i+2654435769|0;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)&255}class Ya{constructor(e,t){h(this,"ox");h(this,"oy");h(this,"grow");h(this,"seed");h(this,"prevType");h(this,"events",new Int32Array(Bs*ns));h(this,"eventCount",0);h(this,"moves",0);h(this,"births",0);h(this,"deaths",0);h(this,"pOx");h(this,"pOy");h(this,"pGrow");h(this,"pSeed");h(this,"dep");h(this,"frame",0);h(this,"started",!1);this.w=e,this.h=t;const a=e*t;this.ox=new Float32Array(a),this.oy=new Float32Array(a),this.grow=new Float32Array(a),this.seed=new Uint8Array(a),this.prevType=new Uint8Array(a),this.pOx=new Float32Array(a),this.pOy=new Float32Array(a),this.pGrow=new Float32Array(a),this.pSeed=new Uint8Array(a),this.dep=new Int32Array(a)}reset(e){const t=e.n;this.prevType.set(e.type),this.ox.fill(0),this.oy.fill(0),this.grow.fill(1);for(let a=0;a<t;a++)this.seed[a]=Us(a);this.dep.fill(0),this.eventCount=0,this.started=!0}emit(e,t,a,s){if(this.eventCount>=Bs)return;const o=this.eventCount++*ns,n=this.events;n[o]=e,n[o+1]=t%this.w,n[o+2]=t/this.w|0,n[o+3]=a,n[o+4]=s}update(e,t,a=!1){if(a||!this.started){this.reset(e);return}const s=this.w,o=this.h,n=e.n,r=e.type,c=this.prevType,l=this.dep,f=++this.frame;this.eventCount=0,this.moves=this.births=this.deaths=0,this.pOx.set(this.ox),this.pOy.set(this.oy),this.pGrow.set(this.grow),this.pSeed.set(this.seed);for(let v=0;v<n;v++){const x=c[v];x!==p.EMPTY&&r[v]!==x&&(l[v]=f)}for(let v=0;v<n;v++){const x=r[v],y=c[v];if(x===y||x===p.EMPTY)continue;const M=v%s,_=v/s|0;let A=-1;for(let T=0;T<es.length;T++){const S=M+es[T][0],R=_+es[T][1];if(S<0||R<0||S>=s||R>=o)continue;const w=R*s+S;if(l[w]===f&&c[w]===x){A=w;break}}if(A>=0){l[A]=-f;let T=this.pOx[A]+(A%s-M),S=this.pOy[A]+((A/s|0)-_);Math.hypot(T,S)>Ha&&(T=S=0),this.ox[v]=T,this.oy[v]=S,this.grow[v]=this.pGrow[A],this.seed[v]=this.pSeed[A],this.moves++}else this.ox[v]=0,this.oy[v]=0,this.grow[v]=0,this.seed[v]=Us(v+e.tick*7919),this.births++,this.emit(ki,v,x,y)}for(let v=0;v<n;v++)l[v]===f&&r[v]===p.EMPTY&&(this.deaths++,this.emit(Si,v,c[v],p.EMPTY),this.ox[v]=this.oy[v]=0);const u=Math.exp(-22*Math.max(0,Math.min(t,.1))),d=Ga*Math.max(0,Math.min(t,.1)),m=this.ox,g=this.oy,b=this.grow;for(let v=0;v<n;v++){if(r[v]===p.EMPTY){(m[v]!==0||g[v]!==0)&&(m[v]=g[v]=0);continue}let x=m[v],y=g[v];(x!==0||y!==0)&&(x*=u,y*=u,x*x+y*y<1e-5&&(x=y=0),m[v]=x,g[v]=y),b[v]<1&&(b[v]=Math.min(1,b[v]+d))}c.set(r)}}function Xa(i,e,t){const a=i.w,s=i.h,o=t*a+e,n=i.type[o];let r=0;if(n===p.WALL)for(let c=0;c<8;c++){const l=e+Le[c],f=t+Ce[c];l>=0&&f>=0&&l<a&&f<s&&i.type[f*a+l]===p.WALL&&(r|=1<<c)}else if(n===p.MESH)for(let c=0;c<8;c+=2){const l=e+Le[c],f=t+Ce[c];if(l<0||f<0||l>=a||f>=s)continue;const u=i.type[f*a+l];(u===p.MESH||u===p.WALL)&&(r|=1<<c)}else if(n===p.CRYSTAL){const c=i.gene[o]&3,l=gi[c];for(let f=0;f<l.length;f++){const u=l[f],d=e+Le[u],m=t+Ce[u];if(d<0||m<0||d>=a||m>=s)continue;const g=m*a+d;i.type[g]===p.CRYSTAL&&(i.gene[g]&3)===c&&(r|=1<<u)}}else if(n===p.REPLICATOR||n===p.HEATER){const c=i.gene[o];for(let l=0;l<8;l++){const f=e+Le[l],u=t+Ce[l];if(f<0||u<0||f>=a||u>=s)continue;const d=u*a+f;i.type[d]===n&&(n===p.HEATER||i.gene[d]===c)&&(r|=1<<l)}}else if(n===p.EMPTY&&i.blue[o]===p.MESH)for(let c=0;c<8;c+=2){const l=e+Le[c],f=t+Ce[c];if(l<0||f<0||l>=a||f>=s)continue;const u=f*a+l;(i.blue[u]===p.MESH||i.type[u]===p.MESH)&&(r|=1<<c)}return r}const ds=`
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
`,_t=`#version 300 es
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Wa=`#version 300 es
precision highp float;
${ds}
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
}`,ja=`#version 300 es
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
}`,Ka=`#version 300 es
precision highp float;
${ds}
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
}`,Is=`#version 300 es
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
}`,Qa=`#version 300 es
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
}`,Za=`#version 300 es
precision mediump float;
in vec4 vCol;
out vec4 o;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  o = vec4(vCol.rgb * exp(-r2 * 4.0) * vCol.a * 0.55, 0.0);
}`,Ja=`#version 300 es
precision mediump float;
uniform vec4 uColor;
out vec4 o;
void main() { o = uColor; }`,eo=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel;
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,to=`#version 300 es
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
}`,so=`#version 300 es
precision highp float;
${ds}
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
}`,rs=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:300,detail:0,trails:!1,distort:!1,shadows:!1},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:900,detail:.6,trails:!0,distort:!1,shadows:!0},{name:"High",pixelRatio:2,bloomLevels:2,particles:1800,detail:1,trails:!0,distort:!0,shadows:!0},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:2600,detail:1,trails:!0,distort:!0,shadows:!0}],Qe=20,io=3e3,Vs=260,ao=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function oo(i,e,t){const a=e*Math.min(t,1-t),s=o=>{const n=(o+i/30)%12;return t-a*Math.max(-1,Math.min(n-3,9-n,1))};return[s(0),s(8),s(4)]}function zs(i){const e=[190,140,40,0][Ft(i)]+Mt(i)*6-vt(i)*4;return oo((e+360)%360,.85,.55)}const no=[0,255,170,235,235,210,220,0];class ro{constructor(e,t,a,s){h(this,"kind","living");h(this,"canvas");h(this,"view");h(this,"heatView",!1);h(this,"onLost",null);h(this,"onRestored",null);h(this,"lost",!1);h(this,"restores",0);h(this,"s");h(this,"gw");h(this,"gh");h(this,"tracker");h(this,"inst");h(this,"f32");h(this,"u8");h(this,"i8");h(this,"fieldData");h(this,"count",0);h(this,"particles",new Ri(io));h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"time",0);h(this,"lastWorld",null);h(this,"lastTick",-1);h(this,"needReset",!0);h(this,"levelApplied",-1);h(this,"fboScale",1);h(this,"trailClear",!0);h(this,"ticksPerFrame",1);h(this,"totals",{moves:0,births:0,deaths:0,resets:0,frames:0});h(this,"packMs",0);h(this,"skip",0);h(this,"trackMs",0);this.quality=s,this.canvas=e,this.gw=t,this.gh=a,this.view=new Xt(t,a);const o=t*a;this.tracker=new Ya(t,a),this.inst=new ArrayBuffer(o*Qe),this.f32=new Float32Array(this.inst),this.u8=new Uint8Array(this.inst),this.i8=new Int8Array(this.inst),this.fieldData=new Uint8Array(o*2);const n=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!n)throw new Error("WebGL 2 unavailable");this.initGL(n),e.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(n),this.lost=!1,this.restores++,this.levelApplied=-1,this.needReset=!0,this.onRestored?.()}catch(r){console.warn("v3 renderer could not rebuild after context restore",r)}})}initGL(e){const t=(d,m)=>{if(!d)throw new Error(m+" alloc failed");return d},a=t(e.createVertexArray(),"vao");e.bindVertexArray(a);const s=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const o=t(e.createVertexArray(),"vao");e.bindVertexArray(o);const n=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const r=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,this.inst.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,Qe,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!1,Qe,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!1,Qe,12),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,2,e.BYTE,!0,Qe,16),e.vertexAttribDivisor(4,1);const c=t(e.createVertexArray(),"vao");e.bindVertexArray(c);const l=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,this.particles.data.byteLength,e.DYNAMIC_DRAW);const f=gt*4;e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,f,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,f,8),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,f,24),e.bindVertexArray(null),e.pixelStorei(e.UNPACK_ALIGNMENT,1);const u=Je(e,1,1,!0,new Uint8Array([0,0,0,255]));this.s={gl:e,quad:a,bodyVao:o,bodyBuf:r,partVao:c,partBuf:l,pBg:Z(e,_t,Wa,"v3.background"),pBody:Z(e,ja,Ka,"v3.body"),pPart:Z(e,Is,Qa,"v3.particles"),pTrail:Z(e,Is,Za,"v3.trail"),pSolid:Z(e,_t,Ja,"v3.solid"),pDown:Z(e,_t,eo,"v3.down"),pBlur:Z(e,_t,to,"v3.blur"),pComp:Z(e,_t,so,"v3.composite"),field:Je(e,this.gw,this.gh,!0,this.fieldData,e.RG8,e.RG),black:u,scene:null,b1:[],b2:[],trail:null,glow:u}}get level(){return rs[this.quality.level]}resize(e,t,a,s=0,o=0,n=0,r=0){this.view.layout(e,t,a,s,o,n,r),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.quality.level;if(e===this.levelApplied)return;this.levelApplied=e;const t=this.s,a=t.gl,s=rs[e],o=this.view,n=s.pixelRatio===0?o.dpr:Math.min(o.dpr,s.pixelRatio),r=Math.max(1,Math.round(o.cssW*n)),c=Math.max(1,Math.round(o.cssH*n));(this.canvas.width!==r||this.canvas.height!==c)&&(this.canvas.width=r,this.canvas.height=c),this.fboScale=n,et(a,t.scene),t.b1.forEach(u=>et(a,u)),t.b2.forEach(u=>et(a,u)),et(a,t.trail),t.scene=Ae(a,r,c,!0,2);const l=Math.max(1,Math.round(r/4)),f=Math.max(1,Math.round(c/4));t.b1=[Ae(a,l,f,!0),Ae(a,l,f,!0)],t.b2=s.bloomLevels>1?[Ae(a,Math.max(1,l>>1),Math.max(1,f>>1),!0),Ae(a,Math.max(1,l>>1),Math.max(1,f>>1),!0)]:[],t.trail=s.trails?Ae(a,Math.max(1,r>>1),Math.max(1,c>>1),!0):null,this.trailClear=!0,t.glow=t.black,this.particles.cap=s.particles}setTouch(e,t,a){this.touch.x=e,this.touch.y=t,this.touch.on=a}pack(e){const t=performance.now(),{type:a,energy:s,gene:o,temp:n,blue:r}=e,c=e.w,l=this.tracker,f=this.f32,u=this.u8,d=this.i8,m=this.fieldData,g=this.particles,b=g.count<g.cap;let v=0;for(let x=0;x<e.n;x++){const y=a[x],M=n[x],_=M<=0?0:M>=1?255:M*255|0;m[x*2+1]=_;const A=y===p.EMPTY&&r[x]===p.MESH;if(y===p.EMPTY&&!A){m[x*2]=0;continue}const T=A?$a:y;m[x*2]=no[T];const S=x%c,R=x/c|0,w=l.ox[x],E=l.oy[x],L=v*5;f[L]=S+.5+w,f[L+1]=R+.5+E;const N=v*Qe;u[N+8]=T,u[N+9]=s[x],u[N+10]=o[x],u[N+11]=_,u[N+12]=Xa(e,S,R),u[N+13]=l.seed[x],u[N+14]=A?255:l.grow[x]*255|0,u[N+15]=0;const F=w*42,D=E*42;d[N+16]=F>127?127:F<-127?-127:F|0,d[N+17]=D>127?127:D<-127?-127:D|0,v++,b&&y===p.HEATER&&Math.random()<.006&&g.spawn(S+Math.random(),R+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.7,1.3,.5,.15,.5,-6,.8)}this.count=v,this.packMs=this.packMs*.9+(performance.now()-t)*.1}events(e){const t=this.tracker,a=this.particles,s=t.eventCount;if(s===0||a.count>=a.cap)return;const o=s>Vs?Vs/s:1,n=t.events,r=e.w;for(let c=0;c<s;c++){if(o<1&&Math.random()>o)continue;const l=c*ns,f=n[l],u=n[l+1],d=n[l+2],m=n[l+3],g=n[l+4],b=u+.5,v=d+.5,x=d*r+u;if(f===ki)if(m===p.CRYSTAL&&g===p.FEED){const y=ao[e.gene[x]&3];a.burst(b,v,2,2.6,.55,y[0]*1.5,y[1]*1.5,y[2]*1.5,.32)}else if(m===p.MESH&&e.blue[x]===p.MESH&&g===p.EMPTY)for(let y=0;y<4;y++){const M=Math.random()*Math.PI*2,_=1.3+Math.random()*.6;a.spawn(b+Math.cos(M)*_,v+Math.sin(M)*_,-Math.cos(M)*_*3.2,-Math.sin(M)*_*3.2,.32,.9,.75,1.7,.36,0,.6)}else if(m===p.REPLICATOR&&g===p.FEED){const y=zs(e.gene[x]);a.burst(b,v,2,2.2,.8,y[0]*1.4,y[1]*1.4,y[2]*1.4,.38)}else m===p.FEED&&g===p.MESH?(a.burst(b,v,3,6,1,1.4,.55,.14,.42,-5),a.burst(b,v,1,4,.7,.6,.45,1,.3,6)):m===p.FEED&&g===p.CRYSTAL?a.burst(b,v,2,2.5,.8,.55,.85,1.2,.3,4):g===p.EMPTY&&this.ticksPerFrame<=2&&Math.random()<.35&&a.burst(b,v,1,1.2,.35,.7,.75,.95,.3);else if(f===Si)if(m===p.FEED)for(let y=0;y<8;y+=2){const M=u+(y===0?1:y===4?-1:0),_=d+(y===2?1:y===6?-1:0);if(M<0||_<0||M>=r||_>=e.h)continue;if(e.type[_*r+M]===p.MESH){a.spawn(b,v,(M-u)*5,(_-d)*5,.28,.95,.75,1.3,.32,0,.5);break}}else if(m===p.MESH||m===p.CRYSTAL||m===p.WALL){const y=m===p.MESH?[.6,.48,1.1]:m===p.CRYSTAL?[.5,.9,1.2]:[.45,.5,.62];a.burst(b,v,3,5,.9,y[0],y[1],y[2],.34,7)}else if(m===p.REPLICATOR){const y=zs(e.gene[x]);a.burst(b,v,1,1.5,1.1,y[0]*.6,y[1]*.6,y[2]*.6,.4,-1)}else m===p.HEATER&&a.burst(b,v,3,4,.8,1.4,.5,.15,.4,-4);if(a.count>=a.cap)break}}fullscreen(){const e=this.s.gl;e.bindVertexArray(this.s.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,a){const s=this.s.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,t),a&&s.uniform1i(a,e)}draw(e,t,a){const s=this.s,o=s.gl;if(this.lost||o.isContextLost())return;this.applyQuality();const n=s.scene,r=this.level,c=Math.min(Math.max(a,0),100)/1e3;this.time=(this.time+c)%3600;const l=e.tick-this.lastTick,f=this.needReset||e!==this.lastWorld||l<0||l>48;this.ticksPerFrame=l>0&&!f?l:this.ticksPerFrame,this.needReset=!1,f&&(this.particles.clear(),this.trailClear=!0),this.lastWorld=e,this.lastTick=e.tick;const u=performance.now();this.tracker.update(e,c,f);const d=this.totals;d.frames++,f?d.resets++:(d.moves+=this.tracker.moves,d.births+=this.tracker.births,d.deaths+=this.tracker.deaths),f||this.events(e),this.trackMs=this.trackMs*.9+(performance.now()-u)*.1,this.pack(e),this.particles.update(c,e.params.gx*20,e.params.gy*20),o.bindTexture(o.TEXTURE_2D,s.field),o.texSubImage2D(o.TEXTURE_2D,0,0,0,this.gw,this.gh,o.RG,o.UNSIGNED_BYTE,this.fieldData),o.bindBuffer(o.ARRAY_BUFFER,s.bodyBuf),o.bufferSubData(o.ARRAY_BUFFER,0,this.u8,0,this.count*Qe);const m=this.particles;m.count>0&&(o.bindBuffer(o.ARRAY_BUFFER,s.partBuf),o.bufferSubData(o.ARRAY_BUFFER,0,m.data,0,m.count*gt));const g=this.fboScale,b=this.view.rect,v=b.x*g,x=b.y*g,y=b.scale*g,M=this.touch;M.s+=((M.on?1:0)-M.s)*(1-Math.exp(-c*(M.on?14:4))),o.disable(o.BLEND),o.bindFramebuffer(o.FRAMEBUFFER,n.fb),o.viewport(0,0,n.w,n.h);let _=s.pBg;o.useProgram(_.prog),o.uniform2f(_.u.uRes,n.w,n.h),o.uniform3f(_.u.uView,v,x,y),o.uniform2f(_.u.uGrid,this.gw,this.gh),this.bindTex(0,s.field,_.u.uField),this.bindTex(1,s.glow,_.u.uGlow),o.uniform1f(_.u.uTime,this.time),o.uniform4f(_.u.uTouch,M.x,M.y,M.s,0),o.uniform1f(_.u.uShadows,r.shadows?1:0),o.uniform1f(_.u.uDetail,r.detail),this.fullscreen(),this.count>0&&!(this.skip&1)&&(o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),_=s.pBody,o.useProgram(_.prog),o.uniform2f(_.u.uRes,n.w,n.h),o.uniform3f(_.u.uView,v,x,y),o.uniform1f(_.u.uScale,y),o.uniform1f(_.u.uTime,this.time),this.bindTex(0,s.glow,_.u.uGlow),o.uniform4f(_.u.uTouch,M.x,M.y,M.s,0),o.uniform1f(_.u.uDetail,r.detail),o.uniform1f(_.u.uHeatView,this.heatView?1:0),o.bindVertexArray(s.bodyVao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,this.count)),m.count>0&&!(this.skip&2)&&(o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),_=s.pPart,o.useProgram(_.prog),o.uniform2f(_.u.uRes,n.w,n.h),o.uniform3f(_.u.uView,v,x,y),o.uniform1f(_.u.uSizeK,2.4),o.bindVertexArray(s.partVao),o.drawArrays(o.POINTS,0,m.count));const A=s.trail;if(A){o.bindFramebuffer(o.FRAMEBUFFER,A.fb),o.viewport(0,0,A.w,A.h),this.trailClear&&(o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),this.trailClear=!1),o.enable(o.BLEND),_=s.pSolid,o.useProgram(_.prog);const L=1-Math.pow(1-.16,c*60);if(o.blendFunc(o.ZERO,o.ONE_MINUS_SRC_ALPHA),o.uniform4f(_.u.uColor,0,0,0,Math.min(1,Math.max(.02,L))),this.fullscreen(),o.blendEquation(o.FUNC_REVERSE_SUBTRACT),o.blendFunc(o.ONE,o.ONE),o.uniform4f(_.u.uColor,1.5/255,1.5/255,1.5/255,0),this.fullscreen(),o.blendEquation(o.FUNC_ADD),m.count>0){_=s.pTrail,o.useProgram(_.prog),o.uniform2f(_.u.uRes,A.w,A.h);const N=A.w/n.w;o.uniform3f(_.u.uView,v*N,x*N,y*N),o.uniform1f(_.u.uSizeK,2),o.bindVertexArray(s.partVao),o.drawArrays(o.POINTS,0,m.count)}}o.disable(o.BLEND);const T=(E,L,N,F)=>{o.bindFramebuffer(o.FRAMEBUFFER,F.fb),o.viewport(0,0,F.w,F.h);const D=s.pDown;o.useProgram(D.prog),this.bindTex(0,E,D.u.uSrc),o.uniform2f(D.u.uTexel,1/L,1/N),this.fullscreen()},S=E=>{const L=s.pBlur;o.useProgram(L.prog),o.bindFramebuffer(o.FRAMEBUFFER,E[1].fb),o.viewport(0,0,E[1].w,E[1].h),this.bindTex(0,E[0].tex[0],L.u.uSrc),o.uniform2f(L.u.uDir,1/E[0].w,0),this.fullscreen(),o.bindFramebuffer(o.FRAMEBUFFER,E[0].fb),this.bindTex(0,E[1].tex[0],L.u.uSrc),o.uniform2f(L.u.uDir,0,1/E[0].h),this.fullscreen()};T(n.tex[1],n.w,n.h,s.b1[0]),S(s.b1);const R=s.b2.length===2;R&&(T(s.b1[0].tex[0],s.b1[0].w,s.b1[0].h,s.b2[0]),S(s.b2)),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,this.canvas.width,this.canvas.height),_=s.pComp,o.useProgram(_.prog),this.bindTex(0,n.tex[0],_.u.uScene),this.bindTex(1,s.b1[0].tex[0],_.u.uBloom1),this.bindTex(2,R?s.b2[0].tex[0]:s.black,_.u.uBloom2),this.bindTex(3,A?A.tex[0]:s.black,_.u.uTrail),this.bindTex(4,s.field,_.u.uField),o.uniform1f(_.u.uBloom2On,R?1:0),o.uniform1f(_.u.uTrailOn,A?1:0),o.uniform1f(_.u.uDistort,r.distort?1:0),o.uniform2f(_.u.uRes,this.canvas.width,this.canvas.height);const w=this.canvas.width/n.w;o.uniform3f(_.u.uView,v*w,x*w,y*w),o.uniform2f(_.u.uGrid,this.gw,this.gh),o.uniform1f(_.u.uTime,this.time),this.fullscreen(),s.glow=R?s.b2[0].tex[0]:s.b1[0].tex[0]}snap(){this.needReset=!0}stats(){const e=this.level;return{renderer:"living",engine:"v3",quality:e.name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],bodies:this.count,particles:this.particles.count,moves:this.tracker.moves,births:this.tracker.births,deaths:this.tracker.deaths,ticksPerFrame:this.ticksPerFrame,totals:{...this.totals},packMs:Math.round(this.packMs*1e3)/1e3,trackMs:Math.round(this.trackMs*1e3)/1e3,trails:e.trails,distort:e.distort,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.s.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const It=()=>{const i=new Float32Array(16);return i[0]=i[5]=i[10]=i[15]=1,i};function co(i,e,t){for(let a=0;a<4;a++){const s=t[a*4],o=t[a*4+1],n=t[a*4+2],r=t[a*4+3];i[a*4]=e[0]*s+e[4]*o+e[8]*n+e[12]*r,i[a*4+1]=e[1]*s+e[5]*o+e[9]*n+e[13]*r,i[a*4+2]=e[2]*s+e[6]*o+e[10]*n+e[14]*r,i[a*4+3]=e[3]*s+e[7]*o+e[11]*n+e[15]*r}return i}function lo(i,e,t,a,s,o=0,n=0){const r=1/Math.tan(e/2);return i.fill(0),i[0]=r/t,i[5]=r,i[8]=-o,i[9]=-n,i[10]=(s+a)/(a-s),i[11]=-1,i[14]=2*s*a/(a-s),i}function ho(i,e,t,a,s,o,n,r=0,c=1,l=0){let f=e-s,u=t-o,d=a-n,m=Math.hypot(f,u,d)||1;f/=m,u/=m,d/=m;let g=c*d-l*u,b=l*f-r*d,v=r*u-c*f;m=Math.hypot(g,b,v)||1,g/=m,b/=m,v/=m;const x=u*v-d*b,y=d*g-f*v,M=f*b-u*g;return i[0]=g,i[1]=x,i[2]=f,i[3]=0,i[4]=b,i[5]=y,i[6]=u,i[7]=0,i[8]=v,i[9]=M,i[10]=d,i[11]=0,i[12]=-(g*e+b*t+v*a),i[13]=-(x*e+y*t+M*a),i[14]=-(f*e+u*t+d*a),i[15]=1,i}function fo(i,e){const t=e[0],a=e[1],s=e[2],o=e[3],n=e[4],r=e[5],c=e[6],l=e[7],f=e[8],u=e[9],d=e[10],m=e[11],g=e[12],b=e[13],v=e[14],x=e[15],y=t*r-a*n,M=t*c-s*n,_=t*l-o*n,A=a*c-s*r,T=a*l-o*r,S=s*l-o*c,R=f*b-u*g,w=f*v-d*g,E=f*x-m*g,L=u*v-d*b,N=u*x-m*b,F=d*x-m*v;let D=y*F-M*N+_*L+A*E-T*w+S*R;return D?(D=1/D,i[0]=(r*F-c*N+l*L)*D,i[1]=(s*N-a*F-o*L)*D,i[2]=(b*S-v*T+x*A)*D,i[3]=(d*T-u*S-m*A)*D,i[4]=(c*E-n*F-l*w)*D,i[5]=(t*F-s*E+o*w)*D,i[6]=(v*_-g*S-x*M)*D,i[7]=(f*S-d*_+m*M)*D,i[8]=(n*N-r*E+l*R)*D,i[9]=(a*E-t*N-o*R)*D,i[10]=(g*T-b*_+x*y)*D,i[11]=(u*_-f*T-m*y)*D,i[12]=(r*w-n*L-c*R)*D,i[13]=(t*L-a*w+s*R)*D,i[14]=(b*M-g*A-v*y)*D,i[15]=(f*A-u*M+d*y)*D,i):null}const cs=(i,e,t)=>i<e?e:i>t?t:i,uo=(i,e,t)=>{const a=cs((t-i)/(e-i),0,1);return a*a*(3-2*a)},Os=1.2;class mo extends Xt{constructor(){super(...arguments);h(this,"proj",It());h(this,"viewM",It());h(this,"viewProj",It());h(this,"inv",It());h(this,"eye",[0,0,1]);h(this,"fovy",34*Math.PI/180);h(this,"basePitch",.2);h(this,"macroPitch",.58);h(this,"orbit",{yaw:0,pitch:0});h(this,"near",1);h(this,"far",2e3)}update(){const t=this.fit,a=this.camera,s=t.scale*a.zoom,o=Math.tan(this.fovy/2),n=this.cssH/(s*2*o),r=cs(this.basePitch+this.macroPitch*uo(1,6,a.zoom)+this.orbit.pitch,-.2,1.2),c=cs(this.orbit.yaw,-.9,.9),l=a.cx,f=-a.cy,u=Os,d=l+n*Math.sin(c)*Math.cos(r),m=f+n*Math.sin(r),g=u+n*Math.cos(r)*Math.cos(c);this.eye=[d,m,g];const b=t.x+t.w/2,v=t.y+t.h/2,x=b/this.cssW*2-1,y=1-v/this.cssH*2;this.near=Math.max(.5,n*.05),this.far=n*4+400,lo(this.proj,this.fovy,this.cssW/this.cssH,this.near,this.far,x,y),ho(this.viewM,d,m,g,l,f,u),co(this.viewProj,this.proj,this.viewM),fo(this.inv,this.viewProj)}toGrid(t,a){this.update();const s=t/this.cssW*2-1,o=1-a/this.cssH*2,n=qs(this.inv,s,o,-1),r=qs(this.inv,s,o,1),c=r[2]-n[2],l=Math.abs(c)<1e-9?0:(Os-n[2])/c,f=n[0]+(r[0]-n[0])*l,u=n[1]+(r[1]-n[1])*l;return{x:f,y:-u}}toCell(t,a){const s=this.toGrid(t,a),o=Math.floor(s.x),n=Math.floor(s.y);return o<0||n<0||o>=this.gw||n>=this.gh?null:{x:o,y:n}}project(t,a,s){const o=this.viewProj,n=o[0]*t+o[4]*a+o[8]*s+o[12],r=o[1]*t+o[5]*a+o[9]*s+o[13],c=o[3]*t+o[7]*a+o[11]*s+o[15];return{x:(n/c+1)/2*this.cssW,y:(1-r/c)/2*this.cssH}}}function qs(i,e,t,a){const s=i[0]*e+i[4]*t+i[8]*a+i[12],o=i[1]*e+i[5]*t+i[9]*a+i[13],n=i[2]*e+i[6]*t+i[10]*a+i[14],r=i[3]*e+i[7]*t+i[11]*a+i[15];return[s/r,o/r,n/r]}const Ht=1,ms=2,bt=new Uint8Array(8);bt[p.MESH]=1;bt[p.CRYSTAL]=1;bt[p.REPLICATOR]=1;bt[p.WALL]=1;class po{constructor(e,t,a=600){h(this,"n");h(this,"presence");h(this,"visMat");h(this,"prevType");h(this,"field");h(this,"attr");h(this,"cls");h(this,"dyn");h(this,"wv");h(this,"waveAcc",0);h(this,"waveGain",0);h(this,"touch",{x:0,y:0,on:!1});h(this,"events");h(this,"lastTick",-1);h(this,"frames",0);h(this,"maxDepth",4);h(this,"shapes",[]);this.w=e,this.h=t,this.eventCap=a,this.n=e*t,this.presence=new Float32Array(this.n),this.visMat=new Uint8Array(this.n),this.prevType=new Uint8Array(this.n),this.field=new Uint8Array(this.n*4),this.attr=new Uint8Array(this.n*4),this.cls=new Uint8Array(this.n*4),this.dyn=new Float32Array(this.n*2),this.wv=new Float32Array(this.n),this.events={count:0,x:new Int16Array(a),y:new Int16Array(a),mat:new Uint8Array(a),kind:new Uint8Array(a)}}update(e,t){const a=this.n,s=e.type,o=this.presence,n=this.visMat,r=this.prevType,c=this.events;c.count=0;const l=this.lastTick<0||e.tick<this.lastTick||e.tick-this.lastTick>48,f=l?1:1-Math.exp(-t/65),u=l?1:1-Math.exp(-t/50),d=this.w;if(!l&&e.tick!==this.lastTick)for(let T=0;T<a;T++){const S=r[T],R=s[T];if(S!==R){if(c.count>=this.eventCap)break;if(bt[S]&&S!==p.WALL){const w=c.count++;c.x[w]=T%d,c.y[w]=T/d|0,c.mat[w]=S,c.kind[w]=Ht}else if(bt[R]&&R!==p.WALL){const w=c.count++;c.x[w]=T%d,c.y[w]=T/d|0,c.mat[w]=R,c.kind[w]=ms}}}const m=this.shapes,g=this.maxDepth,b=this.field,v=this.attr,x=this.cls,y=e.temp,M=e.energy,_=e.gene,A=e.params.ambient;for(let T=0;T<a;T++){const S=s[T];let R=o[T];S!==0?(n[T]!==S&&(n[T]===0&&(R=l?1:R),n[T]=S),R+=(1-R)*f):(R-=R*u,R<.004&&(R=0,n[T]=0)),o[T]=R,r[T]=S;const w=n[T],E=m[w],L=T*4;if(w===0||!E)b[L]=0,b[L+1]=0,b[L+3]=0;else{const D=R*E.cover;b[L]=D*255+.5|0,b[L+1]=D*E.depth/g*255+.5|0,b[L+3]=R*E.grain*255+.5|0}let N=(y[T]-Math.max(A,.3))*1.6;S===p.HEATER&&(N=1),b[L+2]=N<=0?0:N>=1?255:N*255|0;const F=R*255+.5|0;x[L]=w===p.REPLICATOR?F:0,x[L+1]=w===p.CRYSTAL?F:0,x[L+2]=w===p.MESH?F:0,x[L+3]=w===p.WALL||w===p.FEED||w===p.HEATER?F:0,v[L]=w,v[L+1]=M[T],v[L+2]=_[T],v[L+3]=Math.min(255,Math.max(0,y[T]*255))|0}return this.closeGaps(),this.deform(l?0:t),this.lastTick=e.tick,this.frames++,l}deform(e){const t=this.n,a=this.w,s=this.h,o=this.dyn,n=this.wv,r=this.events,c=this.presence;if(e<=0){o.fill(0),n.fill(0),this.waveAcc=0;return}const l=Math.exp(-e/280);for(let u=0;u<t;u++)o[u*2+1]*=l;const f=this.waveGain;for(let u=0;u<r.count;u++){const d=r.y[u]*a+r.x[u],m=r.kind[u]===Ht;o[d*2+1]=Math.max(o[d*2+1],m?.8:1),f>0&&(n[d]+=m?-40:30)}if(!(f<=0)){if(this.touch.on){const u=this.touch.x|0,d=this.touch.y|0;for(let m=-2;m<=2;m++)for(let g=-2;g<=2;g++){const b=u+g,v=d+m;b>0&&v>0&&b<a-1&&v<s-1&&(n[v*a+b]-=3*e/16.7)}}for(this.waveAcc=Math.min(this.waveAcc+e,67);this.waveAcc>=16.7;){this.waveAcc-=16.7;for(let u=1;u<s-1;u++){let d=u*a+1;for(let m=1;m<a-1;m++,d++){const g=o[d*2],b=o[(d-1)*2]+o[(d+1)*2]+o[(d-a)*2]+o[(d+a)*2]-4*g,v=c[d]>.3?.9:.55;n[d]=(n[d]+b*.2*60)*v-g*1.5}}for(let u=0;u<t;u++){const d=o[u*2]+n[u]/60;o[u*2]=d>1.5?1.5:d<-1.5?-1.5:d}}}}closeGaps(){const e=this.w,t=this.h,a=this.field,s=this.visMat,o=this.presence,n=this.maxDepth;for(let r=1;r<t-1;r++)for(let c=1;c<e-1;c++){const l=r*e+c,f=s[l];if(f===p.CRYSTAL||f===p.MESH||f===p.WALL)continue;const u=s[l-1],d=s[l+1],m=s[l-e],g=s[l+e],b=u===p.WALL||u===p.MESH||u===p.CRYSTAL?u:d===p.WALL||d===p.MESH||d===p.CRYSTAL?d:0;if(b&&(m===b||g===b?b:0)&&f!==p.FEED){const R=this.shapes[b];if(R&&R.cover>0){const w=.42*R.cover,E=l*4,L=w*255+.5|0;L>a[E]&&(a[E]=L,a[E+1]=Math.max(a[E+1],w*R.depth/n*255+.5|0))}}let x=0,y=0,M=0;for(let R=-1;R<=1;R++)for(let w=-1;w<=1;w++){if(!w&&!R)continue;const E=l+R*e+w,L=s[E];(L===p.CRYSTAL||L===p.MESH)&&(y===0||L===y)&&(y=L,x++,M+=o[E])}if(x<5)continue;const _=this.shapes[y];if(!_)continue;const A=M/x*.9*_.cover,T=l*4,S=A*255+.5|0;S>a[T]&&(a[T]=S,a[T+1]=Math.max(a[T+1],A*_.depth/n*255+.5|0),a[T+3]=0)}}}const $s={metal:0,organic:1,nano:2,materials:3},At={shape:{depth:0,cover:0,grain:0},albedo:[0,0,0],metal:0,rough:1,emit:0,emitColor:[0,0,0],special:0,sss:0},ne=i=>({...At,...i});function Vt(i){const e=Math.hypot(i[0],i[1],i[2]);return[i[0]/e,i[1]/e,i[2]/e]}const Hs={metal:{id:"metal",name:"A · Programmable metal",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:Vt([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const i=[];return i[p.EMPTY]=At,i[p.WALL]=ne({shape:{depth:3.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),i[p.FEED]=ne({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.46,special:3}),i[p.CRYSTAL]=ne({shape:{depth:2.9,cover:1,grain:0},albedo:[.14,.62,.58],metal:.15,rough:.05,special:1,emit:.1,emitColor:[.3,1,.85]}),i[p.MESH]=ne({shape:{depth:2.3,cover:1,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),i[p.REPLICATOR]=ne({shape:{depth:2.1,cover:1,grain:.15},albedo:[.92,.94,.97],metal:1,rough:.16,special:2}),i[p.HEATER]=ne({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:.55,emitColor:[1,.42,.12]}),i})()},organic:{id:"organic",name:"B · Artificial biology",maxDepth:4,iso:[.08,.66,.5,1],plate:[.02,0,.6,1],light:{dir:Vt([-.45,.7,.6]),color:[1,.95,.9]},exposure:1.15,bloom:.7,mats:(()=>{const i=[];return i[p.EMPTY]=At,i[p.WALL]=ne({shape:{depth:3.2,cover:1,grain:0},albedo:[.62,.52,.42],rough:.5,sss:.9}),i[p.FEED]=ne({shape:{depth:1.9,cover:.95,grain:.85},albedo:[.92,.85,.42],rough:.3,special:3,sss:.6}),i[p.CRYSTAL]=ne({shape:{depth:2.8,cover:1,grain:0},albedo:[.5,.95,.95],rough:.15,special:1,sss:.75,emit:.2,emitColor:[.3,1,.9]}),i[p.MESH]=ne({shape:{depth:2.4,cover:1,grain:0},albedo:[.85,.38,.82],rough:.35,special:4,sss:.55}),i[p.REPLICATOR]=ne({shape:{depth:2.5,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.5}),i[p.HEATER]=ne({shape:{depth:2.6,cover:1,grain:0},albedo:[1,.32,.22],rough:.4,special:5,emit:1.4,emitColor:[1,.3,.12],sss:.8}),i})()},nano:{id:"nano",name:"C · Nanostructures",maxDepth:4,iso:[.16,.6,0,.35],plate:[.085,.35,.48,1],light:{dir:Vt([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const i=[];return i[p.EMPTY]=At,i[p.WALL]=ne({shape:{depth:2.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),i[p.FEED]=ne({shape:{depth:0,cover:0,grain:0},albedo:[.95,.72,.38],metal:1,rough:.28,special:3}),i[p.CRYSTAL]=ne({shape:{depth:0,cover:0,grain:0},albedo:[.3,.95,.82],metal:.2,rough:.06,special:1}),i[p.MESH]=ne({shape:{depth:0,cover:0,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),i[p.REPLICATOR]=ne({shape:{depth:0,cover:0,grain:0},albedo:[.92,.94,.97],metal:1,rough:.12,special:2}),i[p.HEATER]=ne({shape:{depth:0,cover:0,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:1.6,emitColor:[1,.42,.12]}),i})()},materials:{id:"materials",name:"v5 · Advanced materials",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:Vt([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.6,wave:.45,shell:3.3,phys:1,mats:(()=>{const i=[];return i[p.EMPTY]=At,i[p.WALL]=ne({shape:{depth:3.4,cover:1,grain:0},albedo:[.46,.48,.52],metal:1,rough:.3}),i[p.FEED]=ne({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.42,special:3}),i[p.CRYSTAL]=ne({shape:{depth:3.2,cover:1,grain:0},albedo:[.14,.62,.58],metal:0,rough:.03,special:1,emit:.12,emitColor:[.3,1,.85]}),i[p.MESH]=ne({shape:{depth:.9,cover:1,grain:0},albedo:[.56,.46,1],metal:.7,rough:.32,special:4}),i[p.REPLICATOR]=ne({shape:{depth:2.6,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.55}),i[p.HEATER]=ne({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.56,.36],metal:1,rough:.36,special:5,emit:.6,emitColor:[1,.42,.12]}),i})()}};function Gs(i){const e=new Float32Array(32),t=new Float32Array(32),a=new Float32Array(24);return i.mats.forEach((s,o)=>{s&&(e.set([...s.albedo,s.metal],o*4),t.set([s.rough,s.emit,s.special,s.sss],o*4),a.set(s.emitColor,o*3))}),{A:e,B:t,E:a}}function vo(i,e,t,a,s){const o=Math.round((t-i)*s)+1,n=Math.round((a-e)*s)+1,r=new Float32Array(o*n*2);for(let f=0;f<n;f++)for(let u=0;u<o;u++){const d=(f*o+u)*2;r[d]=i+u/(o-1)*(t-i),r[d+1]=e+f/(n-1)*(a-e)}const c=new Uint32Array((o-1)*(n-1)*6);let l=0;for(let f=0;f<n-1;f++)for(let u=0;u<o-1;u++){const d=f*o+u,m=d+1,g=d+o,b=g+1;u+f&1?(c[l++]=d,c[l++]=g,c[l++]=m,c[l++]=m,c[l++]=g,c[l++]=b):(c[l++]=d,c[l++]=g,c[l++]=b,c[l++]=d,c[l++]=b,c[l++]=m)}return{pos:r,idx:c}}class Ye{constructor(){h(this,"p",[]);h(this,"n",[]);h(this,"i",[])}tri(e,t,a,s=!1,o){const n=this.p.length/3;let r,c,l;const f=t[0]-e[0],u=t[1]-e[1],d=t[2]-e[2],m=a[0]-e[0],g=a[1]-e[1],b=a[2]-e[2];r=u*b-d*g,c=d*m-f*b,l=f*g-u*m;const v=Math.hypot(r,c,l)||1;r/=v,c/=v,l/=v;for(const x of[e,t,a])if(this.p.push(x[0],x[1],x[2]),s&&o){const y=x[0]-o[0],M=x[1]-o[1],_=x[2]-o[2],A=Math.hypot(y,M,_)||1;this.n.push(y/A,M/A,_/A)}else this.n.push(r,c,l);this.i.push(n,n+1,n+2)}build(){return{pos:new Float32Array(this.p),nrm:new Float32Array(this.n),idx:new Uint16Array(this.i)}}}function go(i){const e=(1+Math.sqrt(5))/2;let t=[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]].map(s=>{const o=Math.hypot(s[0],s[1],s[2]);return[s[0]/o,s[1]/o,s[2]/o]}),a=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let s=0;s<i;s++){const o=new Map,n=(c,l)=>{const f=c<l?`${c}_${l}`:`${l}_${c}`,u=o.get(f);if(u!==void 0)return u;const d=[(t[c][0]+t[l][0])/2,(t[c][1]+t[l][1])/2,(t[c][2]+t[l][2])/2],m=Math.hypot(d[0],d[1],d[2]);return t.push([d[0]/m,d[1]/m,d[2]/m]),o.set(f,t.length-1),t.length-1},r=[];for(const[c,l,f]of a){const u=n(c,l),d=n(l,f),m=n(f,c);r.push([c,u,m],[l,d,u],[f,m,d],[u,d,m])}a=r,t=t.slice()}return{v:t,f:a}}function ts(i,e,t,a){const{v:s,f:o}=go(a);for(const[n,r,c]of o){const l=[n,r,c].map(u=>[e[0]+s[u][0]*t[0],e[1]+s[u][1]*t[1],e[2]+s[u][2]*t[2]]),f=i.p.length/3;for(let u=0;u<3;u++){const d=[n,r,c][u];i.p.push(l[u][0],l[u][1],l[u][2]);const m=s[d][0]/t[0],g=s[d][1]/t[1],b=s[d][2]/t[2],v=Math.hypot(m,g,b);i.n.push(m/v,g/v,b/v)}i.i.push(f,f+1,f+2)}}function ss(i,e,t,a,s,o,n,r){const c=s/2,l=o/2,f=[];for(const u of[-1,1])for(const d of[-1,1])for(const m of[0,1]){const g=e+u*c,b=t+d*l,v=a+m*n;f.push([g-u*r,b,v],[g,b-d*r,v],[g,b,v-(m?1:-1)*r])}qt(i,f)}function Ys(i,e,t,a,s,o){const n=[];for(const r of[-1,1])for(const c of[-1,1])for(const l of[0,1])n.push([i+r*a/2,e+c*s/2,t+l*o]);return n}let Rt=!1;function qt(i,e){const t=e.length,a=[0,0,0];for(const r of e)a[0]+=r[0]/t,a[1]+=r[1]/t,a[2]+=r[2]/t;const s=[];for(let r=0;r<t;r++)for(let c=r+1;c<t;c++)for(let l=c+1;l<t;l++){const f=e[r],u=e[c],d=e[l],m=u[0]-f[0],g=u[1]-f[1],b=u[2]-f[2],v=d[0]-f[0],x=d[1]-f[1],y=d[2]-f[2];let M=g*y-b*x,_=b*v-m*y,A=m*x-g*v;const T=Math.hypot(M,_,A);if(T<1e-9)continue;M/=T,_/=T,A/=T;let S=0,R=0;for(let N=0;N<t;N++){const F=(e[N][0]-f[0])*M+(e[N][1]-f[1])*_+(e[N][2]-f[2])*A;if(F>1e-6?S++:F<-1e-6&&R++,S&&R)break}if(S&&R)continue;const w=(a[0]-f[0])*M+(a[1]-f[1])*_+(a[2]-f[2])*A,E=Rt&&w>0?-1:1,L=`${Math.round(M*E*1e4)},${Math.round(_*E*1e4)},${Math.round(A*E*1e4)}`;s.push([r,c,l,Rt?0:w>0?1:0,0]),s[s.length-1].key=L}const o=new Map,n=new Map;for(const r of s){const c=r.key,l=o.get(c)??new Set;l.add(r[0]),l.add(r[1]),l.add(r[2]),o.set(c,l),n.set(c,r[3])}for(const[r,c]of o){const[l,f,u]=r.split(",").map(S=>Number(S)/1e4);let d=[l,f,u];n.get(r)&&(d=[-l,-f,-u]);const m=[...c],g=[0,0,0];for(const S of m)g[0]+=e[S][0]/m.length,g[1]+=e[S][1]/m.length,g[2]+=e[S][2]/m.length;const b=Math.abs(d[0])<.9?[1,0,0]:[0,1,0];let v=d[1]*b[2]-d[2]*b[1],x=d[2]*b[0]-d[0]*b[2],y=d[0]*b[1]-d[1]*b[0];const M=Math.hypot(v,x,y);v/=M,x/=M,y/=M;const _=d[1]*y-d[2]*x,A=d[2]*v-d[0]*y,T=d[0]*x-d[1]*v;m.sort((S,R)=>{const w=e[S],E=e[R],L=Math.atan2((w[0]-g[0])*_+(w[1]-g[1])*A+(w[2]-g[2])*T,(w[0]-g[0])*v+(w[1]-g[1])*x+(w[2]-g[2])*y),N=Math.atan2((E[0]-g[0])*_+(E[1]-g[1])*A+(E[2]-g[2])*T,(E[0]-g[0])*v+(E[1]-g[1])*x+(E[2]-g[2])*y);return L-N});for(let S=1;S+1<m.length;S++){const R=e[m[0]],w=e[m[S]],E=e[m[S+1]],L=i.p.length/3;i.p.push(...R,...w,...E),i.n.push(...d,...d,...d);const N=(w[1]-R[1])*(E[2]-R[2])-(w[2]-R[2])*(E[1]-R[1]),F=(w[2]-R[2])*(E[0]-R[0])-(w[0]-R[0])*(E[2]-R[2]),D=(w[0]-R[0])*(E[1]-R[1])-(w[1]-R[1])*(E[0]-R[0]);N*d[0]+F*d[1]+D*d[2]>=0?i.i.push(L,L+1,L+2):i.i.push(L,L+2,L+1)}}}function bo(i){const e=Array.from(i.pos),t=Array.from(i.nrm),a=Array.from(i.idx),s=i.pos.length/3;let o=0,n=0,r=0;for(let c=0;c<s;c++)o+=i.pos[c*3]/s,n+=i.pos[c*3+1]/s,r+=i.pos[c*3+2]/s;for(let c=0;c<a.length;c+=3){const l=a[c],f=a[c+1],u=a[c+2],d=l*3,m=f*3,g=u*3,b=i.pos,v=b[m]-b[d],x=b[m+1]-b[d+1],y=b[m+2]-b[d+2],M=b[g]-b[d],_=b[g+1]-b[d+1],A=b[g+2]-b[d+2],T=x*A-y*_,S=y*M-v*A,R=v*_-x*M,w=(b[d]+b[m]+b[g])/3-o,E=(b[d+1]+b[m+1]+b[g+1])/3-n,L=(b[d+2]+b[m+2]+b[g+2])/3-r;if(T*w+S*E+R*L>=0)continue;const N=[l,u,f];for(let F=0;F<3;F++){const D=N[F]*3;a[c+F]=e.length/3,e.push(i.pos[D],i.pos[D+1],i.pos[D+2]),t.push(-i.nrm[D],-i.nrm[D+1],-i.nrm[D+2])}}if(e.length/3>65535)throw new Error("orientOutward: too many vertices");return{pos:new Float32Array(e),nrm:new Float32Array(t),idx:new Uint16Array(a)}}const Xs=[!0,!0,!1,!1,!1,!1,!1,!1],xo=[!0,!0,!0,!1,!0,!0,!0,!0];function Ws(i=!1){const e=Rt;Rt=i;try{return yo()}finally{Rt=e}}function yo(){const i=[];{const e=new Ye;ts(e,[0,0,.4],[.42,.42,.36],1),i.push(e.build())}{const e=new Ye,t=[];for(let a=0;a<6;a++){const s=a/6*Math.PI*2;t.push([Math.cos(s)*.48,Math.sin(s)*.48,.62])}qt(e,[...t,[0,0,1.55],[0,0,.05]]),i.push(e.build())}{const e=new Ye;ss(e,0,0,.35,.5,.5,.5,.1),i.push(e.build())}{const e=new Ye;ts(e,[0,0,.42],[.46,.34,.32],1),ts(e,[.22,0,.62],[.15,.15,.12],1),i.push(e.build())}{const e=new Ye;ss(e,0,0,0,.94,.94,.9,.16),i.push(e.build())}{const e=new Ye;ss(e,.5,0,.5,1,.16,.16,.04),i.push(e.build())}{const e=new Ye;qt(e,Ys(0,0,.35,.5,.5,.5)),i.push(e.build())}{const e=new Ye;qt(e,Ys(.5,0,.5,1,.16,.16)),i.push(e.build())}return i}const ut=8;class js{constructor(e){h(this,"x");h(this,"y");h(this,"z");h(this,"vx");h(this,"vy");h(this,"vz");h(this,"life");h(this,"max");h(this,"size");h(this,"r");h(this,"g");h(this,"b");h(this,"tx");h(this,"ty");h(this,"kind");h(this,"gs");h(this,"out");h(this,"count",0);h(this,"cap");this.capacity=e;const t=()=>new Float32Array(e);this.x=t(),this.y=t(),this.z=t(),this.vx=t(),this.vy=t(),this.vz=t(),this.life=t(),this.max=t(),this.size=t(),this.r=t(),this.g=t(),this.b=t(),this.tx=t(),this.ty=t(),this.kind=new Uint8Array(e),this.gs=t(),this.out=new Float32Array(e*ut),this.cap=e}spawn(e,t,a,s,o,n,r,c,l,f,u,d=NaN,m=NaN,g=0,b=1){if(this.count>=this.cap)return;const v=this.count++;this.kind[v]=g,this.gs[v]=b,this.x[v]=e,this.y[v]=t,this.z[v]=a,this.vx[v]=s,this.vy[v]=o,this.vz[v]=n,this.life[v]=this.max[v]=r,this.size[v]=c,this.r[v]=l,this.g[v]=f,this.b[v]=u,this.tx[v]=d,this.ty[v]=m}step(e,t,a,s,o){let n=0;const r=Math.exp(-o*e);for(;n<this.count;){if(this.life[n]-=e,this.life[n]<=0){this.kill(n);continue}if(this.tx[n]===this.tx[n]){const c=1-Math.exp(-e*9);this.x[n]+=(this.tx[n]-this.x[n])*c,this.y[n]+=(this.ty[n]-this.y[n])*c,this.z[n]+=(.9-this.z[n])*c}else{const c=s*this.gs[n];this.vx[n]=this.vx[n]*r+t*c*e,this.vy[n]=this.vy[n]*r+a*c*e,this.vz[n]=this.vz[n]*r-c*.6*e,this.x[n]+=this.vx[n]*e,this.y[n]+=this.vy[n]*e,this.z[n]+=this.vz[n]*e,this.z[n]<.15&&(this.z[n]=.15,this.vz[n]=Math.abs(this.vz[n])*.35,this.vx[n]*=.6,this.vy[n]*=.6)}n++}return this.count}kill(e){const t=--this.count;e!==t&&(this.x[e]=this.x[t],this.y[e]=this.y[t],this.z[e]=this.z[t],this.vx[e]=this.vx[t],this.vy[e]=this.vy[t],this.vz[e]=this.vz[t],this.life[e]=this.life[t],this.max[e]=this.max[t],this.size[e]=this.size[t],this.r[e]=this.r[t],this.g[e]=this.g[t],this.b[e]=this.b[t],this.tx[e]=this.tx[t],this.ty[e]=this.ty[t],this.kind[e]=this.kind[t],this.gs[e]=this.gs[t])}pack(e){const t=this.out;for(let a=0;a<this.count;a++){const s=this.life[a]/this.max[a],o=a*ut;t[o]=this.x[a],t[o+1]=this.y[a],t[o+2]=this.z[a],t[o+3]=this.size[a]*(e?.4+.6*s:1),t[o+4]=this.r[a],t[o+5]=this.g[a],t[o+6]=this.b[a],t[o+7]=this.kind[a]+Math.min(.999,s*2.5)}return this.count}clear(){this.count=0}}const ps={k:0,c:0,damp:.5,sag:0,burst:0,pull:0,crack:0},Ie=[];Ie[p.EMPTY]=ps;Ie[p.WALL]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};Ie[p.HEATER]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};Ie[p.FEED]={k:70,c:50,damp:.86,sag:2,burst:10,pull:4,crack:0};Ie[p.CRYSTAL]={k:420,c:260,damp:.9,sag:0,burst:16,pull:8,crack:18};Ie[p.MESH]={k:170,c:190,damp:.93,sag:1,burst:12,pull:10,crack:7};Ie[p.REPLICATOR]={k:42,c:120,damp:.965,sag:7,burst:9,pull:7,crack:0};const Fi=new Float32Array(8),Li=new Float32Array(8),Ci=new Float32Array(8),Di=new Float32Array(8),Ni=new Float32Array(8);for(let i=0;i<8;i++){const e=Ie[i]??ps;Fi[i]=e.k,Li[i]=e.c,Ci[i]=e.damp,Di[i]=e.sag,Ni[i]=i===p.CRYSTAL?1.6:i===p.MESH?1.2:i===p.REPLICATOR?.7:1}const Ks=32896,Xe=1.3,We=1/60,is=160,zt=64;class Eo{constructor(e,t){h(this,"n");h(this,"phys");h(this,"phys32");h(this,"flow");h(this,"ux");h(this,"uy");h(this,"vx");h(this,"vy");h(this,"dmg");h(this,"energy");h(this,"tFast");h(this,"tSlow");h(this,"front");h(this,"heal");h(this,"melt");h(this,"scratch");h(this,"walkers",[]);h(this,"acc",0);h(this,"lastTouch",{x:0,y:0,on:!1});h(this,"settled",!1);h(this,"parity",0);h(this,"debris",{count:0,x:new Float32Array(zt),y:new Float32Array(zt),mat:new Uint8Array(zt)});h(this,"gain",1);h(this,"idle",!1);h(this,"rnd",2654435769);this.w=e,this.h=t;const a=this.n=e*t;this.phys=new Uint8Array(a*4),this.phys32=new Uint32Array(this.phys.buffer);for(let s=0;s<a;s++)this.phys32[s]=Ks;this.flow=new Uint8Array(a*4),this.ux=new Float32Array(a),this.uy=new Float32Array(a),this.vx=new Float32Array(a),this.vy=new Float32Array(a),this.dmg=new Float32Array(a),this.energy=new Float32Array(a),this.tFast=new Float32Array(a),this.tSlow=new Float32Array(a),this.front=new Float32Array(a),this.heal=new Float32Array(a),this.melt=new Float32Array(a),this.scratch=new Float32Array(a)}rand(){let e=this.rnd;return e^=e<<13,e^=e>>>17,e^=e<<5,this.rnd=e>>>0,this.rnd/4294967296}reset(e){this.ux.fill(0),this.uy.fill(0),this.vx.fill(0),this.vy.fill(0),this.dmg.fill(0),this.front.fill(0),this.heal.fill(0),this.melt.fill(0),this.walkers.length=0,this.acc=0;const t=e.temp,a=e.energy,s=e.type;for(let o=0;o<this.n;o++)this.tFast[o]=this.tSlow[o]=t[o],this.energy[o]=s[o]===p.MESH||s[o]===p.REPLICATOR?a[o]/255:0;this.settled=!1}update(e,t,a,s,o){s&&this.reset(e);const n=this.n,r=this.w,c=this.h,l=t.presence,f=t.visMat,u=this.ux,d=this.uy,m=this.vx,g=this.vy,b=Math.min(Math.max(a,0),100)/1e3,v=this.gain;this.debris.count=0;const x=t.events;if(!s){const te=Math.min(x.count,220);for(let ee=0;ee<te;ee++){const O=x.count<=te?ee:Math.floor(ee*x.count/te),q=x.x[O],Q=x.y[O],U=x.mat[O],X=Ie[U]??ps,ce=x.kind[O]===Ht,se=(ce?X.burst:-X.pull)*v;if(se!==0)for(let be=-2;be<=2;be++)for(let ue=-2;ue<=2;ue++){if(!ue&&!be)continue;const me=q+ue,ve=Q+be;if(me<1||ve<1||me>=r-1||ve>=c-1)continue;const oe=Math.hypot(ue,be);if(oe>2.3)continue;const xe=ve*r+me,Ee=se/oe*(1-oe/3);m[xe]+=ue/oe*Ee,g[xe]+=be/oe*Ee}const de=Q*r+q;ce?(X.crack>0&&this.walkers.length<is&&this.rand()<(U===p.CRYSTAL?.35:.2)&&this.startCrack(q,Q,U),this.dmg[de]=Math.max(this.dmg[de],.8)):x.kind[O]===ms&&(this.heal[de]=1)}}this.stepCracks(t);const y=e.temp,M=e.energy,_=e.type,A=b*2,T=1-Math.exp(-A/.12),S=1-Math.exp(-A/.9),R=1-Math.exp(-A/.25),w=1-Math.exp(-A/.35),E=Math.exp(-A/2.4),L=Math.exp(-A/1.6),N=Math.exp(-A/.8),F=Math.exp(-A/.7),D=A*1.6,B=this.energy,le=this.scratch,C=this.tFast,j=this.tSlow,I=this.front,J=this.melt,ye=this.dmg,ie=this.heal;let De=0;this.parity^=1;for(let te=this.parity;te<c;te+=2){const ee=(te+1)*r;for(let O=te*r;O<ee;O++){const q=y[O],Q=C[O]+=(q-C[O])*T,U=j[O]+=(q-j[O])*S,X=(Q-U)*6;I[O]=X>0?X>1?1:X:0;const ce=_[O],se=ce===p.MESH||ce===p.REPLICATOR?M[O]*(1/255):0;B[O]+=(se-B[O])*R;const de=f[O];let be=0;if(q>.5&&(de===p.CRYSTAL||de===p.MESH||de===p.REPLICATOR||de===p.FEED)){const oe=q>=.8?1:(q-.5)*3.3333333333333335;be=oe*oe*(3-2*oe)*l[O]}const ue=J[O];if(be!==0||ue!==0){const oe=ue+(be-ue)*w;J[O]=oe<.004?0:oe}let me=ye[O];me>0&&(me*=de===p.CRYSTAL?E:de===p.MESH?L:N,me-=ie[O]*D,ye[O]=me<.01?0:me,De++);const ve=ie[O];ve!==0&&(ie[O]=ve<.01?0:ve*F)}}for(let te=1;te<c-1;te++){let ee=te*r+1;for(let O=1;O<r-1;O++,ee++){if(l[ee]<.3){le[ee]=B[ee]*.9;continue}const q=B[ee-1]+B[ee+1]+B[ee-r]+B[ee+r]-4*B[ee];le[ee]=B[ee]+q*.12}}for(let te=1;te<c-1;te++)for(let ee=1,O=te*r+1;ee<r-1;ee++,O++)B[O]=le[O];const Ne=e.params.gx,V=e.params.gy;this.acc=Math.min(this.acc+b,We*2);let P=0,Y=0;o.on&&this.lastTouch.on&&(P=o.x-this.lastTouch.x,Y=o.y-this.lastTouch.y),this.lastTouch.on=o.on,this.lastTouch.x=o.x,this.lastTouch.y=o.y;let $=0;for(;this.acc>=We;){if(this.acc-=We,o.on){const Q=o.x,U=o.y,X=4.5,ce=Math.max(1,Math.floor(Q-X)),se=Math.min(r-2,Math.ceil(Q+X)),de=Math.max(1,Math.floor(U-X)),be=Math.min(c-2,Math.ceil(U+X));for(let ue=de;ue<=be;ue++)for(let me=ce;me<=se;me++){const ve=me+.5-Q,oe=ue+.5-U,xe=Math.hypot(ve,oe);if(xe>X)continue;const Ee=ue*r+me;if(l[Ee]<.1)continue;const _e=1-xe/X,Ge=150*_e*v*We;xe>.3&&(m[Ee]+=ve/xe*Ge,g[Ee]+=oe/xe*Ge),m[Ee]+=P*7*_e*v,g[Ee]+=Y*7*_e*v}P=Y=0}const te=30*v,ee=this.melt,O=this.dmg,q=V*r+Ne;for(let Q=1;Q<c-1;Q++){let U=Q*r+1;for(let X=1;X<r-1;X++,U++){const ce=l[U],se=f[U];if(ce<.05||se===0){if(u[U]!==0||d[U]!==0){const at=u[U]*.7,Qt=d[U]*.7;u[U]=at<.002&&at>-.002?0:at,d[U]=Qt<.002&&Qt>-.002?0:Qt,m[U]=0,g[U]=0}continue}const de=ee[U],be=Fi[se]*(1-.8*de),ue=u[U],me=d[U];let ve=0,oe=0,xe=0;l[U-1]>.05&&(ve+=u[U-1],oe+=d[U-1],xe++),l[U+1]>.05&&(ve+=u[U+1],oe+=d[U+1],xe++),l[U-r]>.05&&(ve+=u[U-r],oe+=d[U-r],xe++),l[U+r]>.05&&(ve+=u[U+r],oe+=d[U+r],xe++);const Ee=Li[se]*(1-.5*de)*(1-.7*O[U]);let _e=-be*ue+Ee*(ve-xe*ue)-(y[U+1]-y[U-1])*te,Ge=-be*me+Ee*(oe-xe*me)-(y[U+r]-y[U-r])*te;const it=(Di[se]+40*de)*ce*v;if(it>0){const at=l[U+q]>.3?it*.35:it;_e+=Ne*at,Ge+=V*at}const yt=Ci[se],Oi=(m[U]+_e*We)*yt,qi=(g[U]+Ge*We)*yt;m[U]=Oi,g[U]=qi}}for(let Q=0;Q<n;Q++){const U=m[Q],X=g[Q];if(U===0&&X===0){(u[Q]!==0||d[Q]!==0)&&$++;continue}let ce=u[Q]+U*We,se=d[Q]+X*We;ce=ce>Xe?Xe:ce<-Xe?-Xe:ce,se=se>Xe?Xe:se<-Xe?-Xe:se,ce<.002&&ce>-.002&&U<.05&&U>-.05&&(ce=0,m[Q]=0),se<.002&&se>-.002&&X<.05&&X>-.05&&(se=0,g[Q]=0),u[Q]=ce,d[Q]=se,(ce!==0||se!==0)&&$++}}const H=this.phys32,z=this.flow,K=this.dmg,ae=this.front,G=this.heal,ge=this.melt,fe=De>0||this.walkers.length>0;let Fe=De+this.walkers.length+$;for(let te=0;te<c;te++){const ee=te===0||te===c-1;for(let O=0,q=te*r;O<r;O++,q++){const Q=u[q],U=d[q];let X=0;if(!ee&&O>0&&O<r-1&&l[q]>.05){const ve=(u[q+1]-u[q-1])*.5,oe=(d[q+r]-d[q-r])*.5,xe=(u[q+r]-u[q-r]+d[q+1]-d[q-1])*.25,Ee=ve*ve+oe*oe+2*xe*xe;if(Ee>1e-6&&(X=Math.sqrt(Ee)*4*Ni[f[q]]),fe){let _e=K[q-1];const Ge=K[q+1],it=K[q-r],yt=K[q+r];Ge>_e&&(_e=Ge),it>_e&&(_e=it),yt>_e&&(_e=yt),X+=_e*.45}X>1&&(X=1)}const ce=K[q];Q===0&&U===0&&X===0&&ce===0?H[q]=Ks:H[q]=128.5+Q*98&255|(128.5+U*98&255)<<8|(X*255+.5&255)<<16|(ce*255+.5&255)<<24;const se=q*4,de=B[q];z[se]=de<=0?0:de>=1?255:de*255|0;const be=ae[q],ue=G[q],me=ge[q];z[se+1]=be*255|0,z[se+2]=ue*255|0,z[se+3]=me*255|0,(be>.02||ue>0||me>.02)&&Fe++}}this.idle=this.settled&&Fe===0,this.settled=Fe===0}startCrack(e,t,a){const s=Ie[a];let o;a===p.CRYSTAL?o=Math.floor(this.rand()*6)*(Math.PI/3)+(this.rand()-.5)*.25:o=Math.floor(this.rand()*4)*(Math.PI/2);const n=s.crack*(.5+this.rand());this.walkers.push({x:e+.5,y:t+.5,dx:Math.cos(o),dy:Math.sin(o),mat:a,life:n,branch:a===p.CRYSTAL?2:0,grace:4}),this.walkers.length<is&&this.walkers.push({x:e+.5,y:t+.5,dx:-Math.cos(o),dy:-Math.sin(o),mat:a,life:n*.7,branch:0,grace:4})}stepCracks(e){const t=this.w,a=this.h,s=e.presence,o=e.visMat,n=this.walkers,r=2;for(let c=n.length-1;c>=0;c--){const l=n[c];let f=!0;for(let u=0;u<r&&f;u++){l.x+=l.dx,l.y+=l.dy;const d=(this.rand()-.5)*(l.mat===p.CRYSTAL?.12:.05),m=l.dx-l.dy*d,g=l.dy+l.dx*d,b=Math.hypot(m,g);l.dx=m/b,l.dy=g/b;const v=l.x|0,x=l.y|0;if(v<1||x<1||v>=t-1||x>=a-1){f=!1;break}const y=x*t+v;if(o[y]!==l.mat||s[y]<.3){if(l.grace>0){l.grace--,this.dmg[y]=Math.max(this.dmg[y],.9);continue}f=!1;break}l.grace=2,this.dmg[y]=1;const M=-l.dy,_=l.dx,A=(l.mat===p.CRYSTAL?14:9)*this.gain;for(let S=-1;S<=1;S+=2)for(let R=1;R<=2;R++){const w=Math.round(l.x+M*S*R-.5),E=Math.round(l.y+_*S*R-.5);if(w<1||E<1||w>=t-1||E>=a-1)continue;const L=E*t+w;this.vx[L]+=M*S*A/R,this.vy[L]+=_*S*A/R}const T=this.debris;if(T.count<zt&&this.rand()<.22){const S=T.count++;T.x[S]=l.x,T.y[S]=l.y,T.mat[S]=l.mat}if(--l.life<=0){f=!1;break}if(l.branch>0&&this.rand()<.12&&n.length<is){l.branch--;const S=(this.rand()<.5?1:-1)*(Math.PI/3),R=Math.cos(S),w=Math.sin(S);n.push({x:l.x,y:l.y,dx:l.dx*R-l.dy*w,dy:l.dx*w+l.dy*R,mat:l.mat,life:l.life*.6,branch:0,grace:0})}}f||(n[c]=n[n.length-1],n.pop())}}}const W={sky:1,skyEnv:2,skyGlow:4,terrain:8,ground:16},St=[{id:"clear",name:"Clear afternoon",zenith:[.09,.2,.5],horizon:[.55,.63,.72],ground:[.075,.08,.055],falloff:9,mieG:.78,mie:.9,haze:.2,sun:40},{id:"deep",name:"Deep atmosphere",zenith:[.012,.035,.11],horizon:[.3,.22,.17],ground:[.028,.026,.026],falloff:22,mieG:.86,mie:1.4,haze:.1,sun:30}],Pi=`
vec3 sky9(vec3 d) {
  float y = d.y;
  float mu = dot(d, u_sun9);
  float ya = max(y, 0.0);
  // horizon blend: the horizon colour fades into the zenith colour within a few degrees; haze widens the band
  float t = pow(exp(-ya * u_skyA9.w), 1.0 - 0.75 * u_skyC9.w);
  vec3 up = mix(u_skyA9.rgb, u_skyB9.rgb, t) * (0.88 + 0.24 * mu * mu);
  // aureole around the sun (Henyey-Greenstein shape), brighter near the horizon where the air is thicker
  float g = u_sunA9.w;
  float hg = (1.0 - g * g) / pow(max(1.0 + g * g - 2.0 * g * mu, 1e-4), 1.5);
  up += u_sunA9.rgb * hg * 0.012 * u_skyB9.w * (0.45 + 0.55 * t);
  // below the horizon: distant sunlit land under haze. Near the horizon the haze colour, further down the ground,
  // a little darker toward the nadir
  float yn = min(y, 0.0);
  vec3 grd = u_skyC9.rgb * (0.35 + 0.65 * max(u_sun9.y, 0.0)) * (0.7 + 0.3 * exp(yn * 2.5));
  vec3 dn = mix(u_skyB9.rgb * 0.8, grd, 1.0 - exp(yn * u_skyA9.w * 0.4));
  return mix(dn, up, smoothstep(-0.01, 0.01, y));
}
`,vs=`
uniform vec3 u_sun9;   // direction toward the sun (the key light)
uniform vec4 u_skyA9;  // zenith rgb, horizon falloff
uniform vec4 u_skyB9;  // horizon rgb, aureole strength
uniform vec4 u_skyC9;  // ground rgb, haze
uniform vec4 u_sunA9;  // sun colour rgb, aureole asymmetry
uniform vec4 u_fx9;    // strengths: sky, (reserved) x3
`;function Qs(i){if(!i)return"";let e=`#define V9 1
`;for(const[t,a]of Object.entries(W))i&a&&(e+=`#define V9_${t.toUpperCase()} 1
`);return e}function _o(i,e,t){return{sun:new Float32Array(e),A:new Float32Array([...i.zenith,i.falloff]),B:new Float32Array([...i.horizon,i.mie]),C:new Float32Array([...i.ground,i.haze]),S:new Float32Array([t[0],t[1],t[2],i.mieG])}}const wo=`#version 300 es
precision highp float;
${vs}
uniform int u_face;
uniform float u_size;
out vec4 o;
${Pi}
#ifdef V9_TERRAIN
__TERRAIN__
#endif
void main() {
  vec2 st = gl_FragCoord.xy / u_size * 2.0 - 1.0;
  float sc = st.x, tc = st.y;
  vec3 d = u_face == 0 ? vec3(1.0, -tc, -sc) : u_face == 1 ? vec3(-1.0, -tc, sc) : u_face == 2 ? vec3(sc, 1.0, tc)
         : u_face == 3 ? vec3(sc, -1.0, -tc) : u_face == 4 ? vec3(sc, -tc, 1.0) : vec3(-sc, -tc, -1.0);
  vec3 c = sky9(normalize(d));
#ifdef V9_TERRAIN
  float cv;
  c = terrain9(normalize(d), vec3(0.0, u_ter9.x + TERRAIN9_EYE, 0.0), c, 2.0, cv);
#endif
  float m = clamp(max(max(c.r, c.g), max(c.b, 1e-6)) / 8.0, 1.0 / 255.0, 1.0);
  m = ceil(m * 255.0) / 255.0;
  o = vec4(c / (m * 8.0), m);
}`,gs=`
uniform sampler2D u_ridge9;
uniform sampler2D u_ground9;
uniform vec4 u_ter9; // x ground plane height (world Y), y ground tile size (world units), z haze distance, w strength
`,bs=`
const float TAU9 = 6.2831853;
vec3 terrain9(vec3 d, vec3 eye, vec3 sky, float lod, out float cover) {
  vec3 hz = u_skyB9.rgb;
  float e = d.y;
  // ground-plane coordinates and their screen derivatives are taken here, in uniform control flow, so the branches
  // below can skip work per pixel without leaving the mip choice undefined (v8 cycle 8 lesson on derivatives)
  float dy = min(e, -1e-4);
  float t = (u_ter9.x - eye.y) / dy;
  vec2 uv = (eye.xz + d.xz * t) / u_ter9.y;
  vec2 gx = lod < 0.0 ? dFdx(uv) : vec2(0.0), gy = lod < 0.0 ? dFdy(uv) : vec2(0.0);
  cover = 0.0;
  vec3 c = sky;
#ifdef V9_GROUND
  if (e < 0.0) {
    // valley floor: the ground plane below, lit by the sun, fading into haze with distance
    vec4 g = lod < 0.0 ? textureGrad(u_ground9, uv, gx, gy) : textureLod(u_ground9, uv, lod);
    vec3 n = normalize(vec3((g.g - 0.5) * 3.0, 1.0, (g.b - 0.5) * 3.0));
    float lam = max(dot(n, u_sun9), 0.0);
    vec3 alb = mix(u_skyC9.rgb * 0.8, u_skyC9.rgb * vec3(1.5, 1.4, 1.25), smoothstep(0.45, 0.8, g.r)) * (0.75 + 0.5 * g.a);
    vec3 amb = mix(u_skyC9.rgb, hz, 0.5) * 0.9;
    vec3 land = alb * (u_sunA9.rgb * lam * 1.3 + amb * 0.55);
    c = mix(land, hz * 0.5, 1.0 - exp(-t / u_ter9.z));
    cover = 1.0;
  }
#endif
  if (e >= -0.02 && e < 0.09) {
    // ridgelines, far to near: each a silhouette above the horizon, hazier with distance, mist at the foot, a lit rim
    float phi = atan(d.x, -d.z) / TAU9 + 0.5;
    vec3 rh = textureLod(u_ridge9, vec2(phi, 0.5), 0.0).rgb * 0.085;
    const vec3 hzK = vec3(0.62, 0.4, 0.2);
    for (int k = 0; k < 3; k++) {
      float h = rh[k];
      if (e < h) {
        vec3 dark = u_skyC9.rgb * (1.2 + 0.4 * float(k));
        vec3 rc = mix(dark, hz, hzK[k]);
        rc = mix(rc, hz * 0.9, exp(-max(e, 0.0) / 0.012) * 0.45);
        rc += u_sunA9.rgb * 0.05 * (1.0 - hzK[k]) * smoothstep(h - 0.004, h, e);
        c = rc;
        cover = 1.0;
      }
    }
  }
  return mix(sky, c, u_ter9.w * cover);
}
`,To=`#version 300 es
precision highp float;
uniform int u_mode;
uniform vec2 u_size;
out vec4 o;
// periodic value noise (lattice wraps at p), so both textures tile seamlessly
float h1(float x) { return fract(sin(x * 127.1) * 43758.5453); }
float h2(vec2 q) { return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
float n1(float x, float p) { float i = floor(x), f = fract(x); float u = f * f * (3.0 - 2.0 * f); return mix(h1(mod(i, p)), h1(mod(i + 1.0, p)), u); }
float n2(vec2 x, float p) {
  vec2 i = floor(x), f = fract(x), u = f * f * (3.0 - 2.0 * f);
  float a = h2(mod(i, p)), b = h2(mod(i + vec2(1, 0), p)), c = h2(mod(i + vec2(0, 1), p)), d = h2(mod(i + vec2(1, 1), p));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float ridgeH(float x, float base, float seed) {
  float s = 0.0, a = 0.5, f = 1.0;
  for (int i = 0; i < 6; i++) { s += a * n1(x * f * 24.0 + seed, 24.0 * f); a *= 0.5; f *= 2.0; }
  return base + (1.0 - base) * pow(s, 1.15);
}
float groundH(vec2 q) {
  float s = 0.0, a = 0.55, f = 4.0;
  for (int i = 0; i < 6; i++) { float r = 1.0 - abs(n2(q * f, f) * 2.0 - 1.0); s += a * r * r; a *= 0.48; f *= 2.0; }
  return s;
}
void main() {
  vec2 st = gl_FragCoord.xy / u_size;
  if (u_mode == 0) {
    // heights as a share of the layer's maximum (x 0.07 in the shader): far ridges low and smooth, near ridges taller
    o = vec4(ridgeH(st.x, 0.18, 3.0) * 0.55, ridgeH(st.x, 0.08, 17.0) * 0.8, ridgeH(st.x, 0.0, 41.0), 1.0);
  } else {
    float e = 1.0 / u_size.x;
    float h = groundH(st);
    float hx = groundH(st + vec2(e, 0.0)) - groundH(st - vec2(e, 0.0));
    float hz = groundH(st + vec2(0.0, e)) - groundH(st - vec2(0.0, e));
    o = vec4(clamp(h, 0.0, 1.0), clamp(0.5 - hx * 6.0, 0.0, 1.0), clamp(0.5 - hz * 6.0, 0.0, 1.0), n2(st * 32.0, 32.0));
  }
}`,Bi=960,Zs=wo.replace("__TERRAIN__",gs+`const float TERRAIN9_EYE = ${Bi.toFixed(1)};
`+bs),as={groundY:-1e3,tile:2400,haze:5200},pe=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,xt=`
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
`,Wt=`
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

#ifdef V8_ENV
// v8 studio environment: baked once into a small cube map (one mip per roughness, see ENV8_ANALYTIC and
// ENV8_BAKE_FS), so every reflection costs one texture fetch instead of evaluating the studio per pixel
#ifndef FX8_U
#define FX8_U
uniform vec4 u_fx8; // v8 effect strengths: studio, tone, bloom, plate polish
#endif
uniform samplerCube u_env8;
uniform mat3 u_key8;
uniform mat3 u_rim8;
#ifdef V9_SKYENV
uniform vec4 u_fx9;
uniform vec3 u_amb9[2]; // v9.1 sky-lit ambient: sky and ground irradiance
#endif
vec3 envStudio(vec3 r, float rough) {
  vec4 e = textureLod(u_env8, r, sqrt(clamp(rough, 0.0, 1.0)) * 5.0);
  return e.rgb * (e.a * 8.0);
}
vec3 envDiffuse(vec3 n) {
  vec3 c = mix(vec3(0.05, 0.04, 0.032), vec3(0.10, 0.11, 0.135), n.z * 0.5 + 0.5);
#ifdef V9_SKYENV
  c = mix(c, mix(u_amb9[1], u_amb9[0], n.y * 0.5 + 0.5) * max(u_fx9.x, 1.0), min(u_fx9.x, 1.0) * 0.5);
#endif
  c += u_fx8.x * u_lightCol * 0.16 * max(dot(n, u_key8[0]), 0.0);
  c += vec3(0.36, 0.55, 1.0) * 0.03 * max(dot(n, u_rim8[0]), 0.0);
  return c;
}
#else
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

#endif
vec3 envBRDFApprox(vec3 spec, float rough, float NoV) {
  const vec4 c0 = vec4(-1.0, -0.0275, -0.572, 0.022);
  const vec4 c1 = vec4(1.0, 0.0425, 1.04, -0.04);
  vec4 r = rough * c0 + c1;
  float a004 = min(r.x * r.x, exp2(-9.28 * NoV)) * r.x + r.y;
  vec2 AB = vec2(-1.04, 1.04) * a004 + r.zw;
  return spec * AB.x + AB.y;
}

#ifdef V8_MAT
// v8 material models: a material may bend the reflection normal before calling pbr (anisotropic brushed metal);
// zero means unused
vec3 g_bent8 = vec3(0.0);
// v8.2: the screen-space change of the smooth body normal, taken once in the main body before any per-material
// branch. A derivative taken inside a branch that only some pixels of a 2x2 quad enter is undefined (GLSL ES 3.0
// 8.13.1): at metal borders and at the edge of matter that gave pixels that changed from run to run. Read by
// brushed metal's specular AA.
vec3 g_dN8 = vec3(0.0);
// false where the 2x2 quad straddles the edge of matter, so some of its pixels left early by v7's empty-plate
// shortcut and g_dN8 there would be undefined; brushed metal then skips its specular widening (deterministic)
bool g_quad8 = true;
// thin-film interference (soap-bubble / oxide colours): reflectance of a film of optical thickness d (in units of
// ~500 nm) seen at cosine c, per RGB wavelength (650, 530, 440 nm); returns a tint around 1
vec3 thinFilm8(float c, float d) {
  float ct = sqrt(1.0 - (1.0 - c * c) / (1.45 * 1.45));
  vec3 ph = 6.2832 * 2.0 * 1.45 * d * ct / vec3(1.3, 1.06, 0.88);
  return 0.5 + 0.5 * cos(ph);
}
#endif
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
#ifdef V8_ENV
  // v8: multiple-scattering energy compensation (rough metals keep their brightness) and specular occlusion
  vec3 ess = envBRDFApprox(F0, rough, NoV);
  vec3 comp = 1.0 + F0 * (1.0 / max(envBRDFApprox(vec3(1.0), rough, NoV), vec3(0.2)) - 1.0);
  float so = clamp(pow(NoV + ao, exp2(-16.0 * a - 1.0)) - 1.0 + ao, 0.0, 1.0);
#ifdef V8_MAT
  vec3 Rm = dot(g_bent8, g_bent8) > 0.0 ? reflect(-V, g_bent8) : R;
  vec3 envS = envStudio(Rm, rough) * ess * comp;
#else
  vec3 envS = envStudio(R, rough) * ess * comp;
#endif
  vec3 envD = envDiffuse(N) * albedo * (1.0 - metal);
#ifdef V8_COAT
  // C: a thin clear lacquer over everything (wet organic, coated metal); its own sharp reflection on top
  float Fc = 0.04 + 0.96 * pow(1.0 - NoV, 5.0);
  vec3 coat = envStudio(R, 0.05) * Fc * 0.55 * mix(0.6, 1.0, shadow);
  return (direct * comp + envS * mix(0.55, 1.0, shadow) * so + envD * ao) * (1.0 - Fc * 0.55) + coat * so;
#else
  return direct * comp + envS * mix(0.55, 1.0, shadow) * so + envD * ao;
#endif
#else
  vec3 envS = envStudio(R, rough) * envBRDFApprox(F0, rough, NoV);
  vec3 envD = envDiffuse(N) * albedo * (1.0 - metal);
  return direct + (envS * mix(0.55, 1.0, shadow) + envD) * ao;
#endif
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

#if defined(V8_GEM) || defined(V8_FIRE) || defined(V8_MAT)
// v8 specular anti-aliasing (Tokuyoshi-Kaplanyan): widen roughness by the normal's change across the pixel, so
// highlights on facets or ridges smaller than a pixel fade smoothly instead of flickering as the view moves
float specAA8(vec3 N, float rough) {
  vec3 dn = fwidth(N);
  float v = min(dot(dn, dn) * 0.5, 0.18);
  return sqrt(min(rough * rough + v, 1.0));
}
// the same, from a derivative taken earlier in uniform control flow
float specAA8d(vec3 dn, float rough) {
  float v = min(dot(dn, dn) * 0.5, 0.18);
  return sqrt(min(rough * rough + v, 1.0));
}
#endif
#ifdef V8_FIRE
// v8 crystal flashes: dispersion ("fire") of a cut stone: the studio seen back through the stone at three refractive indices,
// so each colour leaves a facet in a slightly different direction; plus sparse sharp glints
vec3 crystalFire8(vec3 N, vec3 V, vec2 g) {
  vec3 R = reflect(-V, N);
#ifdef V8_ENV
  // fringes at an anti-aliased roughness: sharp where the facet is wide on screen, softer where it is not, so the
  // colour edges do not shimmer as the view moves
  float fr = specAA8(N, 0.08);
#else
  float fr = 0.04;
#endif
#ifdef V8_GEM
  // v8.1 shared crystal path: with Crystal optics on, the colour fire already comes from the optics' three dispersed
  // lookups (scaled up there by this switch's strength); only the glints are added here (4 fewer cube fetches)
  vec3 f = vec3(0.0);
#else
  vec3 f = vec3(envStudio(normalize(R + N * 0.07), fr).r, envStudio(R, fr).g, envStudio(normalize(R - N * 0.07), fr).b);
  f = max(f - envStudio(R, 0.3) * 0.6, 0.0); // keep only the colour fringes, not a second copy of the reflection
#endif
  vec2 cell = floor(g * 2.3);
  vec3 jn = normalize(N + vec3(hash12(cell) - 0.5, hash12(cell + 7.7) - 0.5, 0.0) * 0.5);
#ifdef V8_ENV
  // stable glint: the studio's softbox reflected in a tilted micro-facet, from the cube at an anti-aliased roughness
  // (fades in and out as the view moves instead of switching on and off)
  vec3 gc = envStudio(reflect(-V, jn), specAA8(jn, 0.07));
  float gl = max(dot(gc, vec3(0.3333)) - 1.2, 0.0) * step(0.7, hash12(cell + 3.3));
  return (f * 0.35 + u_lightCol * gl * 2.5) * u_fx8b.x; // strength from the menu slider
#else
  float gl = pow(max(dot(reflect(-V, jn), normalize(u_lightDir + vec3(0.0, 0.0, 0.18))), 0.0), 400.0) * step(0.7, hash12(cell + 3.3));
  return (f * 0.35 + u_lightCol * gl * 6.0) * u_fx8b.x; // strength from the menu slider
#endif
}
#endif
vec3 blackbody(float t) {
  return vec3(1.0, 0.36, 0.08) * t * 2.2 + vec3(1.0, 0.75, 0.35) * t * t * 2.5 + vec3(0.6, 0.7, 1.0) * pow(t, 6.0) * 1.5;
}

vec3 hue2rgb(float h) { return clamp(abs(fract(h + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); }
`,Ct=`
vec3 aces(vec3 x) {
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}
vec3 toSRGB(vec3 c) { return pow(c, vec3(1.0 / 2.2)); }
#ifdef V8_TONE
#ifndef FX8_U
#define FX8_U
uniform vec4 u_fx8; // v8 effect strengths: studio, tone, bloom, plate polish
#endif
// v8 tone mapping. A and C: Khronos PBR Neutral (keeps hue and saturation of lit colours, compresses only
// highlights) with a gentle contrast curve. B: AgX (filmic, smooth highlight roll-off to white) with a
// punchy look and a teal-shadow / amber-highlight split tone.
vec3 pbrNeutral(vec3 color) {
  const float sc = 0.76;
  float x = min(color.r, min(color.g, color.b));
  float off = x < 0.08 ? x - 6.25 * x * x : 0.04;
  color -= off;
  float peak = max(color.r, max(color.g, color.b));
  if (peak < sc) return color;
  const float d = 1.0 - sc;
  float np = 1.0 - d * d / (peak + d - sc);
  color *= np / peak;
  float g = 1.0 - 1.0 / (0.15 * (peak - np) + 1.0);
  return mix(color, vec3(np), g);
}
vec3 agxCurve(vec3 x) { vec3 x2 = x * x, x4 = x2 * x2; return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232; }
vec3 agx(vec3 v) {
  const mat3 m = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051, 0.0784335999999992, 0.878468636469772, 0.0784336, 0.0792237451477643, 0.0791661274605434, 0.879142973793104);
  const mat3 mi = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438, -0.0980208811401368, 1.15190312990417, -0.0980434501171241, -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
  v = clamp(log2(max(m * v, 1e-10)), -12.47393, 4.026069);
  v = agxCurve((v + 12.47393) / 16.499759);
  // punchy look: more saturation and a little more contrast
  float l = dot(v, vec3(0.2126, 0.7152, 0.0722));
  v = pow(max(v, 0.0), vec3(1.25));
  v = l + 1.35 * (v - l);
  return max(mi * v, 0.0); // display-encoded
}
vec3 tone8(vec3 c) {
  vec3 v7 = toSRGB(aces(c));
#ifdef V8_AGX
  vec3 d = agx(c * 1.25);
  float l = dot(d, vec3(0.2126, 0.7152, 0.0722));
  d += vec3(-0.012, 0.004, 0.018) * (1.0 - l) + vec3(0.03, 0.012, -0.02) * l;
  return mix(v7, clamp(d, 0.0, 1.0), u_fx8.y);
#else
  vec3 d = toSRGB(clamp(pbrNeutral(c * 1.7), 0.0, 1.0));
  d = mix(d, d * d * (3.0 - 2.0 * d), 0.22);
  float l = dot(d, vec3(0.2126, 0.7152, 0.0722));
  return mix(v7, clamp(l + 1.08 * (d - l), 0.0, 1.0), u_fx8.y);
#endif
}
#define DISPLAY(x) tone8(x)
#else
#define DISPLAY(x) toSRGB(aces(x))
#endif
`,Ao=`
// v8 studio: an HDR environment built like a photo studio. A large key softbox on the light's side, an
// overhead ceiling softbox split into panels (flat metal shows its structure, so faces read as polished),
// a cool rim strip opposite the key, a graded cyclorama with a soft horizon glow and a warm floor bounce.
// Roughness blurs the edges and lowers the peaks analytically, keeping energy roughly constant.
// signed edge distance of direction r to a rectangle seen in direction B[0] (tangent-plane units; 9 when behind)
float rectE8(vec3 r, mat3 B, vec2 hs) {
  float d = dot(r, B[0]);
  if (d <= 0.05) return 9.0;
  vec2 q = abs(vec2(dot(r, B[1]), dot(r, B[2])) / d) - hs;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}
vec3 env8A(vec3 r, float rough) {
  float a = rough * rough;
  float blur = 0.015 + a * 1.1;
  float dim = 1.0 / (1.0 + a * 5.0);
  // cyclorama: deep blue-grey above, a soft horizon band, warm floor bounce below
  float z = r.z;
  vec3 c = mix(vec3(0.016, 0.018, 0.024), vec3(0.05, 0.058, 0.075), smoothstep(-0.1, 0.9, z));
  c += vec3(0.07, 0.075, 0.085) * exp(-abs(z - 0.08) * 9.0);
  c += vec3(0.055, 0.036, 0.022) * smoothstep(0.0, -0.8, z);
#ifdef V9_SKYENV
  // v9.1 sky-lit: the sky replaces the studio's dark surroundings (rough surfaces see it softened toward its
  // average); the key softbox and rim strip stay, the overhead panels fade as the sky takes over
  float s9 = min(u_fx9.x, 1.0);
  vec3 dr9 = normalize(mix(r, vec3(0.0, 1.0, 0.0), a * 0.35));
  vec3 sk9 = sky9(dr9);
#ifdef V9_TERRAIN
  float cv9;
  sk9 = terrain9(dr9, vec3(0.0, u_ter9.x + TERRAIN9_EYE, 0.0), sk9, 3.0 + rough * 4.0, cv9);
#endif
  c = mix(c, sk9 * max(u_fx9.x, 1.0), s9);
#endif
  // key softbox on the light's side, with a brighter core (one edge distance serves both)
  float ek = rectE8(r, u_key8, vec2(0.42, 0.6));
  c += u_fx8.x * u_lightCol * (3.4 * (1.0 - smoothstep(-blur, blur, ek)) + 1.6 * (1.0 - smoothstep(-0.22 - blur, -0.22 + blur, ek))) * dim;
  // overhead ceiling softbox above the camera: 3 x 2 panels with dark gaps (gaps fade out on rough surfaces)
  const vec3 OC = vec3(0.11729, 0.17593, 0.97739), OY = vec3(0.0, 0.98418, -0.17715);
  float d = dot(r, OC);
  if (d > 0.05) {
    vec2 p = vec2(r.x, dot(r, OY)) / d;
    vec2 q = abs(p) - vec2(0.95, 0.62);
    float panel = 1.0 - smoothstep(-blur, blur, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0));
    if (a < 0.5 && panel > 0.0) {
      vec2 gq = abs(fract(p / vec2(0.633, 0.62) + 0.5) - 0.5);
      panel *= mix(1.0, smoothstep(0.02, 0.065 + blur * 0.5, min(gq.x * 0.633, gq.y * 0.62)), 1.0 - smoothstep(0.1, 0.5, a)); // gaps several cube texels wide: thinner ones alias in the 128 px cube and shimmer in reflections
    }
#ifdef V9_SKYENV
    panel *= 1.0 - 0.6 * s9;
#endif
    c += u_fx8.x * vec3(0.78, 0.82, 0.9) * 0.95 * panel * dim;
  }
  // cool rim strip opposite the key
  c += u_fx8.x * vec3(0.36, 0.55, 1.0) * 2.2 * (1.0 - smoothstep(-blur, blur, rectE8(r, u_rim8, vec2(0.09, 0.75)))) * dim;
  return c;
}
`,Js=`${pe}
uniform vec3 u_lightCol;
uniform mat3 u_key8;
uniform mat3 u_rim8;
uniform vec4 u_fx8;
uniform int u_face;
uniform float u_rough;
uniform float u_size;
out vec4 o;
#ifdef V9_SKYENV
${vs}
${Pi}
#ifdef V9_TERRAIN
${gs}
const float TERRAIN9_EYE = ${Bi.toFixed(1)};
${bs}
#endif
#endif
${Ao}
void main() {
  vec2 st = gl_FragCoord.xy / u_size * 2.0 - 1.0;
  float sc = st.x, tc = st.y;
  vec3 d = u_face == 0 ? vec3(1.0, -tc, -sc) : u_face == 1 ? vec3(-1.0, -tc, sc) : u_face == 2 ? vec3(sc, 1.0, tc)
         : u_face == 3 ? vec3(sc, -1.0, -tc) : u_face == 4 ? vec3(sc, -tc, 1.0) : vec3(-sc, -tc, -1.0);
  vec3 c = env8A(normalize(d), u_rough);
  // RGBM (x8): HDR studio in an 8-bit cube that every WebGL 2 device can render to and filter
  float m = clamp(max(max(c.r, c.g), max(c.b, 1e-6)) / 8.0, 1.0 / 255.0, 1.0);
  m = ceil(m * 255.0) / 255.0;
  o = vec4(c / (m * 8.0), m);
}`,Ro=`${pe}
uniform sampler2D u_field;
uniform sampler2D u_cls;
uniform vec2 u_grid;
out vec4 o;
void main() {
  vec2 uv = gl_FragCoord.xy / u_grid;
  vec4 cw = textureLod(u_cls, uv, 3.0);
  float cv = textureLod(u_field, uv, 3.0).r;
  mat4 cc = mat4(vec4(0.55, 0.85, 0.65, 0.0), vec4(0.35, 0.75, 0.95, 0.0), vec4(0.55, 0.5, 1.0, 0.0), vec4(1.0, 0.78, 0.45, 0.0));
  o = vec4((cc * cw).rgb * cv * (1.0 - smoothstep(0.3, 0.9, textureLod(u_field, uv, 1.0).r)), 1.0);
}`,Mo=`${pe}
out vec4 o;
void main() {
  vec2 c = vec2(ivec2(gl_FragCoord.xy) - 16);
  o = vec4(fract(sin(dot(c, vec2(41.3, 289.1))) * 43758.5), fract(sin(dot(c, vec2(17.7, 93.9))) * 24634.6), 0.0, 1.0);
}`,ko=`${pe}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,Ui=`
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
`,So=`
float shellAt(vec2 g) {
  g = wp(g);
  float c = textureLod(u_cls, g / u_grid, 1.1).r;
  float s = smoothstep(0.18, 0.62, c);
  float breathe = 1.0 + 0.05 * sin(u_time * 1.6 + g.x * 0.37 + g.y * 0.23);
  return u_shell * s * (0.55 + 0.45 * s) * breathe * inside(g);
}
`;function Fo(i){return`${pe}#define STYLE ${i}
#define CACHE_PASS 1
${xt}
${Ui}
#define heightLin shadowH
${Wt}
#undef heightLin
${So}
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
}`}const jt=`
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
`;function Lo(i,e){return`${pe}#define STYLE ${i}
${e?"#define CACHE 1":""}
${xt}
${jt}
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
}`}function Co(i,e,t){return`${pe}#define STYLE ${i}
${e?"#define DIRECT 1":""}
${t?"#define CACHE 1":""}
${xt}
${jt}
${Ui}
#define heightLin shadowH
${Wt}
#undef heightLin
${Ct}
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

#ifdef V8_BOUNCE
uniform sampler2D u_bounce8;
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
#ifdef V8_BOUNCE
  if (u_fx8b.w > 0.0) { // uniform branch: skipped as a whole at strength 0 or while shedding
    // v8 bounce light: the key light falling on nearby matter reflects onto the plate in that matter's colour.
    // v8.2: the view-independent part (class colour x nearby coverage x falloff under the matter's own footprint)
    // is baked once per field change into u_bounce8 (BOUNCE8_BAKE_FS), so a plate sample costs one fetch.
    // textureLod, not texture: plateColor is also called inside per-pixel branches (no implicit derivatives there).
    col += textureLod(u_bounce8, g / u_grid, 0.0).rgb * u_lightCol * 0.45 * u_fx8b.w * mix(0.7, 1.0, sh);
  }
#endif
#ifdef V8_PLATE
  {
    // v8 mirror plate: a clear lacquer on the plate with its own sharp reflection of the studio
    // (strength = polish); the brushed metal stays visible underneath
    float Fc = 0.04 + 0.96 * pow(1.0 - max(V.z, 0.0), 5.0);
    vec3 R = reflect(-V, vec3(0.0, 0.0, 1.0));
    col = col * (1.0 - Fc * u_fx8.w) + envStudio(R, 0.04) * Fc * u_fx8.w * 0.8 * mix(0.6, 1.0, sh) * ao;
  }
#endif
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
#ifdef V8_MAT
  // v8 brushed metal: reflections stretch across the brushing direction (anisotropic GGX approximated with a bent
  // reflection normal), the brushed grain is anti-aliased, and heated metal shows thin-film oxide colours
  // (straw, bronze, blue) before it glows
  if (u_fx8b.z > 0.0) { // uniform branch: skipped as a whole at strength 0 or while shedding
    vec3 T = normalize(vec3(mix(vec2(0.0, 1.0), vec2(1.0, 0.0), dirX), 0.0));
    // v8.2: where the surface turns edge-on along the brushing direction (N parallel to T) the projected tangent,
    // and at high strength the bent normal, can reach zero length; normalize(0) is NaN. Keep the plain normal there
    // so a NaN never reaches the cube lookup or bloom.
    vec3 Tp = T - N * dot(N, T);
    if (dot(Tp, Tp) > 1e-8) {
      T = normalize(Tp);
      vec3 B = cross(N, T);
      float an = 0.75 * wWall * u_fx8b.z;
      vec3 aT = cross(B, V);
      vec3 aN = cross(aT, B);
      vec3 bn = mix(N, aN, an);
      g_bent8 = dot(bn, bn) > 1e-8 ? normalize(bn) : N;
    }
    if (g_quad8) rgh = specAA8d(g_dN8, rgh); // N here is the main body's N0 (see g_dN8)
    float ox = smoothstep(0.08, 0.45, heatS) * u_fx8b.z;
    tint = mix(tint, thinFilm8(max(dot(N, V), 0.0), 0.35 + 0.9 * heatS) * 1.15, ox * 0.7);
  }
  vec3 m = pbr(N, V, a * tint, metal, rgh, sh, ao);
  g_bent8 = vec3(0.0);
#else
  vec3 m = pbr(N, V, a * tint, metal, rgh, sh, ao);
#endif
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
#ifdef V8_GEM
  // v8 crystal optics: the key highlight is the studio's own softbox seen in the facet (from the baked cube), at a
  // roughness widened by how fast the facet normal changes across the pixel, so sub-pixel facets do not sparkle
  float aaR = specAA8(N, 0.03);
  vec3 refl = envStudio(R, aaR) * mix(0.6, 1.0, sh);
#else
  vec3 refl = envStudio(R, 0.03) + u_lightCol * D_GGX(max(dot(N, Hh), 0.0), 0.04) * 0.06 * sh;
#endif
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
#ifdef V8_GEM
  // v8 crystal optics: a clear, deep stone instead of a lit glow. Absorption follows the stone's colour
  // (Beer-Lambert from -log(albedo)), the plate is seen through it unboosted, and brightness comes from the facets:
  // what each facet reflects or sends back out of the stone (below), so the cut reads as light and dark planes.
  vec3 sig8 = -log(clamp(alb, 0.04, 0.97)) * 0.75;
  trans = vec3(bG.r, mix(bG.g, bB.g, 0.5), bB.b) * 1.2 * exp(-sig8 * path);
  sigma = sig8;
#endif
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
#ifndef V8_GEM
  // light scattered inside: brighter body facing the key light
  trans += alb * (0.04 + 0.2 * max(dot(N, u_lightDir), 0.0) * sh) * facetTone;
  // the stone's own colour glows deeper where it is thick (light trapped by total internal reflection)
  trans += alb * alb * smoothstep(0.5, 3.0, depth) * 0.35;
#else
  trans += alb * 0.02 * facetTone; // a faint body tone so a stone never goes fully black
#endif
#ifdef V8_GEM
  // (Low quality, detail 0, skips this block: three cube fetches per crystal pixel)
  if (u_detail > 0.0)
  // internal reflection with dispersion: the refracted ray reflects off the stone's floor and leaves through the
  // facet at a slightly different angle per colour, so the coloured fire follows the cut, the light and the view
  {
    vec3 up = vec3(0.0, 0.0, 1.0);
    vec3 ex[3];
    float ior[3] = float[3](1.51, 1.55, 1.61);
    for (int k = 0; k < 3; k++) {
      vec3 t = refract(-V, N, 1.0 / ior[k]);
      vec3 b = reflect(t, up);                 // off the floor, now travelling up inside the stone
      // leaving through the facet. Near the critical angle more and more light is reflected back inside (total
      // internal reflection beyond it); blend toward the internal reflection smoothly, so the exit direction never
      // jumps (a jump here reads as a flicker line moving across the stone)
      float ci = dot(-N, b);
      float kk = 1.0 - ior[k] * ior[k] * (1.0 - ci * ci);
      vec3 o = kk > 0.0 ? refract(b, -N, ior[k]) : vec3(0.0, 0.0, 1.0);
      ex[k] = mix(reflect(b, -N), o, smoothstep(0.0, 0.35, kk));
    }
    float rr = max(aaR, 0.06);
    vec3 fire = vec3(envStudio(normalize(ex[0]), rr).r, envStudio(normalize(ex[1]), rr).g, envStudio(normalize(ex[2]), rr).b);
    float thick = smoothstep(0.3, 2.5, depth);
#ifdef V8_FIRE
    float fireK = u_fx8b.y + 0.45 * u_fx8b.x; // shared path: Crystal flashes strengthen the optics' fire (see crystalFire8)
#else
    float fireK = u_fx8b.y;
#endif
    trans += fire * mix(alb, vec3(1.0), 0.4) * (0.5 + 0.5 * thick) * exp(-sigma * path * 0.5) * 0.85 * fireK;
    // directional scattering: the body lights up toward the key light (Henyey-Greenstein phase, g = 0.55),
    // strongest where the stone is thin enough for light to reach through
    float cth = dot(-u_lightDir, -V);
    float hg = (1.0 - 0.3025) / pow(1.3025 - 1.1 * cth, 1.5) * 0.0796;
    trans += alb * u_lightCol * hg * (0.6 + 0.4 * sh) * (1.0 - 0.6 * thick) * 0.35 * u_fx8b.y;
  }
#endif
  vec3 m = mix(trans, refl, Fr);
#ifdef V8_FIRE
  m += crystalFire8(N, V, g) * u_detail;
#endif
#ifndef V8_GEM
  float facetId = hash12(floor(vec2(atan(N.y, N.x) * 3.0, length(N.xy) * 4.0)) + floor(g * 0.5));
  float spark = pow(max(dot(R, normalize(u_lightDir + vec3(0.0, 0.0, 0.3))), 0.0), 80.0) * step(0.55, facetId);
  float twinkle = 0.55 + 0.45 * sin(u_time * 5.0 + facetId * 40.0);
  m += mix(vec3(1.0), alb + 0.5, 0.3) * spark * 3.5 * twinkle * u_detail * sh;
  m += emitC * 0.6;
#else
  m += emitC * 0.2;
#endif
  return m;
}

// living matter (prototype B advanced): bulging compartments with translucent walls, a nucleus per
// compartment, light carried through the body (wrap + thickness transmission), a wet clear coat, and energy
// pulsing along the wall network
#ifdef CELL8
uniform highp sampler2D u_cell8;
#endif
vec3 shadeBioV5(vec2 g, vec3 N, vec3 V, vec4 F, float h, vec3 alb, float energy, float sh, float ao, float heatS) {
  float NoV = max(dot(N, V), 1e-3);
  vec2 cq = g * 0.62;
  vec2 ci = floor(cq), cf = fract(cq);
  float d1 = 9.0, d2 = 9.0; vec2 cid = ci;
#ifdef CELL8
  // v8 cycle 9: the cell jitter comes from a table baked with the same expression (CELL8_BAKE_FS), not 18 sines
  ivec2 cb8 = clamp(ivec2(ci) + 16, ivec2(1), textureSize(u_cell8, 0) - 2);
#endif
#ifdef V8
  if ((u_dbg8 & 4) != 0) { d1 = dot(cf - 0.5, cf - 0.5); d2 = d1 + 0.2; } else
#endif
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 o2 = vec2(float(i), float(j));
#ifdef CELL8
    vec2 pt = o2 + 0.25 + 0.5 * texelFetch(u_cell8, cb8 + ivec2(i, j), 0).rg;
#else
    vec2 pt = o2 + 0.25 + 0.5 * vec2(fract(sin(dot(ci + o2, vec2(41.3, 289.1))) * 43758.5), fract(sin(dot(ci + o2, vec2(17.7, 93.9))) * 24634.6));
#endif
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
#ifdef V8_MAT
  // v8 subsurface scattering: red light travels further under the surface than blue, so the terminator softens
  // per colour (wider wrap for red), and thin parts glow with key light passing through from behind
  vec3 wr = mix(vec3(0.6), vec3(1.05, 0.62, 0.38), u_fx8b.z);
  vec3 wrapC = max((vec3(dot(N, L)) + wr) / (1.0 + wr), 0.0);
  vec3 body = mix(a * 1.05, deep, th * 0.7) * (wrapC * u_lightCol * 1.25 * mix(0.45, 1.0, sh) + envDiffuse(N) * 1.5) * ao;
  if (u_fx8b.z > 0.0) {
    float back = pow(clamp(dot(V, normalize(-L + N * 0.35)), 0.0, 1.0), 3.0);
    vec3 sss = mix(a, a * a * vec3(1.3, 0.7, 0.55) * 2.0, 0.5);
    // dense cores absorb (darker, more saturated); thin edges let light through (bright, glowing): jelly, not paint
    body = mix(body, body * vec3(0.72, 0.68, 0.7), smoothstep(0.4, 1.0, th) * 0.6 * u_fx8b.z);
    body += sss * u_lightCol * (back * 1.4 + 0.55) * (1.0 - th) * u_fx8b.z;
  }
#else
  vec3 body = mix(a * 1.05, deep, th * 0.7) * (wrap * u_lightCol * 1.25 * mix(0.45, 1.0, sh) + envDiffuse(N) * 1.5) * ao;
#endif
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
#ifdef V8_MAT
  // v8 nanotech: a programmable surface. Actuation ripples travel across the lattice (the carrier's surface
  // tilts under them), and a thin dielectric film on the carrier shows interference colours that shift with the
  // view angle and with the ripples' local film thickness, so the material looks engineered, not painted
  float k8 = u_fx8b.z;
  vec3 film = vec3(0.0);
  if (k8 > 0.0) { // uniform branch: skipped as a whole at strength 0 or while shedding
  float wv = sin(dot(g, vec2(0.55, 0.32)) - u_time * 2.4) + 0.6 * sin(dot(g, vec2(-0.27, 0.61)) - u_time * 1.7 + energy * 3.0);
  vec2 wg = vec2(0.55, 0.32) * cos(dot(g, vec2(0.55, 0.32)) - u_time * 2.4) + 0.6 * vec2(-0.27, 0.61) * cos(dot(g, vec2(-0.27, 0.61)) - u_time * 1.7 + energy * 3.0);
  Np = normalize(Np + vec3(wg * 0.08 * k8, 0.0));
  // first-order film (thin, like anodised titanium): gold, violet and blue, not an oil-slick rainbow
  film = thinFilm8(max(dot(Np, V), 0.0), 0.3 + 0.05 * wv + 0.08 * energy);
  base = mix(base, base * 0.7 + film * 0.14, k8);
  }
  vec3 m = pbr(Np, V, base, 0.8, mix(0.3, 0.18, socket), sh, ao);
  if (k8 > 0.0) m += film * envStudio(reflect(-V, Np), 0.2) * 0.12 * k8;
#else
  vec3 m = pbr(Np, V, base, 0.8, mix(0.3, 0.18, socket), sh, ao);
#endif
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
#ifdef V8
  if (wRepl > 0.01 && (u_dbg8 & 1) != 0) m += replAlb * (max(dot(N0, u_lightDir), 0.0) * u_lightCol + 0.15) * wRepl * ao; else
#endif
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

// thermal overlay and direct-to-screen tone mapping (shared by the full path and the v7 plate path)
vec3 finishCol(vec3 col, vec2 g, vec4 F) {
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
  col = DISPLAY(col * 1.1);
#endif
  return col;
}

void main() {
  vec2 gp = v_g;   // plate position
  vec2 g = wp(gp); // material position (v6: the matter seen here came from g, deformed)
  vec4 F = fieldB(g);
#if defined(V8_MAT) && defined(V7)
  {
    // v8.2: in uniform control flow, before the shortcut below: does the whole 2x2 quad take the full path?
    // (first derivatives cover the pixel's row and column partners, the mixed one the diagonal)
    float al8 = shapeOf(F.r) * inside(g) > 0.0 ? 1.0 : 0.0;
    float dy8 = dFdy(al8);
    g_quad8 = abs(dFdx(al8)) + abs(dy8) + abs(dFdx(dy8)) == 0.0;
  }
#endif
#ifdef V7
  // v7: where no matter covers this point (coverage weight s = 0) the result is the bare plate. The full path's
  // material blend, dynamics fetches, grain and facet work all multiply into a weight of exactly 0 there, so
  // skipping them gives the same pixel at a fraction of the cost.
  if (shapeOf(F.r) * inside(g) <= 0.0) {
#ifdef CACHE
    vec2 cuv0 = cacheUV(gp);
    vec4 CA0 = cacheB(u_cacheA, cuv0);
    float h0 = CA0.r, sh0 = CA0.a, ao0 = texture(u_cacheB, cuv0).r;
#else
    float h0 = heightF(g, F);
    float ao0 = fieldAO(gp, h0);
    float sh0 = u_shadowSteps > 0 ? softShadow(vec3(gp, h0 + 0.06)) : 1.0;
#endif
    vec3 V0 = normalize(u_eye - vec3(gp.x, -gp.y, h0));
#ifdef V8
    vec3 pc = (u_dbg8 & 2) != 0 ? vec3(0.05) * ao0 : plateColor(gp, V0, sh0, ao0);
#else
    vec3 pc = plateColor(gp, V0, sh0, ao0);
#endif
    pc += vec3(1.0, 0.38, 0.1) * fieldLin(g, 3.2).b * 0.3;
    o = vec4(finishCol(pc, g, F), 1.0);
    return;
  }
#endif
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
#ifdef V8_MAT
  g_dN8 = fwidth(N0);
#endif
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
#ifdef V8_GEM
    // v8 facet anti-aliasing: at each facet edge blend to the neighbouring facet across about one pixel, so edges
    // do not jump between two normals (and two very different reflections) as the view moves
    float fa = ang / (PI / 3.0);
    float fd = fract(fa + 0.5) - 0.5;
    float wa = 0.5 * (1.0 - smoothstep(0.0, clamp(fwidth(fa), 1e-4, 0.5), 0.5 - abs(fd)));
    float qa2 = qa + sign(fd) * (PI / 3.0);
    float ftl = fwidth(tl) + 1e-4;
    float qt = 0.42 * smoothstep(0.18 - ftl, 0.18 + ftl, tl) + 0.43 * smoothstep(0.55 - ftl, 0.55 + ftl, tl);
    vec3 Nf = normalize(mix(vec3(cos(qa) * qt, sin(qa) * qt, 1.0), vec3(cos(qa2) * qt, sin(qa2) * qt, 1.0), wa));
#else
    float qt = tl < 0.18 ? 0.0 : tl < 0.55 ? 0.42 : 0.85;
    vec3 Nf = normalize(vec3(cos(qa) * qt, sin(qa) * qt, 1.0));
#endif
    N = normalize(mix(N, Nf, wCrystal * 0.9));
    // cut-gem table: planar facets from a coarse Voronoi pattern, each cell tilted its own way,
    // strongest on the flat top where the bevel facets do not reach
    vec2 cp = g * 0.3;
    vec2 ci = floor(cp);
    float bd = 9.0; vec2 bid = ci;
#ifdef V8_GEM
    float bd2 = 9.0; vec2 bid2 = ci;
#endif
    for (int j = -1; j <= 1; j++) for (int i2 = -1; i2 <= 1; i2++) {
      vec2 o2 = ci + vec2(float(i2), float(j));
      vec2 pt = o2 + 0.2 + 0.6 * vec2(hash12(o2), hash12(o2 + 17.3));
      float d2 = dot(cp - pt, cp - pt);
#ifdef V8_GEM
      if (d2 < bd) { bd2 = bd; bid2 = bid; bd = d2; bid = o2; } else if (d2 < bd2) { bd2 = d2; bid2 = o2; }
#else
      if (d2 < bd) { bd = d2; bid = o2; }
#endif
    }
    float ta = hash12(bid + 3.1) * 6.2832;
    float tt = 0.14 + 0.26 * hash12(bid + 9.7);
    float top = 1.0 - smoothstep(0.1, 0.35, tl);
#ifdef V8_GEM
    // the table facets are anti-aliased the same way: blend to the second-nearest cell's tilt at the shared edge
    vec2 tv1 = vec2(cos(ta), sin(ta)) * tt;
    float ta2 = hash12(bid2 + 3.1) * 6.2832;
    vec2 tv2 = vec2(cos(ta2), sin(ta2)) * (0.14 + 0.26 * hash12(bid2 + 9.7));
    float wv = 0.5 * (1.0 - smoothstep(0.0, length(fwidth(cp)) + 1e-4, sqrt(bd2) - sqrt(bd)));
    N = normalize(N + vec3(mix(tv1, tv2, wv), 0.0) * top * wCrystal * u_detail);
    facetTone = mix(1.0, 0.7 + 0.6 * mix(hash12(bid + 5.5), hash12(bid2 + 5.5), wv), top * wCrystal);
#else
    N = normalize(N + vec3(cos(ta), sin(ta), 0.0) * tt * top * wCrystal * u_detail);
    facetTone = mix(1.0, 0.7 + 0.6 * hash12(bid + 5.5), top * wCrystal);
#endif
  }

  float heatS = F.b;
  // (v7 tried skipping the plate where mw = 1; mix(plate, m, 1) is not bit-exact m on every GPU, so the plate
  // is always shaded to keep the image identical to v6)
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
#ifdef V8_FIRE
      m += crystalFire8(N, V, g) * wCrystal * u_detail;
#endif
    }
    m += emitC * (0.5 + 0.5 * sin(u_time * 3.0 + g.x * 0.3));
    if (wRepl > 0.05) m += alb * energy * 0.6 * wRepl * (0.6 + 0.4 * sin(u_time * 4.0 + g.y * 0.4));
#endif
    m += blackbody(heatS) * smoothstep(0.05, 0.9, heatS) * 0.35;
    col = mix(plate, m, mw);
  }
  o = vec4(finishCol(col, g, F), 1.0);
}`}const Do=`${pe}#define STYLE 3
${xt}
${jt}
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
}`,No=`${pe}#define STYLE 3
${xt}
${jt}
${Wt}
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
}`,Po=`
uniform sampler2D u_occ;
float shadowH(vec2 g, float lod) {
  float o = textureLod(u_occ, g / u_grid, lod).r;
  return max(heightLin(g, lod), smoothstep(0.15, 0.7, o) * 1.15 * inside(g));
}
#define heightLin shadowH
${Wt}
#undef heightLin
`,Bo=`${pe}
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
}`,Uo=`${pe}
${xt}
${Po}
${Ct}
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
  vec3 col = vec3(0.0);
#ifdef V7
  // v7: the v5 node and bond shaders below replace this base colour completely, so it is only computed for the
  // other kinds (the v6 path computed it and then overwrote it)
  if (!(u_v5 == 1 && (u_kind == 2 || u_kind == 5)))
#endif
  col = pbr(N, V, alb, a.w, rough, mix(0.35, 1.0, sh), ao);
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
#ifdef V8_MAT
      // v8 nanotech nodes: thin-film shells whose colour shifts with view angle and pulses with stored energy
      gm = mix(gm, gm * 0.6 + thinFilm8(max(dot(N, V), 0.0), 0.3 + v_i1.y * 0.12 + 0.03 * sin(u_time * 2.0 + v_wp.x * 0.5)) * 0.35, u_fx8b.z);
#endif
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
  if (u_direct == 1) col = DISPLAY(col * 1.1);
  o = vec4(col, 1.0);
}`,ei=`${pe}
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
}`,Io=`${pe}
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
}`,Vo=`${pe}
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
${Ct}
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
  if (u_direct == 1) col = DISPLAY(col);
  o = vec4(col, a);
}`,zo=`${pe}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
#ifdef V9_SKY
// v9.1: the far-plane point behind this corner in homogeneous world coordinates (linear across the quad; divided
// per pixel), so the backdrop knows each pixel's view direction
uniform mat4 u_inv9;
out vec4 v_far9;
#endif
void main() {
  v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 1.0, 1.0);
#ifdef V9_SKY
  v_far9 = u_inv9 * vec4(a_pos, 1.0, 1.0);
#endif
}`,qe=`${pe}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,ti=`${pe}
uniform int u_style;
uniform int u_direct;
in vec2 v_uv;
#ifdef V9_SKY
${vs}
uniform samplerCube u_sky9;
uniform vec3 u_eye9;
in vec4 v_far9;
#endif
#if defined(V9_TERRAIN) && defined(V9_SKY)
${gs}
${bs}
#endif
out vec4 o;
${Ct}
void main() {
  vec3 top = u_style == 1 ? vec3(0.004, 0.016, 0.02) : vec3(0.012, 0.014, 0.02);
  vec3 bot = u_style == 1 ? vec3(0.002, 0.006, 0.008) : vec3(0.004, 0.005, 0.008);
  vec3 c = mix(bot, top, v_uv.y);
#ifdef V8_ENV
  // v8: the studio backdrop is lit: a soft pool of key light from the upper left, a faint floor glow below
  vec2 kq = (v_uv - vec2(0.12, 0.98)) * vec2(1.4, 2.2);
  vec3 pool = vec3(0.11, 0.095, 0.08) * exp(-dot(kq, kq) * 2.0);
#ifdef V8_HAZE
  pool *= 1.8;
#endif
  c = c * 1.2 + pool * (u_style == 1 ? vec3(0.45, 0.9, 1.0) : vec3(1.0)) + vec3(0.012, 0.011, 0.01) * smoothstep(0.35, 0.0, v_uv.y);
#endif
#ifdef V9_SKY
  // v9.1 sky: one fetch from the baked sky cube along this pixel's view direction, plus the sun disc
  vec3 d9 = normalize(v_far9.xyz / v_far9.w - u_eye9);
  vec4 e9 = texture(u_sky9, d9);
  vec3 s9 = e9.rgb * (e9.a * 8.0);
  float cv9 = 0.0;
#ifdef V9_TERRAIN
  // v9.2 terrain detail (one ridge texel and one ground texel); off under load, where the sky cube (which holds the
  // terrain at its own resolution) stands in for it
  if (u_fx9.z > 0.5) s9 = terrain9(d9, u_eye9, s9, -1.0, cv9);
  else cv9 = d9.y < 0.0 ? 1.0 : 0.0;
#endif
  s9 += u_sunA9.rgb * u_fx9.y * smoothstep(0.99986, 0.99993, dot(d9, u_sun9)) * (1.0 - cv9);
  c = mix(c, s9 * max(u_fx9.x, 1.0), min(u_fx9.x, 1.0));
#endif
  if (u_direct == 1) c = DISPLAY(c);
  o = vec4(c, 1.0);
}`,Oo=`${pe}
uniform sampler2D u_src;
uniform vec2 u_texel;
uniform vec4 u_sub; // EBR: xy = part of the source drawn this frame, zw = clamp for bilinear taps
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = vec3(0.0);
  c += texture(u_src, min(v_uv * u_sub.xy + u_texel * vec2(-1.0, -1.0), u_sub.zw)).rgb;
  c += texture(u_src, min(v_uv * u_sub.xy + u_texel * vec2(1.0, -1.0), u_sub.zw)).rgb;
  c += texture(u_src, min(v_uv * u_sub.xy + u_texel * vec2(-1.0, 1.0), u_sub.zw)).rgb;
  c += texture(u_src, min(v_uv * u_sub.xy + u_texel * vec2(1.0, 1.0), u_sub.zw)).rgb;
  c *= 0.25;
  float l = max(c.r, max(c.g, c.b));
  float k = max(l - 0.9, 0.0);
  k = k * k / (k + 0.6);
  o = vec4(c * (k / max(l, 1e-4)), 1.0);
}`,qo=`${pe}
uniform sampler2D u_src;
uniform vec2 u_dir;
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = texture(u_src, v_uv).rgb * 0.227;
  c += (texture(u_src, v_uv + u_dir * 1.385).rgb + texture(u_src, v_uv - u_dir * 1.385).rgb) * 0.316;
  c += (texture(u_src, v_uv + u_dir * 3.231).rgb + texture(u_src, v_uv - u_dir * 3.231).rgb) * 0.07;
  o = vec4(c, 1.0);
}`,$o=`${pe}
uniform sampler2D u_scene;
uniform sampler2D u_bloom1;
uniform sampler2D u_bloom2;
uniform float u_bloom;
uniform float u_exposure;
uniform vec4 u_sub; // EBR: xy = part of the scene drawn this frame, zw = clamp for bilinear taps
#ifdef V8_HAZE
uniform vec3 u_sun; // v8 B: screen position of the key light (uv) and haze strength
#endif
in vec2 v_uv;
out vec4 o;
${Ct}
float h12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
void main() {
  vec3 c = texture(u_scene, min(v_uv * u_sub.xy, u_sub.zw)).rgb;
#ifdef V8_BLOOM
  // v8 controlled bloom: a smaller core and a wider, softer halo
  vec3 b = texture(u_bloom1, v_uv).rgb * 0.5 + texture(u_bloom2, v_uv).rgb * 1.15;
#ifdef V8_HAZE
  // B: light scattered by studio haze. Bright light is smeared toward the key light (shafts), and a faint
  // veil brightens the side of the frame the key comes from.
  vec2 dir = u_sun.xy - v_uv;
  float dl = length(dir);
  dir /= max(dl, 1e-4);
  float stp = min(dl, 0.8) / 12.0;
  float j = h12(gl_FragCoord.xy);
  vec3 shf = vec3(0.0);
  float w = 1.0;
  for (int k = 0; k < 12; k++) { shf += texture(u_bloom2, v_uv + dir * stp * (float(k) + j)).rgb * w; w *= 0.88; }
  c += shf * 0.16 * u_sun.z;
  c += vec3(0.05, 0.044, 0.036) * u_sun.z * exp(-dl * 1.5);
  b *= 1.25;
#endif
  b *= u_fx8.z;
#else
  vec3 b = texture(u_bloom1, v_uv).rgb * 0.7 + texture(u_bloom2, v_uv).rgb * 0.9;
#endif
  c += b * u_bloom;
  vec2 q = v_uv - 0.5;
  c *= 1.0 - dot(q, q) * 0.55;
#ifdef V8_TONE
  c = tone8(c * u_exposure);
#else
  c = aces(c * u_exposure);
  c = toSRGB(c);
#endif
  c += (h12(gl_FragCoord.xy) - 0.5) / 255.0;
  o = vec4(c, 1.0);
}`,dt=[{name:"Low",pixelRatio:1,density:1,shadowSteps:5,bloom:!1,detail:0,shards:250,sparks:300,cache:2},{name:"Medium",pixelRatio:1.6,density:2,shadowSteps:7,bloom:!0,detail:.6,shards:600,sparks:700,cache:3},{name:"High",pixelRatio:2,density:2,shadowSteps:9,bloom:!0,detail:1,shards:1e3,sparks:1200,cache:4},{name:"Ultra",pixelRatio:0,density:3,shadowSteps:11,bloom:!0,detail:1,shards:1600,sparks:2e3,cache:5}],Te={env:1,tone:2,bloom:4,plate:8,coat:16,fire:32,haze:64,agx:128,gem:256,mat:512,bounce:1024};function Ho(i){if(!i)return"";let e=`#define V8 1
#define FX8_U 1
uniform vec4 u_fx8;
uniform vec4 u_fx8b;
uniform int u_dbg8;
`;for(const[t,a]of Object.entries(Te))i&a&&(e+=`#define V8_${t.toUpperCase()} 1
`);return e}function si(i){const e=o=>{const n=Math.hypot(o[0],o[1],o[2]);return o.map(r=>r/n)},t=(o,n)=>[o[1]*n[2]-o[2]*n[1],o[2]*n[0]-o[0]*n[2],o[0]*n[1]-o[1]*n[0]],a=o=>{const n=e(t(o,[0,0,1]));return new Float32Array([...o,...n,...t(n,o)])},s=e([i[0],i[1],i[2]+.18]);return{key:a(s),rim:a(e([-s[0],-s[1],.35]))}}const re=8,Ze=16,ii=.6,Ot=36,ai=[-1,-1,0,1,2,3,4];function Go(i){let e=i*2654435761>>>0;return e^=e>>>15,e=Math.imul(e,2246822519)>>>0,e^=e>>>13,(e>>>8)/16777216}class Yo{constructor(e,t,a,s,o="materials"){h(this,"kind","engine");h(this,"view");h(this,"heatView",!1);h(this,"fieldF");h(this,"fieldHalf",!0);h(this,"lost",!1);h(this,"onLost",null);h(this,"onRestored",null);h(this,"style");h(this,"gl");h(this,"hdr",!1);h(this,"direct",!1);h(this,"vs");h(this,"occ");h(this,"levelApplied",-1);h(this,"cachePer",-1);h(this,"b2aCarry");h(this,"b2aParity",0);h(this,"time",0);h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"shards");h(this,"sparks");h(this,"frameMs",0);h(this,"uploadMs",0);h(this,"drawCalls",0);h(this,"tris",0);h(this,"instCount",0);h(this,"restores",0);h(this,"profile",!1);h(this,"phases",{});h(this,"phaseSum",null);h(this,"phaseFrames",0);h(this,"syncPx",new Uint8Array(4));h(this,"dbgUpBytes",0);h(this,"dbgPhysUp",!1);h(this,"gpuT",null);h(this,"skip",new Set);h(this,"syncFb",null);h(this,"P",{});h(this,"texField");h(this,"texAttr");h(this,"texOcc");h(this,"texCls");h(this,"texDyn");h(this,"texPhys");h(this,"texFlow");h(this,"dyn6");h(this,"dynamics",!0);h(this,"dynBuilt",!1);h(this,"physZero",!0);h(this,"physMs",0);h(this,"cache",null);h(this,"useCache",!1);h(this,"cacheEnabled",!0);h(this,"v7",!0);h(this,"v7Built",!1);h(this,"v7Shader",!1);h(this,"progSets",new Map);h(this,"cacheValid",!1);h(this,"texValid",!1);h(this,"tilesX");h(this,"tilesY");h(this,"tileChg");h(this,"tileDirty");h(this,"prev7");h(this,"prevTouch",{x:0,y:0,s:0});h(this,"cacheShare",1);h(this,"uploadsSkipped",0);h(this,"off7",new Set);h(this,"fx8",0);h(this,"fx8Built",0);h(this,"s8",new Float32Array([1,1,1,.7,1,1,1,1]));h(this,"s8shed",new Float32Array(4));h(this,"dbg8",0);h(this,"env8Tex",null);h(this,"env8Fb",null);h(this,"env8Prog",null);h(this,"bnc8Tex",null);h(this,"cell8Tex",null);h(this,"bnc8Fb",null);h(this,"bnc8Prog",null);h(this,"bnc8Dirty",!0);h(this,"bake8Always",!1);h(this,"bnc8Bakes",0);h(this,"bnc8Res",4);h(this,"forceDensity");h(this,"meshPer8",0);h(this,"env8Key","");h(this,"env8Progs",new Map);h(this,"fx9",0);h(this,"fx9Built",0);h(this,"s9",new Float32Array([1,1,0,0]));h(this,"ridge9Tex",null);h(this,"ground9Tex",null);h(this,"sky9Progs",new Map);h(this,"ter9Detail",!0);h(this,"ter9Bakes",0);h(this,"ter9u",new Float32Array(4));h(this,"skyLook",0);h(this,"sky9Tex",null);h(this,"sky9Fb",null);h(this,"sky9Prog",null);h(this,"sky9Key","");h(this,"sky9Bakes",0);h(this,"fx9u",new Float32Array(4));h(this,"amb9",new Float32Array(6));h(this,"why7",{field:0,cls:0,dyn:0,phys:0,occ:0,shell:0,touch:0,full:0,tiles:0,b2a:0,ebr:0});h(this,"ebrScale",.8);h(this,"ebrIn",2);h(this,"ebrOut",45);h(this,"ebrArmed",!1);h(this,"ebrBusyN",0);h(this,"ebrMisses",[]);h(this,"ebrBusyRun",0);h(this,"ebrCalmRun",0);h(this,"ebrOn",!1);h(this,"sceneFrac",1);h(this,"quad");h(this,"relief",new Map);h(this,"micro",[]);h(this,"micro8",[]);h(this,"instBuf");h(this,"instF32");h(this,"instU8");h(this,"instAB");h(this,"kindCount",new Int32Array(6));h(this,"kindOff",new Int32Array(6));h(this,"partVao");h(this,"partBuf");h(this,"scene",null);h(this,"bloomA",[]);h(this,"bloomB",[]);h(this,"mats");h(this,"cell8Bakes",0);this.canvas=e,this.gw=t,this.gh=a,this.quality=s,this.view=new mo(t,a),this.style=Hs[o],this.mats=Gs(this.style),this.vs=new po(t,a),this.dyn6=new Eo(t,a),this.fieldF=new Float32Array(t*a*4),this.applyStyleShapes(),this.occ=new Uint8Array(t*a),this.tilesX=Math.ceil((t+re*2)/Ze),this.tilesY=Math.ceil((a+re*2)/Ze),this.tileChg=new Uint8Array(this.tilesX*this.tilesY),this.tileDirty=new Uint8Array(this.tilesX*this.tilesY),this.b2aCarry=new Uint8Array(this.tilesX*this.tilesY),this.prev7={field:new Uint8Array(t*a*4),attr:new Uint8Array(t*a*4),cls:new Uint8Array(t*a*4),dyn:new Float32Array(t*a*2),phys:new Uint8Array(t*a*4),flow:new Uint8Array(t*a*4),occ:new Uint8Array(t*a)};const n=t*a*3;this.instAB=new ArrayBuffer(n*20),this.instF32=new Float32Array(this.instAB),this.instU8=new Uint8Array(this.instAB),this.shards=new js(1600),this.sparks=new js(2e3);const r=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!r)throw new Error("WebGL 2 unavailable");this.initGL(r),e.addEventListener("webglcontextlost",c=>{c.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(r),this.lost=!1,this.restores++,this.levelApplied=-1,this.onRestored?.()}catch(c){console.warn("engine rebuild failed",c)}})}mark(e,t){if(this.gpuT&&this.gpuT.lap(e),!this.profile)return t;const a=this.gl;if(!this.syncFb){const n=a.createTexture();a.bindTexture(a.TEXTURE_2D,n),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,1,1,0,a.RGBA,a.UNSIGNED_BYTE,null),this.syncFb=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,this.syncFb),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,n,0)}const s=a.getParameter(a.FRAMEBUFFER_BINDING);a.bindFramebuffer(a.FRAMEBUFFER,this.syncFb),a.readPixels(0,0,1,1,a.RGBA,a.UNSIGNED_BYTE,this.syncPx),a.bindFramebuffer(a.FRAMEBUFFER,s);const o=performance.now();return this.phases[e]=(this.phases[e]??0)*.8+(o-t)*.2,this.phaseSum&&(this.phaseSum[e]=(this.phaseSum[e]??0)+(o-t),e==="pre"&&this.phaseFrames++),o}setFx8(e){this.gl.uniform4fv(e.u_fx8,this.s8.subarray(0,4)),e.u_dbg8&&this.gl.uniform1i(e.u_dbg8,this.dbg8),this.shed8?(this.s8shed.set(this.s8.subarray(4,8)),this.s8shed[2]=0,this.s8shed[3]=0,this.gl.uniform4fv(e.u_fx8b,this.s8shed)):this.gl.uniform4fv(e.u_fx8b,this.s8.subarray(4,8))}get shed8(){return this.ebrOn&&!this.off7.has("shed8")&&(this.fx8&(Te.mat|Te.bounce))!==0}setSky9(e){const t=this.gl,a=this.style,s=St[this.skyLook]??St[0],o=_o(s,a.light.dir,a.light.color);if(t.uniform3fv(e.u_sun9,o.sun),t.uniform4fv(e.u_skyA9,o.A),t.uniform4fv(e.u_skyB9,o.B),t.uniform4fv(e.u_skyC9,o.C),t.uniform4fv(e.u_sunA9,o.S),this.fx9u[0]=this.s9[0],this.fx9u[1]=s.sun,this.fx9u[2]=this.ter9Detail?1:0,t.uniform4fv(e.u_fx9,this.fx9u),e.u_ter9&&(this.ter9u[0]=as.groundY,this.ter9u[1]=as.tile,this.ter9u[2]=as.haze,this.ter9u[3]=this.s9[1],t.uniform4fv(e.u_ter9,this.ter9u),this.ridge9Tex&&this.ground9Tex&&(t.activeTexture(t.TEXTURE13),t.bindTexture(t.TEXTURE_2D,this.ridge9Tex),t.uniform1i(e.u_ridge9,13),t.activeTexture(t.TEXTURE14),t.bindTexture(t.TEXTURE_2D,this.ground9Tex),t.uniform1i(e.u_ground9,14))),e.u_amb9){const n=Math.max(a.light.dir[1],0);for(let r=0;r<3;r++)this.amb9[r]=s.zenith[r]*.45+s.horizon[r]*.55,this.amb9[3+r]=s.ground[r]*(.35+.65*n)*.6+s.horizon[r]*.85*.4;t.uniform3fv(e.u_amb9,this.amb9)}}get sub8(){return this.v7&&this.fx8!==0&&!this.off7.has("sub8")&&this.quality.mode==="auto"&&this.quality.forceScale===void 0}applyStyleShapes(){this.vs.shapes=this.style.mats.map(e=>e?e.shape:{depth:0,cover:0,grain:0}),this.vs.maxDepth=this.style.maxDepth,this.vs.waveGain=this.style.wave??0}setStyle(e){this.style.id!==e&&(this.style=Hs[e],this.mats=Gs(this.style),this.applyStyleShapes(),this.vs.lastTick=-1,this.buildPrograms())}initGL(e){this.gl=e,this.relief.clear(),this.progSets.clear();const t=e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float");this.hdr=!!t,this.direct=!this.hdr,this.buildPrograms();const a=(r,c,l,f,u,d,m=e.UNSIGNED_BYTE)=>{const g=e.createTexture();return e.bindTexture(e.TEXTURE_2D,g),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,u?d?e.LINEAR_MIPMAP_LINEAR:e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,u?e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,l,r,c,0,f,m,null),d&&e.generateMipmap(e.TEXTURE_2D),g};e.pixelStorei(e.UNPACK_ALIGNMENT,1),this.fieldHalf=this.hdr,this.texField=this.fieldHalf?a(this.gw,this.gh,e.RGBA16F,e.RGBA,!0,!0,e.FLOAT):a(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texAttr=a(this.gw,this.gh,e.RGBA8,e.RGBA,!1,!1),this.texOcc=a(this.gw,this.gh,e.R8,e.RED,!0,!0),this.texCls=a(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texDyn=a(this.gw,this.gh,e.RG16F,e.RG,!0,!1,e.FLOAT),this.texPhys=a(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.texFlow=a(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.physZero=!1,this.cache=null,this.texValid=!1,this.cacheValid=!1,this.quad=e.createVertexArray(),e.bindVertexArray(this.quad);const s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.instBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.bufferData(e.ARRAY_BUFFER,this.instAB.byteLength,e.DYNAMIC_DRAW);const o=r=>{const c=e.createVertexArray();e.bindVertexArray(c);const l=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,r.pos,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);const f=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,r.nrm,e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,0,0);const u=e.createBuffer();return e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,u),e.bufferData(e.ELEMENT_ARRAY_BUFFER,r.idx,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.enableVertexAttribArray(2),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribDivisor(3,1),{vao:c,count:r.idx.length}};this.micro=Ws().map((r,c)=>Xs[c]?bo(r):r).map(o),this.micro8=Ws(!0).map(o),this.partVao=e.createVertexArray(),e.bindVertexArray(this.partVao);const n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.partBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.partBuf),e.bufferData(e.ARRAY_BUFFER,2e3*ut*4,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,ut*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,ut*4,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null),this.scene=null,this.syncFb=null,this.env8Tex=null,this.env8Fb=null,this.env8Prog=null,this.env8Key="",this.env8Progs.clear(),this.sky9Tex=null,this.sky9Fb=null,this.sky9Prog=null,this.sky9Key="",this.sky9Progs.clear(),this.ridge9Tex=null,this.ground9Tex=null,this.bnc8Tex=null,this.bnc8Fb=null,this.bnc8Prog=null,this.bnc8Dirty=!0,this.cell8Tex=null,this.bloomA=[],this.bloomB=[]}get physOn(){return this.dynamics&&(this.style.phys??0)>0}buildPrograms(){const e=this.gl,t=$s[this.style.id],a=this.useCache,s=this.physOn;this.dynBuilt=s,this.v7Built=this.v7,this.v7Shader=this.v7&&!this.off7.has("shader"),this.fx8Built=this.fx8,this.fx9Built=this.fx9,this.cacheValid=!1,this.texValid=!1;const o=(s?`#define DYN 1
`:"")+(this.v7Shader?`#define V7 1
`:"")+Ho(this.fx8)+(this.fx8&&this.hdr&&!this.off7.has("cell8")?`#define CELL8 1
`:""),n=o,r=o+Qs(this.fx9),c=d=>n?d.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+n):d,l=d=>r?d.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+r):d,f=`${t}|${a}|${this.direct}|${r}`,u=this.progSets.get(f);if(u){this.P=u;return}if(this.progSets.size>=4){const[d,m]=this.progSets.entries().next().value;if(this.progSets.delete(d),m!==this.P)for(const g of Object.values(m))e.deleteProgram(g.prog)}this.P={surface:Z(e,l(Lo(t,a)),l(Co(t,this.direct,a)),"surface"),cache:Z(e,ko,l(Fo(t)),"cache"),...a&&t===3?{shell:Z(e,l(Do),l(No),"shell")}:{},nano:Z(e,l(Bo),l(Uo),"nano"),spark:Z(e,ei,l(Io),"spark"),shard:Z(e,ei,l(Vo),"shard"),bg:Z(e,qe,c(ti),"bg"),bgFar:Z(e,l(zo),l(ti),"bg-far"),bright:Z(e,qe,l(Oo),"bright"),blur:Z(e,qe,l(qo),"blur"),comp:Z(e,qe,l($o),"composite")},this.progSets.set(f,this.P)}reliefMesh(e){const t=this.relief.get(e);if(t)return t;const a=this.gl,s=vo(-re,-re,this.gw+re,this.gh+re,e),o=a.createVertexArray();a.bindVertexArray(o);const n=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,n),a.bufferData(a.ARRAY_BUFFER,s.pos,a.STATIC_DRAW),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0);const r=a.createBuffer();a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,r),a.bufferData(a.ELEMENT_ARRAY_BUFFER,s.idx,a.STATIC_DRAW),a.bindVertexArray(null);const c={vao:o,count:s.idx.length,type:a.UNSIGNED_INT};return this.relief.set(e,c),c}get level(){return dt[this.quality.level]}resize(e,t,a,s=0,o=0,n=0,r=0){this.view.layout(e,t,a,s,o,n,r),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}freeT(e){if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.tex),e.depth&&t.deleteRenderbuffer(e.depth)}makeT(e,t,a){const s=this.gl,o=s.createTexture();s.bindTexture(s.TEXTURE_2D,o),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texImage2D(s.TEXTURE_2D,0,s.RGBA16F,e,t,0,s.RGBA,s.HALF_FLOAT,null);const n=s.createFramebuffer();s.bindFramebuffer(s.FRAMEBUFFER,n),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,o,0);let r=null;a&&(r=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,r),s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_COMPONENT24,e,t),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,r));const c=s.checkFramebufferStatus(s.FRAMEBUFFER)===s.FRAMEBUFFER_COMPLETE;s.bindFramebuffer(s.FRAMEBUFFER,null);const l={fb:n,tex:o,depth:r,w:e,h:t};return c?l:(this.freeT(l),null)}applyQuality(){const e=this.quality.level,t=this.v7&&!this.sub8?this.quality.scale:1,a=e+t*16+(this.sub8?64:0);if(a===this.levelApplied)return;this.levelApplied=a;const s=dt[e],o=this.view,n=(s.pixelRatio===0?o.dpr:Math.min(o.dpr,s.pixelRatio))*t,r=Math.max(1,Math.round(o.cssW*n)),c=Math.max(1,Math.round(o.cssH*n));if((this.canvas.width!==r||this.canvas.height!==c)&&(this.canvas.width=r,this.canvas.height=c),this.freeT(this.scene),this.bloomA.forEach(f=>this.freeT(f)),this.bloomB.forEach(f=>this.freeT(f)),this.scene=null,this.bloomA=[],this.bloomB=[],this.hdr)if(this.scene=this.makeT(r,c,!0),!this.scene)this.hdr=!1,this.direct=!0,this.buildPrograms();else for(const f of[2,4,8]){const u=this.makeT(Math.max(1,Math.round(r/f)),Math.max(1,Math.round(c/f)),!1),d=this.makeT(Math.max(1,Math.round(r/f)),Math.max(1,Math.round(c/f)),!1);u&&d&&(this.bloomA.push(u),this.bloomB.push(d))}this.v7&&this.cache!==null&&this.cachePer===s.cache&&this.useCache===(this.hdr&&this.cacheEnabled)||this.buildCache(s.cache),this.cachePer=s.cache,this.shards.cap=Math.min(this.shards.capacity,s.shards),this.sparks.cap=Math.min(this.sparks.capacity,s.sparks)}freeCache(){const e=this.cache;if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.a),t.deleteTexture(e.b),this.cache=null}buildCache(e){const t=this.gl;this.freeCache();let a=this.hdr&&this.cacheEnabled;if(a){const s=(this.gw+re*2)*e+1,o=(this.gh+re*2)*e+1,n=()=>{const f=t.createTexture();return t.bindTexture(t.TEXTURE_2D,f),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,s,o,0,t.RGBA,t.HALF_FLOAT,null),f},r=n(),c=n(),l=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,l),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,r,0),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT1,t.TEXTURE_2D,c,0),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),a=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),a?this.cache={fb:l,a:r,b:c,w:s,h:o}:(t.deleteFramebuffer(l),t.deleteTexture(r),t.deleteTexture(c))}this.cacheValid=!1,a!==this.useCache&&(this.useCache=a,this.buildPrograms())}diff7(e,t){const a=this.vs,s=this.prev7,o=this.gw,n=this.gw*this.gh,r=a.field,c=a.attr,l=a.cls,f=a.dyn,u=this.dyn6.phys,d=this.dyn6.flow,m=this.occ,g=this.tilesX,b=this.tileChg,v=this.physOn,x=this.style.id==="nano",y=this.style.id==="materials"&&(this.style.shell??0)>0;b.fill(0);let M=!1;const _=this.why7;_.field=_.cls=_.dyn=_.phys=_.occ=_.shell=_.touch=0;for(let w=0;w<n;w++){const E=w*4;let L=!1;if(r[E]!==s.field[E]||r[E+1]!==s.field[E+1]||r[E+3]!==s.field[E+3]?(L=!0,e.field=!0,_.field++):r[E+2]!==s.field[E+2]&&(e.field=!0),(l[E]!==s.cls[E]||l[E+1]!==s.cls[E+1]||l[E+2]!==s.cls[E+2]||l[E+3]!==s.cls[E+3])&&(L=!0,e.cls=!0,_.cls++),f[w*2]!==s.dyn[w*2]?(L=!0,e.dyn=!0,_.dyn++):f[w*2+1]!==s.dyn[w*2+1]&&(e.dyn=!0),!e.attr&&(c[E]!==s.attr[E]||c[E+1]!==s.attr[E+1]||c[E+2]!==s.attr[E+2]||c[E+3]!==s.attr[E+3])&&(e.attr=!0),v&&(u[E]!==s.phys[E]||u[E+1]!==s.phys[E+1]||u[E+3]!==s.phys[E+3]||d[E+3]!==s.flow[E+3]?(L=!0,e.phys=!0,_.phys++):(u[E+2]!==s.phys[E+2]||d[E]!==s.flow[E]||d[E+1]!==s.flow[E+1]||d[E+2]!==s.flow[E+2])&&(e.phys=!0)),t&&m[w]!==s.occ[w]&&(e.occ=!0,x&&(L=!0,_.occ++)),y&&l[E]>0&&(L=!0,_.shell++),L){M=!0;const N=w%o,F=w/o|0;b[(F+re>>4)*g+(N+re>>4)]=1}}const A=this.touch,T=this.prevTouch;if((A.s>0||T.s>0)&&(A.s!==T.s||A.x!==T.x||A.y!==T.y)){M=!0,_.touch=1;for(const w of[A,T]){const E=Math.max(0,Math.floor((w.x-Ot+re)/Ze)),L=Math.min(g-1,Math.floor((w.x+Ot+re)/Ze)),N=Math.max(0,Math.floor((w.y-Ot+re)/Ze)),F=Math.min(this.tilesY-1,Math.floor((w.y+Ot+re)/Ze));for(let D=N;D<=F;D++)for(let B=E;B<=L;B++)b[D*g+B]=1}}if(!M)return this.tileDirty.fill(0),!1;const S=this.tilesY,R=this.tileDirty;for(let w=0;w<S;w++)for(let E=0;E<g;E++){let L=0;for(let N=-1;N<=1&&!L;N++){const F=w+N;if(!(F<0||F>=S))for(let D=-1;D<=1;D++){const B=E+D;if(B>=0&&B<g&&b[F*g+B]){L=1;break}}}R[w*g+E]=L}return!0}keep7(e){const t=this.vs,a=this.prev7;a.field.set(t.field),a.attr.set(t.attr),a.cls.set(t.cls),a.dyn.set(t.dyn),this.physOn&&(a.phys.set(this.dyn6.phys),a.flow.set(this.dyn6.flow)),e&&a.occ.set(this.occ),this.prevTouch.x=this.touch.x,this.prevTouch.y=this.touch.y,this.prevTouch.s=this.touch.s}snap(){this.vs.lastTick=-1}setTouch(e,t,a){this.touch.on=a,a&&(this.touch.x=e,this.touch.y=t),this.vs.touch.on=a,a&&(this.vs.touch.x=e,this.vs.touch.y=t)}spawnEvents(e){const t=this.vs.events,a=this.style,s=this.level,o=Math.min(t.count,s.shards>500?140:60);for(let r=0;r<o;r++){const c=t.count<=o?r:Math.floor(r*t.count/o),l=t.x[c]+.5,f=t.y[c]+.5,u=t.mat[c],d=a.mats[u]?.albedo??[1,1,1],m=a.id==="materials";if(t.kind[c]===Ht){const g=e.temp[t.y[c]*e.w+t.x[c]]>.6;if(m&&u===p.CRYSTAL){for(let b=0;b<3;b++){const v=Math.random()*Math.PI*2,x=4+Math.random()*6;this.shards.spawn(l,f,1.4,Math.cos(v)*x,Math.sin(v)*x-2,4+Math.random()*5,.7+Math.random()*.7,.22+Math.random()*.2,d[0]*.8+.2,d[1]*.8+.2,d[2]*.8+.2,NaN,NaN,1)}this.sparks.spawn(l,f,1.8,0,0,0,.45,1.1,d[0],d[1],d[2],NaN,NaN,3,0)}else if(m&&u===p.REPLICATOR){const b=Math.random()*Math.PI*2,v=1.5+Math.random()*2.5;this.shards.spawn(l,f,1.2,Math.cos(b)*v,Math.sin(b)*v,2+Math.random()*2,.9+Math.random()*.7,.26+Math.random()*.18,d[0],d[1],d[2],NaN,NaN,2,.6),Math.random()<.6&&this.sparks.spawn(l,f,1.6,(Math.random()-.5)*2,(Math.random()-.5)*2,1+Math.random(),1.4+Math.random()*1.2,.18,.5,.95,.75,NaN,NaN,1,-.15)}else if(m&&u===p.MESH){for(let b=0;b<2;b++){const v=Math.random()*Math.PI*2,x=2+Math.random()*4;this.shards.spawn(l,f,1,Math.cos(v)*x,Math.sin(v)*x-1,2+Math.random()*3,.6+Math.random()*.6,.2,.5,.52,.6,NaN,NaN,3)}this.sparks.spawn(l,f,1.3,(Math.random()-.5)*4,(Math.random()-.5)*4,1.5,.6,.2,.55,.7,1,NaN,NaN,2,.1)}else{const b=u===p.REPLICATOR?1:2;for(let v=0;v<b;v++){const x=Math.random()*Math.PI*2,y=2+Math.random()*5;this.shards.spawn(l,f,1.2,Math.cos(x)*y,Math.sin(x)*y-2,3+Math.random()*5,.7+Math.random()*.8,.16+Math.random()*.18,d[0],d[1],d[2])}}g&&this.sparks.spawn(l,f,1.5,(Math.random()-.5)*6,-3-Math.random()*4,2+Math.random()*3,.5+Math.random()*.5,.35,1,.45,.12)}else if(t.kind[c]===ms){const g=Math.random()*Math.PI*2,b=2+Math.random()*2.5,v=m?u===p.CRYSTAL?3:u===p.REPLICATOR?1:u===p.MESH?2:0:0,x=v===2?b*1.8:b;this.sparks.spawn(l+Math.cos(g)*x,f+Math.sin(g)*x,2.5,0,0,0,.32,v===2?.25:.4,d[0]*.9+.2,d[1]*.9+.2,d[2]*.9+.2,l,f,v)}}const n=this.vs.field;for(let r=0;r<24;r++){const c=Math.random()*e.n|0;if(n[c*4+2]>170&&Math.random()<.5){const l=e.params.gx,f=e.params.gy;this.sparks.spawn(c%e.w+Math.random(),(c/e.w|0)+Math.random(),1+Math.random()*2,-l*3+(Math.random()-.5)*2,-f*3-Math.random()*3-(f===0?2:0),1+Math.random()*2,.8+Math.random()*.9,.22,1,.42+Math.random()*.2,.1)}}}spawnDebris(){const e=this.dyn6.debris,t=this.style;for(let a=0;a<e.count;a++){const s=e.mat[a],o=t.mats[s]?.albedo??[1,1,1],n=Math.random()*Math.PI*2,r=1.5+Math.random()*3;s===p.CRYSTAL?this.shards.spawn(e.x[a],e.y[a],1.6,Math.cos(n)*r,Math.sin(n)*r,3+Math.random()*4,.6+Math.random()*.6,.18+Math.random()*.14,o[0]*.8+.2,o[1]*.8+.2,o[2]*.8+.2,NaN,NaN,1):this.shards.spawn(e.x[a],e.y[a],1.4,Math.cos(n)*r,Math.sin(n)*r,2+Math.random()*3,.5+Math.random()*.5,.16,.5,.52,.6,NaN,NaN,3)}}packInstances(e){const t=this.vs,a=t.presence,s=t.visMat,o=this.gw,n=e.n,r=this.kindCount,c=this.style.id==="materials";r.fill(0);for(let g=0;g<n;g++){const b=s[g];if(b===0||a[g]<.02||c&&b!==p.MESH)continue;const v=ai[b];if(!(v<0)&&(r[v]++,b===p.MESH)){const y=g%o+1<o?e.type[g+1]:0,M=g+o<n?e.type[g+o]:0;(y===p.MESH||y===p.WALL)&&r[5]++,(M===p.MESH||M===p.WALL)&&r[5]++}}let l=0;for(let g=0;g<6;g++)this.kindOff[g]=l,l+=r[g];const f=this.kindOff.slice(),u=this.instF32,d=this.instU8,m=(g,b,v,x,y,M,_)=>{const A=f[g]++;u[A*5]=b,u[A*5+1]=v,u[A*5+2]=x,u[A*5+3]=y;const T=A*20+16;d[T]=_,d[T+1]=e.energy[M],d[T+2]=e.gene[M],d[T+3]=Math.min(255,e.temp[M]*255)|0};for(let g=0;g<n;g++){const b=s[g];if(b===0||a[g]<.02||c&&b!==p.MESH)continue;const v=ai[b];if(v<0)continue;const x=g%o,y=g/o|0;if(m(v,x,y,a[g],Go(g),g,b),b===p.MESH){const M=x+1<o?e.type[g+1]:0,_=g+o<n?e.type[g+o]:0;(M===p.MESH||M===p.WALL)&&m(5,x,y,a[g],0,g,b),(_===p.MESH||_===p.WALL)&&m(5,x,y,a[g],-Math.PI/2,g,b)}}return l}organicRows(){const e=this.vs.cls,t=this.gw;let a=!1,s=-1,o=-1;for(let n=0;n<e.length;n+=4){const r=e[n];if(r>0){const c=(n>>2)/t|0;s<0&&(s=c),o=c,r>40&&(a=!0)}}return a?[s,o]:null}bindCommon(e){const t=this.gl,a=e.u,s=this.style,o=this.level;if(t.useProgram(e.prog),t.uniformMatrix4fv(a.u_viewProj,!1,this.view.viewProj),t.uniform2f(a.u_grid,this.gw,this.gh),t.uniform1f(a.u_maxDepth,s.maxDepth),t.uniform4fv(a.u_iso,s.iso),t.uniform4f(a.u_touch,this.touch.x,this.touch.y,this.touch.s,3.5),t.uniform1f(a.u_time,this.time),t.uniform3fv(a.u_eye,this.view.eye),t.uniform3fv(a.u_lightDir,s.light.dir),t.uniform3fv(a.u_lightCol,s.light.color),this.fx8){if(this.setFx8(a),a.u_env8&&this.env8Tex){const r=si(s.light.dir);t.uniformMatrix3fv(a.u_key8,!1,r.key),t.uniformMatrix3fv(a.u_rim8,!1,r.rim),t.activeTexture(t.TEXTURE9),t.bindTexture(t.TEXTURE_CUBE_MAP,this.env8Tex),t.uniform1i(a.u_env8,9)}this.fx9&W.skyEnv&&this.setSky9(a),a.u_bounce8&&this.bnc8Tex&&(t.activeTexture(t.TEXTURE10),t.bindTexture(t.TEXTURE_2D,this.bnc8Tex),t.uniform1i(a.u_bounce8,10)),a.u_cell8&&(this.cell8Tex||this.bakeCell8(),t.activeTexture(t.TEXTURE11),t.bindTexture(t.TEXTURE_2D,this.cell8Tex),t.uniform1i(a.u_cell8,11))}t.uniform1f(a.u_detail,o.detail),t.uniform1i(a.u_shadowSteps,o.shadowSteps),t.uniform4fv(a.u_mA,this.mats.A),t.uniform4fv(a.u_mB,this.mats.B),t.uniform3fv(a.u_mE,this.mats.E),t.uniform4fv(a.u_plate,s.plate),t.uniform1i(a.u_direct,this.direct?1:0),t.uniform1f(a.u_heatView,this.heatView?1:0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texField),t.uniform1i(a.u_field,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.texAttr),t.uniform1i(a.u_attr,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.texOcc),t.uniform1i(a.u_occ,2),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.texCls),t.uniform1i(a.u_cls,3),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,this.texDyn),t.uniform1i(a.u_dyn,4),a.u_phys&&(t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,this.texPhys),t.uniform1i(a.u_phys,7)),a.u_flow&&(t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,this.texFlow),t.uniform1i(a.u_flow,8)),t.uniform1f(a.u_wave,s.wave??0),t.uniform1f(a.u_shell,s.shell??0);const n=.5/o.cache;t.uniform4f(a.u_cacheRect,-re-n,-re-n,this.gw+re+n,this.gh+re+n),this.cache&&a.u_cacheA&&(t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,this.cache.a),t.uniform1i(a.u_cacheA,5),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,this.cache.b),t.uniform1i(a.u_cacheB,6))}draw(e,t,a){const s=this.gl;if(this.lost||s.isContextLost())return;const o=performance.now();this.gpuT?.frameStart(),this.dbgUpBytes=0,this.dbgPhysUp=!1;let n=this.mark("pre",o);this.applyQuality();const r=this.level,c=Math.min(Math.max(a,0),100)/1e3;this.time=(this.time+c)%3600,this.touch.s+=((this.touch.on?1:0)-this.touch.s)*(1-Math.exp(-c*14));const l=this.vs.update(e,Math.min(a,100));if(l?(this.shards.clear(),this.sparks.clear()):this.spawnEvents(e),this.quality.fine!==this.v7&&(this.quality.fine=this.v7,this.quality.scaleIdx=0),this.quality.v8=this.v7&&this.fx8!==0&&!this.off7.has("ng8"),(this.physOn!==this.dynBuilt||this.v7!==this.v7Built||(this.v7&&!this.off7.has("shader"))!==this.v7Shader||this.fx8!==this.fx8Built||this.fx9!==this.fx9Built)&&this.buildPrograms(),(this.fx9&(W.sky|W.terrain))===(W.sky|W.terrain)&&this.bakeTerrain9(),this.fx8&Te.env&&this.bakeEnv8(),this.fx9&W.sky&&this.bakeSky9(),this.physOn){const V=performance.now();this.dyn6.update(e,this.vs,Math.min(a,100),l,this.vs.touch),this.spawnDebris(),this.dyn6.idle&&this.physZero||(s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,this.texPhys),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.dyn6.phys),s.bindTexture(s.TEXTURE_2D,this.texFlow),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.dyn6.flow),this.physZero=this.dyn6.idle,this.dbgPhysUp=!0),this.physMs=this.physMs*.9+(performance.now()-V)*.1}const f=this.vs.presence,u=this.style.id==="nano"||this.style.id==="materials";if(this.style.id==="nano")for(let V=0;V<this.occ.length;V++)this.occ[V]=f[V]*255|0;else if(u){const V=this.vs.visMat;for(let P=0;P<this.occ.length;P++)this.occ[P]=V[P]===p.MESH?f[P]*255|0:0}const d=u,m={field:!0,attr:!0,cls:!0,dyn:!0,phys:!0,occ:!0};let g=!0,b=!0;this.v7&&(this.texValid&&this.cacheValid&&!l&&(m.field=m.attr=m.cls=m.dyn=m.phys=m.occ=!1,b=this.diff7(m,d),g=!1,this.ebrPlan(a),b=this.b2aPlan(b)||b),(!this.cacheValid||l)&&(g=!0,b=!0),l&&(this.ebrOn=!1,this.ebrBusyRun=0,this.ebrCalmRun=0),(!this.texValid||l)&&(m.field=m.attr=m.cls=m.dyn=m.occ=!0),this.off7.has("tiles")&&(g=!0,b=!0),this.skip.has("cache")&&this.cacheValid&&!l&&(g=!1,b=!1),this.off7.has("uploads")&&(m.field=m.attr=m.cls=m.dyn=m.phys=m.occ=!0)),s.activeTexture(s.TEXTURE0);let v=0;if(m.field){if(s.bindTexture(s.TEXTURE_2D,this.texField),this.fieldHalf){const V=this.vs.field,P=this.fieldF;for(let Y=0;Y<V.length;Y++)P[Y]=V[Y]*(1/255);s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.FLOAT,this.fieldF)}else s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.field);s.generateMipmap(s.TEXTURE_2D)}else v++;m.attr?(s.bindTexture(s.TEXTURE_2D,this.texAttr),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.attr)):v++,m.cls?(s.bindTexture(s.TEXTURE_2D,this.texCls),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.cls),s.generateMipmap(s.TEXTURE_2D)):v++,m.dyn?(s.bindTexture(s.TEXTURE_2D,this.texDyn),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RG,s.FLOAT,this.vs.dyn)):v++,d&&(m.occ?(s.bindTexture(s.TEXTURE_2D,this.texOcc),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RED,s.UNSIGNED_BYTE,this.occ),s.generateMipmap(s.TEXTURE_2D)):v++),this.uploadsSkipped=v,(m.field||m.cls)&&(this.bnc8Dirty=!0);{const V=this.gw*this.gh;let P=0;m.field&&(P+=V*(this.fieldHalf?16:4)),m.attr&&(P+=V*4),m.cls&&(P+=V*4),m.dyn&&(P+=V*8),d&&m.occ&&(P+=V),this.dbgPhysUp&&(P+=V*8),this.dbgUpBytes=P}this.v7&&(this.keep7(d),this.texValid=!0);let x=0;d&&(x=this.packInstances(e),s.bindBuffer(s.ARRAY_BUFFER,this.instBuf),s.bufferSubData(s.ARRAY_BUFFER,0,this.instU8,0,x*20),this.dbgUpBytes+=x*20),this.instCount=x,this.shards.step(c,e.params.gx,e.params.gy,14,1.2),this.sparks.step(c,e.params.gx,e.params.gy,2,1.8);const y=this.shards.pack(!1),M=this.sparks.pack(!0);this.uploadMs=performance.now()-o,n=this.mark("upload",n);let _=0;const A=this.view;A.update();const T=A.viewM,S=[T[0],T[4],T[8]],R=[T[1],T[5],T[9]],w=this.v7&&!this.off7.has("b1");if(this.cache&&this.useCache){const V=this.cache;s.bindFramebuffer(s.FRAMEBUFFER,V.fb),s.viewport(0,0,V.w,V.h),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.activeTexture(s.TEXTURE5),s.bindTexture(s.TEXTURE_2D,null),s.activeTexture(s.TEXTURE6),s.bindTexture(s.TEXTURE_2D,null);const P=this.P.cache;if(this.why7.full=!this.v7||g?1:0,this.why7.tiles=0,!this.v7||g)this.b2aCarry.fill(0),this.why7.b2a=0,w&&s.clear(s.COLOR_BUFFER_BIT),s.useProgram(P.prog),this.bindCommon(P),s.bindVertexArray(this.quad),s.drawArrays(s.TRIANGLE_STRIP,0,4),_++,this.cacheShare=this.cacheShare*.9+.1;else if(b){s.useProgram(P.prog),this.bindCommon(P),s.bindVertexArray(this.quad),s.enable(s.SCISSOR_TEST);const Y=r.cache,$=this.tilesX,H=this.tilesY,z=this.tileDirty,K=(G,ge,fe)=>G>=fe?ge:G*Ze*Y;let ae=0;for(let G=0;G<H;G++){let ge=0;for(;ge<$;){if(!z[G*$+ge]){ge++;continue}let fe=ge;for(;fe+1<$&&z[G*$+fe+1];)fe++;let Fe=G;const te=U=>{for(let X=ge;X<=fe;X++)if(!z[U*$+X])return!1;return(ge===0||!z[U*$+ge-1])&&(fe===$-1||!z[U*$+fe+1])};for(;Fe+1<H&&te(Fe+1);)Fe++;const ee=K(ge,V.w,$),O=K(fe+1,V.w,$),q=K(G,V.h,H),Q=K(Fe+1,V.h,H);s.scissor(ee,q,O-ee,Q-q),s.drawArrays(s.TRIANGLE_STRIP,0,4),_++;for(let U=G;U<=Fe;U++)for(let X=ge;X<=fe;X++)z[U*$+X]=0,ae++;ge=fe+1}}s.disable(s.SCISSOR_TEST),this.cacheShare=this.cacheShare*.9+ae/($*H)*.1,this.why7.tiles=ae}else this.cacheShare*=.9;this.cacheValid=!0,n=this.mark("cache",n)}this.fx8&Te.bounce&&!this.shed8&&(this.bnc8Dirty||this.bake8Always||!this.bnc8Tex)&&(this.bakeBounce8(),_++,n=this.mark("bake8",n));const E=this.scene;s.bindFramebuffer(s.FRAMEBUFFER,E?E.fb:null);const L=this.v7?this.quality.scale:1,N=E&&this.sub8?this.ebrOn?Math.min(L,this.ebrScale):L:E&&this.ebrOn?Math.min(1,this.ebrScale/L):1,F=E?Math.max(1,Math.round(E.w*N)):this.canvas.width,D=E?Math.max(1,Math.round(E.h*N)):this.canvas.height;this.sceneFrac=N,this.why7.ebr=N<1?1:0,s.viewport(0,0,F,D),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.depthMask(!0),s.clear(w?s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT:s.DEPTH_BUFFER_BIT);let B=_,le=0;const C=this.v7,j=this.forceDensity!==void 0&&this.fx8!==0?this.forceDensity:r.density;this.meshPer8=j;const I=this.reliefMesh(j),J=V=>{const P=V?this.P.bgFar:this.P.bg;s.useProgram(P.prog),s.uniform1i(P.u.u_style,$s[this.style.id]),s.uniform1i(P.u.u_direct,this.direct?1:0),this.fx8&&this.setFx8(P.u),V&&this.fx9&W.sky&&this.sky9Tex&&(this.ter9Detail=!(this.ebrOn&&!this.off7.has("shed9")),this.setSky9(P.u),s.uniformMatrix4fv(P.u.u_inv9,!1,A.inv),s.uniform3fv(P.u.u_eye9,A.eye),s.activeTexture(s.TEXTURE12),s.bindTexture(s.TEXTURE_CUBE_MAP,this.sky9Tex),s.uniform1i(P.u.u_sky9,12)),s.bindVertexArray(this.quad),s.drawArrays(s.TRIANGLE_STRIP,0,4),B++},ye=()=>{if(!(d&&x>0)||this.skip.has("micro"))return;const V=this.P.nano;this.bindCommon(V);for(let P=0;P<6;P++){const Y=this.kindCount[P];if(!Y)continue;const H=this.style.id==="materials"&&(P===2||P===5)&&(r.detail<1||Y>2500)?P===2?6:7:P,z=this.fx8!==0&&!this.off7.has("hull8"),K=(z?this.micro8:this.micro)[H];C&&(z?xo:Xs)[H]&&!this.off7.has("cull")&&!this.off7.has("cull"+H)?s.enable(s.CULL_FACE):s.disable(s.CULL_FACE),s.bindVertexArray(K.vao),s.bindBuffer(s.ARRAY_BUFFER,this.instBuf);const ae=this.kindOff[P]*20;s.vertexAttribPointer(2,4,s.FLOAT,!1,20,ae),s.vertexAttribPointer(3,4,s.UNSIGNED_BYTE,!0,20,ae+16),s.uniform1i(V.u.u_kind,P),s.uniform1f(V.u.u_zBase,this.style.id==="materials"?.55:0),s.uniform1i(V.u.u_v5,this.style.id==="materials"?1:0),s.drawElementsInstanced(s.TRIANGLES,K.count,s.UNSIGNED_SHORT,0,Y),B++,le+=K.count/3*Y}s.disable(s.CULL_FACE)},ie=()=>{this.bindCommon(this.P.surface),s.bindVertexArray(I.vao),this.skip.has("surface")||s.drawElements(s.TRIANGLES,I.count,I.type,0),B++,le+=I.count/3};!C||this.off7.has("order")?(J(!1),s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),ie(),n=this.mark("surface",n),ye()):(s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),ye(),n=this.mark("micro",n),s.depthFunc(s.LESS),ie(),s.depthFunc(s.LEQUAL),s.depthMask(!1),J(!0),s.depthMask(!0),n=this.mark("surface",n));const De=this.P.shell,Ne=De&&r.detail>0&&(this.style.shell??0)>0?this.organicRows():null;if(De&&Ne&&!this.skip.has("shell")){if(this.bindCommon(De),s.bindVertexArray(I.vao),s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.depthMask(!1),!C||this.off7.has("shellrows"))s.drawElements(s.TRIANGLES,I.count,I.type,0);else{const V=j,P=(this.gw+re*2)*V,Y=(this.gh+re*2)*V,$=Math.max(0,Math.floor((Ne[0]-10+re)*V)),H=Math.min(Y,Math.ceil((Ne[1]+11+re)*V));H>$&&s.drawElements(s.TRIANGLES,(H-$)*P*6,I.type,$*P*6*4)}s.depthMask(!0),s.disable(s.BLEND),B++,le+=I.count/3}if(C?n=this.mark("shell",n):n=this.mark("micro",n),y+M>0&&!this.skip.has("particles")){s.bindVertexArray(this.partVao),s.bindBuffer(s.ARRAY_BUFFER,this.partBuf);const V=(P,Y,$)=>{s.bufferSubData(s.ARRAY_BUFFER,0,P.out,0,Y*ut),s.useProgram($.prog),s.uniformMatrix4fv($.u.u_viewProj,!1,A.viewProj),s.uniform3fv($.u.u_camR,S),s.uniform3fv($.u.u_camU,R),s.uniform3fv($.u.u_eye,A.eye),s.uniform3fv($.u.u_lightDir,this.style.light.dir),s.uniform3fv($.u.u_lightCol,this.style.light.color),s.uniform1i($.u.u_direct,this.direct?1:0),this.fx8&&this.setFx8($.u),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,Y),B++,le+=Y*2};y&&(s.enable(s.BLEND),s.blendFunc(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA),V(this.shards,y,this.P.shard)),M&&(s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE),s.depthMask(!1),V(this.sparks,M,this.P.spark),s.depthMask(!0)),s.disable(s.BLEND)}if(s.disable(s.DEPTH_TEST),n=this.mark("particles",n),E&&w&&E.depth&&s.invalidateFramebuffer(s.FRAMEBUFFER,[s.DEPTH_ATTACHMENT]),E){const V=r.bloom&&this.bloomA.length===3&&!this.skip.has("bloom");if(s.bindVertexArray(this.quad),V){const Y=(G,ge,fe,Fe)=>{s.bindFramebuffer(s.FRAMEBUFFER,fe.fb),s.viewport(0,0,fe.w,fe.h),w&&s.clear(s.COLOR_BUFFER_BIT),s.useProgram(G.prog),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,ge),s.uniform1i(G.u.u_src,0),Fe(G.u),s.drawArrays(s.TRIANGLE_STRIP,0,4),B++},[$,H,z]=this.bloomA,[,K,ae]=this.bloomB;Y(this.P.bright,E.tex,$,G=>{s.uniform2f(G.u_texel,.5/E.w,.5/E.h),s.uniform4f(G.u_sub,F/E.w,D/E.h,(F-.5)/E.w,(D-.5)/E.h)}),Y(this.P.blur,$.tex,H,G=>s.uniform2f(G.u_dir,1/$.w,0)),Y(this.P.blur,H.tex,K,G=>s.uniform2f(G.u_dir,1/H.w,0)),Y(this.P.blur,K.tex,H,G=>s.uniform2f(G.u_dir,0,1/H.h)),Y(this.P.blur,H.tex,z,G=>s.uniform2f(G.u_dir,1/H.w,0)),Y(this.P.blur,z.tex,ae,G=>s.uniform2f(G.u_dir,0,1/z.h)),Y(this.P.blur,ae.tex,z,G=>s.uniform2f(G.u_dir,2/z.w,0)),Y(this.P.blur,z.tex,ae,G=>s.uniform2f(G.u_dir,0,2/z.h))}s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,this.canvas.width,this.canvas.height),w&&(s.depthMask(!0),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT));const P=this.P.comp;if(s.useProgram(P.prog),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,E.tex),s.uniform1i(P.u.u_scene,0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,V?this.bloomA[1].tex:E.tex),s.uniform1i(P.u.u_bloom1,1),s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,V?this.bloomB[2].tex:E.tex),s.uniform1i(P.u.u_bloom2,2),s.uniform1f(P.u.u_bloom,V?this.style.bloom:0),s.uniform1f(P.u.u_exposure,this.style.exposure),s.uniform4f(P.u.u_sub,F/E.w,D/E.h,(F-.5)/E.w,(D-.5)/E.h),this.fx8&&this.setFx8(P.u),this.fx8&Te.haze){const Y=this.style.light.dir,$=400,H=A.viewProj,z=this.gw/2+Y[0]*$,K=-this.gh/2+Y[1]*$,ae=Y[2]*$,G=H[0]*z+H[4]*K+H[8]*ae+H[12],ge=H[1]*z+H[5]*K+H[9]*ae+H[13],fe=H[3]*z+H[7]*K+H[11]*ae+H[15];fe>.001?s.uniform3f(P.u.u_sun,G/fe*.5+.5,ge/fe*.5+.5,1):s.uniform3f(P.u.u_sun,.5,1.5,.5)}s.drawArrays(s.TRIANGLE_STRIP,0,4),w&&s.invalidateFramebuffer(s.FRAMEBUFFER,[s.DEPTH]),B++}s.bindVertexArray(null),n=this.mark("post",n),this.gpuT?.frameEnd(),this.drawCalls=B,this.tris=Math.round(le),this.frameMs=performance.now()-o}ebrPlan(e){const t=this.tileDirty,a=t.length;let s=0;for(let c=0;c<a;c++)s+=t[c];const o=this.v7&&!this.off7.has("ebr"),n=o&&!this.why7.touch&&s>=a*ii;n&&(this.ebrBusyN++,e>=25&&e<=250&&(this.ebrMisses.push(this.ebrBusyN),this.ebrMisses.length>3&&this.ebrMisses.shift(),this.ebrMisses.length===3&&this.ebrBusyN-this.ebrMisses[0]<120&&(this.ebrArmed=!0)));const r=this.ebrArmed||this.off7.has("ebrarm");n&&r?(this.ebrBusyRun++,this.ebrCalmRun=0):n||(this.ebrCalmRun++,this.ebrBusyRun=0),!this.ebrOn&&r&&this.ebrBusyRun>=this.ebrIn?this.ebrOn=!0:this.ebrOn&&this.ebrCalmRun>=this.ebrOut&&(this.ebrOn=!1),o||(this.ebrOn=!1)}get ebrMissCount(){return this.ebrMisses.length}b2aPlan(e){const t=this.tileDirty,a=this.b2aCarry,s=t.length;let o=!1;for(let l=0;l<s;l++)a[l]&&(t[l]=1,o=!0);if(!e&&!o)return!1;this.b2aParity^=1;let n=0;for(let l=0;l<s;l++)n+=t[l];const r=this.v7&&!this.off7.has("b2a")&&!this.why7.touch&&n>=s*ii;this.why7.b2a=r?1:0;const c=this.tilesX;for(let l=0;l<s;l++){const f=r&&t[l]===1&&((l/c|0)&1)===this.b2aParity;a[l]=f?1:0,f&&(t[l]=0)}return!0}invalidate7(){this.cacheValid=!1,this.texValid=!1}bakeEnv8(){const e=this.gl,t=this.style,a=(this.fx9&W.skyEnv)!==0,s=a&&(this.fx9&W.terrain)!==0,o=`${t.light.dir.join()}|${t.light.color.join()}|${this.s8[0]}`+(a?`|sky${this.skyLook}|${this.s9[0]}`:"")+(s?`|ter${this.s9[1]}|${this.fx9&W.ground}`:"");if(o===this.env8Key&&this.env8Tex)return;const n=a?Qs(W.sky|W.skyEnv|(s?W.terrain|this.fx9&W.ground:0)):"";let r=this.env8Progs.get(n);r||(r=Z(e,qe,n?Js.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+n):Js,"env8-bake"),this.env8Progs.set(n,r)),this.env8Prog=r,this.env8Tex||(this.env8Tex=e.createTexture(),e.bindTexture(e.TEXTURE_CUBE_MAP,this.env8Tex),e.texStorage2D(e.TEXTURE_CUBE_MAP,6,e.RGBA8,128,128),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.env8Fb=e.createFramebuffer()),this.env8Key=o;const c=this.env8Prog,l=c.u,f=si(t.light.dir);e.useProgram(c.prog),e.uniform3fv(l.u_lightCol,t.light.color),e.uniformMatrix3fv(l.u_key8,!1,f.key),e.uniformMatrix3fv(l.u_rim8,!1,f.rim),this.setFx8(l),a&&this.setSky9(l),e.bindFramebuffer(e.FRAMEBUFFER,this.env8Fb),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.bindVertexArray(this.quad);for(let u=0;u<6;u++){const d=128>>u;e.viewport(0,0,d,d),e.uniform1f(l.u_size,d),e.uniform1f(l.u_rough,u/5*(u/5));for(let m=0;m<6;m++)e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+m,this.env8Tex,u),e.uniform1i(l.u_face,m),e.drawArrays(e.TRIANGLE_STRIP,0,4)}e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null)}bakeSky9(){const e=this.gl,t=this.style,a=(this.fx9&W.terrain)!==0,s=`${t.light.dir.join()}|${t.light.color.join()}|${this.skyLook}`+(a?`|ter${this.s9[1]}|${this.fx9&W.ground}`:"");if(s===this.sky9Key&&this.sky9Tex)return;const o=a?`#define V9_TERRAIN 1
`+(this.fx9&W.ground?`#define V9_GROUND 1
`:""):"";let n=this.sky9Progs.get(o);n||(n=Z(e,qe,o?Zs.replace(`precision highp float;
`,`precision highp float;
`+o):Zs,"sky9-bake"),this.sky9Progs.set(o,n)),this.sky9Prog=n,this.sky9Tex||(this.sky9Tex=e.createTexture(),e.bindTexture(e.TEXTURE_CUBE_MAP,this.sky9Tex),e.texStorage2D(e.TEXTURE_CUBE_MAP,1,e.RGBA8,128,128),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.sky9Fb=e.createFramebuffer()),this.sky9Key=s;const r=this.sky9Prog,c=r.u;e.useProgram(r.prog),this.setSky9(c),e.bindFramebuffer(e.FRAMEBUFFER,this.sky9Fb),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.bindVertexArray(this.quad),e.viewport(0,0,128,128),e.uniform1f(c.u_size,128);for(let l=0;l<6;l++)e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+l,this.sky9Tex,0),e.uniform1i(c.u_face,l),e.drawArrays(e.TRIANGLE_STRIP,0,4);e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),this.sky9Bakes++}bakeTerrain9(){if(this.ridge9Tex&&this.ground9Tex)return;const e=this.gl,t=Z(e,qe,To,"terrain9-bake"),a=e.createFramebuffer(),s=(o,n,r,c,l)=>{const f=e.createTexture();return e.bindTexture(e.TEXTURE_2D,f),e.texStorage2D(e.TEXTURE_2D,r,e.RGBA8,o,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,r>1?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,c),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,l),f};this.ridge9Tex=s(2048,1,1,e.REPEAT,e.CLAMP_TO_EDGE),this.ground9Tex=s(512,512,10,e.REPEAT,e.REPEAT),e.useProgram(t.prog),e.bindFramebuffer(e.FRAMEBUFFER,a),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.bindVertexArray(this.quad);for(const[o,n,r,c]of[[0,this.ridge9Tex,2048,1],[1,this.ground9Tex,512,512]])e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.viewport(0,0,r,c),e.uniform1i(t.u.u_mode,o),e.uniform2f(t.u.u_size,r,c),e.drawArrays(e.TRIANGLE_STRIP,0,4);e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,this.ground9Tex),e.generateMipmap(e.TEXTURE_2D),e.deleteFramebuffer(a),e.deleteProgram(t.prog),this.ter9Bakes++}bakeBounce8(){const e=this.gl;this.bnc8Prog||(this.bnc8Prog=Z(e,qe,Ro,"bounce8-bake")),this.bnc8Tex||(this.bnc8Tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.bnc8Tex),e.texStorage2D(e.TEXTURE_2D,1,this.hdr?e.RGBA16F:e.RGBA8,this.gw*this.bnc8Res,this.gh*this.bnc8Res),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.bnc8Fb=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.bnc8Fb),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.bnc8Tex,0));const t=this.bnc8Prog,a=t.u;e.useProgram(t.prog),e.bindFramebuffer(e.FRAMEBUFFER,this.bnc8Fb),e.viewport(0,0,this.gw*this.bnc8Res,this.gh*this.bnc8Res),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.uniform2f(a.u_grid,this.gw*this.bnc8Res,this.gh*this.bnc8Res),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.texField),e.uniform1i(a.u_field,0),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,this.texCls),e.uniform1i(a.u_cls,3),e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),this.bnc8Dirty=!1,this.bnc8Bakes++}bakeCell8(){const e=this.gl,t=Math.ceil((this.gw+re*2)*.62)+34,a=Math.ceil((this.gh+re*2)*.62)+34,s=Z(e,qe,Mo,"cell8-bake"),o=!!e.getExtension("EXT_color_buffer_float");this.cell8Tex=e.createTexture(),e.activeTexture(e.TEXTURE11),e.bindTexture(e.TEXTURE_2D,this.cell8Tex),e.texStorage2D(e.TEXTURE_2D,1,o?e.RG32F:e.RG16F,t,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST);const n=e.createFramebuffer(),r=e.getParameter(e.FRAMEBUFFER_BINDING),c=e.getParameter(e.VIEWPORT),l=e.getParameter(e.CURRENT_PROGRAM);e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.cell8Tex,0),e.useProgram(s.prog),e.viewport(0,0,t,a);const f=e.isEnabled(e.BLEND),u=e.isEnabled(e.DEPTH_TEST),d=e.isEnabled(e.SCISSOR_TEST);e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST);const m=e.getParameter(e.VERTEX_ARRAY_BINDING);e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindVertexArray(m),f&&e.enable(e.BLEND),u&&e.enable(e.DEPTH_TEST),d&&e.enable(e.SCISSOR_TEST),e.bindFramebuffer(e.FRAMEBUFFER,r),e.viewport(c[0],c[1],c[2],c[3]),e.useProgram(l),e.deleteFramebuffer(n),e.deleteProgram(s.prog),this.cell8Bakes++}readCache(){const e=this.cache;if(!e||!this.useCache)return null;const t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,e.fb);const a=[];for(const s of[t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]){t.readBuffer(s);const o=new Float32Array(e.w*e.h*4);t.readPixels(0,0,e.w,e.h,t.RGBA,t.FLOAT,o),a.push(o)}return t.readBuffer(t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.FRAMEBUFFER,null),a}readFrame(){const e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null);const t=new Uint8Array(this.canvas.width*this.canvas.height*4);return e.readPixels(0,0,this.canvas.width,this.canvas.height,e.RGBA,e.UNSIGNED_BYTE,t),t}stats(){return{renderer:"engine",engine:this.v7?"v7":"v6",fx8:this.fx8,shed8:this.shed8,v7:this.v7,cacheShare:+this.cacheShare.toFixed(3),uploadsSkipped:this.uploadsSkipped,dynamics:this.physOn,physMs:+this.physMs.toFixed(2),style:this.style.id,quality:this.level.name,qualityMode:this.quality.mode,qualityScale:this.v7?this.quality.scale:1,thermalHold:this.quality.thermal,buffer:[this.canvas.width,this.canvas.height],hdr:this.hdr,draws:this.drawCalls,triangles:this.tris,instances:this.instCount,shards:this.shards.count,sparks:this.sparks.count,cpuMs:Math.round(this.frameMs*100)/100,uploadMs:Math.round(this.uploadMs*100)/100,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}class Ii{constructor(e,t){h(this,"ext");h(this,"open",null);h(this,"frame",[]);h(this,"pending",[]);h(this,"free",[]);h(this,"ms",{});h(this,"total",0);h(this,"frames",0);h(this,"disjoint",0);h(this,"winSum",0);h(this,"winN",0);this.gl=e,this.ext=t}resetWindow(){this.winSum=0,this.winN=0}static create(e){const t=e.getExtension("EXT_disjoint_timer_query_webgl2");return t?new Ii(e,t):null}q(){return this.free.pop()??this.gl.createQuery()}frameStart(){this.poll(),this.frame=[],this.begin("pre")}begin(e){if(this.pending.length>6){this.open=null;return}const t=this.q();this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT,t),this.open={name:e,q:t}}lap(e){this.open&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.frame.push({name:e,q:this.open.q}),this.begin("next"))}frameEnd(){this.open&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.frame.push({name:"tail",q:this.open.q}),this.open=null),this.frame.length&&this.pending.push(this.frame),this.frame=[]}poll(){const e=this.gl;for(;this.pending.length;){const t=this.pending[0];if(!e.getQueryParameter(t[t.length-1].q,e.QUERY_RESULT_AVAILABLE))break;this.pending.shift();const a=e.getParameter(this.ext.GPU_DISJOINT_EXT);a&&this.disjoint++;const s={};let o=0;for(const{name:n,q:r}of t){const c=e.getQueryParameter(r,e.QUERY_RESULT);this.free.push(r),!a&&(s[n]=(s[n]??0)+c/1e6,o+=c/1e6)}if(!a){for(const n of Object.keys(s))this.ms[n]=(this.ms[n]??s[n])*.9+s[n]*.1;this.total=this.frames?this.total*.9+o*.1:o,this.frames++,this.winSum+=o,this.winN++}}}}function Xo(i,e){if(!i.length)return NaN;const t=[...i].sort((s,o)=>s-o),a=Math.min(t.length-1,Math.max(0,Math.ceil(e*t.length)-1));return t[a]}const Wo="morph",Gt="saves";function jo(){return new Promise((i,e)=>{const t=indexedDB.open(Wo,1);t.onupgradeneeded=()=>{t.result.objectStoreNames.contains(Gt)||t.result.createObjectStore(Gt,{keyPath:"id"})},t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error??new Error("IndexedDB unavailable"))})}async function Kt(i,e){const t=await jo();try{return await new Promise((a,s)=>{const o=t.transaction(Gt,i),n=e(o.objectStore(Gt));o.oncomplete=()=>a(n.result),o.onerror=()=>s(o.error??new Error("Storage error")),o.onabort=()=>s(o.error??new Error("Storage aborted (quota?)"))})}finally{t.close()}}const oi=i=>Kt("readwrite",e=>e.put(i)).then(()=>{}),Ko=i=>Kt("readonly",e=>e.get(i)),Qo=i=>Kt("readwrite",e=>e.delete(i)).then(()=>{});async function Zo(){return(await Kt("readonly",e=>e.getAll())??[]).map(({bytes:e,...t})=>({...t,size:e.byteLength})).sort((e,t)=>t.createdAt.localeCompare(e.createdAt))}async function Jo(){try{return await navigator.storage?.persist?.()??!1}catch{return!1}}const ke=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`,$e={zoomOut:ke('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6"/>'),expand:ke('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),collapse:ke('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),draw:ke('<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16l-1 4z"/>'),erase:ke('<path d="M7 21h10M5 15l7-7 6 6-5 5H9z"/><path d="M12 8l3-3 6 6-3 3"/>'),cut:ke('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>'),heat:ke('<path d="M12 22a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-3-2 2-3 4-3 7a6 6 0 0 0 6 6z"/>'),cool:ke('<path d="M12 2v20M4.9 6l14.2 12M19.1 6L4.9 18M9 4l3 2 3-2M9 20l3-2 3 2"/>'),push:ke('<path d="M5 12h14M13 6l6 6-6 6"/>'),play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l13-7.5z"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',step:ke('<path d="M6 5v14l9-7zM18 5v14"/>'),reset:ke('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),menu:ke('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>')},os=1e3/60,ni=16,en=3e3,tn=2e4,Dt=typeof location<"u"&&/^\/morph\/(index\.html)?$/.test(location.pathname)?"morph.main.":typeof location<"u"&&/^\/morph\/v9\//.test(location.pathname)?"morph.v9p.":"morph.",ri=Dt+"v8.sustain",ci=Dt+"v8.touch",li=20;function hi(i,e){const t=c=>c>0?c.toFixed(1):"n/a",a=[...new Set(i.cells.map(c=>c.name))],s=i.cells.reduce((c,l)=>Math.max(c,l.round),0),o=i.done?"completed":i.stopped?`stopped early by the Stop button after ${i.cells.length} scene-minutes`:`did not finish: the page stopped after ${i.cells.length} of ${i.rounds*Math.max(a.length,6)} scene-minutes (last saved ${i.saved.slice(11,16)} UTC)`,n=[`MORPH v${i.v} sustained run ${i.started.slice(0,16).replace("T"," ")} UTC: ${o}`,`Device: ${i.ua.replace(/^Mozilla\/5\.0 /,"").slice(0,110)}`,`v8 effects ${i.fx}${i.fx9!==void 0?`, v9 environment ${i.fx9}`:""}, surface mesh ${i.mesh}; Auto quality as in normal use, running the whole time; sim 1x; each scene ${Math.round(i.perSceneMs/1e3)} s per round, ${i.rounds} rounds${e!==void 0?` (${e.toFixed(1)} min in all)`:""}`,`Screen kept awake: ${i.wake}; graphics context lost: ${i.lost} time(s)${i.cells.some(c=>c.hidden)?"; the page was hidden during at least one scene (marked *)":""}`,"Per cell: fps (p95 frame ms, CPU ms per frame) and the quality Auto held at the end of that minute; + marks a sustained-load hold:",`Scene               ${Array.from({length:s},(c,l)=>`round ${l+1}`.padEnd(28)).join("| ")}`];for(const c of a)n.push(`${c.padEnd(19)} ${Array.from({length:s},(l,f)=>{const u=i.cells.find(d=>d.name===c&&d.round===f+1);return(u?`${t(u.fps)} (${Math.round(u.p95)}, ${t(u.work)}) ${u.level}${u.hold?"+":""}${u.hidden?"*":""}`:"-").padEnd(28)}).join("| ")}`);const r=c=>{const l=i.cells.filter(f=>f.round===c&&!f.hidden);return l.length?l.reduce((f,u)=>f+u.fps,0)/l.length:0};if(n.push(`Average fps by round: ${Array.from({length:s},(c,l)=>`${l+1}: ${t(r(l+1))}`).join(", ")}`),s>=2){const c=r(1),l=r(s);c>0&&l>0&&n.push(`Last round against the first: ${l>=c?"+":""}${((l-c)/c*100).toFixed(1)}% fps; Auto steps in all: ${i.cells.reduce((f,u)=>f+u.steps,0)}`)}return n.join(`
`)}const fi=30,ct=[.25,.5,1,2,4],sn=[p.FEED,p.CRYSTAL,p.MESH,p.REPLICATOR,p.WALL,p.HEATER],an={[p.FEED]:"radial-gradient(circle at 35% 30%, #d9b27a, #8a6438)",[p.CRYSTAL]:"linear-gradient(135deg, #e8fbff 0%, #6fdcff 45%, #2a6f9c 100%)",[p.MESH]:"linear-gradient(160deg, #f2eeff 0%, #a497d8 40%, #4b3f82 100%)",[p.REPLICATOR]:`radial-gradient(circle at 40% 40%, #fff 0 12%, rgb(${Ai(2).map(i=>i|0).join(",")}) 30%, #12331f 100%)`,[p.WALL]:"linear-gradient(160deg, #5c6478, #2a3040)",[p.HEATER]:"radial-gradient(circle at 50% 50%, #fff3c0 0 10%, #ff9a30 35%, #ff2d55 100%)"},on=2500,nn=2,ui="morph.v7.renderer",di="morph.quality",mi="morph.v7.dynamics",Vi=Dt+"v8.fx",pi=Dt+"v8.mesh",He=[{bit:Te.env,idx:0,name:"Studio lighting",max:150,def:100},{bit:Te.tone,idx:1,name:"Tone and colour",max:100,def:100},{bit:Te.bloom,idx:2,name:"Soft bloom",max:200,def:100},{bit:Te.plate,idx:3,name:"Mirror plate",max:100,def:70},{bit:Te.fire,idx:4,name:"Crystal flashes",max:200,def:100},{bit:Te.gem,idx:5,name:"Crystal optics",max:150,def:100},{bit:Te.mat,idx:6,name:"Material models",max:150,def:100},{bit:Te.bounce,idx:7,name:"Bounce light",max:200,def:100}],ls=He.reduce((i,e)=>i|e.bit,0),zi=Dt+"v9.fx",Yt=W.sky|W.skyEnv|W.terrain|W.ground,rn={fx:Yt,s:1,t:1,look:1};function cn(){try{const i=JSON.parse(mt(zi)??"null");if(i&&typeof i.fx=="number"){const e=i.t===void 0?W.terrain|W.ground:0;return{fx:(i.fx|e)&Yt,s:Math.min(1.5,Math.max(0,Number(i.s)||0)),t:i.t===void 0?1:Math.min(1,Math.max(0,Number(i.t)||0)),look:St[i.look]?i.look:0}}}catch{}return{...rn}}function ln(){const i={fx:ls,s:He.map(e=>e.def/100)};try{const e=JSON.parse(mt(Vi)??"null");if(e&&typeof e.fx=="number"&&Array.isArray(e.s)&&e.s.length>=4){const t=He.map((s,o)=>o<e.s.length?Math.min(s.max/100,Math.max(0,Number(e.s[o])||0)):s.def/100),a=He.reduce((s,o,n)=>n>=e.s.length?s|o.bit:s,0);return{fx:(e.fx|a)&ls,s:t}}}catch{}return i}function mt(i){try{return localStorage.getItem(i)}catch{return null}}function lt(i,e){try{localStorage.setItem(i,e)}catch{}}const hn=[{id:"draw",label:"Draw"},{id:"erase",label:"Erase"},{id:"cut",label:"Cut"},{id:"heat",label:"Heat"},{id:"cool",label:"Cool"},{id:"push",label:"Push"}],k=(i,e=document)=>e.querySelector(i),he=i=>{const e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstElementChild};class fn{constructor(e){h(this,"engine");h(this,"renderer");h(this,"quality",new La);h(this,"rendererPref","engine");h(this,"rebuilds",0);h(this,"restoreTimer",0);h(this,"rendererNote","");h(this,"immersive",!1);h(this,"tool","draw");h(this,"mat",p.FEED);h(this,"brush",2);h(this,"playing",!0);h(this,"speedIdx",2);h(this,"strokeCount",0);h(this,"replay",null);h(this,"dirty",!1);h(this,"fps",0);h(this,"stepMs",0);h(this,"drawMs",0);h(this,"touchLat",[]);h(this,"inputTs",0);h(this,"drawnInputTs",0);h(this,"frameTimes",[]);h(this,"dbgIdle",!1);h(this,"dbgFrame",null);h(this,"bench",null);h(this,"acc",0);h(this,"last",0);h(this,"pointers",new Map);h(this,"touches",new Map);h(this,"gesture",null);h(this,"gestureLock",!1);h(this,"pendingStroke",null);h(this,"tt",null);h(this,"root");h(this,"toastTimer",0);h(this,"frame",e=>{const t=this.last?Math.min(e-this.last,250):os;if(this.last=e,this.drawnInputTs&&(this.touchLat.push(e-this.drawnInputTs),this.touchLat.length>300&&this.touchLat.shift(),this.drawnInputTs=0),this.tt&&this.touchFrame(e),this.frameTimes.push(t),this.bench?.rec&&this.bench.rec.push(t),this.frameTimes.length>240&&this.frameTimes.shift(),this.dbgIdle){this.dbgFrame?.(t,0),requestAnimationFrame(this.frame);return}const a=performance.now();let s=0;if(this.replay)this.advanceReplay(Math.max(1,ct[this.speedIdx]*4));else if(this.playing){for(this.acc+=t*ct[this.speedIdx];this.acc>=os&&s<ni;)this.engine.tick(),this.acc-=os,s++;s===ni&&(this.acc=0),s>0&&(this.dirty=!0)}else this.engine.flush();const o=performance.now(),n=this.renderer.view.camera;n.update(t);const r=k("#zoom-reset");r.hidden===n.isZoomed&&(r.hidden=!n.isZoomed),this.quality.sample(t,e)&&this.syncMenu(),this.renderer.draw(this.replay?this.replay.world:this.engine.world,e,t),this.inputTs&&(this.drawnInputTs=this.inputTs,this.inputTs=0);const c=this.tt?.cur;c&&(c.visArmed=!0,c.matQueued&&this.engine.pending.length===0&&(c.matArmed=!0));const l=performance.now();this.stepMs=this.stepMs*.9+(o-a)*.1,this.drawMs=this.drawMs*.9+(l-o)*.1,this.bench?.work&&this.bench.work.push(l-a),this.dbgFrame?.(t,l-a,e,a,s),this.fps=this.fps*.95+1e3/Math.max(t,1)*.05,((this.engine.world.tick&15)===0||!this.playing)&&(k("#st-a").textContent=`tick ${this.engine.world.tick}`,k("#st-b").textContent=this.renderer.kind!=="classic"?`${this.fps.toFixed(0)} fps · ${this.quality.current.name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`:`${this.fps.toFixed(0)} fps`),requestAnimationFrame(this.frame)});e.innerHTML="",this.root=e,this.engine=new ft(je[0].id,1);const t=new URLSearchParams(location.search),a=t.get("renderer");this.rendererPref=vi(a)??vi(mt(ui))??"engine";const s=t.get("quality")??mt(di)??"auto";this.quality.setMode(s==="auto"||!/^[0-3]$/.test(s)?"auto":Number(s)),this.renderer=this.makeRenderer(this.rendererPref),this.buildUI(e),this.onResize(),window.addEventListener("resize",()=>this.onResize()),window.visualViewport?.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&this.autosave()}),window.addEventListener("pagehide",()=>void this.autosave()),setInterval(()=>void this.autosave(),15e3)}noteInput(e){this.inputTs||(this.inputTs=e.timeStamp||performance.now())}makeRenderer(e){const t=he('<canvas id="world" aria-label="Simulation canvas"></canvas>'),a=document.getElementById("world");a?a.replaceWith(t):this.root.prepend(t);const{w:s,h:o}=this.engine.world;let n;if(this.rendererNote="",e==="engine")try{const r=new Yo(t,s,o,this.quality,"materials");r.dynamics=mt(mi)!=="0";const c=ln();r.fx8=c.fx,r.s8.set(c.s);const l=cn();r.fx9=l.fx,r.s9[0]=l.s,r.s9[1]=l.t,r.skyLook=l.look,r.forceDensity=mt(pi)==="fine"?void 0:1,r.onLost=()=>this.onGpuLost(r,"engine"),r.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},n=r}catch(r){console.warn("MORPH Engine unavailable, using Classic",r),this.rendererNote="The MORPH Engine needs WebGL 2; using Classic.";const c=he('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),n=new Bt(c,s,o)}else if(e==="living")try{const r=new ro(t,s,o,this.quality);r.onLost=()=>this.onGpuLost(r,"living"),r.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},n=r}catch(r){console.warn("v3 renderer unavailable, using Classic",r),this.rendererNote="Living graphics need WebGL 2; using Classic.";const c=he('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),n=new Bt(c,s,o)}else if(e==="enhanced")try{const r=new qa(t,s,o,this.quality);r.onLost=()=>{this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)},n=r}catch(r){console.warn("WebGL 2 renderer unavailable, using Classic",r),this.rendererNote="Enhanced graphics need WebGL 2; using Classic.";const c=he('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),n=new Bt(c,s,o)}else n=new Bt(t,s,o);return this.renderer&&(n.view.camera.copyFrom(this.renderer.view.camera),n.heatView=this.renderer.heatView,this.renderer.dispose()),this.bindCanvas(n.canvas),n}onGpuLost(e,t){window.clearTimeout(this.restoreTimer),this.restoreTimer=window.setTimeout(()=>{this.renderer!==e||!e.lost||(this.rebuilds<nn?(this.rebuilds++,this.rendererNote="",this.switchRenderer(t,!1)):(this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)))},on)}switchRenderer(e,t=!0){this.rendererPref=e,t&&lt(ui,e),this.renderer=this.makeRenderer(e),this.onResize(),this.syncMenu()}setQuality(e){this.quality.setMode(e,performance.now()),lt(di,String(e)),this.syncMenu()}setImmersive(e){this.immersive=e,document.body.classList.toggle("immersive",e),this.onResize()}buildUI(e){e.append(he(`<div class="hud-top">
        <button class="pill" id="exp-btn" aria-haspopup="dialog"><span id="exp-name"></span><span class="caret">▼</span></button>
        <div class="stats" id="stats" aria-live="off"><div id="st-a">tick 0</div><div id="st-b">-- fps</div></div>
        <button class="icon-btn" id="zoom-reset" aria-label="Reset zoom" hidden>${$e.zoomOut}</button>
        <button class="icon-btn" id="immersive-btn" aria-label="Immersive view">${$e.expand}</button>
        <button class="icon-btn" id="menu-btn" aria-label="Menu">${$e.menu}</button>
      </div>`),he(`<button class="icon-btn exit-immersive" id="exit-immersive" aria-label="Show controls">${$e.collapse}</button>`),he('<div class="replay-banner" id="replay-banner">Replaying…</div>'),he('<div class="toast" id="toast" role="status"></div>'),he('<div class="bench-ov" id="bench-ov" role="status"><div><p>Benchmark running</p><p class="muted small" id="bench-msg"></p><p class="muted small">Keep the phone still and the screen on.</p><button class="btn" id="bench-stop">Stop</button></div></div>'),he('<div id="safe-probe" aria-hidden="true"></div>'));const t=he('<div class="dock" id="dock"></div>'),a=he('<div class="row mats" id="mats" role="toolbar" aria-label="Material"></div>');for(const n of sn)a.append(he(`<button class="chip" data-mat="${n}" aria-pressed="false"><span class="sw" style="background:${an[n]}"></span>${ys[n]}</button>`));const s=he('<div class="row tools" id="tools" role="toolbar" aria-label="Tools"></div>');for(const n of hn)s.append(he(`<button class="tool" data-tool="${n.id}" aria-pressed="false">${$e[n.id]}<span>${n.label}</span></button>`));const o=he(`<div class="row transport">
      <button class="tbtn" id="reset-btn" aria-label="Reset experiment">${$e.reset}</button>
      <button class="tbtn" id="step-btn" aria-label="Single step">${$e.step}</button>
      <button class="tbtn primary" id="play-btn" aria-label="Pause"></button>
      <button class="tbtn" id="speed-btn" aria-label="Speed">1x</button>
      <button class="tbtn" id="brush-btn" aria-label="Brush size"><span class="brush-dot"></span></button>
    </div>`);t.append(a,s,o),e.append(t),e.append(he('<div class="scrim" id="scrim"></div>')),e.append(this.buildExperimentSheet(),this.buildMenuSheet(),this.buildBenchSheet()),k("#exp-btn").addEventListener("click",()=>this.openSheet("exp-sheet")),k("#menu-btn").addEventListener("click",()=>{this.refreshSlots(),this.syncMenu(),this.openSheet("menu-sheet")}),k("#scrim").addEventListener("click",()=>this.closeSheets()),k("#zoom-reset").addEventListener("click",()=>this.renderer.view.camera.reset()),k("#immersive-btn").addEventListener("click",()=>this.setImmersive(!0)),k("#exit-immersive").addEventListener("click",()=>this.setImmersive(!1)),a.addEventListener("click",n=>{const r=n.target.closest("[data-mat]");r&&(this.mat=Number(r.dataset.mat),this.tool="draw",this.syncControls())}),s.addEventListener("click",n=>{const r=n.target.closest("[data-tool]");r&&(this.tool=r.dataset.tool,this.syncControls())}),k("#play-btn").addEventListener("click",()=>{this.playing=!this.playing,this.syncControls()}),k("#step-btn").addEventListener("click",()=>{this.replay||(this.playing=!1,this.engine.tick(),this.dirty=!0,this.syncControls())}),k("#speed-btn").addEventListener("click",()=>{this.speedIdx=(this.speedIdx+1)%ct.length,this.syncControls()}),k("#brush-btn").addEventListener("click",()=>{this.brush=this.brush%4+1,this.syncControls()}),k("#reset-btn").addEventListener("click",()=>this.loadExperiment(this.engine.experimentId,this.engine.seed)),this.syncControls()}buildExperimentSheet(){const e=he('<div class="sheet" id="exp-sheet" role="dialog" aria-label="Experiments"><div class="grab"></div><h2>Experiments</h2><div class="cards" id="exp-cards"></div></div>'),t=k("#exp-cards",e);return je.forEach((a,s)=>{const o=he(`<button class="card" data-exp="${a.id}"><span class="t">${s+1}. ${a.name}</span><span class="d">${a.blurb}</span></button>`);o.addEventListener("click",()=>{this.loadExperiment(a.id,1),this.closeSheets()}),t.append(o)}),e}buildBenchSheet(){const e=he(`<div class="sheet" id="bench-sheet" role="dialog" aria-label="Benchmark results"><div class="grab"></div>
      <h2>Benchmark</h2>
      <pre class="bench-out" id="bench-out"></pre>
      <div class="btn-row"><button class="btn accent" id="bench-copy">Copy results</button><button class="btn" id="bench-close">Close</button></div>
    </div>`);return k("#bench-copy",e).addEventListener("click",()=>{const t=k("#bench-out").textContent??"",a=()=>this.toast("Results copied","ok"),s=()=>{const o=document.createRange();o.selectNodeContents(k("#bench-out"));const n=window.getSelection();n?.removeAllRanges(),n?.addRange(o),this.toast(document.execCommand?.("copy")?"Results copied":"Select the text to copy it","")};navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(a,s):s()}),k("#bench-close",e).addEventListener("click",()=>this.closeSheets()),e}buildMenuSheet(){const e=he(`<div class="sheet" id="menu-sheet" role="dialog" aria-label="Menu"><div class="grab"></div>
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
        <button data-q="auto">Auto</button>${pt.map((o,n)=>`<button data-q="${n}">${o.name}</button>`).join("")}
      </div>
      <p class="muted small" id="gfx-note"></p>
      <div class="row-between"><span>Matter dynamics</span><button class="switch" id="dyn-view" role="switch" aria-checked="true" aria-label="Matter dynamics"></button></div>
      <h3>v8 rendering</h3>
      ${He.map(o=>`<div class="row-between"><span>${o.name} <span class="muted small" id="fx8v-${o.bit}"></span></span><button class="switch" id="fx8-${o.bit}" role="switch" aria-checked="true" aria-label="${o.name}"></button></div>
      <input class="range" id="fx8s-${o.bit}" type="range" min="0" max="${o.max}" step="5" aria-label="${o.name} strength" />`).join("")}
      <h3>v9 environment</h3>
      <div class="row-between"><span>Sky and atmosphere <span class="muted small" id="fx9v-sky"></span></span><button class="switch" id="fx9-sky" role="switch" aria-checked="true" aria-label="Sky and atmosphere"></button></div>
      <input class="range" id="fx9s-sky" type="range" min="0" max="150" step="5" aria-label="Sky strength" />
      <div class="row-between"><span>Sky lights the scene</span><button class="switch" id="fx9-env" role="switch" aria-checked="true" aria-label="Sky lights the scene"></button></div>
      <div class="row-between"><span>Terrain <span class="muted small" id="fx9v-ter"></span></span><button class="switch" id="fx9-ter" role="switch" aria-checked="true" aria-label="Terrain"></button></div>
      <input class="range" id="fx9s-ter" type="range" min="0" max="100" step="5" aria-label="Terrain strength" />
      <div class="row-between"><span>Valley floor</span><button class="switch" id="fx9-gnd" role="switch" aria-checked="true" aria-label="Valley floor"></button></div>
      <div class="seg" id="look9">${St.map((o,n)=>`<button data-l="${n}">${o.name}</button>`).join("")}</div>
      <div class="row-between"><span>Surface mesh</span><div class="seg" id="mesh8" style="min-width:150px"><button data-m="fine">Fine</button><button data-m="light">Light</button></div></div>
      <div class="row-between"><span>Heat overlay</span><button class="switch" id="heat-view" role="switch" aria-checked="false" aria-label="Heat overlay"></button></div>
      <h3>Run</h3>
      <div class="btn-row"><button class="btn" id="reseed-btn">New random seed</button><button class="btn" id="bench-btn">Benchmark</button></div>
      <div class="btn-row"><button class="btn" id="bench8-btn">Benchmark v8 effects</button></div>
      <div class="btn-row"><button class="btn" id="bench9-btn">Benchmark v9 environment</button></div>
      <div class="btn-row"><button class="btn" id="prof8-btn">Profile v8 frame</button></div>
      <div class="btn-row"><button class="btn" id="soup8-btn">Profile Replicator Soup</button></div>
      <div class="btn-row"><button class="btn" id="sus8-btn">Sustained run (30 min)</button><button class="btn" id="sus8-last">Last sustained run</button></div>
      <div class="btn-row"><button class="btn" id="touch8-btn">Touch test</button><button class="btn" id="touch8-last">Last touch test</button></div>
      <p class="muted" id="about"></p>
      <div class="btn-row"><button class="btn" id="upd-btn">Update to latest build</button></div>
    </div>`);k("#save-btn",e).addEventListener("click",()=>void this.saveSlot()),k("#replay-btn",e).addEventListener("click",()=>{this.closeSheets(),this.startReplay()}),k("#grav",e).addEventListener("click",o=>{const n=o.target.closest("[data-g]");if(!n)return;const[r,c]=(n.dataset.g??"0,1").split(",").map(Number);this.engine.queue({k:"param",key:"gx",value:r}),this.engine.queue({k:"param",key:"gy",value:c}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),k("#mut",e).addEventListener("change",o=>{this.engine.queue({k:"param",key:"mutation",value:Number(o.target.value)}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),k("#rend",e).addEventListener("click",o=>{const n=o.target.closest("[data-r]");n&&this.switchRenderer(n.dataset.r)}),k("#qual",e).addEventListener("click",o=>{const n=o.target.closest("[data-q]");n&&this.setQuality(n.dataset.q==="auto"?"auto":Number(n.dataset.q))}),k("#heat-view",e).addEventListener("click",()=>{this.renderer.heatView=!this.renderer.heatView,this.syncMenu()}),k("#dyn-view",e).addEventListener("click",()=>{const o=this.renderer;this.renderer.kind!=="engine"||o.dynamics===void 0||(o.dynamics=!o.dynamics,lt(mi,o.dynamics?"1":"0"),this.syncMenu())}),e.querySelectorAll("#mesh8 [data-m]").forEach(o=>o.addEventListener("click",()=>{if(this.renderer.kind!=="engine")return;const n=o.dataset.m==="light";this.renderer.forceDensity=n?1:void 0,lt(pi,n?"light":"fine"),this.syncMenu()}));const t=o=>lt(Vi,JSON.stringify({fx:o.fx8,s:He.map(n=>+o.s8[n.idx].toFixed(2))})),a=o=>lt(zi,JSON.stringify({fx:o.fx9,s:+o.s9[0].toFixed(2),t:+o.s9[1].toFixed(2),look:o.skyLook})),s=()=>this.renderer.kind==="engine"?this.renderer:null;k("#fx9-sky",e).addEventListener("click",()=>{const o=s();o&&(o.fx9=o.fx9&W.sky?0:Yt,a(o),this.syncMenu())}),k("#fx9-ter",e).addEventListener("click",()=>{const o=s();!o||!(o.fx9&W.sky)||(o.fx9=o.fx9&W.terrain?o.fx9&-25:o.fx9|W.terrain|W.ground,a(o),this.syncMenu())}),k("#fx9-gnd",e).addEventListener("click",()=>{const o=s();!o||!(o.fx9&W.terrain)||(o.fx9^=W.ground,a(o),this.syncMenu())}),k("#fx9s-ter",e).addEventListener("input",o=>{const n=s();n&&(n.s9[1]=Number(o.target.value)/100,a(n),this.syncMenu())}),k("#fx9-env",e).addEventListener("click",()=>{const o=s();!o||!(o.fx9&W.sky)||(o.fx9^=W.skyEnv,a(o),this.syncMenu())}),k("#fx9s-sky",e).addEventListener("input",o=>{const n=s();n&&(n.s9[0]=Number(o.target.value)/100,a(n),this.syncMenu())}),e.querySelectorAll("#look9 [data-l]").forEach(o=>o.addEventListener("click",()=>{const n=s();n&&(n.skyLook=Number(o.dataset.l),a(n),this.syncMenu())}));for(const o of He)k(`#fx8-${o.bit}`,e).addEventListener("click",()=>{if(this.renderer.kind!=="engine")return;const n=this.renderer;n.fx8^=o.bit,t(n),this.syncMenu()}),k(`#fx8s-${o.bit}`,e).addEventListener("input",n=>{if(this.renderer.kind!=="engine")return;const r=this.renderer;r.s8[o.idx]=Number(n.target.value)/100,t(r),this.syncMenu()});return k("#bench-btn",e).addEventListener("click",()=>void this.runBenchmark()),k("#bench8-btn",e).addEventListener("click",()=>void this.runBenchmark({effects:!0})),k("#bench9-btn",e).addEventListener("click",()=>void this.runBenchmark({env9:!0})),k("#upd-btn",e).addEventListener("click",()=>void this.updateBuild()),k("#prof8-btn",e).addEventListener("click",()=>void this.runBenchmark({profile:!0,settle:1e3,measure:4e3})),k("#soup8-btn",e).addEventListener("click",()=>void this.runBenchmark({profile:!0,soup:!0,scenes:["replicator-soup"],settle:1e3,measure:6e3})),k("#sus8-btn",e).addEventListener("click",()=>void this.runSustained()),k("#sus8-last",e).addEventListener("click",()=>this.showLastSustained()),k("#touch8-btn",e).addEventListener("click",()=>this.startTouchTest()),k("#touch8-last",e).addEventListener("click",()=>this.showLastTouch()),k("#reseed-btn",e).addEventListener("click",()=>{this.loadExperiment(this.engine.experimentId,Date.now()%1e6+2),this.closeSheets()}),e}openSheet(e){this.closeSheets(),k("#scrim").classList.add("open"),k("#"+e).classList.add("open")}closeSheets(){k("#scrim").classList.remove("open"),document.querySelectorAll(".sheet.open").forEach(e=>e.classList.remove("open"))}syncControls(){document.querySelectorAll("[data-tool]").forEach(o=>o.setAttribute("aria-pressed",String(o.dataset.tool===this.tool))),document.querySelectorAll("[data-mat]").forEach(o=>o.setAttribute("aria-pressed",String(this.tool==="draw"&&Number(o.dataset.mat)===this.mat)));const e=k("#play-btn");e.innerHTML=this.playing?`${$e.pause}<span>Pause</span>`:`${$e.play}<span>Play</span>`,e.setAttribute("aria-label",this.playing?"Pause":"Play"),e.classList.toggle("paused",!this.playing),k("#speed-btn").textContent=`${ct[this.speedIdx]}x`;const t=k(".brush-dot"),a=4+this.brush*4;t.style.width=t.style.height=`${a}px`,k("#brush-btn").setAttribute("aria-label",`Brush size ${this.brush}`);const s=Ue(this.engine.experimentId);k("#exp-name").textContent=s.name,document.querySelectorAll("[data-exp]").forEach(o=>o.setAttribute("aria-current",String(o.dataset.exp===s.id)))}syncMenu(){const e=this.engine.world.params;document.querySelectorAll("#grav [data-g]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.g===`${e.gx},${e.gy}`))),k("#mut").value=String(e.mutation),k("#mut-val").textContent=`(${(e.mutation/10).toFixed(1)}%)`,k("#heat-view").setAttribute("aria-checked",String(this.renderer.heatView));const t=this.renderer.kind,a=k("#dyn-view");a.setAttribute("aria-checked",String(t==="engine"&&this.renderer.dynamics)),a.disabled=t!=="engine";{const r=t==="engine"&&this.renderer.forceDensity===1;document.querySelectorAll("#mesh8 [data-m]").forEach(c=>{c.setAttribute("aria-pressed",String(c.dataset.m==="light"===r)),c.disabled=t!=="engine"})}for(const r of He){const c=t==="engine"?this.renderer:null,l=!!c&&(c.fx8&r.bit)!==0,f=k(`#fx8-${r.bit}`);f.setAttribute("aria-checked",String(l)),f.disabled=!c;const u=k(`#fx8s-${r.bit}`),d=c?Math.round(c.s8[r.idx]*100):r.def;u.value=String(d),u.disabled=!l,k(`#fx8v-${r.bit}`).textContent=l?`${d}%`:"off"}{const r=t==="engine"?this.renderer:null,c=!!r&&(r.fx9&W.sky)!==0,l=k("#fx9-sky");l.setAttribute("aria-checked",String(c)),l.disabled=!r;const f=k("#fx9-env");f.setAttribute("aria-checked",String(c&&(r.fx9&W.skyEnv)!==0)),f.disabled=!c;const u=k("#fx9s-sky"),d=r?Math.round(r.s9[0]*100):100;u.value=String(d),u.disabled=!c,k("#fx9v-sky").textContent=c?`${d}%`:"off";const m=c&&(r.fx9&W.terrain)!==0,g=k("#fx9-ter");g.setAttribute("aria-checked",String(m)),g.disabled=!c;const b=k("#fx9-gnd");b.setAttribute("aria-checked",String(m&&(r.fx9&W.ground)!==0)),b.disabled=!m;const v=k("#fx9s-ter"),x=r?Math.round(r.s9[1]*100):100;v.value=String(x),v.disabled=!m,k("#fx9v-ter").textContent=m?`${x}%`:"off",document.querySelectorAll("#look9 [data-l]").forEach(y=>{y.setAttribute("aria-pressed",String(!!r&&Number(y.dataset.l)===r.skyLook)),y.disabled=!c})}k("#bench-btn").disabled=t!=="engine",k("#bench8-btn").disabled=t!=="engine",k("#bench9-btn").disabled=t!=="engine",k("#prof8-btn").disabled=t!=="engine",k("#soup8-btn").disabled=t!=="engine",k("#sus8-btn").disabled=t!=="engine";const s=t!=="classic",o=t==="engine"?"engine":t==="living"?"living":t==="gl"?"enhanced":"classic";document.querySelectorAll("#rend [data-r]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.r===o))),document.querySelectorAll("#qual [data-q]").forEach(r=>{r.setAttribute("aria-pressed",String(r.dataset.q===String(this.quality.mode))),r.disabled=!s}),k("#gfx-note").textContent=this.rendererNote||(s?`${t==="engine"?"MORPH Engine (3D)":t==="living"?"Living matter (v3)":"WebGL 2 (v2)"} · ${(t==="engine"?dt:t==="living"?rs:pt)[this.quality.level].name}${t==="engine"&&this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}${this.quality.mode==="auto"?" (auto)":""}${this.quality.thermal?" · sustained-load hold":""}`:"Canvas 2D (v1 look)");const n="serviceWorker"in navigator?navigator.serviceWorker.controller?"Available offline.":"Offline cache not active yet.":"Offline mode not supported here.";k("#about").textContent=`v9.2.0-exp.1 · seed ${this.engine.seed} · ${n}`}async runSustained(e={}){if(this.bench||this.renderer.kind!=="engine"||this.replay)return"";const t=e.rounds??5,a=e.perSceneMs??6e4;await this.autosave(),this.closeSheets();const s=this.renderer,o={engine:this.engine,playing:this.playing,speedIdx:this.speedIdx,mode:this.quality.mode},n=this.bench={rec:null,work:null,stop:!1},r=k("#bench-ov"),c=r.querySelector("p"),l=c?.textContent??"";c&&(c.textContent="Sustained run"),r.classList.add("on"),k("#bench-stop").onclick=()=>{n.stop=!0};const f=R=>new Promise(w=>setTimeout(w,R));let u=null,d="not supported";const m=navigator.wakeLock,g=async()=>{if(m)try{u=await m.request("screen"),d="on"}catch{d="refused"}};await g();let b=0,v=0,x=0;const y=()=>{document.visibilityState==="hidden"?v=performance.now():(v&&(b+=performance.now()-v),v=0,g())},M=()=>{x++};document.addEventListener("visibilitychange",y),s.canvas.addEventListener("webglcontextlost",M);const _={v:"9.2.0-exp.1",started:new Date().toISOString(),done:!1,stopped:!1,rounds:t,perSceneMs:a,fx:s.fx8,fx9:s.fx9,mesh:s.forceDensity===1?"Light":"Fine",ua:navigator.userAgent,wake:d,lost:0,cells:[],saved:""},A=()=>{_.saved=new Date().toISOString(),_.wake=d,_.lost=x;try{localStorage.setItem(ri,JSON.stringify(_))}catch{}};A(),this.quality.setMode("auto",performance.now());const T=performance.now();try{e:for(let R=1;R<=t;R++)for(const w of je){if(n.stop)break e;const E=Math.ceil(((t-R)*je.length+je.length-je.indexOf(w))*a/6e4);k("#bench-msg").textContent=`Round ${R}/${t} · ${w.name} · about ${E} min left`,this.engine=new ft(w.id,1);for(let j=0;j<300;j++)this.engine.tick();s.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.playing=!0,this.speedIdx=ct.indexOf(1);const L=this.quality.changeCount,N=b;await f(1e3),n.rec=[],n.work=[];const F=performance.now()+a-1e3;for(;performance.now()<F&&!n.stop;)await f(250);const D=n.rec.slice(1),B=n.work.slice(1);n.rec=n.work=null;const le=D.reduce((j,I)=>j+I,0),C=D.slice().sort((j,I)=>j-I);_.cells.push({round:R,id:w.id,name:w.name,fps:D.length?D.length*1e3/le:0,p95:C[Math.floor(C.length*.95)]??0,work:B.length?B.reduce((j,I)=>j+I,0)/B.length:0,level:`${dt[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`,steps:this.quality.changeCount-L,hold:this.quality.thermal,hidden:b>N||!!v}),A()}_.done=!n.stop,_.stopped=n.stop,A()}finally{document.removeEventListener("visibilitychange",y),s.canvas.removeEventListener("webglcontextlost",M),u&&u.release().catch(()=>{}),this.engine=o.engine,this.quality.setMode(o.mode,performance.now()),this.playing=o.playing,this.speedIdx=o.speedIdx,s.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.bench=null,c&&(c.textContent=l),r.classList.remove("on"),this.syncControls(),this.syncMenu()}const S=hi(_,(performance.now()-T)/6e4);return k("#bench-out").textContent=S,this.openSheet("bench-sheet"),S}startTouchTest(){this.closeSheets(),this.tt={taps:[],cur:null,prevTool:this.tool,t0:performance.now(),frames:0},this.tool="draw",this.syncControls(),this.toast(`Touch test: tap the plate ${li} times with one finger, about a second apart`,"ok",5e3)}touchFrame(e){const t=this.tt;if(!t)return;t.frames++;const a=t.cur;a&&(a.visArmed&&Number.isNaN(a.vis)&&(a.vis=e-a.down),a.matArmed&&Number.isNaN(a.mat)&&(a.mat=e-a.down),!Number.isNaN(a.vis)&&!Number.isNaN(a.mat)?(t.taps.push(a),t.cur=null):e-a.down>1500&&(t.cur=null)),t.taps.length>=li&&this.finishTouchTest(e)}finishTouchTest(e){const t=this.tt;if(!t)return;this.tt=null,this.tool=t.prevTool,this.syncControls();const a=t.frames/Math.max(.001,(e-t.t0)/1e3),s={v:"9.2.0-exp.1",at:new Date().toISOString(),ua:navigator.userAgent,scene:Ue(this.engine.experimentId).name,quality:`${this.quality.mode==="auto"?"Auto":"fixed"} ${dt[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`,fx:this.renderer.kind==="engine"?this.renderer.fx8:0,fx9:this.renderer.kind==="engine"?this.renderer.fx9:0,mesh:this.renderer.kind==="engine"&&this.renderer.forceDensity===1?"Light":"Fine",fps:a,vis:t.taps.map(o=>o.vis),mat:t.taps.map(o=>o.mat)};try{localStorage.setItem(ci,JSON.stringify(s))}catch{}this.showTouch(s)}showTouch(e){const t=Xo,a=o=>`p50 ${t(o,.5).toFixed(0)} ms, p95 ${t(o,.95).toFixed(0)} ms, max ${Math.max(...o).toFixed(0)} ms; ${o.filter(n=>n>=100).length} of ${o.length} at 100 ms or more`,s=[`MORPH v${e.v} touch test ${e.at.slice(0,16).replace("T"," ")} UTC`,`Device: ${e.ua.replace(/^Mozilla\/5\.0 /,"")}`,`${e.scene}, ${e.quality}, v8 effects ${e.fx}${e.fx9!==void 0?`, v9 environment ${e.fx9}`:""}, surface mesh ${e.mesh}; ${e.vis.length} taps; ${e.fps.toFixed(1)} fps during the test`,`First visual response (the dent under the finger): ${a(e.vis)}`,`Matter appears (placed by the simulation):        ${a(e.mat)}`,"Each time runs from the touch event to the start of the display refresh that shows it; the display may add up to one more refresh (about 17 ms) that the page cannot see.",`Matter waits up to ${fi} ms after a finger lands so that a two-finger pinch never leaves a dab; lifting the finger sooner places it at once.`,`Per tap, visual / matter ms: ${e.vis.map((o,n)=>`${o.toFixed(0)}/${e.mat[n].toFixed(0)}`).join(" ")}`].join(`
`);return k("#bench-out").textContent=s,this.openSheet("bench-sheet"),s}showLastTouch(){try{const t=localStorage.getItem(ci);if(t)return this.closeSheets(),this.showTouch(JSON.parse(t))}catch{}this.closeSheets();const e="No touch test has been saved on this device yet.";return k("#bench-out").textContent=e,this.openSheet("bench-sheet"),e}showLastSustained(){let e="No sustained run has been saved on this device yet.";try{const t=localStorage.getItem(ri);t&&(e=hi(JSON.parse(t)))}catch{e="The saved sustained run could not be read."}return this.closeSheets(),k("#bench-out").textContent=e,this.openSheet("bench-sheet"),e}async updateBuild(){const e=k("#upd-btn");if(e.disabled||this.bench)return;const t="serviceWorker"in navigator?navigator.serviceWorker:null,a=t?await t.getRegistration("./").catch(()=>{}):void 0,s=e.textContent;e.disabled=!0,e.textContent="Checking for a newer build…";try{if(await this.autosave(),!t||!a){location.reload();return}const o=await a.update().then(()=>!0,()=>!1);(a.installing||a.waiting)&&(e.textContent="Getting the newer build…",await new Promise(f=>{const u=setTimeout(f,3e4);t.addEventListener("controllerchange",()=>{clearTimeout(u),f()},{once:!0})}));const r=document.querySelector('script[type="module"][src*="assets/index-"]')?.src.split("/").pop()??"",c=await fetch("./index.html",{cache:"no-store"}).then(f=>f.ok?f.text():"").catch(()=>""),l=/assets\/(index-[^"']+\.js)/.exec(c)?.[1]??"";if(l&&r&&l!==r){e.textContent="Reloading…",location.reload();return}o?this.toast("Already on the latest build (v9.2.0-exp.1).","ok",3200):this.toast("Couldn't check for a newer build just now (offline?). Still on v9.2.0-exp.1.","err",3600)}finally{e.disabled=!1,e.textContent=s}}toast(e,t="",a=2600){const s=k("#toast");s.textContent=e,s.className=`toast show ${t}`,clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>s.classList.remove("show"),a)}loadExperiment(e,t){this.replay=null,k("#replay-banner").classList.remove("on"),this.engine.reset(e,t),this.renderer.snap?.(),this.acc=0,this.dirty=!0,this.syncControls(),this.toast(Ue(e).hint,"",3600)}currentSaveBytes(){const e=this.engine;return va(ma(Ue(e.experimentId).name,e.experimentId,e.seed,e.world,e.base,e.log))}async autosave(){if(!(!this.dirty||this.replay||this.bench)){this.dirty=!1;try{const e=await this.currentSaveBytes();await oi({id:"autosave",name:"Autosave",createdAt:new Date().toISOString(),experimentId:this.engine.experimentId,tick:this.engine.world.tick,bytes:e})}catch(e){this.dirty=!0,console.warn("autosave failed",e)}}}async saveSlot(){try{const e=await this.currentSaveBytes(),t=`slot-${Date.now()}`,a=Ue(this.engine.experimentId);await oi({id:t,name:a.name,createdAt:new Date().toISOString(),experimentId:a.id,tick:this.engine.world.tick,bytes:e}),Jo(),this.toast(`Saved ${a.name} at tick ${this.engine.world.tick}`,"ok"),await this.refreshSlots()}catch(e){this.toast(`Save failed: ${e.message}`,"err",4e3)}}async loadSlot(e,t=!1){try{const a=await Ko(e);if(!a)throw new Error("Save not found");const s=await ga(a.bytes);return Ue(s.experimentId),this.engine=ft.fromWorlds(s.experimentId,s.seed,s.current,s.base,s.log),this.renderer.snap?.(),this.replay=null,this.acc=0,this.syncControls(),t||(this.toast(`Loaded ${s.name} · tick ${s.current.tick}`,"ok"),this.closeSheets()),!0}catch(a){return t||this.toast(`Could not load: ${a.message}`,"err",4e3),!1}}async refreshSlots(){const e=k("#slots");let t=[];try{t=await Zo()}catch{e.innerHTML='<p class="muted">Storage is unavailable in this browser mode.</p>';return}e.innerHTML=t.length?"":'<p class="muted">No saves yet.</p>';for(const a of t){const s=new Date(a.createdAt).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),o=he(`<div class="slot" data-slot="${a.id}"><div class="meta"><div class="n"></div><div class="s"></div></div>
        <button class="btn" data-act="load">Load</button>${a.id==="autosave"?"":'<button class="btn del" data-act="del" aria-label="Delete save">✕</button>'}</div>`);k(".n",o).textContent=a.name,k(".s",o).textContent=`${s} · tick ${a.tick} · ${(a.size/1024).toFixed(0)} KB`,o.addEventListener("click",async n=>{const r=n.target.closest("[data-act]");r&&(r.dataset.act==="load"?await this.loadSlot(a.id):(await Qo(a.id),await this.refreshSlots()))}),e.append(o)}}startReplay(){this.engine.flush();const e=this.engine;if(e.world.tick===e.base.tick){this.toast("Nothing to replay yet.");return}const t=$t(e.base);for(Ei(t,e.base),this.replay={world:t,log:e.log.slice(),li:0,target:e.world.tick,expectHash:e.hash()};this.replay.li<this.replay.log.length&&this.replay.log[this.replay.li].t<t.tick;)this.replay.li++;k("#replay-banner").classList.add("on")}advanceReplay(e){const t=this.replay;if(t){for(let a=0;a<e&&t.world.tick<t.target;a++){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)kt(t.world,t.log[t.li++]);fs(t.world)}if(k("#replay-banner").textContent=`Replaying ${t.world.tick} / ${t.target}`,t.world.tick>=t.target){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)kt(t.world,t.log[t.li++]);const a=Lt(t.world),s=a===t.expectHash;this.replay=null,k("#replay-banner").classList.remove("on"),window.__morphLastReplay={ok:s,got:a,expected:t.expectHash,tick:t.target},this.toast(s?`Replay matched exactly (hash ${a})`:`Replay mismatch: ${a} ≠ ${t.expectHash}`,s?"ok":"err",4200)}}}bindCanvas(e){const t=n=>{const r=e.getBoundingClientRect();return{x:n.clientX-r.left,y:n.clientY-r.top}},a=()=>{const n=[...this.touches.values()],r=n[0],c=n[1];return{cx:(r.x+c.x)/2,cy:(r.y+c.y)/2,d:Math.max(8,Math.hypot(r.x-c.x,r.y-c.y))}},s=n=>{const r=this.pendingStroke;!r||r.id!==n||(clearTimeout(r.timer),this.pendingStroke=null,!(this.replay||this.gestureLock)&&(this.strokeCount++,this.pointers.set(n,r.c),this.brushAt(r.c.x,r.c.y,0,0)))};e.addEventListener("pointerdown",n=>{if(n.preventDefault(),e.setPointerCapture(n.pointerId),this.touches.set(n.pointerId,t(n)),this.touches.size>=2){this.pendingStroke&&clearTimeout(this.pendingStroke.timer),this.pendingStroke=null,this.pointers.clear(),this.gestureLock=!0,this.tt&&(this.tt.cur=null),this.renderer.setTouch(0,0,!1),this.gesture=a();return}if(this.replay||this.gestureLock)return;const r=t(n),c=this.renderer.view.toCell(r.x,r.y);if(!c)return;const l=this.renderer.view.toGrid(r.x,r.y);if(this.renderer.setTouch(l.x,l.y,!0),this.noteInput(n),this.tt&&(this.tt.cur={down:n.timeStamp||performance.now(),visArmed:!1,vis:NaN,matQueued:!1,matArmed:!1,mat:NaN}),n.pointerType!=="touch"){this.strokeCount++,this.pointers.set(n.pointerId,c),this.brushAt(c.x,c.y,0,0);return}const f=n.pointerId;this.pendingStroke={id:f,c,timer:window.setTimeout(()=>s(f),fi)}}),e.addEventListener("pointermove",n=>{if(this.touches.has(n.pointerId)&&this.touches.set(n.pointerId,t(n)),this.gesture&&this.touches.size>=2){n.preventDefault();const v=a(),x=this.renderer.view.camera,y=this.renderer.view.toGrid(this.gesture.cx,this.gesture.cy);x.zoomAt(v.d/this.gesture.d,y.x,y.y,!0);const M=this.renderer.view.rect.scale;x.pan((v.cx-this.gesture.cx)/M,(v.cy-this.gesture.cy)/M,!0),this.gesture=v;return}if(this.pendingStroke?.id===n.pointerId){const v=t(n),x=this.renderer.view.toCell(v.x,v.y),y=this.pendingStroke.c;x&&(x.x!==y.x||x.y!==y.y)&&s(n.pointerId)}const r=this.pointers.get(n.pointerId);if(!r||this.replay)return;n.preventDefault();const c=t(n),l=this.renderer.view.toGrid(c.x,c.y);this.renderer.setTouch(l.x,l.y,!0),this.noteInput(n);const f=this.renderer.view.toCell(c.x,c.y);if(!f)return;const u=f.x-r.x,d=f.y-r.y,m=Math.max(Math.abs(u),Math.abs(d));if(m===0)return;const g=Math.max(1,Math.floor(this.brush/2)),b=Math.ceil(m/g);for(let v=1;v<=b;v++)this.brushAt(Math.round(r.x+u*v/b),Math.round(r.y+d*v/b),u,d);this.pointers.set(n.pointerId,f)});const o=n=>{n.type==="pointerup"?s(n.pointerId):this.pendingStroke?.id===n.pointerId&&(clearTimeout(this.pendingStroke.timer),this.pendingStroke=null),this.pointers.delete(n.pointerId),this.touches.delete(n.pointerId),this.touches.size<2&&(this.gesture=null),this.touches.size===0&&(this.gestureLock=!1),this.pointers.size===0&&this.renderer.setTouch(0,0,!1)};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("wheel",n=>{n.preventDefault();const r=e.getBoundingClientRect(),c=this.renderer.view.toGrid(n.clientX-r.left,n.clientY-r.top);this.renderer.view.camera.zoomAt(Math.exp(-n.deltaY*.0015),c.x,c.y)},{passive:!1}),document.addEventListener("gesturestart",n=>n.preventDefault())}brushAt(e,t,a,s){if(this.tool==="push"&&a===0&&s===0)return;const o=this.mat===p.CRYSTAL?this.strokeCount&3:this.mat===p.REPLICATOR?2:0;this.engine.queue({k:"brush",tool:this.tool,mat:this.tool==="draw"?this.mat:void 0,gene:o,x:e,y:t,r:this.brush-1,dx:Math.sign(a),dy:Math.sign(s)}),this.dirty=!0,this.tt?.cur&&(this.tt.cur.matQueued=!0)}onResize(){const e=window.visualViewport,t=Math.round(e?.width??window.innerWidth),a=Math.round(e?.height??window.innerHeight),s=k(".hud-top").getBoundingClientRect().bottom-4,o=k("#dock").getBoundingClientRect(),n=Math.min(window.devicePixelRatio||1,3);if(this.immersive)this.renderer.resize(t,a,n,0,0);else if(o.top<a/2){const r=k("#safe-probe").getBoundingClientRect();this.renderer.resize(t,a,n,Math.max(0,s),r.height+4,Math.max(0,t-o.left+2),r.width)}else this.renderer.resize(t,a,n,Math.max(0,s),Math.max(0,a-o.top+2))}start(){const e=t=>t.addEventListener("scroll",()=>{(t.scrollTop||t.scrollLeft)&&t.scrollTo(0,0)},{passive:!0});e(document.documentElement),e(document.body),e(this.root),window.addEventListener("scroll",()=>{(window.scrollX||window.scrollY)&&window.scrollTo(0,0)},{passive:!0}),requestAnimationFrame(this.frame)}async runBenchmark(e={}){var w,E,L,N;if(e.env9&&(e={...e,effects:!0}),this.bench||this.renderer.kind!=="engine"||this.replay)return"";const t=e.settle??1500,a=e.measure??6e3,s=je.filter(F=>!e.scenes||e.scenes.includes(F.id));await this.autosave(),this.closeSheets();const o=this.renderer,n={engine:this.engine,playing:this.playing,speedIdx:this.speedIdx,mode:this.quality.mode,v7:o.v7,fx8:o.fx8,mesh:o.forceDensity,ebrArmed:o.ebrArmed,fx9:o.fx9};o.fx9=0;const r=o.forceDensity===1?"Light":"Fine",c=o.fx8||ls,l=n.fx9||Yt,f=this.bench={rec:null,work:null,stop:!1},u=k("#bench-ov");u.classList.add("on"),k("#bench-stop").onclick=()=>{f.stop=!0};const d=F=>new Promise(D=>setTimeout(D,F)),m=e.env9?[{label:"v8 High",v7:!0,fx:c,fx9:0,auto:!1},{label:"v9 High",v7:!0,fx:c,fx9:l,auto:!1},{label:"v9 no terrain",v7:!0,fx:c,fx9:l&-25,auto:!1},{label:"v8 Auto",v7:!0,fx:c,fx9:0,auto:!0,live:!0},{label:"v9 Auto",v7:!0,fx:c,fx9:l,auto:!0,live:!0}]:e.soup?[{label:"full frame",v7:!0,fx:c,auto:!1,mesh:"light"},{label:"no cache redraw",v7:!0,fx:c,auto:!1,mesh:"light",skip:["cache"]},{label:"no sim, no cache",v7:!0,fx:c,auto:!1,mesh:"light",paused:!0,skip:["cache"]},{label:"half res",v7:!0,fx:c,auto:!1,mesh:"light",scale:.5},{label:"no surface",v7:!0,fx:c,auto:!1,mesh:"light",skip:["surface"]},{label:"flat living",v7:!0,fx:c,auto:!1,mesh:"light",dbg:1},{label:"no cell pattern",v7:!0,fx:c,auto:!1,mesh:"light",dbg:4},{label:"no membrane",v7:!0,fx:c,auto:!1,mesh:"light",skip:["shell"]},{label:"flat plate",v7:!0,fx:c,auto:!1,mesh:"light",dbg:2}]:e.profile?[{label:"full frame",v7:!0,fx:c,auto:!1,mesh:"light"},{label:"flat living",v7:!0,fx:c,auto:!1,mesh:"light",dbg:1},{label:"no cell pattern",v7:!0,fx:c,auto:!1,mesh:"light",dbg:4},{label:"flat plate",v7:!0,fx:c,auto:!1,mesh:"light",dbg:2},{label:"half res",v7:!0,fx:c,auto:!1,mesh:"light",scale:.5},{label:"no surface",v7:!0,fx:c,auto:!1,skip:["surface"],mesh:"light"}]:e.effects?[{label:"v7 High",v7:!0,fx:0,auto:!1},{label:"v8 High",v7:!0,fx:c,auto:!1},{label:"v7 Auto",v7:!0,fx:0,auto:!0,live:!0},{label:"v8 Auto",v7:!0,fx:c,auto:!0,live:!0},{label:"v8 flat plate",v7:!0,fx:c,auto:!1,dbg:2}]:[{label:"v7 High",v7:!0,fx:0,auto:!1},{label:"v8 High",v7:!0,fx:c,auto:!1},{label:"v8 Auto",v7:!0,fx:c,auto:!0}],g=[],b=e.effects||e.profile?["ebr","shed8"].filter(F=>!o.off7.has(F)):[];for(const F of b)o.off7.add(F);const v=e.effects||e.profile?2:1;let x=[];const y=e.effects||e.profile,M=s.length*(m.length*v+(y?1:0));let _=0;try{for(const[F,D]of s.entries()){const B={id:D.id,name:D.name,fps:[],p95:[],work:[],settled:"",reps:m.map(()=>[]),phases:[]};g.push(B);const le=m.map((I,J)=>J),C=e.effects||e.profile?[...le,...le.slice().reverse()]:F%2===0?[0,1,2]:[1,0,2],j=(y?[-1]:[]).concat(C);for(const I of j){const J=I===-1,ye=J?C[0]:I,ie=m[ye];if(f.stop)break;_++,k("#bench-msg").textContent=`${_}/${M} · ${D.name} · ${J?"warm-up":ie.label}`,o.v7=ie.v7,o.fx8=ie.fx,o.fx9=ie.fx9??0,this.engine=new ft(D.id,1);for(let z=0;z<300;z++)this.engine.tick();if(o.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.playing=!ie.paused,this.speedIdx=ct.indexOf(1),this.quality.setMode(ie.auto?"auto":2,performance.now()),this.quality.forceScale=ie.scale,o.forceDensity=ie.mesh?ie.mesh==="light"?1:void 0:n.mesh,o.dbg8=ie.dbg??0,ie.live){for(const z of b)o.off7.delete(z);o.ebrArmed=!1}else for(const z of b)o.off7.add(z);x=(ie.skip??[]).filter(z=>!o.skip.has(z));for(const z of x)o.skip.add(z);ie.auto&&(this.quality.level=2);let De=0,Ne=!1;if(ie.auto&&!J){const z=performance.now();let K=this.quality.changeCount,ae=z;for(await d(t*2),this.quality.changeCount!==K&&(K=this.quality.changeCount,ae=performance.now());!f.stop;){const G=performance.now();if(this.quality.changeCount!==K&&(K=this.quality.changeCount,ae=G),G-ae>=en&&this.quality.held>=2)break;if(G-z>=tn){Ne=!0;break}await d(100)}De=(Ne?performance.now():ae)-z}else await d(ie.auto?t*2:t);f.rec=[],f.work=[];const V=this.quality.changeCount;await d(J?Math.min(a,2e3):a);for(const z of x)o.skip.delete(z);if(x=[],J){f.rec=f.work=null,this.quality.forceScale=void 0;continue}const P=f.rec.slice(1),Y=f.work.slice(1);f.rec=f.work=null;const $=P.reduce((z,K)=>z+K,0),H=P.slice().sort((z,K)=>z-K);if(B.fps[ye]=P.length?P.length*1e3/$:0,B.p95[ye]=H[Math.floor(H.length*.95)]??0,B.work[ye]=Y.length?Y.reduce((z,K)=>z+K,0)/Y.length:0,B.reps[ye].push({fps:B.fps[ye],p95:B.p95[ye],work:B.work[ye]}),this.quality.forceScale=void 0,ie.auto){B.settled=`${dt[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`;const z=this.quality.changeCount-V,K=(w=B.stepsBy??(B.stepsBy={}))[E=ie.label]??(w[E]=[]);K.push(z);const ae=(L=B.settleBy??(B.settleBy={}))[N=ie.label]??(L[N]=[]);ae.push(Ne?"not settled in 20 s":`${(De/1e3).toFixed(1)} s`),(B.settledBy??(B.settledBy={}))[ie.label]=`${B.settled}, settled after ${ae.join(" / ")} (steps while measuring ${K.join("+")})`}}}}finally{this.engine=n.engine,o.v7=n.v7,o.fx8=n.fx8,o.fx9=n.fx9,o.forceDensity=n.mesh,o.dbg8=0,o.profile=!1,o.phaseSum=null;for(const F of x)o.skip.delete(F);for(const F of b)o.off7.delete(F);o.ebrArmed=n.ebrArmed,this.quality.forceScale=void 0,this.quality.setMode(n.mode,performance.now()),this.playing=n.playing,this.speedIdx=n.speedIdx,o.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.bench=null,u.classList.remove("on"),this.syncControls(),this.syncMenu()}const A=F=>F===void 0||F<=0?"  n/a":F.toFixed(1).padStart(5),T=[`MORPH v9.2.0-exp.1 benchmark ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC${f.stop?" (stopped early)":""}`,`Device: ${navigator.userAgent.replace(/^Mozilla\/5\.0 /,"").slice(0,110)}`,`Screen ${screen.width}x${screen.height} @${devicePixelRatio}x, sim 1x, ${a/1e3} s per run`,`v8 effects ${c} (${He.map(F=>`${F.name} ${Math.round(o.s8[F.idx]*100)}%`).join(", ")}); surface mesh ${e.profile?"Light":r}`],S=g.filter(F=>m.every((D,B)=>F.fps[B]!==void 0));if(e.profile){T[0]=T[0].replace(" benchmark "," frame profile ");const F=(C,j)=>C.length?C.reduce((I,J)=>I+J[j],0)/C.length:-1,D=C=>C.length>1?Math.abs(C[0].fps-C[C.length-1].fps)/2:0;for(const C of g)m.forEach((j,I)=>{C.reps[I].length&&(C.fps[I]=F(C.reps[I],"fps"),C.p95[I]=F(C.reps[I],"p95"),C.work[I]=F(C.reps[I],"work"))});T.push("All eight effects, fixed High, busy-frame resolution drop and effect shedding held off; one uncounted warm-up per scene, then each run twice (mirrored)."),e.soup&&(T[0]=T[0].replace(" frame profile "," Replicator Soup profile ")),T.push(e.soup?"Each column takes one part away (no cache redraw keeps the surface cache as it is; no sim, no cache also runs no simulation ticks, so nothing changes or uploads; half res draws a quarter of the pixels; no surface skips the matter surface; flat living, no cell pattern and flat plate are test-only shading; no membrane skips the membrane layer). Per cell: fps ± half the difference of the two runs (CPU ms per frame);":"Each column simplifies or removes one part of the frame (flat living, no cell pattern and flat plate are test-only shading; half res draws a quarter of the pixels). Per cell: fps ± half the difference of the two runs (CPU ms per frame);"),T.push("below each scene, the ms per frame that taking the part away saved (its cost):"),T.push(`Scene               ${m.map(C=>C.label.padEnd(17)).join("| ")}`);const B=C=>C>0?C.toFixed(1):"n/a";for(const C of g){T.push(`${C.name.padEnd(19)} ${m.map((I,J)=>(C.reps[J].length?`${B(C.fps[J])}±${D(C.reps[J]).toFixed(1)} (${B(C.work[J])})`:"n/a").padEnd(17)).join("| ")}`);const j=C.fps[0]>0?1e3/C.fps[0]:NaN;T.push(`${"  saves ms".padEnd(19)} ${m.map((I,J)=>(J===0?`${B(j)} ms frame`:C.fps[J]>0?(j-1e3/C.fps[J]).toFixed(1):"n/a").padEnd(17)).join("| ")}`)}const le=T.join(`
`);return k("#bench-out").textContent=le,this.openSheet("bench-sheet"),le}if(e.effects){T[0]=T[0].replace(" benchmark ",e.env9?" v9 environment benchmark ":" v8 effects benchmark "),e.env9&&T.push(`v9 environment ${l} (sky ${Math.round(o.s9[0]*100)}%, terrain ${Math.round(o.s9[1]*100)}%, ${St[o.skyLook]?.name??""})`);const F=(C,j)=>C.length?C.reduce((I,J)=>I+J[j],0)/C.length:-1,D=C=>C.length>1?Math.abs(C[0].fps-C[C.length-1].fps)/2:0;for(const C of g)m.forEach((j,I)=>{C.reps[I].length&&(C.fps[I]=F(C.reps[I],"fps"),C.p95[I]=F(C.reps[I],"p95"),C.work[I]=F(C.reps[I],"work"))});e.env9?T.push("High columns: fixed High, busy-frame resolution drop and shedding held off (cost); v9 no terrain = sky only. Auto columns: as in normal use, measured once Auto has held one level for 3 s (at most 20 s). One uncounted warm-up per scene, then each run twice (A..E then E..A)."):T.push("High columns: fixed High, busy-frame resolution drop and effect shedding held off (cost). Auto columns: as in normal use (auto quality, resolution drop and shedding armed), measured once Auto has held one level for 3 s (at most 20 s). v8 flat plate is test-only shading. One uncounted warm-up per scene, then each run twice (A..E then E..A). v7 columns draw exactly the v7 frame."),T.push("Per cell: fps ± half the difference of the two runs (p95 frame ms, CPU ms per frame):"),T.push(`Scene               ${m.map(C=>C.label.padEnd(21)).join("| ")}`);const B=C=>C>0?C.toFixed(1):"n/a";for(const C of g)T.push(`${C.name.padEnd(19)} ${m.map((j,I)=>(C.reps[I].length?`${B(C.fps[I])}±${D(C.reps[I]).toFixed(1)} (${Math.round(C.p95[I])}, ${B(C.work[I])})`:"n/a").padEnd(21)).join("| ")}`);if(S.length){const C=j=>S.reduce((I,J)=>I+J.fps[j],0)/S.length;T.push(`Average fps: ${m.map((j,I)=>`${j.label} ${C(I).toFixed(1)}`).join(", ")}`)}m.some(C=>C.live)&&T.push(`Auto settled at: ${g.map(C=>`${C.name} ${m.filter(j=>j.live).map(j=>`${j.label.split(" ")[0]} ${C.settledBy?.[j.label]??"n/a"}`).join(" / ")}`).join("; ")}`);const le=T.join(`
`);return k("#bench-out").textContent=le,this.openSheet("bench-sheet"),le}T.push("Scene               v7 High fps (p95 ms) | v8 High fps (p95 ms) | v8 Auto fps, settles at");for(const F of g)T.push(`${F.name.padEnd(19)} ${A(F.fps[0])} (${A(F.p95[0])})       | ${A(F.fps[1])} (${A(F.p95[1])})       | ${A(F.fps[2])}  ${F.settled}`);if(S.length){const F=D=>S.reduce((B,le)=>B+le.fps[D],0)/S.length;T.push(`Average fps: v7 High ${F(0).toFixed(1)}, v8 High ${F(1).toFixed(1)}, v8 Auto ${F(2).toFixed(1)}`)}const R=T.join(`
`);return k("#bench-out").textContent=R,this.openSheet("bench-sheet"),R}debug(){const e=this.engine.world,t=this.frameTimes.slice().sort((a,s)=>a-s);return{experiment:this.engine.experimentId,tick:e.tick,hash:this.engine.hash(),playing:this.playing,tool:this.tool,mat:this.mat,logLength:this.engine.log.length,counts:Object.fromEntries([1,2,3,4,5,6].map(a=>[ys[a],fa(e,a)])),fps:this.fps,stepMs:this.stepMs,drawMs:this.drawMs,frameP50:t[Math.floor(t.length*.5)]??0,frameP95:t[Math.floor(t.length*.95)]??0,rect:this.renderer.view.rect,zoom:this.renderer.view.camera.zoom,render:this.renderer.stats(),replaying:!!this.replay,swControlled:!!navigator.serviceWorker?.controller}}}async function un(){const i=new fn(document.getElementById("app"));window.__morph=i,await i.loadSlot("autosave",!0)?i.toast(`Resumed ${Ue(i.engine.experimentId).name} at tick ${i.engine.world.tick}`):i.toast(Ue(i.engine.experimentId).hint,"",3600),i.start(),new URLSearchParams(location.search).has("debug")&&Xi(()=>import("./debug-BydzL6jq.js"),[],import.meta.url).then(t=>t.installDebug(i));try{sessionStorage.removeItem("morph.v7.bridge")}catch{}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(t=>console.warn("SW registration failed",t))}un();window.__morphReplayLog=_i;window.__morphHash=Lt;function vi(i){return i==="engine"||i==="v4"||i==="v5"||i==="v6"||i==="v7"?"engine":i==="living"||i==="v3"?"living":i==="enhanced"||i==="gl"||i==="v2"?"enhanced":i==="classic"?"classic":null}export{je as E,Ii as G,dt as a};
