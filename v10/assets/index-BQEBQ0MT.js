var _a=Object.defineProperty;var wa=(a,e,t)=>e in a?_a(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var h=(a,e,t)=>wa(a,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();const Ea="modulepreload",Ta=function(a,e){return new URL(a,e).href},Gs={},Aa=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let r=function(f){return Promise.all(f.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const n=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");s=r(t.map(f=>{if(f=Ta(f,i),f in Gs)return;Gs[f]=!0;const u=f.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(!!i)for(let b=n.length-1;b>=0;b--){const v=n[b];if(v.href===f&&(!u||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${d}`))return;const m=document.createElement("link");if(m.rel=u?"stylesheet":Ea,u||(m.as="script"),m.crossOrigin="",m.href=f,l&&m.setAttribute("nonce",l),document.head.appendChild(m),u)return new Promise((b,v)=>{m.addEventListener("load",b),m.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${f}`)))})}))}function o(r){const n=new Event("vite:preloadError",{cancelable:!0});if(n.payload=r,window.dispatchEvent(n),!n.defaultPrevented)throw r}return s.then(r=>{for(const n of r||[])n.status==="rejected"&&o(n.reason);return e().catch(o)})},g={EMPTY:0,WALL:1,FEED:2,CRYSTAL:3,MESH:4,REPLICATOR:5,HEATER:6},Xs={0:"Empty",1:"Wall",2:"Feed",3:"Crystal",4:"Mesh",5:"Replicator",6:"Heater"},mt={CRYSTAL_MELT:.72,CRYSTAL_GROW_MAX:.55,MESH_BURN:.8,MESH_REPAIR_MAX:.6,REPL_KILL_BASE:.45,REPL_KILL_STEP:.12},Gt=a=>a&7,Yt=a=>a>>3&3,Ct=a=>a>>5&7,Ra=a=>50+Ct(a)*25,ka=a=>500+Ct(a)*60,Ma=a=>mt.REPL_KILL_BASE+Yt(a)*mt.REPL_KILL_STEP,Ue=[1,1,0,-1,-1,-1,0,1],ze=[0,1,1,1,0,-1,-1,-1],ji=[[0,2,4,6],[1,3,5,7],[0,1,3,4,5,7],[0,1,2,3,4,5,6,7]];function Sa(a){const e=new Uint32Array(4);let t=a>>>0;for(let i=0;i<4;i++){t=t+2654435769>>>0;let s=t;s=Math.imul(s^s>>>16,2246822507)>>>0,s=Math.imul(s^s>>>13,3266489909)>>>0,e[i]=(s^s>>>16)>>>0}return(e[0]|e[1]|e[2]|e[3])===0&&(e[0]=1),e}function Us(a){const e=Math.imul(Ys(Math.imul(a[1],5),7),9)>>>0,t=a[1]<<9;return a[2]^=a[0],a[3]^=a[1],a[1]^=a[2],a[0]^=a[3],a[2]^=t,a[3]=Ys(a[3],11),e}function Ys(a,e){return(a<<e|a>>>32-e)>>>0}function Se(a,e){return(Us(a)>>>16)*e>>>16}function vt(a,e){return Us(a)>>>16<e}function Xt(a,e){if(e.k==="param"){Fa(a,e.key,e.value);return}const t=Math.max(0,Math.min(8,e.r|0)),i=t*t+t,s=e.x|0,o=e.y|0;for(let r=-t;r<=t;r++)for(let n=-t;n<=t;n++){if(n*n+r*r>i)continue;const c=s+n,l=o+r;c<0||l<0||c>=a.w||l>=a.h||La(a,e,l*a.w+c)}}function Fa(a,e,t){const i=a.params;e==="gx"||e==="gy"?i[e]=t>0?1:t<0?-1:0:e==="mutation"?i.mutation=Math.max(0,Math.min(1e3,Math.round(t))):e==="ambient"&&(i.ambient=Math.max(0,Math.min(1,Math.fround(t))))}function Ws(a,e){a.type[e]=g.EMPTY,a.energy[e]=0,a.gene[e]=0,a.age[e]=0}function De(a,e,t,i=0){a.type[e]=t,a.gene[e]=i&255,a.age[e]=0,a.energy[e]=t===g.MESH?60:t===g.REPLICATOR?40:0,a.blue[e]=t===g.MESH?g.MESH:0}function La(a,e,t){switch(e.tool){case"draw":{const i=e.mat??g.FEED,s=a.type[t];i===g.FEED?s===g.EMPTY&&vt(a.rng,32768)&&De(a,t,i):(s===g.EMPTY||s===g.FEED||i===g.WALL||i===g.HEATER)&&De(a,t,i,e.gene??0);break}case"erase":Ws(a,t),a.blue[t]=0;break;case"cut":a.type[t]!==g.WALL&&a.type[t]!==g.HEATER&&Ws(a,t);break;case"heat":a.temp[t]=Math.min(1,a.temp[t]+.35);break;case"cool":a.temp[t]=Math.max(0,a.temp[t]-.35);break;case"push":{const i=Math.sign(e.dx??0),s=Math.sign(e.dy??0);a.fx[t]=i*6,a.fy[t]=s*6;break}}}const Ca=.2,Da=.0015,Pa=40,Na=220,js=30;function zs(a){Ba(a),za(a),Ua(a),a.tick++}function Ba(a){const{w:e,h:t,temp:i,tempB:s,type:o}=a,r=a.params.ambient;for(let n=0;n<t;n++){const c=n*e;for(let l=0;l<e;l++){const f=c+l;if(o[f]===g.HEATER){s[f]=1;continue}const u=i[f],d=l>0?i[f-1]:u,p=l<e-1?i[f+1]:u,m=n>0?i[f-e]:u,b=n<t-1?i[f+e]:u;let v=u+Ca*((d+p+m+b)*.25-u);v+=Da*(r-v),s[f]=v<0?0:v>1?1:v}}a.temp.set(s)}function Ua(a){const{fx:e,fy:t,n:i}=a;for(let s=0;s<i;s++){const o=e[s];o!==0&&(e[s]=o>0?o-1:o+1);const r=t[s];r!==0&&(t[s]=r>0?r-1:r+1)}}function za(a){const e=a.w,t=a.h,i=a.type,s=a.stamp,o=a.tick+1>>>0,r=a.params.gy,n=(a.tick&1)===0,c=r>0||r===0&&(a.tick&2)===0;for(let l=0;l<t;l++){const f=c?t-1-l:l;for(let u=0;u<e;u++){const d=n?u:e-1-u,p=f*e+d;if(s[p]===o)continue;switch(i[p]){case g.FEED:Vs(a,d,f,p,o);break;case g.CRYSTAL:Va(a,d,f,p,o);break;case g.MESH:Ia(a,d,f,p,o);break;case g.REPLICATOR:qa(a,d,f,p,o);break}}}}function It(a,e,t,i){a.type[t]=a.type[e],a.energy[t]=a.energy[e],a.gene[t]=a.gene[e],a.age[t]=a.age[e],a.type[e]=g.EMPTY,a.energy[e]=0,a.gene[e]=0,a.age[e]=0,a.stamp[t]=i}function qt(a,e,t){return e>=0&&t>=0&&e<a.w&&t<a.h&&a.type[t*a.w+e]===g.EMPTY}function Vs(a,e,t,i,s){let o=a.fx[i],r=a.fy[i];if(o=o>0?1:o<0?-1:0,r=r>0?1:r<0?-1:0,o===0&&r===0&&(o=a.params.gx,r=a.params.gy),o===0&&r===0){if(!vt(a.rng,16384))return!1;const u=Se(a.rng,4)*2;return o=Ue[u],r=ze[u],qt(a,e+o,t+r)?(It(a,i,(t+r)*a.w+e+o,s),!0):!1}if(qt(a,e+o,t+r))return It(a,i,(t+r)*a.w+e+o,s),!0;let n,c,l,f;if(o===0||r===0?(n=o===0?-1:o,c=r===0?-1:r,l=o===0?1:o,f=r===0?1:r):(n=o,c=0,l=0,f=r),Us(a.rng)&1){const u=n,d=c;n=l,c=f,l=u,f=d}return qt(a,e+n,t+c)?(It(a,i,(t+c)*a.w+e+n,s),!0):qt(a,e+l,t+f)?(It(a,i,(t+f)*a.w+e+l,s),!0):!1}function Va(a,e,t,i,s){const o=a.temp[i];if(o>mt.CRYSTAL_MELT){a.type[i]=g.FEED,a.energy[i]=0,a.stamp[i]=s;return}if(o>mt.CRYSTAL_GROW_MAX)return;const r=Math.floor((mt.CRYSTAL_GROW_MAX-o)*4e4);if(!vt(a.rng,r))return;const n=ji[a.gene[i]&3],c=n[Se(a.rng,n.length)],l=e+Ue[c],f=t+ze[c];if(l<0||f<0||l>=a.w||f>=a.h)return;const u=f*a.w+l;a.type[u]===g.FEED&&(a.type[u]=g.CRYSTAL,a.gene[u]=a.gene[i],a.energy[u]=0,a.age[u]=0,a.stamp[u]=s)}function Ia(a,e,t,i,s){const o=a.w;if(a.temp[i]>mt.MESH_BURN){a.type[i]=g.FEED,a.energy[i]=0,a.stamp[i]=s;return}let r=0;for(let d=0;d<8;d+=2){const p=e+Ue[d],m=t+ze[d];if(p<0||m<0||p>=o||m>=a.h)continue;const b=a.type[m*o+p];(b===g.MESH||b===g.WALL)&&r++}if(r===0){a.blue[i]=0,Vs(a,e,t,i,s);return}const n=Se(a.rng,4)*2,c=e+Ue[n],l=t+ze[n];if(c<0||l<0||c>=o||l>=a.h)return;const f=l*o+c,u=a.type[f];if(u===g.FEED&&a.energy[i]<Na)a.type[f]=g.EMPTY,a.energy[i]=Math.min(255,a.energy[i]+Pa),a.stamp[f]=s;else if(u===g.MESH){const d=a.energy[i]+a.energy[f],p=d>>1;a.energy[i]=p,a.energy[f]=d-p}else u===g.EMPTY&&a.blue[f]===g.MESH&&a.energy[i]>=js&&a.temp[f]<mt.MESH_REPAIR_MAX&&(a.type[f]=g.MESH,a.energy[i]-=js,a.energy[f]=0,a.gene[f]=0,a.age[f]=0,a.stamp[f]=s)}function qa(a,e,t,i,s){const o=a.w,r=a.gene[i],n=a.age[i]+1;if(a.age[i]=n>65535?65535:n,a.temp[i]>Ma(r)||n>ka(r)){a.type[i]=g.FEED,a.energy[i]=0,a.gene[i]=0,a.age[i]=0,a.stamp[i]=s;return}if((n&1)===0){const u=3-Yt(r),d=a.energy[i]+u;a.energy[i]=d>255?255:d}if(a.energy[i]>=Ra(r)){const u=Gt(r),d=vt(a.rng,32768)?u:Se(a.rng,8);for(let p=0;p<8;p++){const m=d+p&7,b=e+Ue[m],v=t+ze[m];if(b<0||v<0||b>=o||v>=a.h)continue;const x=v*o+b;if(a.type[x]!==g.FEED)continue;let y=r;a.params.mutation>0&&Se(a.rng,1e3)<a.params.mutation&&(y=r^1<<Se(a.rng,8));const M=a.energy[i]>>1;a.type[x]=g.REPLICATOR,a.gene[x]=y,a.energy[x]=M,a.age[x]=0,a.energy[i]-=M,a.stamp[x]=s,a.stamp[i]=s;return}}if(a.fx[i]!==0||a.fy[i]!==0){Vs(a,e,t,i,s);return}if(!vt(a.rng,16384))return;const c=vt(a.rng,32768)?Gt(r):Se(a.rng,8),l=e+Ue[c],f=t+ze[c];qt(a,l,f)&&It(a,i,f*o+l,s)}const Oa=128,Ki=176;function Qi(){return{gx:0,gy:1,mutation:10,ambient:.2}}function Zi(a,e=Oa,t=Ki,i=Qi()){const s=e*t,o={w:e,h:t,n:s,tick:0,type:new Uint8Array(s),energy:new Uint8Array(s),gene:new Uint8Array(s),age:new Uint16Array(s),blue:new Uint8Array(s),temp:new Float32Array(s),fx:new Int8Array(s),fy:new Int8Array(s),rng:Sa(a),params:{...i},tempB:new Float32Array(s),stamp:new Uint32Array(s)};return o.temp.fill(i.ambient),o}function hs(a){return{w:a.w,h:a.h,n:a.n,tick:a.tick,type:a.type.slice(),energy:a.energy.slice(),gene:a.gene.slice(),age:a.age.slice(),blue:a.blue.slice(),temp:a.temp.slice(),fx:a.fx.slice(),fy:a.fy.slice(),rng:a.rng.slice(),params:{...a.params},tempB:new Float32Array(a.n),stamp:new Uint32Array(a.n)}}function Ji(a,e){a.tick=e.tick,a.type.set(e.type),a.energy.set(e.energy),a.gene.set(e.gene),a.age.set(e.age),a.blue.set(e.blue),a.temp.set(e.temp),a.fx.set(e.fx),a.fy.set(e.fy),a.rng.set(e.rng),a.params={...e.params},a.stamp.fill(0)}function Ha(a,e){let t=0;const i=a.type;for(let s=0;s<a.n;s++)i[s]===e&&t++;return t}const Et=a=>Math.round(Ki*a),Kt={bridgeDeckY:Et(.6),fireLatticeTop:Et(.2),fireLatticeBottom:Et(.76),fireFloorY:Et(.9)};function $a(a){for(let e=0;e<a.w;e++)De(a,e,g.WALL),De(a,(a.h-1)*a.w+e,g.WALL);for(let e=0;e<a.h;e++)De(a,e*a.w,g.WALL),De(a,e*a.w+a.w-1,g.WALL)}function Le(a,e,t,i,s,o,r=0){for(let n=t;n<=s;n++)for(let c=e;c<=i;c++)c>=0&&n>=0&&c<a.w&&n<a.h&&De(a,n*a.w+c,o,r)}function nt(a,e,t,i,s,o,r){for(let n=t;n<=s;n++)for(let c=e;c<=i;c++){const l=n*a.w+c;a.type[l]===g.EMPTY&&vt(a.rng,r)&&De(a,l,o)}}function pt(a,e){const t=Zi(a,void 0,void 0,{...Qi(),...e});return $a(t),t}const tt=[{id:"crystal-garden",name:"Crystal Garden",blurb:"Seeds capture drifting feed and grow lattices.",hint:"Draw crystal seeds or heat a branch to melt it.",build(a){const e=pt(a,{gx:0,gy:0,ambient:.15});nt(e,1,1,e.w-2,e.h-2,g.FEED,Math.floor(65536*.28));for(let t=0;t<6;t++){const i=12+Se(e.rng,e.w-24),s=20+Se(e.rng,e.h-40);De(e,s*e.w+i,g.CRYSTAL,t&3)}return e}},{id:"healing-bridge",name:"Self-Healing Bridge",blurb:"Bonded mesh stores feed and rebuilds missing cells.",hint:"Use Cut on the bridge and watch it regrow.",build(a){const e=pt(a,{gx:0,gy:1,ambient:.2}),t=Kt.bridgeDeckY;Le(e,1,t,14,e.h-2,g.WALL),Le(e,e.w-15,t,e.w-2,e.h-2,g.WALL),Le(e,15,t-4,e.w-16,t+1,g.MESH);for(let i=20;i<e.w-20;i+=12)Le(e,i,t-14,i+1,t-5,g.MESH);return Le(e,15,t-16,e.w-16,t-15,g.MESH),nt(e,16,12,e.w-17,t-40,g.FEED,Math.floor(65536*.4)),e}},{id:"fire-lattice",name:"Fire Lattice",blurb:"Heat burns mesh to debris; it rebuilds once it cools.",hint:"Heat the lattice, or erase the heater to let it heal.",build(a){const e=pt(a,{gx:0,gy:1,ambient:.2}),t=Kt.fireLatticeTop,i=Kt.fireLatticeBottom,s=Kt.fireFloorY;for(let o=t;o<=i;o+=10)Le(e,10,o,e.w-11,o+1,g.MESH);for(let o=10;o<=e.w-11;o+=12)Le(e,o,t,o+1,i+1,g.MESH);return Le(e,1,s,e.w-2,e.h-2,g.WALL),nt(e,2,i+8,e.w-3,s-1,g.FEED,Math.floor(65536*.6)),nt(e,2,3,e.w-3,t-6,g.FEED,Math.floor(65536*.3)),Le(e,58,s-4,69,s-1,g.HEATER),e}},{id:"replicator-soup",name:"Replicator Soup",blurb:"Replicators copy their genome into feed, with mutation.",hint:"Colours are lineages. Raise mutation in the menu.",build(a){const e=pt(a,{gx:0,gy:0,ambient:.2,mutation:25});nt(e,1,1,e.w-2,e.h-2,g.FEED,Math.floor(65536*.33));for(let t=0;t<8;t++){const i=8+Se(e.rng,e.w-16),s=8+Se(e.rng,e.h-16);De(e,s*e.w+i,g.REPLICATOR,t*37&231)}return e}},{id:"avalanche",name:"Avalanche",blurb:"Loose matter under gravity, deflected by shelves.",hint:"Push matter around or change gravity in the menu.",build(a){const e=pt(a,{gx:0,gy:1,ambient:.2});nt(e,20,3,e.w-21,Et(.3),g.FEED,Math.floor(65536*.7));for(let t=0;t<6;t++){const i=Et(.36)+t*16,s=t%2===0;for(let o=0;o<50;o++){const r=s?8+o:e.w-9-o;Le(e,r,i+(o>>2),r,i+(o>>2),g.WALL)}}return Le(e,40,e.h-12,87,e.h-10,g.MESH),e}},{id:"selection-pressure",name:"Selection Pressure",blurb:"A hot zone lets only heat-tolerant lineages survive.",hint:"Watch new colours take the warm side over time.",build(a){const e=pt(a,{gx:0,gy:0,ambient:.2,mutation:60});Le(e,1,1,2,e.h-2,g.HEATER);for(const t of[18,34,50])for(let i=3;i<e.h-3;i+=5)De(e,i*e.w+t,g.HEATER);nt(e,3,1,e.w-2,e.h-2,g.FEED,Math.floor(65536*.35));for(let t=0;t<10;t++){const i=70+Se(e.rng,50),s=10+Se(e.rng,e.h-20);De(e,s*e.w+i,g.REPLICATOR,2|(t&1)<<6)}for(let t=0;t<e.h;t++)for(let i=0;i<e.w;i++){const s=.2+.75*Math.max(0,1-i/64);e.temp[t*e.w+i]=Math.fround(s)}return e}}];function qe(a){const e=tt.find(t=>t.id===a);if(!e)throw new Error(`Unknown experiment: ${a}`);return e}function Ve(a,e){for(let t=0;t<e.length;t++)a^=e[t],a=Math.imul(a,16777619);return a>>>0}const Ie=a=>new Uint8Array(a.buffer,a.byteOffset,a.byteLength);function Wt(a){let e=2166136261;e=Ve(e,Ie(a.type)),e=Ve(e,Ie(a.energy)),e=Ve(e,Ie(a.gene)),e=Ve(e,Ie(a.age)),e=Ve(e,Ie(a.blue)),e=Ve(e,Ie(a.temp)),e=Ve(e,Ie(a.fx)),e=Ve(e,Ie(a.fy)),e=Ve(e,Ie(a.rng));const t=a.params,i=new Float64Array([a.tick,a.w,a.h,t.gx,t.gy,t.mutation,t.ambient]);return e=Ve(e,Ie(i)),e.toString(16).padStart(8,"0")}class Tt{constructor(e,t){h(this,"world");h(this,"base");h(this,"log",[]);h(this,"experimentId");h(this,"seed");h(this,"pending",[]);this.experimentId=e,this.seed=t,this.world=qe(e).build(t),this.base=hs(this.world)}static fromWorlds(e,t,i,s,o){const r=Object.create(Tt.prototype);return r.experimentId=e,r.seed=t,r.world=i,r.base=s,r.log=o.slice(),r.pending=[],r}reset(e=this.experimentId,t=this.seed){this.experimentId=e,this.seed=t,this.world=qe(e).build(t),this.base=hs(this.world),this.log=[],this.pending=[]}queue(e){this.pending.push({...e,t:this.world.tick})}flush(){if(this.pending.length!==0){for(const e of this.pending)e.t=this.world.tick,Xt(this.world,e),this.log.push(e);this.pending.length=0}}tick(){this.flush(),zs(this.world)}hash(){return Wt(this.world)}replay(e=this.world.tick){return ea(this.base,this.log,e)}}function ea(a,e,t){const i=hs(a);Ji(i,a);let s=0;for(;s<e.length&&e[s].t<i.tick;)s++;for(;i.tick<t;){for(;s<e.length&&e[s].t===i.tick;)Xt(i,e[s++]);zs(i)}for(;s<e.length&&e[s].t===i.tick;)Xt(i,e[s++]);return i}const ta="morph-save",ys=1;function Ge(a){const e=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);let t="";const i=32768;for(let s=0;s<e.length;s+=i)t+=String.fromCharCode.apply(null,e.subarray(s,s+i));return btoa(t)}function Ga(a){const e=atob(a),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t}function Xe(a,e,t){const i=Ga(e);if(i.byteLength!==a.byteLength)throw new Error(`Save is corrupt: ${t} has wrong size`);new Uint8Array(a.buffer,a.byteOffset,a.byteLength).set(i)}function Ks(a){return{w:a.w,h:a.h,tick:a.tick,params:{...a.params},rng:Ge(a.rng),type:Ge(a.type),energy:Ge(a.energy),gene:Ge(a.gene),age:Ge(a.age),blue:Ge(a.blue),temp:Ge(a.temp),fx:Ge(a.fx),fy:Ge(a.fy)}}function Qs(a){if(!(a.w>0&&a.h>0&&a.w*a.h<=1<<20))throw new Error("Save is corrupt: bad grid size");const e=Zi(0,a.w,a.h,a.params);return e.tick=a.tick,Xe(e.rng,a.rng,"rng"),Xe(e.type,a.type,"type"),Xe(e.energy,a.energy,"energy"),Xe(e.gene,a.gene,"gene"),Xe(e.age,a.age,"age"),Xe(e.blue,a.blue,"blue"),Xe(e.temp,a.temp,"temp"),Xe(e.fx,a.fx,"fx"),Xe(e.fy,a.fy,"fy"),e}function Xa(a,e,t,i,s,o){return{format:ta,version:1,name:a,createdAt:new Date().toISOString(),experimentId:e,seed:t,hash:Wt(i),current:Ks(i),base:Ks(s),log:o.slice()}}const Zs={};function Ya(a){if(!a||typeof a!="object")throw new Error("Not a MORPH save");let e=a;if(e.format!==ta)throw new Error("Not a MORPH save");for(;typeof e.version=="number"&&e.version<ys&&Zs[e.version];)e=Zs[e.version](e);if(e.version!==ys)throw new Error(`Unsupported save version ${String(e.version)} (this build reads version ${ys})`);const t=e,i=Qs(t.current),s=Qs(t.base),o=Wt(i);if(o!==t.hash)throw new Error("Save is corrupt: state hash mismatch");return{name:t.name,createdAt:t.createdAt,experimentId:t.experimentId,seed:t.seed,hash:o,current:i,base:s,log:t.log}}async function sa(a,e){const t=new Response(new Blob([a]).stream().pipeThrough(e));return new Uint8Array(await t.arrayBuffer())}async function Wa(a){const e=new TextEncoder().encode(JSON.stringify(a));return sa(e,new CompressionStream("gzip"))}async function ja(a){let e;try{e=new TextDecoder().decode(await sa(a,new DecompressionStream("gzip")))}catch{throw new Error("Save is corrupt: cannot decompress")}let t;try{t=JSON.parse(e)}catch{throw new Error("Save is corrupt: bad JSON")}return Ya(t)}const Js=1,ei=8,Qt=(a,e,t)=>a<e?e:a>t?t:a;class Ka{constructor(e,t){h(this,"zoom",1);h(this,"cx");h(this,"cy");h(this,"tz",1);h(this,"tcx");h(this,"tcy");this.gw=e,this.gh=t,this.cx=this.tcx=e/2,this.cy=this.tcy=t/2}get isZoomed(){return this.tz>1.001||this.zoom>1.001}clampTarget(){this.tz=Qt(this.tz,Js,ei);const e=this.gw/(2*this.tz),t=this.gh/(2*this.tz);this.tcx=Qt(this.tcx,e,this.gw-e),this.tcy=Qt(this.tcy,t,this.gh-t)}zoomAt(e,t,i,s=!1){const o=Qt(this.tz*e,Js,ei),r=o/this.tz;this.tcx=t-(t-this.tcx)/r,this.tcy=i-(i-this.tcy)/r,this.tz=o,this.clampTarget(),s&&this.snap()}pan(e,t,i=!1){this.tcx-=e,this.tcy-=t,this.clampTarget(),i&&this.snap()}reset(e=!1){this.tz=1,this.tcx=this.gw/2,this.tcy=this.gh/2,e&&this.snap()}copyFrom(e){this.tz=e.tz,this.tcx=e.tcx,this.tcy=e.tcy,this.snap()}snap(){this.zoom=this.tz,this.cx=this.tcx,this.cy=this.tcy}update(e){const t=1-Math.exp(-e*.016),i=this.tz-this.zoom,s=this.tcx-this.cx,o=this.tcy-this.cy;return Math.abs(i)<1e-4&&Math.abs(s)<.001&&Math.abs(o)<.001?(this.snap(),!1):(this.zoom+=i*t,this.cx+=s*t,this.cy+=o*t,!0)}view(e){const t=e.scale*this.zoom;return{x:e.x+e.w/2-this.cx*t,y:e.y+e.h/2-this.cy*t,w:this.gw*t,h:this.gh*t,scale:t}}}function Qa(a,e,t,i,s=0,o=0,r=0,n=0){const c=Math.max(a/2,t-r-n),l=Math.max(e/2,i-s-o),f=Math.min(c/a,l/e),u=a*f,d=e*f;return{x:n+(c-u)/2,y:s+(l-d)/2,w:u,h:d,scale:f}}function Za(a,e,t,i,s){const o=Math.floor((i-a.x)/a.scale),r=Math.floor((s-a.y)/a.scale);return o<0||r<0||o>=e||r>=t?null:{x:o,y:r}}class ms{constructor(e,t){h(this,"camera");h(this,"fit",{x:0,y:0,w:1,h:1,scale:1});h(this,"cssW",1);h(this,"cssH",1);h(this,"dpr",1);this.gw=e,this.gh=t,this.camera=new Ka(e,t)}layout(e,t,i,s=0,o=0,r=0,n=0){this.cssW=e,this.cssH=t,this.dpr=i,this.fit=Qa(this.gw,this.gh,e,t,s,o,r,n)}get rect(){return this.camera.view(this.fit)}toCell(e,t){return Za(this.rect,this.gw,this.gh,e,t)}toGrid(e,t){const i=this.rect;return{x:(e-i.x)/i.scale,y:(t-i.y)/i.scale}}}const ke=(a,e,t)=>(255<<24|t<<16|e<<8|a)>>>0,Ye=a=>a<0?0:a>255?255:a|0;function Ja(a,e,t){const i=e*Math.min(t,1-t),s=o=>{const r=(o+a/30)%12;return t-i*Math.max(-1,Math.min(r-3,9-r,1))};return[s(0)*255,s(8)*255,s(4)*255]}const gt=[6,8,15];function ia(a){const e=Yt(a),t=[190,140,40,0][e]+Gt(a)*6-Ct(a)*4;return Ja((t+360)%360,.85,.52+Ct(a)*.02)}class Zt{constructor(e,t,i){h(this,"kind","classic");h(this,"canvas");h(this,"view");h(this,"ctx");h(this,"off");h(this,"offCtx");h(this,"img");h(this,"px");h(this,"replPal",new Uint32Array(256));h(this,"crystalPal");h(this,"thermal",new Uint32Array(256));h(this,"heatView",!1);h(this,"dpr",1);this.canvas=e,this.view=new ms(t,i);const s=e.getContext("2d",{alpha:!1});if(!s)throw new Error("Canvas 2D unavailable");this.ctx=s,this.off=document.createElement("canvas"),this.off.width=t,this.off.height=i;const o=this.off.getContext("2d");if(!o)throw new Error("Canvas 2D unavailable");this.offCtx=o,this.img=o.createImageData(t,i),this.px=new Uint32Array(this.img.data.buffer);for(let r=0;r<256;r++){const[n,c,l]=ia(r);this.replPal[r]=ke(n,c,l)}this.crystalPal=new Uint32Array([ke(120,220,255),ke(140,255,210),ke(190,170,255),ke(235,245,255)]);for(let r=0;r<256;r++){const n=r/255,c=n<.35?0:n<.7?(n-.35)/.35*255:255,l=n<.7?0:n<.9?(n-.7)/.2*230:230+(n-.9)/.1*25,f=n<.35?(.35-n)/.35*200:n>.9?(n-.9)/.1*255:0;this.thermal[r]=ke(Ye(c),Ye(l),Ye(f))}}resize(e,t,i,s=0,o=0,r=0,n=0){this.dpr=i,this.canvas.width=Math.max(1,Math.round(e*i)),this.canvas.height=Math.max(1,Math.round(t*i)),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.view.layout(e,t,i,s,o,r,n)}get rect(){return this.view.rect}setTouch(){}stats(){return{renderer:"classic"}}dispose(){}draw(e,t=0,i=0){const{px:s,replPal:o,crystalPal:r,thermal:n}=this,{type:c,temp:l,energy:f,gene:u,blue:d}=e,p=e.w,m=this.heatView,b=gt[0],v=gt[1],x=gt[2];for(let S=0;S<e.n;S++){const E=c[S],R=l[S];let k;switch(E){case g.EMPTY:{if(d[S]===g.MESH)k=ke(34,24,60);else{let T=b,A=v,D=x;if(R>.3){const L=(R-.3)*1.4;T+=120*L,A+=30*L*L}else R<.12&&(D+=(.12-R)*260);k=ke(Ye(T),Ye(A),Ye(D))}break}case g.WALL:{const T=64+(S%p*7+(S/p|0)*13&7)*2;k=ke(T,T+6,T+22);break}case g.FEED:{const T=(S*2654435761>>>28)*3;k=ke(150+T,118+T,78+(T>>1));break}case g.CRYSTAL:k=r[u[S]&3];break;case g.MESH:{const T=.55+f[S]/255*.45;k=ke(Ye(150*T),Ye(96*T),Ye(255*T));break}case g.REPLICATOR:k=o[u[S]];break;case g.HEATER:k=ke(255,96+(S*31&31),40);break;default:k=ke(255,0,255)}if(m){const T=n[R*255|0],A=(T&255)*.6+(k&255)*.4|0,D=(T>>8&255)*.6+(k>>8&255)*.4|0,L=(T>>16&255)*.6+(k>>16&255)*.4|0;k=ke(A,D,L)}s[S]=k}this.offCtx.putImageData(this.img,0,0);const y=this.ctx,M=this.dpr;y.fillStyle=`rgb(${gt[0]},${gt[1]},${gt[2]})`,y.fillRect(0,0,this.canvas.width,this.canvas.height),y.imageSmoothingEnabled=!1;const _=this.rect;y.drawImage(this.off,Math.round(_.x*M),Math.round(_.y*M),Math.round(_.w*M),Math.round(_.h*M))}}const Mt=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:150,detail:0},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:350,detail:.6},{name:"High",pixelRatio:2,bloomLevels:2,particles:600,detail:1},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:900,detail:1}],Ut=2,eo=90,to=1500,so=500,_s=20,ti=17.6,ws=2e3,io=100,Es=8e3,Ts=3e4,bt=[1,.9,.8],ao=4e3,si=6e4,ii=12e4,Jt=3e5,oo=150,ai=1e3,oi=[!1,!0,!1,!1],ro=2;class no{constructor(e=Ut){h(this,"level");h(this,"mode","auto");h(this,"changes",[]);h(this,"fine",!1);h(this,"scaleIdx",0);h(this,"thermal",!1);h(this,"holdUntil",0);h(this,"fails",new Map);h(this,"buf",[]);h(this,"lastChange",0);h(this,"failedAt",new Map);h(this,"bufMs",0);h(this,"settleUntil",0);h(this,"v8",!1);h(this,"changeCount",0);h(this,"v10",!1);h(this,"shed",0);h(this,"held",0);h(this,"forceScale");this.level=e}setMode(e,t=0){this.mode=e,this.buf=[],this.bufMs=0,this.lastChange=t,this.scaleIdx=0,this.shed=0,this.thermal=!1,this.holdUntil=0,this.held=0,e!=="auto"?this.level=e:this.level=Math.min(this.level,Ut)}get scale(){return this.fine?this.forceScale??bt[this.scaleIdx]:1}sample(e,t){if(this.mode!=="auto")return!1;if(e>1e3)return this.buf=[],this.bufMs=0,!1;if(t<this.settleUntil)return!1;const i=Math.min(e,250);this.buf.push(i),this.bufMs+=i;const s=this.buf.length>=3&&Math.min(...this.buf.slice(-3))>=io;if(this.buf.length<eo&&!(this.bufMs>=to&&this.buf.length>=10)&&!s)return!1;const o=this.buf.slice().sort((l,f)=>l-f);this.buf=[],this.bufMs=0;const r=o[Math.floor(o.length*.9)],n=t-this.lastChange,c=this.decide(r,t,n);return!c&&n>ws&&this.held++,c}decide(e,t,i){if(this.fine)return this.fineStep(e,t,i);if(e>_s&&this.level>0&&i>ws)return this.failedAt.set(this.level,t),this.change(this.level-1,t,e);if(e<ti&&this.level<Ut&&i>Es){const s=this.failedAt.get(this.level+1);if(s===void 0||t-s>Ts)return this.change(this.level+1,t,e)}return!1}fineStep(e,t,i){if(this.v10||(this.shed=0),this.v10&&this.shed<ro&&e>_s&&i>ai){i>si&&(this.thermal=!0,this.holdUntil=t+ii),this.failedAt.set(1e3+this.shed,t);const o=(this.fails.get(1e3+this.shed)??[]).filter(r=>t-r<Jt);return o.push(t),this.fails.set(1e3+this.shed,o),this.shed++,this.change(this.level,t,e,this.scaleIdx)}const s=this.v8&&this.scaleIdx<bt.length-1?ai:ws;if(e>_s&&i>s&&(this.level>0||this.scaleIdx<bt.length-1)){const o=i>si,r=this.level*10+this.scaleIdx,n=(this.fails.get(r)??[]).filter(c=>t-c<Jt);return n.push(t),this.fails.set(r,n),this.failedAt.set(r,t),o&&(this.thermal=!0,this.holdUntil=t+ii),this.scaleIdx<bt.length-1?this.change(this.level,t,e,this.scaleIdx+1):this.change(this.level-1,t,e,this.v8&&oi[this.level-1]?1:0)}if(e<ti&&i>ao&&t>=this.holdUntil){this.thermal=!1;let o=this.level,r=this.scaleIdx-1;if(this.v8&&r===0&&oi[o]&&(r=-1),r<0){if(this.level>=Ut&&this.shed>0&&i>Es){const f=1e3+this.shed-1,u=this.failedAt.get(f);return(this.fails.get(f)??[]).filter(p=>t-p<Jt).length>=2||u!==void 0&&t-u<Ts?!1:(this.shed--,this.change(this.level,t,e,0))}if(this.level>=Ut||i<=Es)return!1;o=this.level+1,r=bt.length-1}const n=o*10+r,c=(this.fails.get(n)??[]).filter(f=>t-f<Jt),l=this.failedAt.get(n);return c.length>=2||l!==void 0&&t-l<Ts?!1:this.change(o,t,e,r)}return!1}change(e,t,i,s=0){const o={at:Math.round(t),from:this.level,to:e,p90:Math.round(i*10)/10};return this.fine&&(o.scale=bt[s],this.thermal&&(o.thermal=!0),this.v10&&(o.shed=this.shed)),this.changeCount++,this.held=0,this.changes.push(o),this.scaleIdx=this.fine?s:0,this.changes.length>20&&this.changes.shift(),this.level=e,this.lastChange=t,this.settleUntil=t+(this.v8&&e===o.from?oo:so),!0}get current(){return Mt[this.level]}}const Dt=7;class aa{constructor(e=1200){h(this,"data");h(this,"vx");h(this,"vy");h(this,"life");h(this,"maxLife");h(this,"drag");h(this,"grav");h(this,"col");h(this,"size");h(this,"x");h(this,"y");h(this,"count",0);h(this,"cap",600);this.max=e,this.data=new Float32Array(e*Dt),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.x=new Float32Array(e),this.y=new Float32Array(e)}spawn(e,t,i,s,o,r,n,c,l,f=0,u=1.5){if(this.count>=this.cap||this.count>=this.max)return;const d=this.count++;this.x[d]=e,this.y[d]=t,this.vx[d]=i,this.vy[d]=s,this.life[d]=this.maxLife[d]=o,this.col[d*3]=r,this.col[d*3+1]=n,this.col[d*3+2]=c,this.size[d]=l,this.grav[d]=f,this.drag[d]=u}burst(e,t,i,s,o,r,n,c,l,f=0){for(let u=0;u<i;u++){const d=Math.random()*Math.PI*2,p=s*(.4+Math.random()*.6);this.spawn(e,t,Math.cos(d)*p,Math.sin(d)*p,o*(.6+Math.random()*.4),r,n,c,l,f)}}update(e,t,i){let s=0;const o=this.data;for(let r=0;r<this.count;r++){const n=this.life[r]-e;if(n<=0)continue;const c=Math.exp(-this.drag[r]*e);let l=this.vx[r]*c+t*this.grav[r]*e,f=this.vy[r]*c+i*this.grav[r]*e;const u=this.x[r]+l*e,d=this.y[r]+f*e;this.x[s]=u,this.y[s]=d,this.vx[s]=l,this.vy[s]=f,this.life[s]=n,this.maxLife[s]=this.maxLife[r],this.drag[s]=this.drag[r],this.grav[s]=this.grav[r],this.size[s]=this.size[r],this.col[s*3]=this.col[r*3],this.col[s*3+1]=this.col[r*3+1],this.col[s*3+2]=this.col[r*3+2];const p=s*Dt,m=n/this.maxLife[s];o[p]=u,o[p+1]=d,o[p+2]=this.col[s*3],o[p+3]=this.col[s*3+1],o[p+4]=this.col[s*3+2],o[p+5]=m*m*(3-2*m),o[p+6]=this.size[s],s++,l=f=0}this.count=s}clear(){this.count=0}}function ri(a,e,t,i){const s=a.createShader(e);if(!s)throw new Error("createShader failed");if(a.shaderSource(s,t),a.compileShader(s),!a.getShaderParameter(s,a.COMPILE_STATUS)&&!a.isContextLost()){const o=a.getShaderInfoLog(s);throw a.deleteShader(s),new Error(`${i} shader: ${o}`)}return s}function ge(a,e,t,i,s=[]){const o=a.createProgram();if(!o)throw new Error("createProgram failed");const r=ri(a,a.VERTEX_SHADER,e,i+".vs"),n=ri(a,a.FRAGMENT_SHADER,t,i+".fs");if(a.attachShader(o,r),a.attachShader(o,n),s.forEach((f,u)=>a.bindAttribLocation(o,u,f)),a.linkProgram(o),!a.getProgramParameter(o,a.LINK_STATUS)&&!a.isContextLost())throw new Error(`${i} link: ${a.getProgramInfoLog(o)}`);a.deleteShader(r),a.deleteShader(n);const c={},l=a.getProgramParameter(o,a.ACTIVE_UNIFORMS);for(let f=0;f<l;f++){const u=a.getActiveUniform(o,f);u&&(c[u.name.replace(/\[0\]$/,"")]=a.getUniformLocation(o,u.name))}return{prog:o,u:c}}function co(a,e){const t=a.getExtension("KHR_parallel_shader_compile"),i=Object.entries(e).map(([s,[o,r,n]])=>{const c=a.createProgram(),l=(d,p)=>{const m=a.createShader(d);return a.shaderSource(m,p),a.compileShader(m),a.attachShader(c,m),m},f=l(a.VERTEX_SHADER,o),u=l(a.FRAGMENT_SHADER,r);return a.linkProgram(c),{k:s,p:c,v:f,f:u,name:n}});return{ready:()=>!t||i.every(s=>a.getProgramParameter(s.p,t.COMPLETION_STATUS_KHR)===!0||a.isContextLost()),drop:()=>{for(const s of i)a.deleteShader(s.v),a.deleteShader(s.f),a.deleteProgram(s.p)},finish:()=>{const s={};for(const o of i){if(!a.getProgramParameter(o.p,a.LINK_STATUS)&&!a.isContextLost())throw new Error(`${o.name}: ${a.getShaderInfoLog(o.v)||a.getShaderInfoLog(o.f)||a.getProgramInfoLog(o.p)}`);a.deleteShader(o.v),a.deleteShader(o.f);const r={},n=a.getProgramParameter(o.p,a.ACTIVE_UNIFORMS);for(let c=0;c<n;c++){const l=a.getActiveUniform(o.p,c);l&&(r[l.name.replace(/\[0\]$/,"")]=a.getUniformLocation(o.p,l.name))}s[o.k]={prog:o.p,u:r}}return s}}}function ft(a,e,t,i,s=null,o=a.RGBA8,r=a.RGBA){const n=a.createTexture();if(!n)throw new Error("createTexture failed");return a.bindTexture(a.TEXTURE_2D,n),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,i?a.LINEAR:a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,i?a.LINEAR:a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texImage2D(a.TEXTURE_2D,0,o,e,t,0,r,a.UNSIGNED_BYTE,s),n}function Me(a,e,t,i,s=1){const o=a.createFramebuffer();if(!o)throw new Error("createFramebuffer failed");a.bindFramebuffer(a.FRAMEBUFFER,o);const r=[],n=[];for(let l=0;l<s;l++){const f=ft(a,e,t,i);a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+l,a.TEXTURE_2D,f,0),r.push(f),n.push(a.COLOR_ATTACHMENT0+l)}a.drawBuffers(n);const c=a.checkFramebufferStatus(a.FRAMEBUFFER);if(c!==a.FRAMEBUFFER_COMPLETE&&!a.isContextLost())throw new Error("framebuffer incomplete: 0x"+c.toString(16));return a.bindFramebuffer(a.FRAMEBUFFER,null),{fb:o,tex:r,w:e,h:t}}function ut(a,e){e&&(a.deleteFramebuffer(e.fb),e.tex.forEach(t=>a.deleteTexture(t)))}const zt=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,oa=`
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
`,lo=`#version 300 es
precision highp float;
precision highp int;
${oa}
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
}`,ho=`#version 300 es
precision highp float;
precision highp int;
${oa}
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
}`,fo=`#version 300 es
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
}`,uo=`#version 300 es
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
}`,mo=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel; // 1 / source size
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,vo=`#version 300 es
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
}`,po=`#version 300 es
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
}`,go=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function bo(a,e,t){const i=e*Math.min(t,1-t),s=o=>{const r=(o+a/30)%12;return t-i*Math.max(-1,Math.min(r-3,9-r,1))};return[s(0),s(8),s(4)]}function xo(a){const e=[190,140,40,0][Yt(a)]+Gt(a)*6-Ct(a)*4;return bo((e+360)%360,.85,.55)}class yo{constructor(e,t,i,s){h(this,"kind","gl");h(this,"canvas");h(this,"view");h(this,"heatView",!1);h(this,"onLost",null);h(this,"lost",!1);h(this,"gl");h(this,"quad");h(this,"pAnim");h(this,"pScene");h(this,"pPart");h(this,"pDown");h(this,"pBlur");h(this,"pComp");h(this,"stateCur");h(this,"statePrev");h(this,"blueTex");h(this,"black");h(this,"anim");h(this,"animIdx",0);h(this,"scene",null);h(this,"b1",[]);h(this,"b2",[]);h(this,"glow");h(this,"partVao");h(this,"partBuf");h(this,"pack");h(this,"lastType");h(this,"lastWorld",null);h(this,"lastTick",-1);h(this,"needReset",!0);h(this,"particles",new aa);h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"time",0);h(this,"gw");h(this,"gh");h(this,"fboScale",1);h(this,"levelApplied",-1);h(this,"packMs",0);this.quality=s,this.canvas=e,this.gw=t,this.gh=i,this.view=new ms(t,i);const o=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!o)throw new Error("WebGL 2 unavailable");this.gl=o,e.addEventListener("webglcontextlost",u=>{u.preventDefault(),this.lost=!0,this.onLost?.()}),this.pAnim=ge(o,zt,lo,"anim",["aPos"]),this.pScene=ge(o,zt,ho,"scene",["aPos"]),this.pPart=ge(o,fo,uo,"particles",["aPos","aCol","aSize"]),this.pDown=ge(o,zt,mo,"down",["aPos"]),this.pBlur=ge(o,zt,vo,"blur",["aPos"]),this.pComp=ge(o,zt,po,"composite",["aPos"]);const r=o.createVertexArray(),n=o.createBuffer();if(!r||!n)throw new Error("buffer alloc failed");this.quad=r,o.bindVertexArray(r),o.bindBuffer(o.ARRAY_BUFFER,n),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);const c=o.createVertexArray(),l=o.createBuffer();if(!c||!l)throw new Error("buffer alloc failed");this.partVao=c,this.partBuf=l,o.bindVertexArray(c),o.bindBuffer(o.ARRAY_BUFFER,l),o.bufferData(o.ARRAY_BUFFER,this.particles.data.byteLength,o.DYNAMIC_DRAW);const f=Dt*4;o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,f,0),o.enableVertexAttribArray(1),o.vertexAttribPointer(1,4,o.FLOAT,!1,f,8),o.enableVertexAttribArray(2),o.vertexAttribPointer(2,1,o.FLOAT,!1,f,24),o.bindVertexArray(null),o.pixelStorei(o.UNPACK_ALIGNMENT,1),this.pack=new Uint8Array(t*i*4),this.lastType=new Uint8Array(t*i),this.stateCur=ft(o,t,i,!1,this.pack),this.statePrev=ft(o,t,i,!1,this.pack),this.blueTex=ft(o,t,i,!1,new Uint8Array(t*i),o.R8,o.RED),this.black=ft(o,1,1,!0,new Uint8Array([0,0,0,255])),this.glow=this.black,this.anim=[Me(o,t,i,!1,2),Me(o,t,i,!1,2)]}resize(e,t,i,s=0,o=0,r=0,n=0){this.view.layout(e,t,i,s,o,r,n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.gl,t=this.quality.level;if(t===this.levelApplied)return;this.levelApplied=t;const i=Mt[t],s=this.view,o=s.dpr,r=i.pixelRatio===0?o:Math.min(o,i.pixelRatio),n=Math.max(1,Math.round(s.cssW*r)),c=Math.max(1,Math.round(s.cssH*r));(this.canvas.width!==n||this.canvas.height!==c)&&(this.canvas.width=n,this.canvas.height=c),this.fboScale=r,ut(e,this.scene),this.b1.forEach(u=>ut(e,u)),this.b2.forEach(u=>ut(e,u)),this.scene=Me(e,n,c,!0,2);const l=Math.max(1,Math.round(n/4)),f=Math.max(1,Math.round(c/4));this.b1=[Me(e,l,f,!0),Me(e,l,f,!0)],this.b2=i.bloomLevels>1?[Me(e,Math.max(1,l>>1),Math.max(1,f>>1),!0),Me(e,Math.max(1,l>>1),Math.max(1,f>>1),!0)]:[],this.glow=this.black,this.particles.cap=i.particles}setTouch(e,t,i){this.touch.x=e,this.touch.y=t,this.touch.on=i}upload(e,t){const i=performance.now(),{type:s,energy:o,gene:r,temp:n,blue:c}=e,l=this.pack,f=this.lastType,u=this.particles,d=e.w,p=!t&&u.count<u.cap;for(let v=0;v<e.n;v++){const x=s[v],y=v<<2;l[y]=x,l[y+1]=o[v],l[y+2]=r[v];const M=n[v];l[y+3]=M<=0?0:M>=1?255:M*255|0;const _=f[v];if(p&&x!==_)this.events(v%d,v/d|0,_,x,r[v],M,c[v]);else if(p&&x===g.HEATER&&Math.random()<.004){const S=v%d,E=v/d|0;u.spawn(S+Math.random(),E+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.6,1,.45,.15,.55,-6,.8)}f[v]=x}const m=this.gl,b=this.statePrev;this.statePrev=this.stateCur,this.stateCur=b,m.bindTexture(m.TEXTURE_2D,this.stateCur),m.texSubImage2D(m.TEXTURE_2D,0,0,0,this.gw,this.gh,m.RGBA,m.UNSIGNED_BYTE,l),t&&(m.bindTexture(m.TEXTURE_2D,this.statePrev),m.texSubImage2D(m.TEXTURE_2D,0,0,0,this.gw,this.gh,m.RGBA,m.UNSIGNED_BYTE,l)),m.bindTexture(m.TEXTURE_2D,this.blueTex),m.texSubImage2D(m.TEXTURE_2D,0,0,0,this.gw,this.gh,m.RED,m.UNSIGNED_BYTE,c),this.packMs=this.packMs*.9+(performance.now()-i)*.1}events(e,t,i,s,o,r,n){const c=this.particles,l=e+.5,f=t+.5,u=Math.random();if(s===g.CRYSTAL&&i===g.FEED){if(u<.3){const d=go[o&3];c.burst(l,f,1,3,.7,d[0]*1.2,d[1]*1.2,d[2]*1.2,.35)}}else if(s===g.MESH&&n===g.MESH&&i!==g.MESH)u<.6&&c.burst(l,f,2,5,.6,.75,.6,1.4,.4);else if(s===g.REPLICATOR&&i===g.FEED){if(u<.35){const d=xo(o);c.burst(l,f,1,2.5,.9,d[0]*1.3,d[1]*1.3,d[2]*1.3,.45)}}else i===g.MESH&&s===g.FEED&&r>.7?u<.7&&c.burst(l,f,2,7,1,1.2,.5,.12,.45,-5):i===g.CRYSTAL&&s===g.FEED?u<.3&&c.burst(l,f,1,2,.8,.5,.75,1,.4,-3):s===g.EMPTY&&(i===g.MESH||i===g.CRYSTAL||i===g.WALL)&&u<.25&&c.burst(l,f,1,6,.5,.6,.65,.9,.3,4)}fullscreen(){const e=this.gl;e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,i){const s=this.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,t),i&&s.uniform1i(i,e)}draw(e,t,i){const s=this.gl;if(this.lost||s.isContextLost())return;this.applyQuality();const o=this.scene,r=Math.min(Math.max(i,0),100)/1e3;this.time=(this.time+r)%3600;const n=this.needReset||e!==this.lastWorld||e.tick<this.lastTick||e.tick-this.lastTick>16;this.needReset=!1,n&&this.particles.clear(),this.lastWorld=e,this.lastTick=e.tick,this.upload(e,n);const c=this.anim[this.animIdx],l=this.anim[this.animIdx^1];this.animIdx^=1,s.disable(s.BLEND),s.bindFramebuffer(s.FRAMEBUFFER,l.fb),s.viewport(0,0,this.gw,this.gh);let f=this.pAnim;s.useProgram(f.prog),this.bindTex(0,this.stateCur,f.u.uCur),this.bindTex(1,this.statePrev,f.u.uPrev),this.bindTex(2,this.blueTex,f.u.uBlue),this.bindTex(3,c.tex[0],f.u.uAnimA),this.bindTex(4,c.tex[1],f.u.uAnimB),s.uniform1f(f.u.uDt,r),s.uniform1f(f.u.uReset,n?1:0),s.uniform2i(f.u.uGrid,this.gw,this.gh),this.fullscreen();const u=this.fboScale,d=this.view.rect;s.bindFramebuffer(s.FRAMEBUFFER,o.fb),s.viewport(0,0,o.w,o.h),f=this.pScene,s.useProgram(f.prog),this.bindTex(0,l.tex[0],f.u.uAnimA),this.bindTex(1,l.tex[1],f.u.uAnimB),this.bindTex(2,this.glow,f.u.uGlow),s.uniform2i(f.u.uGrid,this.gw,this.gh),s.uniform2f(f.u.uRes,o.w,o.h),s.uniform3f(f.u.uView,d.x*u,d.y*u,d.scale*u),s.uniform1f(f.u.uTime,this.time);const p=this.touch;p.s+=((p.on?1:0)-p.s)*(1-Math.exp(-r*(p.on?14:4))),s.uniform4f(f.u.uTouch,p.x,p.y,p.s,0),s.uniform1f(f.u.uHeatView,this.heatView?1:0),s.uniform1f(f.u.uDetail,Mt[this.quality.level].detail),this.fullscreen();const m=this.particles;m.update(r,e.params.gx*20,e.params.gy*20),m.count>0&&(s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE),f=this.pPart,s.useProgram(f.prog),s.uniform2f(f.u.uRes,o.w,o.h),s.uniform3f(f.u.uView,d.x*u,d.y*u,d.scale*u),s.bindVertexArray(this.partVao),s.bindBuffer(s.ARRAY_BUFFER,this.partBuf),s.bufferSubData(s.ARRAY_BUFFER,0,m.data,0,m.count*Dt),s.drawArrays(s.POINTS,0,m.count),s.disable(s.BLEND));const b=(y,M,_,S)=>{s.bindFramebuffer(s.FRAMEBUFFER,S.fb),s.viewport(0,0,S.w,S.h);const E=this.pDown;s.useProgram(E.prog),this.bindTex(0,y,E.u.uSrc),s.uniform2f(E.u.uTexel,1/M,1/_),this.fullscreen()},v=y=>{const M=this.pBlur;s.useProgram(M.prog),s.bindFramebuffer(s.FRAMEBUFFER,y[1].fb),s.viewport(0,0,y[1].w,y[1].h),this.bindTex(0,y[0].tex[0],M.u.uSrc),s.uniform2f(M.u.uDir,1/y[0].w,0),this.fullscreen(),s.bindFramebuffer(s.FRAMEBUFFER,y[0].fb),this.bindTex(0,y[1].tex[0],M.u.uSrc),s.uniform2f(M.u.uDir,0,1/y[0].h),this.fullscreen()};b(o.tex[1],o.w,o.h,this.b1[0]),v(this.b1);const x=this.b2.length===2;x&&(b(this.b1[0].tex[0],this.b1[0].w,this.b1[0].h,this.b2[0]),v(this.b2)),s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,this.canvas.width,this.canvas.height),f=this.pComp,s.useProgram(f.prog),this.bindTex(0,o.tex[0],f.u.uScene),this.bindTex(1,this.b1[0].tex[0],f.u.uBloom1),this.bindTex(2,x?this.b2[0].tex[0]:this.black,f.u.uBloom2),s.uniform1f(f.u.uBloom2On,x?1:0),s.uniform1f(f.u.uBloomGain,1),s.uniform2f(f.u.uRes,this.canvas.width,this.canvas.height),this.fullscreen(),this.glow=x?this.b2[0].tex[0]:this.b1[0].tex[0]}snap(){this.needReset=!0}stats(){return{renderer:"gl",quality:Mt[this.quality.level].name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],particles:this.particles.count,packMs:Math.round(this.packMs*1e3)/1e3,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const ra=1,na=2,Ls=5,ni=6e3,_o=7,wo=3,Eo=3.2,As=(()=>{const a=[];for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++){if(t===0&&e===0)continue;const i=t*t+e*e;i<=10&&a.push([t,e,i])}return a.sort((e,t)=>e[2]-t[2]||Math.abs(e[0]*e[1])-Math.abs(t[0]*t[1])||e[1]-t[1]||e[0]-t[0]),a.map(([e,t])=>[e,t])})();function ci(a){let e=a+2654435769|0;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)&255}class To{constructor(e,t){h(this,"ox");h(this,"oy");h(this,"grow");h(this,"seed");h(this,"prevType");h(this,"events",new Int32Array(ni*Ls));h(this,"eventCount",0);h(this,"moves",0);h(this,"births",0);h(this,"deaths",0);h(this,"pOx");h(this,"pOy");h(this,"pGrow");h(this,"pSeed");h(this,"dep");h(this,"frame",0);h(this,"started",!1);this.w=e,this.h=t;const i=e*t;this.ox=new Float32Array(i),this.oy=new Float32Array(i),this.grow=new Float32Array(i),this.seed=new Uint8Array(i),this.prevType=new Uint8Array(i),this.pOx=new Float32Array(i),this.pOy=new Float32Array(i),this.pGrow=new Float32Array(i),this.pSeed=new Uint8Array(i),this.dep=new Int32Array(i)}reset(e){const t=e.n;this.prevType.set(e.type),this.ox.fill(0),this.oy.fill(0),this.grow.fill(1);for(let i=0;i<t;i++)this.seed[i]=ci(i);this.dep.fill(0),this.eventCount=0,this.started=!0}emit(e,t,i,s){if(this.eventCount>=ni)return;const o=this.eventCount++*Ls,r=this.events;r[o]=e,r[o+1]=t%this.w,r[o+2]=t/this.w|0,r[o+3]=i,r[o+4]=s}update(e,t,i=!1){if(i||!this.started){this.reset(e);return}const s=this.w,o=this.h,r=e.n,n=e.type,c=this.prevType,l=this.dep,f=++this.frame;this.eventCount=0,this.moves=this.births=this.deaths=0,this.pOx.set(this.ox),this.pOy.set(this.oy),this.pGrow.set(this.grow),this.pSeed.set(this.seed);for(let v=0;v<r;v++){const x=c[v];x!==g.EMPTY&&n[v]!==x&&(l[v]=f)}for(let v=0;v<r;v++){const x=n[v],y=c[v];if(x===y||x===g.EMPTY)continue;const M=v%s,_=v/s|0;let S=-1;for(let E=0;E<As.length;E++){const R=M+As[E][0],k=_+As[E][1];if(R<0||k<0||R>=s||k>=o)continue;const T=k*s+R;if(l[T]===f&&c[T]===x){S=T;break}}if(S>=0){l[S]=-f;let E=this.pOx[S]+(S%s-M),R=this.pOy[S]+((S/s|0)-_);Math.hypot(E,R)>wo&&(E=R=0),this.ox[v]=E,this.oy[v]=R,this.grow[v]=this.pGrow[S],this.seed[v]=this.pSeed[S],this.moves++}else this.ox[v]=0,this.oy[v]=0,this.grow[v]=0,this.seed[v]=ci(v+e.tick*7919),this.births++,this.emit(ra,v,x,y)}for(let v=0;v<r;v++)l[v]===f&&n[v]===g.EMPTY&&(this.deaths++,this.emit(na,v,c[v],g.EMPTY),this.ox[v]=this.oy[v]=0);const u=Math.exp(-22*Math.max(0,Math.min(t,.1))),d=Eo*Math.max(0,Math.min(t,.1)),p=this.ox,m=this.oy,b=this.grow;for(let v=0;v<r;v++){if(n[v]===g.EMPTY){(p[v]!==0||m[v]!==0)&&(p[v]=m[v]=0);continue}let x=p[v],y=m[v];(x!==0||y!==0)&&(x*=u,y*=u,x*x+y*y<1e-5&&(x=y=0),p[v]=x,m[v]=y),b[v]<1&&(b[v]=Math.min(1,b[v]+d))}c.set(n)}}function Ao(a,e,t){const i=a.w,s=a.h,o=t*i+e,r=a.type[o];let n=0;if(r===g.WALL)for(let c=0;c<8;c++){const l=e+Ue[c],f=t+ze[c];l>=0&&f>=0&&l<i&&f<s&&a.type[f*i+l]===g.WALL&&(n|=1<<c)}else if(r===g.MESH)for(let c=0;c<8;c+=2){const l=e+Ue[c],f=t+ze[c];if(l<0||f<0||l>=i||f>=s)continue;const u=a.type[f*i+l];(u===g.MESH||u===g.WALL)&&(n|=1<<c)}else if(r===g.CRYSTAL){const c=a.gene[o]&3,l=ji[c];for(let f=0;f<l.length;f++){const u=l[f],d=e+Ue[u],p=t+ze[u];if(d<0||p<0||d>=i||p>=s)continue;const m=p*i+d;a.type[m]===g.CRYSTAL&&(a.gene[m]&3)===c&&(n|=1<<u)}}else if(r===g.REPLICATOR||r===g.HEATER){const c=a.gene[o];for(let l=0;l<8;l++){const f=e+Ue[l],u=t+ze[l];if(f<0||u<0||f>=i||u>=s)continue;const d=u*i+f;a.type[d]===r&&(r===g.HEATER||a.gene[d]===c)&&(n|=1<<l)}}else if(r===g.EMPTY&&a.blue[o]===g.MESH)for(let c=0;c<8;c+=2){const l=e+Ue[c],f=t+ze[c];if(l<0||f<0||l>=i||f>=s)continue;const u=f*i+l;(a.blue[u]===g.MESH||a.type[u]===g.MESH)&&(n|=1<<c)}return n}const Is=`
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
`,Vt=`#version 300 es
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Ro=`#version 300 es
precision highp float;
${Is}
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
}`,ko=`#version 300 es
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
}`,Mo=`#version 300 es
precision highp float;
${Is}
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
}`,li=`#version 300 es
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
}`,So=`#version 300 es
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
}`,Fo=`#version 300 es
precision mediump float;
in vec4 vCol;
out vec4 o;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  o = vec4(vCol.rgb * exp(-r2 * 4.0) * vCol.a * 0.55, 0.0);
}`,Lo=`#version 300 es
precision mediump float;
uniform vec4 uColor;
out vec4 o;
void main() { o = uColor; }`,Co=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel;
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,Do=`#version 300 es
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
}`,Po=`#version 300 es
precision highp float;
${Is}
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
}`,Cs=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:300,detail:0,trails:!1,distort:!1,shadows:!1},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:900,detail:.6,trails:!0,distort:!1,shadows:!0},{name:"High",pixelRatio:2,bloomLevels:2,particles:1800,detail:1,trails:!0,distort:!0,shadows:!0},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:2600,detail:1,trails:!0,distort:!0,shadows:!0}],ct=20,No=3e3,hi=260,Bo=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function Uo(a,e,t){const i=e*Math.min(t,1-t),s=o=>{const r=(o+a/30)%12;return t-i*Math.max(-1,Math.min(r-3,9-r,1))};return[s(0),s(8),s(4)]}function fi(a){const e=[190,140,40,0][Yt(a)]+Gt(a)*6-Ct(a)*4;return Uo((e+360)%360,.85,.55)}const zo=[0,255,170,235,235,210,220,0];class Vo{constructor(e,t,i,s){h(this,"kind","living");h(this,"canvas");h(this,"view");h(this,"heatView",!1);h(this,"onLost",null);h(this,"onRestored",null);h(this,"lost",!1);h(this,"restores",0);h(this,"s");h(this,"gw");h(this,"gh");h(this,"tracker");h(this,"inst");h(this,"f32");h(this,"u8");h(this,"i8");h(this,"fieldData");h(this,"count",0);h(this,"particles",new aa(No));h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"time",0);h(this,"lastWorld",null);h(this,"lastTick",-1);h(this,"needReset",!0);h(this,"levelApplied",-1);h(this,"fboScale",1);h(this,"trailClear",!0);h(this,"ticksPerFrame",1);h(this,"totals",{moves:0,births:0,deaths:0,resets:0,frames:0});h(this,"packMs",0);h(this,"skip",0);h(this,"trackMs",0);this.quality=s,this.canvas=e,this.gw=t,this.gh=i,this.view=new ms(t,i);const o=t*i;this.tracker=new To(t,i),this.inst=new ArrayBuffer(o*ct),this.f32=new Float32Array(this.inst),this.u8=new Uint8Array(this.inst),this.i8=new Int8Array(this.inst),this.fieldData=new Uint8Array(o*2);const r=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!r)throw new Error("WebGL 2 unavailable");this.initGL(r),e.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(r),this.lost=!1,this.restores++,this.levelApplied=-1,this.needReset=!0,this.onRestored?.()}catch(n){console.warn("v3 renderer could not rebuild after context restore",n)}})}initGL(e){const t=(d,p)=>{if(!d)throw new Error(p+" alloc failed");return d},i=t(e.createVertexArray(),"vao");e.bindVertexArray(i);const s=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const o=t(e.createVertexArray(),"vao");e.bindVertexArray(o);const r=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const n=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,this.inst.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,ct,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!1,ct,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!1,ct,12),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,2,e.BYTE,!0,ct,16),e.vertexAttribDivisor(4,1);const c=t(e.createVertexArray(),"vao");e.bindVertexArray(c);const l=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,this.particles.data.byteLength,e.DYNAMIC_DRAW);const f=Dt*4;e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,f,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,f,8),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,f,24),e.bindVertexArray(null),e.pixelStorei(e.UNPACK_ALIGNMENT,1);const u=ft(e,1,1,!0,new Uint8Array([0,0,0,255]));this.s={gl:e,quad:i,bodyVao:o,bodyBuf:n,partVao:c,partBuf:l,pBg:ge(e,Vt,Ro,"v3.background"),pBody:ge(e,ko,Mo,"v3.body"),pPart:ge(e,li,So,"v3.particles"),pTrail:ge(e,li,Fo,"v3.trail"),pSolid:ge(e,Vt,Lo,"v3.solid"),pDown:ge(e,Vt,Co,"v3.down"),pBlur:ge(e,Vt,Do,"v3.blur"),pComp:ge(e,Vt,Po,"v3.composite"),field:ft(e,this.gw,this.gh,!0,this.fieldData,e.RG8,e.RG),black:u,scene:null,b1:[],b2:[],trail:null,glow:u}}get level(){return Cs[this.quality.level]}resize(e,t,i,s=0,o=0,r=0,n=0){this.view.layout(e,t,i,s,o,r,n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.quality.level;if(e===this.levelApplied)return;this.levelApplied=e;const t=this.s,i=t.gl,s=Cs[e],o=this.view,r=s.pixelRatio===0?o.dpr:Math.min(o.dpr,s.pixelRatio),n=Math.max(1,Math.round(o.cssW*r)),c=Math.max(1,Math.round(o.cssH*r));(this.canvas.width!==n||this.canvas.height!==c)&&(this.canvas.width=n,this.canvas.height=c),this.fboScale=r,ut(i,t.scene),t.b1.forEach(u=>ut(i,u)),t.b2.forEach(u=>ut(i,u)),ut(i,t.trail),t.scene=Me(i,n,c,!0,2);const l=Math.max(1,Math.round(n/4)),f=Math.max(1,Math.round(c/4));t.b1=[Me(i,l,f,!0),Me(i,l,f,!0)],t.b2=s.bloomLevels>1?[Me(i,Math.max(1,l>>1),Math.max(1,f>>1),!0),Me(i,Math.max(1,l>>1),Math.max(1,f>>1),!0)]:[],t.trail=s.trails?Me(i,Math.max(1,n>>1),Math.max(1,c>>1),!0):null,this.trailClear=!0,t.glow=t.black,this.particles.cap=s.particles}setTouch(e,t,i){this.touch.x=e,this.touch.y=t,this.touch.on=i}pack(e){const t=performance.now(),{type:i,energy:s,gene:o,temp:r,blue:n}=e,c=e.w,l=this.tracker,f=this.f32,u=this.u8,d=this.i8,p=this.fieldData,m=this.particles,b=m.count<m.cap;let v=0;for(let x=0;x<e.n;x++){const y=i[x],M=r[x],_=M<=0?0:M>=1?255:M*255|0;p[x*2+1]=_;const S=y===g.EMPTY&&n[x]===g.MESH;if(y===g.EMPTY&&!S){p[x*2]=0;continue}const E=S?_o:y;p[x*2]=zo[E];const R=x%c,k=x/c|0,T=l.ox[x],A=l.oy[x],D=v*5;f[D]=R+.5+T,f[D+1]=k+.5+A;const L=v*ct;u[L+8]=E,u[L+9]=s[x],u[L+10]=o[x],u[L+11]=_,u[L+12]=Ao(e,R,k),u[L+13]=l.seed[x],u[L+14]=S?255:l.grow[x]*255|0,u[L+15]=0;const G=T*42,F=A*42;d[L+16]=G>127?127:G<-127?-127:G|0,d[L+17]=F>127?127:F<-127?-127:F|0,v++,b&&y===g.HEATER&&Math.random()<.006&&m.spawn(R+Math.random(),k+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.7,1.3,.5,.15,.5,-6,.8)}this.count=v,this.packMs=this.packMs*.9+(performance.now()-t)*.1}events(e){const t=this.tracker,i=this.particles,s=t.eventCount;if(s===0||i.count>=i.cap)return;const o=s>hi?hi/s:1,r=t.events,n=e.w;for(let c=0;c<s;c++){if(o<1&&Math.random()>o)continue;const l=c*Ls,f=r[l],u=r[l+1],d=r[l+2],p=r[l+3],m=r[l+4],b=u+.5,v=d+.5,x=d*n+u;if(f===ra)if(p===g.CRYSTAL&&m===g.FEED){const y=Bo[e.gene[x]&3];i.burst(b,v,2,2.6,.55,y[0]*1.5,y[1]*1.5,y[2]*1.5,.32)}else if(p===g.MESH&&e.blue[x]===g.MESH&&m===g.EMPTY)for(let y=0;y<4;y++){const M=Math.random()*Math.PI*2,_=1.3+Math.random()*.6;i.spawn(b+Math.cos(M)*_,v+Math.sin(M)*_,-Math.cos(M)*_*3.2,-Math.sin(M)*_*3.2,.32,.9,.75,1.7,.36,0,.6)}else if(p===g.REPLICATOR&&m===g.FEED){const y=fi(e.gene[x]);i.burst(b,v,2,2.2,.8,y[0]*1.4,y[1]*1.4,y[2]*1.4,.38)}else p===g.FEED&&m===g.MESH?(i.burst(b,v,3,6,1,1.4,.55,.14,.42,-5),i.burst(b,v,1,4,.7,.6,.45,1,.3,6)):p===g.FEED&&m===g.CRYSTAL?i.burst(b,v,2,2.5,.8,.55,.85,1.2,.3,4):m===g.EMPTY&&this.ticksPerFrame<=2&&Math.random()<.35&&i.burst(b,v,1,1.2,.35,.7,.75,.95,.3);else if(f===na)if(p===g.FEED)for(let y=0;y<8;y+=2){const M=u+(y===0?1:y===4?-1:0),_=d+(y===2?1:y===6?-1:0);if(M<0||_<0||M>=n||_>=e.h)continue;if(e.type[_*n+M]===g.MESH){i.spawn(b,v,(M-u)*5,(_-d)*5,.28,.95,.75,1.3,.32,0,.5);break}}else if(p===g.MESH||p===g.CRYSTAL||p===g.WALL){const y=p===g.MESH?[.6,.48,1.1]:p===g.CRYSTAL?[.5,.9,1.2]:[.45,.5,.62];i.burst(b,v,3,5,.9,y[0],y[1],y[2],.34,7)}else if(p===g.REPLICATOR){const y=fi(e.gene[x]);i.burst(b,v,1,1.5,1.1,y[0]*.6,y[1]*.6,y[2]*.6,.4,-1)}else p===g.HEATER&&i.burst(b,v,3,4,.8,1.4,.5,.15,.4,-4);if(i.count>=i.cap)break}}fullscreen(){const e=this.s.gl;e.bindVertexArray(this.s.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,i){const s=this.s.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,t),i&&s.uniform1i(i,e)}draw(e,t,i){const s=this.s,o=s.gl;if(this.lost||o.isContextLost())return;this.applyQuality();const r=s.scene,n=this.level,c=Math.min(Math.max(i,0),100)/1e3;this.time=(this.time+c)%3600;const l=e.tick-this.lastTick,f=this.needReset||e!==this.lastWorld||l<0||l>48;this.ticksPerFrame=l>0&&!f?l:this.ticksPerFrame,this.needReset=!1,f&&(this.particles.clear(),this.trailClear=!0),this.lastWorld=e,this.lastTick=e.tick;const u=performance.now();this.tracker.update(e,c,f);const d=this.totals;d.frames++,f?d.resets++:(d.moves+=this.tracker.moves,d.births+=this.tracker.births,d.deaths+=this.tracker.deaths),f||this.events(e),this.trackMs=this.trackMs*.9+(performance.now()-u)*.1,this.pack(e),this.particles.update(c,e.params.gx*20,e.params.gy*20),o.bindTexture(o.TEXTURE_2D,s.field),o.texSubImage2D(o.TEXTURE_2D,0,0,0,this.gw,this.gh,o.RG,o.UNSIGNED_BYTE,this.fieldData),o.bindBuffer(o.ARRAY_BUFFER,s.bodyBuf),o.bufferSubData(o.ARRAY_BUFFER,0,this.u8,0,this.count*ct);const p=this.particles;p.count>0&&(o.bindBuffer(o.ARRAY_BUFFER,s.partBuf),o.bufferSubData(o.ARRAY_BUFFER,0,p.data,0,p.count*Dt));const m=this.fboScale,b=this.view.rect,v=b.x*m,x=b.y*m,y=b.scale*m,M=this.touch;M.s+=((M.on?1:0)-M.s)*(1-Math.exp(-c*(M.on?14:4))),o.disable(o.BLEND),o.bindFramebuffer(o.FRAMEBUFFER,r.fb),o.viewport(0,0,r.w,r.h);let _=s.pBg;o.useProgram(_.prog),o.uniform2f(_.u.uRes,r.w,r.h),o.uniform3f(_.u.uView,v,x,y),o.uniform2f(_.u.uGrid,this.gw,this.gh),this.bindTex(0,s.field,_.u.uField),this.bindTex(1,s.glow,_.u.uGlow),o.uniform1f(_.u.uTime,this.time),o.uniform4f(_.u.uTouch,M.x,M.y,M.s,0),o.uniform1f(_.u.uShadows,n.shadows?1:0),o.uniform1f(_.u.uDetail,n.detail),this.fullscreen(),this.count>0&&!(this.skip&1)&&(o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),_=s.pBody,o.useProgram(_.prog),o.uniform2f(_.u.uRes,r.w,r.h),o.uniform3f(_.u.uView,v,x,y),o.uniform1f(_.u.uScale,y),o.uniform1f(_.u.uTime,this.time),this.bindTex(0,s.glow,_.u.uGlow),o.uniform4f(_.u.uTouch,M.x,M.y,M.s,0),o.uniform1f(_.u.uDetail,n.detail),o.uniform1f(_.u.uHeatView,this.heatView?1:0),o.bindVertexArray(s.bodyVao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,this.count)),p.count>0&&!(this.skip&2)&&(o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),_=s.pPart,o.useProgram(_.prog),o.uniform2f(_.u.uRes,r.w,r.h),o.uniform3f(_.u.uView,v,x,y),o.uniform1f(_.u.uSizeK,2.4),o.bindVertexArray(s.partVao),o.drawArrays(o.POINTS,0,p.count));const S=s.trail;if(S){o.bindFramebuffer(o.FRAMEBUFFER,S.fb),o.viewport(0,0,S.w,S.h),this.trailClear&&(o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),this.trailClear=!1),o.enable(o.BLEND),_=s.pSolid,o.useProgram(_.prog);const D=1-Math.pow(1-.16,c*60);if(o.blendFunc(o.ZERO,o.ONE_MINUS_SRC_ALPHA),o.uniform4f(_.u.uColor,0,0,0,Math.min(1,Math.max(.02,D))),this.fullscreen(),o.blendEquation(o.FUNC_REVERSE_SUBTRACT),o.blendFunc(o.ONE,o.ONE),o.uniform4f(_.u.uColor,1.5/255,1.5/255,1.5/255,0),this.fullscreen(),o.blendEquation(o.FUNC_ADD),p.count>0){_=s.pTrail,o.useProgram(_.prog),o.uniform2f(_.u.uRes,S.w,S.h);const L=S.w/r.w;o.uniform3f(_.u.uView,v*L,x*L,y*L),o.uniform1f(_.u.uSizeK,2),o.bindVertexArray(s.partVao),o.drawArrays(o.POINTS,0,p.count)}}o.disable(o.BLEND);const E=(A,D,L,G)=>{o.bindFramebuffer(o.FRAMEBUFFER,G.fb),o.viewport(0,0,G.w,G.h);const F=s.pDown;o.useProgram(F.prog),this.bindTex(0,A,F.u.uSrc),o.uniform2f(F.u.uTexel,1/D,1/L),this.fullscreen()},R=A=>{const D=s.pBlur;o.useProgram(D.prog),o.bindFramebuffer(o.FRAMEBUFFER,A[1].fb),o.viewport(0,0,A[1].w,A[1].h),this.bindTex(0,A[0].tex[0],D.u.uSrc),o.uniform2f(D.u.uDir,1/A[0].w,0),this.fullscreen(),o.bindFramebuffer(o.FRAMEBUFFER,A[0].fb),this.bindTex(0,A[1].tex[0],D.u.uSrc),o.uniform2f(D.u.uDir,0,1/A[0].h),this.fullscreen()};E(r.tex[1],r.w,r.h,s.b1[0]),R(s.b1);const k=s.b2.length===2;k&&(E(s.b1[0].tex[0],s.b1[0].w,s.b1[0].h,s.b2[0]),R(s.b2)),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,this.canvas.width,this.canvas.height),_=s.pComp,o.useProgram(_.prog),this.bindTex(0,r.tex[0],_.u.uScene),this.bindTex(1,s.b1[0].tex[0],_.u.uBloom1),this.bindTex(2,k?s.b2[0].tex[0]:s.black,_.u.uBloom2),this.bindTex(3,S?S.tex[0]:s.black,_.u.uTrail),this.bindTex(4,s.field,_.u.uField),o.uniform1f(_.u.uBloom2On,k?1:0),o.uniform1f(_.u.uTrailOn,S?1:0),o.uniform1f(_.u.uDistort,n.distort?1:0),o.uniform2f(_.u.uRes,this.canvas.width,this.canvas.height);const T=this.canvas.width/r.w;o.uniform3f(_.u.uView,v*T,x*T,y*T),o.uniform2f(_.u.uGrid,this.gw,this.gh),o.uniform1f(_.u.uTime,this.time),this.fullscreen(),s.glow=k?s.b2[0].tex[0]:s.b1[0].tex[0]}snap(){this.needReset=!0}stats(){const e=this.level;return{renderer:"living",engine:"v3",quality:e.name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],bodies:this.count,particles:this.particles.count,moves:this.tracker.moves,births:this.tracker.births,deaths:this.tracker.deaths,ticksPerFrame:this.ticksPerFrame,totals:{...this.totals},packMs:Math.round(this.packMs*1e3)/1e3,trackMs:Math.round(this.trackMs*1e3)/1e3,trails:e.trails,distort:e.distort,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.s.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const es=()=>{const a=new Float32Array(16);return a[0]=a[5]=a[10]=a[15]=1,a};function Io(a,e,t){for(let i=0;i<4;i++){const s=t[i*4],o=t[i*4+1],r=t[i*4+2],n=t[i*4+3];a[i*4]=e[0]*s+e[4]*o+e[8]*r+e[12]*n,a[i*4+1]=e[1]*s+e[5]*o+e[9]*r+e[13]*n,a[i*4+2]=e[2]*s+e[6]*o+e[10]*r+e[14]*n,a[i*4+3]=e[3]*s+e[7]*o+e[11]*r+e[15]*n}return a}function qo(a,e,t,i,s,o=0,r=0){const n=1/Math.tan(e/2);return a.fill(0),a[0]=n/t,a[5]=n,a[8]=-o,a[9]=-r,a[10]=(s+i)/(i-s),a[11]=-1,a[14]=2*s*i/(i-s),a}function Oo(a,e,t,i,s,o,r,n=0,c=1,l=0){let f=e-s,u=t-o,d=i-r,p=Math.hypot(f,u,d)||1;f/=p,u/=p,d/=p;let m=c*d-l*u,b=l*f-n*d,v=n*u-c*f;p=Math.hypot(m,b,v)||1,m/=p,b/=p,v/=p;const x=u*v-d*b,y=d*m-f*v,M=f*b-u*m;return a[0]=m,a[1]=x,a[2]=f,a[3]=0,a[4]=b,a[5]=y,a[6]=u,a[7]=0,a[8]=v,a[9]=M,a[10]=d,a[11]=0,a[12]=-(m*e+b*t+v*i),a[13]=-(x*e+y*t+M*i),a[14]=-(f*e+u*t+d*i),a[15]=1,a}function Ho(a,e){const t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],n=e[5],c=e[6],l=e[7],f=e[8],u=e[9],d=e[10],p=e[11],m=e[12],b=e[13],v=e[14],x=e[15],y=t*n-i*r,M=t*c-s*r,_=t*l-o*r,S=i*c-s*n,E=i*l-o*n,R=s*l-o*c,k=f*b-u*m,T=f*v-d*m,A=f*x-p*m,D=u*v-d*b,L=u*x-p*b,G=d*x-p*v;let F=y*G-M*L+_*D+S*A-E*T+R*k;return F?(F=1/F,a[0]=(n*G-c*L+l*D)*F,a[1]=(s*L-i*G-o*D)*F,a[2]=(b*R-v*E+x*S)*F,a[3]=(d*E-u*R-p*S)*F,a[4]=(c*A-r*G-l*T)*F,a[5]=(t*G-s*A+o*T)*F,a[6]=(v*_-m*R-x*M)*F,a[7]=(f*R-d*_+p*M)*F,a[8]=(r*L-n*A+l*k)*F,a[9]=(i*A-t*L-o*k)*F,a[10]=(m*E-b*_+x*y)*F,a[11]=(u*_-f*E-p*y)*F,a[12]=(n*T-r*D-c*k)*F,a[13]=(t*D-i*T+s*k)*F,a[14]=(b*M-m*S-v*y)*F,a[15]=(f*S-u*M+d*y)*F,a):null}const Ds=(a,e,t)=>a<e?e:a>t?t:a,$o=(a,e,t)=>{const i=Ds((t-a)/(e-a),0,1);return i*i*(3-2*i)},Ht=1.2;class Go extends ms{constructor(){super(...arguments);h(this,"proj",es());h(this,"viewM",es());h(this,"viewProj",es());h(this,"inv",es());h(this,"eye",[0,0,1]);h(this,"fovy",34*Math.PI/180);h(this,"basePitch",.2);h(this,"macroPitch",.58);h(this,"orbit",{yaw:0,pitch:0});h(this,"vista",0);h(this,"near",1);h(this,"far",2e3)}update(){const t=this.fit,i=this.camera,s=t.scale*i.zoom*(1-.28*this.vista),o=Math.tan(this.fovy/2),r=this.cssH/(s*2*o),n=Ds(this.basePitch+this.macroPitch*$o(1,6,i.zoom)+this.orbit.pitch,-.2,1.2),c=Ds(this.orbit.yaw,-.9,.9),l=i.cx,f=-i.cy,u=Ht,d=l+r*Math.sin(c)*Math.cos(n),p=f+r*Math.sin(n),m=u+r*Math.cos(n)*Math.cos(c);this.eye=[d,p,m];const b=t.x+t.w/2,v=t.y+t.h/2,x=b/this.cssW*2-1,y=1-v/this.cssH*2-.18*this.vista;this.near=Math.max(.5,r*.05),this.far=r*4+400,qo(this.proj,this.fovy,this.cssW/this.cssH,this.near,this.far,x,y),Oo(this.viewM,d,p,m,l,f,u),Io(this.viewProj,this.proj,this.viewM),Ho(this.inv,this.viewProj)}toGrid(t,i){this.update();const s=t/this.cssW*2-1,o=1-i/this.cssH*2,r=ui(this.inv,s,o,-1),n=ui(this.inv,s,o,1),c=n[2]-r[2],l=Math.abs(c)<1e-9?0:(Ht-r[2])/c,f=r[0]+(n[0]-r[0])*l,u=r[1]+(n[1]-r[1])*l;return{x:f,y:-u}}toCell(t,i){const s=this.toGrid(t,i),o=Math.floor(s.x),r=Math.floor(s.y);return o<0||r<0||o>=this.gw||r>=this.gh?null:{x:o,y:r}}project(t,i,s){const o=this.viewProj,r=o[0]*t+o[4]*i+o[8]*s+o[12],n=o[1]*t+o[5]*i+o[9]*s+o[13],c=o[3]*t+o[7]*i+o[11]*s+o[15];return{x:(r/c+1)/2*this.cssW,y:(1-n/c)/2*this.cssH}}}function ui(a,e,t,i){const s=a[0]*e+a[4]*t+a[8]*i+a[12],o=a[1]*e+a[5]*t+a[9]*i+a[13],r=a[2]*e+a[6]*t+a[10]*i+a[14],n=a[3]*e+a[7]*t+a[11]*i+a[15];return[s/n,o/n,r/n]}const fs=1,qs=2,Pt=new Uint8Array(8);Pt[g.MESH]=1;Pt[g.CRYSTAL]=1;Pt[g.REPLICATOR]=1;Pt[g.WALL]=1;class Xo{constructor(e,t,i=600){h(this,"n");h(this,"presence");h(this,"visMat");h(this,"prevType");h(this,"field");h(this,"attr");h(this,"cls");h(this,"dyn");h(this,"wv");h(this,"waveAcc",0);h(this,"waveGain",0);h(this,"touch",{x:0,y:0,on:!1});h(this,"events");h(this,"lastTick",-1);h(this,"frames",0);h(this,"maxDepth",4);h(this,"shapes",[]);this.w=e,this.h=t,this.eventCap=i,this.n=e*t,this.presence=new Float32Array(this.n),this.visMat=new Uint8Array(this.n),this.prevType=new Uint8Array(this.n),this.field=new Uint8Array(this.n*4),this.attr=new Uint8Array(this.n*4),this.cls=new Uint8Array(this.n*4),this.dyn=new Float32Array(this.n*2),this.wv=new Float32Array(this.n),this.events={count:0,x:new Int16Array(i),y:new Int16Array(i),mat:new Uint8Array(i),kind:new Uint8Array(i)}}update(e,t){const i=this.n,s=e.type,o=this.presence,r=this.visMat,n=this.prevType,c=this.events;c.count=0;const l=this.lastTick<0||e.tick<this.lastTick||e.tick-this.lastTick>48,f=l?1:1-Math.exp(-t/65),u=l?1:1-Math.exp(-t/50),d=this.w;if(!l&&e.tick!==this.lastTick)for(let E=0;E<i;E++){const R=n[E],k=s[E];if(R!==k){if(c.count>=this.eventCap)break;if(Pt[R]&&R!==g.WALL){const T=c.count++;c.x[T]=E%d,c.y[T]=E/d|0,c.mat[T]=R,c.kind[T]=fs}else if(Pt[k]&&k!==g.WALL){const T=c.count++;c.x[T]=E%d,c.y[T]=E/d|0,c.mat[T]=k,c.kind[T]=qs}}}const p=this.shapes,m=this.maxDepth,b=this.field,v=this.attr,x=this.cls,y=e.temp,M=e.energy,_=e.gene,S=e.params.ambient;for(let E=0;E<i;E++){const R=s[E];let k=o[E];R!==0?(r[E]!==R&&(r[E]===0&&(k=l?1:k),r[E]=R),k+=(1-k)*f):(k-=k*u,k<.004&&(k=0,r[E]=0)),o[E]=k,n[E]=R;const T=r[E],A=p[T],D=E*4;if(T===0||!A)b[D]=0,b[D+1]=0,b[D+3]=0;else{const F=k*A.cover;b[D]=F*255+.5|0,b[D+1]=F*A.depth/m*255+.5|0,b[D+3]=k*A.grain*255+.5|0}let L=(y[E]-Math.max(S,.3))*1.6;R===g.HEATER&&(L=1),b[D+2]=L<=0?0:L>=1?255:L*255|0;const G=k*255+.5|0;x[D]=T===g.REPLICATOR?G:0,x[D+1]=T===g.CRYSTAL?G:0,x[D+2]=T===g.MESH?G:0,x[D+3]=T===g.WALL||T===g.FEED||T===g.HEATER?G:0,v[D]=T,v[D+1]=M[E],v[D+2]=_[E],v[D+3]=Math.min(255,Math.max(0,y[E]*255))|0}return this.closeGaps(),this.deform(l?0:t),this.lastTick=e.tick,this.frames++,l}deform(e){const t=this.n,i=this.w,s=this.h,o=this.dyn,r=this.wv,n=this.events,c=this.presence;if(e<=0){o.fill(0),r.fill(0),this.waveAcc=0;return}const l=Math.exp(-e/280);for(let u=0;u<t;u++)o[u*2+1]*=l;const f=this.waveGain;for(let u=0;u<n.count;u++){const d=n.y[u]*i+n.x[u],p=n.kind[u]===fs;o[d*2+1]=Math.max(o[d*2+1],p?.8:1),f>0&&(r[d]+=p?-40:30)}if(!(f<=0)){if(this.touch.on){const u=this.touch.x|0,d=this.touch.y|0;for(let p=-2;p<=2;p++)for(let m=-2;m<=2;m++){const b=u+m,v=d+p;b>0&&v>0&&b<i-1&&v<s-1&&(r[v*i+b]-=3*e/16.7)}}for(this.waveAcc=Math.min(this.waveAcc+e,67);this.waveAcc>=16.7;){this.waveAcc-=16.7;for(let u=1;u<s-1;u++){let d=u*i+1;for(let p=1;p<i-1;p++,d++){const m=o[d*2],b=o[(d-1)*2]+o[(d+1)*2]+o[(d-i)*2]+o[(d+i)*2]-4*m,v=c[d]>.3?.9:.55;r[d]=(r[d]+b*.2*60)*v-m*1.5}}for(let u=0;u<t;u++){const d=o[u*2]+r[u]/60;o[u*2]=d>1.5?1.5:d<-1.5?-1.5:d}}}}closeGaps(){const e=this.w,t=this.h,i=this.field,s=this.visMat,o=this.presence,r=this.maxDepth;for(let n=1;n<t-1;n++)for(let c=1;c<e-1;c++){const l=n*e+c,f=s[l];if(f===g.CRYSTAL||f===g.MESH||f===g.WALL)continue;const u=s[l-1],d=s[l+1],p=s[l-e],m=s[l+e],b=u===g.WALL||u===g.MESH||u===g.CRYSTAL?u:d===g.WALL||d===g.MESH||d===g.CRYSTAL?d:0;if(b&&(p===b||m===b?b:0)&&f!==g.FEED){const k=this.shapes[b];if(k&&k.cover>0){const T=.42*k.cover,A=l*4,D=T*255+.5|0;D>i[A]&&(i[A]=D,i[A+1]=Math.max(i[A+1],T*k.depth/r*255+.5|0))}}let x=0,y=0,M=0;for(let k=-1;k<=1;k++)for(let T=-1;T<=1;T++){if(!T&&!k)continue;const A=l+k*e+T,D=s[A];(D===g.CRYSTAL||D===g.MESH)&&(y===0||D===y)&&(y=D,x++,M+=o[A])}if(x<5)continue;const _=this.shapes[y];if(!_)continue;const S=M/x*.9*_.cover,E=l*4,R=S*255+.5|0;R>i[E]&&(i[E]=R,i[E+1]=Math.max(i[E+1],S*_.depth/r*255+.5|0),i[E+3]=0)}}}const oe={pbr:1,micro:2,ao:4,ssr:8,refr:16,taa:32,vol:64,edge:128,p3:256},ts=oe.edge|oe.p3|oe.vol,di=oe.micro|oe.ao,mi=oe.ssr|oe.refr|oe.taa,ss=[[2,3],[4,5]],ca=oe.ssr|oe.refr|oe.taa|oe.vol,xt={micro:0,ao:1,ssr:2,refr:3,vol:5,p3:7},Ps=[1,1,1,1,1,1,1,1];function vi(a){if(!a)return"";let e=`#define V10 1
uniform vec4 u_fx10a;
uniform vec4 u_fx10b;
`;for(const[t,i]of Object.entries(oe))a&i&&(e+=`#define V10_${t.toUpperCase()} 1
`);return e}const pi={1:[.56,.57,.58],2:[.93,.71,.38],6:[.955,.638,.538]};function Yo(a,e){const t=new Float64Array(27);for(let r=0;r<6;r++)for(let n=0;n<e;n++)for(let c=0;c<e;c++){const l=(c+.5)/e*2-1,f=(n+.5)/e*2-1,u=r===0?[1,-f,-l]:r===1?[-1,-f,l]:r===2?[l,1,f]:r===3?[l,-1,-f]:r===4?[l,-f,1]:[-l,-f,-1],d=1+l*l+f*f,p=Math.sqrt(d),m=4/(e*e*d*p),b=u[0]/p,v=u[1]/p,x=u[2]/p,y=[.282095,.488603*v,.488603*x,.488603*b,1.092548*b*v,1.092548*v*x,.315392*(3*x*x-1),1.092548*b*x,.546274*(b*b-v*v)],M=(n*e+c)*4,_=a[r],S=_[M+3]/255*8;for(let E=0;E<9;E++)for(let R=0;R<3;R++)t[E*3+R]+=_[M+R]/255*S*y[E]*m}const i=[1,2/3,2/3,2/3,.25,.25,.25,.25,.25],s=[.282095,.488603,.488603,.488603,1.092548,1.092548,.315392,1.092548,.546274],o=new Float32Array(27);for(let r=0;r<9;r++)for(let n=0;n<3;n++)o[r*3+n]=t[r*3+n]*i[r]*s[r];return o}const Wo=`
uniform vec3 u_sh10[9]; // ambient light: the sky, land and studio panels the reflections show, as spherical harmonics
vec3 ambient10(vec3 n) {
  vec3 c = u_sh10[0] + u_sh10[1] * n.y + u_sh10[2] * n.z + u_sh10[3] * n.x
         + u_sh10[4] * (n.x * n.y) + u_sh10[5] * (n.y * n.z) + u_sh10[6] * (3.0 * n.z * n.z - 1.0)
         + u_sh10[7] * (n.x * n.z) + u_sh10[8] * (n.x * n.x - n.y * n.y);
  return max(c, vec3(0.0));
}
// Fresnel for metals with a tint near grazing (the "F82" form: Kutz, Hasan and Edmondson 2021), so coloured metals keep
// their hue toward the edge instead of washing out to white; dielectrics use tint 1, which is Schlick's formula
vec3 fresnel10(vec3 F0, float c, float tint) {
  float m = 1.0 - c, m2 = m * m, m5 = m2 * m2 * m;
  vec3 f = F0 + (1.0 - F0) * m5;
  // value Schlick gives at cos = 1/7, pulled down by the tint
  vec3 fb = F0 + (1.0 - F0) * 0.462664;
  return clamp(f - fb * (1.0 - tint) * 17.6513 * c * m5 * m, 0.0, 1.0);
}
// height-correlated Smith visibility (Heitz 2014)
float vis10(float NoV, float NoL, float a) {
  float a2 = a * a;
  return 0.5 / max(NoL * sqrt(NoV * NoV * (1.0 - a2) + a2) + NoV * sqrt(NoL * NoL * (1.0 - a2) + a2), 1e-4);
}
vec3 pbr10(vec3 N, vec3 V, vec3 albedo, float metal, float rough, float shadow, float ao) {
  rough = clamp(rough, 0.045, 1.0);
  float a = rough * rough;
  vec3 L = u_lightDir, H = normalize(L + V);
  float NoV = max(dot(N, V), 1e-3), NoL = max(dot(N, L), 0.0), NoH = max(dot(N, H), 0.0), VoH = max(dot(V, H), 0.0);
  vec3 F0 = mix(vec3(0.04), albedo, metal);
  float tint = mix(1.0, 0.72, metal);
  // directional reflectance of the rough surface, and what bounces between its facets instead of being lost
  float dfg0 = envBRDFApprox(vec3(0.0), rough, NoV).r, dfg1 = envBRDFApprox(vec3(1.0), rough, NoV).r;
  vec3 ess = mix(vec3(dfg0), vec3(dfg1), F0); // the approximation is linear in F0
  float gz = 1.0 - NoV; gz *= gz; gz *= gz; // near grazing a coloured metal keeps its hue
  ess *= 1.0 - (1.0 - tint) * 0.7 * gz;
  vec3 comp = 1.0 + F0 * (1.0 / max(dfg1, 0.2) - 1.0);
  // the key light is a softbox that the reflection cube already holds, so its highlight comes from the cube (one light, one
  // highlight); a narrow part stands for the sun behind it, which the cube cannot hold
  vec3 spec = D_GGX(NoH, a) * vis10(NoV, NoL, a) * fresnel10(F0, VoH, tint) * comp * 0.5;
  vec3 kd = (1.0 - ess * comp) * (1.0 - metal);  // light that was not reflected is what is left to scatter
  vec3 direct = (kd * albedo / PI + spec) * u_lightCol * 3.2 * NoL * shadow;
#ifdef V8_MAT
  vec3 R = reflect(-V, dot(g_bent8, g_bent8) > 0.0 ? g_bent8 : N);
#else
  vec3 R = reflect(-V, N);
#endif
#ifdef V10_AO
  // 10.4: ambient light arrives from the open direction; a reflection is hidden when it looks outside the open cone
  vec3 Nb = dot(g_bent10, g_bent10) > 0.0 ? normalize(mix(N, g_bent10, u_fx10a.y * 0.8)) : N;
  float cone = sqrt(max(1.0 - ao, 0.0));
  float so = mix(1.0, smoothstep(cone - 0.25 - a, cone + 0.25 + a, dot(R, Nb)), smoothstep(0.98, 0.7, ao)) * mix(1.0, ao, sqrt(a));
  vec3 envS = envStudio(R, rough) * ess * comp * mix(0.6, 1.0, shadow) * so;
  vec3 envD = ambient10(Nb) * albedo * kd * aoTint10(ao, albedo);
#else
  float so = clamp(pow(NoV + ao, exp2(-16.0 * a - 1.0)) - 1.0 + ao, 0.0, 1.0);
  vec3 envS = envStudio(R, rough) * ess * comp * mix(0.6, 1.0, shadow) * so;
  vec3 envD = ambient10(N) * albedo * kd * ao;
#endif
  return direct + envS + envD;
}
`,jo=9,At=[{bit:oe.pbr,rel:1,name:"Physical materials",note:"measured metals, light from the sky and land"},{bit:oe.micro,rel:2,name:"Fine shadows",idx:xt.micro},{bit:oe.ssr,rel:3,name:"Reflections of matter",idx:xt.ssr},{bit:oe.ao,rel:4,name:"Ambient occlusion",idx:xt.ao},{bit:oe.vol,rel:5,name:"Light in the air",idx:xt.vol,max:200},{bit:oe.refr,rel:6,name:"Crystal refraction",idx:xt.refr},{bit:oe.taa,rel:7,name:"Steady reflections",note:"while the view moves"},{bit:oe.edge,rel:7,name:"Smooth edges"},{bit:oe.p3,rel:8,name:"Wide colour",idx:xt.p3}].filter(a=>a.rel<=jo),St=At.reduce((a,e)=>a|e.bit,0),gi={metal:0,organic:1,nano:2,materials:3},Ot={shape:{depth:0,cover:0,grain:0},albedo:[0,0,0],metal:0,rough:1,emit:0,emitColor:[0,0,0],special:0,sss:0},pe=a=>({...Ot,...a});function is(a){const e=Math.hypot(a[0],a[1],a[2]);return[a[0]/e,a[1]/e,a[2]/e]}const bi={metal:{id:"metal",name:"A · Programmable metal",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:is([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const a=[];return a[g.EMPTY]=Ot,a[g.WALL]=pe({shape:{depth:3.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),a[g.FEED]=pe({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.46,special:3}),a[g.CRYSTAL]=pe({shape:{depth:2.9,cover:1,grain:0},albedo:[.14,.62,.58],metal:.15,rough:.05,special:1,emit:.1,emitColor:[.3,1,.85]}),a[g.MESH]=pe({shape:{depth:2.3,cover:1,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),a[g.REPLICATOR]=pe({shape:{depth:2.1,cover:1,grain:.15},albedo:[.92,.94,.97],metal:1,rough:.16,special:2}),a[g.HEATER]=pe({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:.55,emitColor:[1,.42,.12]}),a})()},organic:{id:"organic",name:"B · Artificial biology",maxDepth:4,iso:[.08,.66,.5,1],plate:[.02,0,.6,1],light:{dir:is([-.45,.7,.6]),color:[1,.95,.9]},exposure:1.15,bloom:.7,mats:(()=>{const a=[];return a[g.EMPTY]=Ot,a[g.WALL]=pe({shape:{depth:3.2,cover:1,grain:0},albedo:[.62,.52,.42],rough:.5,sss:.9}),a[g.FEED]=pe({shape:{depth:1.9,cover:.95,grain:.85},albedo:[.92,.85,.42],rough:.3,special:3,sss:.6}),a[g.CRYSTAL]=pe({shape:{depth:2.8,cover:1,grain:0},albedo:[.5,.95,.95],rough:.15,special:1,sss:.75,emit:.2,emitColor:[.3,1,.9]}),a[g.MESH]=pe({shape:{depth:2.4,cover:1,grain:0},albedo:[.85,.38,.82],rough:.35,special:4,sss:.55}),a[g.REPLICATOR]=pe({shape:{depth:2.5,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.5}),a[g.HEATER]=pe({shape:{depth:2.6,cover:1,grain:0},albedo:[1,.32,.22],rough:.4,special:5,emit:1.4,emitColor:[1,.3,.12],sss:.8}),a})()},nano:{id:"nano",name:"C · Nanostructures",maxDepth:4,iso:[.16,.6,0,.35],plate:[.085,.35,.48,1],light:{dir:is([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const a=[];return a[g.EMPTY]=Ot,a[g.WALL]=pe({shape:{depth:2.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),a[g.FEED]=pe({shape:{depth:0,cover:0,grain:0},albedo:[.95,.72,.38],metal:1,rough:.28,special:3}),a[g.CRYSTAL]=pe({shape:{depth:0,cover:0,grain:0},albedo:[.3,.95,.82],metal:.2,rough:.06,special:1}),a[g.MESH]=pe({shape:{depth:0,cover:0,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),a[g.REPLICATOR]=pe({shape:{depth:0,cover:0,grain:0},albedo:[.92,.94,.97],metal:1,rough:.12,special:2}),a[g.HEATER]=pe({shape:{depth:0,cover:0,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:1.6,emitColor:[1,.42,.12]}),a})()},materials:{id:"materials",name:"v5 · Advanced materials",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:is([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.6,wave:.45,shell:3.3,phys:1,mats:(()=>{const a=[];return a[g.EMPTY]=Ot,a[g.WALL]=pe({shape:{depth:3.4,cover:1,grain:0},albedo:[.46,.48,.52],metal:1,rough:.3}),a[g.FEED]=pe({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.42,special:3}),a[g.CRYSTAL]=pe({shape:{depth:3.2,cover:1,grain:0},albedo:[.14,.62,.58],metal:0,rough:.03,special:1,emit:.12,emitColor:[.3,1,.85]}),a[g.MESH]=pe({shape:{depth:.9,cover:1,grain:0},albedo:[.56,.46,1],metal:.7,rough:.32,special:4}),a[g.REPLICATOR]=pe({shape:{depth:2.6,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.55}),a[g.HEATER]=pe({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.56,.36],metal:1,rough:.36,special:5,emit:.6,emitColor:[1,.42,.12]}),a})()}};function Rs(a,e=!1){const t=new Float32Array(32),i=new Float32Array(32),s=new Float32Array(24);return a.mats.forEach((o,r)=>{o&&(t.set([...e&&a.id==="materials"&&pi[r]?pi[r]:o.albedo,o.metal],r*4),i.set([o.rough,o.emit,o.special,o.sss],r*4),s.set(o.emitColor,r*3))}),{A:t,B:i,E:s}}function Ko(a,e,t,i,s){const o=Math.round((t-a)*s)+1,r=Math.round((i-e)*s)+1,n=new Float32Array(o*r*2);for(let f=0;f<r;f++)for(let u=0;u<o;u++){const d=(f*o+u)*2;n[d]=a+u/(o-1)*(t-a),n[d+1]=e+f/(r-1)*(i-e)}const c=new Uint32Array((o-1)*(r-1)*6);let l=0;for(let f=0;f<r-1;f++)for(let u=0;u<o-1;u++){const d=f*o+u,p=d+1,m=d+o,b=m+1;u+f&1?(c[l++]=d,c[l++]=m,c[l++]=p,c[l++]=p,c[l++]=m,c[l++]=b):(c[l++]=d,c[l++]=m,c[l++]=b,c[l++]=d,c[l++]=b,c[l++]=p)}return{pos:n,idx:c}}class Ze{constructor(){h(this,"p",[]);h(this,"n",[]);h(this,"i",[])}tri(e,t,i,s=!1,o){const r=this.p.length/3;let n,c,l;const f=t[0]-e[0],u=t[1]-e[1],d=t[2]-e[2],p=i[0]-e[0],m=i[1]-e[1],b=i[2]-e[2];n=u*b-d*m,c=d*p-f*b,l=f*m-u*p;const v=Math.hypot(n,c,l)||1;n/=v,c/=v,l/=v;for(const x of[e,t,i])if(this.p.push(x[0],x[1],x[2]),s&&o){const y=x[0]-o[0],M=x[1]-o[1],_=x[2]-o[2],S=Math.hypot(y,M,_)||1;this.n.push(y/S,M/S,_/S)}else this.n.push(n,c,l);this.i.push(r,r+1,r+2)}build(){return{pos:new Float32Array(this.p),nrm:new Float32Array(this.n),idx:new Uint16Array(this.i)}}}function Qo(a){const e=(1+Math.sqrt(5))/2;let t=[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]].map(s=>{const o=Math.hypot(s[0],s[1],s[2]);return[s[0]/o,s[1]/o,s[2]/o]}),i=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let s=0;s<a;s++){const o=new Map,r=(c,l)=>{const f=c<l?`${c}_${l}`:`${l}_${c}`,u=o.get(f);if(u!==void 0)return u;const d=[(t[c][0]+t[l][0])/2,(t[c][1]+t[l][1])/2,(t[c][2]+t[l][2])/2],p=Math.hypot(d[0],d[1],d[2]);return t.push([d[0]/p,d[1]/p,d[2]/p]),o.set(f,t.length-1),t.length-1},n=[];for(const[c,l,f]of i){const u=r(c,l),d=r(l,f),p=r(f,c);n.push([c,u,p],[l,d,u],[f,p,d],[u,d,p])}i=n,t=t.slice()}return{v:t,f:i}}function ks(a,e,t,i){const{v:s,f:o}=Qo(i);for(const[r,n,c]of o){const l=[r,n,c].map(u=>[e[0]+s[u][0]*t[0],e[1]+s[u][1]*t[1],e[2]+s[u][2]*t[2]]),f=a.p.length/3;for(let u=0;u<3;u++){const d=[r,n,c][u];a.p.push(l[u][0],l[u][1],l[u][2]);const p=s[d][0]/t[0],m=s[d][1]/t[1],b=s[d][2]/t[2],v=Math.hypot(p,m,b);a.n.push(p/v,m/v,b/v)}a.i.push(f,f+1,f+2)}}function Ms(a,e,t,i,s,o,r,n){const c=s/2,l=o/2,f=[];for(const u of[-1,1])for(const d of[-1,1])for(const p of[0,1]){const m=e+u*c,b=t+d*l,v=i+p*r;f.push([m-u*n,b,v],[m,b-d*n,v],[m,b,v-(p?1:-1)*n])}cs(a,f)}function xi(a,e,t,i,s,o){const r=[];for(const n of[-1,1])for(const c of[-1,1])for(const l of[0,1])r.push([a+n*i/2,e+c*s/2,t+l*o]);return r}let $t=!1;function cs(a,e){const t=e.length,i=[0,0,0];for(const n of e)i[0]+=n[0]/t,i[1]+=n[1]/t,i[2]+=n[2]/t;const s=[];for(let n=0;n<t;n++)for(let c=n+1;c<t;c++)for(let l=c+1;l<t;l++){const f=e[n],u=e[c],d=e[l],p=u[0]-f[0],m=u[1]-f[1],b=u[2]-f[2],v=d[0]-f[0],x=d[1]-f[1],y=d[2]-f[2];let M=m*y-b*x,_=b*v-p*y,S=p*x-m*v;const E=Math.hypot(M,_,S);if(E<1e-9)continue;M/=E,_/=E,S/=E;let R=0,k=0;for(let L=0;L<t;L++){const G=(e[L][0]-f[0])*M+(e[L][1]-f[1])*_+(e[L][2]-f[2])*S;if(G>1e-6?R++:G<-1e-6&&k++,R&&k)break}if(R&&k)continue;const T=(i[0]-f[0])*M+(i[1]-f[1])*_+(i[2]-f[2])*S,A=$t&&T>0?-1:1,D=`${Math.round(M*A*1e4)},${Math.round(_*A*1e4)},${Math.round(S*A*1e4)}`;s.push([n,c,l,$t?0:T>0?1:0,0]),s[s.length-1].key=D}const o=new Map,r=new Map;for(const n of s){const c=n.key,l=o.get(c)??new Set;l.add(n[0]),l.add(n[1]),l.add(n[2]),o.set(c,l),r.set(c,n[3])}for(const[n,c]of o){const[l,f,u]=n.split(",").map(R=>Number(R)/1e4);let d=[l,f,u];r.get(n)&&(d=[-l,-f,-u]);const p=[...c],m=[0,0,0];for(const R of p)m[0]+=e[R][0]/p.length,m[1]+=e[R][1]/p.length,m[2]+=e[R][2]/p.length;const b=Math.abs(d[0])<.9?[1,0,0]:[0,1,0];let v=d[1]*b[2]-d[2]*b[1],x=d[2]*b[0]-d[0]*b[2],y=d[0]*b[1]-d[1]*b[0];const M=Math.hypot(v,x,y);v/=M,x/=M,y/=M;const _=d[1]*y-d[2]*x,S=d[2]*v-d[0]*y,E=d[0]*x-d[1]*v;p.sort((R,k)=>{const T=e[R],A=e[k],D=Math.atan2((T[0]-m[0])*_+(T[1]-m[1])*S+(T[2]-m[2])*E,(T[0]-m[0])*v+(T[1]-m[1])*x+(T[2]-m[2])*y),L=Math.atan2((A[0]-m[0])*_+(A[1]-m[1])*S+(A[2]-m[2])*E,(A[0]-m[0])*v+(A[1]-m[1])*x+(A[2]-m[2])*y);return D-L});for(let R=1;R+1<p.length;R++){const k=e[p[0]],T=e[p[R]],A=e[p[R+1]],D=a.p.length/3;a.p.push(...k,...T,...A),a.n.push(...d,...d,...d);const L=(T[1]-k[1])*(A[2]-k[2])-(T[2]-k[2])*(A[1]-k[1]),G=(T[2]-k[2])*(A[0]-k[0])-(T[0]-k[0])*(A[2]-k[2]),F=(T[0]-k[0])*(A[1]-k[1])-(T[1]-k[1])*(A[0]-k[0]);L*d[0]+G*d[1]+F*d[2]>=0?a.i.push(D,D+1,D+2):a.i.push(D,D+2,D+1)}}}function Zo(a){const e=Array.from(a.pos),t=Array.from(a.nrm),i=Array.from(a.idx),s=a.pos.length/3;let o=0,r=0,n=0;for(let c=0;c<s;c++)o+=a.pos[c*3]/s,r+=a.pos[c*3+1]/s,n+=a.pos[c*3+2]/s;for(let c=0;c<i.length;c+=3){const l=i[c],f=i[c+1],u=i[c+2],d=l*3,p=f*3,m=u*3,b=a.pos,v=b[p]-b[d],x=b[p+1]-b[d+1],y=b[p+2]-b[d+2],M=b[m]-b[d],_=b[m+1]-b[d+1],S=b[m+2]-b[d+2],E=x*S-y*_,R=y*M-v*S,k=v*_-x*M,T=(b[d]+b[p]+b[m])/3-o,A=(b[d+1]+b[p+1]+b[m+1])/3-r,D=(b[d+2]+b[p+2]+b[m+2])/3-n;if(E*T+R*A+k*D>=0)continue;const L=[l,u,f];for(let G=0;G<3;G++){const F=L[G]*3;i[c+G]=e.length/3,e.push(a.pos[F],a.pos[F+1],a.pos[F+2]),t.push(-a.nrm[F],-a.nrm[F+1],-a.nrm[F+2])}}if(e.length/3>65535)throw new Error("orientOutward: too many vertices");return{pos:new Float32Array(e),nrm:new Float32Array(t),idx:new Uint16Array(i)}}const yi=[!0,!0,!1,!1,!1,!1,!1,!1],Jo=[!0,!0,!0,!1,!0,!0,!0,!0];function _i(a=!1){const e=$t;$t=a;try{return er()}finally{$t=e}}function er(){const a=[];{const e=new Ze;ks(e,[0,0,.4],[.42,.42,.36],1),a.push(e.build())}{const e=new Ze,t=[];for(let i=0;i<6;i++){const s=i/6*Math.PI*2;t.push([Math.cos(s)*.48,Math.sin(s)*.48,.62])}cs(e,[...t,[0,0,1.55],[0,0,.05]]),a.push(e.build())}{const e=new Ze;Ms(e,0,0,.35,.5,.5,.5,.1),a.push(e.build())}{const e=new Ze;ks(e,[0,0,.42],[.46,.34,.32],1),ks(e,[.22,0,.62],[.15,.15,.12],1),a.push(e.build())}{const e=new Ze;Ms(e,0,0,0,.94,.94,.9,.16),a.push(e.build())}{const e=new Ze;Ms(e,.5,0,.5,1,.16,.16,.04),a.push(e.build())}{const e=new Ze;cs(e,xi(0,0,.35,.5,.5,.5)),a.push(e.build())}{const e=new Ze;cs(e,xi(.5,0,.5,1,.16,.16)),a.push(e.build())}return a}const Rt=8;class wi{constructor(e){h(this,"x");h(this,"y");h(this,"z");h(this,"vx");h(this,"vy");h(this,"vz");h(this,"life");h(this,"max");h(this,"size");h(this,"r");h(this,"g");h(this,"b");h(this,"tx");h(this,"ty");h(this,"kind");h(this,"gs");h(this,"out");h(this,"count",0);h(this,"cap");this.capacity=e;const t=()=>new Float32Array(e);this.x=t(),this.y=t(),this.z=t(),this.vx=t(),this.vy=t(),this.vz=t(),this.life=t(),this.max=t(),this.size=t(),this.r=t(),this.g=t(),this.b=t(),this.tx=t(),this.ty=t(),this.kind=new Uint8Array(e),this.gs=t(),this.out=new Float32Array(e*Rt),this.cap=e}spawn(e,t,i,s,o,r,n,c,l,f,u,d=NaN,p=NaN,m=0,b=1){if(this.count>=this.cap)return;const v=this.count++;this.kind[v]=m,this.gs[v]=b,this.x[v]=e,this.y[v]=t,this.z[v]=i,this.vx[v]=s,this.vy[v]=o,this.vz[v]=r,this.life[v]=this.max[v]=n,this.size[v]=c,this.r[v]=l,this.g[v]=f,this.b[v]=u,this.tx[v]=d,this.ty[v]=p}step(e,t,i,s,o){let r=0;const n=Math.exp(-o*e);for(;r<this.count;){if(this.life[r]-=e,this.life[r]<=0){this.kill(r);continue}if(this.tx[r]===this.tx[r]){const c=1-Math.exp(-e*9);this.x[r]+=(this.tx[r]-this.x[r])*c,this.y[r]+=(this.ty[r]-this.y[r])*c,this.z[r]+=(.9-this.z[r])*c}else{const c=s*this.gs[r];this.vx[r]=this.vx[r]*n+t*c*e,this.vy[r]=this.vy[r]*n+i*c*e,this.vz[r]=this.vz[r]*n-c*.6*e,this.x[r]+=this.vx[r]*e,this.y[r]+=this.vy[r]*e,this.z[r]+=this.vz[r]*e,this.z[r]<.15&&(this.z[r]=.15,this.vz[r]=Math.abs(this.vz[r])*.35,this.vx[r]*=.6,this.vy[r]*=.6)}r++}return this.count}kill(e){const t=--this.count;e!==t&&(this.x[e]=this.x[t],this.y[e]=this.y[t],this.z[e]=this.z[t],this.vx[e]=this.vx[t],this.vy[e]=this.vy[t],this.vz[e]=this.vz[t],this.life[e]=this.life[t],this.max[e]=this.max[t],this.size[e]=this.size[t],this.r[e]=this.r[t],this.g[e]=this.g[t],this.b[e]=this.b[t],this.tx[e]=this.tx[t],this.ty[e]=this.ty[t],this.kind[e]=this.kind[t],this.gs[e]=this.gs[t])}pack(e){const t=this.out;for(let i=0;i<this.count;i++){const s=this.life[i]/this.max[i],o=i*Rt;t[o]=this.x[i],t[o+1]=this.y[i],t[o+2]=this.z[i],t[o+3]=this.size[i]*(e?.4+.6*s:1),t[o+4]=this.r[i],t[o+5]=this.g[i],t[o+6]=this.b[i],t[o+7]=this.kind[i]+Math.min(.999,s*2.5)}return this.count}clear(){this.count=0}}const Os={k:0,c:0,damp:.5,sag:0,burst:0,pull:0,crack:0},Oe=[];Oe[g.EMPTY]=Os;Oe[g.WALL]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};Oe[g.HEATER]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};Oe[g.FEED]={k:70,c:50,damp:.86,sag:2,burst:10,pull:4,crack:0};Oe[g.CRYSTAL]={k:420,c:260,damp:.9,sag:0,burst:16,pull:8,crack:18};Oe[g.MESH]={k:170,c:190,damp:.93,sag:1,burst:12,pull:10,crack:7};Oe[g.REPLICATOR]={k:42,c:120,damp:.965,sag:7,burst:9,pull:7,crack:0};const la=new Float32Array(8),ha=new Float32Array(8),fa=new Float32Array(8),ua=new Float32Array(8),da=new Float32Array(8);for(let a=0;a<8;a++){const e=Oe[a]??Os;la[a]=e.k,ha[a]=e.c,fa[a]=e.damp,ua[a]=e.sag,da[a]=a===g.CRYSTAL?1.6:a===g.MESH?1.2:a===g.REPLICATOR?.7:1}const Ei=32896,Je=1.3,et=1/60,Ss=160,as=64;class tr{constructor(e,t){h(this,"n");h(this,"phys");h(this,"phys32");h(this,"flow");h(this,"ux");h(this,"uy");h(this,"vx");h(this,"vy");h(this,"dmg");h(this,"energy");h(this,"tFast");h(this,"tSlow");h(this,"front");h(this,"heal");h(this,"melt");h(this,"scratch");h(this,"walkers",[]);h(this,"acc",0);h(this,"lastTouch",{x:0,y:0,on:!1});h(this,"settled",!1);h(this,"parity",0);h(this,"debris",{count:0,x:new Float32Array(as),y:new Float32Array(as),mat:new Uint8Array(as)});h(this,"gain",1);h(this,"idle",!1);h(this,"rnd",2654435769);this.w=e,this.h=t;const i=this.n=e*t;this.phys=new Uint8Array(i*4),this.phys32=new Uint32Array(this.phys.buffer);for(let s=0;s<i;s++)this.phys32[s]=Ei;this.flow=new Uint8Array(i*4),this.ux=new Float32Array(i),this.uy=new Float32Array(i),this.vx=new Float32Array(i),this.vy=new Float32Array(i),this.dmg=new Float32Array(i),this.energy=new Float32Array(i),this.tFast=new Float32Array(i),this.tSlow=new Float32Array(i),this.front=new Float32Array(i),this.heal=new Float32Array(i),this.melt=new Float32Array(i),this.scratch=new Float32Array(i)}rand(){let e=this.rnd;return e^=e<<13,e^=e>>>17,e^=e<<5,this.rnd=e>>>0,this.rnd/4294967296}reset(e){this.ux.fill(0),this.uy.fill(0),this.vx.fill(0),this.vy.fill(0),this.dmg.fill(0),this.front.fill(0),this.heal.fill(0),this.melt.fill(0),this.walkers.length=0,this.acc=0;const t=e.temp,i=e.energy,s=e.type;for(let o=0;o<this.n;o++)this.tFast[o]=this.tSlow[o]=t[o],this.energy[o]=s[o]===g.MESH||s[o]===g.REPLICATOR?i[o]/255:0;this.settled=!1}update(e,t,i,s,o){s&&this.reset(e);const r=this.n,n=this.w,c=this.h,l=t.presence,f=t.visMat,u=this.ux,d=this.uy,p=this.vx,m=this.vy,b=Math.min(Math.max(i,0),100)/1e3,v=this.gain;this.debris.count=0;const x=t.events;if(!s){const Y=Math.min(x.count,220);for(let W=0;W<Y;W++){const B=x.count<=Y?W:Math.floor(W*x.count/Y),O=x.x[B],$=x.y[B],V=x.mat[B],J=Oe[V]??Os,he=x.kind[B]===fs,te=(he?J.burst:-J.pull)*v;if(te!==0)for(let ne=-2;ne<=2;ne++)for(let K=-2;K<=2;K++){if(!K&&!ne)continue;const ce=O+K,de=$+ne;if(ce<1||de<1||ce>=n-1||de>=c-1)continue;const ie=Math.hypot(K,ne);if(ie>2.3)continue;const me=de*n+ce,ye=te/ie*(1-ie/3);p[me]+=K/ie*ye,m[me]+=ne/ie*ye}const ve=$*n+O;he?(J.crack>0&&this.walkers.length<Ss&&this.rand()<(V===g.CRYSTAL?.35:.2)&&this.startCrack(O,$,V),this.dmg[ve]=Math.max(this.dmg[ve],.8)):x.kind[B]===qs&&(this.heal[ve]=1)}}this.stepCracks(t);const y=e.temp,M=e.energy,_=e.type,S=b*2,E=1-Math.exp(-S/.12),R=1-Math.exp(-S/.9),k=1-Math.exp(-S/.25),T=1-Math.exp(-S/.35),A=Math.exp(-S/2.4),D=Math.exp(-S/1.6),L=Math.exp(-S/.8),G=Math.exp(-S/.7),F=S*1.6,j=this.energy,H=this.scratch,fe=this.tFast,C=this.tSlow,se=this.front,Q=this.melt,ee=this.dmg,we=this.heal;let ue=0;this.parity^=1;for(let Y=this.parity;Y<c;Y+=2){const W=(Y+1)*n;for(let B=Y*n;B<W;B++){const O=y[B],$=fe[B]+=(O-fe[B])*E,V=C[B]+=(O-C[B])*R,J=($-V)*6;se[B]=J>0?J>1?1:J:0;const he=_[B],te=he===g.MESH||he===g.REPLICATOR?M[B]*(1/255):0;j[B]+=(te-j[B])*k;const ve=f[B];let ne=0;if(O>.5&&(ve===g.CRYSTAL||ve===g.MESH||ve===g.REPLICATOR||ve===g.FEED)){const ie=O>=.8?1:(O-.5)*3.3333333333333335;ne=ie*ie*(3-2*ie)*l[B]}const K=Q[B];if(ne!==0||K!==0){const ie=K+(ne-K)*T;Q[B]=ie<.004?0:ie}let ce=ee[B];ce>0&&(ce*=ve===g.CRYSTAL?A:ve===g.MESH?D:L,ce-=we[B]*F,ee[B]=ce<.01?0:ce,ue++);const de=we[B];de!==0&&(we[B]=de<.01?0:de*G)}}for(let Y=1;Y<c-1;Y++){let W=Y*n+1;for(let B=1;B<n-1;B++,W++){if(l[W]<.3){H[W]=j[W]*.9;continue}const O=j[W-1]+j[W+1]+j[W-n]+j[W+n]-4*j[W];H[W]=j[W]+O*.12}}for(let Y=1;Y<c-1;Y++)for(let W=1,B=Y*n+1;W<n-1;W++,B++)j[B]=H[B];const Qe=e.params.gx,He=e.params.gy;this.acc=Math.min(this.acc+b,et*2);let $e=0,Fe=0;o.on&&this.lastTouch.on&&($e=o.x-this.lastTouch.x,Fe=o.y-this.lastTouch.y),this.lastTouch.on=o.on,this.lastTouch.x=o.x,this.lastTouch.y=o.y;let U=0;for(;this.acc>=et;){if(this.acc-=et,o.on){const $=o.x,V=o.y,J=4.5,he=Math.max(1,Math.floor($-J)),te=Math.min(n-2,Math.ceil($+J)),ve=Math.max(1,Math.floor(V-J)),ne=Math.min(c-2,Math.ceil(V+J));for(let K=ve;K<=ne;K++)for(let ce=he;ce<=te;ce++){const de=ce+.5-$,ie=K+.5-V,me=Math.hypot(de,ie);if(me>J)continue;const ye=K*n+ce;if(l[ye]<.1)continue;const _e=1-me/J,Ee=150*_e*v*et;me>.3&&(p[ye]+=de/me*Ee,m[ye]+=ie/me*Ee),p[ye]+=$e*7*_e*v,m[ye]+=Fe*7*_e*v}$e=Fe=0}const Y=30*v,W=this.melt,B=this.dmg,O=He*n+Qe;for(let $=1;$<c-1;$++){let V=$*n+1;for(let J=1;J<n-1;J++,V++){const he=l[V],te=f[V];if(he<.05||te===0){if(u[V]!==0||d[V]!==0){const Ne=u[V]*.7,rt=d[V]*.7;u[V]=Ne<.002&&Ne>-.002?0:Ne,d[V]=rt<.002&&rt>-.002?0:rt,p[V]=0,m[V]=0}continue}const ve=W[V],ne=la[te]*(1-.8*ve),K=u[V],ce=d[V];let de=0,ie=0,me=0;l[V-1]>.05&&(de+=u[V-1],ie+=d[V-1],me++),l[V+1]>.05&&(de+=u[V+1],ie+=d[V+1],me++),l[V-n]>.05&&(de+=u[V-n],ie+=d[V-n],me++),l[V+n]>.05&&(de+=u[V+n],ie+=d[V+n],me++);const ye=ha[te]*(1-.5*ve)*(1-.7*B[V]);let _e=-ne*K+ye*(de-me*K)-(y[V+1]-y[V-1])*Y,Ee=-ne*ce+ye*(ie-me*ce)-(y[V+n]-y[V-n])*Y;const Te=(ua[te]+40*ve)*he*v;if(Te>0){const Ne=l[V+O]>.3?Te*.35:Te;_e+=Qe*Ne,Ee+=He*Ne}const Pe=fa[te],at=(p[V]+_e*et)*Pe,ot=(m[V]+Ee*et)*Pe;p[V]=at,m[V]=ot}}for(let $=0;$<r;$++){const V=p[$],J=m[$];if(V===0&&J===0){(u[$]!==0||d[$]!==0)&&U++;continue}let he=u[$]+V*et,te=d[$]+J*et;he=he>Je?Je:he<-Je?-Je:he,te=te>Je?Je:te<-Je?-Je:te,he<.002&&he>-.002&&V<.05&&V>-.05&&(he=0,p[$]=0),te<.002&&te>-.002&&J<.05&&J>-.05&&(te=0,m[$]=0),u[$]=he,d[$]=te,(he!==0||te!==0)&&U++}}const N=this.phys32,q=this.flow,z=this.dmg,X=this.front,I=this.heal,re=this.melt,Z=ue>0||this.walkers.length>0;let le=ue+this.walkers.length+U;for(let Y=0;Y<c;Y++){const W=Y===0||Y===c-1;for(let B=0,O=Y*n;B<n;B++,O++){const $=u[O],V=d[O];let J=0;if(!W&&B>0&&B<n-1&&l[O]>.05){const de=(u[O+1]-u[O-1])*.5,ie=(d[O+n]-d[O-n])*.5,me=(u[O+n]-u[O-n]+d[O+1]-d[O-1])*.25,ye=de*de+ie*ie+2*me*me;if(ye>1e-6&&(J=Math.sqrt(ye)*4*da[f[O]]),Z){let _e=z[O-1];const Ee=z[O+1],Te=z[O-n],Pe=z[O+n];Ee>_e&&(_e=Ee),Te>_e&&(_e=Te),Pe>_e&&(_e=Pe),J+=_e*.45}J>1&&(J=1)}const he=z[O];$===0&&V===0&&J===0&&he===0?N[O]=Ei:N[O]=128.5+$*98&255|(128.5+V*98&255)<<8|(J*255+.5&255)<<16|(he*255+.5&255)<<24;const te=O*4,ve=j[O];q[te]=ve<=0?0:ve>=1?255:ve*255|0;const ne=X[O],K=I[O],ce=re[O];q[te+1]=ne*255|0,q[te+2]=K*255|0,q[te+3]=ce*255|0,(ne>.02||K>0||ce>.02)&&le++}}this.idle=this.settled&&le===0,this.settled=le===0}startCrack(e,t,i){const s=Oe[i];let o;i===g.CRYSTAL?o=Math.floor(this.rand()*6)*(Math.PI/3)+(this.rand()-.5)*.25:o=Math.floor(this.rand()*4)*(Math.PI/2);const r=s.crack*(.5+this.rand());this.walkers.push({x:e+.5,y:t+.5,dx:Math.cos(o),dy:Math.sin(o),mat:i,life:r,branch:i===g.CRYSTAL?2:0,grace:4}),this.walkers.length<Ss&&this.walkers.push({x:e+.5,y:t+.5,dx:-Math.cos(o),dy:-Math.sin(o),mat:i,life:r*.7,branch:0,grace:4})}stepCracks(e){const t=this.w,i=this.h,s=e.presence,o=e.visMat,r=this.walkers,n=2;for(let c=r.length-1;c>=0;c--){const l=r[c];let f=!0;for(let u=0;u<n&&f;u++){l.x+=l.dx,l.y+=l.dy;const d=(this.rand()-.5)*(l.mat===g.CRYSTAL?.12:.05),p=l.dx-l.dy*d,m=l.dy+l.dx*d,b=Math.hypot(p,m);l.dx=p/b,l.dy=m/b;const v=l.x|0,x=l.y|0;if(v<1||x<1||v>=t-1||x>=i-1){f=!1;break}const y=x*t+v;if(o[y]!==l.mat||s[y]<.3){if(l.grace>0){l.grace--,this.dmg[y]=Math.max(this.dmg[y],.9);continue}f=!1;break}l.grace=2,this.dmg[y]=1;const M=-l.dy,_=l.dx,S=(l.mat===g.CRYSTAL?14:9)*this.gain;for(let R=-1;R<=1;R+=2)for(let k=1;k<=2;k++){const T=Math.round(l.x+M*R*k-.5),A=Math.round(l.y+_*R*k-.5);if(T<1||A<1||T>=t-1||A>=i-1)continue;const D=A*t+T;this.vx[D]+=M*R*S/k,this.vy[D]+=_*R*S/k}const E=this.debris;if(E.count<as&&this.rand()<.22){const R=E.count++;E.x[R]=l.x,E.y[R]=l.y,E.mat[R]=l.mat}if(--l.life<=0){f=!1;break}if(l.branch>0&&this.rand()<.12&&r.length<Ss){l.branch--;const R=(this.rand()<.5?1:-1)*(Math.PI/3),k=Math.cos(R),T=Math.sin(R);r.push({x:l.x,y:l.y,dx:l.dx*k-l.dy*T,dy:l.dx*T+l.dy*k,mat:l.mat,life:l.life*.6,branch:0,grace:0})}}f||(r[c]=r[r.length-1],r.pop())}}}const sr=()=>`${xe}
uniform sampler2D u_cacheA;
uniform sampler2D u_occ;
uniform vec4 u_cacheRect;
uniform vec2 u_grid;
uniform vec3 u_lightDir;
uniform float u_maxDepth;
in vec2 v_uv;
out vec4 o;
vec2 g2uv(vec2 g) { return (g - u_cacheRect.xy) / (u_cacheRect.zw - u_cacheRect.xy); }
float hAt(vec2 g) { return textureLod(u_cacheA, g2uv(g), 0.0).r; }
void main() {
  vec2 g = mix(u_cacheRect.xy, u_cacheRect.zw, v_uv);
  vec4 A = textureLod(u_cacheA, v_uv, 0.0);
  float h = A.r;
  vec3 N = vec3(A.g, A.b, sqrt(max(1.0 - dot(A.gb, A.gb), 0.0))); // world: y up
  // ---- shadow: march toward the light over the finished heights; steps start inside one texel, so small relief counts
  vec3 L = vec3(u_lightDir.x, -u_lightDir.y, u_lightDir.z); // grid space (y down)
  float sh = 1.0, t = 0.2;
  bool lattice = textureLod(u_occ, g / u_grid, 3.0).r > 0.0;
  vec3 p = vec3(g, h + 0.03);
  for (int i = 0; i < 17; i++) {
    vec3 q = p + L * t;
    if (q.z > u_maxDepth + 1.6) break;
    float c = (q.z - hAt(q.xy)) / (0.05 + 0.17 * t);
    sh = min(sh, smoothstep(-0.2, 0.55, c));
    if (lattice && q.z < 1.45) {
      // nodes and struts: their true boxes over the carrier (geometry.ts kinds 2 and 5, standing at 0.55)
      ivec2 ci = ivec2(floor(q.xy));
      if (all(greaterThanEqual(ci, ivec2(0))) && all(lessThan(ci, ivec2(u_grid)))) {
        float oc = texelFetch(u_occ, ci, 0).r;
        if (oc > 0.2) {
          vec2 a = abs(fract(q.xy) - 0.5);
          float w = 0.02 + 0.1 * t;
          float node = 1.0 - smoothstep(0.25 - w, 0.25 + w, max(a.x, a.y));
          float strut = (1.0 - smoothstep(0.08 - w, 0.08 + w, min(a.x, a.y))) * smoothstep(1.0, 1.06, q.z) * smoothstep(1.27, 1.21, q.z);
          sh = min(sh, 1.0 - max(node * smoothstep(1.45, 1.36, q.z), strut * 0.9) * smoothstep(0.2, 0.6, oc));
        }
      }
    }
    t *= 1.27;
  }
  // ---- occlusion: how high the surroundings rise above this point's own plane, in six directions at four distances
  // (horizon-based occlusion after Bavoil and Sainz 2008, over a height field; own code), and the direction left open
  float occ = 0.0; vec3 bent = N;
  const float R[4] = float[4](0.45, 1.2, 2.9, 6.5);
  const float F[4] = float[4](1.0, 0.95, 0.82, 0.6);
  for (int k = 0; k < 6; k++) {
    float an = (float(k) + 0.25) * 1.0471976;
    vec2 d = vec2(cos(an), sin(an));
    float s = 0.0;
    for (int j = 0; j < 4; j++) {
      vec2 e = d * R[j];
      vec3 v = vec3(e.x, -e.y, hAt(g + e) - h);
      s = max(s, dot(v, N) / length(v) * F[j]);
    }
    s = clamp(s, 0.0, 1.0);
    occ += s * s;
    bent -= vec3(d.x, -d.y, 0.0) * s * 0.5;
  }
  bent = normalize(bent);
  float ao = pow(clamp(1.0 - occ / 6.0 * 1.1, 0.0, 1.0), 1.4); // a little deeper than measured: the field is smoother than the matter it stands for
  if (lattice) {
    // the carrier under the nodes sees less sky (their boxes are not in the height map)
    float oc = textureLod(u_occ, g / u_grid, 0.0).r;
    vec2 a = abs(fract(g) - 0.5);
    ao *= 1.0 - 0.45 * oc * (1.0 - smoothstep(0.2, 0.55, max(a.x, a.y)));
  }
  o = vec4(sh, ao, bent.xy * 0.5 + 0.5);
}`,ir=`
#if defined(V10_MICRO) || defined(V10_AO)
uniform sampler2D u_cacheC;
#endif
#ifdef V10_AO
vec3 g_bent10 = vec3(0.0); // open direction at the shaded point (zero: not set)
// light that bounces between the walls of a bright crevice (Jimenez and others 2016), so pale matter does not go grey
vec3 aoTint10(float ao, vec3 alb) {
  vec3 a = 2.0404 * alb - 0.3324, b = -4.7951 * alb + 0.6417, c = 2.7552 * alb + 0.6903;
  return max(vec3(ao), ((ao * a + b) * ao + c) * ao);
}
#endif
`,P={sky:1,skyEnv:2,skyGlow:4,terrain:8,ground:16,rain:32,snow:64,veg:128,clouds:256,shadows:512,detail:1024},je=[{id:"clear",name:"Clear afternoon",zenith:[.09,.2,.5],horizon:[.55,.63,.72],ground:[.075,.08,.055],falloff:9,mieG:.78,mie:.9,haze:.2,sun:40},{id:"deep",name:"Deep atmosphere",zenith:[.012,.035,.11],horizon:[.3,.22,.17],ground:[.028,.026,.026],falloff:22,mieG:.86,mie:1.4,haze:.1,sun:30}],Hs=`
#ifdef V9_CLOUDS
// v9.5 cloud deck: fractal value noise (after Inigo Quilez's articles on noise and fbm; own code) on a plane above the
// land, seen through d. Clouds crowd and thin toward the horizon and fade into its haze; the sun lights their edges,
// thicker parts darken, and weather adds cover and darkens them. They drift with the wind slider.
float h9c(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn9c(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h9c(i), h9c(i + vec2(1, 0)), u.x), mix(h9c(i + vec2(0, 1)), h9c(i + vec2(1, 1)), u.x), u.y);
}
vec3 clouds9(vec3 d, vec3 up) {
  if (d.y <= 0.0 || u_cl9.y <= 0.0) return up;
  vec2 p = d.xz / (d.y + 0.03) * 0.14 + vec2(u_cl9.x * 0.003 * (0.15 + u_cl9.w), u_cl9.x * 0.0008);
  float f = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { f += a * vn9c(p); p = mat2(1.6, -1.2, 1.2, 1.6) * p; a *= 0.5; }
  float th = 0.6 - u_cl9.y * 0.45; // cover 0.35 -> threshold 0.44 (fbm mean about 0.47)
  float dens = smoothstep(th, th + 0.16, f) * smoothstep(0.0, 0.02, d.y);
  float thick = smoothstep(th + 0.06, th + 0.35, f);
  float mu = max(dot(d, u_sun9), 0.0);
  vec3 lit = u_skyB9.rgb * 1.45 + u_sunA9.rgb * 0.04 * mu;
  vec3 cc = mix(lit, u_skyB9.rgb * 0.5, thick * 0.8) * (1.0 - 0.45 * u_cl9.z);
  cc = mix(cc, u_skyB9.rgb, exp(-d.y * 40.0) * 0.45);
  return mix(up, cc, dens * (0.85 + 0.15 * u_cl9.z));
}
#endif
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
#ifdef V9_CLOUDS
  up = clouds9(d, up);
#endif
  return mix(dn, up, smoothstep(-0.01, 0.01, y));
}
`,vs=`
uniform vec3 u_sun9;   // direction toward the sun (the key light)
uniform vec4 u_skyA9;  // zenith rgb, horizon falloff
uniform vec4 u_skyB9;  // horizon rgb, aureole strength
uniform vec4 u_skyC9;  // ground rgb, haze
uniform vec4 u_sunA9;  // sun colour rgb, aureole asymmetry
uniform vec4 u_fx9;    // sky strength, sun disc, terrain detail on, sky skip where land covers (v9.9; 0 only in tests)
uniform vec4 u_cl9;    // v9.5 clouds: time (s), coverage 0..1, storm darkening 0..1, wind 0..1
`;function Ti(a){if(!a)return"";let e=`#define V9 1
`;for(const[t,i]of Object.entries(P))a&i&&(e+=`#define V9_${t.toUpperCase()} 1
`);return e}function ar(a,e,t,i=0,s=0){const o=Math.min(1,Math.max(0,i)),r=d=>d[0]*.3+d[1]*.6+d[2]*.1,n=(d,p)=>{const m=r(d)*p;return[d[0]+(m-d[0])*o*.85,d[1]+(m-d[1])*o*.85,d[2]+(m-d[2])*o*.85]},c=n(a.zenith,1.6-.9*o),l=n(a.horizon,.75),f=n(a.ground,.8),u=1-.6*o;if(s>0){const d=r(l)*.025;for(let p=0;p<3;p++)c[p]+=(r(a.zenith)*(p===2?.09:.05)-c[p])*s,l[p]+=(d-l[p])*s}return{sun:new Float32Array(e),A:new Float32Array([...c,a.falloff*(1-.5*o)]),B:new Float32Array([...l,a.mie*(1-.7*o)*(1-s)]),C:new Float32Array([...f,Math.min(1,a.haze+.6*o)*(1-s)]),S:new Float32Array([t[0]*u,t[1]*u,t[2]*u,a.mieG])}}const or=`#version 300 es
precision highp float;
${vs}
uniform int u_face;
uniform float u_size;
out vec4 o;
${Hs}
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
}`,ps=`
uniform sampler2D u_ridge9;
uniform sampler2D u_ground9;
uniform vec4 u_ter9; // x ground plane height (world Y), y ground tile size (world units), z haze distance, w strength
// v9.3 landscapes (owner's terrain specification, Dec 24): palette albedos are real surface colours, scaled by the sky
// look's brightness, so a landscape keeps its colours under any look
uniform vec4 u_terA9; // low palette colour (valleys, sand, soil), slope relief of the valley floor
uniform vec4 u_terB9; // mid palette colour (rock, cliff faces), snow line on the valley floor (ground height; > 1 none)
uniform vec4 u_terC9; // high palette colour (grass, accent band, ice), strata bands per unit height (0 none)
uniform vec4 u_terD9; // ridge height scale, snow cap from this share of a ridge's height (0 none), fracture detail, haze depth
uniform vec4 u_terF9; // v9.6 lava glow in low ground (0 none); v9.7 strata contrast, erosion amount; v9.8 shadow strength (0 off, as under load)
uniform vec4 u_terE9; // the landscape's air: haze tint (rgb, its hue only; brightness follows the look's horizon), how much it tints
`,ma=`
float shadow9(vec2 uv, float h0, int n) {
  vec2 L = u_sun9.xz; float lh = length(L);
  if (u_sun9.y <= 0.0) return 0.0;
  if (lh < 1e-3) return 1.0;
  L /= lh;
  float tanE = u_sun9.y / lh, K = 0.0234 * u_terA9.w, res = 1.0, s = 0.0016;
  for (int i = 0; i < 7; i++) {
    if (i >= n) break;
    float hs = textureLod(u_ground9, uv + L * s, 1.0 + float(i) * 0.6).r;
    res = min(res, smoothstep(-0.06, 0.1, tanE - (hs - h0) * K / s));
    s *= 1.75;
  }
  return res;
}
`,$s=`
const float TAU9 = 6.2831853;
const float RIDGE9_REPEAT = 8.0;
float hash9(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn9(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash9(i), hash9(i + vec2(1, 0)), u.x), mix(hash9(i + vec2(0, 1)), hash9(i + vec2(1, 1)), u.x), u.y);
}
#ifdef V9_SHADOWS
${ma}
// v9.8 ridge self-shadow: along the ridgeline toward the sun's side, a higher stretch of the same layer shades this point
// when it rises above the sun's line (the profile seen edge-on stands in for the range's cross-section)
float rshadow9(float phi, float e, int k) {
  float sg = sign(u_sun9.x + 1e-4), tanE = max(u_sun9.y, 0.0) / max(abs(u_sun9.x), 0.05), res = 1.0;
  float da = 0.004;
  for (int i = 0; i < 4; i++) {
    float hr = textureLod(u_ridge9, vec2(phi + sg * da * RIDGE9_REPEAT / TAU9, 0.25), 0.0)[k] * 0.085 * u_terD9.x;
    res = min(res, smoothstep(-0.25, 0.25, (da * tanE - (hr - e)) / da));
    da *= 2.2;
  }
  return res;
}
#endif
// v9.9: true where terrain9 will cover this direction (the valley floor, or a ridge layer), by the same tests it uses;
// the caller then skips the analytic sky there, which those pixels never show (at full terrain strength)
bool covered9(vec3 d) {
  float e = d.y;
#ifdef V9_GROUND
  if (e < 0.0) return true;
#endif
  float hmax = 0.085 * u_terD9.x;
  if (e < 0.0 || e >= hmax) return false;
  float phi = (atan(d.x, -d.z) / TAU9 + 0.5) * RIDGE9_REPEAT;
  vec4 rh = textureLod(u_ridge9, vec2(phi, 0.25), 0.0) * hmax;
  return e < max(max(rh.x, rh.y), max(rh.z, rh.w));
}
vec3 terrain9(vec3 d, vec3 eye, vec3 sky, float lod, out float cover) {
  // each landscape has its own air (owner's spec: atmospheric character per type): the look's horizon colour takes
  // the landscape's haze hue at the same brightness (blue-grey mist, thin cool air, golden dust, rust dust)
  const vec3 LW9 = vec3(0.3, 0.6, 0.1);
  vec3 hz = mix(u_skyB9.rgb, u_terE9.rgb / max(dot(u_terE9.rgb, LW9), 1e-3) * dot(u_skyB9.rgb, LW9), u_terE9.w);
  float e = d.y;
  // the look's brightness: palettes are surface colours, lit as bright as this look's land
  float lb = dot(u_skyC9.rgb, vec3(0.3, 0.6, 0.1)) / 0.077;
  vec3 pLow = u_terA9.rgb * lb, pMid = u_terB9.rgb * lb, pHigh = u_terC9.rgb * lb;
  vec3 amb = mix(vec3(dot(u_skyC9.rgb, LW9)), hz, 0.5) * 0.9; // grey land bounce, so palettes keep their colours
  // ground-plane coordinates and their screen derivatives are taken here, in uniform control flow, so the branches
  // below can skip work per pixel without leaving the mip choice undefined (v8 cycle 8 lesson on derivatives)
  float dy = min(e, -1e-4);
  float t = (u_ter9.x - eye.y) / dy;
  vec2 uv = (eye.xz + d.xz * t) / u_ter9.y;
  vec2 gx = lod < 0.0 ? dFdx(uv) : vec2(0.0), gy = lod < 0.0 ? dFdy(uv) : vec2(0.0);
  cover = 0.0;
  // the landscape's haze also colours the low sky
  vec3 c = mix(sky, hz, exp(-max(e, 0.0) / 0.035) * 0.6 * u_terE9.w);
#ifdef V9_GROUND
  if (e < 0.0) {
    // valley floor: height and slope from the baked ground, coloured by height (low, mid, high) with strata bands and
    // snow by elevation, lit by the sun, fading into the horizon haze with distance (atmospheric perspective)
    vec4 g = lod < 0.0 ? textureGrad(u_ground9, uv, gx, gy) : textureLod(u_ground9, uv, lod);
    vec3 n = normalize(vec3((g.g - 0.5) * u_terA9.w, 1.0, (g.b - 0.5) * u_terA9.w));
    float lam = max(dot(n, u_sun9), 0.0);
#ifdef V9_SHADOWS
    // v9.8 environmental shadow: the sun hidden by higher ground toward it, and hollows that see less of the sky
    // (ground below its broad surroundings, from a coarse mip); fewer samples on far ground when distance detail is on
    float aoS = 1.0;
    if (u_terF9.w > 0.0) {
      float fogA = 1.0 - exp(-t * u_terD9.w / (u_ter9.z * 3.0));
#ifdef V9_DETAIL
      int ns = fogA > 0.85 ? 0 : fogA > 0.5 ? 3 : 7;
#else
      int ns = 7;
#endif
      if (lam > 0.0 && ns > 0) lam *= mix(1.0, shadow9(uv, g.r, ns), u_terF9.w);
      float hb = textureLod(u_ground9, uv, 5.0).r;
      aoS = 1.0 - 0.45 * smoothstep(0.0, 0.12, hb - g.r) * u_terF9.w;
    }
#endif
    vec3 alb = mix(pLow, pMid, smoothstep(0.35, 0.7, g.r));
    alb = mix(alb, pHigh, smoothstep(0.55, 0.85, n.y) * (1.0 - smoothstep(0.55, 0.8, g.r)) * 0.6);
    if (u_terC9.w > 0.0) alb *= mix(1.0, 0.8 + 0.35 * smoothstep(0.35, 0.65, fract(g.r * u_terC9.w)), u_terF9.y); // terraced beds
    alb = mix(alb, pMid * 0.6, smoothstep(0.75, 0.45, n.y)); // steep faces show bare rock
    alb *= 0.8 + 0.4 * g.a;
#ifdef V9_SHADOWS
    vec3 land = alb * (u_sunA9.rgb * lam * 1.25 + amb * 0.6 * aoS);
#else
    vec3 land = alb * (u_sunA9.rgb * lam * 1.25 + amb * 0.6);
#endif
    vec3 snow = vec3(0.92, 0.96, 1.0) * lb * 0.55 * (u_sunA9.rgb * lam + amb * 0.8);
    land = mix(land, snow, smoothstep(u_terB9.w, u_terB9.w + 0.06, g.r) * smoothstep(0.5, 0.8, n.y));
    // v9.6 volcanic: lava glowing in the low channels between basalt flows, brighter in thin cracks
    // (the ground's alpha holds the crack network for this landscape: lava shows in the seams, more in the low flows)
    if (u_terF9.x > 0.0) land = mix(land, vec3(1.0, 0.3, 0.05) * lb * 2.2, u_terF9.x * g.a * (0.35 + 0.65 * smoothstep(0.36, 0.22, g.r)));
    c = mix(land, hz * 0.8, 1.0 - exp(-t * u_terD9.w / (u_ter9.z * 3.0))); // far ground meets the ridges' misty feet
    cover = 1.0;
  }
#endif
  float hmax = 0.085 * u_terD9.x;
  if (e >= 0.0 && e < hmax) { // ridges stand on the horizon (no band drawn over the ground: that left a hard line)
    // ridgelines, four layers far to near: silhouettes of the landscape's shape, lit faces (slope against the sun's
    // side), rock fracture detail, strata on cliffs, snow on high near ridges, mist at the foot and more haze with
    // distance, so depth and scale read from the strip above the plate
    float phi = (atan(d.x, -d.z) / TAU9 + 0.5) * RIDGE9_REPEAT; // repeats around the horizon
    vec4 rh = textureLod(u_ridge9, vec2(phi, 0.25), 0.0) * hmax;
    vec4 rs = (textureLod(u_ridge9, vec2(phi, 0.75), 0.0) - 0.5) * 64.0 * hmax / (TAU9 / RIDGE9_REPEAT); // screen slope
    vec2 fq = vec2(phi * TAU9 / RIDGE9_REPEAT, e) * 300.0; // fracture noise in angle units, cells of about 10 px
    const vec4 hzK = vec4(0.7, 0.5, 0.28, 0.08);
    float side = -sign(u_sun9.x + 1e-4); // faces turned toward the sun's side are lit
    // only the nearest layer that covers this pixel is shaded (one set of noise, not four)
    int k = e < rh.w ? 3 : e < rh.z ? 2 : e < rh.y ? 1 : e < rh.x ? 0 : -1;
    if (k >= 0) {
      float h = rh[k], slope = rs[k], fk = float(k);
      float fy = clamp(max(e, 0.0) / max(h, 1e-4), 0.0, 1.0);
      // rock relief in two dimensions: fracture noise gives albedo, its sideways gradient tilts the faces, so a face
      // is not one brightness top to bottom
      vec2 q = fq + fk * 17.0;
      // noise on rotated axes (no grid look), plus erosion runnels: noise stretched down the face
      vec2 qr = mat2(0.8, -0.6, 0.6, 0.8) * q;
#ifdef V9_DETAIL
      // v9.8 distance detail: the two farthest layers are a few pixels tall and deep in haze; one noise read serves both
      float n0 = vn9(qr), run = k <= 1 ? n0 : vn9(vec2(q.x * 0.9, q.y * 0.18));
#else
      float n0 = vn9(qr), run = vn9(vec2(q.x * 0.9, q.y * 0.18)); // two noise reads per pixel (cost)
#endif
      float frac = (n0 * 0.75 + run * 0.25) * u_terD9.z;
      float tilt = slope * 1.4 + (run - 0.5) * 0.9 * u_terD9.z;
      float lit = clamp(0.58 + 0.42 * tanh(tilt * side), 0.25, 1.0);
#ifdef V9_SHADOWS
#ifdef V9_DETAIL
      if (u_terF9.w > 0.0 && k >= 1) lit *= 1.0 - 0.45 * (1.0 - rshadow9(phi, e, k)) * u_terF9.w; // shade, not black: sky light still reaches it
#else
      if (u_terF9.w > 0.0) lit *= 1.0 - 0.45 * (1.0 - rshadow9(phi, e, k)) * u_terF9.w; // shade, not black: sky light still reaches it
#endif
#endif
      vec3 alb = mix(pMid, pLow, 0.35) * (1.0 - frac * 0.45);
      // v9.7 stratification: sedimentary or flow layers, gently folded and broken by the rock noise, with thin partings
      // between beds; contrast per landscape (strong in mesas and canyons, faint in alpine gneiss and volcanic flows)
      if (u_terC9.w > 0.0) {
        float sp = e / hmax * u_terC9.w * 2.2 + fk * 0.3 + 0.08 * sin(q.x * 0.015 + fk * 2.0) + (n0 - 0.5) * 0.12;
        float bed = smoothstep(0.42, 0.5, fract(sp)) * (1.0 - smoothstep(0.92, 1.0, fract(sp)));
        float parting = 1.0 - smoothstep(0.0, 0.06, abs(fract(sp * 3.0) - 0.5) - 0.42);
        alb = mix(alb, pHigh, (0.45 * bed + 0.15 * parting) * u_terF9.y);
      }
      // gentle upper slopes carry the landscape's high colour (grass on Highlands, ice on Alpine, bright sand on Dunes)
      if (u_terC9.w <= 0.0) alb = mix(alb, pHigh * 1.15, (1.0 - smoothstep(0.4, 1.6, abs(slope))) * fy * 0.55);
      alb = mix(alb, pMid * 0.6, smoothstep(1.5, 4.0, abs(slope)) * 0.6); // cliff faces darker
      // v9.7 erosion: gullies cut down steep faces (the runnel noise, darker in its troughs) and lighter talus aprons of
      // finer debris at the feet of steep slopes
      alb *= 1.0 - 0.35 * smoothstep(0.42, 0.22, run) * smoothstep(0.5, 2.0, abs(slope)) * u_terF9.z;
      alb = mix(alb, pLow * 1.1, (1.0 - smoothstep(0.0, 0.3, fy)) * smoothstep(0.8, 2.5, abs(slope)) * 0.4 * u_terF9.z);
      vec3 rc = alb * (u_sunA9.rgb * lit * (0.6 + 0.4 * fy) + amb * 0.65);
      if (u_terD9.y > 0.0) {
        // permanent snow above an elevation (a share of the landscape's height) that wanders along the range, runs
        // down in gullies (noise stretched vertically) and thins on steep faces
        float gully = run - 0.5;
        float sl = hmax * (1.0 - u_terD9.y) + (vn9(vec2(q.x * 0.08, fk)) - 0.5) * hmax * 0.25 - gully * hmax * 0.08
                   + frac * hmax * 0.06 - (3.0 - fk) * hmax * 0.05;
        float sn = smoothstep(sl, sl + hmax * 0.05, e) * (1.0 - smoothstep(1.2, 2.6, abs(slope)) * 0.75);
        rc = mix(rc, vec3(0.9, 0.95, 1.0) * lb * 0.6 * (u_sunA9.rgb * lit + amb * 0.9), sn);
      }
      rc = mix(rc, hz * 0.95, hzK[k] * mix(1.0, 0.7, fy) * min(1.0, u_terD9.w * 1.2)); // thin air (lunar) keeps far ridges crisp // atmospheric perspective: further and lower is hazier
      // mist at the ridges' feet, the same colour as the far ground; its depth wanders along the range and differs per
      // layer, so the feet fade unevenly instead of along one level line
      float mh = hmax * (0.06 + 0.22 * vn9(vec2(q.x * 0.04 + fk * 7.0, fk * 3.0)));
      rc = mix(rc, hz * 0.8, exp(-e / mh) * min(1.0, u_terD9.w * 1.2)); // fully the far-ground colour at the horizon itself: no line where they meet
      c = rc;
      cover = 1.0;
    }
  }
  return mix(sky, c, u_ter9.w);
}
`,rr=a=>nr.replace("__KIND__",String(a)),nr=`#version 300 es
precision highp float;
// u_kind is a constant per landscape (put in when the shader is compiled), so only that landscape's ground is built
const int u_kind = __KIND__; // v9.3 landscape: 0 highlands (9.2), 1 alpine, 2 dunes, 3 mesas; v9.6: 4 volcanic, 5 tundra, 6 grasslands, 7 canyons, 8 lunar
uniform vec2 u_size;
out vec4 o;
// periodic value noise (lattice wraps at p), so both textures tile seamlessly
// integer hash (PCG): the same bits on every GPU, so a landscape bakes identically on the phone and in tests (a sin()
// hash differs between GPUs at these magnitudes); arguments are whole numbers
uint pcg9(uint v) { uint t = v * 747796405u + 2891336453u; uint w = ((t >> ((t >> 28u) + 4u)) ^ t) * 277803737u; return (w >> 22u) ^ w; }
float h2(vec2 q) { return float(pcg9(uint(int(q.x) + 65536) + pcg9(uint(int(q.y) + 65536))) >> 8u) / 16777216.0; }
float n2(vec2 x, float p) {
  vec2 i = floor(x), f = fract(x), u = f * f * (3.0 - 2.0 * f);
  float a = h2(mod(i, p)), b = h2(mod(i + vec2(1, 0), p)), c = h2(mod(i + vec2(0, 1), p)), d = h2(mod(i + vec2(1, 1), p));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float groundH0(vec2 q) {
  float s = 0.0, a = 0.55, f = 4.0;
  for (int i = 0; i < 6; i++) { float r = 1.0 - abs(n2(q * f, f) * 2.0 - 1.0); s += a * r * r; a *= 0.48; f *= 2.0; }
  return s;
}
// alpine: sharper, higher-frequency ridged relief
float groundH1(vec2 q) {
  float s = 0.0, a = 0.6, f = 6.0;
  for (int i = 0; i < 6; i++) { float r = 1.0 - abs(n2(q * f, f) * 2.0 - 1.0); s += a * r * r * r; a *= 0.5; f *= 2.0; }
  return s * 1.25;
}
// dunes: wind-aligned crests (a whole number of waves across the tile, so it still tiles), bent by noise
float groundH2(vec2 q) {
  float w = q.y * 26.0 + n2(q * 4.0, 4.0) * 5.0 + n2(q * 8.0, 8.0) * 1.4; // crests run across the view
  float c = fract(w);
  float crest = pow(c, 1.6) * (1.0 - smoothstep(0.86, 1.0, c)) * 1.15; // gentle windward side, steep slip face
  return 0.25 + 0.5 * crest + 0.12 * n2(q * 16.0, 16.0);
}
// mesas: terraced uplands with steep risers
float groundH3(vec2 q) {
  float h = groundH0(q) * 0.9;
  float t = h * 3.0; // three broad tiers with soft risers: an eroded plain of benches, not contour rings
  return (floor(t) + smoothstep(0.55, 1.0, fract(t))) / 3.0 * 0.85 + 0.1 * n2(q * 24.0, 24.0);
}
// v9.6 cellular noise (periodic): distance to the nearest feature point (F1) and the gap to the second (F2 - F1)
vec2 vor9(vec2 x, float p, out float rnd) {
  vec2 i = floor(x), f = fract(x);
  float d1 = 8.0, d2 = 8.0; rnd = 0.0;
  for (int yy = -1; yy <= 1; yy++) for (int xx = -1; xx <= 1; xx++) {
    vec2 g = vec2(float(xx), float(yy)), c = mod(i + g, p);
    vec2 o = vec2(h2(c), h2(c + 19.0));
    float d = length(g + o - f);
    if (d < d1) { d2 = d1; d1 = d; rnd = h2(c + 37.0); } else if (d < d2) d2 = d;
  }
  return vec2(d1, d2 - d1);
}
// volcanic: rough fractured basalt in flows, lower channels (where lava glows)
float groundH4(vec2 q) { return 0.3 + groundH1(q) * 0.35 - smoothstep(0.55, 0.78, n2(q * 5.0, 5.0) * 0.7 + n2(q * 10.0, 10.0) * 0.3) * 0.22; }
// tundra: patterned ground, frost polygons with raised centres and troughs along their edges
float groundH5(vec2 q) { float r; vec2 v = vor9(q * 26.0, 26.0, r); return 0.34 + groundH0(q) * 0.16 + 0.08 * smoothstep(0.0, 0.25, v.y) + 0.05 * r; }
// grasslands: gentle open plain
float groundH6(vec2 q) { return 0.3 + groundH0(q) * 0.35; }
// canyons: benches with a river channel winding through
// (9.9 exp.2: its own floor; it was the mesas' plain with a river cut in, and the two looked nearly the same)
// a level plateau cut by a winding gorge and its side canyons, whose walls step down in benches to a narrow bottom
float groundH7(vec2 q) {
  vec2 w = vec2(n2(q * 5.0, 5.0), n2(q * 5.0 + 9.0, 5.0)) * 0.7;
  float main_ = abs(n2(q * 3.0 + w, 3.0) - 0.5), side = abs(n2(q * 8.0 + w * 1.6, 8.0) - 0.5);
  float v = clamp(min(main_ * 5.5, side * 3.2 + 0.25 + main_ * 1.2) + (n2(q * 40.0, 40.0) - 0.5) * 0.08, 0.0, 1.0);
  float t = v * 5.0;
  return 0.12 + 0.62 * (floor(t) + smoothstep(0.55, 1.0, fract(t))) / 5.0 + 0.05 * n2(q * 20.0, 20.0);
}
// lunar: craters at two scales (bowls with raised rims) on smooth regolith
float crater9(vec2 q, float p) { float r; vec2 v = vor9(q * p, p, r); float rad = 0.18 + 0.3 * r; float d = v.x / rad; return r > 0.35 ? 0.12 * smoothstep(1.4, 1.0, d) * smoothstep(0.7, 1.0, d) - 0.16 * smoothstep(1.0, 0.0, d) : 0.0; }
float groundH8(vec2 q) { return 0.45 + 0.08 * n2(q * 8.0, 8.0) + crater9(q, 9.0) + 0.5 * crater9(q + 0.37, 27.0); }
// v9.7 erosion on the valley floor: a branching drainage pattern (a warped noise contour) cut into the ground
float chan9(vec2 q) {
  vec2 w = vec2(n2(q * 6.0, 6.0), n2(q * 6.0 + 7.0, 6.0)) * 0.6;
  return smoothstep(0.035, 0.0, abs(n2(q * 3.0 + w, 3.0) - 0.5)) + 0.5 * smoothstep(0.025, 0.0, abs(n2(q * 7.0 + w * 2.0, 7.0) - 0.5));
}
float groundH(vec2 q) {
  if (u_kind == 0 || u_kind == 1 || u_kind == 5 || u_kind == 6) return (u_kind == 0 ? groundH0(q) : u_kind == 1 ? groundH1(q) : u_kind == 5 ? groundH5(q) : groundH6(q)) - 0.07 * chan9(q);
  if (u_kind == 2) return groundH2(q) + 0.012 * sin(q.y * 1800.0 + n2(q * 64.0, 64.0) * 6.0); // wind ripples on the sand
  if (u_kind >= 4) return u_kind == 4 ? groundH4(q) : u_kind == 5 ? groundH5(q) : u_kind == 6 ? groundH6(q) : u_kind == 7 ? groundH7(q) : groundH8(q);
  return u_kind == 1 ? groundH1(q) : u_kind == 3 ? groundH3(q) : groundH0(q);
}
void main() {
  vec2 st = gl_FragCoord.xy / u_size;
  {
    float e = 1.0 / u_size.x;
    float h = groundH(st);
    float hx = groundH(st + vec2(e, 0.0)) - groundH(st - vec2(e, 0.0));
    float hz = groundH(st + vec2(0.0, e)) - groundH(st - vec2(0.0, e));
    // alpha: colour variation; for volcanic ground the crack network instead (cells of cooled basalt, glowing seams)
    float va = n2(st * 32.0, 32.0);
    if (u_kind == 4) { float r; vec2 v = vor9(st * 22.0, 22.0, r); va = 1.0 - smoothstep(0.0, 0.07, v.y); }
    o = vec4(clamp(h, 0.0, 1.0), clamp(0.5 - hx * 6.0, 0.0, 1.0), clamp(0.5 - hz * 6.0, 0.0, 1.0), va);
  }
}`,va=960,Ai=or.replace("__TERRAIN__",ps+`const float TERRAIN9_EYE = ${va.toFixed(1)};
`+$s),os={groundY:-1e3,tile:2400,haze:5200},it=[{id:"highlands",name:"Highlands",low:[.1,.085,.06],mid:[.13,.125,.12],high:[.07,.09,.05],slope:3,snowLine:9,strata:0,height:1,snowCap:0,fracture:.35,haze:1.1,air:[.62,.68,.75],airAmt:.55,strataK:0,erosion:.5},{id:"alpine",name:"Alpine",low:[.085,.1,.125],mid:[.14,.155,.18],high:[.12,.15,.2],slope:3.6,snowLine:.7,strata:3,height:1.13,snowCap:.51,fracture:.6,haze:.6,air:[.6,.72,.92],airAmt:.65,strataK:.3,erosion:.8},{id:"dunes",name:"Dunes",low:[.3,.2,.09],mid:[.36,.25,.11],high:[.4,.3,.14],slope:2.4,snowLine:9,strata:0,height:.7,snowCap:0,fracture:.05,haze:1.3,air:[.95,.76,.45],airAmt:.6,strataK:0,erosion:0},{id:"mesas",name:"Mesas",low:[.26,.11,.055],mid:[.2,.085,.045],high:[.32,.16,.07],slope:3,snowLine:9,strata:6,height:1,snowCap:0,fracture:.3,haze:1,air:[.95,.6,.4],airAmt:.5,strataK:1,erosion:.6},{id:"volcanic",name:"Volcanic",low:[.025,.023,.022],mid:[.05,.046,.043],high:[.09,.05,.035],slope:3.4,snowLine:9,strata:4,height:1,snowCap:0,fracture:.55,haze:1.2,air:[.72,.6,.54],airAmt:.28,lava:1,vacuum:0,strataK:.35,erosion:.4},{id:"tundra",name:"Tundra",low:[.07,.062,.05],mid:[.095,.092,.088],high:[.075,.085,.06],slope:2,snowLine:.53,strata:0,height:.6,near:.9,snowCap:.35,fracture:.3,haze:1,air:[.7,.78,.92],airAmt:.55,lava:0,vacuum:0,strataK:0,erosion:.3},{id:"grasslands",name:"Grasslands",low:[.06,.08,.03],mid:[.1,.105,.05],high:[.09,.11,.04],slope:2.2,snowLine:9,strata:0,height:.75,near:.8,snowCap:0,fracture:.15,haze:.9,air:[.65,.72,.85],airAmt:.45,lava:0,vacuum:0,strataK:0,erosion:.2},{id:"canyons",name:"Canyons",low:[.15,.115,.075],mid:[.34,.2,.125],high:[.42,.31,.205],slope:3.2,snowLine:9,strata:8,height:1,snowCap:0,fracture:.3,haze:1,air:[.9,.72,.58],airAmt:.45,lava:0,vacuum:0,strataK:1,erosion:.8},{id:"lunar",name:"Lunar",low:[.2,.195,.19],mid:[.26,.255,.25],high:[.3,.3,.3],slope:3,snowLine:9,strata:0,height:.7,near:.9,snowCap:0,fracture:.2,haze:.08,air:[.5,.5,.5],airAmt:0,lava:0,vacuum:1,strataK:0,erosion:0}],xe=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,Nt=`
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
`,gs=`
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

#ifdef V10
${ir}
#endif
#ifdef V10_PBR
${Wo}
#endif
vec3 pbr(vec3 N, vec3 V, vec3 albedo, float metal, float rough, float shadow, float ao) {
#ifdef V10_PBR
  return pbr10(N, V, albedo, metal, rough, shadow, ao);
#endif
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
`,jt=`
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
`,cr=`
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
`,Ri=`${xe}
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
${Hs}
#ifdef V9_TERRAIN
${ps}
const float TERRAIN9_EYE = ${va.toFixed(1)};
${$s}
#endif
#endif
${cr}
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
}`,lr=`${xe}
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
}`,hr=`${xe}
out vec4 o;
void main() {
  vec2 c = vec2(ivec2(gl_FragCoord.xy) - 16);
  o = vec4(fract(sin(dot(c, vec2(41.3, 289.1))) * 43758.5), fract(sin(dot(c, vec2(17.7, 93.9))) * 24634.6), 0.0, 1.0);
}`,ki=`${xe}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,pa=`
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
`,fr=`
float shellAt(vec2 g) {
  g = wp(g);
  float c = textureLod(u_cls, g / u_grid, 1.1).r;
  float s = smoothstep(0.18, 0.62, c);
  float breathe = 1.0 + 0.05 * sin(u_time * 1.6 + g.x * 0.37 + g.y * 0.23);
  return u_shell * s * (0.55 + 0.45 * s) * breathe * inside(g);
}
`;function ur(a){return`${xe}#define STYLE ${a}
#define CACHE_PASS 1
${Nt}
${pa}
#define heightLin shadowH
${gs}
#undef heightLin
${fr}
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
}`}const dr=`
#if defined(V10_SSR) || defined(V10_REFR) || defined(V10_TAA)
uniform sampler2D u_hist10;    // last frame's scene, linear HDR
uniform mat4 u_prevVP10;       // its view and projection
uniform vec4 u_histSub10;      // xy the part of the target it covered, zw 1 / target size; x = 0 when there is no last frame
// the last frame's colour of the world point P; w 0 outside the picture (fading in over its outer 6%)
vec3 hist10(vec3 P, float rad, out float w) {
  vec4 c = u_prevVP10 * vec4(P, 1.0);
  vec2 s = c.xy / c.w * 0.5 + 0.5;
  vec2 e = min(s, 1.0 - s);
  w = u_histSub10.x > 0.0 ? smoothstep(0.0, 0.06, min(e.x, e.y)) : 0.0;
  if (w <= 0.0) return vec3(0.0);
  vec2 lim = u_histSub10.xy - u_histSub10.zw;
  vec2 uv = min(s * u_histSub10.xy, lim);
  vec3 h = textureLod(u_hist10, uv, 0.0).rgb;
  if (rad > 1.5) {
    // a rough surface gathers light from around the hit: two more reads beside it
    vec2 r = u_histSub10.zw * min(rad, 14.0);
    h = (h + textureLod(u_hist10, clamp(uv + r * vec2(0.6, 0.3), vec2(0.0), lim), 0.0).rgb + textureLod(u_hist10, clamp(uv - r * vec2(0.6, 0.3), vec2(0.0), lim), 0.0).rgb) / 3.0;
  }
  return min(h, vec3(12.0));
}
float hgt10(vec2 g) { return textureLod(u_cacheA, cacheUV(g), 0.0).r; }
#endif
#ifdef V10_SSR
vec4 g_mir10 = vec4(0.0); // what the plate mirrors at this pixel: colour, and how much of the ray it stops
vec4 g_met10 = vec4(0.0); // the same for smooth metal
// March a reflected ray (world R from grid point g at height h) over the cached heights. Returns colour and weight.
// near: hits closer than this fade out (a grain mirroring itself is noise, not a reflection)
vec4 reflect10(vec2 g, float h, vec3 R, float rough, float near) {
  vec3 d = vec3(R.x, -R.y, R.z); // grid space
  float top = u_maxDepth + 1.2 - h;
  if (d.z <= 0.02 && top <= 0.0) return vec4(0.0);
  float hl = length(d.xy);
  float T = min(top / max(d.z, 0.05), 11.0 / max(hl, 1e-3)); // leaves the tallest matter, or 11 cells away
  if (hl * T < max(0.3, near * 0.5)) return vec4(0.0); // almost straight up: nothing beside the ray to mirror
  // one coarse read says whether any matter stands along the ray (large bare areas stop here)
  if (textureLod(u_field, (g + d.xy * T * 0.5) / u_grid, 2.0).r < 0.003) return vec4(0.0);
  // as many steps as the ray's way over the plate needs (a view from above looks almost straight back up: a cell or two)
  int N = int(clamp(ceil(hl * T * 3.5), 4.0, 12.0));
  float dt = T / float(N), t = dt * 0.5, tp = 0.0, dp = -0.02;
  for (int i = 0; i < N; i++) {
    vec3 q = vec3(g, h + 0.02) + d * t;
    float dh = hgt10(q.xy) - q.z;
    if (dh > 0.0) {
      // hit between tp and t: where the straight line between the two height differences crosses 0, refined once
      float b = mix(tp, t, clamp(dp / min(dp - dh, -1e-4), 0.0, 1.0));
      { vec3 qm = vec3(g, h + 0.02) + d * b; float dm = hgt10(qm.xy) - qm.z; b = dm > 0.0 ? mix(tp, b, clamp(dp / min(dp - dm, -1e-4), 0.0, 1.0)) : mix(b, t, clamp(dm / min(dm - dh, -1e-4), 0.0, 1.0)); }
      vec3 H = vec3(g, h) + d * b;
      // the picture shows matter from above, so its side walls are a thin dark rim in it: read a little further in, where the
      // same body shows its colour (more so the lower the ray struck)
      vec2 q = H.xy + d.xy / max(hl, 1e-3) * (0.35 + 0.65 * smoothstep(0.6, 0.0, H.z - h));
      if (hgt10(q) < H.z) q = H.xy;
      float w; vec3 c = hist10(vec3(q.x, -q.y, hgt10(q)), rough * b * 14.0, w);
      return vec4(c, w * smoothstep(1.0, 0.8, float(i) / float(N)) * (near > 0.0 ? smoothstep(near * 0.4, near, b) : 1.0));
    }
    tp = t; dp = dh; t += dt;
  }
  return vec4(0.0);
}
#endif
`,bs=`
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
`;function mr(a,e){return`${xe}#define STYLE ${a}
${e?"#define CACHE 1":""}
${Nt}
${bs}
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
}`}function vr(a,e,t){return`${xe}#define STYLE ${a}
${e?"#define DIRECT 1":""}
${t?"#define CACHE 1":""}
${Nt}
${bs}
${pa}
#define heightLin shadowH
${gs}
#undef heightLin
${jt}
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
#define POLISH10 0.04
#if defined(V10) && defined(CACHE)
${dr}
#endif
#if defined(CACHE) && (defined(V10_MICRO) || defined(V10_AO))
float g_crease10 = 0.0;
void readLight10(vec2 uv, inout float sh, inout float ao) {
  vec4 C = cacheB(u_cacheC, uv);
#ifdef V10_MICRO
  sh = mix(sh, C.r, u_fx10a.x);
#endif
#ifdef V10_AO
  ao = mix(ao, C.g, u_fx10a.y);
  vec2 b = C.ba * 2.0 - 1.0;
  g_bent10 = vec3(b, sqrt(max(1.0 - dot(b, b), 0.0)));
#endif
}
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
#ifdef V10_REFR
  // 10.6: a stone's shadow is not grey. Light that went through it lands coloured
  vec2 l2 = vec2(u_lightDir.x, -u_lightDir.y) / u_lightDir.z;
  if (u_fx10a.w > 0.0 && sh < 0.98 && textureLod(u_cls, (g + l2 * 1.6) / u_grid, 2.0).g > 0.004) { // one read of a small mip: is any stone near?
    // how much comes from small mips, so it is one soft patch in the shape of the shadow; which colour, from the cells around
    float wc = 0.0, wt = 0.0; vec3 cc = vec3(0.0);
    for (int k = 0; k < 3; k++) wc += textureLod(u_cls, (g + l2 * (0.7 + 0.95 * float(k))) / u_grid, 2.0).g; // toward the light, at rising heights
    if (wc > 0.25) for (int n = 0; n < 32; n++) { // rings of 8 at 1.5, 3, 4.5 and 6 cells; the first ring that holds a stone decides
      if ((n & 7) == 0 && wt > 0.0) break;
      float an = float(n) * 0.785398 + 0.39 * float(n >> 3);
      ivec2 qi = clamp(ivec2(g + l2 * 1.65 + (1.5 + 1.5 * float(n >> 3)) * vec2(cos(an), sin(an))), ivec2(0), ivec2(u_grid) - 1);
      if (texelFetch(u_cls, qi, 0).g > (n < 8 ? 0.4 : 0.03)) { cc += CRYSTALS[int(texelFetch(u_attr, qi, 0).b * 255.0 + 0.5) & 3]; wt += 1.0; }
    }
    if (wt > 0.0) col += cc / wt * u_lightCol * smoothstep(0.25, 1.7, wc) * smoothstep(0.0, 0.7, 1.0 - sh) * 0.13 * u_fx10a.w;
  }
#endif
#ifdef V8_PLATE
  {
    // v8 mirror plate: a clear lacquer on the plate with its own sharp reflection of the studio
    // (strength = polish); the brushed metal stays visible underneath
    float Fc = 0.04 + 0.96 * pow(1.0 - max(V.z, 0.0), 5.0);
    vec3 R = reflect(-V, vec3(0.0, 0.0, 1.0));
    col = col * (1.0 - Fc * u_fx8.w) + envStudio(R, POLISH10) * Fc * u_fx8.w * 0.8 * mix(0.6, 1.0, sh) * ao;
#ifdef V10_SSR
    // 10.3: matter standing on the plate shows in it as in dark polished metal (about 30% straight on). Where the ray meets
    // nothing the plate stays exactly as it was: a stronger mirror of the empty studio reads as smoke on a bare plate
    float k10 = (0.3 + 0.7 * pow(1.0 - max(V.z, 0.0), 5.0)) * u_fx8.w;
    col = mix(col, col * (1.0 - k10 * 0.7) + g_mir10.rgb * k10, g_mir10.a * u_fx10a.z);
#endif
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
#ifdef V10_PBR
  // 10.1: raised edges are rubbed smooth and bright; flats keep their brushed grain and a little oxide
  float wear = smoothstep(0.08, 0.4, 1.0 - N.z) * wWall;
  rgh = clamp(rgh - 0.1 * wear + 0.06 * (1.0 - wear) * (wWall > 0.0 ? wWall * vnoise(g * 0.35 + 9.0) : 0.0), 0.04, 1.0);
  a = alb * mix(1.0, mix(0.8 + 0.2 * pv, 1.0, wear), wWall);
#endif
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
#if defined(V10_SSR) && defined(CACHE)
  // 10.3: nearby matter in the metal, in place of the studio it hides
  if (g_met10.a > 0.0) {
    vec3 ess10 = envBRDFApprox(a * tint, rgh, max(dot(N, V), 1e-3));
    m += (mix(vec3(dot(g_met10.rgb, vec3(0.3, 0.59, 0.11))), g_met10.rgb, 0.6) - envStudio(reflect(-V, N), rgh) * mix(0.55, 1.0, sh)) * ess10 * g_met10.a * 0.75 * u_fx10a.z * (1.0 - smoothstep(0.4, 0.75, rgh));
    m = max(m, vec3(0.0));
  }
#endif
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
#if defined(V10_REFR) && defined(CACHE)
  // 10.6: follow the bent ray to where it leaves the stone. Out through a side, it lands on what really stands there (the
  // last frame's plate, beads, neighbours), and each colour lands a little apart; through the floor it sees the plate as before
  if (u_fx10a.w > 0.0) {
    vec3 seen; float ws = 0.0;
    {
      vec3 tg = Tg; vec2 dg = dG; float zl = depth; // where the ray leaves the stone's side, if it does
      float hit = 0.0;
      for (int k = 1; k <= 5; k++) {
        float f = float(k) / 5.0;
        vec2 q = g + dg * depth * f;
        float zq = h - depth * f;
        if (textureLod(u_cls, q / u_grid, 0.0).g < 0.35 || hgt10(q) < zq - 0.05) { hit = 1.0; zl = zq; break; }
      }
      if (hit > 0.0) {
        // out in the air the ray flattens (it bends back on leaving): it lands further out than a straight line would
        vec2 pr = g + vec2(Tg.x, -Tg.y) / tz * depth * 1.35, pb = g + dB * depth * 1.5;
        float w1, w2;
        vec3 c1 = hist10(vec3(pr.x, -pr.y, hgt10(pr)), 0.0, w1), c2 = hist10(vec3(pb.x, -pb.y, hgt10(pb)), 0.0, w2);
        // only where the landing point is outside the stone, or the stone would be seen through itself
        float o1 = 1.0 - smoothstep(0.1, 0.4, textureLod(u_cls, pr / u_grid, 0.0).g);
        seen = vec3(c1.r, mix(c1.g, c2.g, 0.5), c2.b); ws = min(w1, w2) * o1 * u_fx10a.w;
      }
    }
    bG = mix(bG, seen / 1.2, ws); bB = mix(bB, seen / 1.2, ws);
  }
#endif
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
#ifdef V10_PBR
#define AMB10 ambient10
#else
#define AMB10 envDiffuse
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
  vec3 body = mix(a * 1.05, deep, th * 0.7) * (wrapC * u_lightCol * 1.25 * mix(0.45, 1.0, sh) + AMB10(N) * 1.5) * ao;
  if (u_fx8b.z > 0.0) {
    float back = pow(clamp(dot(V, normalize(-L + N * 0.35)), 0.0, 1.0), 3.0);
    vec3 sss = mix(a, a * a * vec3(1.3, 0.7, 0.55) * 2.0, 0.5);
    // dense cores absorb (darker, more saturated); thin edges let light through (bright, glowing): jelly, not paint
    body = mix(body, body * vec3(0.72, 0.68, 0.7), smoothstep(0.4, 1.0, th) * 0.6 * u_fx8b.z);
    body += sss * u_lightCol * (back * 1.4 + 0.55) * (1.0 - th) * u_fx8b.z;
  }
#else
  vec3 body = mix(a * 1.05, deep, th * 0.7) * (wrap * u_lightCol * 1.25 * mix(0.45, 1.0, sh) + AMB10(N) * 1.5) * ao;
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
#ifdef V10_PBR
  // 10.1: a water film (reflectance 0.02 to 0.04) over the tissue: what it reflects does not reach the body
  float Fw = 0.028 + 0.972 * pow(1.0 - NoV, 5.0);
  body = body * (1.0 - Fw) + envStudio(reflect(-V, N), 0.06) * Fw * mix(0.6, 1.0, sh)
       + u_lightCol * D_GGX(max(dot(N, Hh), 0.0), 0.05) * vis10(NoV, max(dot(N, L), 0.0), 0.05) * Fw * max(dot(N, L), 0.0) * 1.1 * sh;
#else
  body += u_lightCol * D_GGX(max(dot(N, Hh), 0.0), 0.07) * 0.08 * sh;
  body += envStudio(reflect(-V, N), 0.08) * (0.03 + 0.97 * pow(1.0 - NoV, 5.0)) * 0.9;
#endif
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
#if defined(V10_MICRO) || defined(V10_AO)
    readLight10(cuv0, sh0, ao0);
#endif
#else
    float h0 = heightF(g, F);
    float ao0 = fieldAO(gp, h0);
    float sh0 = u_shadowSteps > 0 ? softShadow(vec3(gp, h0 + 0.06)) : 1.0;
#endif
    vec3 V0 = normalize(u_eye - vec3(gp.x, -gp.y, h0));
#if defined(V10_SSR) && defined(CACHE)
    if (u_fx10a.z > 0.0) g_mir10 = reflect10(gp, h0, reflect(-V0, vec3(0.0, 0.0, 1.0)), 0.1, 0.0);
#endif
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
#ifdef V10_MICRO
      float gk10 = grw * shapeOf(F.r) * inside(g);
      vec3 gd10 = grainDetail(g, gk10);
      vec2 gg = gd10.yz;
      g_crease10 = smoothstep(0.35, -0.4, gd10.x / max(gk10 * u_iso.z, 1e-3)) * clamp(gk10 * 1.5, 0.0, 1.0);
#else
      vec2 gg = grainDetail(g, grw * shapeOf(F.r) * inside(g)).yz;
#endif
      vec2 gb = vec2(-N.x, N.y) / max(N.z, 0.05) + gg;
      N = normalize(vec3(-gb.x, gb.y, 1.0));
    }
  }
  float ao = CB.r;
  float sh = CA.a;
#if defined(V10_MICRO) || defined(V10_AO)
  readLight10(cuv, sh, ao);
#endif
#ifdef V10_MICRO
  {
    // 10.2: the creases between packed grains are finer than the cache; the grain's own height (from the same call as its
    // slope) shades them, most where the light comes in low
    ao *= 1.0 - 0.45 * g_crease10 * u_fx10a.x;
    sh *= 1.0 - 0.6 * g_crease10 * (1.0 - 0.5 * max(dot(N, u_lightDir), 0.0)) * u_fx10a.x;
  }
#endif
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
#if defined(V10_SSR) && defined(CACHE)
  if (u_fx10a.z > 0.0) {
    if (mw < 1.0) g_mir10 = reflect10(gp, h, reflect(-V, vec3(0.0, 0.0, 1.0)), 0.1, 0.0);
    float wm10 = mw * max(1.0 - wCrystal - wRepl - wMesh, 0.0);
    if (wm10 > 0.05) g_met10 = reflect10(gp, h, normalize(reflect(-V, N0)), max(rough, 0.25), 1.1);
  }
#endif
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
#if defined(V10_TAA) && defined(CACHE)
    // 10.7: while the view moves, reflected light is averaged with what this very point of matter showed last frame, held
    // within what the pixel and its neighbours show now, so glints glide instead of flickering. Still views are untouched.
    if (u_fx10b.x > 0.0) {
      float wt; vec3 hc = hist10(P, 0.0, wt);
      vec3 sp = abs(col) * 0.35 + 0.05;
      col = mix(col, clamp(hc, col - sp, col + sp * 1.6), 0.55 * wt * u_fx10b.x);
    }
#endif
  }
  o = vec4(finishCol(col, g, F), 1.0);
}`}const pr=`${xe}#define STYLE 3
${Nt}
${bs}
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
}`,gr=`${xe}#define STYLE 3
${Nt}
${bs}
${gs}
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
}`,br=`
uniform sampler2D u_occ;
float shadowH(vec2 g, float lod) {
  float o = textureLod(u_occ, g / u_grid, lod).r;
  return max(heightLin(g, lod), smoothstep(0.15, 0.7, o) * 1.15 * inside(g));
}
#define heightLin shadowH
${gs}
#undef heightLin
`,xr=`${xe}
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
}`,yr=`${xe}
${Nt}
${br}
${jt}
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
}`,Mi=`${xe}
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
}`,_r=`${xe}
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
}`,wr=`${xe}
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
${jt}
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
}`,Er=`${xe}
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
}`,Be=`${xe}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,Si=`${xe}
uniform int u_style;
uniform int u_direct;
in vec2 v_uv;
#ifdef V9_SKY
${vs}
uniform samplerCube u_sky9;
uniform vec3 u_eye9;
in vec4 v_far9;
#endif
#if (defined(V9_TERRAIN) || defined(V9_CLOUDS)) && defined(V9_SKY)
${Hs}
#endif
#if defined(V9_TERRAIN) && defined(V9_SKY)
${ps}
${$s}
#endif
out vec4 o;
${jt}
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
#if defined(V9_CLOUDS) && !defined(V9_TERRAIN)
  if (u_fx9.z > 0.5 && d9.y > -0.03 && d9.y < 0.2) s9 = sky9(d9); // v9.5: drifting clouds near the horizon at full detail
#endif
#ifdef V9_TERRAIN
  // v9.2 terrain detail (one ridge texel and one ground texel); off under load, where the sky cube (which holds the
  // terrain at its own resolution) stands in for it
  // with detail on, the sky above the land comes from the sky function itself: the cube holds the land at its own
  // (128 px) resolution, which showed as a dark halo above sharp silhouettes (v9.3 rework)
  bool near9 = d9.y > -0.03 && d9.y < 0.2;
#ifdef V9_DETAIL
  if (near9 && u_fx9.w > 0.5 && u_ter9.w >= 1.0 && covered9(d9)) near9 = false; // v9.9: land covers it, so the sky (and clouds) are not shown
#endif
  if (u_fx9.z > 0.5) s9 = terrain9(d9, u_eye9, near9 ? sky9(d9) : s9, -1.0, cv9); // only near the land
  else cv9 = d9.y < 0.0 ? 1.0 : 0.0;
#endif
  s9 += u_sunA9.rgb * u_fx9.y * smoothstep(0.99986, 0.99993, dot(d9, u_sun9)) * (1.0 - cv9);
  c = mix(c, s9 * max(u_fx9.x, 1.0), min(u_fx9.x, 1.0));
#endif
  if (u_direct == 1) c = DISPLAY(c);
  o = vec4(c, 1.0);
}`,Tr=`${xe}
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
}`,Ar=`${xe}
uniform sampler2D u_src;
uniform vec2 u_dir;
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = texture(u_src, v_uv).rgb * 0.227;
  c += (texture(u_src, v_uv + u_dir * 1.385).rgb + texture(u_src, v_uv - u_dir * 1.385).rgb) * 0.316;
  c += (texture(u_src, v_uv + u_dir * 3.231).rgb + texture(u_src, v_uv - u_dir * 3.231).rgb) * 0.07;
  o = vec4(c, 1.0);
}`,Fi=`${xe}
uniform sampler2D u_scene;
uniform sampler2D u_bloom1;
uniform sampler2D u_bloom2;
uniform float u_bloom;
uniform float u_exposure;
uniform vec4 u_sub; // EBR: xy = part of the scene drawn this frame, zw = clamp for bilinear taps
#ifdef V8_HAZE
uniform vec3 u_sun; // v8 B: screen position of the key light (uv) and haze strength
#endif
#ifdef V10_EDGE
uniform vec2 u_texel10;
#endif
in vec2 v_uv;
out vec4 o;
${jt}
#ifdef V10_VOL
uniform vec2 u_airPx10;
uniform sampler2D u_air10; // 10.5 scattered light rgb, share let through
#endif
#ifdef V10_EDGE
// 10.7 edge smoothing: find how bright the four corner neighbours are, and where a steep step runs through the pixel, average
// along the step (the idea of Lottes' FXAA, 2009; own short form in linear light, brightness compressed so that highlights do
// not decide). Pixels without a step return as they were.
vec3 edge10(vec2 uv, vec3 c) {
  vec2 px = u_texel10;
  vec3 W = vec3(0.3, 0.59, 0.11);
  vec3 a = texture(u_scene, min(uv + px * vec2(-1.0, -1.0), u_sub.zw)).rgb, b = texture(u_scene, min(uv + px * vec2(1.0, -1.0), u_sub.zw)).rgb;
  vec3 d = texture(u_scene, min(uv + px * vec2(-1.0, 1.0), u_sub.zw)).rgb, e = texture(u_scene, min(uv + px, u_sub.zw)).rgb;
  vec4 l = vec4(dot(a, W), dot(b, W), dot(d, W), dot(e, W)); l = l / (l + 0.25);
  float m = dot(c, W); m = m / (m + 0.25);
  float lo = min(m, min(min(l.x, l.y), min(l.z, l.w))), hi = max(m, max(max(l.x, l.y), max(l.z, l.w)));
  if (hi - lo < max(0.045, hi * 0.13)) return c;
  // a pixel brighter than everything around it is a glint, not a stair step: keep it whole (the crystals' accepted sparkle)
  float hc = max(max(l.x, l.y), max(l.z, l.w));
  if (m > hc * 1.04 + 0.004) return c;
  vec2 dir = vec2(-((l.x + l.y) - (l.z + l.w)), (l.x + l.z) - (l.y + l.w));
  float red = max((l.x + l.y + l.z + l.w) * 0.03, 0.008);
  dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + red), -6.0, 6.0) * px;
  vec3 A = 0.5 * (texture(u_scene, min(uv - dir / 6.0, u_sub.zw)).rgb + texture(u_scene, min(uv + dir / 6.0, u_sub.zw)).rgb);
  vec3 B = A * 0.5 + 0.25 * (texture(u_scene, min(uv - dir * 0.5, u_sub.zw)).rgb + texture(u_scene, min(uv + dir * 0.5, u_sub.zw)).rgb);
  float lb = dot(B, W); lb = lb / (lb + 0.25);
  return lb < lo || lb > hi ? A : B;
}
#endif
#ifdef V10_P3
// 10.8: from the display-encoded sRGB value to Display P3 (same transfer curve, wider primaries). With no widening the colour
// is exactly the sRGB one; widening lets strongly coloured light leave the sRGB triangle, by its own saturation only.
vec3 toP3(vec3 e) {
  e = clamp(e, 0.0, 1.0);
  vec3 lin = mix(e / 12.92, pow((e + 0.055) / 1.055, vec3(2.4)), step(0.04045, e));
  float mx = max(lin.r, max(lin.g, lin.b)), mn = min(lin.r, min(lin.g, lin.b));
  float sat = mx > 1e-4 ? (mx - mn) / mx : 0.0;
  float Y = dot(lin, vec3(0.2126, 0.7152, 0.0722));
  lin = Y + (lin - Y) * (1.0 + 0.32 * u_fx10b.w * smoothstep(0.35, 0.95, sat));
  vec3 p = vec3(dot(lin, vec3(0.822462, 0.177538, 0.0)), dot(lin, vec3(0.033194, 0.966806, 0.0)), dot(lin, vec3(0.017083, 0.072397, 0.910520)));
  p = clamp(p, 0.0, 1.0);
  return mix(p * 12.92, 1.055 * pow(p, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, p));
}
#endif
float h12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
void main() {
  vec3 c = texture(u_scene, min(v_uv * u_sub.xy, u_sub.zw)).rgb;
#ifdef V10_EDGE
  if (u_fx10b.z > 0.0) c = edge10(v_uv * u_sub.xy, c);
#endif
#ifdef V10_VOL
  { // four reads spread the small target's step pattern evenly (it was drawn with a different offset in each pixel)
    vec2 q = u_airPx10 * 0.75; vec4 ar = 0.25 * (texture(u_air10, v_uv + q) + texture(u_air10, v_uv - q) + texture(u_air10, v_uv + vec2(q.x, -q.y)) + texture(u_air10, v_uv + vec2(-q.x, q.y))); c = c * ar.a + ar.rgb; }
#endif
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
#ifdef V10_P3
  c = toP3(c);
#endif
  c += (h12(gl_FragCoord.xy) - 0.5) / 255.0;
  o = vec4(c, 1.0);
}`,Rr=`#version 300 es
precision highp float;
uniform mat4 u_viewProj;
uniform vec3 u_eye;
uniform vec3 u_camR;   // camera right (world)
uniform vec3 u_camU;   // camera up (world)
uniform vec3 u_camF;   // camera forward (world)
uniform vec4 u_frus;   // tan(fov/2) * aspect, tan(fov/2), near distance, far distance of the volume
uniform vec4 u_wx9;    // x time (s), y kind (0 rain, 1 snow), z wind (-1..1), w size scale (pixels -> world at depth 1)
out vec2 v_q;
out float v_a;
float hash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
void main() {
  float id = float(gl_InstanceID);
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
  float snow = u_wx9.y;
  // depth: more particles near (where each covers more of the screen) is wasteful; spread evenly in 1/distance
  float dz = mix(1.0 / u_frus.z, 1.0 / u_frus.w, hash(id * 3.1 + 0.7));
  float dist = 1.0 / dz;
  // fall: rain fast and straight, snow slow and drifting; wind leans both and pushes them sideways
  float spd = snow > 0.5 ? 0.09 + 0.05 * hash(id + 9.0) : 1.1 + 0.4 * hash(id + 9.0);
  float t = u_wx9.x * spd + hash(id * 7.3);
  float sy = 1.15 - 2.3 * fract(t);
  float sx = hash(id * 1.7 + 0.3) * 2.4 - 1.2 + u_wx9.z * 0.35 * fract(t);
  if (snow > 0.5) sx += 0.05 * sin(u_wx9.x * (0.7 + hash(id) * 0.8) + id);
  sx = fract((sx + 1.2) / 2.4) * 2.4 - 1.2;
  vec3 p = u_eye + u_camF * dist + u_camR * (sx * u_frus.x * dist) + u_camU * (sy * u_frus.y * dist);
  // shape: rain is a thin streak along its motion (down and with the wind), snow a small round flake
  vec3 vdir = normalize(-u_camU + u_camR * u_wx9.z * (snow > 0.5 ? 0.4 : 0.25));
  vec3 side = normalize(cross(vdir, u_camF));
  float w = (snow > 0.5 ? 2.3 : 0.6) * u_wx9.w * dist;
  float len = snow > 0.5 ? w : u_wx9.w * dist * 14.0;
  p += side * corner.x * w + (snow > 0.5 ? u_camU * corner.y * w : vdir * corner.y * len);
  v_q = corner;
  v_a = smoothstep(u_frus.z, u_frus.z * 3.0, dist) * (0.55 + 0.45 * hash(id * 5.1));
  gl_Position = u_viewProj * vec4(p, 1.0);
}`,kr=`#version 300 es
precision highp float;
uniform vec4 u_wx9;
uniform vec3 u_wxCol9; // light colour of the drops (sky and sun)
uniform float u_wxAmt9; // intensity 0..1 (also scales brightness)
in vec2 v_q;
in float v_a;
out vec4 o;
void main() {
  float a;
  if (u_wx9.y > 0.5) { float r = dot(v_q, v_q); a = max(1.0 - r, 0.0); a *= a; }
  else { a = (1.0 - abs(v_q.x)) * smoothstep(1.0, 0.2, abs(v_q.y)); }
  a *= v_a * (0.45 + 0.75 * u_wxAmt9);
  o = vec4(u_wxCol9 * a, u_wx9.y > 0.5 ? a : 0.0);
}`,Li=[{grass:[.06,.075,.03],tip:[.13,.14,.06],alt:[.085,.055,.065],rock:[.08,.078,.075],density:1,rocks:.06,alt_:.3,height:24,maxH:.9,maxSlope:.75},{grass:[.05,.07,.045],tip:[.1,.12,.08],alt:[.12,.12,.1],rock:[.13,.14,.155],density:.55,rocks:.35,alt_:.2,height:12,maxH:.66,maxSlope:.8},{grass:[.2,.15,.07],tip:[.32,.26,.14],alt:[.16,.12,.07],rock:[.12,.08,.05],density:.2,rocks:.25,alt_:.4,height:18,maxH:.55,maxSlope:.7},{grass:[.07,.08,.05],tip:[.13,.14,.09],alt:[.14,.07,.04],rock:[.22,.09,.05],density:.45,rocks:.3,alt_:.35,height:20,maxH:.95,maxSlope:.8},{grass:[.04,.06,.03],tip:[.07,.1,.05],alt:[.05,.05,.045],rock:[.035,.033,.032],density:.35,rocks:.85,alt_:.2,height:10,maxH:.6,maxSlope:.7},{grass:[.06,.07,.045],tip:[.1,.1,.07],alt:[.1,.08,.05],rock:[.1,.1,.1],density:.6,rocks:.3,alt_:.35,height:7,maxH:.6,maxSlope:.75},{grass:[.07,.1,.035],tip:[.22,.24,.09],alt:[.24,.19,.03],rock:[.09,.088,.085],density:1,rocks:.02,alt_:.12,height:32,maxH:1,maxSlope:.7},{grass:[.07,.08,.05],tip:[.12,.13,.08],alt:[.13,.08,.05],rock:[.2,.09,.05],density:.3,rocks:.45,alt_:.3,height:16,maxH:.95,maxSlope:.8},{grass:[.1,.1,.1],tip:[.12,.12,.12],alt:[.1,.1,.1],rock:[.2,.2,.2],density:.4,rocks:1,alt_:0,height:10,maxH:1,maxSlope:.6}],Mr=`#version 300 es
precision highp float;
${vs}
${ps}
uniform mat4 u_viewProj;
uniform vec3 u_eye;
uniform vec3 u_camR;
uniform vec4 u_grid9;  // x,z of the grid's first cell (world), cell size, cells per row
uniform vec4 u_veg9;   // x time, y wind (-1..1), z density 0..1, w depth range (world distance mapped to the last depth sliver)
uniform vec4 u_vegA9;  // grass rgb, rock share
uniform vec4 u_vegB9;  // tip rgb, alternate-colour share
uniform vec4 u_vegC9;  // alternate rgb, plant height
uniform vec4 u_vegD9;  // rock rgb, landscape density
uniform vec2 u_vegE9;  // ground height limit, slope limit (normal y)
uniform vec2 u_vegF9;  // v9.8: sun shadow on (0/1), distance detail on (0/1)
uniform vec4 u_occ9;   // the plate's rectangle on screen (NDC x0, y0, x1, y1): cards wholly behind it are skipped
out vec2 v_q;
out vec3 v_col;
out vec3 v_tip;
flat out float v_kind; // 0 plant, 1 rock
flat out float v_seed;
flat out float v_far;
out float v_fade;
${ma}
float h9(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  float id = float(gl_InstanceID);
  float row = floor(id / u_grid9.w), col = id - row * u_grid9.w;
  vec2 cellW = u_grid9.xy + vec2(col, row) * u_grid9.z; // world-fixed cell (the grid origin is snapped on the CPU)
  vec2 key = floor(cellW / u_grid9.z + 0.5);
  float r0 = h9(key), r1 = h9(key + 17.0), r2 = h9(key + 41.0), r3 = h9(key + 73.0);
  vec2 xz = cellW + vec2(r0, r1) * u_grid9.z;
  // where things grow: the ground texture under this spot (height, slope), the landscape's limits, its density
  vec4 g = textureLod(u_ground9, xz / u_ter9.y, 2.0);
  vec3 n = normalize(vec3((g.g - 0.5) * u_terA9.w, 1.0, (g.b - 0.5) * u_terA9.w));
  bool rock = r2 < u_vegA9.w;
  float keep = step(r3, u_veg9.z * u_vegD9.w) * step(g.r, u_vegE9.x + (rock ? 0.15 : 0.0)) * step(u_vegE9.y - (rock ? 0.2 : 0.0), n.y);
  vec3 base = vec3(xz.x, u_ter9.x, xz.y);
  vec3 toP = base - u_eye;
  float t = length(toP);
  // size: plants vary, rocks are fewer and larger; far objects fade out instead of shrinking below a pixel
  float sz = rock ? u_vegC9.w * (0.7 + 1.3 * r0 * r0) : u_vegC9.w * (0.6 + 0.8 * r1);
  float fade = keep * (1.0 - smoothstep(u_veg9.w * 0.55, u_veg9.w, t));
  vec2 corner = vec2(float(gl_VertexID & 1) * 2.0 - 1.0, float(gl_VertexID >> 1));
  vec3 right = normalize(vec3(u_camR.x, 0.0, u_camR.z));
  float wide = rock ? 1.25 : 1.1;
  vec3 p = base + right * corner.x * sz * wide + vec3(0.0, corner.y * sz, 0.0);
  // cards wholly behind the plate are skipped here: with discard in the fragment shader the GPU cannot reject their
  // hidden pixels early, so they would cost as much as visible ones (v9.4 cost finding)
  vec4 occB = u_viewProj * vec4(base, 1.0), occT = u_viewProj * vec4(base + vec3(0.0, sz, 0.0), 1.0);
  vec2 nb = occB.xy / occB.w, nt = occT.xy / occT.w;
  float m = abs(nt.y - nb.y) * wide;
  if (all(greaterThan(min(nb, nt) - m, u_occ9.xy)) && all(lessThan(max(nb, nt) + m, u_occ9.zw))) fade = 0.0;
  vec4 clip = u_viewProj * vec4(p, 1.0);
  // depth: the last sliver before the far plane, nearer cards in front of farther ones (see the header)
  clip.z = (0.99975 + 0.0002 * clamp(t / u_veg9.w, 0.0, 1.0)) * clip.w;
  if (fade <= 0.0) clip = vec4(2.0, 2.0, 2.0, 1.0); // culled: outside the clip volume
  gl_Position = clip;
  // light and air: the terrain's own sun, ambient and distance haze, so plants sit in the land's atmosphere
  const vec3 LW = vec3(0.3, 0.6, 0.1);
  float lb = dot(u_skyC9.rgb, LW) / 0.077;
  vec3 hz = mix(u_skyB9.rgb, u_terE9.rgb / max(dot(u_terE9.rgb, LW), 1e-3) * dot(u_skyB9.rgb, LW), u_terE9.w);
  vec3 amb = mix(vec3(dot(u_skyC9.rgb, LW)), hz, 0.5) * 0.9;
  float lam = max(dot(n, u_sun9), 0.0) * 0.8 + 0.2;
  if (u_vegF9.x > 0.0 && fade > 0.0) lam = mix(0.2, lam, shadow9(xz / u_ter9.y, g.r, 4)); // in the shade of higher ground
  vec3 light = u_sunA9.rgb * lam * 1.2 + amb * 0.7;
  float alt = step(r1, u_vegB9.w);
  vec3 cb = rock ? u_vegD9.rgb : mix(u_vegA9.rgb, u_vegC9.rgb, alt);
  vec3 ct = rock ? u_vegD9.rgb * 1.35 : mix(u_vegB9.rgb, u_vegC9.rgb * 1.4, alt);
  float hzA = 1.0 - exp(-t * u_terD9.w / (u_ter9.z * 3.0));
  v_col = mix(cb * lb * light, hz * 0.8, hzA);
  v_tip = mix(ct * lb * light, hz * 0.8, hzA);
  v_q = vec2(corner.x, corner.y);
  v_kind = rock ? 1.0 : 0.0;
  v_seed = r3 * 97.0 + r0 * 13.0;
  // distance detail: far plants (a few pixels tall) draw fewer blades
  v_far = u_vegF9.y > 0.0 ? smoothstep(u_veg9.w * 0.08, u_veg9.w * 0.3, t) : 0.0;
  v_fade = fade * u_ter9.w;
}`,Sr=`#version 300 es
precision highp float;
uniform vec4 u_veg9;
uniform vec3 u_sun9;
in vec2 v_q;
in vec3 v_col;
in vec3 v_tip;
flat in float v_kind;
flat in float v_seed;
flat in float v_far;
in float v_fade;
out vec4 o;
float h1(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
void main() {
  float x = v_q.x, y = v_q.y; // x -1..1 across, y 0 (ground) .. 1 (top)
  if (v_kind > 0.5) {
    // rock: a flattened dome, lit from the sun's side, darker at its foot where it meets the ground
    float yr = y / 0.8;
    float r2 = x * x + yr * yr;
    float ang = atan(yr, x);
    float lump = 0.1 * sin(ang * 2.0 + v_seed) + 0.05 * sin(ang * 5.0 + v_seed * 2.3); // a boulder, not a cloud
    if (r2 > (1.0 - 0.12 + lump) * (1.0 - 0.12 + lump)) discard;
    float nx = x, ny = sqrt(max(1.0 - min(r2, 1.0), 0.0));
    float lit = clamp(0.3 + 0.7 * (nx * -sign(u_sun9.x + 1e-4) * 0.6 + ny * 0.8), 0.1, 1.0);
    vec3 c = v_col * (0.35 + 0.95 * lit) * (0.55 + 0.45 * smoothstep(0.0, 0.3, y)); // shaded side and foot dark
    o = vec4(c, 1.0);
    if (v_fade < h1(v_seed * 3.7 + floor(gl_FragCoord.x) * 0.13 + floor(gl_FragCoord.y) * 0.71)) discard; // dithered fade
    return;
  }
  // plant: seven to ten curved blades from a common root, each leaning its own way and swaying with the wind
  float cover = 0.0, ty = 0.0;
  float nb = 7.0 + floor(h1(v_seed) * 4.0), wk = 1.0;
  if (v_far > 0.0) { nb = floor(mix(nb, 4.0, v_far)); wk = 1.0 + 0.15 * max(0.0, 7.0 - nb); } // fewer, a little wider
  for (int i = 0; i < 10; i++) {
    float fi = float(i);
    if (fi >= nb) break;
    float s = v_seed + fi * 7.13;
    float hgt = 0.55 + 0.45 * h1(s);
    if (y > hgt) continue;
    float lean = (h1(s + 1.0) - 0.5) * 1.4;
    float sway = u_veg9.y * 0.5 + 0.12 * sin(u_veg9.x * (1.3 + h1(s + 2.0)) + s) * (0.3 + abs(u_veg9.y));
    float yy = y / hgt;
    float cx = (h1(s + 3.0) - 0.5) * 0.7 + (lean + sway) * yy * yy;
    float wdt = (0.07 * (1.0 - yy) + 0.01) * wk;
    float d = abs(x - cx);
    if (d < wdt) { cover = 1.0; ty = max(ty, yy); }
  }
  if (cover < 0.5) discard;
  if (v_fade < h1(v_seed * 3.7 + floor(gl_FragCoord.x) * 0.13 + floor(gl_FragCoord.y) * 0.71)) discard;
  o = vec4(mix(v_col, v_tip, ty), 1.0);
}`,Ns=4096,Fr=a=>{const e=Math.imul(a,747796405)+2891336453>>>0,t=Math.imul(e>>>(e>>>28)+4^e,277803737)>>>0;return(t>>>22^t)>>>0},st=a=>(Fr(Math.trunc(a)+65536>>>0)>>>8)/16777216,Ft=(a,e)=>a-e*Math.floor(a/e),Ci=a=>a-Math.floor(a),Lt=(a,e,t)=>a<e?e:a>t?t:a,Ae=(a,e,t)=>{const i=Lt((t-a)/(e-a),0,1);return i*i*(3-2*i)},wt=(a,e)=>{const t=Math.floor(a),i=a-t,s=i*i*(3-2*i),o=st(Ft(t,e));return o+(st(Ft(t+1,e))-o)*s},Lr=[.52,.16,.22,.8,.01,.29,.66,.64,.73,.58,.24,.69,.74,.12,.14,.44,.16,.62,.76,.62,.79,.93,.98,.94,.76,.96,.01,.24,.83,.24,.96,.08,.62,.18,0,.23];function yt(a,e,t,i,s,o){let r=0,n=1;for(let c=0;c<i;c++)r+=s*wt(a*n*e+t,e*n),s*=o,n*=2;return r}function Cr(a,e,t){const i=t*23+3;switch(e=Ci(e+Lr[a*4+t]),a){case 0:{const s=Ae(.18,.9,yt(e,10-t-(t>1?1:0),i,5,.56,.42));return .12+.88*s*s*(3-2*s)*.9+.1*s}case 1:{const s=t<3?7-t:4;let o=0,r=.62,n=1;for(let f=0;f<2;f++)o+=r*(1-Math.abs(wt(e*n*s+i,s*n)*2-1)),r*=.45,n*=2;let c=0;r=.5,n=4;for(let f=0;f<4;f++)c+=r*(1-Math.abs(wt(e*n*s+i+7,s*n)*2-1)),r*=.5,n*=2;const l=Lt(o/.9,0,1);return Math.max(0,.05+Math.pow(l,1.8)*1+(c-.45)*.26*(.35+l))*.82}case 2:{const s=10-t-(t>1?1:0),o=e*s+(wt(e*3+i,3)-.5)*.8,r=Ci(o),n=Math.pow(Ae(0,.8,r),1.4)*(1-Ae(.8,1,r));return .08+(.4+.6*st(Ft(Math.floor(o),s)+i))*n*.85}case 3:{const s=yt(e,6-(t>0?1:0)-(t>1?1:0),i,4,.6,.45),o=.62+.3*Ae(.66,.68,s);return .05+Ae(.42,.52,s)*.18+Ae(.52,.535,s)*(o-.18)}case 4:{const s=t<2?5:t===2?4:3;let o=.04+.08*wt(e*8+i,8);const r=e*s,n=Math.floor(r);for(let c=-1;c<=1;c++){const l=n+c,f=Ft(l,s),u=l+.3+.4*st(f+i),d=.45+.55*st(f+i+11),p=.35+.3*st(f+i+5),m=Math.abs(r-u)/p;o=Math.max(o,d*Math.pow(Math.max(1-Math.max(m,.11),0),1.7)-d*.16*(1-Ae(.02,.11,m)))}return o}case 5:return .1+.6*Ae(.18,.88,yt(e,6-(t>1?1:0),i,4,.62,.42));case 6:return .1+.6*Ae(.18,.88,yt(e,4-(t>2?1:0),i,4,.62,.32));case 7:{const s=yt(e,5-(t>1?1:0),i,4,.6,.45),o=.74+.05*wt(e*40+i,40);return Lt(o-(1-Ae(.41,.43,s))*.18-(1-Ae(.33,.37,s))*.5,.05,1)}default:{const s=5-(t>1?1:0);let o=.1+.45*Ae(.2,.85,yt(e,s,i,3,.6,.4));const r=e*s*2,n=Math.floor(r),c=Ft(n,s*2);if(st(c+i+3)>.45){const l=Math.abs(r-n-.5)/(.3+.15*st(c+i));o+=.14*(1-Ae(.75,1,l))*Ae(.35,.7,l)-.08*(1-Ae(.2,.7,l))}return Lt(o,.02,1)}}}function Dr(a){const e=Ns,t=new Float32Array(e*2*4),i=[.42,.6,.8,1],s=new Float64Array(e),o=new Float64Array(e),r=a!==2&&a!==3,n=c=>{const l=Ft(c*e-.5,e),f=Math.floor(l),u=l-f;return s[f%e]*(1-u)+s[(f+1)%e]*u};for(let c=0;c<4;c++){for(let l=0;l<e;l++)s[l]=Cr(a,(l+.5)/e,c);if(r)for(let l=0;l<e;l++){const f=(l+.5)/e;o[l]=Math.max(s[l],(n(f+.012)+n(f-.012)+n(f+.03)+n(f-.03))*.225)}else o.set(s);for(let l=0;l<e;l++)t[l*4+c]=Lt(o[l]*i[c],0,1),t[(e+l)*4+c]=Lt(.5+(o[(l+48)%e]-o[(l-48+e)%e])*i[c]/(96/e)/64,0,1)}return t}const Pr=()=>`${xe}
uniform mat4 u_inv;       // clip to world
uniform vec3 u_eye;
uniform sampler2D u_cacheA;
uniform sampler2D u_field;
uniform vec4 u_cacheRect;
uniform vec2 u_grid;
uniform vec3 u_lightDir;
uniform vec3 u_lightCol;
uniform vec3 u_skyAmb;    // light from the sky above, for the unlit part of the air
uniform float u_amt;
in vec2 v_uv;
out vec4 o;
const float TOP = 7.5;    // the air layer's height over the plate, in cells
float hgt(vec2 g) { return textureLod(u_cacheA, (g - u_cacheRect.xy) / (u_cacheRect.zw - u_cacheRect.xy), 0.0).r; }
void main() {
  vec4 a = u_inv * vec4(v_uv * 2.0 - 1.0, 1.0, 1.0);
  vec3 d = normalize(a.xyz / a.w - u_eye);
  o = vec4(0.0, 0.0, 0.0, 1.0);
  if (d.z > -0.05) return;
  // the ray inside the layer and over the plate
  float t0 = (TOP - u_eye.z) / d.z, t1 = -u_eye.z / d.z;
  vec3 lo = vec3(-6.0, -u_grid.y - 6.0, 0.0), hi = vec3(u_grid.x + 6.0, 6.0, TOP);
  vec2 inv = 1.0 / (abs(d.xy) + 1e-5) * sign(d.xy + 1e-9);
  vec2 ta = (lo.xy - u_eye.xy) * inv, tb = (hi.xy - u_eye.xy) * inv;
  t0 = max(t0, max(min(ta.x, tb.x), min(ta.y, tb.y))); t1 = min(t1, min(max(ta.x, tb.x), max(ta.y, tb.y)));
  if (t1 <= t0) return;
  vec3 L = vec3(u_lightDir.x, -u_lightDir.y, u_lightDir.z);
  // forward-leaning scattering (Henyey and Greenstein 1941), plus an even part
  float mu = dot(d, u_lightDir), G = 0.55;
  float ph = 0.45 + 0.55 * (1.0 - G * G) / pow(1.0 + G * G - 2.0 * G * mu, 1.5);
  const int N = 6;
  float dt = (t1 - t0) / float(N);
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  vec3 S = vec3(0.0); float T = 1.0;
  for (int i = 0; i < N; i++) {
    vec3 P = u_eye + d * (t0 + dt * (float(i) + j));
    vec2 g = vec2(P.x, -P.y);
    if (P.z < hgt(g)) break;
    float edge = smoothstep(0.0, 8.0, min(min(g.x, u_grid.x - g.x), min(g.y, u_grid.y - g.y)) + 6.0);
    float dens = exp(-P.z * 0.28) * edge * 0.004 * u_amt;
    float vis = 1.0;
    for (int k = 0; k < 3; k++) { float s = 0.6 + float(k) * float(k + 1) * 0.8; vec3 q = vec3(g, P.z) + L * s; vis = min(vis, 1.0 - smoothstep(-0.1, 0.5, hgt(q.xy) - q.z)); }
    float heat = textureLod(u_field, g / u_grid, 3.5).b;
    vec3 c = u_lightCol * vis * vis * ph * 1.9 + u_skyAmb * 0.2 + vec3(1.0, 0.36, 0.09) * heat * heat * 5.0 * exp(-P.z * 0.2);
    float k1 = dens * dt;
    S += T * c * k1; T *= exp(-k1);
  }
  o = vec4(S, T);
}`,kt=[{name:"Low",pixelRatio:1,density:1,shadowSteps:5,bloom:!1,detail:0,shards:250,sparks:300,cache:2},{name:"Medium",pixelRatio:1.6,density:2,shadowSteps:7,bloom:!0,detail:.6,shards:600,sparks:700,cache:3},{name:"High",pixelRatio:2,density:2,shadowSteps:9,bloom:!0,detail:1,shards:1e3,sparks:1200,cache:4},{name:"Ultra",pixelRatio:0,density:3,shadowSteps:11,bloom:!0,detail:1,shards:1600,sparks:2e3,cache:5}],Re={env:1,tone:2,bloom:4,plate:8,coat:16,fire:32,haze:64,agx:128,gem:256,mat:512,bounce:1024};function Di(a){if(!a)return"";let e=`#define V8 1
#define FX8_U 1
uniform vec4 u_fx8;
uniform vec4 u_fx8b;
uniform int u_dbg8;
`;for(const[t,i]of Object.entries(Re))a&i&&(e+=`#define V8_${t.toUpperCase()} 1
`);return e}function Pi(a){const e=o=>{const r=Math.hypot(o[0],o[1],o[2]);return o.map(n=>n/r)},t=(o,r)=>[o[1]*r[2]-o[2]*r[1],o[2]*r[0]-o[0]*r[2],o[0]*r[1]-o[1]*r[0]],i=o=>{const r=e(t(o,[0,0,1]));return new Float32Array([...o,...r,...t(r,o)])},s=e([a[0],a[1],a[2]+.18]);return{key:i(s),rim:i(e([-s[0],-s[1],.35]))}}const ae=8,lt=16,Ni=.6,rs=36,Bi=[-1,-1,0,1,2,3,4];function Nr(a){let e=a*2654435761>>>0;return e^=e>>>15,e=Math.imul(e,2246822519)>>>0,e^=e>>>13,(e>>>8)/16777216}class Br{constructor(e,t,i,s,o="materials"){h(this,"kind","engine");h(this,"view");h(this,"heatView",!1);h(this,"fieldF");h(this,"fieldHalf",!0);h(this,"lost",!1);h(this,"onLost",null);h(this,"onRestored",null);h(this,"style");h(this,"gl");h(this,"hdr",!1);h(this,"direct",!1);h(this,"vs");h(this,"occ");h(this,"levelApplied",-1);h(this,"cachePer",-1);h(this,"b2aCarry");h(this,"b2aParity",0);h(this,"time",0);h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"shards");h(this,"sparks");h(this,"frameMs",0);h(this,"uploadMs",0);h(this,"drawCalls",0);h(this,"tris",0);h(this,"instCount",0);h(this,"restores",0);h(this,"profile",!1);h(this,"phases",{});h(this,"phaseSum",null);h(this,"phaseFrames",0);h(this,"syncPx",new Uint8Array(4));h(this,"dbgUpBytes",0);h(this,"dbgPhysUp",!1);h(this,"gpuT",null);h(this,"skip",new Set);h(this,"syncFb",null);h(this,"P",{});h(this,"built",!1);h(this,"texField");h(this,"texAttr");h(this,"texOcc");h(this,"texCls");h(this,"texDyn");h(this,"texPhys");h(this,"texFlow");h(this,"dyn6");h(this,"dynamics",!0);h(this,"dynBuilt",!1);h(this,"physZero",!0);h(this,"physMs",0);h(this,"cache",null);h(this,"useCache",!1);h(this,"cacheEnabled",!0);h(this,"v7",!0);h(this,"v7Built",!1);h(this,"v7Shader",!1);h(this,"progSets",new Map);h(this,"cacheValid",!1);h(this,"texValid",!1);h(this,"tilesX");h(this,"tilesY");h(this,"tileChg");h(this,"tileDirty");h(this,"prev7");h(this,"prevTouch",{x:0,y:0,s:0});h(this,"cacheShare",1);h(this,"uploadsSkipped",0);h(this,"off7",new Set);h(this,"fx8",0);h(this,"fx8Built",0);h(this,"s8",new Float32Array([1,1,1,.7,1,1,1,1]));h(this,"s8shed",new Float32Array(4));h(this,"dbg8",0);h(this,"env8Tex",null);h(this,"env8Fb",null);h(this,"env8Prog",null);h(this,"bnc8Tex",null);h(this,"cell8Tex",null);h(this,"bnc8Fb",null);h(this,"bnc8Prog",null);h(this,"bnc8Dirty",!0);h(this,"bake8Always",!1);h(this,"bnc8Bakes",0);h(this,"bnc8Res",4);h(this,"forceDensity");h(this,"meshPer8",0);h(this,"env8Key","");h(this,"env8Progs",new Map);h(this,"fx10",0);h(this,"fx10Built",0);h(this,"s10",new Float32Array(Ps));h(this,"forceP3",!1);h(this,"move10",0);h(this,"airT",null);h(this,"air10Prog",null);h(this,"comp10",new Map);h(this,"eff10",new Float32Array(Ps));h(this,"shedF10",[1,1]);h(this,"light10",null);h(this,"light10Valid",!1);h(this,"p3Now",!1);h(this,"light10Prog",null);h(this,"light10Share",0);h(this,"sh10",new Float32Array(27));h(this,"sh10Key","");h(this,"sh10Bakes",0);h(this,"fx9",0);h(this,"fx9Built",0);h(this,"s9",new Float32Array([1,1,0,0,1,.35]));h(this,"ridge9Tex",null);h(this,"ground9Tex",null);h(this,"sky9Progs",new Map);h(this,"ter9Detail",!0);h(this,"ter9Bakes",0);h(this,"wx9Prog",null);h(this,"wx9Count",0);h(this,"veg9Prog",null);h(this,"veg9Count",0);h(this,"landscape",0);h(this,"ter9Kind",-1);h(this,"ter9u",new Float32Array(4));h(this,"skyLook",0);h(this,"sky9Tex",null);h(this,"sky9Fb",null);h(this,"sky9Prog",null);h(this,"sky9Key","");h(this,"sky9Bakes",0);h(this,"fx9u",new Float32Array(4));h(this,"amb9",new Float32Array(6));h(this,"why7",{field:0,cls:0,dyn:0,phys:0,occ:0,shell:0,touch:0,full:0,tiles:0,b2a:0,ebr:0});h(this,"ebrScale",.8);h(this,"ebrIn",2);h(this,"ebrOut",45);h(this,"ebrArmed",!1);h(this,"ebrBusyN",0);h(this,"ebrMisses",[]);h(this,"ebrBusyRun",0);h(this,"ebrCalmRun",0);h(this,"ebrOn",!1);h(this,"sceneFrac",1);h(this,"quad");h(this,"relief",new Map);h(this,"micro",[]);h(this,"micro8",[]);h(this,"instBuf");h(this,"instF32");h(this,"instU8");h(this,"instAB");h(this,"kindCount",new Int32Array(6));h(this,"kindOff",new Int32Array(6));h(this,"partVao");h(this,"partBuf");h(this,"scene",null);h(this,"sceneB",null);h(this,"histVP",new Float32Array(16));h(this,"histSub",new Float32Array(4));h(this,"histOn",!1);h(this,"bloomA",[]);h(this,"bloomB",[]);h(this,"mats");h(this,"pend",null);h(this,"syncBuild",!1);h(this,"cell8Bakes",0);this.canvas=e,this.gw=t,this.gh=i,this.quality=s,this.view=new Go(t,i),this.style=bi[o],this.mats=Rs(this.style),this.vs=new Xo(t,i),this.dyn6=new tr(t,i),this.fieldF=new Float32Array(t*i*4),this.applyStyleShapes(),this.occ=new Uint8Array(t*i),this.tilesX=Math.ceil((t+ae*2)/lt),this.tilesY=Math.ceil((i+ae*2)/lt),this.tileChg=new Uint8Array(this.tilesX*this.tilesY),this.tileDirty=new Uint8Array(this.tilesX*this.tilesY),this.b2aCarry=new Uint8Array(this.tilesX*this.tilesY),this.prev7={field:new Uint8Array(t*i*4),attr:new Uint8Array(t*i*4),cls:new Uint8Array(t*i*4),dyn:new Float32Array(t*i*2),phys:new Uint8Array(t*i*4),flow:new Uint8Array(t*i*4),occ:new Uint8Array(t*i)};const r=t*i*3;this.instAB=new ArrayBuffer(r*20),this.instF32=new Float32Array(this.instAB),this.instU8=new Uint8Array(this.instAB),this.shards=new wi(1600),this.sparks=new wi(2e3);const n=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!n)throw new Error("WebGL 2 unavailable");this.initGL(n),e.addEventListener("webglcontextlost",c=>{c.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(n),this.lost=!1,this.restores++,this.levelApplied=-1,this.onRestored?.()}catch(c){console.warn("engine rebuild failed",c)}})}mark(e,t){if(this.gpuT&&this.gpuT.lap(e),!this.profile)return t;const i=this.gl;if(!this.syncFb){const r=i.createTexture();i.bindTexture(i.TEXTURE_2D,r),i.texImage2D(i.TEXTURE_2D,0,i.RGBA8,1,1,0,i.RGBA,i.UNSIGNED_BYTE,null),this.syncFb=i.createFramebuffer(),i.bindFramebuffer(i.FRAMEBUFFER,this.syncFb),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,r,0)}const s=i.getParameter(i.FRAMEBUFFER_BINDING);i.bindFramebuffer(i.FRAMEBUFFER,this.syncFb),i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,this.syncPx),i.bindFramebuffer(i.FRAMEBUFFER,s);const o=performance.now();return this.phases[e]=(this.phases[e]??0)*.8+(o-t)*.2,this.phaseSum&&(this.phaseSum[e]=(this.phaseSum[e]??0)+(o-t),e==="pre"&&this.phaseFrames++),o}setFx8(e){this.gl.uniform4fv(e.u_fx8,this.s8.subarray(0,4)),e.u_dbg8&&this.gl.uniform1i(e.u_dbg8,this.dbg8),this.shed8?(this.s8shed.set(this.s8.subarray(4,8)),this.s8shed[2]=0,this.s8shed[3]=0,this.gl.uniform4fv(e.u_fx8b,this.s8shed)):this.gl.uniform4fv(e.u_fx8b,this.s8.subarray(4,8))}get shed8(){return this.ebrOn&&!this.off7.has("shed8")&&(this.fx8&(Re.mat|Re.bounce))!==0}get fx10Can(){return(this.fx8&Re.env)!==0&&this.hdr&&this.v7&&this.style.id==="materials"}get fx10On(){return this.fx10Can?this.fx10&~(this.p3Can?0:oe.p3)&~(this.useCache?0:oe.vol|di|mi):0}get p3Can(){return"drawingBufferColorSpace"in this.gl&&(this.forceP3||typeof matchMedia=="function"&&matchMedia("(color-gamut: p3)").matches)}compFor(e){const t=e&ts;if(!t)return this.P.comp;const i=`${this.fx8Built}|${this.hdr}|${t}`;let s=this.comp10.get(i);if(!s){const o=Di(this.fx8Built)+vi(t);s=ge(this.gl,Be,Fi.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+o),"composite10"),this.comp10.set(i,s)}return s}drawAir10(e,t){const i=this.gl,s=this.cache;if(!s||this.eff10[5]<=0)return!1;const o=Math.max(1,Math.round(e/4)),r=Math.max(1,Math.round(t/4));if((!this.airT||this.airT.w!==o||this.airT.h!==r)&&(this.freeT(this.airT),this.airT=this.makeT(o,r,!1)),!this.airT)return!1;this.air10Prog||(this.air10Prog=ge(i,Be,Pr(),"air10"));const n=this.air10Prog,c=n.u;i.bindFramebuffer(i.FRAMEBUFFER,this.airT.fb),i.viewport(0,0,o,r),i.clear(i.COLOR_BUFFER_BIT),i.useProgram(n.prog),i.uniformMatrix4fv(c.u_inv,!1,this.view.inv),i.uniform3fv(c.u_eye,this.view.eye),i.activeTexture(i.TEXTURE5),i.bindTexture(i.TEXTURE_2D,s.a),i.uniform1i(c.u_cacheA,5),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.texField),i.uniform1i(c.u_field,0);const l=.5/this.level.cache;i.uniform4f(c.u_cacheRect,-ae-l,-ae-l,this.gw+ae+l,this.gh+ae+l),i.uniform2f(c.u_grid,this.gw,this.gh),i.uniform3fv(c.u_lightDir,this.style.light.dir),i.uniform3fv(c.u_lightCol,this.style.light.color);const f=je[this.skyLook]??je[0];return(this.fx9&P.sky)!==0?i.uniform3f(c.u_skyAmb,f.horizon[0]*.5,f.horizon[1]*.5,f.horizon[2]*.5):i.uniform3f(c.u_skyAmb,.05,.055,.065),i.uniform1f(c.u_time,this.time),i.uniform1f(c.u_amt,this.eff10[5]),i.drawArrays(i.TRIANGLE_STRIP,0,4),!0}get shed10(){return this.off7.has("shed10")?0:this.ebrOn?ss.length:this.quality.shed}easeShed10(e){const t=this.shed10;for(let i=0;i<ss.length;i++){const s=i<t?0:1,o=e*3;this.shedF10[i]=s>this.shedF10[i]?Math.min(s,this.shedF10[i]+o):Math.max(s,this.shedF10[i]-o)}this.eff10.set(this.s10);for(let i=0;i<ss.length;i++)for(const s of ss[i])this.eff10[s]*=this.shedF10[i]}setFx10(e){const t=this.gl;e.u_fx10a&&t.uniform4fv(e.u_fx10a,this.eff10.subarray(0,4)),e.u_fx10b&&t.uniform4f(e.u_fx10b,this.eff10[4]*this.move10,this.eff10[5],this.eff10[6],this.eff10[7]),e.u_sh10&&t.uniform3fv(e.u_sh10,this.sh10)}ensureLight10(){const e=this.cache;if(!e||this.light10&&this.light10.w===e.w&&this.light10.h===e.h)return;this.freeLight10();const t=this.gl,i=t.createTexture();t.activeTexture(t.TEXTURE12),t.bindTexture(t.TEXTURE_2D,i),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,e.w,e.h),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);const s=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,s),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,i,0),t.bindFramebuffer(t.FRAMEBUFFER,null),this.light10={fb:s,c:i,w:e.w,h:e.h},this.light10Valid=!1}freeLight10(){this.light10&&(this.gl.deleteFramebuffer(this.light10.fb),this.gl.deleteTexture(this.light10.c),this.light10=null,this.light10Valid=!1)}drawLight10(e){const t=this.gl,i=this.light10,s=this.cache;this.light10Prog||(this.light10Prog=ge(t,ki,sr(),"light10"));const o=this.light10Prog,r=o.u;t.bindFramebuffer(t.FRAMEBUFFER,i.fb),t.viewport(0,0,i.w,i.h),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.activeTexture(t.TEXTURE12),t.bindTexture(t.TEXTURE_2D,null),t.useProgram(o.prog),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,s.a),t.uniform1i(r.u_cacheA,5),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.texOcc),t.uniform1i(r.u_occ,2);const n=.5/this.level.cache;t.uniform4f(r.u_cacheRect,-ae-n,-ae-n,this.gw+ae+n,this.gh+ae+n),t.uniform2f(r.u_grid,this.gw,this.gh),t.uniform3fv(r.u_lightDir,this.style.light.dir),t.uniform1f(r.u_maxDepth,this.style.maxDepth),t.bindVertexArray(this.quad);let c=0;if(!e||!this.light10Valid)t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_STRIP,0,4),c=1,this.light10Share=1;else{let l=0;t.enable(t.SCISSOR_TEST);for(let f=0;f<e.length;f+=4)t.scissor(e[f],e[f+1],e[f+2],e[f+3]),t.drawArrays(t.TRIANGLE_STRIP,0,4),c++,l+=e[f+2]*e[f+3];t.disable(t.SCISSOR_TEST),this.light10Share=l/(i.w*i.h)}return this.light10Valid=!0,c}storm9(){return!(this.fx9&P.sky)||!(this.fx9&(P.rain|P.snow))||this.skip.has("weather")?0:Math.min(1,this.s9[2])*(this.fx9&P.snow?.7:1)}setSky9(e){const t=this.gl,i=this.style,s=je[this.skyLook]??je[0],o=this.storm9(),r=it[this.landscape]??it[0],n=ar(s,i.light.dir,i.light.color,o,this.fx9&P.terrain?r.vacuum??0:0);if(t.uniform3fv(e.u_sun9,n.sun),t.uniform4fv(e.u_skyA9,n.A),t.uniform4fv(e.u_skyB9,n.B),t.uniform4fv(e.u_skyC9,n.C),t.uniform4fv(e.u_sunA9,n.S),this.fx9u[0]=this.s9[0],this.fx9u[1]=s.sun,this.fx9u[2]=this.ter9Detail?1:0,this.fx9u[3]=this.off7.has("cov9")?0:1,t.uniform4f(e.u_cl9,this.time,this.fx9&P.clouds&&!(this.fx9&P.terrain&&r.vacuum)?Math.min(.95,this.s9[5]+.55*o):0,o,this.s9[3]),t.uniform4fv(e.u_fx9,this.fx9u),e.u_ter9){this.ter9u[0]=os.groundY,this.ter9u[1]=os.tile,this.ter9u[2]=os.haze,this.ter9u[3]=this.s9[1],t.uniform4fv(e.u_ter9,this.ter9u);const c=it[this.landscape]??it[0];t.uniform4f(e.u_terA9,c.low[0],c.low[1],c.low[2],c.slope),t.uniform4f(e.u_terB9,c.mid[0],c.mid[1],c.mid[2],c.snowLine),t.uniform4f(e.u_terC9,c.high[0],c.high[1],c.high[2],c.strata),t.uniform4f(e.u_terD9,c.height*((c.near??.48)+(1-(c.near??.48))*this.view.vista),c.snowCap,c.fracture,c.haze),t.uniform4f(e.u_terE9,c.air[0],c.air[1],c.air[2],c.airAmt),t.uniform4f(e.u_terF9,c.lava??0,c.strataK??0,c.erosion??0,this.fx9&P.shadows?1:0),this.ridge9Tex&&this.ground9Tex&&(t.activeTexture(t.TEXTURE13),t.bindTexture(t.TEXTURE_2D,this.ridge9Tex),t.uniform1i(e.u_ridge9,13),t.activeTexture(t.TEXTURE14),t.bindTexture(t.TEXTURE_2D,this.ground9Tex),t.uniform1i(e.u_ground9,14))}if(e.u_amb9){const c=Math.max(i.light.dir[1],0);for(let l=0;l<3;l++)this.amb9[l]=s.zenith[l]*.45+s.horizon[l]*.55,this.amb9[3+l]=s.ground[l]*(.35+.65*c)*.6+s.horizon[l]*.85*.4;t.uniform3fv(e.u_amb9,this.amb9)}}get sub8(){return this.v7&&this.fx8!==0&&!this.off7.has("sub8")&&this.quality.mode==="auto"&&this.quality.forceScale===void 0}applyStyleShapes(){this.vs.shapes=this.style.mats.map(e=>e?e.shape:{depth:0,cover:0,grain:0}),this.vs.maxDepth=this.style.maxDepth,this.vs.waveGain=this.style.wave??0}setStyle(e){this.style.id!==e&&(this.style=bi[e],this.mats=Rs(this.style),this.applyStyleShapes(),this.vs.lastTick=-1,this.buildPrograms())}initGL(e){this.gl=e,this.relief.clear(),this.progSets.clear();const t=e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float");this.hdr=!!t,this.direct=!this.hdr,this.built=!1,this.P={},this.pend=null,this.useCache=this.hdr&&this.cacheEnabled;const i=(n,c,l,f,u,d,p=e.UNSIGNED_BYTE)=>{const m=e.createTexture();return e.bindTexture(e.TEXTURE_2D,m),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,u?d?e.LINEAR_MIPMAP_LINEAR:e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,u?e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,l,n,c,0,f,p,null),d&&e.generateMipmap(e.TEXTURE_2D),m};e.pixelStorei(e.UNPACK_ALIGNMENT,1),this.fieldHalf=this.hdr,this.texField=this.fieldHalf?i(this.gw,this.gh,e.RGBA16F,e.RGBA,!0,!0,e.FLOAT):i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texAttr=i(this.gw,this.gh,e.RGBA8,e.RGBA,!1,!1),this.texOcc=i(this.gw,this.gh,e.R8,e.RED,!0,!0),this.texCls=i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texDyn=i(this.gw,this.gh,e.RG16F,e.RG,!0,!1,e.FLOAT),this.texPhys=i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.texFlow=i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.physZero=!1,this.cache=null,this.texValid=!1,this.cacheValid=!1,this.quad=e.createVertexArray(),e.bindVertexArray(this.quad);const s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.instBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.bufferData(e.ARRAY_BUFFER,this.instAB.byteLength,e.DYNAMIC_DRAW);const o=n=>{const c=e.createVertexArray();e.bindVertexArray(c);const l=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,n.pos,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);const f=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,n.nrm,e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,0,0);const u=e.createBuffer();return e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,u),e.bufferData(e.ELEMENT_ARRAY_BUFFER,n.idx,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.enableVertexAttribArray(2),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribDivisor(3,1),{vao:c,count:n.idx.length}};this.micro=_i().map((n,c)=>yi[c]?Zo(n):n).map(o),this.micro8=_i(!0).map(o),this.partVao=e.createVertexArray(),e.bindVertexArray(this.partVao);const r=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.partBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.partBuf),e.bufferData(e.ARRAY_BUFFER,2e3*Rt*4,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Rt*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,Rt*4,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null),this.scene=null,this.sceneB=null,this.histSub[0]=0,this.syncFb=null,this.env8Tex=null,this.env8Fb=null,this.env8Prog=null,this.env8Key="",this.sh10Key="",this.light10=null,this.light10Valid=!1,this.light10Prog=null,this.p3Now=!1,this.airT=null,this.air10Prog=null,this.comp10.clear(),this.env8Progs.clear(),this.sky9Tex=null,this.sky9Fb=null,this.sky9Prog=null,this.sky9Key="",this.sky9Progs.clear(),this.ridge9Tex=null,this.ground9Tex=null,this.ter9Kind=-1,this.wx9Prog=null,this.veg9Prog=null,this.bnc8Tex=null,this.bnc8Fb=null,this.bnc8Prog=null,this.bnc8Dirty=!0,this.cell8Tex=null,this.bloomA=[],this.bloomB=[]}get physOn(){return this.dynamics&&(this.style.phys??0)>0}prime(){this.built||this.buildPrograms()}buildPrograms(e=!1){const t=this.gl,i=gi[this.style.id],s=this.useCache,o=this.physOn,r=this.fx10On,n=this.v7&&!this.off7.has("shader"),c=(o?`#define DYN 1
`:"")+(n?`#define V7 1
`:"")+Di(this.fx8)+(this.fx8&&this.hdr&&!this.off7.has("cell8")?`#define CELL8 1
`:""),l=c,f=c+Ti(this.fx9&-225)+vi(r&~ts),u=x=>l?x.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+l):x,d=x=>f?x.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+f):x,p=`${i}|${s}|${this.direct}|${f}`,m=this.progSets.get(p);if(this.pend&&this.pend.key!==p&&(this.pend.p.drop(),this.pend=null),!m&&e&&this.pend&&!this.pend.p.ready())return!1;const b=m||this.pend?null:{surface:[d(mr(i,s)),d(vr(i,this.direct,s)),"surface"],cache:[ki,d(ur(i)),"cache"],...s&&i===3?{shell:[d(pr),d(gr),"shell"]}:{},nano:[d(xr),d(yr),"nano"],spark:[Mi,d(_r),"spark"],shard:[Mi,d(wr),"shard"],bg:[Be,u(Si),"bg"],bgFar:[d(Er),d(Si),"bg-far"],bright:[Be,d(Tr),"bright"],blur:[Be,d(Ar),"blur"],comp:[Be,d(Fi),"composite"]};if(b&&(this.pend={key:p,p:co(t,b)}),!m&&e&&!this.pend.p.ready())return!1;if(this.built=!0,this.dynBuilt=o,this.v7Built=this.v7,this.v7Shader=n,this.fx8Built=this.fx8,this.fx9Built=this.fx9&-225,this.fx10Built=r&~ts,this.mats=Rs(this.style,(r&oe.pbr)!==0),this.cacheValid=!1,this.texValid=!1,m)return this.P=m,!0;if(this.progSets.size>=4){const[x,y]=this.progSets.entries().next().value;if(this.progSets.delete(x),y!==this.P)for(const M of Object.values(y))t.deleteProgram(M.prog)}const v=this.pend;return this.pend=null,this.P=v.p.finish(),this.progSets.set(p,this.P),!0}reliefMesh(e){const t=this.relief.get(e);if(t)return t;const i=this.gl,s=Ko(-ae,-ae,this.gw+ae,this.gh+ae,e),o=i.createVertexArray();i.bindVertexArray(o);const r=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,r),i.bufferData(i.ARRAY_BUFFER,s.pos,i.STATIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,0,0);const n=i.createBuffer();i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,n),i.bufferData(i.ELEMENT_ARRAY_BUFFER,s.idx,i.STATIC_DRAW),i.bindVertexArray(null);const c={vao:o,count:s.idx.length,type:i.UNSIGNED_INT};return this.relief.set(e,c),c}get level(){return kt[this.quality.level]}resize(e,t,i,s=0,o=0,r=0,n=0){this.view.layout(e,t,i,s,o,r,n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}freeT(e){if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.tex),e.depth&&t.deleteRenderbuffer(e.depth)}makeT(e,t,i){const s=this.gl,o=s.createTexture();s.bindTexture(s.TEXTURE_2D,o),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texImage2D(s.TEXTURE_2D,0,s.RGBA16F,e,t,0,s.RGBA,s.HALF_FLOAT,null);const r=s.createFramebuffer();s.bindFramebuffer(s.FRAMEBUFFER,r),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,o,0);let n=null;i&&(n=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,n),s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_COMPONENT24,e,t),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,n));const c=s.checkFramebufferStatus(s.FRAMEBUFFER)===s.FRAMEBUFFER_COMPLETE;s.bindFramebuffer(s.FRAMEBUFFER,null);const l={fb:r,tex:o,depth:n,w:e,h:t};return c?l:(this.freeT(l),null)}applyQuality(){const e=this.quality.level,t=this.v7&&!this.sub8?this.quality.scale:1,i=e+t*16+(this.sub8?64:0);if(i===this.levelApplied)return;this.levelApplied=i;const s=kt[e],o=this.view,r=(s.pixelRatio===0?o.dpr:Math.min(o.dpr,s.pixelRatio))*t,n=Math.max(1,Math.round(o.cssW*r)),c=Math.max(1,Math.round(o.cssH*r));if((this.canvas.width!==n||this.canvas.height!==c)&&(this.canvas.width=n,this.canvas.height=c),this.freeT(this.scene),this.freeT(this.sceneB),this.sceneB=null,this.histSub[0]=0,this.bloomA.forEach(f=>this.freeT(f)),this.bloomB.forEach(f=>this.freeT(f)),this.scene=null,this.bloomA=[],this.bloomB=[],this.hdr)if(this.scene=this.makeT(n,c,!0),!this.scene)this.hdr=!1,this.direct=!0,this.buildPrograms();else for(const f of[2,4,8]){const u=this.makeT(Math.max(1,Math.round(n/f)),Math.max(1,Math.round(c/f)),!1),d=this.makeT(Math.max(1,Math.round(n/f)),Math.max(1,Math.round(c/f)),!1);u&&d&&(this.bloomA.push(u),this.bloomB.push(d))}this.v7&&this.cache!==null&&this.cachePer===s.cache&&this.useCache===(this.hdr&&this.cacheEnabled)||this.buildCache(s.cache),this.cachePer=s.cache,this.shards.cap=Math.min(this.shards.capacity,s.shards),this.sparks.cap=Math.min(this.sparks.capacity,s.sparks)}freeCache(){const e=this.cache;if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.a),t.deleteTexture(e.b),this.freeLight10(),this.cache=null}buildCache(e){const t=this.gl;this.freeCache();let i=this.hdr&&this.cacheEnabled;if(i){const s=(this.gw+ae*2)*e+1,o=(this.gh+ae*2)*e+1,r=()=>{const f=t.createTexture();return t.bindTexture(t.TEXTURE_2D,f),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,s,o,0,t.RGBA,t.HALF_FLOAT,null),f},n=r(),c=r(),l=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,l),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT1,t.TEXTURE_2D,c,0),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),i=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),i?this.cache={fb:l,a:n,b:c,w:s,h:o}:(t.deleteFramebuffer(l),t.deleteTexture(n),t.deleteTexture(c))}this.cacheValid=!1,i!==this.useCache&&(this.useCache=i,this.built&&this.buildPrograms())}diff7(e,t){const i=this.vs,s=this.prev7,o=this.gw,r=this.gw*this.gh,n=i.field,c=i.attr,l=i.cls,f=i.dyn,u=this.dyn6.phys,d=this.dyn6.flow,p=this.occ,m=this.tilesX,b=this.tileChg,v=this.physOn,x=this.style.id==="nano",y=this.style.id==="materials"&&(this.style.shell??0)>0;b.fill(0);let M=!1;const _=this.why7;_.field=_.cls=_.dyn=_.phys=_.occ=_.shell=_.touch=0;for(let T=0;T<r;T++){const A=T*4;let D=!1;if(n[A]!==s.field[A]||n[A+1]!==s.field[A+1]||n[A+3]!==s.field[A+3]?(D=!0,e.field=!0,_.field++):n[A+2]!==s.field[A+2]&&(e.field=!0),(l[A]!==s.cls[A]||l[A+1]!==s.cls[A+1]||l[A+2]!==s.cls[A+2]||l[A+3]!==s.cls[A+3])&&(D=!0,e.cls=!0,_.cls++),f[T*2]!==s.dyn[T*2]?(D=!0,e.dyn=!0,_.dyn++):f[T*2+1]!==s.dyn[T*2+1]&&(e.dyn=!0),!e.attr&&(c[A]!==s.attr[A]||c[A+1]!==s.attr[A+1]||c[A+2]!==s.attr[A+2]||c[A+3]!==s.attr[A+3])&&(e.attr=!0),v&&(u[A]!==s.phys[A]||u[A+1]!==s.phys[A+1]||u[A+3]!==s.phys[A+3]||d[A+3]!==s.flow[A+3]?(D=!0,e.phys=!0,_.phys++):(u[A+2]!==s.phys[A+2]||d[A]!==s.flow[A]||d[A+1]!==s.flow[A+1]||d[A+2]!==s.flow[A+2])&&(e.phys=!0)),t&&p[T]!==s.occ[T]&&(e.occ=!0,x&&(D=!0,_.occ++)),y&&l[A]>0&&(D=!0,_.shell++),D){M=!0;const L=T%o,G=T/o|0;b[(G+ae>>4)*m+(L+ae>>4)]=1}}const S=this.touch,E=this.prevTouch;if((S.s>0||E.s>0)&&(S.s!==E.s||S.x!==E.x||S.y!==E.y)){M=!0,_.touch=1;for(const T of[S,E]){const A=Math.max(0,Math.floor((T.x-rs+ae)/lt)),D=Math.min(m-1,Math.floor((T.x+rs+ae)/lt)),L=Math.max(0,Math.floor((T.y-rs+ae)/lt)),G=Math.min(this.tilesY-1,Math.floor((T.y+rs+ae)/lt));for(let F=L;F<=G;F++)for(let j=A;j<=D;j++)b[F*m+j]=1}}if(!M)return this.tileDirty.fill(0),!1;const R=this.tilesY,k=this.tileDirty;for(let T=0;T<R;T++)for(let A=0;A<m;A++){let D=0;for(let L=-1;L<=1&&!D;L++){const G=T+L;if(!(G<0||G>=R))for(let F=-1;F<=1;F++){const j=A+F;if(j>=0&&j<m&&b[G*m+j]){D=1;break}}}k[T*m+A]=D}return!0}keep7(e){const t=this.vs,i=this.prev7;i.field.set(t.field),i.attr.set(t.attr),i.cls.set(t.cls),i.dyn.set(t.dyn),this.physOn&&(i.phys.set(this.dyn6.phys),i.flow.set(this.dyn6.flow)),e&&i.occ.set(this.occ),this.prevTouch.x=this.touch.x,this.prevTouch.y=this.touch.y,this.prevTouch.s=this.touch.s}snap(){this.vs.lastTick=-1}setTouch(e,t,i){this.touch.on=i,i&&(this.touch.x=e,this.touch.y=t),this.vs.touch.on=i,i&&(this.vs.touch.x=e,this.vs.touch.y=t)}spawnEvents(e){const t=this.vs.events,i=this.style,s=this.level,o=Math.min(t.count,s.shards>500?140:60);for(let n=0;n<o;n++){const c=t.count<=o?n:Math.floor(n*t.count/o),l=t.x[c]+.5,f=t.y[c]+.5,u=t.mat[c],d=i.mats[u]?.albedo??[1,1,1],p=i.id==="materials";if(t.kind[c]===fs){const m=e.temp[t.y[c]*e.w+t.x[c]]>.6;if(p&&u===g.CRYSTAL){for(let b=0;b<3;b++){const v=Math.random()*Math.PI*2,x=4+Math.random()*6;this.shards.spawn(l,f,1.4,Math.cos(v)*x,Math.sin(v)*x-2,4+Math.random()*5,.7+Math.random()*.7,.22+Math.random()*.2,d[0]*.8+.2,d[1]*.8+.2,d[2]*.8+.2,NaN,NaN,1)}this.sparks.spawn(l,f,1.8,0,0,0,.45,1.1,d[0],d[1],d[2],NaN,NaN,3,0)}else if(p&&u===g.REPLICATOR){const b=Math.random()*Math.PI*2,v=1.5+Math.random()*2.5;this.shards.spawn(l,f,1.2,Math.cos(b)*v,Math.sin(b)*v,2+Math.random()*2,.9+Math.random()*.7,.26+Math.random()*.18,d[0],d[1],d[2],NaN,NaN,2,.6),Math.random()<.6&&this.sparks.spawn(l,f,1.6,(Math.random()-.5)*2,(Math.random()-.5)*2,1+Math.random(),1.4+Math.random()*1.2,.18,.5,.95,.75,NaN,NaN,1,-.15)}else if(p&&u===g.MESH){for(let b=0;b<2;b++){const v=Math.random()*Math.PI*2,x=2+Math.random()*4;this.shards.spawn(l,f,1,Math.cos(v)*x,Math.sin(v)*x-1,2+Math.random()*3,.6+Math.random()*.6,.2,.5,.52,.6,NaN,NaN,3)}this.sparks.spawn(l,f,1.3,(Math.random()-.5)*4,(Math.random()-.5)*4,1.5,.6,.2,.55,.7,1,NaN,NaN,2,.1)}else{const b=u===g.REPLICATOR?1:2;for(let v=0;v<b;v++){const x=Math.random()*Math.PI*2,y=2+Math.random()*5;this.shards.spawn(l,f,1.2,Math.cos(x)*y,Math.sin(x)*y-2,3+Math.random()*5,.7+Math.random()*.8,.16+Math.random()*.18,d[0],d[1],d[2])}}m&&this.sparks.spawn(l,f,1.5,(Math.random()-.5)*6,-3-Math.random()*4,2+Math.random()*3,.5+Math.random()*.5,.35,1,.45,.12)}else if(t.kind[c]===qs){const m=Math.random()*Math.PI*2,b=2+Math.random()*2.5,v=p?u===g.CRYSTAL?3:u===g.REPLICATOR?1:u===g.MESH?2:0:0,x=v===2?b*1.8:b;this.sparks.spawn(l+Math.cos(m)*x,f+Math.sin(m)*x,2.5,0,0,0,.32,v===2?.25:.4,d[0]*.9+.2,d[1]*.9+.2,d[2]*.9+.2,l,f,v)}}const r=this.vs.field;for(let n=0;n<24;n++){const c=Math.random()*e.n|0;if(r[c*4+2]>170&&Math.random()<.5){const l=e.params.gx,f=e.params.gy;this.sparks.spawn(c%e.w+Math.random(),(c/e.w|0)+Math.random(),1+Math.random()*2,-l*3+(Math.random()-.5)*2,-f*3-Math.random()*3-(f===0?2:0),1+Math.random()*2,.8+Math.random()*.9,.22,1,.42+Math.random()*.2,.1)}}}spawnDebris(){const e=this.dyn6.debris,t=this.style;for(let i=0;i<e.count;i++){const s=e.mat[i],o=t.mats[s]?.albedo??[1,1,1],r=Math.random()*Math.PI*2,n=1.5+Math.random()*3;s===g.CRYSTAL?this.shards.spawn(e.x[i],e.y[i],1.6,Math.cos(r)*n,Math.sin(r)*n,3+Math.random()*4,.6+Math.random()*.6,.18+Math.random()*.14,o[0]*.8+.2,o[1]*.8+.2,o[2]*.8+.2,NaN,NaN,1):this.shards.spawn(e.x[i],e.y[i],1.4,Math.cos(r)*n,Math.sin(r)*n,2+Math.random()*3,.5+Math.random()*.5,.16,.5,.52,.6,NaN,NaN,3)}}packInstances(e){const t=this.vs,i=t.presence,s=t.visMat,o=this.gw,r=e.n,n=this.kindCount,c=this.style.id==="materials";n.fill(0);for(let m=0;m<r;m++){const b=s[m];if(b===0||i[m]<.02||c&&b!==g.MESH)continue;const v=Bi[b];if(!(v<0)&&(n[v]++,b===g.MESH)){const y=m%o+1<o?e.type[m+1]:0,M=m+o<r?e.type[m+o]:0;(y===g.MESH||y===g.WALL)&&n[5]++,(M===g.MESH||M===g.WALL)&&n[5]++}}let l=0;for(let m=0;m<6;m++)this.kindOff[m]=l,l+=n[m];const f=this.kindOff.slice(),u=this.instF32,d=this.instU8,p=(m,b,v,x,y,M,_)=>{const S=f[m]++;u[S*5]=b,u[S*5+1]=v,u[S*5+2]=x,u[S*5+3]=y;const E=S*20+16;d[E]=_,d[E+1]=e.energy[M],d[E+2]=e.gene[M],d[E+3]=Math.min(255,e.temp[M]*255)|0};for(let m=0;m<r;m++){const b=s[m];if(b===0||i[m]<.02||c&&b!==g.MESH)continue;const v=Bi[b];if(v<0)continue;const x=m%o,y=m/o|0;if(p(v,x,y,i[m],Nr(m),m,b),b===g.MESH){const M=x+1<o?e.type[m+1]:0,_=m+o<r?e.type[m+o]:0;(M===g.MESH||M===g.WALL)&&p(5,x,y,i[m],0,m,b),(_===g.MESH||_===g.WALL)&&p(5,x,y,i[m],-Math.PI/2,m,b)}}return l}organicRows(){const e=this.vs.cls,t=this.gw;let i=!1,s=-1,o=-1;for(let r=0;r<e.length;r+=4){const n=e[r];if(n>0){const c=(r>>2)/t|0;s<0&&(s=c),o=c,n>40&&(i=!0)}}return i?[s,o]:null}bindCommon(e){const t=this.gl,i=e.u,s=this.style,o=this.level;if(t.useProgram(e.prog),t.uniformMatrix4fv(i.u_viewProj,!1,this.view.viewProj),t.uniform2f(i.u_grid,this.gw,this.gh),t.uniform1f(i.u_maxDepth,s.maxDepth),t.uniform4fv(i.u_iso,s.iso),t.uniform4f(i.u_touch,this.touch.x,this.touch.y,this.touch.s,3.5),t.uniform1f(i.u_time,this.time),t.uniform3fv(i.u_eye,this.view.eye),t.uniform3fv(i.u_lightDir,s.light.dir),t.uniform3fv(i.u_lightCol,s.light.color),this.fx8){if(this.setFx8(i),i.u_env8&&this.env8Tex){const n=Pi(s.light.dir);t.uniformMatrix3fv(i.u_key8,!1,n.key),t.uniformMatrix3fv(i.u_rim8,!1,n.rim),t.activeTexture(t.TEXTURE9),t.bindTexture(t.TEXTURE_CUBE_MAP,this.env8Tex),t.uniform1i(i.u_env8,9)}this.fx9&P.skyEnv&&this.setSky9(i),i.u_bounce8&&this.bnc8Tex&&(t.activeTexture(t.TEXTURE10),t.bindTexture(t.TEXTURE_2D,this.bnc8Tex),t.uniform1i(i.u_bounce8,10)),i.u_cell8&&(this.cell8Tex||this.bakeCell8(),t.activeTexture(t.TEXTURE11),t.bindTexture(t.TEXTURE_2D,this.cell8Tex),t.uniform1i(i.u_cell8,11))}this.fx10Built&&(this.setFx10(i),i.u_hist10&&(t.uniformMatrix4fv(i.u_prevVP10,!1,this.histVP),t.uniform4fv(i.u_histSub10,this.histSub),t.activeTexture(t.TEXTURE13),t.bindTexture(t.TEXTURE_2D,this.sceneB?this.sceneB.tex:this.texField),t.uniform1i(i.u_hist10,13)),i.u_cacheC&&this.light10&&(t.activeTexture(t.TEXTURE12),t.bindTexture(t.TEXTURE_2D,this.light10.c),t.uniform1i(i.u_cacheC,12))),t.uniform1f(i.u_detail,o.detail),t.uniform1i(i.u_shadowSteps,o.shadowSteps),t.uniform4fv(i.u_mA,this.mats.A),t.uniform4fv(i.u_mB,this.mats.B),t.uniform3fv(i.u_mE,this.mats.E),t.uniform4fv(i.u_plate,s.plate),t.uniform1i(i.u_direct,this.direct?1:0),t.uniform1f(i.u_heatView,this.heatView?1:0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texField),t.uniform1i(i.u_field,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.texAttr),t.uniform1i(i.u_attr,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.texOcc),t.uniform1i(i.u_occ,2),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.texCls),t.uniform1i(i.u_cls,3),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,this.texDyn),t.uniform1i(i.u_dyn,4),i.u_phys&&(t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,this.texPhys),t.uniform1i(i.u_phys,7)),i.u_flow&&(t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,this.texFlow),t.uniform1i(i.u_flow,8)),t.uniform1f(i.u_wave,s.wave??0),t.uniform1f(i.u_shell,s.shell??0);const r=.5/o.cache;t.uniform4f(i.u_cacheRect,-ae-r,-ae-r,this.gw+ae+r,this.gh+ae+r),this.cache&&i.u_cacheA&&(t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,this.cache.a),t.uniform1i(i.u_cacheA,5),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,this.cache.b),t.uniform1i(i.u_cacheB,6))}draw(e,t,i){const s=this.gl;if(this.lost||s.isContextLost())return;const o=performance.now();this.gpuT?.frameStart(),this.dbgUpBytes=0,this.dbgPhysUp=!1;let r=this.mark("pre",o);this.applyQuality();const n=this.level,c=Math.min(Math.max(i,0),100)/1e3;this.time=(this.time+c)%3600,this.touch.s+=((this.touch.on?1:0)-this.touch.s)*(1-Math.exp(-c*14));const l=this.vs.update(e,Math.min(i,100));l?(this.shards.clear(),this.sparks.clear()):this.spawnEvents(e),this.quality.fine!==this.v7&&(this.quality.fine=this.v7,this.quality.scaleIdx=0),this.quality.v8=this.v7&&this.fx8!==0&&!this.off7.has("ng8"),this.quality.v10=this.v7&&(this.fx10On&ca)!==0&&!this.off7.has("shed10"),this.fx10On&&this.easeShed10(c);const f=this.built&&!this.syncBuild;if(!this.built||this.physOn!==this.dynBuilt||this.v7!==this.v7Built||(this.v7&&!this.off7.has("shader"))!==this.v7Shader||this.fx8!==this.fx8Built||(this.fx9&-225)!==this.fx9Built?this.buildPrograms():(this.fx10On&~ts)!==this.fx10Built?this.buildPrograms(f):this.pend&&(this.pend.p.drop(),this.pend=null),(this.fx9&(P.sky|P.terrain))===(P.sky|P.terrain)&&this.bakeTerrain9(),this.fx8&Re.env&&this.bakeEnv8(),this.fx10On&oe.pbr&&this.bakeSh10(),this.fx9&P.sky&&this.bakeSky9(),this.physOn){const U=performance.now();this.dyn6.update(e,this.vs,Math.min(i,100),l,this.vs.touch),this.spawnDebris(),this.dyn6.idle&&this.physZero||(s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,this.texPhys),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.dyn6.phys),s.bindTexture(s.TEXTURE_2D,this.texFlow),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.dyn6.flow),this.physZero=this.dyn6.idle,this.dbgPhysUp=!0),this.physMs=this.physMs*.9+(performance.now()-U)*.1}const u=this.vs.presence,d=this.style.id==="nano"||this.style.id==="materials";if(this.style.id==="nano")for(let U=0;U<this.occ.length;U++)this.occ[U]=u[U]*255|0;else if(d){const U=this.vs.visMat;for(let N=0;N<this.occ.length;N++)this.occ[N]=U[N]===g.MESH?u[N]*255|0:0}const p=d,m={field:!0,attr:!0,cls:!0,dyn:!0,phys:!0,occ:!0};let b=!0,v=!0;this.v7&&(this.texValid&&this.cacheValid&&!l&&(m.field=m.attr=m.cls=m.dyn=m.phys=m.occ=!1,v=this.diff7(m,p),b=!1,this.ebrPlan(i),v=this.b2aPlan(v)||v),(!this.cacheValid||l)&&(b=!0,v=!0),l&&(this.ebrOn=!1,this.ebrBusyRun=0,this.ebrCalmRun=0),(!this.texValid||l)&&(m.field=m.attr=m.cls=m.dyn=m.occ=!0),this.off7.has("tiles")&&(b=!0,v=!0),this.skip.has("cache")&&this.cacheValid&&!l&&(b=!1,v=!1),this.off7.has("uploads")&&(m.field=m.attr=m.cls=m.dyn=m.phys=m.occ=!0)),s.activeTexture(s.TEXTURE0);let x=0;if(m.field){if(s.bindTexture(s.TEXTURE_2D,this.texField),this.fieldHalf){const U=this.vs.field,N=this.fieldF;for(let q=0;q<U.length;q++)N[q]=U[q]*(1/255);s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.FLOAT,this.fieldF)}else s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.field);s.generateMipmap(s.TEXTURE_2D)}else x++;m.attr?(s.bindTexture(s.TEXTURE_2D,this.texAttr),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.attr)):x++,m.cls?(s.bindTexture(s.TEXTURE_2D,this.texCls),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.cls),s.generateMipmap(s.TEXTURE_2D)):x++,m.dyn?(s.bindTexture(s.TEXTURE_2D,this.texDyn),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RG,s.FLOAT,this.vs.dyn)):x++,p&&(m.occ?(s.bindTexture(s.TEXTURE_2D,this.texOcc),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RED,s.UNSIGNED_BYTE,this.occ),s.generateMipmap(s.TEXTURE_2D)):x++),this.uploadsSkipped=x,(m.field||m.cls)&&(this.bnc8Dirty=!0);{const U=this.gw*this.gh;let N=0;m.field&&(N+=U*(this.fieldHalf?16:4)),m.attr&&(N+=U*4),m.cls&&(N+=U*4),m.dyn&&(N+=U*8),p&&m.occ&&(N+=U),this.dbgPhysUp&&(N+=U*8),this.dbgUpBytes=N}this.v7&&(this.keep7(p),this.texValid=!0);let y=0;p&&(y=this.packInstances(e),s.bindBuffer(s.ARRAY_BUFFER,this.instBuf),s.bufferSubData(s.ARRAY_BUFFER,0,this.instU8,0,y*20),this.dbgUpBytes+=y*20),this.instCount=y,this.shards.step(c,e.params.gx,e.params.gy,14,1.2),this.sparks.step(c,e.params.gx,e.params.gy,2,1.8);const M=this.shards.pack(!1),_=this.sparks.pack(!0);this.uploadMs=performance.now()-o,r=this.mark("upload",r);let S=0;const E=this.view;E.update();const R=E.viewM,k=[R[0],R[4],R[8]],T=[R[1],R[5],R[9]],A=this.v7&&!this.off7.has("b1");if(this.cache&&this.useCache){const U=this.cache,N=(this.fx10On&di)!==0;N?this.ensureLight10():this.light10Valid=!1,s.bindFramebuffer(s.FRAMEBUFFER,U.fb),s.viewport(0,0,U.w,U.h),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.activeTexture(s.TEXTURE5),s.bindTexture(s.TEXTURE_2D,null),s.activeTexture(s.TEXTURE6),s.bindTexture(s.TEXTURE_2D,null);const q=this.P.cache;this.why7.full=!this.v7||b?1:0,this.why7.tiles=0;const z=[];if(this.light10Share=0,!this.v7||b)this.b2aCarry.fill(0),this.why7.b2a=0,A&&s.clear(s.COLOR_BUFFER_BIT),s.useProgram(q.prog),this.bindCommon(q),s.bindVertexArray(this.quad),s.drawArrays(s.TRIANGLE_STRIP,0,4),S++,this.cacheShare=this.cacheShare*.9+.1;else if(v){s.useProgram(q.prog),this.bindCommon(q),s.bindVertexArray(this.quad),s.enable(s.SCISSOR_TEST);const X=n.cache,I=this.tilesX,re=this.tilesY,Z=this.tileDirty,le=(W,B,O)=>W>=O?B:W*lt*X;let Y=0;for(let W=0;W<re;W++){let B=0;for(;B<I;){if(!Z[W*I+B]){B++;continue}let O=B;for(;O+1<I&&Z[W*I+O+1];)O++;let $=W;const V=ne=>{for(let K=B;K<=O;K++)if(!Z[ne*I+K])return!1;return(B===0||!Z[ne*I+B-1])&&(O===I-1||!Z[ne*I+O+1])};for(;$+1<re&&V($+1);)$++;const J=le(B,U.w,I),he=le(O+1,U.w,I),te=le(W,U.h,re),ve=le($+1,U.h,re);s.scissor(J,te,he-J,ve-te),N&&z.push(J,te,he-J,ve-te),s.drawArrays(s.TRIANGLE_STRIP,0,4),S++;for(let ne=W;ne<=$;ne++)for(let K=B;K<=O;K++)Z[ne*I+K]=0,Y++;B=O+1}}s.disable(s.SCISSOR_TEST),this.cacheShare=this.cacheShare*.9+Y/(I*re)*.1,this.why7.tiles=Y}else this.cacheShare*=.9;if(N&&this.light10){const X=!this.v7||b;(X||!this.light10Valid||z.length)&&(S+=this.drawLight10(X?null:z))}this.cacheValid=!0,r=this.mark("cache",r)}this.fx8&Re.bounce&&!this.shed8&&(this.bnc8Dirty||this.bake8Always||!this.bnc8Tex)&&(this.bakeBounce8(),S++,r=this.mark("bake8",r));const D=(this.fx10On&mi)!==0&&this.scene!==null;if(D){if(this.sceneB||(this.sceneB=this.makeT(this.scene.w,this.scene.h,!0),this.histSub[0]=0),this.sceneB){const U=this.scene;this.scene=this.sceneB,this.sceneB=U}}else this.sceneB&&(this.freeT(this.sceneB),this.sceneB=null,this.histSub[0]=0);if(this.histOn=D&&this.sceneB!==null,this.fx10On&oe.taa){let U=0;const N=this.histVP,q=this.view.viewProj;for(let z=0;z<16;z++)U=Math.max(U,Math.abs(N[z]-q[z]));this.move10=U>1e-5?1:this.move10>.1?this.move10*.6:0}else this.move10=0;l&&(this.histSub[0]=0);const L=this.scene;s.bindFramebuffer(s.FRAMEBUFFER,L?L.fb:null);const G=this.v7?this.quality.scale:1,F=L&&this.sub8?this.ebrOn?Math.min(G,this.ebrScale):G:L&&this.ebrOn?Math.min(1,this.ebrScale/G):1,j=L?Math.max(1,Math.round(L.w*F)):this.canvas.width,H=L?Math.max(1,Math.round(L.h*F)):this.canvas.height;this.sceneFrac=F,this.why7.ebr=F<1?1:0,s.viewport(0,0,j,H),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.depthMask(!0),s.clear(A?s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT:s.DEPTH_BUFFER_BIT);let fe=S,C=0;const se=this.v7,Q=this.forceDensity!==void 0&&this.fx8!==0?this.forceDensity:n.density;this.meshPer8=Q;const ee=this.reliefMesh(Q),we=U=>{const N=U?this.P.bgFar:this.P.bg;s.useProgram(N.prog),s.uniform1i(N.u.u_style,gi[this.style.id]),s.uniform1i(N.u.u_direct,this.direct?1:0),this.fx8&&this.setFx8(N.u),U&&this.fx9&P.sky&&this.sky9Tex&&(this.ter9Detail=!(this.ebrOn&&!this.off7.has("shed9")),this.setSky9(N.u),s.uniformMatrix4fv(N.u.u_inv9,!1,E.inv),s.uniform3fv(N.u.u_eye9,E.eye),s.activeTexture(s.TEXTURE12),s.bindTexture(s.TEXTURE_CUBE_MAP,this.sky9Tex),s.uniform1i(N.u.u_sky9,12)),s.bindVertexArray(this.quad),s.drawArrays(s.TRIANGLE_STRIP,0,4),fe++},ue=()=>{if(!(p&&y>0)||this.skip.has("micro"))return;const U=this.P.nano;this.bindCommon(U);for(let N=0;N<6;N++){const q=this.kindCount[N];if(!q)continue;const X=this.style.id==="materials"&&(N===2||N===5)&&(n.detail<1||q>2500)?N===2?6:7:N,I=this.fx8!==0&&!this.off7.has("hull8"),re=(I?this.micro8:this.micro)[X];se&&(I?Jo:yi)[X]&&!this.off7.has("cull")&&!this.off7.has("cull"+X)?s.enable(s.CULL_FACE):s.disable(s.CULL_FACE),s.bindVertexArray(re.vao),s.bindBuffer(s.ARRAY_BUFFER,this.instBuf);const Z=this.kindOff[N]*20;s.vertexAttribPointer(2,4,s.FLOAT,!1,20,Z),s.vertexAttribPointer(3,4,s.UNSIGNED_BYTE,!0,20,Z+16),s.uniform1i(U.u.u_kind,N),s.uniform1f(U.u.u_zBase,this.style.id==="materials"?.55:0),s.uniform1i(U.u.u_v5,this.style.id==="materials"?1:0),s.drawElementsInstanced(s.TRIANGLES,re.count,s.UNSIGNED_SHORT,0,q),fe++,C+=re.count/3*q}s.disable(s.CULL_FACE)},Qe=()=>{this.bindCommon(this.P.surface),s.bindVertexArray(ee.vao),this.skip.has("surface")||s.drawElements(s.TRIANGLES,ee.count,ee.type,0),fe++,C+=ee.count/3},He=()=>{if(this.veg9Count=0,this.fx9&P.veg&&this.fx9&P.terrain&&this.fx9&P.sky&&this.ground9Tex&&this.s9[4]>0&&!this.skip.has("veg")){this.veg9Prog||(this.veg9Prog=ge(s,Mr,Sr,"veg9"));const U=this.veg9Prog,N=U.u,q=Li[this.landscape]??Li[0],z=7e3,X=os.groundY,I=E.inv,re=E.eye;let Z=1/0,le=-1/0,Y=1/0,W=-1/0;for(const[K,ce]of[[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]]){const de=Ne=>{const rt=I[3]*K+I[7]*ce+I[11]*Ne+I[15];return[(I[0]*K+I[4]*ce+I[8]*Ne+I[12])/rt,(I[1]*K+I[5]*ce+I[9]*Ne+I[13])/rt,(I[2]*K+I[6]*ce+I[10]*Ne+I[14])/rt]},ie=de(-1),me=de(1),ye=me[0]-ie[0],_e=me[1]-ie[1],Ee=me[2]-ie[2];let Te=_e<-1e-6?(X-re[1])/_e:1/0;const Pe=Math.hypot(ye,Ee)||1;Te*Pe<z||(Te=z/Pe);const at=re[0]+ye*Te,ot=re[2]+Ee*Te;Z=Math.min(Z,at),le=Math.max(le,at),Y=Math.min(Y,ot),W=Math.max(W,ot)}W+=q.height*2.5;const B=this.ebrOn&&!this.off7.has("shed9"),O=B?3e3:6e3;let $=22;const V=Math.max(1,(le-Z)*(W-Y));V/($*$)>O&&($=Math.sqrt(V/O));const J=Math.floor(Z/$)*$,he=Math.floor(Y/$)*$,te=Math.max(1,Math.ceil((le-J)/$)),ve=Math.max(1,Math.ceil((W-he)/$)),ne=te*ve;this.veg9Count=ne,s.useProgram(U.prog),this.setSky9(N),s.uniformMatrix4fv(N.u_viewProj,!1,E.viewProj),s.uniform3fv(N.u_eye,E.eye),s.uniform3fv(N.u_camR,k),s.uniform4f(N.u_grid9,J,he,$,te),s.uniform4f(N.u_veg9,this.time,this.s9[3],Math.min(1,this.s9[4]),z),s.uniform4f(N.u_vegA9,q.grass[0],q.grass[1],q.grass[2],q.rocks),s.uniform4f(N.u_vegB9,q.tip[0],q.tip[1],q.tip[2],q.alt_),s.uniform4f(N.u_vegC9,q.alt[0],q.alt[1],q.alt[2],q.height),s.uniform4f(N.u_vegD9,q.rock[0],q.rock[1],q.rock[2],q.density),s.uniform2f(N.u_vegE9,q.maxH,q.maxSlope),s.uniform2f(N.u_vegF9,this.fx9&P.shadows&&!B?1:0,this.fx9&P.detail?1:0);{const K=E.viewProj;let ce=1/0,de=1/0,ie=-1/0,me=-1/0;for(const[Ee,Te]of[[0,0],[this.gw,0],[0,-this.gh],[this.gw,-this.gh]]){const Pe=K[3]*Ee+K[7]*Te+K[11]*Ht+K[15],at=(K[0]*Ee+K[4]*Te+K[8]*Ht+K[12])/Pe,ot=(K[1]*Ee+K[5]*Te+K[9]*Ht+K[13])/Pe;ce=Math.min(ce,at),ie=Math.max(ie,at),de=Math.min(de,ot),me=Math.max(me,ot)}const ye=(ie-ce)*.02,_e=(me-de)*.02;s.uniform4f(N.u_occ9,ce+ye,de+_e,ie-ye,me-_e)}s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),s.depthMask(!0),s.disable(s.BLEND),s.bindVertexArray(this.quad),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,ne),fe++,C+=ne*2}};!se||this.off7.has("order")?(we(!1),s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),Qe(),r=this.mark("surface",r),ue()):(s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),ue(),r=this.mark("micro",r),s.depthFunc(s.LESS),Qe(),this.off7.has("veg9late")||He(),s.depthFunc(s.LEQUAL),s.depthMask(!1),we(!0),s.depthMask(!0),r=this.mark("surface",r));const $e=this.P.shell,Fe=$e&&n.detail>0&&(this.style.shell??0)>0?this.organicRows():null;if($e&&Fe&&!this.skip.has("shell")){if(this.bindCommon($e),s.bindVertexArray(ee.vao),s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.depthMask(!1),!se||this.off7.has("shellrows"))s.drawElements(s.TRIANGLES,ee.count,ee.type,0);else{const U=Q,N=(this.gw+ae*2)*U,q=(this.gh+ae*2)*U,z=Math.max(0,Math.floor((Fe[0]-10+ae)*U)),X=Math.min(q,Math.ceil((Fe[1]+11+ae)*U));X>z&&s.drawElements(s.TRIANGLES,(X-z)*N*6,ee.type,z*N*6*4)}s.depthMask(!0),s.disable(s.BLEND),fe++,C+=ee.count/3}if(se?r=this.mark("shell",r):r=this.mark("micro",r),M+_>0&&!this.skip.has("particles")){s.bindVertexArray(this.partVao),s.bindBuffer(s.ARRAY_BUFFER,this.partBuf);const U=(N,q,z)=>{s.bufferSubData(s.ARRAY_BUFFER,0,N.out,0,q*Rt),s.useProgram(z.prog),s.uniformMatrix4fv(z.u.u_viewProj,!1,E.viewProj),s.uniform3fv(z.u.u_camR,k),s.uniform3fv(z.u.u_camU,T),s.uniform3fv(z.u.u_eye,E.eye),s.uniform3fv(z.u.u_lightDir,this.style.light.dir),s.uniform3fv(z.u.u_lightCol,this.style.light.color),s.uniform1i(z.u.u_direct,this.direct?1:0),this.fx8&&this.setFx8(z.u),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,q),fe++,C+=q*2};M&&(s.enable(s.BLEND),s.blendFunc(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA),U(this.shards,M,this.P.shard)),_&&(s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE),s.depthMask(!1),U(this.sparks,_,this.P.spark),s.depthMask(!0)),s.disable(s.BLEND)}if((!se||this.off7.has("order")||this.off7.has("veg9late"))&&He(),this.fx9&(P.rain|P.snow)&&this.s9[2]>0&&!this.skip.has("weather")){this.wx9Prog||(this.wx9Prog=ge(s,Rr,kr,"weather9"));const U=this.wx9Prog,N=U.u,q=(this.fx9&P.snow)!==0,z=this.ebrOn&&!this.off7.has("shed9"),X=Math.round((q?900:1400)*Math.min(1,this.s9[2])*(z?.5:1));if(this.wx9Count=X,X>0){s.useProgram(U.prog),s.uniformMatrix4fv(N.u_viewProj,!1,E.viewProj),s.uniform3fv(N.u_eye,E.eye),s.uniform3fv(N.u_camR,k),s.uniform3fv(N.u_camU,T),s.uniform3f(N.u_camF,-R[2],-R[6],-R[10]);const I=Math.tan(E.fovy/2),re=Math.hypot(E.eye[0]-E.camera.cx,E.eye[1]+E.camera.cy,E.eye[2]-1.2);s.uniform4f(N.u_frus,I*(E.cssW/E.cssH),I,re*.15,re*3),s.uniform4f(N.u_wx9,this.time,q?1:0,this.s9[3],2*I/E.cssH);const Z=je[this.skyLook]??je[0],le=this.style.light.color,Y=q?[.9,.2,.05]:[.5,.06,0];s.uniform3f(N.u_wxCol9,Z.horizon[0]*Y[0]+le[0]*Y[1]+Y[2],Z.horizon[1]*Y[0]+le[1]*Y[1]+Y[2],Z.horizon[2]*Y[0]+le[2]*Y[1]+Y[2]),s.uniform1f(N.u_wxAmt9,Math.min(1,this.s9[2])),s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),s.depthMask(!1),s.enable(s.BLEND),q?s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA):s.blendFunc(s.ONE,s.ONE),s.bindVertexArray(this.quad),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,X),s.depthMask(!0),s.disable(s.BLEND),fe++,C+=X*2}}else this.wx9Count=0;if(s.disable(s.DEPTH_TEST),r=this.mark("particles",r),L&&A&&L.depth&&s.invalidateFramebuffer(s.FRAMEBUFFER,[s.DEPTH_ATTACHMENT]),L){const U=n.bloom&&this.bloomA.length===3&&!this.skip.has("bloom");if(s.bindVertexArray(this.quad),U){const I=(B,O,$,V)=>{s.bindFramebuffer(s.FRAMEBUFFER,$.fb),s.viewport(0,0,$.w,$.h),A&&s.clear(s.COLOR_BUFFER_BIT),s.useProgram(B.prog),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,O),s.uniform1i(B.u.u_src,0),V(B.u),s.drawArrays(s.TRIANGLE_STRIP,0,4),fe++},[re,Z,le]=this.bloomA,[,Y,W]=this.bloomB;I(this.P.bright,L.tex,re,B=>{s.uniform2f(B.u_texel,.5/L.w,.5/L.h),s.uniform4f(B.u_sub,j/L.w,H/L.h,(j-.5)/L.w,(H-.5)/L.h)}),I(this.P.blur,re.tex,Z,B=>s.uniform2f(B.u_dir,1/re.w,0)),I(this.P.blur,Z.tex,Y,B=>s.uniform2f(B.u_dir,1/Z.w,0)),I(this.P.blur,Y.tex,Z,B=>s.uniform2f(B.u_dir,0,1/Z.h)),I(this.P.blur,Z.tex,le,B=>s.uniform2f(B.u_dir,1/Z.w,0)),I(this.P.blur,le.tex,W,B=>s.uniform2f(B.u_dir,0,1/le.h)),I(this.P.blur,W.tex,le,B=>s.uniform2f(B.u_dir,2/le.w,0)),I(this.P.blur,le.tex,W,B=>s.uniform2f(B.u_dir,0,2/le.h))}const N=this.fx10On,q=(N&oe.vol)!==0&&this.drawAir10(L.w,L.h);q?fe++:this.airT&&!(N&oe.vol)&&(this.freeT(this.airT),this.airT=null);const z=(N&oe.p3)!==0;this.p3Now!==z&&(this.p3Now=z,s.drawingBufferColorSpace=z?"display-p3":"srgb"),s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,this.canvas.width,this.canvas.height),A&&(s.depthMask(!0),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT));const X=this.compFor(q?N:N&-65);if(s.useProgram(X.prog),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,L.tex),s.uniform1i(X.u.u_scene,0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,U?this.bloomA[1].tex:L.tex),s.uniform1i(X.u.u_bloom1,1),s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,U?this.bloomB[2].tex:L.tex),s.uniform1i(X.u.u_bloom2,2),s.uniform1f(X.u.u_bloom,U?this.style.bloom:0),s.uniform1f(X.u.u_exposure,this.style.exposure),s.uniform4f(X.u.u_sub,j/L.w,H/L.h,(j-.5)/L.w,(H-.5)/L.h),this.fx8&&this.setFx8(X.u),X!==this.P.comp&&(this.setFx10(X.u),X.u.u_texel10&&s.uniform2f(X.u.u_texel10,1/L.w,1/L.h),X.u.u_air10&&this.airT&&(s.activeTexture(s.TEXTURE3),s.bindTexture(s.TEXTURE_2D,this.airT.tex),s.uniform1i(X.u.u_air10,3),X.u.u_airPx10&&s.uniform2f(X.u.u_airPx10,1/this.airT.w,1/this.airT.h))),this.fx8&Re.haze){const I=this.style.light.dir,re=400,Z=E.viewProj,le=this.gw/2+I[0]*re,Y=-this.gh/2+I[1]*re,W=I[2]*re,B=Z[0]*le+Z[4]*Y+Z[8]*W+Z[12],O=Z[1]*le+Z[5]*Y+Z[9]*W+Z[13],$=Z[3]*le+Z[7]*Y+Z[11]*W+Z[15];$>.001?s.uniform3f(X.u.u_sun,B/$*.5+.5,O/$*.5+.5,1):s.uniform3f(X.u.u_sun,.5,1.5,.5)}s.drawArrays(s.TRIANGLE_STRIP,0,4),A&&s.invalidateFramebuffer(s.FRAMEBUFFER,[s.DEPTH]),fe++}this.histOn&&L&&(this.histVP.set(E.viewProj),this.histSub[0]=j/L.w,this.histSub[1]=H/L.h,this.histSub[2]=1/L.w,this.histSub[3]=1/L.h),s.bindVertexArray(null),r=this.mark("post",r),this.gpuT?.frameEnd(),this.drawCalls=fe,this.tris=Math.round(C),this.frameMs=performance.now()-o}ebrPlan(e){const t=this.tileDirty,i=t.length;let s=0;for(let c=0;c<i;c++)s+=t[c];const o=this.v7&&!this.off7.has("ebr"),r=o&&!this.why7.touch&&s>=i*Ni;r&&(this.ebrBusyN++,e>=25&&e<=250&&(this.ebrMisses.push(this.ebrBusyN),this.ebrMisses.length>3&&this.ebrMisses.shift(),this.ebrMisses.length===3&&this.ebrBusyN-this.ebrMisses[0]<120&&(this.ebrArmed=!0)));const n=this.ebrArmed||this.off7.has("ebrarm");r&&n?(this.ebrBusyRun++,this.ebrCalmRun=0):r||(this.ebrCalmRun++,this.ebrBusyRun=0),!this.ebrOn&&n&&this.ebrBusyRun>=this.ebrIn?this.ebrOn=!0:this.ebrOn&&this.ebrCalmRun>=this.ebrOut&&(this.ebrOn=!1),o||(this.ebrOn=!1)}get ebrMissCount(){return this.ebrMisses.length}b2aPlan(e){const t=this.tileDirty,i=this.b2aCarry,s=t.length;let o=!1;for(let l=0;l<s;l++)i[l]&&(t[l]=1,o=!0);if(!e&&!o)return!1;this.b2aParity^=1;let r=0;for(let l=0;l<s;l++)r+=t[l];const n=this.v7&&!this.off7.has("b2a")&&!this.why7.touch&&r>=s*Ni;this.why7.b2a=n?1:0;const c=this.tilesX;for(let l=0;l<s;l++){const f=n&&t[l]===1&&((l/c|0)&1)===this.b2aParity;i[l]=f?1:0,f&&(t[l]=0)}return!0}invalidate7(){this.cacheValid=!1,this.texValid=!1}bakeEnv8(){const e=this.gl,t=this.style,i=(this.fx9&P.skyEnv)!==0,s=i&&(this.fx9&P.terrain)!==0,o=`${t.light.dir.join()}|${t.light.color.join()}|${this.s8[0]}`+(i?`|sky${this.skyLook}|${this.s9[0]}|st${this.storm9().toFixed(2)}|cl${this.fx9&P.clouds?this.s9[5].toFixed(2):0}`:"")+(s?`|ter${this.s9[1]}|${this.fx9&P.ground}|L${this.landscape}|V${this.view.vista}`:"");if(o===this.env8Key&&this.env8Tex)return;const r=i?Ti(P.sky|P.skyEnv|(s?P.terrain|this.fx9&P.ground:0)):"";let n=this.env8Progs.get(r);n||(n=ge(e,Be,r?Ri.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+r):Ri,"env8-bake"),this.env8Progs.set(r,n)),this.env8Prog=n,this.env8Tex||(this.env8Tex=e.createTexture(),e.bindTexture(e.TEXTURE_CUBE_MAP,this.env8Tex),e.texStorage2D(e.TEXTURE_CUBE_MAP,6,e.RGBA8,128,128),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.env8Fb=e.createFramebuffer()),this.env8Key=o;const c=this.env8Prog,l=c.u,f=Pi(t.light.dir);e.useProgram(c.prog),e.uniform3fv(l.u_lightCol,t.light.color),e.uniformMatrix3fv(l.u_key8,!1,f.key),e.uniformMatrix3fv(l.u_rim8,!1,f.rim),this.setFx8(l),i&&this.setSky9(l),e.bindFramebuffer(e.FRAMEBUFFER,this.env8Fb),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.bindVertexArray(this.quad);for(let u=0;u<6;u++){const d=128>>u;e.viewport(0,0,d,d),e.uniform1f(l.u_size,d),e.uniform1f(l.u_rough,u/5*(u/5));for(let p=0;p<6;p++)e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+p,this.env8Tex,u),e.uniform1i(l.u_face,p),e.drawArrays(e.TRIANGLE_STRIP,0,4)}e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null)}bakeSh10(){if(this.sh10Key===this.env8Key&&this.sh10Key)return;this.sh10Key=this.env8Key;const e=this.gl,t=16,i=this.env8Prog,s=i.u,o=e.createTexture(),r=e.createFramebuffer();e.activeTexture(e.TEXTURE15),e.bindTexture(e.TEXTURE_2D,o),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,t,t),e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o,0),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.useProgram(i.prog),e.uniform3f(s.u_lightCol,0,0,0),e.viewport(0,0,t,t),e.uniform1f(s.u_size,t),e.uniform1f(s.u_rough,.5),e.bindVertexArray(this.quad);const n=[];for(let c=0;c<6;c++){e.uniform1i(s.u_face,c),e.drawArrays(e.TRIANGLE_STRIP,0,4);const l=new Uint8Array(t*t*4);e.readPixels(0,0,t,t,e.RGBA,e.UNSIGNED_BYTE,l),n.push(l)}e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,null),e.deleteFramebuffer(r),e.deleteTexture(o),this.sh10.set(Yo(n,t)),this.sh10Bakes++}bakeSky9(){const e=this.gl,t=this.style,i=(this.fx9&P.terrain)!==0,s=`${t.light.dir.join()}|${t.light.color.join()}|${this.skyLook}|st${this.storm9().toFixed(2)}|cl${this.fx9&P.clouds?this.s9[5].toFixed(2):0}`+(i?`|ter${this.s9[1]}|${this.fx9&P.ground}|L${this.landscape}|V${this.view.vista}`:"");if(s===this.sky9Key&&this.sky9Tex)return;const o=i?`#define V9_TERRAIN 1
`+(this.fx9&P.ground?`#define V9_GROUND 1
`:""):"";let r=this.sky9Progs.get(o);r||(r=ge(e,Be,o?Ai.replace(`precision highp float;
`,`precision highp float;
`+o):Ai,"sky9-bake"),this.sky9Progs.set(o,r)),this.sky9Prog=r,this.sky9Tex||(this.sky9Tex=e.createTexture(),e.bindTexture(e.TEXTURE_CUBE_MAP,this.sky9Tex),e.texStorage2D(e.TEXTURE_CUBE_MAP,1,e.RGBA8,128,128),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.sky9Fb=e.createFramebuffer()),this.sky9Key=s;const n=this.sky9Prog,c=n.u;e.useProgram(n.prog),this.setSky9(c),e.bindFramebuffer(e.FRAMEBUFFER,this.sky9Fb),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.bindVertexArray(this.quad),e.viewport(0,0,128,128),e.uniform1f(c.u_size,128);for(let l=0;l<6;l++)e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+l,this.sky9Tex,0),e.uniform1i(c.u_face,l),e.drawArrays(e.TRIANGLE_STRIP,0,4);e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),this.sky9Bakes++}bakeTerrain9(){const e=it[this.landscape]?this.landscape:0;if(this.ridge9Tex&&this.ground9Tex&&this.ter9Kind===e)return;const t=this.gl;this.ridge9Tex&&t.deleteTexture(this.ridge9Tex),this.ground9Tex&&t.deleteTexture(this.ground9Tex),this.ter9Kind=e;const i=ge(t,Be,rr(e),"terrain9-bake"),s=t.createFramebuffer(),o=(r,n,c,l,f,u)=>{const d=t.createTexture();return t.bindTexture(t.TEXTURE_2D,d),t.texStorage2D(t.TEXTURE_2D,c,u,r,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,c>1?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,l),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,f),d};this.ridge9Tex=o(Ns,2,1,t.REPEAT,t.CLAMP_TO_EDGE,t.RGBA16F),t.texSubImage2D(t.TEXTURE_2D,0,0,0,Ns,2,t.RGBA,t.FLOAT,Dr(e)),this.ground9Tex=o(512,512,10,t.REPEAT,t.REPEAT,t.RGBA8),t.useProgram(i.prog),t.bindFramebuffer(t.FRAMEBUFFER,s),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.bindVertexArray(this.quad),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.ground9Tex,0),t.viewport(0,0,512,512),t.uniform2f(i.u.u_size,512,512),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.bindVertexArray(null),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,this.ground9Tex),t.generateMipmap(t.TEXTURE_2D),t.deleteFramebuffer(s),t.deleteProgram(i.prog),this.ter9Bakes++}bakeBounce8(){const e=this.gl;this.bnc8Prog||(this.bnc8Prog=ge(e,Be,lr,"bounce8-bake")),this.bnc8Tex||(this.bnc8Tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.bnc8Tex),e.texStorage2D(e.TEXTURE_2D,1,this.hdr?e.RGBA16F:e.RGBA8,this.gw*this.bnc8Res,this.gh*this.bnc8Res),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.bnc8Fb=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.bnc8Fb),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.bnc8Tex,0));const t=this.bnc8Prog,i=t.u;e.useProgram(t.prog),e.bindFramebuffer(e.FRAMEBUFFER,this.bnc8Fb),e.viewport(0,0,this.gw*this.bnc8Res,this.gh*this.bnc8Res),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.uniform2f(i.u_grid,this.gw*this.bnc8Res,this.gh*this.bnc8Res),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.texField),e.uniform1i(i.u_field,0),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,this.texCls),e.uniform1i(i.u_cls,3),e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),this.bnc8Dirty=!1,this.bnc8Bakes++}bakeCell8(){const e=this.gl,t=Math.ceil((this.gw+ae*2)*.62)+34,i=Math.ceil((this.gh+ae*2)*.62)+34,s=ge(e,Be,hr,"cell8-bake"),o=!!e.getExtension("EXT_color_buffer_float");this.cell8Tex=e.createTexture(),e.activeTexture(e.TEXTURE11),e.bindTexture(e.TEXTURE_2D,this.cell8Tex),e.texStorage2D(e.TEXTURE_2D,1,o?e.RG32F:e.RG16F,t,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST);const r=e.createFramebuffer(),n=e.getParameter(e.FRAMEBUFFER_BINDING),c=e.getParameter(e.VIEWPORT),l=e.getParameter(e.CURRENT_PROGRAM);e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.cell8Tex,0),e.useProgram(s.prog),e.viewport(0,0,t,i);const f=e.isEnabled(e.BLEND),u=e.isEnabled(e.DEPTH_TEST),d=e.isEnabled(e.SCISSOR_TEST);e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST);const p=e.getParameter(e.VERTEX_ARRAY_BINDING);e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindVertexArray(p),f&&e.enable(e.BLEND),u&&e.enable(e.DEPTH_TEST),d&&e.enable(e.SCISSOR_TEST),e.bindFramebuffer(e.FRAMEBUFFER,n),e.viewport(c[0],c[1],c[2],c[3]),e.useProgram(l),e.deleteFramebuffer(r),e.deleteProgram(s.prog),this.cell8Bakes++}readCache(){const e=this.cache;if(!e||!this.useCache)return null;const t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,e.fb);const i=[];for(const s of[t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]){t.readBuffer(s);const o=new Float32Array(e.w*e.h*4);t.readPixels(0,0,e.w,e.h,t.RGBA,t.FLOAT,o),i.push(o)}return t.readBuffer(t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.FRAMEBUFFER,null),i}readFrame(){const e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null);const t=new Uint8Array(this.canvas.width*this.canvas.height*4);return e.readPixels(0,0,this.canvas.width,this.canvas.height,e.RGBA,e.UNSIGNED_BYTE,t),t}stats(){return{renderer:"engine",engine:this.v7?"v7":"v6",fx8:this.fx8,shed8:this.shed8,v7:this.v7,cacheShare:+this.cacheShare.toFixed(3),uploadsSkipped:this.uploadsSkipped,dynamics:this.physOn,physMs:+this.physMs.toFixed(2),style:this.style.id,quality:this.level.name,qualityMode:this.quality.mode,qualityScale:this.v7?this.quality.scale:1,thermalHold:this.quality.thermal,buffer:[this.canvas.width,this.canvas.height],hdr:this.hdr,draws:this.drawCalls,triangles:this.tris,instances:this.instCount,shards:this.shards.count,sparks:this.sparks.count,cpuMs:Math.round(this.frameMs*100)/100,uploadMs:Math.round(this.uploadMs*100)/100,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}class ga{constructor(e,t){h(this,"ext");h(this,"open",null);h(this,"frame",[]);h(this,"pending",[]);h(this,"free",[]);h(this,"ms",{});h(this,"total",0);h(this,"frames",0);h(this,"disjoint",0);h(this,"winSum",0);h(this,"winN",0);this.gl=e,this.ext=t}resetWindow(){this.winSum=0,this.winN=0}static create(e){const t=e.getExtension("EXT_disjoint_timer_query_webgl2");return t?new ga(e,t):null}q(){return this.free.pop()??this.gl.createQuery()}frameStart(){this.poll(),this.frame=[],this.begin("pre")}begin(e){if(this.pending.length>6){this.open=null;return}const t=this.q();this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT,t),this.open={name:e,q:t}}lap(e){this.open&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.frame.push({name:e,q:this.open.q}),this.begin("next"))}frameEnd(){this.open&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.frame.push({name:"tail",q:this.open.q}),this.open=null),this.frame.length&&this.pending.push(this.frame),this.frame=[]}poll(){const e=this.gl;for(;this.pending.length;){const t=this.pending[0];if(!e.getQueryParameter(t[t.length-1].q,e.QUERY_RESULT_AVAILABLE))break;this.pending.shift();const i=e.getParameter(this.ext.GPU_DISJOINT_EXT);i&&this.disjoint++;const s={};let o=0;for(const{name:r,q:n}of t){const c=e.getQueryParameter(n,e.QUERY_RESULT);this.free.push(n),!i&&(s[r]=(s[r]??0)+c/1e6,o+=c/1e6)}if(!i){for(const r of Object.keys(s))this.ms[r]=(this.ms[r]??s[r])*.9+s[r]*.1;this.total=this.frames?this.total*.9+o*.1:o,this.frames++,this.winSum+=o,this.winN++}}}}function Ur(a,e){if(!a.length)return NaN;const t=[...a].sort((s,o)=>s-o),i=Math.min(t.length-1,Math.max(0,Math.ceil(e*t.length)-1));return t[i]}const zr="morph",us="saves";function Vr(){return new Promise((a,e)=>{const t=indexedDB.open(zr,1);t.onupgradeneeded=()=>{t.result.objectStoreNames.contains(us)||t.result.createObjectStore(us,{keyPath:"id"})},t.onsuccess=()=>a(t.result),t.onerror=()=>e(t.error??new Error("IndexedDB unavailable"))})}async function xs(a,e){const t=await Vr();try{return await new Promise((i,s)=>{const o=t.transaction(us,a),r=e(o.objectStore(us));o.oncomplete=()=>i(r.result),o.onerror=()=>s(o.error??new Error("Storage error")),o.onabort=()=>s(o.error??new Error("Storage aborted (quota?)"))})}finally{t.close()}}const Ui=a=>xs("readwrite",e=>e.put(a)).then(()=>{}),Ir=a=>xs("readonly",e=>e.get(a)),qr=a=>xs("readwrite",e=>e.delete(a)).then(()=>{});async function Or(){return(await xs("readonly",e=>e.getAll())??[]).map(({bytes:e,...t})=>({...t,size:e.byteLength})).sort((e,t)=>t.createdAt.localeCompare(e.createdAt))}async function Hr(){try{return await navigator.storage?.persist?.()??!1}catch{return!1}}const Ce=a=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`,We={zoomOut:Ce('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6"/>'),expand:Ce('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),collapse:Ce('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),draw:Ce('<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16l-1 4z"/>'),erase:Ce('<path d="M7 21h10M5 15l7-7 6 6-5 5H9z"/><path d="M12 8l3-3 6 6-3 3"/>'),cut:Ce('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>'),heat:Ce('<path d="M12 22a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-3-2 2-3 4-3 7a6 6 0 0 0 6 6z"/>'),cool:Ce('<path d="M12 2v20M4.9 6l14.2 12M19.1 6L4.9 18M9 4l3 2 3-2M9 20l3-2 3 2"/>'),push:Ce('<path d="M5 12h14M13 6l6 6-6 6"/>'),play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l13-7.5z"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',step:Ce('<path d="M6 5v14l9-7zM18 5v14"/>'),reset:Ce('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),menu:Ce('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>')},Fs=1e3/60,zi=16,$r=3e3,Gr=2e4,Bt=typeof location<"u"&&/^\/morph\/(index\.html)?$/.test(location.pathname)?"morph.main.":typeof location<"u"&&/^\/morph\/v9\//.test(location.pathname)?"morph.v9p.":typeof location<"u"&&/^\/morph\/v10\//.test(location.pathname)?"morph.v10p.":"morph.",Vi=Bt+"v8.sustain",Ii=Bt+"v8.touch",qi=20;function Oi(a,e){const t=c=>c>0?c.toFixed(1):"n/a",i=[...new Set(a.cells.map(c=>c.name))],s=a.cells.reduce((c,l)=>Math.max(c,l.round),0),o=a.done?"completed":a.stopped?`stopped early by the Stop button after ${a.cells.length} scene-minutes`:`did not finish: the page stopped after ${a.cells.length} of ${a.rounds*Math.max(i.length,6)} scene-minutes (last saved ${a.saved.slice(11,16)} UTC)`,r=[`MORPH v${a.v} sustained run ${a.started.slice(0,16).replace("T"," ")} UTC: ${o}`,`Device: ${a.ua.replace(/^Mozilla\/5\.0 /,"").slice(0,110)}`,`v8 effects ${a.fx}${a.fx9!==void 0?`, v9 environment ${a.fx9}`:""}, surface mesh ${a.mesh}; Auto quality as in normal use, running the whole time; sim 1x; each scene ${Math.round(a.perSceneMs/1e3)} s per round, ${a.rounds} rounds${e!==void 0?` (${e.toFixed(1)} min in all)`:""}`,`Screen kept awake: ${a.wake}; graphics context lost: ${a.lost} time(s)${a.cells.some(c=>c.hidden)?"; the page was hidden during at least one scene (marked *)":""}`,"Per cell: fps (p95 frame ms, CPU ms per frame) and the quality Auto held at the end of that minute; + marks a sustained-load hold:",`Scene               ${Array.from({length:s},(c,l)=>`round ${l+1}`.padEnd(28)).join("| ")}`];for(const c of i)r.push(`${c.padEnd(19)} ${Array.from({length:s},(l,f)=>{const u=a.cells.find(d=>d.name===c&&d.round===f+1);return(u?`${t(u.fps)} (${Math.round(u.p95)}, ${t(u.work)}) ${u.level}${u.hold?"+":""}${u.hidden?"*":""}`:"-").padEnd(28)}).join("| ")}`);const n=c=>{const l=a.cells.filter(f=>f.round===c&&!f.hidden);return l.length?l.reduce((f,u)=>f+u.fps,0)/l.length:0};if(r.push(`Average fps by round: ${Array.from({length:s},(c,l)=>`${l+1}: ${t(n(l+1))}`).join(", ")}`),s>=2){const c=n(1),l=n(s);c>0&&l>0&&r.push(`Last round against the first: ${l>=c?"+":""}${((l-c)/c*100).toFixed(1)}% fps; Auto steps in all: ${a.cells.reduce((f,u)=>f+u.steps,0)}`)}return r.join(`
`)}const Hi=30,_t=[.25,.5,1,2,4],Xr=[g.FEED,g.CRYSTAL,g.MESH,g.REPLICATOR,g.WALL,g.HEATER],Yr={[g.FEED]:"radial-gradient(circle at 35% 30%, #d9b27a, #8a6438)",[g.CRYSTAL]:"linear-gradient(135deg, #e8fbff 0%, #6fdcff 45%, #2a6f9c 100%)",[g.MESH]:"linear-gradient(160deg, #f2eeff 0%, #a497d8 40%, #4b3f82 100%)",[g.REPLICATOR]:`radial-gradient(circle at 40% 40%, #fff 0 12%, rgb(${ia(2).map(a=>a|0).join(",")}) 30%, #12331f 100%)`,[g.WALL]:"linear-gradient(160deg, #5c6478, #2a3040)",[g.HEATER]:"radial-gradient(circle at 50% 50%, #fff3c0 0 10%, #ff9a30 35%, #ff2d55 100%)"},Wr=2500,jr=2,$i="morph.v7.renderer",Gi="morph.quality",Xi="morph.v7.dynamics",ba=Bt+"v8.fx",Yi=Bt+"v8.mesh",Ke=[{bit:Re.env,idx:0,name:"Studio lighting",max:150,def:100},{bit:Re.tone,idx:1,name:"Tone and colour",max:100,def:100},{bit:Re.bloom,idx:2,name:"Soft bloom",max:200,def:100},{bit:Re.plate,idx:3,name:"Mirror plate",max:100,def:70},{bit:Re.fire,idx:4,name:"Crystal flashes",max:200,def:100},{bit:Re.gem,idx:5,name:"Crystal optics",max:150,def:100},{bit:Re.mat,idx:6,name:"Material models",max:150,def:100},{bit:Re.bounce,idx:7,name:"Bounce light",max:200,def:100}],Bs=Ke.reduce((a,e)=>a|e.bit,0),xa=Bt+"v9.fx",ds=P.sky|P.skyEnv|P.terrain|P.ground|P.veg|P.clouds|P.shadows|P.detail,ls=P.rain|P.snow,ns={fx:ds,s:1,t:1,look:1,land:0,wi:.6,ww:.3,vw:0,g:1,c:.35,sh:1};function Kr(){try{const a=JSON.parse(dt(xa)??"null");if(a&&typeof a.fx=="number"){const e=(a.t===void 0?P.terrain|P.ground:0)|(a.g===void 0?P.veg:0)|(a.c===void 0?P.clouds:0)|(a.sh===void 0?P.shadows|P.detail:0),t=(i,s)=>typeof i=="number"&&isFinite(i)?Math.min(1,Math.max(0,i)):s;return{fx:(a.fx|e)&(ds|ls),s:Math.min(1.5,Math.max(0,Number(a.s)||0)),t:a.t===void 0?1:Math.min(1,Math.max(0,Number(a.t)||0)),look:je[a.look]?a.look:0,land:it[a.land]?a.land:0,wi:t(a.wi,ns.wi),ww:t(a.ww,ns.ww),vw:a.vw===1?1:0,g:t(a.g,1),c:t(a.c,ns.c),sh:1}}}catch{}return{...ns}}const ya=Bt+"v10.fx";function Qr(){const a={fx:St,s:Ps.slice()};try{const e=JSON.parse(dt(ya)??"null");if(e&&typeof e.fx=="number"&&Array.isArray(e.s)){const t=Number(e.k)||0;for(const i of At)i.idx!==void 0&&t&i.bit&&(a.s[i.idx]=Math.min((i.max??100)/100,Math.max(0,Number(e.s[i.idx])||0)));return{fx:e.fx===0&&t?0:(e.fx|St&~t)&St,s:a.s}}}catch{}return a}function Zr(){const a={fx:Bs,s:Ke.map(e=>e.def/100)};try{const e=JSON.parse(dt(ba)??"null");if(e&&typeof e.fx=="number"&&Array.isArray(e.s)&&e.s.length>=4){const t=Ke.map((s,o)=>o<e.s.length?Math.min(s.max/100,Math.max(0,Number(e.s[o])||0)):s.def/100),i=Ke.reduce((s,o,r)=>r>=e.s.length?s|o.bit:s,0);return{fx:(e.fx|i)&Bs,s:t}}}catch{}return a}function dt(a){try{return localStorage.getItem(a)}catch{return null}}function ht(a,e){try{localStorage.setItem(a,e)}catch{}}const Jr=[{id:"draw",label:"Draw"},{id:"erase",label:"Erase"},{id:"cut",label:"Cut"},{id:"heat",label:"Heat"},{id:"cool",label:"Cool"},{id:"push",label:"Push"}],w=(a,e=document)=>e.querySelector(a),be=a=>{const e=document.createElement("template");return e.innerHTML=a.trim(),e.content.firstElementChild};class en{constructor(e){h(this,"engine");h(this,"renderer");h(this,"quality",new no);h(this,"rendererPref","engine");h(this,"rebuilds",0);h(this,"restoreTimer",0);h(this,"rendererNote","");h(this,"immersive",!1);h(this,"tool","draw");h(this,"mat",g.FEED);h(this,"brush",2);h(this,"playing",!0);h(this,"speedIdx",2);h(this,"strokeCount",0);h(this,"replay",null);h(this,"dirty",!1);h(this,"fps",0);h(this,"stepMs",0);h(this,"drawMs",0);h(this,"touchLat",[]);h(this,"inputTs",0);h(this,"drawnInputTs",0);h(this,"frameTimes",[]);h(this,"dbgIdle",!1);h(this,"dbgFrame",null);h(this,"bench",null);h(this,"acc",0);h(this,"last",0);h(this,"pointers",new Map);h(this,"touches",new Map);h(this,"gesture",null);h(this,"gestureLock",!1);h(this,"pendingStroke",null);h(this,"tt",null);h(this,"root");h(this,"toastTimer",0);h(this,"frame",e=>{const t=this.last?Math.min(e-this.last,250):Fs;if(this.last=e,this.drawnInputTs&&(this.touchLat.push(e-this.drawnInputTs),this.touchLat.length>300&&this.touchLat.shift(),this.drawnInputTs=0),this.tt&&this.touchFrame(e),this.frameTimes.push(t),this.bench?.rec&&this.bench.rec.push(t),this.frameTimes.length>240&&this.frameTimes.shift(),this.dbgIdle){this.dbgFrame?.(t,0),requestAnimationFrame(this.frame);return}const i=performance.now();let s=0;if(this.replay)this.advanceReplay(Math.max(1,_t[this.speedIdx]*4));else if(this.playing){for(this.acc+=t*_t[this.speedIdx];this.acc>=Fs&&s<zi;)this.engine.tick(),this.acc-=Fs,s++;s===zi&&(this.acc=0),s>0&&(this.dirty=!0)}else this.engine.flush();const o=performance.now(),r=this.renderer.view.camera;r.update(t);const n=w("#zoom-reset");n.hidden===r.isZoomed&&(n.hidden=!r.isZoomed),this.quality.sample(t,e)&&this.syncMenu(),this.renderer.draw(this.replay?this.replay.world:this.engine.world,e,t),this.inputTs&&(this.drawnInputTs=this.inputTs,this.inputTs=0);const c=this.tt?.cur;c&&(c.visArmed=!0,c.matQueued&&this.engine.pending.length===0&&(c.matArmed=!0));const l=performance.now();this.stepMs=this.stepMs*.9+(o-i)*.1,this.drawMs=this.drawMs*.9+(l-o)*.1,this.bench?.work&&this.bench.work.push(l-i),this.dbgFrame?.(t,l-i,e,i,s),this.fps=this.fps*.95+1e3/Math.max(t,1)*.05,((this.engine.world.tick&15)===0||!this.playing)&&(w("#st-a").textContent=`tick ${this.engine.world.tick}`,w("#st-b").textContent=this.renderer.kind!=="classic"?`${this.fps.toFixed(0)} fps · ${this.quality.current.name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`:`${this.fps.toFixed(0)} fps`),requestAnimationFrame(this.frame)});e.innerHTML="",this.root=e,this.engine=new Tt(tt[0].id,1);const t=new URLSearchParams(location.search),i=t.get("renderer");this.rendererPref=Wi(i)??Wi(dt($i))??"engine";const s=t.get("quality")??dt(Gi)??"auto";this.quality.setMode(s==="auto"||!/^[0-3]$/.test(s)?"auto":Number(s)),this.renderer=this.makeRenderer(this.rendererPref),this.buildUI(e),this.onResize(),window.addEventListener("resize",()=>this.onResize()),window.visualViewport?.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&this.autosave()}),window.addEventListener("pagehide",()=>void this.autosave()),setInterval(()=>void this.autosave(),15e3)}noteInput(e){this.inputTs||(this.inputTs=e.timeStamp||performance.now())}makeRenderer(e){const t=be('<canvas id="world" aria-label="Simulation canvas"></canvas>'),i=document.getElementById("world");i?i.replaceWith(t):this.root.prepend(t);const{w:s,h:o}=this.engine.world;let r;if(this.rendererNote="",e==="engine")try{const n=new Br(t,s,o,this.quality,"materials");n.dynamics=dt(Xi)!=="0";const c=Zr();n.fx8=c.fx,n.s8.set(c.s);const l=Kr();n.fx9=l.fx,n.s9[0]=l.s,n.s9[1]=l.t,n.skyLook=l.look,n.landscape=l.land,n.s9[2]=l.wi,n.s9[3]=l.ww,n.view.vista=l.vw,n.s9[4]=l.g,n.s9[5]=l.c;const f=Qr();n.fx10=f.fx,n.s10.set(f.s),n.forceDensity=dt(Yi)==="fine"?void 0:1,n.prime(),n.onLost=()=>this.onGpuLost(n,"engine"),n.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},r=n}catch(n){console.warn("MORPH Engine unavailable, using Classic",n),this.rendererNote="The MORPH Engine needs WebGL 2; using Classic.";const c=be('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),r=new Zt(c,s,o)}else if(e==="living")try{const n=new Vo(t,s,o,this.quality);n.onLost=()=>this.onGpuLost(n,"living"),n.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},r=n}catch(n){console.warn("v3 renderer unavailable, using Classic",n),this.rendererNote="Living graphics need WebGL 2; using Classic.";const c=be('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),r=new Zt(c,s,o)}else if(e==="enhanced")try{const n=new yo(t,s,o,this.quality);n.onLost=()=>{this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)},r=n}catch(n){console.warn("WebGL 2 renderer unavailable, using Classic",n),this.rendererNote="Enhanced graphics need WebGL 2; using Classic.";const c=be('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),r=new Zt(c,s,o)}else r=new Zt(t,s,o);return this.renderer&&(r.view.camera.copyFrom(this.renderer.view.camera),r.heatView=this.renderer.heatView,this.renderer.dispose()),this.bindCanvas(r.canvas),r}onGpuLost(e,t){window.clearTimeout(this.restoreTimer),this.restoreTimer=window.setTimeout(()=>{this.renderer!==e||!e.lost||(this.rebuilds<jr?(this.rebuilds++,this.rendererNote="",this.switchRenderer(t,!1)):(this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)))},Wr)}switchRenderer(e,t=!0){this.rendererPref=e,t&&ht($i,e),this.renderer=this.makeRenderer(e),this.onResize(),this.syncMenu()}setQuality(e){this.quality.setMode(e,performance.now()),ht(Gi,String(e)),this.syncMenu()}setImmersive(e){this.immersive=e,document.body.classList.toggle("immersive",e),this.onResize()}buildUI(e){e.append(be(`<div class="hud-top">
        <button class="pill" id="exp-btn" aria-haspopup="dialog"><span id="exp-name"></span><span class="caret">▼</span></button>
        <div class="stats" id="stats" aria-live="off"><div id="st-a">tick 0</div><div id="st-b">-- fps</div></div>
        <button class="icon-btn" id="zoom-reset" aria-label="Reset zoom" hidden>${We.zoomOut}</button>
        <button class="icon-btn" id="immersive-btn" aria-label="Immersive view">${We.expand}</button>
        <button class="icon-btn" id="menu-btn" aria-label="Menu">${We.menu}</button>
      </div>`),be(`<button class="icon-btn exit-immersive" id="exit-immersive" aria-label="Show controls">${We.collapse}</button>`),be('<div class="replay-banner" id="replay-banner">Replaying…</div>'),be('<div class="toast" id="toast" role="status"></div>'),be('<div class="bench-ov" id="bench-ov" role="status"><div><p>Benchmark running</p><p class="muted small" id="bench-msg"></p><p class="muted small">Keep the phone still and the screen on.</p><button class="btn" id="bench-stop">Stop</button></div></div>'),be('<div id="safe-probe" aria-hidden="true"></div>'));const t=be('<div class="dock" id="dock"></div>'),i=be('<div class="row mats" id="mats" role="toolbar" aria-label="Material"></div>');for(const r of Xr)i.append(be(`<button class="chip" data-mat="${r}" aria-pressed="false"><span class="sw" style="background:${Yr[r]}"></span>${Xs[r]}</button>`));const s=be('<div class="row tools" id="tools" role="toolbar" aria-label="Tools"></div>');for(const r of Jr)s.append(be(`<button class="tool" data-tool="${r.id}" aria-pressed="false">${We[r.id]}<span>${r.label}</span></button>`));const o=be(`<div class="row transport">
      <button class="tbtn" id="reset-btn" aria-label="Reset experiment">${We.reset}</button>
      <button class="tbtn" id="step-btn" aria-label="Single step">${We.step}</button>
      <button class="tbtn primary" id="play-btn" aria-label="Pause"></button>
      <button class="tbtn" id="speed-btn" aria-label="Speed">1x</button>
      <button class="tbtn" id="brush-btn" aria-label="Brush size"><span class="brush-dot"></span></button>
    </div>`);t.append(i,s,o),e.append(t),e.append(be('<div class="scrim" id="scrim"></div>')),e.append(this.buildExperimentSheet(),this.buildMenuSheet(),this.buildBenchSheet()),w("#exp-btn").addEventListener("click",()=>this.openSheet("exp-sheet")),w("#menu-btn").addEventListener("click",()=>{this.refreshSlots(),this.syncMenu(),this.openSheet("menu-sheet")}),w("#scrim").addEventListener("click",()=>this.closeSheets()),w("#zoom-reset").addEventListener("click",()=>this.renderer.view.camera.reset()),w("#immersive-btn").addEventListener("click",()=>this.setImmersive(!0)),w("#exit-immersive").addEventListener("click",()=>this.setImmersive(!1)),i.addEventListener("click",r=>{const n=r.target.closest("[data-mat]");n&&(this.mat=Number(n.dataset.mat),this.tool="draw",this.syncControls())}),s.addEventListener("click",r=>{const n=r.target.closest("[data-tool]");n&&(this.tool=n.dataset.tool,this.syncControls())}),w("#play-btn").addEventListener("click",()=>{this.playing=!this.playing,this.syncControls()}),w("#step-btn").addEventListener("click",()=>{this.replay||(this.playing=!1,this.engine.tick(),this.dirty=!0,this.syncControls())}),w("#speed-btn").addEventListener("click",()=>{this.speedIdx=(this.speedIdx+1)%_t.length,this.syncControls()}),w("#brush-btn").addEventListener("click",()=>{this.brush=this.brush%4+1,this.syncControls()}),w("#reset-btn").addEventListener("click",()=>this.loadExperiment(this.engine.experimentId,this.engine.seed)),this.syncControls()}buildExperimentSheet(){const e=be('<div class="sheet" id="exp-sheet" role="dialog" aria-label="Experiments"><div class="grab"></div><h2>Experiments</h2><div class="cards" id="exp-cards"></div></div>'),t=w("#exp-cards",e);return tt.forEach((i,s)=>{const o=be(`<button class="card" data-exp="${i.id}"><span class="t">${s+1}. ${i.name}</span><span class="d">${i.blurb}</span></button>`);o.addEventListener("click",()=>{this.loadExperiment(i.id,1),this.closeSheets()}),t.append(o)}),e}buildBenchSheet(){const e=be(`<div class="sheet" id="bench-sheet" role="dialog" aria-label="Benchmark results"><div class="grab"></div>
      <h2>Benchmark</h2>
      <pre class="bench-out" id="bench-out"></pre>
      <div class="btn-row"><button class="btn accent" id="bench-copy">Copy results</button><button class="btn" id="bench-close">Close</button></div>
    </div>`);return w("#bench-copy",e).addEventListener("click",()=>{const t=w("#bench-out").textContent??"",i=()=>this.toast("Results copied","ok"),s=()=>{const o=document.createRange();o.selectNodeContents(w("#bench-out"));const r=window.getSelection();r?.removeAllRanges(),r?.addRange(o),this.toast(document.execCommand?.("copy")?"Results copied":"Select the text to copy it","")};navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(i,s):s()}),w("#bench-close",e).addEventListener("click",()=>this.closeSheets()),e}buildMenuSheet(){const e=be(`<div class="sheet" id="menu-sheet" role="dialog" aria-label="Menu"><div class="grab"></div>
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
        <button data-q="auto">Auto</button>${Mt.map((r,n)=>`<button data-q="${n}">${r.name}</button>`).join("")}
      </div>
      <p class="muted small" id="gfx-note"></p>
      <div class="row-between"><span>Matter dynamics</span><button class="switch" id="dyn-view" role="switch" aria-checked="true" aria-label="Matter dynamics"></button></div>
      <h3>v8 rendering</h3>
      ${Ke.map(r=>`<div class="row-between"><span>${r.name} <span class="muted small" id="fx8v-${r.bit}"></span></span><button class="switch" id="fx8-${r.bit}" role="switch" aria-checked="true" aria-label="${r.name}"></button></div>
      <input class="range" id="fx8s-${r.bit}" type="range" min="0" max="${r.max}" step="5" aria-label="${r.name} strength" />`).join("")}
      <h3>v9 environment</h3>
      <div class="row-between"><span>Sky and atmosphere <span class="muted small" id="fx9v-sky"></span></span><button class="switch" id="fx9-sky" role="switch" aria-checked="true" aria-label="Sky and atmosphere"></button></div>
      <input class="range" id="fx9s-sky" type="range" min="0" max="150" step="5" aria-label="Sky strength" />
      <div class="row-between"><span>Sky lights the scene</span><button class="switch" id="fx9-env" role="switch" aria-checked="true" aria-label="Sky lights the scene"></button></div>
      <div class="row-between"><span>Terrain <span class="muted small" id="fx9v-ter"></span></span><button class="switch" id="fx9-ter" role="switch" aria-checked="true" aria-label="Terrain"></button></div>
      <input class="range" id="fx9s-ter" type="range" min="0" max="100" step="5" aria-label="Terrain strength" />
      <div class="row-between"><span>Valley floor</span><button class="switch" id="fx9-gnd" role="switch" aria-checked="true" aria-label="Valley floor"></button></div>
      <div class="row-between"><span>Clouds <span class="muted small" id="cl9v"></span></span><button class="switch" id="v9-cl" role="switch" aria-checked="true" aria-label="Clouds"></button></div>
      <input class="range" id="v9-cl-amt" type="range" min="5" max="90" step="5" aria-label="Cloud cover" />
      <div class="row-between"><span>Vegetation <span class="muted small" id="veg9v"></span></span><button class="switch" id="v9-veg" role="switch" aria-checked="true" aria-label="Vegetation"></button></div>
      <input class="range" id="v9-veg-amt" type="range" min="10" max="100" step="5" aria-label="Vegetation density" />
      <div class="row-between"><span>Shadows <span class="muted small">hills shade the floor and ridges</span></span><button class="switch" id="v9-sh" role="switch" aria-checked="true" aria-label="Shadows"></button></div>
      <div class="row-between"><span>Distance detail <span class="muted small">less work on far scenery</span></span><button class="switch" id="v9-lod" role="switch" aria-checked="true" aria-label="Distance detail"></button></div>
      <div class="row-between"><span>Wider view <span class="muted small">smaller plate, more landscape</span></span><button class="switch" id="v9-vista" role="switch" aria-checked="false" aria-label="Wider view"></button></div>
      <div class="seg" id="land9" style="flex-wrap:wrap">${it.map((r,n)=>`<button data-n="${n}">${r.name}</button>`).join("")}</div>
      <div class="row-between"><span>Weather <span class="muted small" id="wx9v"></span></span><div class="seg" id="wx9" style="min-width:180px"><button data-w="0">Off</button><button data-w="1">Rain</button><button data-w="2">Snow</button></div></div>
      <input class="range" id="wx9-amt" type="range" min="5" max="100" step="5" aria-label="Weather intensity" />
      <div class="row-between"><span>Wind <span class="muted small" id="wind9v"></span></span></div>
      <input class="range" id="wx9-wind" type="range" min="0" max="100" step="5" aria-label="Wind strength" />
      <div class="seg" id="look9">${je.map((r,n)=>`<button data-l="${n}">${r.name}</button>`).join("")}</div>
      <h3>v10 graphics</h3>
      <div class="row-between"><span>All v10 parts <span class="muted small">off: the v9 picture</span></span><button class="switch" id="fx10-all" role="switch" aria-checked="true" aria-label="All v10 parts"></button></div>
      ${At.map(r=>`<div class="row-between"><span>${r.name} <span class="muted small" id="fx10v-${r.bit}">${r.note??""}</span></span><button class="switch" id="fx10-${r.bit}" role="switch" aria-checked="true" aria-label="${r.name}"></button></div>
      ${r.idx!==void 0?`<input class="range" id="fx10s-${r.bit}" type="range" min="0" max="${r.max??100}" step="5" aria-label="${r.name} strength" />`:""}`).join("")}
      <p class="muted small" id="fx10-note"></p>
      <div class="row-between"><span>Surface mesh</span><div class="seg" id="mesh8" style="min-width:150px"><button data-m="fine">Fine</button><button data-m="light">Light</button></div></div>
      <div class="row-between"><span>Heat overlay</span><button class="switch" id="heat-view" role="switch" aria-checked="false" aria-label="Heat overlay"></button></div>
      <h3>Run</h3>
      <div class="btn-row"><button class="btn" id="reseed-btn">New random seed</button><button class="btn" id="bench-btn">Benchmark</button></div>
      <div class="btn-row"><button class="btn" id="bench8-btn">Benchmark v8 effects</button></div>
      <div class="btn-row"><button class="btn" id="bench9-btn">Benchmark v9 environment</button></div>
      <div class="btn-row"><button class="btn" id="bench10-btn">Benchmark v10 rendering</button></div>
      <div class="btn-row"><button class="btn" id="prof8-btn">Profile v8 frame</button></div>
      <div class="btn-row"><button class="btn" id="soup8-btn">Profile Replicator Soup</button></div>
      <div class="btn-row"><button class="btn" id="sus8-btn">Sustained run (30 min)</button><button class="btn" id="sus8-last">Last sustained run</button></div>
      <div class="btn-row"><button class="btn" id="touch8-btn">Touch test</button><button class="btn" id="touch8-last">Last touch test</button></div>
      <p class="muted" id="about"></p>
      <div class="btn-row"><button class="btn" id="upd-btn">Update to latest build</button></div>
    </div>`);w("#save-btn",e).addEventListener("click",()=>void this.saveSlot()),w("#replay-btn",e).addEventListener("click",()=>{this.closeSheets(),this.startReplay()}),w("#grav",e).addEventListener("click",r=>{const n=r.target.closest("[data-g]");if(!n)return;const[c,l]=(n.dataset.g??"0,1").split(",").map(Number);this.engine.queue({k:"param",key:"gx",value:c}),this.engine.queue({k:"param",key:"gy",value:l}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),w("#mut",e).addEventListener("change",r=>{this.engine.queue({k:"param",key:"mutation",value:Number(r.target.value)}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),w("#rend",e).addEventListener("click",r=>{const n=r.target.closest("[data-r]");n&&this.switchRenderer(n.dataset.r)}),w("#qual",e).addEventListener("click",r=>{const n=r.target.closest("[data-q]");n&&this.setQuality(n.dataset.q==="auto"?"auto":Number(n.dataset.q))}),w("#heat-view",e).addEventListener("click",()=>{this.renderer.heatView=!this.renderer.heatView,this.syncMenu()}),w("#dyn-view",e).addEventListener("click",()=>{const r=this.renderer;this.renderer.kind!=="engine"||r.dynamics===void 0||(r.dynamics=!r.dynamics,ht(Xi,r.dynamics?"1":"0"),this.syncMenu())}),e.querySelectorAll("#mesh8 [data-m]").forEach(r=>r.addEventListener("click",()=>{if(this.renderer.kind!=="engine")return;const n=r.dataset.m==="light";this.renderer.forceDensity=n?1:void 0,ht(Yi,n?"light":"fine"),this.syncMenu()}));const t=r=>ht(ba,JSON.stringify({fx:r.fx8,s:Ke.map(n=>+r.s8[n.idx].toFixed(2))})),i=r=>ht(xa,JSON.stringify({fx:r.fx9,s:+r.s9[0].toFixed(2),t:+r.s9[1].toFixed(2),look:r.skyLook,land:r.landscape,wi:+r.s9[2].toFixed(2),ww:+r.s9[3].toFixed(2),vw:r.view.vista?1:0,g:+r.s9[4].toFixed(2),c:+r.s9[5].toFixed(2),sh:1})),s=()=>this.renderer.kind==="engine"?this.renderer:null,o=r=>ht(ya,JSON.stringify({fx:r.fx10,s:Array.from(r.s10,n=>+n.toFixed(2)),k:St}));w("#fx10-all",e).addEventListener("click",()=>{const r=s();r&&(r.fx10=r.fx10?0:St,o(r),this.syncMenu())});for(const r of At)w(`#fx10-${r.bit}`,e).addEventListener("click",()=>{const n=s();n&&(n.fx10^=r.bit,o(n),this.syncMenu())}),r.idx!==void 0&&w(`#fx10s-${r.bit}`,e).addEventListener("input",n=>{const c=s();c&&(c.s10[r.idx]=Number(n.target.value)/100,o(c),this.syncMenu())});w("#fx9-sky",e).addEventListener("click",()=>{const r=s();r&&(r.fx9=r.fx9&P.sky?r.fx9&ls:ds|r.fx9&ls,i(r),this.syncMenu())}),w("#v9-cl",e).addEventListener("click",()=>{const r=s();!r||!(r.fx9&P.sky)||(r.fx9^=P.clouds,i(r),this.syncMenu())}),w("#v9-cl-amt",e).addEventListener("input",r=>{const n=s();n&&(n.s9[5]=Number(r.target.value)/100,i(n),this.syncMenu())}),w("#v9-sh",e).addEventListener("click",()=>{const r=s();!r||!(r.fx9&P.terrain)||(r.fx9^=P.shadows,i(r),this.syncMenu())}),w("#v9-lod",e).addEventListener("click",()=>{const r=s();!r||!(r.fx9&P.terrain)||(r.fx9^=P.detail,i(r),this.syncMenu())}),w("#v9-veg",e).addEventListener("click",()=>{const r=s();!r||!(r.fx9&P.terrain)||(r.fx9^=P.veg,i(r),this.syncMenu())}),w("#v9-veg-amt",e).addEventListener("input",r=>{const n=s();n&&(n.s9[4]=Number(r.target.value)/100,i(n),this.syncMenu())}),w("#v9-vista",e).addEventListener("click",()=>{const r=s();r&&(r.view.vista=r.view.vista?0:1,i(r),this.syncMenu())}),e.querySelectorAll("#land9 [data-n]").forEach(r=>r.addEventListener("click",()=>{const n=s();n&&(n.landscape=Number(r.dataset.n),i(n),this.syncMenu())})),e.querySelectorAll("#wx9 [data-w]").forEach(r=>r.addEventListener("click",()=>{const n=s();if(!n)return;const c=Number(r.dataset.w);n.fx9=n.fx9&~ls|(c===1?P.rain:c===2?P.snow:0),i(n),this.syncMenu()})),w("#wx9-amt",e).addEventListener("input",r=>{const n=s();n&&(n.s9[2]=Number(r.target.value)/100,i(n),this.syncMenu())}),w("#wx9-wind",e).addEventListener("input",r=>{const n=s();n&&(n.s9[3]=Number(r.target.value)/100,i(n),this.syncMenu())}),w("#fx9-ter",e).addEventListener("click",()=>{const r=s();!r||!(r.fx9&P.sky)||(r.fx9=r.fx9&P.terrain?r.fx9&-25:r.fx9|P.terrain|P.ground,i(r),this.syncMenu())}),w("#fx9-gnd",e).addEventListener("click",()=>{const r=s();!r||!(r.fx9&P.terrain)||(r.fx9^=P.ground,i(r),this.syncMenu())}),w("#fx9s-ter",e).addEventListener("input",r=>{const n=s();n&&(n.s9[1]=Number(r.target.value)/100,i(n),this.syncMenu())}),w("#fx9-env",e).addEventListener("click",()=>{const r=s();!r||!(r.fx9&P.sky)||(r.fx9^=P.skyEnv,i(r),this.syncMenu())}),w("#fx9s-sky",e).addEventListener("input",r=>{const n=s();n&&(n.s9[0]=Number(r.target.value)/100,i(n),this.syncMenu())}),e.querySelectorAll("#look9 [data-l]").forEach(r=>r.addEventListener("click",()=>{const n=s();n&&(n.skyLook=Number(r.dataset.l),i(n),this.syncMenu())}));for(const r of Ke)w(`#fx8-${r.bit}`,e).addEventListener("click",()=>{if(this.renderer.kind!=="engine")return;const n=this.renderer;n.fx8^=r.bit,t(n),this.syncMenu()}),w(`#fx8s-${r.bit}`,e).addEventListener("input",n=>{if(this.renderer.kind!=="engine")return;const c=this.renderer;c.s8[r.idx]=Number(n.target.value)/100,t(c),this.syncMenu()});return w("#bench-btn",e).addEventListener("click",()=>void this.runBenchmark()),w("#bench8-btn",e).addEventListener("click",()=>void this.runBenchmark({effects:!0})),w("#bench9-btn",e).addEventListener("click",()=>void this.runBenchmark({env9:!0})),w("#bench10-btn",e).addEventListener("click",()=>void this.runBenchmark({v10:!0})),w("#upd-btn",e).addEventListener("click",()=>void this.updateBuild()),w("#prof8-btn",e).addEventListener("click",()=>void this.runBenchmark({profile:!0,settle:1e3,measure:4e3})),w("#soup8-btn",e).addEventListener("click",()=>void this.runBenchmark({profile:!0,soup:!0,scenes:["replicator-soup"],settle:1e3,measure:6e3})),w("#sus8-btn",e).addEventListener("click",()=>void this.runSustained()),w("#sus8-last",e).addEventListener("click",()=>this.showLastSustained()),w("#touch8-btn",e).addEventListener("click",()=>this.startTouchTest()),w("#touch8-last",e).addEventListener("click",()=>this.showLastTouch()),w("#reseed-btn",e).addEventListener("click",()=>{this.loadExperiment(this.engine.experimentId,Date.now()%1e6+2),this.closeSheets()}),e}openSheet(e){this.closeSheets(),w("#scrim").classList.add("open"),w("#"+e).classList.add("open")}closeSheets(){w("#scrim").classList.remove("open"),document.querySelectorAll(".sheet.open").forEach(e=>e.classList.remove("open"))}syncControls(){document.querySelectorAll("[data-tool]").forEach(o=>o.setAttribute("aria-pressed",String(o.dataset.tool===this.tool))),document.querySelectorAll("[data-mat]").forEach(o=>o.setAttribute("aria-pressed",String(this.tool==="draw"&&Number(o.dataset.mat)===this.mat)));const e=w("#play-btn");e.innerHTML=this.playing?`${We.pause}<span>Pause</span>`:`${We.play}<span>Play</span>`,e.setAttribute("aria-label",this.playing?"Pause":"Play"),e.classList.toggle("paused",!this.playing),w("#speed-btn").textContent=`${_t[this.speedIdx]}x`;const t=w(".brush-dot"),i=4+this.brush*4;t.style.width=t.style.height=`${i}px`,w("#brush-btn").setAttribute("aria-label",`Brush size ${this.brush}`);const s=qe(this.engine.experimentId);w("#exp-name").textContent=s.name,document.querySelectorAll("[data-exp]").forEach(o=>o.setAttribute("aria-current",String(o.dataset.exp===s.id)))}syncMenu(){const e=this.engine.world.params;document.querySelectorAll("#grav [data-g]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.g===`${e.gx},${e.gy}`))),w("#mut").value=String(e.mutation),w("#mut-val").textContent=`(${(e.mutation/10).toFixed(1)}%)`,w("#heat-view").setAttribute("aria-checked",String(this.renderer.heatView));const t=this.renderer.kind,i=w("#dyn-view");i.setAttribute("aria-checked",String(t==="engine"&&this.renderer.dynamics)),i.disabled=t!=="engine";{const n=t==="engine"&&this.renderer.forceDensity===1;document.querySelectorAll("#mesh8 [data-m]").forEach(c=>{c.setAttribute("aria-pressed",String(c.dataset.m==="light"===n)),c.disabled=t!=="engine"})}for(const n of Ke){const c=t==="engine"?this.renderer:null,l=!!c&&(c.fx8&n.bit)!==0,f=w(`#fx8-${n.bit}`);f.setAttribute("aria-checked",String(l)),f.disabled=!c;const u=w(`#fx8s-${n.bit}`),d=c?Math.round(c.s8[n.idx]*100):n.def;u.value=String(d),u.disabled=!l,w(`#fx8v-${n.bit}`).textContent=l?`${d}%`:"off"}{const n=t==="engine"?this.renderer:null,c=!!n&&(n.fx9&P.sky)!==0,l=w("#fx9-sky");l.setAttribute("aria-checked",String(c)),l.disabled=!n;const f=w("#fx9-env");f.setAttribute("aria-checked",String(c&&(n.fx9&P.skyEnv)!==0)),f.disabled=!c;const u=w("#fx9s-sky"),d=n?Math.round(n.s9[0]*100):100;u.value=String(d),u.disabled=!c,w("#fx9v-sky").textContent=c?`${d}%`:"off";const p=c&&(n.fx9&P.terrain)!==0,m=w("#fx9-ter");m.setAttribute("aria-checked",String(p)),m.disabled=!c;const b=w("#fx9-gnd");b.setAttribute("aria-checked",String(p&&(n.fx9&P.ground)!==0)),b.disabled=!p;const v=w("#fx9s-ter"),x=n?Math.round(n.s9[1]*100):100;v.value=String(x),v.disabled=!p,w("#fx9v-ter").textContent=p?`${x}%`:"off";const y=c&&(n.fx9&P.clouds)!==0,M=w("#v9-cl");M.setAttribute("aria-checked",String(y)),M.disabled=!c;const _=w("#v9-cl-amt"),S=n?Math.round(n.s9[5]*100):35;_.value=String(S),_.disabled=!y,w("#cl9v").textContent=y?`${S}%`:"off";const E=p&&(n.fx9&P.veg)!==0,R=w("#v9-veg");R.setAttribute("aria-checked",String(E)),R.disabled=!p;const k=w("#v9-veg-amt"),T=n?Math.round(n.s9[4]*100):100;k.value=String(T),k.disabled=!E,w("#veg9v").textContent=E?`${T}%`:"off";const A=w("#v9-sh");A.setAttribute("aria-checked",String(p&&(n.fx9&P.shadows)!==0)),A.disabled=!p;const D=w("#v9-lod");D.setAttribute("aria-checked",String(p&&(n.fx9&P.detail)!==0)),D.disabled=!p;const L=w("#v9-vista");L.setAttribute("aria-checked",String(!!n&&n.view.vista===1)),L.disabled=!n,document.querySelectorAll("#land9 [data-n]").forEach(H=>{H.setAttribute("aria-pressed",String(!!n&&Number(H.dataset.n)===n.landscape)),H.disabled=!p});const G=n?n.fx9&P.rain?1:n.fx9&P.snow?2:0:0;document.querySelectorAll("#wx9 [data-w]").forEach(H=>{H.setAttribute("aria-pressed",String(Number(H.dataset.w)===G)),H.disabled=!n});const F=w("#wx9-amt"),j=w("#wx9-wind");F.value=String(n?Math.round(n.s9[2]*100):60),F.disabled=!G,j.value=String(n?Math.round(n.s9[3]*100):30),j.disabled=!G,w("#wx9v").textContent=G?`${F.value}%`:"off",w("#wind9v").textContent=G?`${j.value}%`:"",document.querySelectorAll("#look9 [data-l]").forEach(H=>{H.setAttribute("aria-pressed",String(!!n&&Number(H.dataset.l)===n.skyLook)),H.disabled=!c})}{const n=t==="engine"?this.renderer:null,c=!!n&&n.fx10Can,l=w("#fx10-all");l.setAttribute("aria-checked",String(c&&n.fx10!==0)),l.disabled=!c,w("#fx10-note").textContent=n&&!c?"v10 parts need Studio lighting (under v8 rendering) switched on.":"";for(const f of At){const u=c&&(n.fx10&f.bit)!==0,d=w(`#fx10-${f.bit}`);if(d.setAttribute("aria-checked",String(u)),d.disabled=!c,f.bit===oe.p3&&n&&!n.p3Can){d.setAttribute("aria-checked","false"),d.disabled=!0,w(`#fx10s-${f.bit}`).disabled=!0,w(`#fx10v-${f.bit}`).textContent="needs a wide-colour screen";continue}if(f.idx===void 0)continue;const p=w(`#fx10s-${f.bit}`),m=n?Math.round(n.s10[f.idx]*100):f.def??100;p.value=String(m),p.disabled=!u,w(`#fx10v-${f.bit}`).textContent=u?`${m}%`:"off"}}w("#bench-btn").disabled=t!=="engine",w("#bench8-btn").disabled=t!=="engine",w("#bench9-btn").disabled=t!=="engine",w("#bench10-btn").disabled=t!=="engine"||!this.renderer.fx10Can,w("#prof8-btn").disabled=t!=="engine",w("#soup8-btn").disabled=t!=="engine",w("#sus8-btn").disabled=t!=="engine";const s=t!=="classic",o=t==="engine"?"engine":t==="living"?"living":t==="gl"?"enhanced":"classic";document.querySelectorAll("#rend [data-r]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.r===o))),document.querySelectorAll("#qual [data-q]").forEach(n=>{n.setAttribute("aria-pressed",String(n.dataset.q===String(this.quality.mode))),n.disabled=!s}),w("#gfx-note").textContent=this.rendererNote||(s?`${t==="engine"?"MORPH Engine (3D)":t==="living"?"Living matter (v3)":"WebGL 2 (v2)"} · ${(t==="engine"?kt:t==="living"?Cs:Mt)[this.quality.level].name}${t==="engine"&&this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}${this.quality.mode==="auto"?" (auto)":""}${this.quality.thermal?" · sustained-load hold":""}`:"Canvas 2D (v1 look)");const r="serviceWorker"in navigator?navigator.serviceWorker.controller?"Available offline.":"Offline cache not active yet.":"Offline mode not supported here.";w("#about").textContent=`v10.9.0-exp.3 · seed ${this.engine.seed} · ${r}`}async runSustained(e={}){if(this.bench||this.renderer.kind!=="engine"||this.replay)return"";const t=e.rounds??5,i=e.perSceneMs??6e4;await this.autosave(),this.closeSheets();const s=this.renderer,o={engine:this.engine,playing:this.playing,speedIdx:this.speedIdx,mode:this.quality.mode},r=this.bench={rec:null,work:null,stop:!1},n=w("#bench-ov"),c=n.querySelector("p"),l=c?.textContent??"";c&&(c.textContent="Sustained run"),n.classList.add("on"),w("#bench-stop").onclick=()=>{r.stop=!0};const f=k=>new Promise(T=>setTimeout(T,k));let u=null,d="not supported";const p=navigator.wakeLock,m=async()=>{if(p)try{u=await p.request("screen"),d="on"}catch{d="refused"}};await m();let b=0,v=0,x=0;const y=()=>{document.visibilityState==="hidden"?v=performance.now():(v&&(b+=performance.now()-v),v=0,m())},M=()=>{x++};document.addEventListener("visibilitychange",y),s.canvas.addEventListener("webglcontextlost",M);const _={v:"10.9.0-exp.3",started:new Date().toISOString(),done:!1,stopped:!1,rounds:t,perSceneMs:i,fx:s.fx8,fx9:s.fx9,vista:s.view.vista,mesh:s.forceDensity===1?"Light":"Fine",ua:navigator.userAgent,wake:d,lost:0,cells:[],saved:""},S=()=>{_.saved=new Date().toISOString(),_.wake=d,_.lost=x;try{localStorage.setItem(Vi,JSON.stringify(_))}catch{}};S(),this.quality.setMode("auto",performance.now());const E=performance.now();try{e:for(let k=1;k<=t;k++)for(const T of tt){if(r.stop)break e;const A=Math.ceil(((t-k)*tt.length+tt.length-tt.indexOf(T))*i/6e4);w("#bench-msg").textContent=`Round ${k}/${t} · ${T.name} · about ${A} min left`,this.engine=new Tt(T.id,1);for(let C=0;C<300;C++)this.engine.tick();s.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.playing=!0,this.speedIdx=_t.indexOf(1);const D=this.quality.changeCount,L=b;await f(1e3),r.rec=[],r.work=[];const G=performance.now()+i-1e3;for(;performance.now()<G&&!r.stop;)await f(250);const F=r.rec.slice(1),j=r.work.slice(1);r.rec=r.work=null;const H=F.reduce((C,se)=>C+se,0),fe=F.slice().sort((C,se)=>C-se);_.cells.push({round:k,id:T.id,name:T.name,fps:F.length?F.length*1e3/H:0,p95:fe[Math.floor(fe.length*.95)]??0,work:j.length?j.reduce((C,se)=>C+se,0)/j.length:0,level:`${kt[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`,steps:this.quality.changeCount-D,hold:this.quality.thermal,hidden:b>L||!!v}),S()}_.done=!r.stop,_.stopped=r.stop,S()}finally{document.removeEventListener("visibilitychange",y),s.canvas.removeEventListener("webglcontextlost",M),u&&u.release().catch(()=>{}),this.engine=o.engine,this.quality.setMode(o.mode,performance.now()),this.playing=o.playing,this.speedIdx=o.speedIdx,s.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.bench=null,c&&(c.textContent=l),n.classList.remove("on"),this.syncControls(),this.syncMenu()}const R=Oi(_,(performance.now()-E)/6e4);return w("#bench-out").textContent=R,this.openSheet("bench-sheet"),R}startTouchTest(){this.closeSheets(),this.tt={taps:[],cur:null,prevTool:this.tool,t0:performance.now(),frames:0},this.tool="draw",this.syncControls(),this.toast(`Touch test: tap the plate ${qi} times with one finger, about a second apart`,"ok",5e3)}touchFrame(e){const t=this.tt;if(!t)return;t.frames++;const i=t.cur;i&&(i.visArmed&&Number.isNaN(i.vis)&&(i.vis=e-i.down),i.matArmed&&Number.isNaN(i.mat)&&(i.mat=e-i.down),!Number.isNaN(i.vis)&&!Number.isNaN(i.mat)?(t.taps.push(i),t.cur=null):e-i.down>1500&&(t.cur=null)),t.taps.length>=qi&&this.finishTouchTest(e)}finishTouchTest(e){const t=this.tt;if(!t)return;this.tt=null,this.tool=t.prevTool,this.syncControls();const i=t.frames/Math.max(.001,(e-t.t0)/1e3),s={v:"10.9.0-exp.3",at:new Date().toISOString(),ua:navigator.userAgent,scene:qe(this.engine.experimentId).name,quality:`${this.quality.mode==="auto"?"Auto":"fixed"} ${kt[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`,fx:this.renderer.kind==="engine"?this.renderer.fx8:0,fx9:this.renderer.kind==="engine"?this.renderer.fx9:0,mesh:this.renderer.kind==="engine"&&this.renderer.forceDensity===1?"Light":"Fine",fps:i,vis:t.taps.map(o=>o.vis),mat:t.taps.map(o=>o.mat)};try{localStorage.setItem(Ii,JSON.stringify(s))}catch{}this.showTouch(s)}showTouch(e){const t=Ur,i=o=>`p50 ${t(o,.5).toFixed(0)} ms, p95 ${t(o,.95).toFixed(0)} ms, max ${Math.max(...o).toFixed(0)} ms; ${o.filter(r=>r>=100).length} of ${o.length} at 100 ms or more`,s=[`MORPH v${e.v} touch test ${e.at.slice(0,16).replace("T"," ")} UTC`,`Device: ${e.ua.replace(/^Mozilla\/5\.0 /,"")}`,`${e.scene}, ${e.quality}, v8 effects ${e.fx}${e.fx9!==void 0?`, v9 environment ${e.fx9}`:""}, surface mesh ${e.mesh}; ${e.vis.length} taps; ${e.fps.toFixed(1)} fps during the test`,`First visual response (the dent under the finger): ${i(e.vis)}`,`Matter appears (placed by the simulation):        ${i(e.mat)}`,"Each time runs from the touch event to the start of the display refresh that shows it; the display may add up to one more refresh (about 17 ms) that the page cannot see.",`Matter waits up to ${Hi} ms after a finger lands so that a two-finger pinch never leaves a dab; lifting the finger sooner places it at once.`,`Per tap, visual / matter ms: ${e.vis.map((o,r)=>`${o.toFixed(0)}/${e.mat[r].toFixed(0)}`).join(" ")}`].join(`
`);return w("#bench-out").textContent=s,this.openSheet("bench-sheet"),s}showLastTouch(){try{const t=localStorage.getItem(Ii);if(t)return this.closeSheets(),this.showTouch(JSON.parse(t))}catch{}this.closeSheets();const e="No touch test has been saved on this device yet.";return w("#bench-out").textContent=e,this.openSheet("bench-sheet"),e}showLastSustained(){let e="No sustained run has been saved on this device yet.";try{const t=localStorage.getItem(Vi);t&&(e=Oi(JSON.parse(t)))}catch{e="The saved sustained run could not be read."}return this.closeSheets(),w("#bench-out").textContent=e,this.openSheet("bench-sheet"),e}async updateBuild(){const e=w("#upd-btn");if(e.disabled||this.bench)return;const t="serviceWorker"in navigator?navigator.serviceWorker:null,i=t?await t.getRegistration("./").catch(()=>{}):void 0,s=e.textContent;e.disabled=!0,e.textContent="Checking for a newer build…";try{if(await this.autosave(),!t||!i){location.reload();return}const o=await i.update().then(()=>!0,()=>!1);(i.installing||i.waiting)&&(e.textContent="Getting the newer build…",await new Promise(f=>{const u=setTimeout(f,3e4);t.addEventListener("controllerchange",()=>{clearTimeout(u),f()},{once:!0})}));const n=document.querySelector('script[type="module"][src*="assets/index-"]')?.src.split("/").pop()??"",c=await fetch("./index.html",{cache:"no-store"}).then(f=>f.ok?f.text():"").catch(()=>""),l=/assets\/(index-[^"']+\.js)/.exec(c)?.[1]??"";if(l&&n&&l!==n){e.textContent="Reloading…",location.reload();return}o?this.toast("Already on the latest build (v10.9.0-exp.3).","ok",3200):this.toast("Couldn't check for a newer build just now (offline?). Still on v10.9.0-exp.3.","err",3600)}finally{e.disabled=!1,e.textContent=s}}toast(e,t="",i=2600){const s=w("#toast");s.textContent=e,s.className=`toast show ${t}`,clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>s.classList.remove("show"),i)}loadExperiment(e,t){this.replay=null,w("#replay-banner").classList.remove("on"),this.engine.reset(e,t),this.renderer.snap?.(),this.acc=0,this.dirty=!0,this.syncControls(),this.toast(qe(e).hint,"",3600)}currentSaveBytes(){const e=this.engine;return Wa(Xa(qe(e.experimentId).name,e.experimentId,e.seed,e.world,e.base,e.log))}async autosave(){if(!(!this.dirty||this.replay||this.bench)){this.dirty=!1;try{const e=await this.currentSaveBytes();await Ui({id:"autosave",name:"Autosave",createdAt:new Date().toISOString(),experimentId:this.engine.experimentId,tick:this.engine.world.tick,bytes:e})}catch(e){this.dirty=!0,console.warn("autosave failed",e)}}}async saveSlot(){try{const e=await this.currentSaveBytes(),t=`slot-${Date.now()}`,i=qe(this.engine.experimentId);await Ui({id:t,name:i.name,createdAt:new Date().toISOString(),experimentId:i.id,tick:this.engine.world.tick,bytes:e}),Hr(),this.toast(`Saved ${i.name} at tick ${this.engine.world.tick}`,"ok"),await this.refreshSlots()}catch(e){this.toast(`Save failed: ${e.message}`,"err",4e3)}}async loadSlot(e,t=!1){try{const i=await Ir(e);if(!i)throw new Error("Save not found");const s=await ja(i.bytes);return qe(s.experimentId),this.engine=Tt.fromWorlds(s.experimentId,s.seed,s.current,s.base,s.log),this.renderer.snap?.(),this.replay=null,this.acc=0,this.syncControls(),t||(this.toast(`Loaded ${s.name} · tick ${s.current.tick}`,"ok"),this.closeSheets()),!0}catch(i){return t||this.toast(`Could not load: ${i.message}`,"err",4e3),!1}}async refreshSlots(){const e=w("#slots");let t=[];try{t=await Or()}catch{e.innerHTML='<p class="muted">Storage is unavailable in this browser mode.</p>';return}e.innerHTML=t.length?"":'<p class="muted">No saves yet.</p>';for(const i of t){const s=new Date(i.createdAt).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),o=be(`<div class="slot" data-slot="${i.id}"><div class="meta"><div class="n"></div><div class="s"></div></div>
        <button class="btn" data-act="load">Load</button>${i.id==="autosave"?"":'<button class="btn del" data-act="del" aria-label="Delete save">✕</button>'}</div>`);w(".n",o).textContent=i.name,w(".s",o).textContent=`${s} · tick ${i.tick} · ${(i.size/1024).toFixed(0)} KB`,o.addEventListener("click",async r=>{const n=r.target.closest("[data-act]");n&&(n.dataset.act==="load"?await this.loadSlot(i.id):(await qr(i.id),await this.refreshSlots()))}),e.append(o)}}startReplay(){this.engine.flush();const e=this.engine;if(e.world.tick===e.base.tick){this.toast("Nothing to replay yet.");return}const t=hs(e.base);for(Ji(t,e.base),this.replay={world:t,log:e.log.slice(),li:0,target:e.world.tick,expectHash:e.hash()};this.replay.li<this.replay.log.length&&this.replay.log[this.replay.li].t<t.tick;)this.replay.li++;w("#replay-banner").classList.add("on")}advanceReplay(e){const t=this.replay;if(t){for(let i=0;i<e&&t.world.tick<t.target;i++){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)Xt(t.world,t.log[t.li++]);zs(t.world)}if(w("#replay-banner").textContent=`Replaying ${t.world.tick} / ${t.target}`,t.world.tick>=t.target){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)Xt(t.world,t.log[t.li++]);const i=Wt(t.world),s=i===t.expectHash;this.replay=null,w("#replay-banner").classList.remove("on"),window.__morphLastReplay={ok:s,got:i,expected:t.expectHash,tick:t.target},this.toast(s?`Replay matched exactly (hash ${i})`:`Replay mismatch: ${i} ≠ ${t.expectHash}`,s?"ok":"err",4200)}}}bindCanvas(e){const t=r=>{const n=e.getBoundingClientRect();return{x:r.clientX-n.left,y:r.clientY-n.top}},i=()=>{const r=[...this.touches.values()],n=r[0],c=r[1];return{cx:(n.x+c.x)/2,cy:(n.y+c.y)/2,d:Math.max(8,Math.hypot(n.x-c.x,n.y-c.y))}},s=r=>{const n=this.pendingStroke;!n||n.id!==r||(clearTimeout(n.timer),this.pendingStroke=null,!(this.replay||this.gestureLock)&&(this.strokeCount++,this.pointers.set(r,n.c),this.brushAt(n.c.x,n.c.y,0,0)))};e.addEventListener("pointerdown",r=>{if(r.preventDefault(),e.setPointerCapture(r.pointerId),this.touches.set(r.pointerId,t(r)),this.touches.size>=2){this.pendingStroke&&clearTimeout(this.pendingStroke.timer),this.pendingStroke=null,this.pointers.clear(),this.gestureLock=!0,this.tt&&(this.tt.cur=null),this.renderer.setTouch(0,0,!1),this.gesture=i();return}if(this.replay||this.gestureLock)return;const n=t(r),c=this.renderer.view.toCell(n.x,n.y);if(!c)return;const l=this.renderer.view.toGrid(n.x,n.y);if(this.renderer.setTouch(l.x,l.y,!0),this.noteInput(r),this.tt&&(this.tt.cur={down:r.timeStamp||performance.now(),visArmed:!1,vis:NaN,matQueued:!1,matArmed:!1,mat:NaN}),r.pointerType!=="touch"){this.strokeCount++,this.pointers.set(r.pointerId,c),this.brushAt(c.x,c.y,0,0);return}const f=r.pointerId;this.pendingStroke={id:f,c,timer:window.setTimeout(()=>s(f),Hi)}}),e.addEventListener("pointermove",r=>{if(this.touches.has(r.pointerId)&&this.touches.set(r.pointerId,t(r)),this.gesture&&this.touches.size>=2){r.preventDefault();const v=i(),x=this.renderer.view.camera,y=this.renderer.view.toGrid(this.gesture.cx,this.gesture.cy);x.zoomAt(v.d/this.gesture.d,y.x,y.y,!0);const M=this.renderer.view.rect.scale;x.pan((v.cx-this.gesture.cx)/M,(v.cy-this.gesture.cy)/M,!0),this.gesture=v;return}if(this.pendingStroke?.id===r.pointerId){const v=t(r),x=this.renderer.view.toCell(v.x,v.y),y=this.pendingStroke.c;x&&(x.x!==y.x||x.y!==y.y)&&s(r.pointerId)}const n=this.pointers.get(r.pointerId);if(!n||this.replay)return;r.preventDefault();const c=t(r),l=this.renderer.view.toGrid(c.x,c.y);this.renderer.setTouch(l.x,l.y,!0),this.noteInput(r);const f=this.renderer.view.toCell(c.x,c.y);if(!f)return;const u=f.x-n.x,d=f.y-n.y,p=Math.max(Math.abs(u),Math.abs(d));if(p===0)return;const m=Math.max(1,Math.floor(this.brush/2)),b=Math.ceil(p/m);for(let v=1;v<=b;v++)this.brushAt(Math.round(n.x+u*v/b),Math.round(n.y+d*v/b),u,d);this.pointers.set(r.pointerId,f)});const o=r=>{r.type==="pointerup"?s(r.pointerId):this.pendingStroke?.id===r.pointerId&&(clearTimeout(this.pendingStroke.timer),this.pendingStroke=null),this.pointers.delete(r.pointerId),this.touches.delete(r.pointerId),this.touches.size<2&&(this.gesture=null),this.touches.size===0&&(this.gestureLock=!1),this.pointers.size===0&&this.renderer.setTouch(0,0,!1)};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("wheel",r=>{r.preventDefault();const n=e.getBoundingClientRect(),c=this.renderer.view.toGrid(r.clientX-n.left,r.clientY-n.top);this.renderer.view.camera.zoomAt(Math.exp(-r.deltaY*.0015),c.x,c.y)},{passive:!1}),document.addEventListener("gesturestart",r=>r.preventDefault())}brushAt(e,t,i,s){if(this.tool==="push"&&i===0&&s===0)return;const o=this.mat===g.CRYSTAL?this.strokeCount&3:this.mat===g.REPLICATOR?2:0;this.engine.queue({k:"brush",tool:this.tool,mat:this.tool==="draw"?this.mat:void 0,gene:o,x:e,y:t,r:this.brush-1,dx:Math.sign(i),dy:Math.sign(s)}),this.dirty=!0,this.tt?.cur&&(this.tt.cur.matQueued=!0)}onResize(){const e=window.visualViewport,t=Math.round(e?.width??window.innerWidth),i=Math.round(e?.height??window.innerHeight),s=w(".hud-top").getBoundingClientRect().bottom-4,o=w("#dock").getBoundingClientRect(),r=Math.min(window.devicePixelRatio||1,3);if(this.immersive)this.renderer.resize(t,i,r,0,0);else if(o.top<i/2){const n=w("#safe-probe").getBoundingClientRect();this.renderer.resize(t,i,r,Math.max(0,s),n.height+4,Math.max(0,t-o.left+2),n.width)}else this.renderer.resize(t,i,r,Math.max(0,s),Math.max(0,i-o.top+2))}start(){const e=t=>t.addEventListener("scroll",()=>{(t.scrollTop||t.scrollLeft)&&t.scrollTo(0,0)},{passive:!0});e(document.documentElement),e(document.body),e(this.root),window.addEventListener("scroll",()=>{(window.scrollX||window.scrollY)&&window.scrollTo(0,0)},{passive:!0}),requestAnimationFrame(this.frame)}async runBenchmark(e={}){var A,D,L,G;if(e.v10&&(e={...e,env9:!0}),e.env9&&(e={...e,effects:!0}),this.bench||this.renderer.kind!=="engine"||this.replay)return"";const t=e.settle??1500,i=e.measure??6e3,s=tt.filter(F=>!e.scenes||e.scenes.includes(F.id));await this.autosave(),this.closeSheets();const o=this.renderer,r={engine:this.engine,playing:this.playing,speedIdx:this.speedIdx,mode:this.quality.mode,v7:o.v7,fx8:o.fx8,mesh:o.forceDensity,ebrArmed:o.ebrArmed,fx9:o.fx9,fx10:o.fx10,vista:o.view.vista};o.view.vista=0,o.fx10=0,o.fx9=0;const n=o.forceDensity===1?"Light":"Fine",c=o.fx8||Bs,l=r.fx9||ds,f=r.fx10||St,u=this.bench={rec:null,work:null,stop:!1},d=w("#bench-ov");d.classList.add("on"),w("#bench-stop").onclick=()=>{u.stop=!0};const p=F=>new Promise(j=>setTimeout(j,F)),m=e.v10?[{label:"v9 High",v7:!0,fx:c,fx9:l,auto:!1},{label:"v10 High",v7:!0,fx:c,fx9:l,fx10:f,auto:!1},{label:"v10 no rays",v7:!0,fx:c,fx9:l,fx10:f&~ca,auto:!1},{label:"v9 Auto",v7:!0,fx:c,fx9:l,auto:!0,live:!0},{label:"v10 Auto",v7:!0,fx:c,fx9:l,fx10:f,auto:!0,live:!0}]:e.env9?[{label:"v8 High",v7:!0,fx:c,fx9:0,auto:!1},{label:"v9 High",v7:!0,fx:c,fx9:l,auto:!1},{label:"v9 no terrain",v7:!0,fx:c,fx9:l&-25,auto:!1},{label:"v8 Auto",v7:!0,fx:c,fx9:0,auto:!0,live:!0},{label:"v9 Auto",v7:!0,fx:c,fx9:l,auto:!0,live:!0}]:e.soup?[{label:"full frame",v7:!0,fx:c,auto:!1,mesh:"light"},{label:"no cache redraw",v7:!0,fx:c,auto:!1,mesh:"light",skip:["cache"]},{label:"no sim, no cache",v7:!0,fx:c,auto:!1,mesh:"light",paused:!0,skip:["cache"]},{label:"half res",v7:!0,fx:c,auto:!1,mesh:"light",scale:.5},{label:"no surface",v7:!0,fx:c,auto:!1,mesh:"light",skip:["surface"]},{label:"flat living",v7:!0,fx:c,auto:!1,mesh:"light",dbg:1},{label:"no cell pattern",v7:!0,fx:c,auto:!1,mesh:"light",dbg:4},{label:"no membrane",v7:!0,fx:c,auto:!1,mesh:"light",skip:["shell"]},{label:"flat plate",v7:!0,fx:c,auto:!1,mesh:"light",dbg:2}]:e.profile?[{label:"full frame",v7:!0,fx:c,auto:!1,mesh:"light"},{label:"flat living",v7:!0,fx:c,auto:!1,mesh:"light",dbg:1},{label:"no cell pattern",v7:!0,fx:c,auto:!1,mesh:"light",dbg:4},{label:"flat plate",v7:!0,fx:c,auto:!1,mesh:"light",dbg:2},{label:"half res",v7:!0,fx:c,auto:!1,mesh:"light",scale:.5},{label:"no surface",v7:!0,fx:c,auto:!1,skip:["surface"],mesh:"light"}]:e.effects?[{label:"v7 High",v7:!0,fx:0,auto:!1},{label:"v8 High",v7:!0,fx:c,auto:!1},{label:"v7 Auto",v7:!0,fx:0,auto:!0,live:!0},{label:"v8 Auto",v7:!0,fx:c,auto:!0,live:!0},{label:"v8 flat plate",v7:!0,fx:c,auto:!1,dbg:2}]:[{label:"v7 High",v7:!0,fx:0,auto:!1},{label:"v8 High",v7:!0,fx:c,auto:!1},{label:"v8 Auto",v7:!0,fx:c,auto:!0}],b=[],v=e.effects||e.profile?["ebr","shed8"].filter(F=>!o.off7.has(F)):[];for(const F of v)o.off7.add(F);const x=e.effects||e.profile?2:1;let y=[];const M=e.effects||e.profile,_=s.length*(m.length*x+(M?1:0));let S=0;try{for(const[F,j]of s.entries()){const H={id:j.id,name:j.name,fps:[],p95:[],work:[],settled:"",reps:m.map(()=>[]),phases:[]};b.push(H);const fe=m.map((Q,ee)=>ee),C=e.effects||e.profile?[...fe,...fe.slice().reverse()]:F%2===0?[0,1,2]:[1,0,2],se=(M?[-1]:[]).concat(C);for(const Q of se){const ee=Q===-1,we=ee?C[0]:Q,ue=m[we];if(u.stop)break;S++,w("#bench-msg").textContent=`${S}/${_} · ${j.name} · ${ee?"warm-up":ue.label}`,o.v7=ue.v7,o.fx8=ue.fx,o.fx9=ue.fx9??0,o.fx10=ue.fx10??0,this.engine=new Tt(j.id,1);for(let z=0;z<300;z++)this.engine.tick();if(o.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.playing=!ue.paused,this.speedIdx=_t.indexOf(1),this.quality.setMode(ue.auto?"auto":2,performance.now()),this.quality.forceScale=ue.scale,o.forceDensity=ue.mesh?ue.mesh==="light"?1:void 0:r.mesh,o.dbg8=ue.dbg??0,ue.live){for(const z of v)o.off7.delete(z);o.ebrArmed=!1}else for(const z of v)o.off7.add(z);y=(ue.skip??[]).filter(z=>!o.skip.has(z));for(const z of y)o.skip.add(z);ue.auto&&(this.quality.level=2);let Qe=0,He=!1;if(ue.auto&&!ee){const z=performance.now();let X=this.quality.changeCount,I=z;for(await p(t*2),this.quality.changeCount!==X&&(X=this.quality.changeCount,I=performance.now());!u.stop;){const re=performance.now();if(this.quality.changeCount!==X&&(X=this.quality.changeCount,I=re),re-I>=$r&&this.quality.held>=2)break;if(re-z>=Gr){He=!0;break}await p(100)}Qe=(He?performance.now():I)-z}else await p(ue.auto?t*2:t);u.rec=[],u.work=[];const $e=this.quality.changeCount;await p(ee?Math.min(i,2e3):i);for(const z of y)o.skip.delete(z);if(y=[],ee){u.rec=u.work=null,this.quality.forceScale=void 0;continue}const Fe=u.rec.slice(1),U=u.work.slice(1);u.rec=u.work=null;const N=Fe.reduce((z,X)=>z+X,0),q=Fe.slice().sort((z,X)=>z-X);if(H.fps[we]=Fe.length?Fe.length*1e3/N:0,H.p95[we]=q[Math.floor(q.length*.95)]??0,H.work[we]=U.length?U.reduce((z,X)=>z+X,0)/U.length:0,H.reps[we].push({fps:H.fps[we],p95:H.p95[we],work:H.work[we]}),this.quality.forceScale=void 0,ue.auto){H.settled=`${kt[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`;const z=this.quality.changeCount-$e,X=(A=H.stepsBy??(H.stepsBy={}))[D=ue.label]??(A[D]=[]);X.push(z);const I=(L=H.settleBy??(H.settleBy={}))[G=ue.label]??(L[G]=[]);I.push(He?"not settled in 20 s":`${(Qe/1e3).toFixed(1)} s`),(H.settledBy??(H.settledBy={}))[ue.label]=`${H.settled}, settled after ${I.join(" / ")} (steps while measuring ${X.join("+")})`}}}}finally{this.engine=r.engine,o.v7=r.v7,o.fx8=r.fx8,o.fx9=r.fx9,o.fx10=r.fx10,o.view.vista=r.vista,o.forceDensity=r.mesh,o.dbg8=0,o.profile=!1,o.phaseSum=null;for(const F of y)o.skip.delete(F);for(const F of v)o.off7.delete(F);o.ebrArmed=r.ebrArmed,this.quality.forceScale=void 0,this.quality.setMode(r.mode,performance.now()),this.playing=r.playing,this.speedIdx=r.speedIdx,o.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.bench=null,d.classList.remove("on"),this.syncControls(),this.syncMenu()}const E=F=>F===void 0||F<=0?"  n/a":F.toFixed(1).padStart(5),R=[`MORPH v10.9.0-exp.3 benchmark ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC${u.stop?" (stopped early)":""}`,`Device: ${navigator.userAgent.replace(/^Mozilla\/5\.0 /,"").slice(0,110)}`,`Screen ${screen.width}x${screen.height} @${devicePixelRatio}x, sim 1x, ${i/1e3} s per run`,`v8 effects ${c} (${Ke.map(F=>`${F.name} ${Math.round(o.s8[F.idx]*100)}%`).join(", ")}); surface mesh ${e.profile?"Light":n}`],k=b.filter(F=>m.every((j,H)=>F.fps[H]!==void 0));if(e.profile){R[0]=R[0].replace(" benchmark "," frame profile ");const F=(C,se)=>C.length?C.reduce((Q,ee)=>Q+ee[se],0)/C.length:-1,j=C=>C.length>1?Math.abs(C[0].fps-C[C.length-1].fps)/2:0;for(const C of b)m.forEach((se,Q)=>{C.reps[Q].length&&(C.fps[Q]=F(C.reps[Q],"fps"),C.p95[Q]=F(C.reps[Q],"p95"),C.work[Q]=F(C.reps[Q],"work"))});R.push("All eight effects, fixed High, busy-frame resolution drop and effect shedding held off; one uncounted warm-up per scene, then each run twice (mirrored)."),e.soup&&(R[0]=R[0].replace(" frame profile "," Replicator Soup profile ")),R.push(e.soup?"Each column takes one part away (no cache redraw keeps the surface cache as it is; no sim, no cache also runs no simulation ticks, so nothing changes or uploads; half res draws a quarter of the pixels; no surface skips the matter surface; flat living, no cell pattern and flat plate are test-only shading; no membrane skips the membrane layer). Per cell: fps ± half the difference of the two runs (CPU ms per frame);":"Each column simplifies or removes one part of the frame (flat living, no cell pattern and flat plate are test-only shading; half res draws a quarter of the pixels). Per cell: fps ± half the difference of the two runs (CPU ms per frame);"),R.push("below each scene, the ms per frame that taking the part away saved (its cost):"),R.push(`Scene               ${m.map(C=>C.label.padEnd(17)).join("| ")}`);const H=C=>C>0?C.toFixed(1):"n/a";for(const C of b){R.push(`${C.name.padEnd(19)} ${m.map((Q,ee)=>(C.reps[ee].length?`${H(C.fps[ee])}±${j(C.reps[ee]).toFixed(1)} (${H(C.work[ee])})`:"n/a").padEnd(17)).join("| ")}`);const se=C.fps[0]>0?1e3/C.fps[0]:NaN;R.push(`${"  saves ms".padEnd(19)} ${m.map((Q,ee)=>(ee===0?`${H(se)} ms frame`:C.fps[ee]>0?(se-1e3/C.fps[ee]).toFixed(1):"n/a").padEnd(17)).join("| ")}`)}const fe=R.join(`
`);return w("#bench-out").textContent=fe,this.openSheet("bench-sheet"),fe}if(e.effects){R[0]=R[0].replace(" benchmark ",e.v10?" v10 rendering benchmark ":e.env9?" v9 environment benchmark ":" v8 effects benchmark "),e.env9&&R.push(`v9 environment ${l} (sky ${Math.round(o.s9[0]*100)}%, terrain ${Math.round(o.s9[1]*100)}%, ${je[o.skyLook]?.name??""}, ${it[o.landscape]?.name??""}, vegetation ${l&P.veg?Math.round(o.s9[4]*100)+"%":"off"})`);const F=(C,se)=>C.length?C.reduce((Q,ee)=>Q+ee[se],0)/C.length:-1,j=C=>C.length>1?Math.abs(C[0].fps-C[C.length-1].fps)/2:0;for(const C of b)m.forEach((se,Q)=>{C.reps[Q].length&&(C.fps[Q]=F(C.reps[Q],"fps"),C.p95[Q]=F(C.reps[Q],"p95"),C.work[Q]=F(C.reps[Q],"work"))});e.v10?R.push(`v10 parts ${f} (${At.filter(C=>f&C.bit).map(C=>C.name+(C.idx===void 0?"":` ${Math.round(o.s10[C.idx]*100)}%`)).join(", ")})${o.p3Can?"":"; wide colour not available on this screen"}`,"High columns: fixed High, busy-frame resolution drop and shedding held off (cost); v10 no rays = without reflections of matter, crystal refraction, light in the air and steady reflections. Auto columns: as in normal use, measured once Auto has held one level for 3 s (at most 20 s). One uncounted warm-up per scene, then each run twice (A..E then E..A)."):e.env9?R.push("High columns: fixed High, busy-frame resolution drop and shedding held off (cost); v9 no terrain = sky only. Auto columns: as in normal use, measured once Auto has held one level for 3 s (at most 20 s). One uncounted warm-up per scene, then each run twice (A..E then E..A)."):R.push("High columns: fixed High, busy-frame resolution drop and effect shedding held off (cost). Auto columns: as in normal use (auto quality, resolution drop and shedding armed), measured once Auto has held one level for 3 s (at most 20 s). v8 flat plate is test-only shading. One uncounted warm-up per scene, then each run twice (A..E then E..A). v7 columns draw exactly the v7 frame."),R.push("Per cell: fps ± half the difference of the two runs (p95 frame ms, CPU ms per frame):"),R.push(`Scene               ${m.map(C=>C.label.padEnd(21)).join("| ")}`);const H=C=>C>0?C.toFixed(1):"n/a";for(const C of b)R.push(`${C.name.padEnd(19)} ${m.map((se,Q)=>(C.reps[Q].length?`${H(C.fps[Q])}±${j(C.reps[Q]).toFixed(1)} (${Math.round(C.p95[Q])}, ${H(C.work[Q])})`:"n/a").padEnd(21)).join("| ")}`);if(k.length){const C=se=>k.reduce((Q,ee)=>Q+ee.fps[se],0)/k.length;R.push(`Average fps: ${m.map((se,Q)=>`${se.label} ${C(Q).toFixed(1)}`).join(", ")}`)}m.some(C=>C.live)&&R.push(`Auto settled at: ${b.map(C=>`${C.name} ${m.filter(se=>se.live).map(se=>`${se.label.split(" ")[0]} ${C.settledBy?.[se.label]??"n/a"}`).join(" / ")}`).join("; ")}`);const fe=R.join(`
`);return w("#bench-out").textContent=fe,this.openSheet("bench-sheet"),fe}R.push("Scene               v7 High fps (p95 ms) | v8 High fps (p95 ms) | v8 Auto fps, settles at");for(const F of b)R.push(`${F.name.padEnd(19)} ${E(F.fps[0])} (${E(F.p95[0])})       | ${E(F.fps[1])} (${E(F.p95[1])})       | ${E(F.fps[2])}  ${F.settled}`);if(k.length){const F=j=>k.reduce((H,fe)=>H+fe.fps[j],0)/k.length;R.push(`Average fps: v7 High ${F(0).toFixed(1)}, v8 High ${F(1).toFixed(1)}, v8 Auto ${F(2).toFixed(1)}`)}const T=R.join(`
`);return w("#bench-out").textContent=T,this.openSheet("bench-sheet"),T}debug(){const e=this.engine.world,t=this.frameTimes.slice().sort((i,s)=>i-s);return{experiment:this.engine.experimentId,tick:e.tick,hash:this.engine.hash(),playing:this.playing,tool:this.tool,mat:this.mat,logLength:this.engine.log.length,counts:Object.fromEntries([1,2,3,4,5,6].map(i=>[Xs[i],Ha(e,i)])),fps:this.fps,stepMs:this.stepMs,drawMs:this.drawMs,frameP50:t[Math.floor(t.length*.5)]??0,frameP95:t[Math.floor(t.length*.95)]??0,rect:this.renderer.view.rect,zoom:this.renderer.view.camera.zoom,render:this.renderer.stats(),replaying:!!this.replay,swControlled:!!navigator.serviceWorker?.controller}}}async function tn(){const a=new en(document.getElementById("app"));window.__morph=a,await a.loadSlot("autosave",!0)?a.toast(`Resumed ${qe(a.engine.experimentId).name} at tick ${a.engine.world.tick}`):a.toast(qe(a.engine.experimentId).hint,"",3600),a.start(),new URLSearchParams(location.search).has("debug")&&Aa(()=>import("./debug-e2Lpiael.js"),[],import.meta.url).then(t=>t.installDebug(a));try{sessionStorage.removeItem("morph.v7.bridge")}catch{}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(t=>console.warn("SW registration failed",t))}tn();window.__morphReplayLog=ea;window.__morphHash=Wt;function Wi(a){return a==="engine"||a==="v4"||a==="v5"||a==="v6"||a==="v7"?"engine":a==="living"||a==="v3"?"living":a==="enhanced"||a==="gl"||a==="v2"?"enhanced":a==="classic"?"classic":null}export{tt as E,ga as G,kt as a};
