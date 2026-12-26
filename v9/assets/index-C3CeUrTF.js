var Yi=Object.defineProperty;var Xi=(a,e,t)=>e in a?Yi(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var h=(a,e,t)=>Xi(a,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();const Wi="modulepreload",ji=function(a,e){return new URL(a,e).href},Es={},Ki=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let n=function(f){return Promise.all(f.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const r=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");s=n(t.map(f=>{if(f=ji(f,i),f in Es)return;Es[f]=!0;const u=f.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(!!i)for(let b=r.length-1;b>=0;b--){const v=r[b];if(v.href===f&&(!u||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${d}`))return;const g=document.createElement("link");if(g.rel=u?"stylesheet":Wi,u||(g.as="script"),g.crossOrigin="",g.href=f,l&&g.setAttribute("nonce",l),document.head.appendChild(g),u)return new Promise((b,v)=>{g.addEventListener("load",b),g.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${f}`)))})}))}function o(n){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=n,window.dispatchEvent(r),!r.defaultPrevented)throw n}return s.then(n=>{for(const r of n||[])r.status==="rejected"&&o(r.reason);return e().catch(o)})},p={EMPTY:0,WALL:1,FEED:2,CRYSTAL:3,MESH:4,REPLICATOR:5,HEATER:6},Ts={0:"Empty",1:"Wall",2:"Feed",3:"Crystal",4:"Mesh",5:"Replicator",6:"Heater"},st={CRYSTAL_MELT:.72,CRYSTAL_GROW_MAX:.55,MESH_BURN:.8,MESH_REPAIR_MAX:.6,REPL_KILL_BASE:.45,REPL_KILL_STEP:.12},St=a=>a&7,Lt=a=>a>>3&3,gt=a=>a>>5&7,Qi=a=>50+gt(a)*25,Zi=a=>500+gt(a)*60,Ji=a=>st.REPL_KILL_BASE+Lt(a)*st.REPL_KILL_STEP,Le=[1,1,0,-1,-1,-1,0,1],Ce=[0,1,1,1,0,-1,-1,-1],wi=[[0,2,4,6],[1,3,5,7],[0,1,3,4,5,7],[0,1,2,3,4,5,6,7]];function ea(a){const e=new Uint32Array(4);let t=a>>>0;for(let i=0;i<4;i++){t=t+2654435769>>>0;let s=t;s=Math.imul(s^s>>>16,2246822507)>>>0,s=Math.imul(s^s>>>13,3266489909)>>>0,e[i]=(s^s>>>16)>>>0}return(e[0]|e[1]|e[2]|e[3])===0&&(e[0]=1),e}function ds(a){const e=Math.imul(As(Math.imul(a[1],5),7),9)>>>0,t=a[1]<<9;return a[2]^=a[0],a[3]^=a[1],a[1]^=a[2],a[0]^=a[3],a[2]^=t,a[3]=As(a[3],11),e}function As(a,e){return(a<<e|a>>>32-e)>>>0}function Re(a,e){return(ds(a)>>>16)*e>>>16}function it(a,e){return ds(a)>>>16<e}function Ft(a,e){if(e.k==="param"){ta(a,e.key,e.value);return}const t=Math.max(0,Math.min(8,e.r|0)),i=t*t+t,s=e.x|0,o=e.y|0;for(let n=-t;n<=t;n++)for(let r=-t;r<=t;r++){if(r*r+n*n>i)continue;const c=s+r,l=o+n;c<0||l<0||c>=a.w||l>=a.h||sa(a,e,l*a.w+c)}}function ta(a,e,t){const i=a.params;e==="gx"||e==="gy"?i[e]=t>0?1:t<0?-1:0:e==="mutation"?i.mutation=Math.max(0,Math.min(1e3,Math.round(t))):e==="ambient"&&(i.ambient=Math.max(0,Math.min(1,Math.fround(t))))}function Rs(a,e){a.type[e]=p.EMPTY,a.energy[e]=0,a.gene[e]=0,a.age[e]=0}function Se(a,e,t,i=0){a.type[e]=t,a.gene[e]=i&255,a.age[e]=0,a.energy[e]=t===p.MESH?60:t===p.REPLICATOR?40:0,a.blue[e]=t===p.MESH?p.MESH:0}function sa(a,e,t){switch(e.tool){case"draw":{const i=e.mat??p.FEED,s=a.type[t];i===p.FEED?s===p.EMPTY&&it(a.rng,32768)&&Se(a,t,i):(s===p.EMPTY||s===p.FEED||i===p.WALL||i===p.HEATER)&&Se(a,t,i,e.gene??0);break}case"erase":Rs(a,t),a.blue[t]=0;break;case"cut":a.type[t]!==p.WALL&&a.type[t]!==p.HEATER&&Rs(a,t);break;case"heat":a.temp[t]=Math.min(1,a.temp[t]+.35);break;case"cool":a.temp[t]=Math.max(0,a.temp[t]-.35);break;case"push":{const i=Math.sign(e.dx??0),s=Math.sign(e.dy??0);a.fx[t]=i*6,a.fy[t]=s*6;break}}}const ia=.2,aa=.0015,oa=40,na=220,ks=30;function ms(a){ra(a),la(a),ca(a),a.tick++}function ra(a){const{w:e,h:t,temp:i,tempB:s,type:o}=a,n=a.params.ambient;for(let r=0;r<t;r++){const c=r*e;for(let l=0;l<e;l++){const f=c+l;if(o[f]===p.HEATER){s[f]=1;continue}const u=i[f],d=l>0?i[f-1]:u,m=l<e-1?i[f+1]:u,g=r>0?i[f-e]:u,b=r<t-1?i[f+e]:u;let v=u+ia*((d+m+g+b)*.25-u);v+=aa*(n-v),s[f]=v<0?0:v>1?1:v}}a.temp.set(s)}function ca(a){const{fx:e,fy:t,n:i}=a;for(let s=0;s<i;s++){const o=e[s];o!==0&&(e[s]=o>0?o-1:o+1);const n=t[s];n!==0&&(t[s]=n>0?n-1:n+1)}}function la(a){const e=a.w,t=a.h,i=a.type,s=a.stamp,o=a.tick+1>>>0,n=a.params.gy,r=(a.tick&1)===0,c=n>0||n===0&&(a.tick&2)===0;for(let l=0;l<t;l++){const f=c?t-1-l:l;for(let u=0;u<e;u++){const d=r?u:e-1-u,m=f*e+d;if(s[m]===o)continue;switch(i[m]){case p.FEED:ps(a,d,f,m,o);break;case p.CRYSTAL:ha(a,d,f,m,o);break;case p.MESH:fa(a,d,f,m,o);break;case p.REPLICATOR:ua(a,d,f,m,o);break}}}}function Tt(a,e,t,i){a.type[t]=a.type[e],a.energy[t]=a.energy[e],a.gene[t]=a.gene[e],a.age[t]=a.age[e],a.type[e]=p.EMPTY,a.energy[e]=0,a.gene[e]=0,a.age[e]=0,a.stamp[t]=i}function At(a,e,t){return e>=0&&t>=0&&e<a.w&&t<a.h&&a.type[t*a.w+e]===p.EMPTY}function ps(a,e,t,i,s){let o=a.fx[i],n=a.fy[i];if(o=o>0?1:o<0?-1:0,n=n>0?1:n<0?-1:0,o===0&&n===0&&(o=a.params.gx,n=a.params.gy),o===0&&n===0){if(!it(a.rng,16384))return!1;const u=Re(a.rng,4)*2;return o=Le[u],n=Ce[u],At(a,e+o,t+n)?(Tt(a,i,(t+n)*a.w+e+o,s),!0):!1}if(At(a,e+o,t+n))return Tt(a,i,(t+n)*a.w+e+o,s),!0;let r,c,l,f;if(o===0||n===0?(r=o===0?-1:o,c=n===0?-1:n,l=o===0?1:o,f=n===0?1:n):(r=o,c=0,l=0,f=n),ds(a.rng)&1){const u=r,d=c;r=l,c=f,l=u,f=d}return At(a,e+r,t+c)?(Tt(a,i,(t+c)*a.w+e+r,s),!0):At(a,e+l,t+f)?(Tt(a,i,(t+f)*a.w+e+l,s),!0):!1}function ha(a,e,t,i,s){const o=a.temp[i];if(o>st.CRYSTAL_MELT){a.type[i]=p.FEED,a.energy[i]=0,a.stamp[i]=s;return}if(o>st.CRYSTAL_GROW_MAX)return;const n=Math.floor((st.CRYSTAL_GROW_MAX-o)*4e4);if(!it(a.rng,n))return;const r=wi[a.gene[i]&3],c=r[Re(a.rng,r.length)],l=e+Le[c],f=t+Ce[c];if(l<0||f<0||l>=a.w||f>=a.h)return;const u=f*a.w+l;a.type[u]===p.FEED&&(a.type[u]=p.CRYSTAL,a.gene[u]=a.gene[i],a.energy[u]=0,a.age[u]=0,a.stamp[u]=s)}function fa(a,e,t,i,s){const o=a.w;if(a.temp[i]>st.MESH_BURN){a.type[i]=p.FEED,a.energy[i]=0,a.stamp[i]=s;return}let n=0;for(let d=0;d<8;d+=2){const m=e+Le[d],g=t+Ce[d];if(m<0||g<0||m>=o||g>=a.h)continue;const b=a.type[g*o+m];(b===p.MESH||b===p.WALL)&&n++}if(n===0){a.blue[i]=0,ps(a,e,t,i,s);return}const r=Re(a.rng,4)*2,c=e+Le[r],l=t+Ce[r];if(c<0||l<0||c>=o||l>=a.h)return;const f=l*o+c,u=a.type[f];if(u===p.FEED&&a.energy[i]<na)a.type[f]=p.EMPTY,a.energy[i]=Math.min(255,a.energy[i]+oa),a.stamp[f]=s;else if(u===p.MESH){const d=a.energy[i]+a.energy[f],m=d>>1;a.energy[i]=m,a.energy[f]=d-m}else u===p.EMPTY&&a.blue[f]===p.MESH&&a.energy[i]>=ks&&a.temp[f]<st.MESH_REPAIR_MAX&&(a.type[f]=p.MESH,a.energy[i]-=ks,a.energy[f]=0,a.gene[f]=0,a.age[f]=0,a.stamp[f]=s)}function ua(a,e,t,i,s){const o=a.w,n=a.gene[i],r=a.age[i]+1;if(a.age[i]=r>65535?65535:r,a.temp[i]>Ji(n)||r>Zi(n)){a.type[i]=p.FEED,a.energy[i]=0,a.gene[i]=0,a.age[i]=0,a.stamp[i]=s;return}if((r&1)===0){const u=3-Lt(n),d=a.energy[i]+u;a.energy[i]=d>255?255:d}if(a.energy[i]>=Qi(n)){const u=St(n),d=it(a.rng,32768)?u:Re(a.rng,8);for(let m=0;m<8;m++){const g=d+m&7,b=e+Le[g],v=t+Ce[g];if(b<0||v<0||b>=o||v>=a.h)continue;const x=v*o+b;if(a.type[x]!==p.FEED)continue;let y=n;a.params.mutation>0&&Re(a.rng,1e3)<a.params.mutation&&(y=n^1<<Re(a.rng,8));const R=a.energy[i]>>1;a.type[x]=p.REPLICATOR,a.gene[x]=y,a.energy[x]=R,a.age[x]=0,a.energy[i]-=R,a.stamp[x]=s,a.stamp[i]=s;return}}if(a.fx[i]!==0||a.fy[i]!==0){ps(a,e,t,i,s);return}if(!it(a.rng,16384))return;const c=it(a.rng,32768)?St(n):Re(a.rng,8),l=e+Le[c],f=t+Ce[c];At(a,l,f)&&Tt(a,i,f*o+l,s)}const da=128,_i=176;function Ei(){return{gx:0,gy:1,mutation:10,ambient:.2}}function Ti(a,e=da,t=_i,i=Ei()){const s=e*t,o={w:e,h:t,n:s,tick:0,type:new Uint8Array(s),energy:new Uint8Array(s),gene:new Uint8Array(s),age:new Uint16Array(s),blue:new Uint8Array(s),temp:new Float32Array(s),fx:new Int8Array(s),fy:new Int8Array(s),rng:ea(a),params:{...i},tempB:new Float32Array(s),stamp:new Uint32Array(s)};return o.temp.fill(i.ambient),o}function Gt(a){return{w:a.w,h:a.h,n:a.n,tick:a.tick,type:a.type.slice(),energy:a.energy.slice(),gene:a.gene.slice(),age:a.age.slice(),blue:a.blue.slice(),temp:a.temp.slice(),fx:a.fx.slice(),fy:a.fy.slice(),rng:a.rng.slice(),params:{...a.params},tempB:new Float32Array(a.n),stamp:new Uint32Array(a.n)}}function Ai(a,e){a.tick=e.tick,a.type.set(e.type),a.energy.set(e.energy),a.gene.set(e.gene),a.age.set(e.age),a.blue.set(e.blue),a.temp.set(e.temp),a.fx.set(e.fx),a.fy.set(e.fy),a.rng.set(e.rng),a.params={...e.params},a.stamp.fill(0)}function ma(a,e){let t=0;const i=a.type;for(let s=0;s<a.n;s++)i[s]===e&&t++;return t}const ft=a=>Math.round(_i*a),Pt={bridgeDeckY:ft(.6),fireLatticeTop:ft(.2),fireLatticeBottom:ft(.76),fireFloorY:ft(.9)};function pa(a){for(let e=0;e<a.w;e++)Se(a,e,p.WALL),Se(a,(a.h-1)*a.w+e,p.WALL);for(let e=0;e<a.h;e++)Se(a,e*a.w,p.WALL),Se(a,e*a.w+a.w-1,p.WALL)}function ke(a,e,t,i,s,o,n=0){for(let r=t;r<=s;r++)for(let c=e;c<=i;c++)c>=0&&r>=0&&c<a.w&&r<a.h&&Se(a,r*a.w+c,o,n)}function Ke(a,e,t,i,s,o,n){for(let r=t;r<=s;r++)for(let c=e;c<=i;c++){const l=r*a.w+c;a.type[l]===p.EMPTY&&it(a.rng,n)&&Se(a,l,o)}}function nt(a,e){const t=Ti(a,void 0,void 0,{...Ei(),...e});return pa(t),t}const je=[{id:"crystal-garden",name:"Crystal Garden",blurb:"Seeds capture drifting feed and grow lattices.",hint:"Draw crystal seeds or heat a branch to melt it.",build(a){const e=nt(a,{gx:0,gy:0,ambient:.15});Ke(e,1,1,e.w-2,e.h-2,p.FEED,Math.floor(65536*.28));for(let t=0;t<6;t++){const i=12+Re(e.rng,e.w-24),s=20+Re(e.rng,e.h-40);Se(e,s*e.w+i,p.CRYSTAL,t&3)}return e}},{id:"healing-bridge",name:"Self-Healing Bridge",blurb:"Bonded mesh stores feed and rebuilds missing cells.",hint:"Use Cut on the bridge and watch it regrow.",build(a){const e=nt(a,{gx:0,gy:1,ambient:.2}),t=Pt.bridgeDeckY;ke(e,1,t,14,e.h-2,p.WALL),ke(e,e.w-15,t,e.w-2,e.h-2,p.WALL),ke(e,15,t-4,e.w-16,t+1,p.MESH);for(let i=20;i<e.w-20;i+=12)ke(e,i,t-14,i+1,t-5,p.MESH);return ke(e,15,t-16,e.w-16,t-15,p.MESH),Ke(e,16,12,e.w-17,t-40,p.FEED,Math.floor(65536*.4)),e}},{id:"fire-lattice",name:"Fire Lattice",blurb:"Heat burns mesh to debris; it rebuilds once it cools.",hint:"Heat the lattice, or erase the heater to let it heal.",build(a){const e=nt(a,{gx:0,gy:1,ambient:.2}),t=Pt.fireLatticeTop,i=Pt.fireLatticeBottom,s=Pt.fireFloorY;for(let o=t;o<=i;o+=10)ke(e,10,o,e.w-11,o+1,p.MESH);for(let o=10;o<=e.w-11;o+=12)ke(e,o,t,o+1,i+1,p.MESH);return ke(e,1,s,e.w-2,e.h-2,p.WALL),Ke(e,2,i+8,e.w-3,s-1,p.FEED,Math.floor(65536*.6)),Ke(e,2,3,e.w-3,t-6,p.FEED,Math.floor(65536*.3)),ke(e,58,s-4,69,s-1,p.HEATER),e}},{id:"replicator-soup",name:"Replicator Soup",blurb:"Replicators copy their genome into feed, with mutation.",hint:"Colours are lineages. Raise mutation in the menu.",build(a){const e=nt(a,{gx:0,gy:0,ambient:.2,mutation:25});Ke(e,1,1,e.w-2,e.h-2,p.FEED,Math.floor(65536*.33));for(let t=0;t<8;t++){const i=8+Re(e.rng,e.w-16),s=8+Re(e.rng,e.h-16);Se(e,s*e.w+i,p.REPLICATOR,t*37&231)}return e}},{id:"avalanche",name:"Avalanche",blurb:"Loose matter under gravity, deflected by shelves.",hint:"Push matter around or change gravity in the menu.",build(a){const e=nt(a,{gx:0,gy:1,ambient:.2});Ke(e,20,3,e.w-21,ft(.3),p.FEED,Math.floor(65536*.7));for(let t=0;t<6;t++){const i=ft(.36)+t*16,s=t%2===0;for(let o=0;o<50;o++){const n=s?8+o:e.w-9-o;ke(e,n,i+(o>>2),n,i+(o>>2),p.WALL)}}return ke(e,40,e.h-12,87,e.h-10,p.MESH),e}},{id:"selection-pressure",name:"Selection Pressure",blurb:"A hot zone lets only heat-tolerant lineages survive.",hint:"Watch new colours take the warm side over time.",build(a){const e=nt(a,{gx:0,gy:0,ambient:.2,mutation:60});ke(e,1,1,2,e.h-2,p.HEATER);for(const t of[18,34,50])for(let i=3;i<e.h-3;i+=5)Se(e,i*e.w+t,p.HEATER);Ke(e,3,1,e.w-2,e.h-2,p.FEED,Math.floor(65536*.35));for(let t=0;t<10;t++){const i=70+Re(e.rng,50),s=10+Re(e.rng,e.h-20);Se(e,s*e.w+i,p.REPLICATOR,2|(t&1)<<6)}for(let t=0;t<e.h;t++)for(let i=0;i<e.w;i++){const s=.2+.75*Math.max(0,1-i/64);e.temp[t*e.w+i]=Math.fround(s)}return e}}];function Ue(a){const e=je.find(t=>t.id===a);if(!e)throw new Error(`Unknown experiment: ${a}`);return e}function Pe(a,e){for(let t=0;t<e.length;t++)a^=e[t],a=Math.imul(a,16777619);return a>>>0}const Be=a=>new Uint8Array(a.buffer,a.byteOffset,a.byteLength);function Ct(a){let e=2166136261;e=Pe(e,Be(a.type)),e=Pe(e,Be(a.energy)),e=Pe(e,Be(a.gene)),e=Pe(e,Be(a.age)),e=Pe(e,Be(a.blue)),e=Pe(e,Be(a.temp)),e=Pe(e,Be(a.fx)),e=Pe(e,Be(a.fy)),e=Pe(e,Be(a.rng));const t=a.params,i=new Float64Array([a.tick,a.w,a.h,t.gx,t.gy,t.mutation,t.ambient]);return e=Pe(e,Be(i)),e.toString(16).padStart(8,"0")}class ut{constructor(e,t){h(this,"world");h(this,"base");h(this,"log",[]);h(this,"experimentId");h(this,"seed");h(this,"pending",[]);this.experimentId=e,this.seed=t,this.world=Ue(e).build(t),this.base=Gt(this.world)}static fromWorlds(e,t,i,s,o){const n=Object.create(ut.prototype);return n.experimentId=e,n.seed=t,n.world=i,n.base=s,n.log=o.slice(),n.pending=[],n}reset(e=this.experimentId,t=this.seed){this.experimentId=e,this.seed=t,this.world=Ue(e).build(t),this.base=Gt(this.world),this.log=[],this.pending=[]}queue(e){this.pending.push({...e,t:this.world.tick})}flush(){if(this.pending.length!==0){for(const e of this.pending)e.t=this.world.tick,Ft(this.world,e),this.log.push(e);this.pending.length=0}}tick(){this.flush(),ms(this.world)}hash(){return Ct(this.world)}replay(e=this.world.tick){return Ri(this.base,this.log,e)}}function Ri(a,e,t){const i=Gt(a);Ai(i,a);let s=0;for(;s<e.length&&e[s].t<i.tick;)s++;for(;i.tick<t;){for(;s<e.length&&e[s].t===i.tick;)Ft(i,e[s++]);ms(i)}for(;s<e.length&&e[s].t===i.tick;)Ft(i,e[s++]);return i}const ki="morph-save",es=1;function ze(a){const e=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);let t="";const i=32768;for(let s=0;s<e.length;s+=i)t+=String.fromCharCode.apply(null,e.subarray(s,s+i));return btoa(t)}function va(a){const e=atob(a),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t}function Ve(a,e,t){const i=va(e);if(i.byteLength!==a.byteLength)throw new Error(`Save is corrupt: ${t} has wrong size`);new Uint8Array(a.buffer,a.byteOffset,a.byteLength).set(i)}function Ms(a){return{w:a.w,h:a.h,tick:a.tick,params:{...a.params},rng:ze(a.rng),type:ze(a.type),energy:ze(a.energy),gene:ze(a.gene),age:ze(a.age),blue:ze(a.blue),temp:ze(a.temp),fx:ze(a.fx),fy:ze(a.fy)}}function Ss(a){if(!(a.w>0&&a.h>0&&a.w*a.h<=1<<20))throw new Error("Save is corrupt: bad grid size");const e=Ti(0,a.w,a.h,a.params);return e.tick=a.tick,Ve(e.rng,a.rng,"rng"),Ve(e.type,a.type,"type"),Ve(e.energy,a.energy,"energy"),Ve(e.gene,a.gene,"gene"),Ve(e.age,a.age,"age"),Ve(e.blue,a.blue,"blue"),Ve(e.temp,a.temp,"temp"),Ve(e.fx,a.fx,"fx"),Ve(e.fy,a.fy,"fy"),e}function ga(a,e,t,i,s,o){return{format:ki,version:1,name:a,createdAt:new Date().toISOString(),experimentId:e,seed:t,hash:Ct(i),current:Ms(i),base:Ms(s),log:o.slice()}}const Fs={};function ba(a){if(!a||typeof a!="object")throw new Error("Not a MORPH save");let e=a;if(e.format!==ki)throw new Error("Not a MORPH save");for(;typeof e.version=="number"&&e.version<es&&Fs[e.version];)e=Fs[e.version](e);if(e.version!==es)throw new Error(`Unsupported save version ${String(e.version)} (this build reads version ${es})`);const t=e,i=Ss(t.current),s=Ss(t.base),o=Ct(i);if(o!==t.hash)throw new Error("Save is corrupt: state hash mismatch");return{name:t.name,createdAt:t.createdAt,experimentId:t.experimentId,seed:t.seed,hash:o,current:i,base:s,log:t.log}}async function Mi(a,e){const t=new Response(new Blob([a]).stream().pipeThrough(e));return new Uint8Array(await t.arrayBuffer())}async function xa(a){const e=new TextEncoder().encode(JSON.stringify(a));return Mi(e,new CompressionStream("gzip"))}async function ya(a){let e;try{e=new TextDecoder().decode(await Mi(a,new DecompressionStream("gzip")))}catch{throw new Error("Save is corrupt: cannot decompress")}let t;try{t=JSON.parse(e)}catch{throw new Error("Save is corrupt: bad JSON")}return ba(t)}const Ls=1,Cs=8,Bt=(a,e,t)=>a<e?e:a>t?t:a;class wa{constructor(e,t){h(this,"zoom",1);h(this,"cx");h(this,"cy");h(this,"tz",1);h(this,"tcx");h(this,"tcy");this.gw=e,this.gh=t,this.cx=this.tcx=e/2,this.cy=this.tcy=t/2}get isZoomed(){return this.tz>1.001||this.zoom>1.001}clampTarget(){this.tz=Bt(this.tz,Ls,Cs);const e=this.gw/(2*this.tz),t=this.gh/(2*this.tz);this.tcx=Bt(this.tcx,e,this.gw-e),this.tcy=Bt(this.tcy,t,this.gh-t)}zoomAt(e,t,i,s=!1){const o=Bt(this.tz*e,Ls,Cs),n=o/this.tz;this.tcx=t-(t-this.tcx)/n,this.tcy=i-(i-this.tcy)/n,this.tz=o,this.clampTarget(),s&&this.snap()}pan(e,t,i=!1){this.tcx-=e,this.tcy-=t,this.clampTarget(),i&&this.snap()}reset(e=!1){this.tz=1,this.tcx=this.gw/2,this.tcy=this.gh/2,e&&this.snap()}copyFrom(e){this.tz=e.tz,this.tcx=e.tcx,this.tcy=e.tcy,this.snap()}snap(){this.zoom=this.tz,this.cx=this.tcx,this.cy=this.tcy}update(e){const t=1-Math.exp(-e*.016),i=this.tz-this.zoom,s=this.tcx-this.cx,o=this.tcy-this.cy;return Math.abs(i)<1e-4&&Math.abs(s)<.001&&Math.abs(o)<.001?(this.snap(),!1):(this.zoom+=i*t,this.cx+=s*t,this.cy+=o*t,!0)}view(e){const t=e.scale*this.zoom;return{x:e.x+e.w/2-this.cx*t,y:e.y+e.h/2-this.cy*t,w:this.gw*t,h:this.gh*t,scale:t}}}function _a(a,e,t,i,s=0,o=0,n=0,r=0){const c=Math.max(a/2,t-n-r),l=Math.max(e/2,i-s-o),f=Math.min(c/a,l/e),u=a*f,d=e*f;return{x:r+(c-u)/2,y:s+(l-d)/2,w:u,h:d,scale:f}}function Ea(a,e,t,i,s){const o=Math.floor((i-a.x)/a.scale),n=Math.floor((s-a.y)/a.scale);return o<0||n<0||o>=e||n>=t?null:{x:o,y:n}}class jt{constructor(e,t){h(this,"camera");h(this,"fit",{x:0,y:0,w:1,h:1,scale:1});h(this,"cssW",1);h(this,"cssH",1);h(this,"dpr",1);this.gw=e,this.gh=t,this.camera=new wa(e,t)}layout(e,t,i,s=0,o=0,n=0,r=0){this.cssW=e,this.cssH=t,this.dpr=i,this.fit=_a(this.gw,this.gh,e,t,s,o,n,r)}get rect(){return this.camera.view(this.fit)}toCell(e,t){return Ea(this.rect,this.gw,this.gh,e,t)}toGrid(e,t){const i=this.rect;return{x:(e-i.x)/i.scale,y:(t-i.y)/i.scale}}}const Ee=(a,e,t)=>(255<<24|t<<16|e<<8|a)>>>0,Oe=a=>a<0?0:a>255?255:a|0;function Ta(a,e,t){const i=e*Math.min(t,1-t),s=o=>{const n=(o+a/30)%12;return t-i*Math.max(-1,Math.min(n-3,9-n,1))};return[s(0)*255,s(8)*255,s(4)*255]}const rt=[6,8,15];function Si(a){const e=Lt(a),t=[190,140,40,0][e]+St(a)*6-gt(a)*4;return Ta((t+360)%360,.85,.52+gt(a)*.02)}class Ut{constructor(e,t,i){h(this,"kind","classic");h(this,"canvas");h(this,"view");h(this,"ctx");h(this,"off");h(this,"offCtx");h(this,"img");h(this,"px");h(this,"replPal",new Uint32Array(256));h(this,"crystalPal");h(this,"thermal",new Uint32Array(256));h(this,"heatView",!1);h(this,"dpr",1);this.canvas=e,this.view=new jt(t,i);const s=e.getContext("2d",{alpha:!1});if(!s)throw new Error("Canvas 2D unavailable");this.ctx=s,this.off=document.createElement("canvas"),this.off.width=t,this.off.height=i;const o=this.off.getContext("2d");if(!o)throw new Error("Canvas 2D unavailable");this.offCtx=o,this.img=o.createImageData(t,i),this.px=new Uint32Array(this.img.data.buffer);for(let n=0;n<256;n++){const[r,c,l]=Si(n);this.replPal[n]=Ee(r,c,l)}this.crystalPal=new Uint32Array([Ee(120,220,255),Ee(140,255,210),Ee(190,170,255),Ee(235,245,255)]);for(let n=0;n<256;n++){const r=n/255,c=r<.35?0:r<.7?(r-.35)/.35*255:255,l=r<.7?0:r<.9?(r-.7)/.2*230:230+(r-.9)/.1*25,f=r<.35?(.35-r)/.35*200:r>.9?(r-.9)/.1*255:0;this.thermal[n]=Ee(Oe(c),Oe(l),Oe(f))}}resize(e,t,i,s=0,o=0,n=0,r=0){this.dpr=i,this.canvas.width=Math.max(1,Math.round(e*i)),this.canvas.height=Math.max(1,Math.round(t*i)),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.view.layout(e,t,i,s,o,n,r)}get rect(){return this.view.rect}setTouch(){}stats(){return{renderer:"classic"}}dispose(){}draw(e,t=0,i=0){const{px:s,replPal:o,crystalPal:n,thermal:r}=this,{type:c,temp:l,energy:f,gene:u,blue:d}=e,m=e.w,g=this.heatView,b=rt[0],v=rt[1],x=rt[2];for(let A=0;A<e.n;A++){const E=c[A],S=l[A];let k;switch(E){case p.EMPTY:{if(d[A]===p.MESH)k=Ee(34,24,60);else{let T=b,_=v,L=x;if(S>.3){const P=(S-.3)*1.4;T+=120*P,_+=30*P*P}else S<.12&&(L+=(.12-S)*260);k=Ee(Oe(T),Oe(_),Oe(L))}break}case p.WALL:{const T=64+(A%m*7+(A/m|0)*13&7)*2;k=Ee(T,T+6,T+22);break}case p.FEED:{const T=(A*2654435761>>>28)*3;k=Ee(150+T,118+T,78+(T>>1));break}case p.CRYSTAL:k=n[u[A]&3];break;case p.MESH:{const T=.55+f[A]/255*.45;k=Ee(Oe(150*T),Oe(96*T),Oe(255*T));break}case p.REPLICATOR:k=o[u[A]];break;case p.HEATER:k=Ee(255,96+(A*31&31),40);break;default:k=Ee(255,0,255)}if(g){const T=r[S*255|0],_=(T&255)*.6+(k&255)*.4|0,L=(T>>8&255)*.6+(k>>8&255)*.4|0,P=(T>>16&255)*.6+(k>>16&255)*.4|0;k=Ee(_,L,P)}s[A]=k}this.offCtx.putImageData(this.img,0,0);const y=this.ctx,R=this.dpr;y.fillStyle=`rgb(${rt[0]},${rt[1]},${rt[2]})`,y.fillRect(0,0,this.canvas.width,this.canvas.height),y.imageSmoothingEnabled=!1;const w=this.rect;y.drawImage(this.off,Math.round(w.x*R),Math.round(w.y*R),Math.round(w.w*R),Math.round(w.h*R))}}const vt=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:150,detail:0},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:350,detail:.6},{name:"High",pixelRatio:2,bloomLevels:2,particles:600,detail:1},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:900,detail:1}],It=2,Aa=90,Ra=1500,ka=500,Ds=20,Ns=17.6,ts=2e3,Ma=100,Ps=8e3,Bs=3e4,ct=[1,.9,.8],Sa=4e3,Fa=6e4,La=12e4,Us=3e5,Ca=150,Da=1e3,Is=[!1,!0,!1,!1];class Na{constructor(e=It){h(this,"level");h(this,"mode","auto");h(this,"changes",[]);h(this,"fine",!1);h(this,"scaleIdx",0);h(this,"thermal",!1);h(this,"holdUntil",0);h(this,"fails",new Map);h(this,"buf",[]);h(this,"lastChange",0);h(this,"failedAt",new Map);h(this,"bufMs",0);h(this,"settleUntil",0);h(this,"v8",!1);h(this,"changeCount",0);h(this,"held",0);h(this,"forceScale");this.level=e}setMode(e,t=0){this.mode=e,this.buf=[],this.bufMs=0,this.lastChange=t,this.scaleIdx=0,this.thermal=!1,this.holdUntil=0,this.held=0,e!=="auto"?this.level=e:this.level=Math.min(this.level,It)}get scale(){return this.fine?this.forceScale??ct[this.scaleIdx]:1}sample(e,t){if(this.mode!=="auto")return!1;if(e>1e3)return this.buf=[],this.bufMs=0,!1;if(t<this.settleUntil)return!1;const i=Math.min(e,250);this.buf.push(i),this.bufMs+=i;const s=this.buf.length>=3&&Math.min(...this.buf.slice(-3))>=Ma;if(this.buf.length<Aa&&!(this.bufMs>=Ra&&this.buf.length>=10)&&!s)return!1;const o=this.buf.slice().sort((l,f)=>l-f);this.buf=[],this.bufMs=0;const n=o[Math.floor(o.length*.9)],r=t-this.lastChange,c=this.decide(n,t,r);return!c&&r>ts&&this.held++,c}decide(e,t,i){if(this.fine)return this.fineStep(e,t,i);if(e>Ds&&this.level>0&&i>ts)return this.failedAt.set(this.level,t),this.change(this.level-1,t,e);if(e<Ns&&this.level<It&&i>Ps){const s=this.failedAt.get(this.level+1);if(s===void 0||t-s>Bs)return this.change(this.level+1,t,e)}return!1}fineStep(e,t,i){const s=this.v8&&this.scaleIdx<ct.length-1?Da:ts;if(e>Ds&&i>s&&(this.level>0||this.scaleIdx<ct.length-1)){const o=i>Fa,n=this.level*10+this.scaleIdx,r=(this.fails.get(n)??[]).filter(c=>t-c<Us);return r.push(t),this.fails.set(n,r),this.failedAt.set(n,t),o&&(this.thermal=!0,this.holdUntil=t+La),this.scaleIdx<ct.length-1?this.change(this.level,t,e,this.scaleIdx+1):this.change(this.level-1,t,e,this.v8&&Is[this.level-1]?1:0)}if(e<Ns&&i>Sa&&t>=this.holdUntil){this.thermal=!1;let o=this.level,n=this.scaleIdx-1;if(this.v8&&n===0&&Is[o]&&(n=-1),n<0){if(this.level>=It||i<=Ps)return!1;o=this.level+1,n=ct.length-1}const r=o*10+n,c=(this.fails.get(r)??[]).filter(f=>t-f<Us),l=this.failedAt.get(r);return c.length>=2||l!==void 0&&t-l<Bs?!1:this.change(o,t,e,n)}return!1}change(e,t,i,s=0){const o={at:Math.round(t),from:this.level,to:e,p90:Math.round(i*10)/10};return this.fine&&(o.scale=ct[s],this.thermal&&(o.thermal=!0)),this.changeCount++,this.held=0,this.changes.push(o),this.scaleIdx=this.fine?s:0,this.changes.length>20&&this.changes.shift(),this.level=e,this.lastChange=t,this.settleUntil=t+(this.v8&&e===o.from?Ca:ka),!0}get current(){return vt[this.level]}}const bt=7;class Fi{constructor(e=1200){h(this,"data");h(this,"vx");h(this,"vy");h(this,"life");h(this,"maxLife");h(this,"drag");h(this,"grav");h(this,"col");h(this,"size");h(this,"x");h(this,"y");h(this,"count",0);h(this,"cap",600);this.max=e,this.data=new Float32Array(e*bt),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.x=new Float32Array(e),this.y=new Float32Array(e)}spawn(e,t,i,s,o,n,r,c,l,f=0,u=1.5){if(this.count>=this.cap||this.count>=this.max)return;const d=this.count++;this.x[d]=e,this.y[d]=t,this.vx[d]=i,this.vy[d]=s,this.life[d]=this.maxLife[d]=o,this.col[d*3]=n,this.col[d*3+1]=r,this.col[d*3+2]=c,this.size[d]=l,this.grav[d]=f,this.drag[d]=u}burst(e,t,i,s,o,n,r,c,l,f=0){for(let u=0;u<i;u++){const d=Math.random()*Math.PI*2,m=s*(.4+Math.random()*.6);this.spawn(e,t,Math.cos(d)*m,Math.sin(d)*m,o*(.6+Math.random()*.4),n,r,c,l,f)}}update(e,t,i){let s=0;const o=this.data;for(let n=0;n<this.count;n++){const r=this.life[n]-e;if(r<=0)continue;const c=Math.exp(-this.drag[n]*e);let l=this.vx[n]*c+t*this.grav[n]*e,f=this.vy[n]*c+i*this.grav[n]*e;const u=this.x[n]+l*e,d=this.y[n]+f*e;this.x[s]=u,this.y[s]=d,this.vx[s]=l,this.vy[s]=f,this.life[s]=r,this.maxLife[s]=this.maxLife[n],this.drag[s]=this.drag[n],this.grav[s]=this.grav[n],this.size[s]=this.size[n],this.col[s*3]=this.col[n*3],this.col[s*3+1]=this.col[n*3+1],this.col[s*3+2]=this.col[n*3+2];const m=s*bt,g=r/this.maxLife[s];o[m]=u,o[m+1]=d,o[m+2]=this.col[s*3],o[m+3]=this.col[s*3+1],o[m+4]=this.col[s*3+2],o[m+5]=g*g*(3-2*g),o[m+6]=this.size[s],s++,l=f=0}this.count=s}clear(){this.count=0}}function zs(a,e,t,i){const s=a.createShader(e);if(!s)throw new Error("createShader failed");if(a.shaderSource(s,t),a.compileShader(s),!a.getShaderParameter(s,a.COMPILE_STATUS)&&!a.isContextLost()){const o=a.getShaderInfoLog(s);throw a.deleteShader(s),new Error(`${i} shader: ${o}`)}return s}function Z(a,e,t,i,s=[]){const o=a.createProgram();if(!o)throw new Error("createProgram failed");const n=zs(a,a.VERTEX_SHADER,e,i+".vs"),r=zs(a,a.FRAGMENT_SHADER,t,i+".fs");if(a.attachShader(o,n),a.attachShader(o,r),s.forEach((f,u)=>a.bindAttribLocation(o,u,f)),a.linkProgram(o),!a.getProgramParameter(o,a.LINK_STATUS)&&!a.isContextLost())throw new Error(`${i} link: ${a.getProgramInfoLog(o)}`);a.deleteShader(n),a.deleteShader(r);const c={},l=a.getProgramParameter(o,a.ACTIVE_UNIFORMS);for(let f=0;f<l;f++){const u=a.getActiveUniform(o,f);u&&(c[u.name.replace(/\[0\]$/,"")]=a.getUniformLocation(o,u.name))}return{prog:o,u:c}}function Je(a,e,t,i,s=null,o=a.RGBA8,n=a.RGBA){const r=a.createTexture();if(!r)throw new Error("createTexture failed");return a.bindTexture(a.TEXTURE_2D,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,i?a.LINEAR:a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,i?a.LINEAR:a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texImage2D(a.TEXTURE_2D,0,o,e,t,0,n,a.UNSIGNED_BYTE,s),r}function Ae(a,e,t,i,s=1){const o=a.createFramebuffer();if(!o)throw new Error("createFramebuffer failed");a.bindFramebuffer(a.FRAMEBUFFER,o);const n=[],r=[];for(let l=0;l<s;l++){const f=Je(a,e,t,i);a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+l,a.TEXTURE_2D,f,0),n.push(f),r.push(a.COLOR_ATTACHMENT0+l)}a.drawBuffers(r);const c=a.checkFramebufferStatus(a.FRAMEBUFFER);if(c!==a.FRAMEBUFFER_COMPLETE&&!a.isContextLost())throw new Error("framebuffer incomplete: 0x"+c.toString(16));return a.bindFramebuffer(a.FRAMEBUFFER,null),{fb:o,tex:n,w:e,h:t}}function et(a,e){e&&(a.deleteFramebuffer(e.fb),e.tex.forEach(t=>a.deleteTexture(t)))}const _t=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Li=`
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
`,Pa=`#version 300 es
precision highp float;
precision highp int;
${Li}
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
}`,Ba=`#version 300 es
precision highp float;
precision highp int;
${Li}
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
}`,Ua=`#version 300 es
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
}`,Ia=`#version 300 es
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
}`,za=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel; // 1 / source size
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,Va=`#version 300 es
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
}`,Oa=`#version 300 es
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
}`,qa=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function Ha(a,e,t){const i=e*Math.min(t,1-t),s=o=>{const n=(o+a/30)%12;return t-i*Math.max(-1,Math.min(n-3,9-n,1))};return[s(0),s(8),s(4)]}function $a(a){const e=[190,140,40,0][Lt(a)]+St(a)*6-gt(a)*4;return Ha((e+360)%360,.85,.55)}class Ga{constructor(e,t,i,s){h(this,"kind","gl");h(this,"canvas");h(this,"view");h(this,"heatView",!1);h(this,"onLost",null);h(this,"lost",!1);h(this,"gl");h(this,"quad");h(this,"pAnim");h(this,"pScene");h(this,"pPart");h(this,"pDown");h(this,"pBlur");h(this,"pComp");h(this,"stateCur");h(this,"statePrev");h(this,"blueTex");h(this,"black");h(this,"anim");h(this,"animIdx",0);h(this,"scene",null);h(this,"b1",[]);h(this,"b2",[]);h(this,"glow");h(this,"partVao");h(this,"partBuf");h(this,"pack");h(this,"lastType");h(this,"lastWorld",null);h(this,"lastTick",-1);h(this,"needReset",!0);h(this,"particles",new Fi);h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"time",0);h(this,"gw");h(this,"gh");h(this,"fboScale",1);h(this,"levelApplied",-1);h(this,"packMs",0);this.quality=s,this.canvas=e,this.gw=t,this.gh=i,this.view=new jt(t,i);const o=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!o)throw new Error("WebGL 2 unavailable");this.gl=o,e.addEventListener("webglcontextlost",u=>{u.preventDefault(),this.lost=!0,this.onLost?.()}),this.pAnim=Z(o,_t,Pa,"anim",["aPos"]),this.pScene=Z(o,_t,Ba,"scene",["aPos"]),this.pPart=Z(o,Ua,Ia,"particles",["aPos","aCol","aSize"]),this.pDown=Z(o,_t,za,"down",["aPos"]),this.pBlur=Z(o,_t,Va,"blur",["aPos"]),this.pComp=Z(o,_t,Oa,"composite",["aPos"]);const n=o.createVertexArray(),r=o.createBuffer();if(!n||!r)throw new Error("buffer alloc failed");this.quad=n,o.bindVertexArray(n),o.bindBuffer(o.ARRAY_BUFFER,r),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);const c=o.createVertexArray(),l=o.createBuffer();if(!c||!l)throw new Error("buffer alloc failed");this.partVao=c,this.partBuf=l,o.bindVertexArray(c),o.bindBuffer(o.ARRAY_BUFFER,l),o.bufferData(o.ARRAY_BUFFER,this.particles.data.byteLength,o.DYNAMIC_DRAW);const f=bt*4;o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,f,0),o.enableVertexAttribArray(1),o.vertexAttribPointer(1,4,o.FLOAT,!1,f,8),o.enableVertexAttribArray(2),o.vertexAttribPointer(2,1,o.FLOAT,!1,f,24),o.bindVertexArray(null),o.pixelStorei(o.UNPACK_ALIGNMENT,1),this.pack=new Uint8Array(t*i*4),this.lastType=new Uint8Array(t*i),this.stateCur=Je(o,t,i,!1,this.pack),this.statePrev=Je(o,t,i,!1,this.pack),this.blueTex=Je(o,t,i,!1,new Uint8Array(t*i),o.R8,o.RED),this.black=Je(o,1,1,!0,new Uint8Array([0,0,0,255])),this.glow=this.black,this.anim=[Ae(o,t,i,!1,2),Ae(o,t,i,!1,2)]}resize(e,t,i,s=0,o=0,n=0,r=0){this.view.layout(e,t,i,s,o,n,r),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.gl,t=this.quality.level;if(t===this.levelApplied)return;this.levelApplied=t;const i=vt[t],s=this.view,o=s.dpr,n=i.pixelRatio===0?o:Math.min(o,i.pixelRatio),r=Math.max(1,Math.round(s.cssW*n)),c=Math.max(1,Math.round(s.cssH*n));(this.canvas.width!==r||this.canvas.height!==c)&&(this.canvas.width=r,this.canvas.height=c),this.fboScale=n,et(e,this.scene),this.b1.forEach(u=>et(e,u)),this.b2.forEach(u=>et(e,u)),this.scene=Ae(e,r,c,!0,2);const l=Math.max(1,Math.round(r/4)),f=Math.max(1,Math.round(c/4));this.b1=[Ae(e,l,f,!0),Ae(e,l,f,!0)],this.b2=i.bloomLevels>1?[Ae(e,Math.max(1,l>>1),Math.max(1,f>>1),!0),Ae(e,Math.max(1,l>>1),Math.max(1,f>>1),!0)]:[],this.glow=this.black,this.particles.cap=i.particles}setTouch(e,t,i){this.touch.x=e,this.touch.y=t,this.touch.on=i}upload(e,t){const i=performance.now(),{type:s,energy:o,gene:n,temp:r,blue:c}=e,l=this.pack,f=this.lastType,u=this.particles,d=e.w,m=!t&&u.count<u.cap;for(let v=0;v<e.n;v++){const x=s[v],y=v<<2;l[y]=x,l[y+1]=o[v],l[y+2]=n[v];const R=r[v];l[y+3]=R<=0?0:R>=1?255:R*255|0;const w=f[v];if(m&&x!==w)this.events(v%d,v/d|0,w,x,n[v],R,c[v]);else if(m&&x===p.HEATER&&Math.random()<.004){const A=v%d,E=v/d|0;u.spawn(A+Math.random(),E+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.6,1,.45,.15,.55,-6,.8)}f[v]=x}const g=this.gl,b=this.statePrev;this.statePrev=this.stateCur,this.stateCur=b,g.bindTexture(g.TEXTURE_2D,this.stateCur),g.texSubImage2D(g.TEXTURE_2D,0,0,0,this.gw,this.gh,g.RGBA,g.UNSIGNED_BYTE,l),t&&(g.bindTexture(g.TEXTURE_2D,this.statePrev),g.texSubImage2D(g.TEXTURE_2D,0,0,0,this.gw,this.gh,g.RGBA,g.UNSIGNED_BYTE,l)),g.bindTexture(g.TEXTURE_2D,this.blueTex),g.texSubImage2D(g.TEXTURE_2D,0,0,0,this.gw,this.gh,g.RED,g.UNSIGNED_BYTE,c),this.packMs=this.packMs*.9+(performance.now()-i)*.1}events(e,t,i,s,o,n,r){const c=this.particles,l=e+.5,f=t+.5,u=Math.random();if(s===p.CRYSTAL&&i===p.FEED){if(u<.3){const d=qa[o&3];c.burst(l,f,1,3,.7,d[0]*1.2,d[1]*1.2,d[2]*1.2,.35)}}else if(s===p.MESH&&r===p.MESH&&i!==p.MESH)u<.6&&c.burst(l,f,2,5,.6,.75,.6,1.4,.4);else if(s===p.REPLICATOR&&i===p.FEED){if(u<.35){const d=$a(o);c.burst(l,f,1,2.5,.9,d[0]*1.3,d[1]*1.3,d[2]*1.3,.45)}}else i===p.MESH&&s===p.FEED&&n>.7?u<.7&&c.burst(l,f,2,7,1,1.2,.5,.12,.45,-5):i===p.CRYSTAL&&s===p.FEED?u<.3&&c.burst(l,f,1,2,.8,.5,.75,1,.4,-3):s===p.EMPTY&&(i===p.MESH||i===p.CRYSTAL||i===p.WALL)&&u<.25&&c.burst(l,f,1,6,.5,.6,.65,.9,.3,4)}fullscreen(){const e=this.gl;e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,i){const s=this.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,t),i&&s.uniform1i(i,e)}draw(e,t,i){const s=this.gl;if(this.lost||s.isContextLost())return;this.applyQuality();const o=this.scene,n=Math.min(Math.max(i,0),100)/1e3;this.time=(this.time+n)%3600;const r=this.needReset||e!==this.lastWorld||e.tick<this.lastTick||e.tick-this.lastTick>16;this.needReset=!1,r&&this.particles.clear(),this.lastWorld=e,this.lastTick=e.tick,this.upload(e,r);const c=this.anim[this.animIdx],l=this.anim[this.animIdx^1];this.animIdx^=1,s.disable(s.BLEND),s.bindFramebuffer(s.FRAMEBUFFER,l.fb),s.viewport(0,0,this.gw,this.gh);let f=this.pAnim;s.useProgram(f.prog),this.bindTex(0,this.stateCur,f.u.uCur),this.bindTex(1,this.statePrev,f.u.uPrev),this.bindTex(2,this.blueTex,f.u.uBlue),this.bindTex(3,c.tex[0],f.u.uAnimA),this.bindTex(4,c.tex[1],f.u.uAnimB),s.uniform1f(f.u.uDt,n),s.uniform1f(f.u.uReset,r?1:0),s.uniform2i(f.u.uGrid,this.gw,this.gh),this.fullscreen();const u=this.fboScale,d=this.view.rect;s.bindFramebuffer(s.FRAMEBUFFER,o.fb),s.viewport(0,0,o.w,o.h),f=this.pScene,s.useProgram(f.prog),this.bindTex(0,l.tex[0],f.u.uAnimA),this.bindTex(1,l.tex[1],f.u.uAnimB),this.bindTex(2,this.glow,f.u.uGlow),s.uniform2i(f.u.uGrid,this.gw,this.gh),s.uniform2f(f.u.uRes,o.w,o.h),s.uniform3f(f.u.uView,d.x*u,d.y*u,d.scale*u),s.uniform1f(f.u.uTime,this.time);const m=this.touch;m.s+=((m.on?1:0)-m.s)*(1-Math.exp(-n*(m.on?14:4))),s.uniform4f(f.u.uTouch,m.x,m.y,m.s,0),s.uniform1f(f.u.uHeatView,this.heatView?1:0),s.uniform1f(f.u.uDetail,vt[this.quality.level].detail),this.fullscreen();const g=this.particles;g.update(n,e.params.gx*20,e.params.gy*20),g.count>0&&(s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE),f=this.pPart,s.useProgram(f.prog),s.uniform2f(f.u.uRes,o.w,o.h),s.uniform3f(f.u.uView,d.x*u,d.y*u,d.scale*u),s.bindVertexArray(this.partVao),s.bindBuffer(s.ARRAY_BUFFER,this.partBuf),s.bufferSubData(s.ARRAY_BUFFER,0,g.data,0,g.count*bt),s.drawArrays(s.POINTS,0,g.count),s.disable(s.BLEND));const b=(y,R,w,A)=>{s.bindFramebuffer(s.FRAMEBUFFER,A.fb),s.viewport(0,0,A.w,A.h);const E=this.pDown;s.useProgram(E.prog),this.bindTex(0,y,E.u.uSrc),s.uniform2f(E.u.uTexel,1/R,1/w),this.fullscreen()},v=y=>{const R=this.pBlur;s.useProgram(R.prog),s.bindFramebuffer(s.FRAMEBUFFER,y[1].fb),s.viewport(0,0,y[1].w,y[1].h),this.bindTex(0,y[0].tex[0],R.u.uSrc),s.uniform2f(R.u.uDir,1/y[0].w,0),this.fullscreen(),s.bindFramebuffer(s.FRAMEBUFFER,y[0].fb),this.bindTex(0,y[1].tex[0],R.u.uSrc),s.uniform2f(R.u.uDir,0,1/y[0].h),this.fullscreen()};b(o.tex[1],o.w,o.h,this.b1[0]),v(this.b1);const x=this.b2.length===2;x&&(b(this.b1[0].tex[0],this.b1[0].w,this.b1[0].h,this.b2[0]),v(this.b2)),s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,this.canvas.width,this.canvas.height),f=this.pComp,s.useProgram(f.prog),this.bindTex(0,o.tex[0],f.u.uScene),this.bindTex(1,this.b1[0].tex[0],f.u.uBloom1),this.bindTex(2,x?this.b2[0].tex[0]:this.black,f.u.uBloom2),s.uniform1f(f.u.uBloom2On,x?1:0),s.uniform1f(f.u.uBloomGain,1),s.uniform2f(f.u.uRes,this.canvas.width,this.canvas.height),this.fullscreen(),this.glow=x?this.b2[0].tex[0]:this.b1[0].tex[0]}snap(){this.needReset=!0}stats(){return{renderer:"gl",quality:vt[this.quality.level].name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],particles:this.particles.count,packMs:Math.round(this.packMs*1e3)/1e3,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const Ci=1,Di=2,ls=5,Vs=6e3,Ya=7,Xa=3,Wa=3.2,ss=(()=>{const a=[];for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++){if(t===0&&e===0)continue;const i=t*t+e*e;i<=10&&a.push([t,e,i])}return a.sort((e,t)=>e[2]-t[2]||Math.abs(e[0]*e[1])-Math.abs(t[0]*t[1])||e[1]-t[1]||e[0]-t[0]),a.map(([e,t])=>[e,t])})();function Os(a){let e=a+2654435769|0;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)&255}class ja{constructor(e,t){h(this,"ox");h(this,"oy");h(this,"grow");h(this,"seed");h(this,"prevType");h(this,"events",new Int32Array(Vs*ls));h(this,"eventCount",0);h(this,"moves",0);h(this,"births",0);h(this,"deaths",0);h(this,"pOx");h(this,"pOy");h(this,"pGrow");h(this,"pSeed");h(this,"dep");h(this,"frame",0);h(this,"started",!1);this.w=e,this.h=t;const i=e*t;this.ox=new Float32Array(i),this.oy=new Float32Array(i),this.grow=new Float32Array(i),this.seed=new Uint8Array(i),this.prevType=new Uint8Array(i),this.pOx=new Float32Array(i),this.pOy=new Float32Array(i),this.pGrow=new Float32Array(i),this.pSeed=new Uint8Array(i),this.dep=new Int32Array(i)}reset(e){const t=e.n;this.prevType.set(e.type),this.ox.fill(0),this.oy.fill(0),this.grow.fill(1);for(let i=0;i<t;i++)this.seed[i]=Os(i);this.dep.fill(0),this.eventCount=0,this.started=!0}emit(e,t,i,s){if(this.eventCount>=Vs)return;const o=this.eventCount++*ls,n=this.events;n[o]=e,n[o+1]=t%this.w,n[o+2]=t/this.w|0,n[o+3]=i,n[o+4]=s}update(e,t,i=!1){if(i||!this.started){this.reset(e);return}const s=this.w,o=this.h,n=e.n,r=e.type,c=this.prevType,l=this.dep,f=++this.frame;this.eventCount=0,this.moves=this.births=this.deaths=0,this.pOx.set(this.ox),this.pOy.set(this.oy),this.pGrow.set(this.grow),this.pSeed.set(this.seed);for(let v=0;v<n;v++){const x=c[v];x!==p.EMPTY&&r[v]!==x&&(l[v]=f)}for(let v=0;v<n;v++){const x=r[v],y=c[v];if(x===y||x===p.EMPTY)continue;const R=v%s,w=v/s|0;let A=-1;for(let E=0;E<ss.length;E++){const S=R+ss[E][0],k=w+ss[E][1];if(S<0||k<0||S>=s||k>=o)continue;const T=k*s+S;if(l[T]===f&&c[T]===x){A=T;break}}if(A>=0){l[A]=-f;let E=this.pOx[A]+(A%s-R),S=this.pOy[A]+((A/s|0)-w);Math.hypot(E,S)>Xa&&(E=S=0),this.ox[v]=E,this.oy[v]=S,this.grow[v]=this.pGrow[A],this.seed[v]=this.pSeed[A],this.moves++}else this.ox[v]=0,this.oy[v]=0,this.grow[v]=0,this.seed[v]=Os(v+e.tick*7919),this.births++,this.emit(Ci,v,x,y)}for(let v=0;v<n;v++)l[v]===f&&r[v]===p.EMPTY&&(this.deaths++,this.emit(Di,v,c[v],p.EMPTY),this.ox[v]=this.oy[v]=0);const u=Math.exp(-22*Math.max(0,Math.min(t,.1))),d=Wa*Math.max(0,Math.min(t,.1)),m=this.ox,g=this.oy,b=this.grow;for(let v=0;v<n;v++){if(r[v]===p.EMPTY){(m[v]!==0||g[v]!==0)&&(m[v]=g[v]=0);continue}let x=m[v],y=g[v];(x!==0||y!==0)&&(x*=u,y*=u,x*x+y*y<1e-5&&(x=y=0),m[v]=x,g[v]=y),b[v]<1&&(b[v]=Math.min(1,b[v]+d))}c.set(r)}}function Ka(a,e,t){const i=a.w,s=a.h,o=t*i+e,n=a.type[o];let r=0;if(n===p.WALL)for(let c=0;c<8;c++){const l=e+Le[c],f=t+Ce[c];l>=0&&f>=0&&l<i&&f<s&&a.type[f*i+l]===p.WALL&&(r|=1<<c)}else if(n===p.MESH)for(let c=0;c<8;c+=2){const l=e+Le[c],f=t+Ce[c];if(l<0||f<0||l>=i||f>=s)continue;const u=a.type[f*i+l];(u===p.MESH||u===p.WALL)&&(r|=1<<c)}else if(n===p.CRYSTAL){const c=a.gene[o]&3,l=wi[c];for(let f=0;f<l.length;f++){const u=l[f],d=e+Le[u],m=t+Ce[u];if(d<0||m<0||d>=i||m>=s)continue;const g=m*i+d;a.type[g]===p.CRYSTAL&&(a.gene[g]&3)===c&&(r|=1<<u)}}else if(n===p.REPLICATOR||n===p.HEATER){const c=a.gene[o];for(let l=0;l<8;l++){const f=e+Le[l],u=t+Ce[l];if(f<0||u<0||f>=i||u>=s)continue;const d=u*i+f;a.type[d]===n&&(n===p.HEATER||a.gene[d]===c)&&(r|=1<<l)}}else if(n===p.EMPTY&&a.blue[o]===p.MESH)for(let c=0;c<8;c+=2){const l=e+Le[c],f=t+Ce[c];if(l<0||f<0||l>=i||f>=s)continue;const u=f*i+l;(a.blue[u]===p.MESH||a.type[u]===p.MESH)&&(r|=1<<c)}return r}const vs=`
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
`,Et=`#version 300 es
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Qa=`#version 300 es
precision highp float;
${vs}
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
}`,Za=`#version 300 es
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
}`,Ja=`#version 300 es
precision highp float;
${vs}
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
}`,qs=`#version 300 es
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
}`,eo=`#version 300 es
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
}`,to=`#version 300 es
precision mediump float;
in vec4 vCol;
out vec4 o;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  o = vec4(vCol.rgb * exp(-r2 * 4.0) * vCol.a * 0.55, 0.0);
}`,so=`#version 300 es
precision mediump float;
uniform vec4 uColor;
out vec4 o;
void main() { o = uColor; }`,io=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel;
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,ao=`#version 300 es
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
}`,oo=`#version 300 es
precision highp float;
${vs}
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
}`,hs=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:300,detail:0,trails:!1,distort:!1,shadows:!1},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:900,detail:.6,trails:!0,distort:!1,shadows:!0},{name:"High",pixelRatio:2,bloomLevels:2,particles:1800,detail:1,trails:!0,distort:!0,shadows:!0},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:2600,detail:1,trails:!0,distort:!0,shadows:!0}],Qe=20,no=3e3,Hs=260,ro=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function co(a,e,t){const i=e*Math.min(t,1-t),s=o=>{const n=(o+a/30)%12;return t-i*Math.max(-1,Math.min(n-3,9-n,1))};return[s(0),s(8),s(4)]}function $s(a){const e=[190,140,40,0][Lt(a)]+St(a)*6-gt(a)*4;return co((e+360)%360,.85,.55)}const lo=[0,255,170,235,235,210,220,0];class ho{constructor(e,t,i,s){h(this,"kind","living");h(this,"canvas");h(this,"view");h(this,"heatView",!1);h(this,"onLost",null);h(this,"onRestored",null);h(this,"lost",!1);h(this,"restores",0);h(this,"s");h(this,"gw");h(this,"gh");h(this,"tracker");h(this,"inst");h(this,"f32");h(this,"u8");h(this,"i8");h(this,"fieldData");h(this,"count",0);h(this,"particles",new Fi(no));h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"time",0);h(this,"lastWorld",null);h(this,"lastTick",-1);h(this,"needReset",!0);h(this,"levelApplied",-1);h(this,"fboScale",1);h(this,"trailClear",!0);h(this,"ticksPerFrame",1);h(this,"totals",{moves:0,births:0,deaths:0,resets:0,frames:0});h(this,"packMs",0);h(this,"skip",0);h(this,"trackMs",0);this.quality=s,this.canvas=e,this.gw=t,this.gh=i,this.view=new jt(t,i);const o=t*i;this.tracker=new ja(t,i),this.inst=new ArrayBuffer(o*Qe),this.f32=new Float32Array(this.inst),this.u8=new Uint8Array(this.inst),this.i8=new Int8Array(this.inst),this.fieldData=new Uint8Array(o*2);const n=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!n)throw new Error("WebGL 2 unavailable");this.initGL(n),e.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(n),this.lost=!1,this.restores++,this.levelApplied=-1,this.needReset=!0,this.onRestored?.()}catch(r){console.warn("v3 renderer could not rebuild after context restore",r)}})}initGL(e){const t=(d,m)=>{if(!d)throw new Error(m+" alloc failed");return d},i=t(e.createVertexArray(),"vao");e.bindVertexArray(i);const s=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const o=t(e.createVertexArray(),"vao");e.bindVertexArray(o);const n=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const r=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,this.inst.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,Qe,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!1,Qe,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!1,Qe,12),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,2,e.BYTE,!0,Qe,16),e.vertexAttribDivisor(4,1);const c=t(e.createVertexArray(),"vao");e.bindVertexArray(c);const l=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,this.particles.data.byteLength,e.DYNAMIC_DRAW);const f=bt*4;e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,f,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,f,8),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,f,24),e.bindVertexArray(null),e.pixelStorei(e.UNPACK_ALIGNMENT,1);const u=Je(e,1,1,!0,new Uint8Array([0,0,0,255]));this.s={gl:e,quad:i,bodyVao:o,bodyBuf:r,partVao:c,partBuf:l,pBg:Z(e,Et,Qa,"v3.background"),pBody:Z(e,Za,Ja,"v3.body"),pPart:Z(e,qs,eo,"v3.particles"),pTrail:Z(e,qs,to,"v3.trail"),pSolid:Z(e,Et,so,"v3.solid"),pDown:Z(e,Et,io,"v3.down"),pBlur:Z(e,Et,ao,"v3.blur"),pComp:Z(e,Et,oo,"v3.composite"),field:Je(e,this.gw,this.gh,!0,this.fieldData,e.RG8,e.RG),black:u,scene:null,b1:[],b2:[],trail:null,glow:u}}get level(){return hs[this.quality.level]}resize(e,t,i,s=0,o=0,n=0,r=0){this.view.layout(e,t,i,s,o,n,r),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.quality.level;if(e===this.levelApplied)return;this.levelApplied=e;const t=this.s,i=t.gl,s=hs[e],o=this.view,n=s.pixelRatio===0?o.dpr:Math.min(o.dpr,s.pixelRatio),r=Math.max(1,Math.round(o.cssW*n)),c=Math.max(1,Math.round(o.cssH*n));(this.canvas.width!==r||this.canvas.height!==c)&&(this.canvas.width=r,this.canvas.height=c),this.fboScale=n,et(i,t.scene),t.b1.forEach(u=>et(i,u)),t.b2.forEach(u=>et(i,u)),et(i,t.trail),t.scene=Ae(i,r,c,!0,2);const l=Math.max(1,Math.round(r/4)),f=Math.max(1,Math.round(c/4));t.b1=[Ae(i,l,f,!0),Ae(i,l,f,!0)],t.b2=s.bloomLevels>1?[Ae(i,Math.max(1,l>>1),Math.max(1,f>>1),!0),Ae(i,Math.max(1,l>>1),Math.max(1,f>>1),!0)]:[],t.trail=s.trails?Ae(i,Math.max(1,r>>1),Math.max(1,c>>1),!0):null,this.trailClear=!0,t.glow=t.black,this.particles.cap=s.particles}setTouch(e,t,i){this.touch.x=e,this.touch.y=t,this.touch.on=i}pack(e){const t=performance.now(),{type:i,energy:s,gene:o,temp:n,blue:r}=e,c=e.w,l=this.tracker,f=this.f32,u=this.u8,d=this.i8,m=this.fieldData,g=this.particles,b=g.count<g.cap;let v=0;for(let x=0;x<e.n;x++){const y=i[x],R=n[x],w=R<=0?0:R>=1?255:R*255|0;m[x*2+1]=w;const A=y===p.EMPTY&&r[x]===p.MESH;if(y===p.EMPTY&&!A){m[x*2]=0;continue}const E=A?Ya:y;m[x*2]=lo[E];const S=x%c,k=x/c|0,T=l.ox[x],_=l.oy[x],L=v*5;f[L]=S+.5+T,f[L+1]=k+.5+_;const P=v*Qe;u[P+8]=E,u[P+9]=s[x],u[P+10]=o[x],u[P+11]=w,u[P+12]=Ka(e,S,k),u[P+13]=l.seed[x],u[P+14]=A?255:l.grow[x]*255|0,u[P+15]=0;const F=T*42,D=_*42;d[P+16]=F>127?127:F<-127?-127:F|0,d[P+17]=D>127?127:D<-127?-127:D|0,v++,b&&y===p.HEATER&&Math.random()<.006&&g.spawn(S+Math.random(),k+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.7,1.3,.5,.15,.5,-6,.8)}this.count=v,this.packMs=this.packMs*.9+(performance.now()-t)*.1}events(e){const t=this.tracker,i=this.particles,s=t.eventCount;if(s===0||i.count>=i.cap)return;const o=s>Hs?Hs/s:1,n=t.events,r=e.w;for(let c=0;c<s;c++){if(o<1&&Math.random()>o)continue;const l=c*ls,f=n[l],u=n[l+1],d=n[l+2],m=n[l+3],g=n[l+4],b=u+.5,v=d+.5,x=d*r+u;if(f===Ci)if(m===p.CRYSTAL&&g===p.FEED){const y=ro[e.gene[x]&3];i.burst(b,v,2,2.6,.55,y[0]*1.5,y[1]*1.5,y[2]*1.5,.32)}else if(m===p.MESH&&e.blue[x]===p.MESH&&g===p.EMPTY)for(let y=0;y<4;y++){const R=Math.random()*Math.PI*2,w=1.3+Math.random()*.6;i.spawn(b+Math.cos(R)*w,v+Math.sin(R)*w,-Math.cos(R)*w*3.2,-Math.sin(R)*w*3.2,.32,.9,.75,1.7,.36,0,.6)}else if(m===p.REPLICATOR&&g===p.FEED){const y=$s(e.gene[x]);i.burst(b,v,2,2.2,.8,y[0]*1.4,y[1]*1.4,y[2]*1.4,.38)}else m===p.FEED&&g===p.MESH?(i.burst(b,v,3,6,1,1.4,.55,.14,.42,-5),i.burst(b,v,1,4,.7,.6,.45,1,.3,6)):m===p.FEED&&g===p.CRYSTAL?i.burst(b,v,2,2.5,.8,.55,.85,1.2,.3,4):g===p.EMPTY&&this.ticksPerFrame<=2&&Math.random()<.35&&i.burst(b,v,1,1.2,.35,.7,.75,.95,.3);else if(f===Di)if(m===p.FEED)for(let y=0;y<8;y+=2){const R=u+(y===0?1:y===4?-1:0),w=d+(y===2?1:y===6?-1:0);if(R<0||w<0||R>=r||w>=e.h)continue;if(e.type[w*r+R]===p.MESH){i.spawn(b,v,(R-u)*5,(w-d)*5,.28,.95,.75,1.3,.32,0,.5);break}}else if(m===p.MESH||m===p.CRYSTAL||m===p.WALL){const y=m===p.MESH?[.6,.48,1.1]:m===p.CRYSTAL?[.5,.9,1.2]:[.45,.5,.62];i.burst(b,v,3,5,.9,y[0],y[1],y[2],.34,7)}else if(m===p.REPLICATOR){const y=$s(e.gene[x]);i.burst(b,v,1,1.5,1.1,y[0]*.6,y[1]*.6,y[2]*.6,.4,-1)}else m===p.HEATER&&i.burst(b,v,3,4,.8,1.4,.5,.15,.4,-4);if(i.count>=i.cap)break}}fullscreen(){const e=this.s.gl;e.bindVertexArray(this.s.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,i){const s=this.s.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,t),i&&s.uniform1i(i,e)}draw(e,t,i){const s=this.s,o=s.gl;if(this.lost||o.isContextLost())return;this.applyQuality();const n=s.scene,r=this.level,c=Math.min(Math.max(i,0),100)/1e3;this.time=(this.time+c)%3600;const l=e.tick-this.lastTick,f=this.needReset||e!==this.lastWorld||l<0||l>48;this.ticksPerFrame=l>0&&!f?l:this.ticksPerFrame,this.needReset=!1,f&&(this.particles.clear(),this.trailClear=!0),this.lastWorld=e,this.lastTick=e.tick;const u=performance.now();this.tracker.update(e,c,f);const d=this.totals;d.frames++,f?d.resets++:(d.moves+=this.tracker.moves,d.births+=this.tracker.births,d.deaths+=this.tracker.deaths),f||this.events(e),this.trackMs=this.trackMs*.9+(performance.now()-u)*.1,this.pack(e),this.particles.update(c,e.params.gx*20,e.params.gy*20),o.bindTexture(o.TEXTURE_2D,s.field),o.texSubImage2D(o.TEXTURE_2D,0,0,0,this.gw,this.gh,o.RG,o.UNSIGNED_BYTE,this.fieldData),o.bindBuffer(o.ARRAY_BUFFER,s.bodyBuf),o.bufferSubData(o.ARRAY_BUFFER,0,this.u8,0,this.count*Qe);const m=this.particles;m.count>0&&(o.bindBuffer(o.ARRAY_BUFFER,s.partBuf),o.bufferSubData(o.ARRAY_BUFFER,0,m.data,0,m.count*bt));const g=this.fboScale,b=this.view.rect,v=b.x*g,x=b.y*g,y=b.scale*g,R=this.touch;R.s+=((R.on?1:0)-R.s)*(1-Math.exp(-c*(R.on?14:4))),o.disable(o.BLEND),o.bindFramebuffer(o.FRAMEBUFFER,n.fb),o.viewport(0,0,n.w,n.h);let w=s.pBg;o.useProgram(w.prog),o.uniform2f(w.u.uRes,n.w,n.h),o.uniform3f(w.u.uView,v,x,y),o.uniform2f(w.u.uGrid,this.gw,this.gh),this.bindTex(0,s.field,w.u.uField),this.bindTex(1,s.glow,w.u.uGlow),o.uniform1f(w.u.uTime,this.time),o.uniform4f(w.u.uTouch,R.x,R.y,R.s,0),o.uniform1f(w.u.uShadows,r.shadows?1:0),o.uniform1f(w.u.uDetail,r.detail),this.fullscreen(),this.count>0&&!(this.skip&1)&&(o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),w=s.pBody,o.useProgram(w.prog),o.uniform2f(w.u.uRes,n.w,n.h),o.uniform3f(w.u.uView,v,x,y),o.uniform1f(w.u.uScale,y),o.uniform1f(w.u.uTime,this.time),this.bindTex(0,s.glow,w.u.uGlow),o.uniform4f(w.u.uTouch,R.x,R.y,R.s,0),o.uniform1f(w.u.uDetail,r.detail),o.uniform1f(w.u.uHeatView,this.heatView?1:0),o.bindVertexArray(s.bodyVao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,this.count)),m.count>0&&!(this.skip&2)&&(o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),w=s.pPart,o.useProgram(w.prog),o.uniform2f(w.u.uRes,n.w,n.h),o.uniform3f(w.u.uView,v,x,y),o.uniform1f(w.u.uSizeK,2.4),o.bindVertexArray(s.partVao),o.drawArrays(o.POINTS,0,m.count));const A=s.trail;if(A){o.bindFramebuffer(o.FRAMEBUFFER,A.fb),o.viewport(0,0,A.w,A.h),this.trailClear&&(o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),this.trailClear=!1),o.enable(o.BLEND),w=s.pSolid,o.useProgram(w.prog);const L=1-Math.pow(1-.16,c*60);if(o.blendFunc(o.ZERO,o.ONE_MINUS_SRC_ALPHA),o.uniform4f(w.u.uColor,0,0,0,Math.min(1,Math.max(.02,L))),this.fullscreen(),o.blendEquation(o.FUNC_REVERSE_SUBTRACT),o.blendFunc(o.ONE,o.ONE),o.uniform4f(w.u.uColor,1.5/255,1.5/255,1.5/255,0),this.fullscreen(),o.blendEquation(o.FUNC_ADD),m.count>0){w=s.pTrail,o.useProgram(w.prog),o.uniform2f(w.u.uRes,A.w,A.h);const P=A.w/n.w;o.uniform3f(w.u.uView,v*P,x*P,y*P),o.uniform1f(w.u.uSizeK,2),o.bindVertexArray(s.partVao),o.drawArrays(o.POINTS,0,m.count)}}o.disable(o.BLEND);const E=(_,L,P,F)=>{o.bindFramebuffer(o.FRAMEBUFFER,F.fb),o.viewport(0,0,F.w,F.h);const D=s.pDown;o.useProgram(D.prog),this.bindTex(0,_,D.u.uSrc),o.uniform2f(D.u.uTexel,1/L,1/P),this.fullscreen()},S=_=>{const L=s.pBlur;o.useProgram(L.prog),o.bindFramebuffer(o.FRAMEBUFFER,_[1].fb),o.viewport(0,0,_[1].w,_[1].h),this.bindTex(0,_[0].tex[0],L.u.uSrc),o.uniform2f(L.u.uDir,1/_[0].w,0),this.fullscreen(),o.bindFramebuffer(o.FRAMEBUFFER,_[0].fb),this.bindTex(0,_[1].tex[0],L.u.uSrc),o.uniform2f(L.u.uDir,0,1/_[0].h),this.fullscreen()};E(n.tex[1],n.w,n.h,s.b1[0]),S(s.b1);const k=s.b2.length===2;k&&(E(s.b1[0].tex[0],s.b1[0].w,s.b1[0].h,s.b2[0]),S(s.b2)),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,this.canvas.width,this.canvas.height),w=s.pComp,o.useProgram(w.prog),this.bindTex(0,n.tex[0],w.u.uScene),this.bindTex(1,s.b1[0].tex[0],w.u.uBloom1),this.bindTex(2,k?s.b2[0].tex[0]:s.black,w.u.uBloom2),this.bindTex(3,A?A.tex[0]:s.black,w.u.uTrail),this.bindTex(4,s.field,w.u.uField),o.uniform1f(w.u.uBloom2On,k?1:0),o.uniform1f(w.u.uTrailOn,A?1:0),o.uniform1f(w.u.uDistort,r.distort?1:0),o.uniform2f(w.u.uRes,this.canvas.width,this.canvas.height);const T=this.canvas.width/n.w;o.uniform3f(w.u.uView,v*T,x*T,y*T),o.uniform2f(w.u.uGrid,this.gw,this.gh),o.uniform1f(w.u.uTime,this.time),this.fullscreen(),s.glow=k?s.b2[0].tex[0]:s.b1[0].tex[0]}snap(){this.needReset=!0}stats(){const e=this.level;return{renderer:"living",engine:"v3",quality:e.name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],bodies:this.count,particles:this.particles.count,moves:this.tracker.moves,births:this.tracker.births,deaths:this.tracker.deaths,ticksPerFrame:this.ticksPerFrame,totals:{...this.totals},packMs:Math.round(this.packMs*1e3)/1e3,trackMs:Math.round(this.trackMs*1e3)/1e3,trails:e.trails,distort:e.distort,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.s.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const zt=()=>{const a=new Float32Array(16);return a[0]=a[5]=a[10]=a[15]=1,a};function fo(a,e,t){for(let i=0;i<4;i++){const s=t[i*4],o=t[i*4+1],n=t[i*4+2],r=t[i*4+3];a[i*4]=e[0]*s+e[4]*o+e[8]*n+e[12]*r,a[i*4+1]=e[1]*s+e[5]*o+e[9]*n+e[13]*r,a[i*4+2]=e[2]*s+e[6]*o+e[10]*n+e[14]*r,a[i*4+3]=e[3]*s+e[7]*o+e[11]*n+e[15]*r}return a}function uo(a,e,t,i,s,o=0,n=0){const r=1/Math.tan(e/2);return a.fill(0),a[0]=r/t,a[5]=r,a[8]=-o,a[9]=-n,a[10]=(s+i)/(i-s),a[11]=-1,a[14]=2*s*i/(i-s),a}function mo(a,e,t,i,s,o,n,r=0,c=1,l=0){let f=e-s,u=t-o,d=i-n,m=Math.hypot(f,u,d)||1;f/=m,u/=m,d/=m;let g=c*d-l*u,b=l*f-r*d,v=r*u-c*f;m=Math.hypot(g,b,v)||1,g/=m,b/=m,v/=m;const x=u*v-d*b,y=d*g-f*v,R=f*b-u*g;return a[0]=g,a[1]=x,a[2]=f,a[3]=0,a[4]=b,a[5]=y,a[6]=u,a[7]=0,a[8]=v,a[9]=R,a[10]=d,a[11]=0,a[12]=-(g*e+b*t+v*i),a[13]=-(x*e+y*t+R*i),a[14]=-(f*e+u*t+d*i),a[15]=1,a}function po(a,e){const t=e[0],i=e[1],s=e[2],o=e[3],n=e[4],r=e[5],c=e[6],l=e[7],f=e[8],u=e[9],d=e[10],m=e[11],g=e[12],b=e[13],v=e[14],x=e[15],y=t*r-i*n,R=t*c-s*n,w=t*l-o*n,A=i*c-s*r,E=i*l-o*r,S=s*l-o*c,k=f*b-u*g,T=f*v-d*g,_=f*x-m*g,L=u*v-d*b,P=u*x-m*b,F=d*x-m*v;let D=y*F-R*P+w*L+A*_-E*T+S*k;return D?(D=1/D,a[0]=(r*F-c*P+l*L)*D,a[1]=(s*P-i*F-o*L)*D,a[2]=(b*S-v*E+x*A)*D,a[3]=(d*E-u*S-m*A)*D,a[4]=(c*_-n*F-l*T)*D,a[5]=(t*F-s*_+o*T)*D,a[6]=(v*w-g*S-x*R)*D,a[7]=(f*S-d*w+m*R)*D,a[8]=(n*P-r*_+l*k)*D,a[9]=(i*_-t*P-o*k)*D,a[10]=(g*E-b*w+x*y)*D,a[11]=(u*w-f*E-m*y)*D,a[12]=(r*T-n*L-c*k)*D,a[13]=(t*L-i*T+s*k)*D,a[14]=(b*R-g*A-v*y)*D,a[15]=(f*A-u*R+d*y)*D,a):null}const fs=(a,e,t)=>a<e?e:a>t?t:a,vo=(a,e,t)=>{const i=fs((t-a)/(e-a),0,1);return i*i*(3-2*i)},Gs=1.2;class go extends jt{constructor(){super(...arguments);h(this,"proj",zt());h(this,"viewM",zt());h(this,"viewProj",zt());h(this,"inv",zt());h(this,"eye",[0,0,1]);h(this,"fovy",34*Math.PI/180);h(this,"basePitch",.2);h(this,"macroPitch",.58);h(this,"orbit",{yaw:0,pitch:0});h(this,"vista",0);h(this,"near",1);h(this,"far",2e3)}update(){const t=this.fit,i=this.camera,s=t.scale*i.zoom*(1-.28*this.vista),o=Math.tan(this.fovy/2),n=this.cssH/(s*2*o),r=fs(this.basePitch+this.macroPitch*vo(1,6,i.zoom)+this.orbit.pitch,-.2,1.2),c=fs(this.orbit.yaw,-.9,.9),l=i.cx,f=-i.cy,u=Gs,d=l+n*Math.sin(c)*Math.cos(r),m=f+n*Math.sin(r),g=u+n*Math.cos(r)*Math.cos(c);this.eye=[d,m,g];const b=t.x+t.w/2,v=t.y+t.h/2,x=b/this.cssW*2-1,y=1-v/this.cssH*2-.18*this.vista;this.near=Math.max(.5,n*.05),this.far=n*4+400,uo(this.proj,this.fovy,this.cssW/this.cssH,this.near,this.far,x,y),mo(this.viewM,d,m,g,l,f,u),fo(this.viewProj,this.proj,this.viewM),po(this.inv,this.viewProj)}toGrid(t,i){this.update();const s=t/this.cssW*2-1,o=1-i/this.cssH*2,n=Ys(this.inv,s,o,-1),r=Ys(this.inv,s,o,1),c=r[2]-n[2],l=Math.abs(c)<1e-9?0:(Gs-n[2])/c,f=n[0]+(r[0]-n[0])*l,u=n[1]+(r[1]-n[1])*l;return{x:f,y:-u}}toCell(t,i){const s=this.toGrid(t,i),o=Math.floor(s.x),n=Math.floor(s.y);return o<0||n<0||o>=this.gw||n>=this.gh?null:{x:o,y:n}}project(t,i,s){const o=this.viewProj,n=o[0]*t+o[4]*i+o[8]*s+o[12],r=o[1]*t+o[5]*i+o[9]*s+o[13],c=o[3]*t+o[7]*i+o[11]*s+o[15];return{x:(n/c+1)/2*this.cssW,y:(1-r/c)/2*this.cssH}}}function Ys(a,e,t,i){const s=a[0]*e+a[4]*t+a[8]*i+a[12],o=a[1]*e+a[5]*t+a[9]*i+a[13],n=a[2]*e+a[6]*t+a[10]*i+a[14],r=a[3]*e+a[7]*t+a[11]*i+a[15];return[s/r,o/r,n/r]}const Yt=1,gs=2,xt=new Uint8Array(8);xt[p.MESH]=1;xt[p.CRYSTAL]=1;xt[p.REPLICATOR]=1;xt[p.WALL]=1;class bo{constructor(e,t,i=600){h(this,"n");h(this,"presence");h(this,"visMat");h(this,"prevType");h(this,"field");h(this,"attr");h(this,"cls");h(this,"dyn");h(this,"wv");h(this,"waveAcc",0);h(this,"waveGain",0);h(this,"touch",{x:0,y:0,on:!1});h(this,"events");h(this,"lastTick",-1);h(this,"frames",0);h(this,"maxDepth",4);h(this,"shapes",[]);this.w=e,this.h=t,this.eventCap=i,this.n=e*t,this.presence=new Float32Array(this.n),this.visMat=new Uint8Array(this.n),this.prevType=new Uint8Array(this.n),this.field=new Uint8Array(this.n*4),this.attr=new Uint8Array(this.n*4),this.cls=new Uint8Array(this.n*4),this.dyn=new Float32Array(this.n*2),this.wv=new Float32Array(this.n),this.events={count:0,x:new Int16Array(i),y:new Int16Array(i),mat:new Uint8Array(i),kind:new Uint8Array(i)}}update(e,t){const i=this.n,s=e.type,o=this.presence,n=this.visMat,r=this.prevType,c=this.events;c.count=0;const l=this.lastTick<0||e.tick<this.lastTick||e.tick-this.lastTick>48,f=l?1:1-Math.exp(-t/65),u=l?1:1-Math.exp(-t/50),d=this.w;if(!l&&e.tick!==this.lastTick)for(let E=0;E<i;E++){const S=r[E],k=s[E];if(S!==k){if(c.count>=this.eventCap)break;if(xt[S]&&S!==p.WALL){const T=c.count++;c.x[T]=E%d,c.y[T]=E/d|0,c.mat[T]=S,c.kind[T]=Yt}else if(xt[k]&&k!==p.WALL){const T=c.count++;c.x[T]=E%d,c.y[T]=E/d|0,c.mat[T]=k,c.kind[T]=gs}}}const m=this.shapes,g=this.maxDepth,b=this.field,v=this.attr,x=this.cls,y=e.temp,R=e.energy,w=e.gene,A=e.params.ambient;for(let E=0;E<i;E++){const S=s[E];let k=o[E];S!==0?(n[E]!==S&&(n[E]===0&&(k=l?1:k),n[E]=S),k+=(1-k)*f):(k-=k*u,k<.004&&(k=0,n[E]=0)),o[E]=k,r[E]=S;const T=n[E],_=m[T],L=E*4;if(T===0||!_)b[L]=0,b[L+1]=0,b[L+3]=0;else{const D=k*_.cover;b[L]=D*255+.5|0,b[L+1]=D*_.depth/g*255+.5|0,b[L+3]=k*_.grain*255+.5|0}let P=(y[E]-Math.max(A,.3))*1.6;S===p.HEATER&&(P=1),b[L+2]=P<=0?0:P>=1?255:P*255|0;const F=k*255+.5|0;x[L]=T===p.REPLICATOR?F:0,x[L+1]=T===p.CRYSTAL?F:0,x[L+2]=T===p.MESH?F:0,x[L+3]=T===p.WALL||T===p.FEED||T===p.HEATER?F:0,v[L]=T,v[L+1]=R[E],v[L+2]=w[E],v[L+3]=Math.min(255,Math.max(0,y[E]*255))|0}return this.closeGaps(),this.deform(l?0:t),this.lastTick=e.tick,this.frames++,l}deform(e){const t=this.n,i=this.w,s=this.h,o=this.dyn,n=this.wv,r=this.events,c=this.presence;if(e<=0){o.fill(0),n.fill(0),this.waveAcc=0;return}const l=Math.exp(-e/280);for(let u=0;u<t;u++)o[u*2+1]*=l;const f=this.waveGain;for(let u=0;u<r.count;u++){const d=r.y[u]*i+r.x[u],m=r.kind[u]===Yt;o[d*2+1]=Math.max(o[d*2+1],m?.8:1),f>0&&(n[d]+=m?-40:30)}if(!(f<=0)){if(this.touch.on){const u=this.touch.x|0,d=this.touch.y|0;for(let m=-2;m<=2;m++)for(let g=-2;g<=2;g++){const b=u+g,v=d+m;b>0&&v>0&&b<i-1&&v<s-1&&(n[v*i+b]-=3*e/16.7)}}for(this.waveAcc=Math.min(this.waveAcc+e,67);this.waveAcc>=16.7;){this.waveAcc-=16.7;for(let u=1;u<s-1;u++){let d=u*i+1;for(let m=1;m<i-1;m++,d++){const g=o[d*2],b=o[(d-1)*2]+o[(d+1)*2]+o[(d-i)*2]+o[(d+i)*2]-4*g,v=c[d]>.3?.9:.55;n[d]=(n[d]+b*.2*60)*v-g*1.5}}for(let u=0;u<t;u++){const d=o[u*2]+n[u]/60;o[u*2]=d>1.5?1.5:d<-1.5?-1.5:d}}}}closeGaps(){const e=this.w,t=this.h,i=this.field,s=this.visMat,o=this.presence,n=this.maxDepth;for(let r=1;r<t-1;r++)for(let c=1;c<e-1;c++){const l=r*e+c,f=s[l];if(f===p.CRYSTAL||f===p.MESH||f===p.WALL)continue;const u=s[l-1],d=s[l+1],m=s[l-e],g=s[l+e],b=u===p.WALL||u===p.MESH||u===p.CRYSTAL?u:d===p.WALL||d===p.MESH||d===p.CRYSTAL?d:0;if(b&&(m===b||g===b?b:0)&&f!==p.FEED){const k=this.shapes[b];if(k&&k.cover>0){const T=.42*k.cover,_=l*4,L=T*255+.5|0;L>i[_]&&(i[_]=L,i[_+1]=Math.max(i[_+1],T*k.depth/n*255+.5|0))}}let x=0,y=0,R=0;for(let k=-1;k<=1;k++)for(let T=-1;T<=1;T++){if(!T&&!k)continue;const _=l+k*e+T,L=s[_];(L===p.CRYSTAL||L===p.MESH)&&(y===0||L===y)&&(y=L,x++,R+=o[_])}if(x<5)continue;const w=this.shapes[y];if(!w)continue;const A=R/x*.9*w.cover,E=l*4,S=A*255+.5|0;S>i[E]&&(i[E]=S,i[E+1]=Math.max(i[E+1],A*w.depth/n*255+.5|0),i[E+3]=0)}}}const Xs={metal:0,organic:1,nano:2,materials:3},Rt={shape:{depth:0,cover:0,grain:0},albedo:[0,0,0],metal:0,rough:1,emit:0,emitColor:[0,0,0],special:0,sss:0},re=a=>({...Rt,...a});function Vt(a){const e=Math.hypot(a[0],a[1],a[2]);return[a[0]/e,a[1]/e,a[2]/e]}const Ws={metal:{id:"metal",name:"A · Programmable metal",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:Vt([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const a=[];return a[p.EMPTY]=Rt,a[p.WALL]=re({shape:{depth:3.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),a[p.FEED]=re({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.46,special:3}),a[p.CRYSTAL]=re({shape:{depth:2.9,cover:1,grain:0},albedo:[.14,.62,.58],metal:.15,rough:.05,special:1,emit:.1,emitColor:[.3,1,.85]}),a[p.MESH]=re({shape:{depth:2.3,cover:1,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),a[p.REPLICATOR]=re({shape:{depth:2.1,cover:1,grain:.15},albedo:[.92,.94,.97],metal:1,rough:.16,special:2}),a[p.HEATER]=re({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:.55,emitColor:[1,.42,.12]}),a})()},organic:{id:"organic",name:"B · Artificial biology",maxDepth:4,iso:[.08,.66,.5,1],plate:[.02,0,.6,1],light:{dir:Vt([-.45,.7,.6]),color:[1,.95,.9]},exposure:1.15,bloom:.7,mats:(()=>{const a=[];return a[p.EMPTY]=Rt,a[p.WALL]=re({shape:{depth:3.2,cover:1,grain:0},albedo:[.62,.52,.42],rough:.5,sss:.9}),a[p.FEED]=re({shape:{depth:1.9,cover:.95,grain:.85},albedo:[.92,.85,.42],rough:.3,special:3,sss:.6}),a[p.CRYSTAL]=re({shape:{depth:2.8,cover:1,grain:0},albedo:[.5,.95,.95],rough:.15,special:1,sss:.75,emit:.2,emitColor:[.3,1,.9]}),a[p.MESH]=re({shape:{depth:2.4,cover:1,grain:0},albedo:[.85,.38,.82],rough:.35,special:4,sss:.55}),a[p.REPLICATOR]=re({shape:{depth:2.5,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.5}),a[p.HEATER]=re({shape:{depth:2.6,cover:1,grain:0},albedo:[1,.32,.22],rough:.4,special:5,emit:1.4,emitColor:[1,.3,.12],sss:.8}),a})()},nano:{id:"nano",name:"C · Nanostructures",maxDepth:4,iso:[.16,.6,0,.35],plate:[.085,.35,.48,1],light:{dir:Vt([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const a=[];return a[p.EMPTY]=Rt,a[p.WALL]=re({shape:{depth:2.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),a[p.FEED]=re({shape:{depth:0,cover:0,grain:0},albedo:[.95,.72,.38],metal:1,rough:.28,special:3}),a[p.CRYSTAL]=re({shape:{depth:0,cover:0,grain:0},albedo:[.3,.95,.82],metal:.2,rough:.06,special:1}),a[p.MESH]=re({shape:{depth:0,cover:0,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),a[p.REPLICATOR]=re({shape:{depth:0,cover:0,grain:0},albedo:[.92,.94,.97],metal:1,rough:.12,special:2}),a[p.HEATER]=re({shape:{depth:0,cover:0,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:1.6,emitColor:[1,.42,.12]}),a})()},materials:{id:"materials",name:"v5 · Advanced materials",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:Vt([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.6,wave:.45,shell:3.3,phys:1,mats:(()=>{const a=[];return a[p.EMPTY]=Rt,a[p.WALL]=re({shape:{depth:3.4,cover:1,grain:0},albedo:[.46,.48,.52],metal:1,rough:.3}),a[p.FEED]=re({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.42,special:3}),a[p.CRYSTAL]=re({shape:{depth:3.2,cover:1,grain:0},albedo:[.14,.62,.58],metal:0,rough:.03,special:1,emit:.12,emitColor:[.3,1,.85]}),a[p.MESH]=re({shape:{depth:.9,cover:1,grain:0},albedo:[.56,.46,1],metal:.7,rough:.32,special:4}),a[p.REPLICATOR]=re({shape:{depth:2.6,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.55}),a[p.HEATER]=re({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.56,.36],metal:1,rough:.36,special:5,emit:.6,emitColor:[1,.42,.12]}),a})()}};function js(a){const e=new Float32Array(32),t=new Float32Array(32),i=new Float32Array(24);return a.mats.forEach((s,o)=>{s&&(e.set([...s.albedo,s.metal],o*4),t.set([s.rough,s.emit,s.special,s.sss],o*4),i.set(s.emitColor,o*3))}),{A:e,B:t,E:i}}function xo(a,e,t,i,s){const o=Math.round((t-a)*s)+1,n=Math.round((i-e)*s)+1,r=new Float32Array(o*n*2);for(let f=0;f<n;f++)for(let u=0;u<o;u++){const d=(f*o+u)*2;r[d]=a+u/(o-1)*(t-a),r[d+1]=e+f/(n-1)*(i-e)}const c=new Uint32Array((o-1)*(n-1)*6);let l=0;for(let f=0;f<n-1;f++)for(let u=0;u<o-1;u++){const d=f*o+u,m=d+1,g=d+o,b=g+1;u+f&1?(c[l++]=d,c[l++]=g,c[l++]=m,c[l++]=m,c[l++]=g,c[l++]=b):(c[l++]=d,c[l++]=g,c[l++]=b,c[l++]=d,c[l++]=b,c[l++]=m)}return{pos:r,idx:c}}class Ye{constructor(){h(this,"p",[]);h(this,"n",[]);h(this,"i",[])}tri(e,t,i,s=!1,o){const n=this.p.length/3;let r,c,l;const f=t[0]-e[0],u=t[1]-e[1],d=t[2]-e[2],m=i[0]-e[0],g=i[1]-e[1],b=i[2]-e[2];r=u*b-d*g,c=d*m-f*b,l=f*g-u*m;const v=Math.hypot(r,c,l)||1;r/=v,c/=v,l/=v;for(const x of[e,t,i])if(this.p.push(x[0],x[1],x[2]),s&&o){const y=x[0]-o[0],R=x[1]-o[1],w=x[2]-o[2],A=Math.hypot(y,R,w)||1;this.n.push(y/A,R/A,w/A)}else this.n.push(r,c,l);this.i.push(n,n+1,n+2)}build(){return{pos:new Float32Array(this.p),nrm:new Float32Array(this.n),idx:new Uint16Array(this.i)}}}function yo(a){const e=(1+Math.sqrt(5))/2;let t=[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]].map(s=>{const o=Math.hypot(s[0],s[1],s[2]);return[s[0]/o,s[1]/o,s[2]/o]}),i=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let s=0;s<a;s++){const o=new Map,n=(c,l)=>{const f=c<l?`${c}_${l}`:`${l}_${c}`,u=o.get(f);if(u!==void 0)return u;const d=[(t[c][0]+t[l][0])/2,(t[c][1]+t[l][1])/2,(t[c][2]+t[l][2])/2],m=Math.hypot(d[0],d[1],d[2]);return t.push([d[0]/m,d[1]/m,d[2]/m]),o.set(f,t.length-1),t.length-1},r=[];for(const[c,l,f]of i){const u=n(c,l),d=n(l,f),m=n(f,c);r.push([c,u,m],[l,d,u],[f,m,d],[u,d,m])}i=r,t=t.slice()}return{v:t,f:i}}function is(a,e,t,i){const{v:s,f:o}=yo(i);for(const[n,r,c]of o){const l=[n,r,c].map(u=>[e[0]+s[u][0]*t[0],e[1]+s[u][1]*t[1],e[2]+s[u][2]*t[2]]),f=a.p.length/3;for(let u=0;u<3;u++){const d=[n,r,c][u];a.p.push(l[u][0],l[u][1],l[u][2]);const m=s[d][0]/t[0],g=s[d][1]/t[1],b=s[d][2]/t[2],v=Math.hypot(m,g,b);a.n.push(m/v,g/v,b/v)}a.i.push(f,f+1,f+2)}}function as(a,e,t,i,s,o,n,r){const c=s/2,l=o/2,f=[];for(const u of[-1,1])for(const d of[-1,1])for(const m of[0,1]){const g=e+u*c,b=t+d*l,v=i+m*n;f.push([g-u*r,b,v],[g,b-d*r,v],[g,b,v-(m?1:-1)*r])}Ht(a,f)}function Ks(a,e,t,i,s,o){const n=[];for(const r of[-1,1])for(const c of[-1,1])for(const l of[0,1])n.push([a+r*i/2,e+c*s/2,t+l*o]);return n}let kt=!1;function Ht(a,e){const t=e.length,i=[0,0,0];for(const r of e)i[0]+=r[0]/t,i[1]+=r[1]/t,i[2]+=r[2]/t;const s=[];for(let r=0;r<t;r++)for(let c=r+1;c<t;c++)for(let l=c+1;l<t;l++){const f=e[r],u=e[c],d=e[l],m=u[0]-f[0],g=u[1]-f[1],b=u[2]-f[2],v=d[0]-f[0],x=d[1]-f[1],y=d[2]-f[2];let R=g*y-b*x,w=b*v-m*y,A=m*x-g*v;const E=Math.hypot(R,w,A);if(E<1e-9)continue;R/=E,w/=E,A/=E;let S=0,k=0;for(let P=0;P<t;P++){const F=(e[P][0]-f[0])*R+(e[P][1]-f[1])*w+(e[P][2]-f[2])*A;if(F>1e-6?S++:F<-1e-6&&k++,S&&k)break}if(S&&k)continue;const T=(i[0]-f[0])*R+(i[1]-f[1])*w+(i[2]-f[2])*A,_=kt&&T>0?-1:1,L=`${Math.round(R*_*1e4)},${Math.round(w*_*1e4)},${Math.round(A*_*1e4)}`;s.push([r,c,l,kt?0:T>0?1:0,0]),s[s.length-1].key=L}const o=new Map,n=new Map;for(const r of s){const c=r.key,l=o.get(c)??new Set;l.add(r[0]),l.add(r[1]),l.add(r[2]),o.set(c,l),n.set(c,r[3])}for(const[r,c]of o){const[l,f,u]=r.split(",").map(S=>Number(S)/1e4);let d=[l,f,u];n.get(r)&&(d=[-l,-f,-u]);const m=[...c],g=[0,0,0];for(const S of m)g[0]+=e[S][0]/m.length,g[1]+=e[S][1]/m.length,g[2]+=e[S][2]/m.length;const b=Math.abs(d[0])<.9?[1,0,0]:[0,1,0];let v=d[1]*b[2]-d[2]*b[1],x=d[2]*b[0]-d[0]*b[2],y=d[0]*b[1]-d[1]*b[0];const R=Math.hypot(v,x,y);v/=R,x/=R,y/=R;const w=d[1]*y-d[2]*x,A=d[2]*v-d[0]*y,E=d[0]*x-d[1]*v;m.sort((S,k)=>{const T=e[S],_=e[k],L=Math.atan2((T[0]-g[0])*w+(T[1]-g[1])*A+(T[2]-g[2])*E,(T[0]-g[0])*v+(T[1]-g[1])*x+(T[2]-g[2])*y),P=Math.atan2((_[0]-g[0])*w+(_[1]-g[1])*A+(_[2]-g[2])*E,(_[0]-g[0])*v+(_[1]-g[1])*x+(_[2]-g[2])*y);return L-P});for(let S=1;S+1<m.length;S++){const k=e[m[0]],T=e[m[S]],_=e[m[S+1]],L=a.p.length/3;a.p.push(...k,...T,..._),a.n.push(...d,...d,...d);const P=(T[1]-k[1])*(_[2]-k[2])-(T[2]-k[2])*(_[1]-k[1]),F=(T[2]-k[2])*(_[0]-k[0])-(T[0]-k[0])*(_[2]-k[2]),D=(T[0]-k[0])*(_[1]-k[1])-(T[1]-k[1])*(_[0]-k[0]);P*d[0]+F*d[1]+D*d[2]>=0?a.i.push(L,L+1,L+2):a.i.push(L,L+2,L+1)}}}function wo(a){const e=Array.from(a.pos),t=Array.from(a.nrm),i=Array.from(a.idx),s=a.pos.length/3;let o=0,n=0,r=0;for(let c=0;c<s;c++)o+=a.pos[c*3]/s,n+=a.pos[c*3+1]/s,r+=a.pos[c*3+2]/s;for(let c=0;c<i.length;c+=3){const l=i[c],f=i[c+1],u=i[c+2],d=l*3,m=f*3,g=u*3,b=a.pos,v=b[m]-b[d],x=b[m+1]-b[d+1],y=b[m+2]-b[d+2],R=b[g]-b[d],w=b[g+1]-b[d+1],A=b[g+2]-b[d+2],E=x*A-y*w,S=y*R-v*A,k=v*w-x*R,T=(b[d]+b[m]+b[g])/3-o,_=(b[d+1]+b[m+1]+b[g+1])/3-n,L=(b[d+2]+b[m+2]+b[g+2])/3-r;if(E*T+S*_+k*L>=0)continue;const P=[l,u,f];for(let F=0;F<3;F++){const D=P[F]*3;i[c+F]=e.length/3,e.push(a.pos[D],a.pos[D+1],a.pos[D+2]),t.push(-a.nrm[D],-a.nrm[D+1],-a.nrm[D+2])}}if(e.length/3>65535)throw new Error("orientOutward: too many vertices");return{pos:new Float32Array(e),nrm:new Float32Array(t),idx:new Uint16Array(i)}}const Qs=[!0,!0,!1,!1,!1,!1,!1,!1],_o=[!0,!0,!0,!1,!0,!0,!0,!0];function Zs(a=!1){const e=kt;kt=a;try{return Eo()}finally{kt=e}}function Eo(){const a=[];{const e=new Ye;is(e,[0,0,.4],[.42,.42,.36],1),a.push(e.build())}{const e=new Ye,t=[];for(let i=0;i<6;i++){const s=i/6*Math.PI*2;t.push([Math.cos(s)*.48,Math.sin(s)*.48,.62])}Ht(e,[...t,[0,0,1.55],[0,0,.05]]),a.push(e.build())}{const e=new Ye;as(e,0,0,.35,.5,.5,.5,.1),a.push(e.build())}{const e=new Ye;is(e,[0,0,.42],[.46,.34,.32],1),is(e,[.22,0,.62],[.15,.15,.12],1),a.push(e.build())}{const e=new Ye;as(e,0,0,0,.94,.94,.9,.16),a.push(e.build())}{const e=new Ye;as(e,.5,0,.5,1,.16,.16,.04),a.push(e.build())}{const e=new Ye;Ht(e,Ks(0,0,.35,.5,.5,.5)),a.push(e.build())}{const e=new Ye;Ht(e,Ks(.5,0,.5,1,.16,.16)),a.push(e.build())}return a}const dt=8;class Js{constructor(e){h(this,"x");h(this,"y");h(this,"z");h(this,"vx");h(this,"vy");h(this,"vz");h(this,"life");h(this,"max");h(this,"size");h(this,"r");h(this,"g");h(this,"b");h(this,"tx");h(this,"ty");h(this,"kind");h(this,"gs");h(this,"out");h(this,"count",0);h(this,"cap");this.capacity=e;const t=()=>new Float32Array(e);this.x=t(),this.y=t(),this.z=t(),this.vx=t(),this.vy=t(),this.vz=t(),this.life=t(),this.max=t(),this.size=t(),this.r=t(),this.g=t(),this.b=t(),this.tx=t(),this.ty=t(),this.kind=new Uint8Array(e),this.gs=t(),this.out=new Float32Array(e*dt),this.cap=e}spawn(e,t,i,s,o,n,r,c,l,f,u,d=NaN,m=NaN,g=0,b=1){if(this.count>=this.cap)return;const v=this.count++;this.kind[v]=g,this.gs[v]=b,this.x[v]=e,this.y[v]=t,this.z[v]=i,this.vx[v]=s,this.vy[v]=o,this.vz[v]=n,this.life[v]=this.max[v]=r,this.size[v]=c,this.r[v]=l,this.g[v]=f,this.b[v]=u,this.tx[v]=d,this.ty[v]=m}step(e,t,i,s,o){let n=0;const r=Math.exp(-o*e);for(;n<this.count;){if(this.life[n]-=e,this.life[n]<=0){this.kill(n);continue}if(this.tx[n]===this.tx[n]){const c=1-Math.exp(-e*9);this.x[n]+=(this.tx[n]-this.x[n])*c,this.y[n]+=(this.ty[n]-this.y[n])*c,this.z[n]+=(.9-this.z[n])*c}else{const c=s*this.gs[n];this.vx[n]=this.vx[n]*r+t*c*e,this.vy[n]=this.vy[n]*r+i*c*e,this.vz[n]=this.vz[n]*r-c*.6*e,this.x[n]+=this.vx[n]*e,this.y[n]+=this.vy[n]*e,this.z[n]+=this.vz[n]*e,this.z[n]<.15&&(this.z[n]=.15,this.vz[n]=Math.abs(this.vz[n])*.35,this.vx[n]*=.6,this.vy[n]*=.6)}n++}return this.count}kill(e){const t=--this.count;e!==t&&(this.x[e]=this.x[t],this.y[e]=this.y[t],this.z[e]=this.z[t],this.vx[e]=this.vx[t],this.vy[e]=this.vy[t],this.vz[e]=this.vz[t],this.life[e]=this.life[t],this.max[e]=this.max[t],this.size[e]=this.size[t],this.r[e]=this.r[t],this.g[e]=this.g[t],this.b[e]=this.b[t],this.tx[e]=this.tx[t],this.ty[e]=this.ty[t],this.kind[e]=this.kind[t],this.gs[e]=this.gs[t])}pack(e){const t=this.out;for(let i=0;i<this.count;i++){const s=this.life[i]/this.max[i],o=i*dt;t[o]=this.x[i],t[o+1]=this.y[i],t[o+2]=this.z[i],t[o+3]=this.size[i]*(e?.4+.6*s:1),t[o+4]=this.r[i],t[o+5]=this.g[i],t[o+6]=this.b[i],t[o+7]=this.kind[i]+Math.min(.999,s*2.5)}return this.count}clear(){this.count=0}}const bs={k:0,c:0,damp:.5,sag:0,burst:0,pull:0,crack:0},Ie=[];Ie[p.EMPTY]=bs;Ie[p.WALL]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};Ie[p.HEATER]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};Ie[p.FEED]={k:70,c:50,damp:.86,sag:2,burst:10,pull:4,crack:0};Ie[p.CRYSTAL]={k:420,c:260,damp:.9,sag:0,burst:16,pull:8,crack:18};Ie[p.MESH]={k:170,c:190,damp:.93,sag:1,burst:12,pull:10,crack:7};Ie[p.REPLICATOR]={k:42,c:120,damp:.965,sag:7,burst:9,pull:7,crack:0};const Ni=new Float32Array(8),Pi=new Float32Array(8),Bi=new Float32Array(8),Ui=new Float32Array(8),Ii=new Float32Array(8);for(let a=0;a<8;a++){const e=Ie[a]??bs;Ni[a]=e.k,Pi[a]=e.c,Bi[a]=e.damp,Ui[a]=e.sag,Ii[a]=a===p.CRYSTAL?1.6:a===p.MESH?1.2:a===p.REPLICATOR?.7:1}const ei=32896,Xe=1.3,We=1/60,os=160,Ot=64;class To{constructor(e,t){h(this,"n");h(this,"phys");h(this,"phys32");h(this,"flow");h(this,"ux");h(this,"uy");h(this,"vx");h(this,"vy");h(this,"dmg");h(this,"energy");h(this,"tFast");h(this,"tSlow");h(this,"front");h(this,"heal");h(this,"melt");h(this,"scratch");h(this,"walkers",[]);h(this,"acc",0);h(this,"lastTouch",{x:0,y:0,on:!1});h(this,"settled",!1);h(this,"parity",0);h(this,"debris",{count:0,x:new Float32Array(Ot),y:new Float32Array(Ot),mat:new Uint8Array(Ot)});h(this,"gain",1);h(this,"idle",!1);h(this,"rnd",2654435769);this.w=e,this.h=t;const i=this.n=e*t;this.phys=new Uint8Array(i*4),this.phys32=new Uint32Array(this.phys.buffer);for(let s=0;s<i;s++)this.phys32[s]=ei;this.flow=new Uint8Array(i*4),this.ux=new Float32Array(i),this.uy=new Float32Array(i),this.vx=new Float32Array(i),this.vy=new Float32Array(i),this.dmg=new Float32Array(i),this.energy=new Float32Array(i),this.tFast=new Float32Array(i),this.tSlow=new Float32Array(i),this.front=new Float32Array(i),this.heal=new Float32Array(i),this.melt=new Float32Array(i),this.scratch=new Float32Array(i)}rand(){let e=this.rnd;return e^=e<<13,e^=e>>>17,e^=e<<5,this.rnd=e>>>0,this.rnd/4294967296}reset(e){this.ux.fill(0),this.uy.fill(0),this.vx.fill(0),this.vy.fill(0),this.dmg.fill(0),this.front.fill(0),this.heal.fill(0),this.melt.fill(0),this.walkers.length=0,this.acc=0;const t=e.temp,i=e.energy,s=e.type;for(let o=0;o<this.n;o++)this.tFast[o]=this.tSlow[o]=t[o],this.energy[o]=s[o]===p.MESH||s[o]===p.REPLICATOR?i[o]/255:0;this.settled=!1}update(e,t,i,s,o){s&&this.reset(e);const n=this.n,r=this.w,c=this.h,l=t.presence,f=t.visMat,u=this.ux,d=this.uy,m=this.vx,g=this.vy,b=Math.min(Math.max(i,0),100)/1e3,v=this.gain;this.debris.count=0;const x=t.events;if(!s){const ie=Math.min(x.count,220);for(let se=0;se<ie;se++){const Y=x.count<=ie?se:Math.floor(se*x.count/ie),X=x.x[Y],Q=x.y[Y],U=x.mat[Y],j=Ie[U]??bs,he=x.kind[Y]===Yt,ae=(he?j.burst:-j.pull)*v;if(ae!==0)for(let be=-2;be<=2;be++)for(let de=-2;de<=2;de++){if(!de&&!be)continue;const pe=X+de,ge=Q+be;if(pe<1||ge<1||pe>=r-1||ge>=c-1)continue;const ne=Math.hypot(de,be);if(ne>2.3)continue;const xe=ge*r+pe,we=ae/ne*(1-ne/3);m[xe]+=de/ne*we,g[xe]+=be/ne*we}const me=Q*r+X;he?(j.crack>0&&this.walkers.length<os&&this.rand()<(U===p.CRYSTAL?.35:.2)&&this.startCrack(X,Q,U),this.dmg[me]=Math.max(this.dmg[me],.8)):x.kind[Y]===gs&&(this.heal[me]=1)}}this.stepCracks(t);const y=e.temp,R=e.energy,w=e.type,A=b*2,E=1-Math.exp(-A/.12),S=1-Math.exp(-A/.9),k=1-Math.exp(-A/.25),T=1-Math.exp(-A/.35),_=Math.exp(-A/2.4),L=Math.exp(-A/1.6),P=Math.exp(-A/.8),F=Math.exp(-A/.7),D=A*1.6,B=this.energy,le=this.scratch,C=this.tFast,K=this.tSlow,V=this.front,J=this.melt,ye=this.dmg,oe=this.heal;let De=0;this.parity^=1;for(let ie=this.parity;ie<c;ie+=2){const se=(ie+1)*r;for(let Y=ie*r;Y<se;Y++){const X=y[Y],Q=C[Y]+=(X-C[Y])*E,U=K[Y]+=(X-K[Y])*S,j=(Q-U)*6;V[Y]=j>0?j>1?1:j:0;const he=w[Y],ae=he===p.MESH||he===p.REPLICATOR?R[Y]*(1/255):0;B[Y]+=(ae-B[Y])*k;const me=f[Y];let be=0;if(X>.5&&(me===p.CRYSTAL||me===p.MESH||me===p.REPLICATOR||me===p.FEED)){const ne=X>=.8?1:(X-.5)*3.3333333333333335;be=ne*ne*(3-2*ne)*l[Y]}const de=J[Y];if(be!==0||de!==0){const ne=de+(be-de)*T;J[Y]=ne<.004?0:ne}let pe=ye[Y];pe>0&&(pe*=me===p.CRYSTAL?_:me===p.MESH?L:P,pe-=oe[Y]*D,ye[Y]=pe<.01?0:pe,De++);const ge=oe[Y];ge!==0&&(oe[Y]=ge<.01?0:ge*F)}}for(let ie=1;ie<c-1;ie++){let se=ie*r+1;for(let Y=1;Y<r-1;Y++,se++){if(l[se]<.3){le[se]=B[se]*.9;continue}const X=B[se-1]+B[se+1]+B[se-r]+B[se+r]-4*B[se];le[se]=B[se]+X*.12}}for(let ie=1;ie<c-1;ie++)for(let se=1,Y=ie*r+1;se<r-1;se++,Y++)B[Y]=le[Y];const Ne=e.params.gx,I=e.params.gy;this.acc=Math.min(this.acc+b,We*2);let N=0,H=0;o.on&&this.lastTouch.on&&(N=o.x-this.lastTouch.x,H=o.y-this.lastTouch.y),this.lastTouch.on=o.on,this.lastTouch.x=o.x,this.lastTouch.y=o.y;let $=0;for(;this.acc>=We;){if(this.acc-=We,o.on){const Q=o.x,U=o.y,j=4.5,he=Math.max(1,Math.floor(Q-j)),ae=Math.min(r-2,Math.ceil(Q+j)),me=Math.max(1,Math.floor(U-j)),be=Math.min(c-2,Math.ceil(U+j));for(let de=me;de<=be;de++)for(let pe=he;pe<=ae;pe++){const ge=pe+.5-Q,ne=de+.5-U,xe=Math.hypot(ge,ne);if(xe>j)continue;const we=de*r+pe;if(l[we]<.1)continue;const _e=1-xe/j,Ge=150*_e*v*We;xe>.3&&(m[we]+=ge/xe*Ge,g[we]+=ne/xe*Ge),m[we]+=N*7*_e*v,g[we]+=H*7*_e*v}N=H=0}const ie=30*v,se=this.melt,Y=this.dmg,X=I*r+Ne;for(let Q=1;Q<c-1;Q++){let U=Q*r+1;for(let j=1;j<r-1;j++,U++){const he=l[U],ae=f[U];if(he<.05||ae===0){if(u[U]!==0||d[U]!==0){const ot=u[U]*.7,Jt=d[U]*.7;u[U]=ot<.002&&ot>-.002?0:ot,d[U]=Jt<.002&&Jt>-.002?0:Jt,m[U]=0,g[U]=0}continue}const me=se[U],be=Ni[ae]*(1-.8*me),de=u[U],pe=d[U];let ge=0,ne=0,xe=0;l[U-1]>.05&&(ge+=u[U-1],ne+=d[U-1],xe++),l[U+1]>.05&&(ge+=u[U+1],ne+=d[U+1],xe++),l[U-r]>.05&&(ge+=u[U-r],ne+=d[U-r],xe++),l[U+r]>.05&&(ge+=u[U+r],ne+=d[U+r],xe++);const we=Pi[ae]*(1-.5*me)*(1-.7*Y[U]);let _e=-be*de+we*(ge-xe*de)-(y[U+1]-y[U-1])*ie,Ge=-be*pe+we*(ne-xe*pe)-(y[U+r]-y[U-r])*ie;const at=(Ui[ae]+40*me)*he*v;if(at>0){const ot=l[U+X]>.3?at*.35:at;_e+=Ne*ot,Ge+=I*ot}const wt=Bi[ae],$i=(m[U]+_e*We)*wt,Gi=(g[U]+Ge*We)*wt;m[U]=$i,g[U]=Gi}}for(let Q=0;Q<n;Q++){const U=m[Q],j=g[Q];if(U===0&&j===0){(u[Q]!==0||d[Q]!==0)&&$++;continue}let he=u[Q]+U*We,ae=d[Q]+j*We;he=he>Xe?Xe:he<-Xe?-Xe:he,ae=ae>Xe?Xe:ae<-Xe?-Xe:ae,he<.002&&he>-.002&&U<.05&&U>-.05&&(he=0,m[Q]=0),ae<.002&&ae>-.002&&j<.05&&j>-.05&&(ae=0,g[Q]=0),u[Q]=he,d[Q]=ae,(he!==0||ae!==0)&&$++}}const q=this.phys32,z=this.flow,W=this.dmg,ee=this.front,G=this.heal,te=this.melt,ue=De>0||this.walkers.length>0;let Fe=De+this.walkers.length+$;for(let ie=0;ie<c;ie++){const se=ie===0||ie===c-1;for(let Y=0,X=ie*r;Y<r;Y++,X++){const Q=u[X],U=d[X];let j=0;if(!se&&Y>0&&Y<r-1&&l[X]>.05){const ge=(u[X+1]-u[X-1])*.5,ne=(d[X+r]-d[X-r])*.5,xe=(u[X+r]-u[X-r]+d[X+1]-d[X-1])*.25,we=ge*ge+ne*ne+2*xe*xe;if(we>1e-6&&(j=Math.sqrt(we)*4*Ii[f[X]]),ue){let _e=W[X-1];const Ge=W[X+1],at=W[X-r],wt=W[X+r];Ge>_e&&(_e=Ge),at>_e&&(_e=at),wt>_e&&(_e=wt),j+=_e*.45}j>1&&(j=1)}const he=W[X];Q===0&&U===0&&j===0&&he===0?q[X]=ei:q[X]=128.5+Q*98&255|(128.5+U*98&255)<<8|(j*255+.5&255)<<16|(he*255+.5&255)<<24;const ae=X*4,me=B[X];z[ae]=me<=0?0:me>=1?255:me*255|0;const be=ee[X],de=G[X],pe=te[X];z[ae+1]=be*255|0,z[ae+2]=de*255|0,z[ae+3]=pe*255|0,(be>.02||de>0||pe>.02)&&Fe++}}this.idle=this.settled&&Fe===0,this.settled=Fe===0}startCrack(e,t,i){const s=Ie[i];let o;i===p.CRYSTAL?o=Math.floor(this.rand()*6)*(Math.PI/3)+(this.rand()-.5)*.25:o=Math.floor(this.rand()*4)*(Math.PI/2);const n=s.crack*(.5+this.rand());this.walkers.push({x:e+.5,y:t+.5,dx:Math.cos(o),dy:Math.sin(o),mat:i,life:n,branch:i===p.CRYSTAL?2:0,grace:4}),this.walkers.length<os&&this.walkers.push({x:e+.5,y:t+.5,dx:-Math.cos(o),dy:-Math.sin(o),mat:i,life:n*.7,branch:0,grace:4})}stepCracks(e){const t=this.w,i=this.h,s=e.presence,o=e.visMat,n=this.walkers,r=2;for(let c=n.length-1;c>=0;c--){const l=n[c];let f=!0;for(let u=0;u<r&&f;u++){l.x+=l.dx,l.y+=l.dy;const d=(this.rand()-.5)*(l.mat===p.CRYSTAL?.12:.05),m=l.dx-l.dy*d,g=l.dy+l.dx*d,b=Math.hypot(m,g);l.dx=m/b,l.dy=g/b;const v=l.x|0,x=l.y|0;if(v<1||x<1||v>=t-1||x>=i-1){f=!1;break}const y=x*t+v;if(o[y]!==l.mat||s[y]<.3){if(l.grace>0){l.grace--,this.dmg[y]=Math.max(this.dmg[y],.9);continue}f=!1;break}l.grace=2,this.dmg[y]=1;const R=-l.dy,w=l.dx,A=(l.mat===p.CRYSTAL?14:9)*this.gain;for(let S=-1;S<=1;S+=2)for(let k=1;k<=2;k++){const T=Math.round(l.x+R*S*k-.5),_=Math.round(l.y+w*S*k-.5);if(T<1||_<1||T>=t-1||_>=i-1)continue;const L=_*t+T;this.vx[L]+=R*S*A/k,this.vy[L]+=w*S*A/k}const E=this.debris;if(E.count<Ot&&this.rand()<.22){const S=E.count++;E.x[S]=l.x,E.y[S]=l.y,E.mat[S]=l.mat}if(--l.life<=0){f=!1;break}if(l.branch>0&&this.rand()<.12&&n.length<os){l.branch--;const S=(this.rand()<.5?1:-1)*(Math.PI/3),k=Math.cos(S),T=Math.sin(S);n.push({x:l.x,y:l.y,dx:l.dx*k-l.dy*T,dy:l.dx*T+l.dy*k,mat:l.mat,life:l.life*.6,branch:0,grace:0})}}f||(n[c]=n[n.length-1],n.pop())}}}const O={sky:1,skyEnv:2,skyGlow:4,terrain:8,ground:16,rain:32,snow:64},tt=[{id:"clear",name:"Clear afternoon",zenith:[.09,.2,.5],horizon:[.55,.63,.72],ground:[.075,.08,.055],falloff:9,mieG:.78,mie:.9,haze:.2,sun:40},{id:"deep",name:"Deep atmosphere",zenith:[.012,.035,.11],horizon:[.3,.22,.17],ground:[.028,.026,.026],falloff:22,mieG:.86,mie:1.4,haze:.1,sun:30}],xs=`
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
`,ys=`
uniform vec3 u_sun9;   // direction toward the sun (the key light)
uniform vec4 u_skyA9;  // zenith rgb, horizon falloff
uniform vec4 u_skyB9;  // horizon rgb, aureole strength
uniform vec4 u_skyC9;  // ground rgb, haze
uniform vec4 u_sunA9;  // sun colour rgb, aureole asymmetry
uniform vec4 u_fx9;    // strengths: sky, (reserved) x3
`;function ti(a){if(!a)return"";let e=`#define V9 1
`;for(const[t,i]of Object.entries(O))a&i&&(e+=`#define V9_${t.toUpperCase()} 1
`);return e}function Ao(a,e,t){return{sun:new Float32Array(e),A:new Float32Array([...a.zenith,a.falloff]),B:new Float32Array([...a.horizon,a.mie]),C:new Float32Array([...a.ground,a.haze]),S:new Float32Array([t[0],t[1],t[2],a.mieG])}}const Ro=`#version 300 es
precision highp float;
${ys}
uniform int u_face;
uniform float u_size;
out vec4 o;
${xs}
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
}`,ws=`
uniform sampler2D u_ridge9;
uniform sampler2D u_ground9;
uniform vec4 u_ter9; // x ground plane height (world Y), y ground tile size (world units), z haze distance, w strength
// v9.3 landscapes (owner's terrain specification, Dec 24): palette albedos are real surface colours, scaled by the sky
// look's brightness, so a landscape keeps its colours under any look
uniform vec4 u_terA9; // low palette colour (valleys, sand, soil), slope relief of the valley floor
uniform vec4 u_terB9; // mid palette colour (rock, cliff faces), snow line on the valley floor (ground height; > 1 none)
uniform vec4 u_terC9; // high palette colour (grass, accent band, ice), strata bands per unit height (0 none)
uniform vec4 u_terD9; // ridge height scale, snow cap from this share of a ridge's height (0 none), fracture detail, haze depth
uniform vec4 u_terE9; // the landscape's air: haze tint (rgb, its hue only; brightness follows the look's horizon), how much it tints
`,_s=`
const float TAU9 = 6.2831853;
const float RIDGE9_REPEAT = 8.0;
float hash9(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn9(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash9(i), hash9(i + vec2(1, 0)), u.x), mix(hash9(i + vec2(0, 1)), hash9(i + vec2(1, 1)), u.x), u.y);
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
    vec3 alb = mix(pLow, pMid, smoothstep(0.35, 0.7, g.r));
    alb = mix(alb, pHigh, smoothstep(0.55, 0.85, n.y) * (1.0 - smoothstep(0.55, 0.8, g.r)) * 0.6);
    if (u_terC9.w > 0.0) alb *= 0.8 + 0.35 * smoothstep(0.35, 0.65, fract(g.r * u_terC9.w));
    alb = mix(alb, pMid * 0.6, smoothstep(0.75, 0.45, n.y)); // steep faces show bare rock
    alb *= 0.8 + 0.4 * g.a;
    vec3 land = alb * (u_sunA9.rgb * lam * 1.25 + amb * 0.6);
    vec3 snow = vec3(0.92, 0.96, 1.0) * lb * 0.55 * (u_sunA9.rgb * lam + amb * 0.8);
    land = mix(land, snow, smoothstep(u_terB9.w, u_terB9.w + 0.06, g.r) * smoothstep(0.5, 0.8, n.y));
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
      float n0 = vn9(qr), run = vn9(vec2(q.x * 0.9, q.y * 0.18)); // two noise reads per pixel (cost)
      float frac = (n0 * 0.75 + run * 0.25) * u_terD9.z;
      float tilt = slope * 1.4 + (run - 0.5) * 0.9 * u_terD9.z;
      float lit = clamp(0.58 + 0.42 * tanh(tilt * side), 0.25, 1.0);
      vec3 alb = mix(pMid, pLow, 0.35) * (1.0 - frac * 0.45);
      if (u_terC9.w > 0.0) alb = mix(alb, pHigh, 0.45 * step(0.5, fract(e / hmax * u_terC9.w * 2.2 + fk * 0.3)));
      // gentle upper slopes carry the landscape's high colour (grass on Highlands, ice on Alpine, bright sand on Dunes)
      if (u_terC9.w <= 0.0) alb = mix(alb, pHigh * 1.15, (1.0 - smoothstep(0.4, 1.6, abs(slope))) * fy * 0.55);
      alb = mix(alb, pMid * 0.6, smoothstep(1.5, 4.0, abs(slope)) * 0.6); // cliff faces darker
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
      rc = mix(rc, hz * 0.95, hzK[k] * mix(1.0, 0.7, fy)); // atmospheric perspective: further and lower is hazier
      // mist at the ridges' feet, the same colour as the far ground; its depth wanders along the range and differs per
      // layer, so the feet fade unevenly instead of along one level line
      float mh = hmax * (0.06 + 0.22 * vn9(vec2(q.x * 0.04 + fk * 7.0, fk * 3.0)));
      rc = mix(rc, hz * 0.8, exp(-e / mh)); // fully the far-ground colour at the horizon itself: no line where they meet
      c = rc;
      cover = 1.0;
    }
  }
  return mix(sky, c, u_ter9.w);
}
`,ko=`#version 300 es
precision highp float;
uniform int u_mode;
uniform int u_kind; // v9.3 landscape: 0 highlands (9.2), 1 alpine, 2 dunes, 3 mesas
uniform vec2 u_size;
out vec4 o;
// periodic value noise (lattice wraps at p), so both textures tile seamlessly
// integer hash (PCG): the same bits on every GPU, so a landscape bakes identically on the phone and in tests (a sin()
// hash differs between GPUs at these magnitudes); arguments are whole numbers
uint pcg9(uint v) { uint t = v * 747796405u + 2891336453u; uint w = ((t >> ((t >> 28u) + 4u)) ^ t) * 277803737u; return (w >> 22u) ^ w; }
float h1(float x) { return float(pcg9(uint(int(x) + 65536)) >> 8u) / 16777216.0; }
float h2(vec2 q) { return float(pcg9(uint(int(q.x) + 65536) + pcg9(uint(int(q.y) + 65536))) >> 8u) / 16777216.0; }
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
float groundH(vec2 q) {
  if (u_kind == 2) return groundH2(q) + 0.012 * sin(q.y * 1800.0 + n2(q * 64.0, 64.0) * 6.0); // wind ripples on the sand
  return u_kind == 1 ? groundH1(q) : u_kind == 3 ? groundH3(q) : groundH0(q);
}
// v9.3 rework: the profile repeats RIDGE9_REPEAT times around the horizon, so the narrow portrait view (about 16
// degrees across) sees about a third of one repeat, and each layer has whole-number feature counts per repeat (so it
// tiles). f = features per repeat for this layer; far layers carry more, smaller features than near ones.
// phase of each layer per landscape, chosen so the fixed view (about 0.18 of a repeat either side of straight ahead)
// frames a full feature on the near layer with a dip that shows the layers behind (scored offline, rk.py in the
// cycle notes)
const float RIDGE9_OFF[16] = float[16](0.52, 0.16, 0.22, 0.8,  0.01, 0.29, 0.66, 0.06,  0.73, 0.58, 0.24, 0.69,  0.74, 0.12, 0.14, 0.44);
float ridgeK(float x, int k) {
  float seed = float(k) * 23.0 + 3.0;
  x = fract(x + RIDGE9_OFF[u_kind * 4 + k]);
  if (u_kind == 0) {
    // highlands: rounded, uneven hills, broad valleys between them
    float f0 = float(10 - k - (k > 1 ? 1 : 0));
    float s = 0.0, a = 0.56, f = 1.0;
    for (int i = 0; i < 5; i++) { s += a * n1(x * f * f0 + seed, f0 * f); a *= 0.42; f *= 2.0; }
    float hill = smoothstep(0.18, 0.9, s);
    return 0.12 + 0.88 * hill * hill * (3.0 - 2.0 * hill) * 0.9 + 0.1 * hill;
  }
  if (u_kind == 1) {
    // alpine: big peak shapes from two ridged octaves (sharp crests, deep notches), small jagged detail on top that
    // grows with height, so faces stay readable instead of breaking into spikes
    float f0 = k < 3 ? float(7 - k) : 4.0;
    float s = 0.0, a = 0.62, f = 1.0;
    for (int i = 0; i < 2; i++) { s += a * (1.0 - abs(n1(x * f * f0 + seed, f0 * f) * 2.0 - 1.0)); a *= 0.45; f *= 2.0; }
    float dt = 0.0; a = 0.5; f = 4.0;
    for (int i = 0; i < 4; i++) { dt += a * (1.0 - abs(n1(x * f * f0 + seed + 7.0, f0 * f) * 2.0 - 1.0)); a *= 0.5; f *= 2.0; }
    float pk = clamp(s / 0.9, 0.0, 1.0);
    return clamp(0.05 + pow(pk, 1.8) * 1.05 + (dt - 0.45) * 0.12 * (0.4 + pk), 0.0, 1.0);
  }
  if (u_kind == 2) {
    // dunes: sweeping asymmetric crests, a long windward rise and a short slip face, each crest its own height
    float f0 = float(10 - k - (k > 1 ? 1 : 0));
    float w = x * f0 + (n1(x * 3.0 + seed, 3.0) - 0.5) * 0.8;
    float c = fract(w);
    float crest = pow(smoothstep(0.0, 0.8, c), 1.4) * (1.0 - smoothstep(0.8, 1.0, c));
    return 0.08 + (0.4 + 0.6 * h1(mod(floor(w), f0) + seed)) * crest * 0.85;
  }
  // mesas: flat plateaus with abrupt vertical faces and a scree slope at their feet, open plain between buttes
  float f0 = float(6 - (k > 0 ? 1 : 0) - (k > 1 ? 1 : 0));
  float s = 0.0, a = 0.6, f = 1.0;
  for (int i = 0; i < 4; i++) { s += a * n1(x * f * f0 + seed, f0 * f); a *= 0.45; f *= 2.0; }
  float cliff = smoothstep(0.52, 0.535, s);
  float scree = smoothstep(0.42, 0.52, s);
  float top = 0.62 + 0.3 * smoothstep(0.66, 0.68, s); // some buttes stand a tier higher
  return 0.05 + scree * 0.18 + cliff * (top - 0.18);
}
void main() {
  vec2 st = gl_FragCoord.xy / u_size;
  if (u_mode == 0) {
    // row 0: four layers far to near, heights as a share of the landscape's maximum (far ridges sit lower);
    // row 1: each layer's slope (rise in layer heights per repeat, / 64 around 0.5), found here in float so the
    // lighting has no 8-bit steps
    const vec4 sc = vec4(0.42, 0.6, 0.8, 1.0);
    float dx = 0.5 / u_size.x;
    vec4 hA, hB, hC;
    for (int k = 0; k < 4; k++) { hA[k] = ridgeK(st.x, k); hB[k] = ridgeK(fract(st.x + dx * 96.0), k); hC[k] = ridgeK(fract(st.x - dx * 96.0 + 1.0), k); }
    o = st.y < 0.5 ? clamp(hA * sc, 0.0, 1.0) : clamp(0.5 + (hB - hC) * sc / (dx * 192.0) / 64.0, 0.0, 1.0);
  } else {
    float e = 1.0 / u_size.x;
    float h = groundH(st);
    float hx = groundH(st + vec2(e, 0.0)) - groundH(st - vec2(e, 0.0));
    float hz = groundH(st + vec2(0.0, e)) - groundH(st - vec2(0.0, e));
    o = vec4(clamp(h, 0.0, 1.0), clamp(0.5 - hx * 6.0, 0.0, 1.0), clamp(0.5 - hz * 6.0, 0.0, 1.0), n2(st * 32.0, 32.0));
  }
}`,zi=960,si=Ro.replace("__TERRAIN__",ws+`const float TERRAIN9_EYE = ${zi.toFixed(1)};
`+_s),ns={groundY:-1e3,tile:2400,haze:5200},Mt=[{id:"highlands",name:"Highlands",low:[.1,.085,.06],mid:[.13,.125,.12],high:[.07,.09,.05],slope:3,snowLine:9,strata:0,height:1,snowCap:0,fracture:.35,haze:1.1,air:[.62,.68,.75],airAmt:.55},{id:"alpine",name:"Alpine",low:[.085,.1,.125],mid:[.14,.155,.18],high:[.12,.15,.2],slope:3.6,snowLine:.7,strata:0,height:.95,snowCap:.42,fracture:.6,haze:.6,air:[.6,.72,.92],airAmt:.65},{id:"dunes",name:"Dunes",low:[.3,.2,.09],mid:[.36,.25,.11],high:[.4,.3,.14],slope:2.4,snowLine:9,strata:0,height:.7,snowCap:0,fracture:.05,haze:1.3,air:[.95,.76,.45],airAmt:.6},{id:"mesas",name:"Mesas",low:[.26,.11,.055],mid:[.2,.085,.045],high:[.32,.16,.07],slope:3,snowLine:9,strata:6,height:1,snowCap:0,fracture:.3,haze:1,air:[.95,.6,.4],airAmt:.5}],ve=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,yt=`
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
`,Kt=`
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
`,Dt=`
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
`,Mo=`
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
`,ii=`${ve}
uniform vec3 u_lightCol;
uniform mat3 u_key8;
uniform mat3 u_rim8;
uniform vec4 u_fx8;
uniform int u_face;
uniform float u_rough;
uniform float u_size;
out vec4 o;
#ifdef V9_SKYENV
${ys}
${xs}
#ifdef V9_TERRAIN
${ws}
const float TERRAIN9_EYE = ${zi.toFixed(1)};
${_s}
#endif
#endif
${Mo}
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
}`,So=`${ve}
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
}`,Fo=`${ve}
out vec4 o;
void main() {
  vec2 c = vec2(ivec2(gl_FragCoord.xy) - 16);
  o = vec4(fract(sin(dot(c, vec2(41.3, 289.1))) * 43758.5), fract(sin(dot(c, vec2(17.7, 93.9))) * 24634.6), 0.0, 1.0);
}`,Lo=`${ve}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,Vi=`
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
`,Co=`
float shellAt(vec2 g) {
  g = wp(g);
  float c = textureLod(u_cls, g / u_grid, 1.1).r;
  float s = smoothstep(0.18, 0.62, c);
  float breathe = 1.0 + 0.05 * sin(u_time * 1.6 + g.x * 0.37 + g.y * 0.23);
  return u_shell * s * (0.55 + 0.45 * s) * breathe * inside(g);
}
`;function Do(a){return`${ve}#define STYLE ${a}
#define CACHE_PASS 1
${yt}
${Vi}
#define heightLin shadowH
${Kt}
#undef heightLin
${Co}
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
}`}const Qt=`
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
`;function No(a,e){return`${ve}#define STYLE ${a}
${e?"#define CACHE 1":""}
${yt}
${Qt}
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
}`}function Po(a,e,t){return`${ve}#define STYLE ${a}
${e?"#define DIRECT 1":""}
${t?"#define CACHE 1":""}
${yt}
${Qt}
${Vi}
#define heightLin shadowH
${Kt}
#undef heightLin
${Dt}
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
}`}const Bo=`${ve}#define STYLE 3
${yt}
${Qt}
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
}`,Uo=`${ve}#define STYLE 3
${yt}
${Qt}
${Kt}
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
}`,Io=`
uniform sampler2D u_occ;
float shadowH(vec2 g, float lod) {
  float o = textureLod(u_occ, g / u_grid, lod).r;
  return max(heightLin(g, lod), smoothstep(0.15, 0.7, o) * 1.15 * inside(g));
}
#define heightLin shadowH
${Kt}
#undef heightLin
`,zo=`${ve}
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
}`,Vo=`${ve}
${yt}
${Io}
${Dt}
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
}`,ai=`${ve}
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
}`,Oo=`${ve}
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
}`,qo=`${ve}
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
${Dt}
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
}`,Ho=`${ve}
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
}`,qe=`${ve}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,oi=`${ve}
uniform int u_style;
uniform int u_direct;
in vec2 v_uv;
#ifdef V9_SKY
${ys}
uniform samplerCube u_sky9;
uniform vec3 u_eye9;
in vec4 v_far9;
#endif
#if defined(V9_TERRAIN) && defined(V9_SKY)
${ws}
${xs}
${_s}
#endif
out vec4 o;
${Dt}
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
  // with detail on, the sky above the land comes from the sky function itself: the cube holds the land at its own
  // (128 px) resolution, which showed as a dark halo above sharp silhouettes (v9.3 rework)
  if (u_fx9.z > 0.5) s9 = terrain9(d9, u_eye9, d9.y > -0.03 && d9.y < 0.2 ? sky9(d9) : s9, -1.0, cv9); // only near the land
  else cv9 = d9.y < 0.0 ? 1.0 : 0.0;
#endif
  s9 += u_sunA9.rgb * u_fx9.y * smoothstep(0.99986, 0.99993, dot(d9, u_sun9)) * (1.0 - cv9);
  c = mix(c, s9 * max(u_fx9.x, 1.0), min(u_fx9.x, 1.0));
#endif
  if (u_direct == 1) c = DISPLAY(c);
  o = vec4(c, 1.0);
}`,$o=`${ve}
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
}`,Go=`${ve}
uniform sampler2D u_src;
uniform vec2 u_dir;
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = texture(u_src, v_uv).rgb * 0.227;
  c += (texture(u_src, v_uv + u_dir * 1.385).rgb + texture(u_src, v_uv - u_dir * 1.385).rgb) * 0.316;
  c += (texture(u_src, v_uv + u_dir * 3.231).rgb + texture(u_src, v_uv - u_dir * 3.231).rgb) * 0.07;
  o = vec4(c, 1.0);
}`,Yo=`${ve}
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
${Dt}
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
}`,Xo=`#version 300 es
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
}`,Wo=`#version 300 es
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
}`,mt=[{name:"Low",pixelRatio:1,density:1,shadowSteps:5,bloom:!1,detail:0,shards:250,sparks:300,cache:2},{name:"Medium",pixelRatio:1.6,density:2,shadowSteps:7,bloom:!0,detail:.6,shards:600,sparks:700,cache:3},{name:"High",pixelRatio:2,density:2,shadowSteps:9,bloom:!0,detail:1,shards:1e3,sparks:1200,cache:4},{name:"Ultra",pixelRatio:0,density:3,shadowSteps:11,bloom:!0,detail:1,shards:1600,sparks:2e3,cache:5}],Te={env:1,tone:2,bloom:4,plate:8,coat:16,fire:32,haze:64,agx:128,gem:256,mat:512,bounce:1024};function jo(a){if(!a)return"";let e=`#define V8 1
#define FX8_U 1
uniform vec4 u_fx8;
uniform vec4 u_fx8b;
uniform int u_dbg8;
`;for(const[t,i]of Object.entries(Te))a&i&&(e+=`#define V8_${t.toUpperCase()} 1
`);return e}function ni(a){const e=o=>{const n=Math.hypot(o[0],o[1],o[2]);return o.map(r=>r/n)},t=(o,n)=>[o[1]*n[2]-o[2]*n[1],o[2]*n[0]-o[0]*n[2],o[0]*n[1]-o[1]*n[0]],i=o=>{const n=e(t(o,[0,0,1]));return new Float32Array([...o,...n,...t(n,o)])},s=e([a[0],a[1],a[2]+.18]);return{key:i(s),rim:i(e([-s[0],-s[1],.35]))}}const ce=8,Ze=16,ri=.6,qt=36,ci=[-1,-1,0,1,2,3,4];function Ko(a){let e=a*2654435761>>>0;return e^=e>>>15,e=Math.imul(e,2246822519)>>>0,e^=e>>>13,(e>>>8)/16777216}class Qo{constructor(e,t,i,s,o="materials"){h(this,"kind","engine");h(this,"view");h(this,"heatView",!1);h(this,"fieldF");h(this,"fieldHalf",!0);h(this,"lost",!1);h(this,"onLost",null);h(this,"onRestored",null);h(this,"style");h(this,"gl");h(this,"hdr",!1);h(this,"direct",!1);h(this,"vs");h(this,"occ");h(this,"levelApplied",-1);h(this,"cachePer",-1);h(this,"b2aCarry");h(this,"b2aParity",0);h(this,"time",0);h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"shards");h(this,"sparks");h(this,"frameMs",0);h(this,"uploadMs",0);h(this,"drawCalls",0);h(this,"tris",0);h(this,"instCount",0);h(this,"restores",0);h(this,"profile",!1);h(this,"phases",{});h(this,"phaseSum",null);h(this,"phaseFrames",0);h(this,"syncPx",new Uint8Array(4));h(this,"dbgUpBytes",0);h(this,"dbgPhysUp",!1);h(this,"gpuT",null);h(this,"skip",new Set);h(this,"syncFb",null);h(this,"P",{});h(this,"texField");h(this,"texAttr");h(this,"texOcc");h(this,"texCls");h(this,"texDyn");h(this,"texPhys");h(this,"texFlow");h(this,"dyn6");h(this,"dynamics",!0);h(this,"dynBuilt",!1);h(this,"physZero",!0);h(this,"physMs",0);h(this,"cache",null);h(this,"useCache",!1);h(this,"cacheEnabled",!0);h(this,"v7",!0);h(this,"v7Built",!1);h(this,"v7Shader",!1);h(this,"progSets",new Map);h(this,"cacheValid",!1);h(this,"texValid",!1);h(this,"tilesX");h(this,"tilesY");h(this,"tileChg");h(this,"tileDirty");h(this,"prev7");h(this,"prevTouch",{x:0,y:0,s:0});h(this,"cacheShare",1);h(this,"uploadsSkipped",0);h(this,"off7",new Set);h(this,"fx8",0);h(this,"fx8Built",0);h(this,"s8",new Float32Array([1,1,1,.7,1,1,1,1]));h(this,"s8shed",new Float32Array(4));h(this,"dbg8",0);h(this,"env8Tex",null);h(this,"env8Fb",null);h(this,"env8Prog",null);h(this,"bnc8Tex",null);h(this,"cell8Tex",null);h(this,"bnc8Fb",null);h(this,"bnc8Prog",null);h(this,"bnc8Dirty",!0);h(this,"bake8Always",!1);h(this,"bnc8Bakes",0);h(this,"bnc8Res",4);h(this,"forceDensity");h(this,"meshPer8",0);h(this,"env8Key","");h(this,"env8Progs",new Map);h(this,"fx9",0);h(this,"fx9Built",0);h(this,"s9",new Float32Array([1,1,0,0]));h(this,"ridge9Tex",null);h(this,"ground9Tex",null);h(this,"sky9Progs",new Map);h(this,"ter9Detail",!0);h(this,"ter9Bakes",0);h(this,"wx9Prog",null);h(this,"wx9Count",0);h(this,"landscape",0);h(this,"ter9Kind",-1);h(this,"ter9u",new Float32Array(4));h(this,"skyLook",0);h(this,"sky9Tex",null);h(this,"sky9Fb",null);h(this,"sky9Prog",null);h(this,"sky9Key","");h(this,"sky9Bakes",0);h(this,"fx9u",new Float32Array(4));h(this,"amb9",new Float32Array(6));h(this,"why7",{field:0,cls:0,dyn:0,phys:0,occ:0,shell:0,touch:0,full:0,tiles:0,b2a:0,ebr:0});h(this,"ebrScale",.8);h(this,"ebrIn",2);h(this,"ebrOut",45);h(this,"ebrArmed",!1);h(this,"ebrBusyN",0);h(this,"ebrMisses",[]);h(this,"ebrBusyRun",0);h(this,"ebrCalmRun",0);h(this,"ebrOn",!1);h(this,"sceneFrac",1);h(this,"quad");h(this,"relief",new Map);h(this,"micro",[]);h(this,"micro8",[]);h(this,"instBuf");h(this,"instF32");h(this,"instU8");h(this,"instAB");h(this,"kindCount",new Int32Array(6));h(this,"kindOff",new Int32Array(6));h(this,"partVao");h(this,"partBuf");h(this,"scene",null);h(this,"bloomA",[]);h(this,"bloomB",[]);h(this,"mats");h(this,"cell8Bakes",0);this.canvas=e,this.gw=t,this.gh=i,this.quality=s,this.view=new go(t,i),this.style=Ws[o],this.mats=js(this.style),this.vs=new bo(t,i),this.dyn6=new To(t,i),this.fieldF=new Float32Array(t*i*4),this.applyStyleShapes(),this.occ=new Uint8Array(t*i),this.tilesX=Math.ceil((t+ce*2)/Ze),this.tilesY=Math.ceil((i+ce*2)/Ze),this.tileChg=new Uint8Array(this.tilesX*this.tilesY),this.tileDirty=new Uint8Array(this.tilesX*this.tilesY),this.b2aCarry=new Uint8Array(this.tilesX*this.tilesY),this.prev7={field:new Uint8Array(t*i*4),attr:new Uint8Array(t*i*4),cls:new Uint8Array(t*i*4),dyn:new Float32Array(t*i*2),phys:new Uint8Array(t*i*4),flow:new Uint8Array(t*i*4),occ:new Uint8Array(t*i)};const n=t*i*3;this.instAB=new ArrayBuffer(n*20),this.instF32=new Float32Array(this.instAB),this.instU8=new Uint8Array(this.instAB),this.shards=new Js(1600),this.sparks=new Js(2e3);const r=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!r)throw new Error("WebGL 2 unavailable");this.initGL(r),e.addEventListener("webglcontextlost",c=>{c.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(r),this.lost=!1,this.restores++,this.levelApplied=-1,this.onRestored?.()}catch(c){console.warn("engine rebuild failed",c)}})}mark(e,t){if(this.gpuT&&this.gpuT.lap(e),!this.profile)return t;const i=this.gl;if(!this.syncFb){const n=i.createTexture();i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA8,1,1,0,i.RGBA,i.UNSIGNED_BYTE,null),this.syncFb=i.createFramebuffer(),i.bindFramebuffer(i.FRAMEBUFFER,this.syncFb),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,n,0)}const s=i.getParameter(i.FRAMEBUFFER_BINDING);i.bindFramebuffer(i.FRAMEBUFFER,this.syncFb),i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,this.syncPx),i.bindFramebuffer(i.FRAMEBUFFER,s);const o=performance.now();return this.phases[e]=(this.phases[e]??0)*.8+(o-t)*.2,this.phaseSum&&(this.phaseSum[e]=(this.phaseSum[e]??0)+(o-t),e==="pre"&&this.phaseFrames++),o}setFx8(e){this.gl.uniform4fv(e.u_fx8,this.s8.subarray(0,4)),e.u_dbg8&&this.gl.uniform1i(e.u_dbg8,this.dbg8),this.shed8?(this.s8shed.set(this.s8.subarray(4,8)),this.s8shed[2]=0,this.s8shed[3]=0,this.gl.uniform4fv(e.u_fx8b,this.s8shed)):this.gl.uniform4fv(e.u_fx8b,this.s8.subarray(4,8))}get shed8(){return this.ebrOn&&!this.off7.has("shed8")&&(this.fx8&(Te.mat|Te.bounce))!==0}setSky9(e){const t=this.gl,i=this.style,s=tt[this.skyLook]??tt[0],o=Ao(s,i.light.dir,i.light.color);if(t.uniform3fv(e.u_sun9,o.sun),t.uniform4fv(e.u_skyA9,o.A),t.uniform4fv(e.u_skyB9,o.B),t.uniform4fv(e.u_skyC9,o.C),t.uniform4fv(e.u_sunA9,o.S),this.fx9u[0]=this.s9[0],this.fx9u[1]=s.sun,this.fx9u[2]=this.ter9Detail?1:0,t.uniform4fv(e.u_fx9,this.fx9u),e.u_ter9){this.ter9u[0]=ns.groundY,this.ter9u[1]=ns.tile,this.ter9u[2]=ns.haze,this.ter9u[3]=this.s9[1],t.uniform4fv(e.u_ter9,this.ter9u);const n=Mt[this.landscape]??Mt[0];t.uniform4f(e.u_terA9,n.low[0],n.low[1],n.low[2],n.slope),t.uniform4f(e.u_terB9,n.mid[0],n.mid[1],n.mid[2],n.snowLine),t.uniform4f(e.u_terC9,n.high[0],n.high[1],n.high[2],n.strata),t.uniform4f(e.u_terD9,n.height*(.48+.52*this.view.vista),n.snowCap,n.fracture,n.haze),t.uniform4f(e.u_terE9,n.air[0],n.air[1],n.air[2],n.airAmt),this.ridge9Tex&&this.ground9Tex&&(t.activeTexture(t.TEXTURE13),t.bindTexture(t.TEXTURE_2D,this.ridge9Tex),t.uniform1i(e.u_ridge9,13),t.activeTexture(t.TEXTURE14),t.bindTexture(t.TEXTURE_2D,this.ground9Tex),t.uniform1i(e.u_ground9,14))}if(e.u_amb9){const n=Math.max(i.light.dir[1],0);for(let r=0;r<3;r++)this.amb9[r]=s.zenith[r]*.45+s.horizon[r]*.55,this.amb9[3+r]=s.ground[r]*(.35+.65*n)*.6+s.horizon[r]*.85*.4;t.uniform3fv(e.u_amb9,this.amb9)}}get sub8(){return this.v7&&this.fx8!==0&&!this.off7.has("sub8")&&this.quality.mode==="auto"&&this.quality.forceScale===void 0}applyStyleShapes(){this.vs.shapes=this.style.mats.map(e=>e?e.shape:{depth:0,cover:0,grain:0}),this.vs.maxDepth=this.style.maxDepth,this.vs.waveGain=this.style.wave??0}setStyle(e){this.style.id!==e&&(this.style=Ws[e],this.mats=js(this.style),this.applyStyleShapes(),this.vs.lastTick=-1,this.buildPrograms())}initGL(e){this.gl=e,this.relief.clear(),this.progSets.clear();const t=e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float");this.hdr=!!t,this.direct=!this.hdr,this.buildPrograms();const i=(r,c,l,f,u,d,m=e.UNSIGNED_BYTE)=>{const g=e.createTexture();return e.bindTexture(e.TEXTURE_2D,g),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,u?d?e.LINEAR_MIPMAP_LINEAR:e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,u?e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,l,r,c,0,f,m,null),d&&e.generateMipmap(e.TEXTURE_2D),g};e.pixelStorei(e.UNPACK_ALIGNMENT,1),this.fieldHalf=this.hdr,this.texField=this.fieldHalf?i(this.gw,this.gh,e.RGBA16F,e.RGBA,!0,!0,e.FLOAT):i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texAttr=i(this.gw,this.gh,e.RGBA8,e.RGBA,!1,!1),this.texOcc=i(this.gw,this.gh,e.R8,e.RED,!0,!0),this.texCls=i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texDyn=i(this.gw,this.gh,e.RG16F,e.RG,!0,!1,e.FLOAT),this.texPhys=i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.texFlow=i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.physZero=!1,this.cache=null,this.texValid=!1,this.cacheValid=!1,this.quad=e.createVertexArray(),e.bindVertexArray(this.quad);const s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.instBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.bufferData(e.ARRAY_BUFFER,this.instAB.byteLength,e.DYNAMIC_DRAW);const o=r=>{const c=e.createVertexArray();e.bindVertexArray(c);const l=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,r.pos,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);const f=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,r.nrm,e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,0,0);const u=e.createBuffer();return e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,u),e.bufferData(e.ELEMENT_ARRAY_BUFFER,r.idx,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.enableVertexAttribArray(2),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribDivisor(3,1),{vao:c,count:r.idx.length}};this.micro=Zs().map((r,c)=>Qs[c]?wo(r):r).map(o),this.micro8=Zs(!0).map(o),this.partVao=e.createVertexArray(),e.bindVertexArray(this.partVao);const n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.partBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.partBuf),e.bufferData(e.ARRAY_BUFFER,2e3*dt*4,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,dt*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,dt*4,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null),this.scene=null,this.syncFb=null,this.env8Tex=null,this.env8Fb=null,this.env8Prog=null,this.env8Key="",this.env8Progs.clear(),this.sky9Tex=null,this.sky9Fb=null,this.sky9Prog=null,this.sky9Key="",this.sky9Progs.clear(),this.ridge9Tex=null,this.ground9Tex=null,this.ter9Kind=-1,this.wx9Prog=null,this.bnc8Tex=null,this.bnc8Fb=null,this.bnc8Prog=null,this.bnc8Dirty=!0,this.cell8Tex=null,this.bloomA=[],this.bloomB=[]}get physOn(){return this.dynamics&&(this.style.phys??0)>0}buildPrograms(){const e=this.gl,t=Xs[this.style.id],i=this.useCache,s=this.physOn;this.dynBuilt=s,this.v7Built=this.v7,this.v7Shader=this.v7&&!this.off7.has("shader"),this.fx8Built=this.fx8,this.fx9Built=this.fx9&-97,this.cacheValid=!1,this.texValid=!1;const o=(s?`#define DYN 1
`:"")+(this.v7Shader?`#define V7 1
`:"")+jo(this.fx8)+(this.fx8&&this.hdr&&!this.off7.has("cell8")?`#define CELL8 1
`:""),n=o,r=o+ti(this.fx9&-97),c=d=>n?d.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+n):d,l=d=>r?d.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+r):d,f=`${t}|${i}|${this.direct}|${r}`,u=this.progSets.get(f);if(u){this.P=u;return}if(this.progSets.size>=4){const[d,m]=this.progSets.entries().next().value;if(this.progSets.delete(d),m!==this.P)for(const g of Object.values(m))e.deleteProgram(g.prog)}this.P={surface:Z(e,l(No(t,i)),l(Po(t,this.direct,i)),"surface"),cache:Z(e,Lo,l(Do(t)),"cache"),...i&&t===3?{shell:Z(e,l(Bo),l(Uo),"shell")}:{},nano:Z(e,l(zo),l(Vo),"nano"),spark:Z(e,ai,l(Oo),"spark"),shard:Z(e,ai,l(qo),"shard"),bg:Z(e,qe,c(oi),"bg"),bgFar:Z(e,l(Ho),l(oi),"bg-far"),bright:Z(e,qe,l($o),"bright"),blur:Z(e,qe,l(Go),"blur"),comp:Z(e,qe,l(Yo),"composite")},this.progSets.set(f,this.P)}reliefMesh(e){const t=this.relief.get(e);if(t)return t;const i=this.gl,s=xo(-ce,-ce,this.gw+ce,this.gh+ce,e),o=i.createVertexArray();i.bindVertexArray(o);const n=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,n),i.bufferData(i.ARRAY_BUFFER,s.pos,i.STATIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,0,0);const r=i.createBuffer();i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,r),i.bufferData(i.ELEMENT_ARRAY_BUFFER,s.idx,i.STATIC_DRAW),i.bindVertexArray(null);const c={vao:o,count:s.idx.length,type:i.UNSIGNED_INT};return this.relief.set(e,c),c}get level(){return mt[this.quality.level]}resize(e,t,i,s=0,o=0,n=0,r=0){this.view.layout(e,t,i,s,o,n,r),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}freeT(e){if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.tex),e.depth&&t.deleteRenderbuffer(e.depth)}makeT(e,t,i){const s=this.gl,o=s.createTexture();s.bindTexture(s.TEXTURE_2D,o),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texImage2D(s.TEXTURE_2D,0,s.RGBA16F,e,t,0,s.RGBA,s.HALF_FLOAT,null);const n=s.createFramebuffer();s.bindFramebuffer(s.FRAMEBUFFER,n),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,o,0);let r=null;i&&(r=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,r),s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_COMPONENT24,e,t),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,r));const c=s.checkFramebufferStatus(s.FRAMEBUFFER)===s.FRAMEBUFFER_COMPLETE;s.bindFramebuffer(s.FRAMEBUFFER,null);const l={fb:n,tex:o,depth:r,w:e,h:t};return c?l:(this.freeT(l),null)}applyQuality(){const e=this.quality.level,t=this.v7&&!this.sub8?this.quality.scale:1,i=e+t*16+(this.sub8?64:0);if(i===this.levelApplied)return;this.levelApplied=i;const s=mt[e],o=this.view,n=(s.pixelRatio===0?o.dpr:Math.min(o.dpr,s.pixelRatio))*t,r=Math.max(1,Math.round(o.cssW*n)),c=Math.max(1,Math.round(o.cssH*n));if((this.canvas.width!==r||this.canvas.height!==c)&&(this.canvas.width=r,this.canvas.height=c),this.freeT(this.scene),this.bloomA.forEach(f=>this.freeT(f)),this.bloomB.forEach(f=>this.freeT(f)),this.scene=null,this.bloomA=[],this.bloomB=[],this.hdr)if(this.scene=this.makeT(r,c,!0),!this.scene)this.hdr=!1,this.direct=!0,this.buildPrograms();else for(const f of[2,4,8]){const u=this.makeT(Math.max(1,Math.round(r/f)),Math.max(1,Math.round(c/f)),!1),d=this.makeT(Math.max(1,Math.round(r/f)),Math.max(1,Math.round(c/f)),!1);u&&d&&(this.bloomA.push(u),this.bloomB.push(d))}this.v7&&this.cache!==null&&this.cachePer===s.cache&&this.useCache===(this.hdr&&this.cacheEnabled)||this.buildCache(s.cache),this.cachePer=s.cache,this.shards.cap=Math.min(this.shards.capacity,s.shards),this.sparks.cap=Math.min(this.sparks.capacity,s.sparks)}freeCache(){const e=this.cache;if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.a),t.deleteTexture(e.b),this.cache=null}buildCache(e){const t=this.gl;this.freeCache();let i=this.hdr&&this.cacheEnabled;if(i){const s=(this.gw+ce*2)*e+1,o=(this.gh+ce*2)*e+1,n=()=>{const f=t.createTexture();return t.bindTexture(t.TEXTURE_2D,f),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,s,o,0,t.RGBA,t.HALF_FLOAT,null),f},r=n(),c=n(),l=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,l),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,r,0),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT1,t.TEXTURE_2D,c,0),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),i=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),i?this.cache={fb:l,a:r,b:c,w:s,h:o}:(t.deleteFramebuffer(l),t.deleteTexture(r),t.deleteTexture(c))}this.cacheValid=!1,i!==this.useCache&&(this.useCache=i,this.buildPrograms())}diff7(e,t){const i=this.vs,s=this.prev7,o=this.gw,n=this.gw*this.gh,r=i.field,c=i.attr,l=i.cls,f=i.dyn,u=this.dyn6.phys,d=this.dyn6.flow,m=this.occ,g=this.tilesX,b=this.tileChg,v=this.physOn,x=this.style.id==="nano",y=this.style.id==="materials"&&(this.style.shell??0)>0;b.fill(0);let R=!1;const w=this.why7;w.field=w.cls=w.dyn=w.phys=w.occ=w.shell=w.touch=0;for(let T=0;T<n;T++){const _=T*4;let L=!1;if(r[_]!==s.field[_]||r[_+1]!==s.field[_+1]||r[_+3]!==s.field[_+3]?(L=!0,e.field=!0,w.field++):r[_+2]!==s.field[_+2]&&(e.field=!0),(l[_]!==s.cls[_]||l[_+1]!==s.cls[_+1]||l[_+2]!==s.cls[_+2]||l[_+3]!==s.cls[_+3])&&(L=!0,e.cls=!0,w.cls++),f[T*2]!==s.dyn[T*2]?(L=!0,e.dyn=!0,w.dyn++):f[T*2+1]!==s.dyn[T*2+1]&&(e.dyn=!0),!e.attr&&(c[_]!==s.attr[_]||c[_+1]!==s.attr[_+1]||c[_+2]!==s.attr[_+2]||c[_+3]!==s.attr[_+3])&&(e.attr=!0),v&&(u[_]!==s.phys[_]||u[_+1]!==s.phys[_+1]||u[_+3]!==s.phys[_+3]||d[_+3]!==s.flow[_+3]?(L=!0,e.phys=!0,w.phys++):(u[_+2]!==s.phys[_+2]||d[_]!==s.flow[_]||d[_+1]!==s.flow[_+1]||d[_+2]!==s.flow[_+2])&&(e.phys=!0)),t&&m[T]!==s.occ[T]&&(e.occ=!0,x&&(L=!0,w.occ++)),y&&l[_]>0&&(L=!0,w.shell++),L){R=!0;const P=T%o,F=T/o|0;b[(F+ce>>4)*g+(P+ce>>4)]=1}}const A=this.touch,E=this.prevTouch;if((A.s>0||E.s>0)&&(A.s!==E.s||A.x!==E.x||A.y!==E.y)){R=!0,w.touch=1;for(const T of[A,E]){const _=Math.max(0,Math.floor((T.x-qt+ce)/Ze)),L=Math.min(g-1,Math.floor((T.x+qt+ce)/Ze)),P=Math.max(0,Math.floor((T.y-qt+ce)/Ze)),F=Math.min(this.tilesY-1,Math.floor((T.y+qt+ce)/Ze));for(let D=P;D<=F;D++)for(let B=_;B<=L;B++)b[D*g+B]=1}}if(!R)return this.tileDirty.fill(0),!1;const S=this.tilesY,k=this.tileDirty;for(let T=0;T<S;T++)for(let _=0;_<g;_++){let L=0;for(let P=-1;P<=1&&!L;P++){const F=T+P;if(!(F<0||F>=S))for(let D=-1;D<=1;D++){const B=_+D;if(B>=0&&B<g&&b[F*g+B]){L=1;break}}}k[T*g+_]=L}return!0}keep7(e){const t=this.vs,i=this.prev7;i.field.set(t.field),i.attr.set(t.attr),i.cls.set(t.cls),i.dyn.set(t.dyn),this.physOn&&(i.phys.set(this.dyn6.phys),i.flow.set(this.dyn6.flow)),e&&i.occ.set(this.occ),this.prevTouch.x=this.touch.x,this.prevTouch.y=this.touch.y,this.prevTouch.s=this.touch.s}snap(){this.vs.lastTick=-1}setTouch(e,t,i){this.touch.on=i,i&&(this.touch.x=e,this.touch.y=t),this.vs.touch.on=i,i&&(this.vs.touch.x=e,this.vs.touch.y=t)}spawnEvents(e){const t=this.vs.events,i=this.style,s=this.level,o=Math.min(t.count,s.shards>500?140:60);for(let r=0;r<o;r++){const c=t.count<=o?r:Math.floor(r*t.count/o),l=t.x[c]+.5,f=t.y[c]+.5,u=t.mat[c],d=i.mats[u]?.albedo??[1,1,1],m=i.id==="materials";if(t.kind[c]===Yt){const g=e.temp[t.y[c]*e.w+t.x[c]]>.6;if(m&&u===p.CRYSTAL){for(let b=0;b<3;b++){const v=Math.random()*Math.PI*2,x=4+Math.random()*6;this.shards.spawn(l,f,1.4,Math.cos(v)*x,Math.sin(v)*x-2,4+Math.random()*5,.7+Math.random()*.7,.22+Math.random()*.2,d[0]*.8+.2,d[1]*.8+.2,d[2]*.8+.2,NaN,NaN,1)}this.sparks.spawn(l,f,1.8,0,0,0,.45,1.1,d[0],d[1],d[2],NaN,NaN,3,0)}else if(m&&u===p.REPLICATOR){const b=Math.random()*Math.PI*2,v=1.5+Math.random()*2.5;this.shards.spawn(l,f,1.2,Math.cos(b)*v,Math.sin(b)*v,2+Math.random()*2,.9+Math.random()*.7,.26+Math.random()*.18,d[0],d[1],d[2],NaN,NaN,2,.6),Math.random()<.6&&this.sparks.spawn(l,f,1.6,(Math.random()-.5)*2,(Math.random()-.5)*2,1+Math.random(),1.4+Math.random()*1.2,.18,.5,.95,.75,NaN,NaN,1,-.15)}else if(m&&u===p.MESH){for(let b=0;b<2;b++){const v=Math.random()*Math.PI*2,x=2+Math.random()*4;this.shards.spawn(l,f,1,Math.cos(v)*x,Math.sin(v)*x-1,2+Math.random()*3,.6+Math.random()*.6,.2,.5,.52,.6,NaN,NaN,3)}this.sparks.spawn(l,f,1.3,(Math.random()-.5)*4,(Math.random()-.5)*4,1.5,.6,.2,.55,.7,1,NaN,NaN,2,.1)}else{const b=u===p.REPLICATOR?1:2;for(let v=0;v<b;v++){const x=Math.random()*Math.PI*2,y=2+Math.random()*5;this.shards.spawn(l,f,1.2,Math.cos(x)*y,Math.sin(x)*y-2,3+Math.random()*5,.7+Math.random()*.8,.16+Math.random()*.18,d[0],d[1],d[2])}}g&&this.sparks.spawn(l,f,1.5,(Math.random()-.5)*6,-3-Math.random()*4,2+Math.random()*3,.5+Math.random()*.5,.35,1,.45,.12)}else if(t.kind[c]===gs){const g=Math.random()*Math.PI*2,b=2+Math.random()*2.5,v=m?u===p.CRYSTAL?3:u===p.REPLICATOR?1:u===p.MESH?2:0:0,x=v===2?b*1.8:b;this.sparks.spawn(l+Math.cos(g)*x,f+Math.sin(g)*x,2.5,0,0,0,.32,v===2?.25:.4,d[0]*.9+.2,d[1]*.9+.2,d[2]*.9+.2,l,f,v)}}const n=this.vs.field;for(let r=0;r<24;r++){const c=Math.random()*e.n|0;if(n[c*4+2]>170&&Math.random()<.5){const l=e.params.gx,f=e.params.gy;this.sparks.spawn(c%e.w+Math.random(),(c/e.w|0)+Math.random(),1+Math.random()*2,-l*3+(Math.random()-.5)*2,-f*3-Math.random()*3-(f===0?2:0),1+Math.random()*2,.8+Math.random()*.9,.22,1,.42+Math.random()*.2,.1)}}}spawnDebris(){const e=this.dyn6.debris,t=this.style;for(let i=0;i<e.count;i++){const s=e.mat[i],o=t.mats[s]?.albedo??[1,1,1],n=Math.random()*Math.PI*2,r=1.5+Math.random()*3;s===p.CRYSTAL?this.shards.spawn(e.x[i],e.y[i],1.6,Math.cos(n)*r,Math.sin(n)*r,3+Math.random()*4,.6+Math.random()*.6,.18+Math.random()*.14,o[0]*.8+.2,o[1]*.8+.2,o[2]*.8+.2,NaN,NaN,1):this.shards.spawn(e.x[i],e.y[i],1.4,Math.cos(n)*r,Math.sin(n)*r,2+Math.random()*3,.5+Math.random()*.5,.16,.5,.52,.6,NaN,NaN,3)}}packInstances(e){const t=this.vs,i=t.presence,s=t.visMat,o=this.gw,n=e.n,r=this.kindCount,c=this.style.id==="materials";r.fill(0);for(let g=0;g<n;g++){const b=s[g];if(b===0||i[g]<.02||c&&b!==p.MESH)continue;const v=ci[b];if(!(v<0)&&(r[v]++,b===p.MESH)){const y=g%o+1<o?e.type[g+1]:0,R=g+o<n?e.type[g+o]:0;(y===p.MESH||y===p.WALL)&&r[5]++,(R===p.MESH||R===p.WALL)&&r[5]++}}let l=0;for(let g=0;g<6;g++)this.kindOff[g]=l,l+=r[g];const f=this.kindOff.slice(),u=this.instF32,d=this.instU8,m=(g,b,v,x,y,R,w)=>{const A=f[g]++;u[A*5]=b,u[A*5+1]=v,u[A*5+2]=x,u[A*5+3]=y;const E=A*20+16;d[E]=w,d[E+1]=e.energy[R],d[E+2]=e.gene[R],d[E+3]=Math.min(255,e.temp[R]*255)|0};for(let g=0;g<n;g++){const b=s[g];if(b===0||i[g]<.02||c&&b!==p.MESH)continue;const v=ci[b];if(v<0)continue;const x=g%o,y=g/o|0;if(m(v,x,y,i[g],Ko(g),g,b),b===p.MESH){const R=x+1<o?e.type[g+1]:0,w=g+o<n?e.type[g+o]:0;(R===p.MESH||R===p.WALL)&&m(5,x,y,i[g],0,g,b),(w===p.MESH||w===p.WALL)&&m(5,x,y,i[g],-Math.PI/2,g,b)}}return l}organicRows(){const e=this.vs.cls,t=this.gw;let i=!1,s=-1,o=-1;for(let n=0;n<e.length;n+=4){const r=e[n];if(r>0){const c=(n>>2)/t|0;s<0&&(s=c),o=c,r>40&&(i=!0)}}return i?[s,o]:null}bindCommon(e){const t=this.gl,i=e.u,s=this.style,o=this.level;if(t.useProgram(e.prog),t.uniformMatrix4fv(i.u_viewProj,!1,this.view.viewProj),t.uniform2f(i.u_grid,this.gw,this.gh),t.uniform1f(i.u_maxDepth,s.maxDepth),t.uniform4fv(i.u_iso,s.iso),t.uniform4f(i.u_touch,this.touch.x,this.touch.y,this.touch.s,3.5),t.uniform1f(i.u_time,this.time),t.uniform3fv(i.u_eye,this.view.eye),t.uniform3fv(i.u_lightDir,s.light.dir),t.uniform3fv(i.u_lightCol,s.light.color),this.fx8){if(this.setFx8(i),i.u_env8&&this.env8Tex){const r=ni(s.light.dir);t.uniformMatrix3fv(i.u_key8,!1,r.key),t.uniformMatrix3fv(i.u_rim8,!1,r.rim),t.activeTexture(t.TEXTURE9),t.bindTexture(t.TEXTURE_CUBE_MAP,this.env8Tex),t.uniform1i(i.u_env8,9)}this.fx9&O.skyEnv&&this.setSky9(i),i.u_bounce8&&this.bnc8Tex&&(t.activeTexture(t.TEXTURE10),t.bindTexture(t.TEXTURE_2D,this.bnc8Tex),t.uniform1i(i.u_bounce8,10)),i.u_cell8&&(this.cell8Tex||this.bakeCell8(),t.activeTexture(t.TEXTURE11),t.bindTexture(t.TEXTURE_2D,this.cell8Tex),t.uniform1i(i.u_cell8,11))}t.uniform1f(i.u_detail,o.detail),t.uniform1i(i.u_shadowSteps,o.shadowSteps),t.uniform4fv(i.u_mA,this.mats.A),t.uniform4fv(i.u_mB,this.mats.B),t.uniform3fv(i.u_mE,this.mats.E),t.uniform4fv(i.u_plate,s.plate),t.uniform1i(i.u_direct,this.direct?1:0),t.uniform1f(i.u_heatView,this.heatView?1:0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texField),t.uniform1i(i.u_field,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.texAttr),t.uniform1i(i.u_attr,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.texOcc),t.uniform1i(i.u_occ,2),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.texCls),t.uniform1i(i.u_cls,3),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,this.texDyn),t.uniform1i(i.u_dyn,4),i.u_phys&&(t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,this.texPhys),t.uniform1i(i.u_phys,7)),i.u_flow&&(t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,this.texFlow),t.uniform1i(i.u_flow,8)),t.uniform1f(i.u_wave,s.wave??0),t.uniform1f(i.u_shell,s.shell??0);const n=.5/o.cache;t.uniform4f(i.u_cacheRect,-ce-n,-ce-n,this.gw+ce+n,this.gh+ce+n),this.cache&&i.u_cacheA&&(t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,this.cache.a),t.uniform1i(i.u_cacheA,5),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,this.cache.b),t.uniform1i(i.u_cacheB,6))}draw(e,t,i){const s=this.gl;if(this.lost||s.isContextLost())return;const o=performance.now();this.gpuT?.frameStart(),this.dbgUpBytes=0,this.dbgPhysUp=!1;let n=this.mark("pre",o);this.applyQuality();const r=this.level,c=Math.min(Math.max(i,0),100)/1e3;this.time=(this.time+c)%3600,this.touch.s+=((this.touch.on?1:0)-this.touch.s)*(1-Math.exp(-c*14));const l=this.vs.update(e,Math.min(i,100));if(l?(this.shards.clear(),this.sparks.clear()):this.spawnEvents(e),this.quality.fine!==this.v7&&(this.quality.fine=this.v7,this.quality.scaleIdx=0),this.quality.v8=this.v7&&this.fx8!==0&&!this.off7.has("ng8"),(this.physOn!==this.dynBuilt||this.v7!==this.v7Built||(this.v7&&!this.off7.has("shader"))!==this.v7Shader||this.fx8!==this.fx8Built||(this.fx9&-97)!==this.fx9Built)&&this.buildPrograms(),(this.fx9&(O.sky|O.terrain))===(O.sky|O.terrain)&&this.bakeTerrain9(),this.fx8&Te.env&&this.bakeEnv8(),this.fx9&O.sky&&this.bakeSky9(),this.physOn){const I=performance.now();this.dyn6.update(e,this.vs,Math.min(i,100),l,this.vs.touch),this.spawnDebris(),this.dyn6.idle&&this.physZero||(s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,this.texPhys),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.dyn6.phys),s.bindTexture(s.TEXTURE_2D,this.texFlow),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.dyn6.flow),this.physZero=this.dyn6.idle,this.dbgPhysUp=!0),this.physMs=this.physMs*.9+(performance.now()-I)*.1}const f=this.vs.presence,u=this.style.id==="nano"||this.style.id==="materials";if(this.style.id==="nano")for(let I=0;I<this.occ.length;I++)this.occ[I]=f[I]*255|0;else if(u){const I=this.vs.visMat;for(let N=0;N<this.occ.length;N++)this.occ[N]=I[N]===p.MESH?f[N]*255|0:0}const d=u,m={field:!0,attr:!0,cls:!0,dyn:!0,phys:!0,occ:!0};let g=!0,b=!0;this.v7&&(this.texValid&&this.cacheValid&&!l&&(m.field=m.attr=m.cls=m.dyn=m.phys=m.occ=!1,b=this.diff7(m,d),g=!1,this.ebrPlan(i),b=this.b2aPlan(b)||b),(!this.cacheValid||l)&&(g=!0,b=!0),l&&(this.ebrOn=!1,this.ebrBusyRun=0,this.ebrCalmRun=0),(!this.texValid||l)&&(m.field=m.attr=m.cls=m.dyn=m.occ=!0),this.off7.has("tiles")&&(g=!0,b=!0),this.skip.has("cache")&&this.cacheValid&&!l&&(g=!1,b=!1),this.off7.has("uploads")&&(m.field=m.attr=m.cls=m.dyn=m.phys=m.occ=!0)),s.activeTexture(s.TEXTURE0);let v=0;if(m.field){if(s.bindTexture(s.TEXTURE_2D,this.texField),this.fieldHalf){const I=this.vs.field,N=this.fieldF;for(let H=0;H<I.length;H++)N[H]=I[H]*(1/255);s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.FLOAT,this.fieldF)}else s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.field);s.generateMipmap(s.TEXTURE_2D)}else v++;m.attr?(s.bindTexture(s.TEXTURE_2D,this.texAttr),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.attr)):v++,m.cls?(s.bindTexture(s.TEXTURE_2D,this.texCls),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.cls),s.generateMipmap(s.TEXTURE_2D)):v++,m.dyn?(s.bindTexture(s.TEXTURE_2D,this.texDyn),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RG,s.FLOAT,this.vs.dyn)):v++,d&&(m.occ?(s.bindTexture(s.TEXTURE_2D,this.texOcc),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RED,s.UNSIGNED_BYTE,this.occ),s.generateMipmap(s.TEXTURE_2D)):v++),this.uploadsSkipped=v,(m.field||m.cls)&&(this.bnc8Dirty=!0);{const I=this.gw*this.gh;let N=0;m.field&&(N+=I*(this.fieldHalf?16:4)),m.attr&&(N+=I*4),m.cls&&(N+=I*4),m.dyn&&(N+=I*8),d&&m.occ&&(N+=I),this.dbgPhysUp&&(N+=I*8),this.dbgUpBytes=N}this.v7&&(this.keep7(d),this.texValid=!0);let x=0;d&&(x=this.packInstances(e),s.bindBuffer(s.ARRAY_BUFFER,this.instBuf),s.bufferSubData(s.ARRAY_BUFFER,0,this.instU8,0,x*20),this.dbgUpBytes+=x*20),this.instCount=x,this.shards.step(c,e.params.gx,e.params.gy,14,1.2),this.sparks.step(c,e.params.gx,e.params.gy,2,1.8);const y=this.shards.pack(!1),R=this.sparks.pack(!0);this.uploadMs=performance.now()-o,n=this.mark("upload",n);let w=0;const A=this.view;A.update();const E=A.viewM,S=[E[0],E[4],E[8]],k=[E[1],E[5],E[9]],T=this.v7&&!this.off7.has("b1");if(this.cache&&this.useCache){const I=this.cache;s.bindFramebuffer(s.FRAMEBUFFER,I.fb),s.viewport(0,0,I.w,I.h),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.activeTexture(s.TEXTURE5),s.bindTexture(s.TEXTURE_2D,null),s.activeTexture(s.TEXTURE6),s.bindTexture(s.TEXTURE_2D,null);const N=this.P.cache;if(this.why7.full=!this.v7||g?1:0,this.why7.tiles=0,!this.v7||g)this.b2aCarry.fill(0),this.why7.b2a=0,T&&s.clear(s.COLOR_BUFFER_BIT),s.useProgram(N.prog),this.bindCommon(N),s.bindVertexArray(this.quad),s.drawArrays(s.TRIANGLE_STRIP,0,4),w++,this.cacheShare=this.cacheShare*.9+.1;else if(b){s.useProgram(N.prog),this.bindCommon(N),s.bindVertexArray(this.quad),s.enable(s.SCISSOR_TEST);const H=r.cache,$=this.tilesX,q=this.tilesY,z=this.tileDirty,W=(G,te,ue)=>G>=ue?te:G*Ze*H;let ee=0;for(let G=0;G<q;G++){let te=0;for(;te<$;){if(!z[G*$+te]){te++;continue}let ue=te;for(;ue+1<$&&z[G*$+ue+1];)ue++;let Fe=G;const ie=U=>{for(let j=te;j<=ue;j++)if(!z[U*$+j])return!1;return(te===0||!z[U*$+te-1])&&(ue===$-1||!z[U*$+ue+1])};for(;Fe+1<q&&ie(Fe+1);)Fe++;const se=W(te,I.w,$),Y=W(ue+1,I.w,$),X=W(G,I.h,q),Q=W(Fe+1,I.h,q);s.scissor(se,X,Y-se,Q-X),s.drawArrays(s.TRIANGLE_STRIP,0,4),w++;for(let U=G;U<=Fe;U++)for(let j=te;j<=ue;j++)z[U*$+j]=0,ee++;te=ue+1}}s.disable(s.SCISSOR_TEST),this.cacheShare=this.cacheShare*.9+ee/($*q)*.1,this.why7.tiles=ee}else this.cacheShare*=.9;this.cacheValid=!0,n=this.mark("cache",n)}this.fx8&Te.bounce&&!this.shed8&&(this.bnc8Dirty||this.bake8Always||!this.bnc8Tex)&&(this.bakeBounce8(),w++,n=this.mark("bake8",n));const _=this.scene;s.bindFramebuffer(s.FRAMEBUFFER,_?_.fb:null);const L=this.v7?this.quality.scale:1,P=_&&this.sub8?this.ebrOn?Math.min(L,this.ebrScale):L:_&&this.ebrOn?Math.min(1,this.ebrScale/L):1,F=_?Math.max(1,Math.round(_.w*P)):this.canvas.width,D=_?Math.max(1,Math.round(_.h*P)):this.canvas.height;this.sceneFrac=P,this.why7.ebr=P<1?1:0,s.viewport(0,0,F,D),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.depthMask(!0),s.clear(T?s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT:s.DEPTH_BUFFER_BIT);let B=w,le=0;const C=this.v7,K=this.forceDensity!==void 0&&this.fx8!==0?this.forceDensity:r.density;this.meshPer8=K;const V=this.reliefMesh(K),J=I=>{const N=I?this.P.bgFar:this.P.bg;s.useProgram(N.prog),s.uniform1i(N.u.u_style,Xs[this.style.id]),s.uniform1i(N.u.u_direct,this.direct?1:0),this.fx8&&this.setFx8(N.u),I&&this.fx9&O.sky&&this.sky9Tex&&(this.ter9Detail=!(this.ebrOn&&!this.off7.has("shed9")),this.setSky9(N.u),s.uniformMatrix4fv(N.u.u_inv9,!1,A.inv),s.uniform3fv(N.u.u_eye9,A.eye),s.activeTexture(s.TEXTURE12),s.bindTexture(s.TEXTURE_CUBE_MAP,this.sky9Tex),s.uniform1i(N.u.u_sky9,12)),s.bindVertexArray(this.quad),s.drawArrays(s.TRIANGLE_STRIP,0,4),B++},ye=()=>{if(!(d&&x>0)||this.skip.has("micro"))return;const I=this.P.nano;this.bindCommon(I);for(let N=0;N<6;N++){const H=this.kindCount[N];if(!H)continue;const q=this.style.id==="materials"&&(N===2||N===5)&&(r.detail<1||H>2500)?N===2?6:7:N,z=this.fx8!==0&&!this.off7.has("hull8"),W=(z?this.micro8:this.micro)[q];C&&(z?_o:Qs)[q]&&!this.off7.has("cull")&&!this.off7.has("cull"+q)?s.enable(s.CULL_FACE):s.disable(s.CULL_FACE),s.bindVertexArray(W.vao),s.bindBuffer(s.ARRAY_BUFFER,this.instBuf);const ee=this.kindOff[N]*20;s.vertexAttribPointer(2,4,s.FLOAT,!1,20,ee),s.vertexAttribPointer(3,4,s.UNSIGNED_BYTE,!0,20,ee+16),s.uniform1i(I.u.u_kind,N),s.uniform1f(I.u.u_zBase,this.style.id==="materials"?.55:0),s.uniform1i(I.u.u_v5,this.style.id==="materials"?1:0),s.drawElementsInstanced(s.TRIANGLES,W.count,s.UNSIGNED_SHORT,0,H),B++,le+=W.count/3*H}s.disable(s.CULL_FACE)},oe=()=>{this.bindCommon(this.P.surface),s.bindVertexArray(V.vao),this.skip.has("surface")||s.drawElements(s.TRIANGLES,V.count,V.type,0),B++,le+=V.count/3};!C||this.off7.has("order")?(J(!1),s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),oe(),n=this.mark("surface",n),ye()):(s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),ye(),n=this.mark("micro",n),s.depthFunc(s.LESS),oe(),s.depthFunc(s.LEQUAL),s.depthMask(!1),J(!0),s.depthMask(!0),n=this.mark("surface",n));const De=this.P.shell,Ne=De&&r.detail>0&&(this.style.shell??0)>0?this.organicRows():null;if(De&&Ne&&!this.skip.has("shell")){if(this.bindCommon(De),s.bindVertexArray(V.vao),s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.depthMask(!1),!C||this.off7.has("shellrows"))s.drawElements(s.TRIANGLES,V.count,V.type,0);else{const I=K,N=(this.gw+ce*2)*I,H=(this.gh+ce*2)*I,$=Math.max(0,Math.floor((Ne[0]-10+ce)*I)),q=Math.min(H,Math.ceil((Ne[1]+11+ce)*I));q>$&&s.drawElements(s.TRIANGLES,(q-$)*N*6,V.type,$*N*6*4)}s.depthMask(!0),s.disable(s.BLEND),B++,le+=V.count/3}if(C?n=this.mark("shell",n):n=this.mark("micro",n),y+R>0&&!this.skip.has("particles")){s.bindVertexArray(this.partVao),s.bindBuffer(s.ARRAY_BUFFER,this.partBuf);const I=(N,H,$)=>{s.bufferSubData(s.ARRAY_BUFFER,0,N.out,0,H*dt),s.useProgram($.prog),s.uniformMatrix4fv($.u.u_viewProj,!1,A.viewProj),s.uniform3fv($.u.u_camR,S),s.uniform3fv($.u.u_camU,k),s.uniform3fv($.u.u_eye,A.eye),s.uniform3fv($.u.u_lightDir,this.style.light.dir),s.uniform3fv($.u.u_lightCol,this.style.light.color),s.uniform1i($.u.u_direct,this.direct?1:0),this.fx8&&this.setFx8($.u),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,H),B++,le+=H*2};y&&(s.enable(s.BLEND),s.blendFunc(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA),I(this.shards,y,this.P.shard)),R&&(s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE),s.depthMask(!1),I(this.sparks,R,this.P.spark),s.depthMask(!0)),s.disable(s.BLEND)}if(this.fx9&(O.rain|O.snow)&&this.s9[2]>0&&!this.skip.has("weather")){this.wx9Prog||(this.wx9Prog=Z(s,Xo,Wo,"weather9"));const I=this.wx9Prog,N=I.u,H=(this.fx9&O.snow)!==0,$=this.ebrOn&&!this.off7.has("shed9"),q=Math.round((H?900:1400)*Math.min(1,this.s9[2])*($?.5:1));if(this.wx9Count=q,q>0){s.useProgram(I.prog),s.uniformMatrix4fv(N.u_viewProj,!1,A.viewProj),s.uniform3fv(N.u_eye,A.eye),s.uniform3fv(N.u_camR,S),s.uniform3fv(N.u_camU,k),s.uniform3f(N.u_camF,-E[2],-E[6],-E[10]);const z=Math.tan(A.fovy/2),W=Math.hypot(A.eye[0]-A.camera.cx,A.eye[1]+A.camera.cy,A.eye[2]-1.2);s.uniform4f(N.u_frus,z*(A.cssW/A.cssH),z,W*.15,W*3),s.uniform4f(N.u_wx9,this.time,H?1:0,this.s9[3],2*z/A.cssH);const ee=tt[this.skyLook]??tt[0],G=this.style.light.color,te=H?[.9,.2,.05]:[.5,.06,0];s.uniform3f(N.u_wxCol9,ee.horizon[0]*te[0]+G[0]*te[1]+te[2],ee.horizon[1]*te[0]+G[1]*te[1]+te[2],ee.horizon[2]*te[0]+G[2]*te[1]+te[2]),s.uniform1f(N.u_wxAmt9,Math.min(1,this.s9[2])),s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),s.depthMask(!1),s.enable(s.BLEND),H?s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA):s.blendFunc(s.ONE,s.ONE),s.bindVertexArray(this.quad),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,q),s.depthMask(!0),s.disable(s.BLEND),B++,le+=q*2}}else this.wx9Count=0;if(s.disable(s.DEPTH_TEST),n=this.mark("particles",n),_&&T&&_.depth&&s.invalidateFramebuffer(s.FRAMEBUFFER,[s.DEPTH_ATTACHMENT]),_){const I=r.bloom&&this.bloomA.length===3&&!this.skip.has("bloom");if(s.bindVertexArray(this.quad),I){const H=(G,te,ue,Fe)=>{s.bindFramebuffer(s.FRAMEBUFFER,ue.fb),s.viewport(0,0,ue.w,ue.h),T&&s.clear(s.COLOR_BUFFER_BIT),s.useProgram(G.prog),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,te),s.uniform1i(G.u.u_src,0),Fe(G.u),s.drawArrays(s.TRIANGLE_STRIP,0,4),B++},[$,q,z]=this.bloomA,[,W,ee]=this.bloomB;H(this.P.bright,_.tex,$,G=>{s.uniform2f(G.u_texel,.5/_.w,.5/_.h),s.uniform4f(G.u_sub,F/_.w,D/_.h,(F-.5)/_.w,(D-.5)/_.h)}),H(this.P.blur,$.tex,q,G=>s.uniform2f(G.u_dir,1/$.w,0)),H(this.P.blur,q.tex,W,G=>s.uniform2f(G.u_dir,1/q.w,0)),H(this.P.blur,W.tex,q,G=>s.uniform2f(G.u_dir,0,1/q.h)),H(this.P.blur,q.tex,z,G=>s.uniform2f(G.u_dir,1/q.w,0)),H(this.P.blur,z.tex,ee,G=>s.uniform2f(G.u_dir,0,1/z.h)),H(this.P.blur,ee.tex,z,G=>s.uniform2f(G.u_dir,2/z.w,0)),H(this.P.blur,z.tex,ee,G=>s.uniform2f(G.u_dir,0,2/z.h))}s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,this.canvas.width,this.canvas.height),T&&(s.depthMask(!0),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT));const N=this.P.comp;if(s.useProgram(N.prog),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,_.tex),s.uniform1i(N.u.u_scene,0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,I?this.bloomA[1].tex:_.tex),s.uniform1i(N.u.u_bloom1,1),s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,I?this.bloomB[2].tex:_.tex),s.uniform1i(N.u.u_bloom2,2),s.uniform1f(N.u.u_bloom,I?this.style.bloom:0),s.uniform1f(N.u.u_exposure,this.style.exposure),s.uniform4f(N.u.u_sub,F/_.w,D/_.h,(F-.5)/_.w,(D-.5)/_.h),this.fx8&&this.setFx8(N.u),this.fx8&Te.haze){const H=this.style.light.dir,$=400,q=A.viewProj,z=this.gw/2+H[0]*$,W=-this.gh/2+H[1]*$,ee=H[2]*$,G=q[0]*z+q[4]*W+q[8]*ee+q[12],te=q[1]*z+q[5]*W+q[9]*ee+q[13],ue=q[3]*z+q[7]*W+q[11]*ee+q[15];ue>.001?s.uniform3f(N.u.u_sun,G/ue*.5+.5,te/ue*.5+.5,1):s.uniform3f(N.u.u_sun,.5,1.5,.5)}s.drawArrays(s.TRIANGLE_STRIP,0,4),T&&s.invalidateFramebuffer(s.FRAMEBUFFER,[s.DEPTH]),B++}s.bindVertexArray(null),n=this.mark("post",n),this.gpuT?.frameEnd(),this.drawCalls=B,this.tris=Math.round(le),this.frameMs=performance.now()-o}ebrPlan(e){const t=this.tileDirty,i=t.length;let s=0;for(let c=0;c<i;c++)s+=t[c];const o=this.v7&&!this.off7.has("ebr"),n=o&&!this.why7.touch&&s>=i*ri;n&&(this.ebrBusyN++,e>=25&&e<=250&&(this.ebrMisses.push(this.ebrBusyN),this.ebrMisses.length>3&&this.ebrMisses.shift(),this.ebrMisses.length===3&&this.ebrBusyN-this.ebrMisses[0]<120&&(this.ebrArmed=!0)));const r=this.ebrArmed||this.off7.has("ebrarm");n&&r?(this.ebrBusyRun++,this.ebrCalmRun=0):n||(this.ebrCalmRun++,this.ebrBusyRun=0),!this.ebrOn&&r&&this.ebrBusyRun>=this.ebrIn?this.ebrOn=!0:this.ebrOn&&this.ebrCalmRun>=this.ebrOut&&(this.ebrOn=!1),o||(this.ebrOn=!1)}get ebrMissCount(){return this.ebrMisses.length}b2aPlan(e){const t=this.tileDirty,i=this.b2aCarry,s=t.length;let o=!1;for(let l=0;l<s;l++)i[l]&&(t[l]=1,o=!0);if(!e&&!o)return!1;this.b2aParity^=1;let n=0;for(let l=0;l<s;l++)n+=t[l];const r=this.v7&&!this.off7.has("b2a")&&!this.why7.touch&&n>=s*ri;this.why7.b2a=r?1:0;const c=this.tilesX;for(let l=0;l<s;l++){const f=r&&t[l]===1&&((l/c|0)&1)===this.b2aParity;i[l]=f?1:0,f&&(t[l]=0)}return!0}invalidate7(){this.cacheValid=!1,this.texValid=!1}bakeEnv8(){const e=this.gl,t=this.style,i=(this.fx9&O.skyEnv)!==0,s=i&&(this.fx9&O.terrain)!==0,o=`${t.light.dir.join()}|${t.light.color.join()}|${this.s8[0]}`+(i?`|sky${this.skyLook}|${this.s9[0]}`:"")+(s?`|ter${this.s9[1]}|${this.fx9&O.ground}|L${this.landscape}|V${this.view.vista}`:"");if(o===this.env8Key&&this.env8Tex)return;const n=i?ti(O.sky|O.skyEnv|(s?O.terrain|this.fx9&O.ground:0)):"";let r=this.env8Progs.get(n);r||(r=Z(e,qe,n?ii.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+n):ii,"env8-bake"),this.env8Progs.set(n,r)),this.env8Prog=r,this.env8Tex||(this.env8Tex=e.createTexture(),e.bindTexture(e.TEXTURE_CUBE_MAP,this.env8Tex),e.texStorage2D(e.TEXTURE_CUBE_MAP,6,e.RGBA8,128,128),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.env8Fb=e.createFramebuffer()),this.env8Key=o;const c=this.env8Prog,l=c.u,f=ni(t.light.dir);e.useProgram(c.prog),e.uniform3fv(l.u_lightCol,t.light.color),e.uniformMatrix3fv(l.u_key8,!1,f.key),e.uniformMatrix3fv(l.u_rim8,!1,f.rim),this.setFx8(l),i&&this.setSky9(l),e.bindFramebuffer(e.FRAMEBUFFER,this.env8Fb),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.bindVertexArray(this.quad);for(let u=0;u<6;u++){const d=128>>u;e.viewport(0,0,d,d),e.uniform1f(l.u_size,d),e.uniform1f(l.u_rough,u/5*(u/5));for(let m=0;m<6;m++)e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+m,this.env8Tex,u),e.uniform1i(l.u_face,m),e.drawArrays(e.TRIANGLE_STRIP,0,4)}e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null)}bakeSky9(){const e=this.gl,t=this.style,i=(this.fx9&O.terrain)!==0,s=`${t.light.dir.join()}|${t.light.color.join()}|${this.skyLook}`+(i?`|ter${this.s9[1]}|${this.fx9&O.ground}|L${this.landscape}|V${this.view.vista}`:"");if(s===this.sky9Key&&this.sky9Tex)return;const o=i?`#define V9_TERRAIN 1
`+(this.fx9&O.ground?`#define V9_GROUND 1
`:""):"";let n=this.sky9Progs.get(o);n||(n=Z(e,qe,o?si.replace(`precision highp float;
`,`precision highp float;
`+o):si,"sky9-bake"),this.sky9Progs.set(o,n)),this.sky9Prog=n,this.sky9Tex||(this.sky9Tex=e.createTexture(),e.bindTexture(e.TEXTURE_CUBE_MAP,this.sky9Tex),e.texStorage2D(e.TEXTURE_CUBE_MAP,1,e.RGBA8,128,128),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.sky9Fb=e.createFramebuffer()),this.sky9Key=s;const r=this.sky9Prog,c=r.u;e.useProgram(r.prog),this.setSky9(c),e.bindFramebuffer(e.FRAMEBUFFER,this.sky9Fb),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.bindVertexArray(this.quad),e.viewport(0,0,128,128),e.uniform1f(c.u_size,128);for(let l=0;l<6;l++)e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+l,this.sky9Tex,0),e.uniform1i(c.u_face,l),e.drawArrays(e.TRIANGLE_STRIP,0,4);e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),this.sky9Bakes++}bakeTerrain9(){const e=Mt[this.landscape]?this.landscape:0;if(this.ridge9Tex&&this.ground9Tex&&this.ter9Kind===e)return;const t=this.gl;this.ridge9Tex&&t.deleteTexture(this.ridge9Tex),this.ground9Tex&&t.deleteTexture(this.ground9Tex),this.ter9Kind=e;const i=Z(t,qe,ko,"terrain9-bake"),s=t.createFramebuffer(),o=(n,r,c,l,f)=>{const u=t.createTexture();return t.bindTexture(t.TEXTURE_2D,u),t.texStorage2D(t.TEXTURE_2D,c,t.RGBA8,n,r),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,c>1?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,l),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,f),u};this.ridge9Tex=o(4096,2,1,t.REPEAT,t.CLAMP_TO_EDGE),this.ground9Tex=o(512,512,10,t.REPEAT,t.REPEAT),t.useProgram(i.prog),t.bindFramebuffer(t.FRAMEBUFFER,s),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.bindVertexArray(this.quad);for(const[n,r,c,l]of[[0,this.ridge9Tex,4096,2],[1,this.ground9Tex,512,512]])t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,r,0),t.viewport(0,0,c,l),t.uniform1i(i.u.u_mode,n),t.uniform1i(i.u.u_kind,e),t.uniform2f(i.u.u_size,c,l),t.drawArrays(t.TRIANGLE_STRIP,0,4);t.bindVertexArray(null),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,this.ground9Tex),t.generateMipmap(t.TEXTURE_2D),t.deleteFramebuffer(s),t.deleteProgram(i.prog),this.ter9Bakes++}bakeBounce8(){const e=this.gl;this.bnc8Prog||(this.bnc8Prog=Z(e,qe,So,"bounce8-bake")),this.bnc8Tex||(this.bnc8Tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.bnc8Tex),e.texStorage2D(e.TEXTURE_2D,1,this.hdr?e.RGBA16F:e.RGBA8,this.gw*this.bnc8Res,this.gh*this.bnc8Res),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.bnc8Fb=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.bnc8Fb),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.bnc8Tex,0));const t=this.bnc8Prog,i=t.u;e.useProgram(t.prog),e.bindFramebuffer(e.FRAMEBUFFER,this.bnc8Fb),e.viewport(0,0,this.gw*this.bnc8Res,this.gh*this.bnc8Res),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.uniform2f(i.u_grid,this.gw*this.bnc8Res,this.gh*this.bnc8Res),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.texField),e.uniform1i(i.u_field,0),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,this.texCls),e.uniform1i(i.u_cls,3),e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),this.bnc8Dirty=!1,this.bnc8Bakes++}bakeCell8(){const e=this.gl,t=Math.ceil((this.gw+ce*2)*.62)+34,i=Math.ceil((this.gh+ce*2)*.62)+34,s=Z(e,qe,Fo,"cell8-bake"),o=!!e.getExtension("EXT_color_buffer_float");this.cell8Tex=e.createTexture(),e.activeTexture(e.TEXTURE11),e.bindTexture(e.TEXTURE_2D,this.cell8Tex),e.texStorage2D(e.TEXTURE_2D,1,o?e.RG32F:e.RG16F,t,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST);const n=e.createFramebuffer(),r=e.getParameter(e.FRAMEBUFFER_BINDING),c=e.getParameter(e.VIEWPORT),l=e.getParameter(e.CURRENT_PROGRAM);e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.cell8Tex,0),e.useProgram(s.prog),e.viewport(0,0,t,i);const f=e.isEnabled(e.BLEND),u=e.isEnabled(e.DEPTH_TEST),d=e.isEnabled(e.SCISSOR_TEST);e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST);const m=e.getParameter(e.VERTEX_ARRAY_BINDING);e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindVertexArray(m),f&&e.enable(e.BLEND),u&&e.enable(e.DEPTH_TEST),d&&e.enable(e.SCISSOR_TEST),e.bindFramebuffer(e.FRAMEBUFFER,r),e.viewport(c[0],c[1],c[2],c[3]),e.useProgram(l),e.deleteFramebuffer(n),e.deleteProgram(s.prog),this.cell8Bakes++}readCache(){const e=this.cache;if(!e||!this.useCache)return null;const t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,e.fb);const i=[];for(const s of[t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]){t.readBuffer(s);const o=new Float32Array(e.w*e.h*4);t.readPixels(0,0,e.w,e.h,t.RGBA,t.FLOAT,o),i.push(o)}return t.readBuffer(t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.FRAMEBUFFER,null),i}readFrame(){const e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null);const t=new Uint8Array(this.canvas.width*this.canvas.height*4);return e.readPixels(0,0,this.canvas.width,this.canvas.height,e.RGBA,e.UNSIGNED_BYTE,t),t}stats(){return{renderer:"engine",engine:this.v7?"v7":"v6",fx8:this.fx8,shed8:this.shed8,v7:this.v7,cacheShare:+this.cacheShare.toFixed(3),uploadsSkipped:this.uploadsSkipped,dynamics:this.physOn,physMs:+this.physMs.toFixed(2),style:this.style.id,quality:this.level.name,qualityMode:this.quality.mode,qualityScale:this.v7?this.quality.scale:1,thermalHold:this.quality.thermal,buffer:[this.canvas.width,this.canvas.height],hdr:this.hdr,draws:this.drawCalls,triangles:this.tris,instances:this.instCount,shards:this.shards.count,sparks:this.sparks.count,cpuMs:Math.round(this.frameMs*100)/100,uploadMs:Math.round(this.uploadMs*100)/100,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}class Oi{constructor(e,t){h(this,"ext");h(this,"open",null);h(this,"frame",[]);h(this,"pending",[]);h(this,"free",[]);h(this,"ms",{});h(this,"total",0);h(this,"frames",0);h(this,"disjoint",0);h(this,"winSum",0);h(this,"winN",0);this.gl=e,this.ext=t}resetWindow(){this.winSum=0,this.winN=0}static create(e){const t=e.getExtension("EXT_disjoint_timer_query_webgl2");return t?new Oi(e,t):null}q(){return this.free.pop()??this.gl.createQuery()}frameStart(){this.poll(),this.frame=[],this.begin("pre")}begin(e){if(this.pending.length>6){this.open=null;return}const t=this.q();this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT,t),this.open={name:e,q:t}}lap(e){this.open&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.frame.push({name:e,q:this.open.q}),this.begin("next"))}frameEnd(){this.open&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.frame.push({name:"tail",q:this.open.q}),this.open=null),this.frame.length&&this.pending.push(this.frame),this.frame=[]}poll(){const e=this.gl;for(;this.pending.length;){const t=this.pending[0];if(!e.getQueryParameter(t[t.length-1].q,e.QUERY_RESULT_AVAILABLE))break;this.pending.shift();const i=e.getParameter(this.ext.GPU_DISJOINT_EXT);i&&this.disjoint++;const s={};let o=0;for(const{name:n,q:r}of t){const c=e.getQueryParameter(r,e.QUERY_RESULT);this.free.push(r),!i&&(s[n]=(s[n]??0)+c/1e6,o+=c/1e6)}if(!i){for(const n of Object.keys(s))this.ms[n]=(this.ms[n]??s[n])*.9+s[n]*.1;this.total=this.frames?this.total*.9+o*.1:o,this.frames++,this.winSum+=o,this.winN++}}}}function Zo(a,e){if(!a.length)return NaN;const t=[...a].sort((s,o)=>s-o),i=Math.min(t.length-1,Math.max(0,Math.ceil(e*t.length)-1));return t[i]}const Jo="morph",Xt="saves";function en(){return new Promise((a,e)=>{const t=indexedDB.open(Jo,1);t.onupgradeneeded=()=>{t.result.objectStoreNames.contains(Xt)||t.result.createObjectStore(Xt,{keyPath:"id"})},t.onsuccess=()=>a(t.result),t.onerror=()=>e(t.error??new Error("IndexedDB unavailable"))})}async function Zt(a,e){const t=await en();try{return await new Promise((i,s)=>{const o=t.transaction(Xt,a),n=e(o.objectStore(Xt));o.oncomplete=()=>i(n.result),o.onerror=()=>s(o.error??new Error("Storage error")),o.onabort=()=>s(o.error??new Error("Storage aborted (quota?)"))})}finally{t.close()}}const li=a=>Zt("readwrite",e=>e.put(a)).then(()=>{}),tn=a=>Zt("readonly",e=>e.get(a)),sn=a=>Zt("readwrite",e=>e.delete(a)).then(()=>{});async function an(){return(await Zt("readonly",e=>e.getAll())??[]).map(({bytes:e,...t})=>({...t,size:e.byteLength})).sort((e,t)=>t.createdAt.localeCompare(e.createdAt))}async function on(){try{return await navigator.storage?.persist?.()??!1}catch{return!1}}const Me=a=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`,He={zoomOut:Me('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6"/>'),expand:Me('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),collapse:Me('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),draw:Me('<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16l-1 4z"/>'),erase:Me('<path d="M7 21h10M5 15l7-7 6 6-5 5H9z"/><path d="M12 8l3-3 6 6-3 3"/>'),cut:Me('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>'),heat:Me('<path d="M12 22a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-3-2 2-3 4-3 7a6 6 0 0 0 6 6z"/>'),cool:Me('<path d="M12 2v20M4.9 6l14.2 12M19.1 6L4.9 18M9 4l3 2 3-2M9 20l3-2 3 2"/>'),push:Me('<path d="M5 12h14M13 6l6 6-6 6"/>'),play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l13-7.5z"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',step:Me('<path d="M6 5v14l9-7zM18 5v14"/>'),reset:Me('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),menu:Me('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>')},rs=1e3/60,hi=16,nn=3e3,rn=2e4,Nt=typeof location<"u"&&/^\/morph\/(index\.html)?$/.test(location.pathname)?"morph.main.":typeof location<"u"&&/^\/morph\/v9\//.test(location.pathname)?"morph.v9p.":"morph.",fi=Nt+"v8.sustain",ui=Nt+"v8.touch",di=20;function mi(a,e){const t=c=>c>0?c.toFixed(1):"n/a",i=[...new Set(a.cells.map(c=>c.name))],s=a.cells.reduce((c,l)=>Math.max(c,l.round),0),o=a.done?"completed":a.stopped?`stopped early by the Stop button after ${a.cells.length} scene-minutes`:`did not finish: the page stopped after ${a.cells.length} of ${a.rounds*Math.max(i.length,6)} scene-minutes (last saved ${a.saved.slice(11,16)} UTC)`,n=[`MORPH v${a.v} sustained run ${a.started.slice(0,16).replace("T"," ")} UTC: ${o}`,`Device: ${a.ua.replace(/^Mozilla\/5\.0 /,"").slice(0,110)}`,`v8 effects ${a.fx}${a.fx9!==void 0?`, v9 environment ${a.fx9}`:""}, surface mesh ${a.mesh}; Auto quality as in normal use, running the whole time; sim 1x; each scene ${Math.round(a.perSceneMs/1e3)} s per round, ${a.rounds} rounds${e!==void 0?` (${e.toFixed(1)} min in all)`:""}`,`Screen kept awake: ${a.wake}; graphics context lost: ${a.lost} time(s)${a.cells.some(c=>c.hidden)?"; the page was hidden during at least one scene (marked *)":""}`,"Per cell: fps (p95 frame ms, CPU ms per frame) and the quality Auto held at the end of that minute; + marks a sustained-load hold:",`Scene               ${Array.from({length:s},(c,l)=>`round ${l+1}`.padEnd(28)).join("| ")}`];for(const c of i)n.push(`${c.padEnd(19)} ${Array.from({length:s},(l,f)=>{const u=a.cells.find(d=>d.name===c&&d.round===f+1);return(u?`${t(u.fps)} (${Math.round(u.p95)}, ${t(u.work)}) ${u.level}${u.hold?"+":""}${u.hidden?"*":""}`:"-").padEnd(28)}).join("| ")}`);const r=c=>{const l=a.cells.filter(f=>f.round===c&&!f.hidden);return l.length?l.reduce((f,u)=>f+u.fps,0)/l.length:0};if(n.push(`Average fps by round: ${Array.from({length:s},(c,l)=>`${l+1}: ${t(r(l+1))}`).join(", ")}`),s>=2){const c=r(1),l=r(s);c>0&&l>0&&n.push(`Last round against the first: ${l>=c?"+":""}${((l-c)/c*100).toFixed(1)}% fps; Auto steps in all: ${a.cells.reduce((f,u)=>f+u.steps,0)}`)}return n.join(`
`)}const pi=30,lt=[.25,.5,1,2,4],cn=[p.FEED,p.CRYSTAL,p.MESH,p.REPLICATOR,p.WALL,p.HEATER],ln={[p.FEED]:"radial-gradient(circle at 35% 30%, #d9b27a, #8a6438)",[p.CRYSTAL]:"linear-gradient(135deg, #e8fbff 0%, #6fdcff 45%, #2a6f9c 100%)",[p.MESH]:"linear-gradient(160deg, #f2eeff 0%, #a497d8 40%, #4b3f82 100%)",[p.REPLICATOR]:`radial-gradient(circle at 40% 40%, #fff 0 12%, rgb(${Si(2).map(a=>a|0).join(",")}) 30%, #12331f 100%)`,[p.WALL]:"linear-gradient(160deg, #5c6478, #2a3040)",[p.HEATER]:"radial-gradient(circle at 50% 50%, #fff3c0 0 10%, #ff9a30 35%, #ff2d55 100%)"},hn=2500,fn=2,vi="morph.v7.renderer",gi="morph.quality",bi="morph.v7.dynamics",qi=Nt+"v8.fx",xi=Nt+"v8.mesh",$e=[{bit:Te.env,idx:0,name:"Studio lighting",max:150,def:100},{bit:Te.tone,idx:1,name:"Tone and colour",max:100,def:100},{bit:Te.bloom,idx:2,name:"Soft bloom",max:200,def:100},{bit:Te.plate,idx:3,name:"Mirror plate",max:100,def:70},{bit:Te.fire,idx:4,name:"Crystal flashes",max:200,def:100},{bit:Te.gem,idx:5,name:"Crystal optics",max:150,def:100},{bit:Te.mat,idx:6,name:"Material models",max:150,def:100},{bit:Te.bounce,idx:7,name:"Bounce light",max:200,def:100}],us=$e.reduce((a,e)=>a|e.bit,0),Hi=Nt+"v9.fx",Wt=O.sky|O.skyEnv|O.terrain|O.ground,$t=O.rain|O.snow,cs={fx:Wt,s:1,t:1,look:1,land:0,wi:.6,ww:.3,vw:0};function un(){try{const a=JSON.parse(pt(Hi)??"null");if(a&&typeof a.fx=="number"){const e=a.t===void 0?O.terrain|O.ground:0,t=(i,s)=>typeof i=="number"&&isFinite(i)?Math.min(1,Math.max(0,i)):s;return{fx:(a.fx|e)&(Wt|$t),s:Math.min(1.5,Math.max(0,Number(a.s)||0)),t:a.t===void 0?1:Math.min(1,Math.max(0,Number(a.t)||0)),look:tt[a.look]?a.look:0,land:Mt[a.land]?a.land:0,wi:t(a.wi,cs.wi),ww:t(a.ww,cs.ww),vw:a.vw===1?1:0}}}catch{}return{...cs}}function dn(){const a={fx:us,s:$e.map(e=>e.def/100)};try{const e=JSON.parse(pt(qi)??"null");if(e&&typeof e.fx=="number"&&Array.isArray(e.s)&&e.s.length>=4){const t=$e.map((s,o)=>o<e.s.length?Math.min(s.max/100,Math.max(0,Number(e.s[o])||0)):s.def/100),i=$e.reduce((s,o,n)=>n>=e.s.length?s|o.bit:s,0);return{fx:(e.fx|i)&us,s:t}}}catch{}return a}function pt(a){try{return localStorage.getItem(a)}catch{return null}}function ht(a,e){try{localStorage.setItem(a,e)}catch{}}const mn=[{id:"draw",label:"Draw"},{id:"erase",label:"Erase"},{id:"cut",label:"Cut"},{id:"heat",label:"Heat"},{id:"cool",label:"Cool"},{id:"push",label:"Push"}],M=(a,e=document)=>e.querySelector(a),fe=a=>{const e=document.createElement("template");return e.innerHTML=a.trim(),e.content.firstElementChild};class pn{constructor(e){h(this,"engine");h(this,"renderer");h(this,"quality",new Na);h(this,"rendererPref","engine");h(this,"rebuilds",0);h(this,"restoreTimer",0);h(this,"rendererNote","");h(this,"immersive",!1);h(this,"tool","draw");h(this,"mat",p.FEED);h(this,"brush",2);h(this,"playing",!0);h(this,"speedIdx",2);h(this,"strokeCount",0);h(this,"replay",null);h(this,"dirty",!1);h(this,"fps",0);h(this,"stepMs",0);h(this,"drawMs",0);h(this,"touchLat",[]);h(this,"inputTs",0);h(this,"drawnInputTs",0);h(this,"frameTimes",[]);h(this,"dbgIdle",!1);h(this,"dbgFrame",null);h(this,"bench",null);h(this,"acc",0);h(this,"last",0);h(this,"pointers",new Map);h(this,"touches",new Map);h(this,"gesture",null);h(this,"gestureLock",!1);h(this,"pendingStroke",null);h(this,"tt",null);h(this,"root");h(this,"toastTimer",0);h(this,"frame",e=>{const t=this.last?Math.min(e-this.last,250):rs;if(this.last=e,this.drawnInputTs&&(this.touchLat.push(e-this.drawnInputTs),this.touchLat.length>300&&this.touchLat.shift(),this.drawnInputTs=0),this.tt&&this.touchFrame(e),this.frameTimes.push(t),this.bench?.rec&&this.bench.rec.push(t),this.frameTimes.length>240&&this.frameTimes.shift(),this.dbgIdle){this.dbgFrame?.(t,0),requestAnimationFrame(this.frame);return}const i=performance.now();let s=0;if(this.replay)this.advanceReplay(Math.max(1,lt[this.speedIdx]*4));else if(this.playing){for(this.acc+=t*lt[this.speedIdx];this.acc>=rs&&s<hi;)this.engine.tick(),this.acc-=rs,s++;s===hi&&(this.acc=0),s>0&&(this.dirty=!0)}else this.engine.flush();const o=performance.now(),n=this.renderer.view.camera;n.update(t);const r=M("#zoom-reset");r.hidden===n.isZoomed&&(r.hidden=!n.isZoomed),this.quality.sample(t,e)&&this.syncMenu(),this.renderer.draw(this.replay?this.replay.world:this.engine.world,e,t),this.inputTs&&(this.drawnInputTs=this.inputTs,this.inputTs=0);const c=this.tt?.cur;c&&(c.visArmed=!0,c.matQueued&&this.engine.pending.length===0&&(c.matArmed=!0));const l=performance.now();this.stepMs=this.stepMs*.9+(o-i)*.1,this.drawMs=this.drawMs*.9+(l-o)*.1,this.bench?.work&&this.bench.work.push(l-i),this.dbgFrame?.(t,l-i,e,i,s),this.fps=this.fps*.95+1e3/Math.max(t,1)*.05,((this.engine.world.tick&15)===0||!this.playing)&&(M("#st-a").textContent=`tick ${this.engine.world.tick}`,M("#st-b").textContent=this.renderer.kind!=="classic"?`${this.fps.toFixed(0)} fps · ${this.quality.current.name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`:`${this.fps.toFixed(0)} fps`),requestAnimationFrame(this.frame)});e.innerHTML="",this.root=e,this.engine=new ut(je[0].id,1);const t=new URLSearchParams(location.search),i=t.get("renderer");this.rendererPref=yi(i)??yi(pt(vi))??"engine";const s=t.get("quality")??pt(gi)??"auto";this.quality.setMode(s==="auto"||!/^[0-3]$/.test(s)?"auto":Number(s)),this.renderer=this.makeRenderer(this.rendererPref),this.buildUI(e),this.onResize(),window.addEventListener("resize",()=>this.onResize()),window.visualViewport?.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&this.autosave()}),window.addEventListener("pagehide",()=>void this.autosave()),setInterval(()=>void this.autosave(),15e3)}noteInput(e){this.inputTs||(this.inputTs=e.timeStamp||performance.now())}makeRenderer(e){const t=fe('<canvas id="world" aria-label="Simulation canvas"></canvas>'),i=document.getElementById("world");i?i.replaceWith(t):this.root.prepend(t);const{w:s,h:o}=this.engine.world;let n;if(this.rendererNote="",e==="engine")try{const r=new Qo(t,s,o,this.quality,"materials");r.dynamics=pt(bi)!=="0";const c=dn();r.fx8=c.fx,r.s8.set(c.s);const l=un();r.fx9=l.fx,r.s9[0]=l.s,r.s9[1]=l.t,r.skyLook=l.look,r.landscape=l.land,r.s9[2]=l.wi,r.s9[3]=l.ww,r.view.vista=l.vw,r.forceDensity=pt(xi)==="fine"?void 0:1,r.onLost=()=>this.onGpuLost(r,"engine"),r.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},n=r}catch(r){console.warn("MORPH Engine unavailable, using Classic",r),this.rendererNote="The MORPH Engine needs WebGL 2; using Classic.";const c=fe('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),n=new Ut(c,s,o)}else if(e==="living")try{const r=new ho(t,s,o,this.quality);r.onLost=()=>this.onGpuLost(r,"living"),r.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},n=r}catch(r){console.warn("v3 renderer unavailable, using Classic",r),this.rendererNote="Living graphics need WebGL 2; using Classic.";const c=fe('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),n=new Ut(c,s,o)}else if(e==="enhanced")try{const r=new Ga(t,s,o,this.quality);r.onLost=()=>{this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)},n=r}catch(r){console.warn("WebGL 2 renderer unavailable, using Classic",r),this.rendererNote="Enhanced graphics need WebGL 2; using Classic.";const c=fe('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),n=new Ut(c,s,o)}else n=new Ut(t,s,o);return this.renderer&&(n.view.camera.copyFrom(this.renderer.view.camera),n.heatView=this.renderer.heatView,this.renderer.dispose()),this.bindCanvas(n.canvas),n}onGpuLost(e,t){window.clearTimeout(this.restoreTimer),this.restoreTimer=window.setTimeout(()=>{this.renderer!==e||!e.lost||(this.rebuilds<fn?(this.rebuilds++,this.rendererNote="",this.switchRenderer(t,!1)):(this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)))},hn)}switchRenderer(e,t=!0){this.rendererPref=e,t&&ht(vi,e),this.renderer=this.makeRenderer(e),this.onResize(),this.syncMenu()}setQuality(e){this.quality.setMode(e,performance.now()),ht(gi,String(e)),this.syncMenu()}setImmersive(e){this.immersive=e,document.body.classList.toggle("immersive",e),this.onResize()}buildUI(e){e.append(fe(`<div class="hud-top">
        <button class="pill" id="exp-btn" aria-haspopup="dialog"><span id="exp-name"></span><span class="caret">▼</span></button>
        <div class="stats" id="stats" aria-live="off"><div id="st-a">tick 0</div><div id="st-b">-- fps</div></div>
        <button class="icon-btn" id="zoom-reset" aria-label="Reset zoom" hidden>${He.zoomOut}</button>
        <button class="icon-btn" id="immersive-btn" aria-label="Immersive view">${He.expand}</button>
        <button class="icon-btn" id="menu-btn" aria-label="Menu">${He.menu}</button>
      </div>`),fe(`<button class="icon-btn exit-immersive" id="exit-immersive" aria-label="Show controls">${He.collapse}</button>`),fe('<div class="replay-banner" id="replay-banner">Replaying…</div>'),fe('<div class="toast" id="toast" role="status"></div>'),fe('<div class="bench-ov" id="bench-ov" role="status"><div><p>Benchmark running</p><p class="muted small" id="bench-msg"></p><p class="muted small">Keep the phone still and the screen on.</p><button class="btn" id="bench-stop">Stop</button></div></div>'),fe('<div id="safe-probe" aria-hidden="true"></div>'));const t=fe('<div class="dock" id="dock"></div>'),i=fe('<div class="row mats" id="mats" role="toolbar" aria-label="Material"></div>');for(const n of cn)i.append(fe(`<button class="chip" data-mat="${n}" aria-pressed="false"><span class="sw" style="background:${ln[n]}"></span>${Ts[n]}</button>`));const s=fe('<div class="row tools" id="tools" role="toolbar" aria-label="Tools"></div>');for(const n of mn)s.append(fe(`<button class="tool" data-tool="${n.id}" aria-pressed="false">${He[n.id]}<span>${n.label}</span></button>`));const o=fe(`<div class="row transport">
      <button class="tbtn" id="reset-btn" aria-label="Reset experiment">${He.reset}</button>
      <button class="tbtn" id="step-btn" aria-label="Single step">${He.step}</button>
      <button class="tbtn primary" id="play-btn" aria-label="Pause"></button>
      <button class="tbtn" id="speed-btn" aria-label="Speed">1x</button>
      <button class="tbtn" id="brush-btn" aria-label="Brush size"><span class="brush-dot"></span></button>
    </div>`);t.append(i,s,o),e.append(t),e.append(fe('<div class="scrim" id="scrim"></div>')),e.append(this.buildExperimentSheet(),this.buildMenuSheet(),this.buildBenchSheet()),M("#exp-btn").addEventListener("click",()=>this.openSheet("exp-sheet")),M("#menu-btn").addEventListener("click",()=>{this.refreshSlots(),this.syncMenu(),this.openSheet("menu-sheet")}),M("#scrim").addEventListener("click",()=>this.closeSheets()),M("#zoom-reset").addEventListener("click",()=>this.renderer.view.camera.reset()),M("#immersive-btn").addEventListener("click",()=>this.setImmersive(!0)),M("#exit-immersive").addEventListener("click",()=>this.setImmersive(!1)),i.addEventListener("click",n=>{const r=n.target.closest("[data-mat]");r&&(this.mat=Number(r.dataset.mat),this.tool="draw",this.syncControls())}),s.addEventListener("click",n=>{const r=n.target.closest("[data-tool]");r&&(this.tool=r.dataset.tool,this.syncControls())}),M("#play-btn").addEventListener("click",()=>{this.playing=!this.playing,this.syncControls()}),M("#step-btn").addEventListener("click",()=>{this.replay||(this.playing=!1,this.engine.tick(),this.dirty=!0,this.syncControls())}),M("#speed-btn").addEventListener("click",()=>{this.speedIdx=(this.speedIdx+1)%lt.length,this.syncControls()}),M("#brush-btn").addEventListener("click",()=>{this.brush=this.brush%4+1,this.syncControls()}),M("#reset-btn").addEventListener("click",()=>this.loadExperiment(this.engine.experimentId,this.engine.seed)),this.syncControls()}buildExperimentSheet(){const e=fe('<div class="sheet" id="exp-sheet" role="dialog" aria-label="Experiments"><div class="grab"></div><h2>Experiments</h2><div class="cards" id="exp-cards"></div></div>'),t=M("#exp-cards",e);return je.forEach((i,s)=>{const o=fe(`<button class="card" data-exp="${i.id}"><span class="t">${s+1}. ${i.name}</span><span class="d">${i.blurb}</span></button>`);o.addEventListener("click",()=>{this.loadExperiment(i.id,1),this.closeSheets()}),t.append(o)}),e}buildBenchSheet(){const e=fe(`<div class="sheet" id="bench-sheet" role="dialog" aria-label="Benchmark results"><div class="grab"></div>
      <h2>Benchmark</h2>
      <pre class="bench-out" id="bench-out"></pre>
      <div class="btn-row"><button class="btn accent" id="bench-copy">Copy results</button><button class="btn" id="bench-close">Close</button></div>
    </div>`);return M("#bench-copy",e).addEventListener("click",()=>{const t=M("#bench-out").textContent??"",i=()=>this.toast("Results copied","ok"),s=()=>{const o=document.createRange();o.selectNodeContents(M("#bench-out"));const n=window.getSelection();n?.removeAllRanges(),n?.addRange(o),this.toast(document.execCommand?.("copy")?"Results copied":"Select the text to copy it","")};navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(i,s):s()}),M("#bench-close",e).addEventListener("click",()=>this.closeSheets()),e}buildMenuSheet(){const e=fe(`<div class="sheet" id="menu-sheet" role="dialog" aria-label="Menu"><div class="grab"></div>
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
        <button data-q="auto">Auto</button>${vt.map((o,n)=>`<button data-q="${n}">${o.name}</button>`).join("")}
      </div>
      <p class="muted small" id="gfx-note"></p>
      <div class="row-between"><span>Matter dynamics</span><button class="switch" id="dyn-view" role="switch" aria-checked="true" aria-label="Matter dynamics"></button></div>
      <h3>v8 rendering</h3>
      ${$e.map(o=>`<div class="row-between"><span>${o.name} <span class="muted small" id="fx8v-${o.bit}"></span></span><button class="switch" id="fx8-${o.bit}" role="switch" aria-checked="true" aria-label="${o.name}"></button></div>
      <input class="range" id="fx8s-${o.bit}" type="range" min="0" max="${o.max}" step="5" aria-label="${o.name} strength" />`).join("")}
      <h3>v9 environment</h3>
      <div class="row-between"><span>Sky and atmosphere <span class="muted small" id="fx9v-sky"></span></span><button class="switch" id="fx9-sky" role="switch" aria-checked="true" aria-label="Sky and atmosphere"></button></div>
      <input class="range" id="fx9s-sky" type="range" min="0" max="150" step="5" aria-label="Sky strength" />
      <div class="row-between"><span>Sky lights the scene</span><button class="switch" id="fx9-env" role="switch" aria-checked="true" aria-label="Sky lights the scene"></button></div>
      <div class="row-between"><span>Terrain <span class="muted small" id="fx9v-ter"></span></span><button class="switch" id="fx9-ter" role="switch" aria-checked="true" aria-label="Terrain"></button></div>
      <input class="range" id="fx9s-ter" type="range" min="0" max="100" step="5" aria-label="Terrain strength" />
      <div class="row-between"><span>Valley floor</span><button class="switch" id="fx9-gnd" role="switch" aria-checked="true" aria-label="Valley floor"></button></div>
      <div class="row-between"><span>Wider view <span class="muted small">smaller plate, more landscape</span></span><button class="switch" id="v9-vista" role="switch" aria-checked="false" aria-label="Wider view"></button></div>
      <div class="seg" id="land9">${Mt.map((o,n)=>`<button data-n="${n}">${o.name}</button>`).join("")}</div>
      <div class="row-between"><span>Weather <span class="muted small" id="wx9v"></span></span><div class="seg" id="wx9" style="min-width:180px"><button data-w="0">Off</button><button data-w="1">Rain</button><button data-w="2">Snow</button></div></div>
      <input class="range" id="wx9-amt" type="range" min="5" max="100" step="5" aria-label="Weather intensity" />
      <div class="row-between"><span>Wind <span class="muted small" id="wind9v"></span></span></div>
      <input class="range" id="wx9-wind" type="range" min="0" max="100" step="5" aria-label="Wind strength" />
      <div class="seg" id="look9">${tt.map((o,n)=>`<button data-l="${n}">${o.name}</button>`).join("")}</div>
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
    </div>`);M("#save-btn",e).addEventListener("click",()=>void this.saveSlot()),M("#replay-btn",e).addEventListener("click",()=>{this.closeSheets(),this.startReplay()}),M("#grav",e).addEventListener("click",o=>{const n=o.target.closest("[data-g]");if(!n)return;const[r,c]=(n.dataset.g??"0,1").split(",").map(Number);this.engine.queue({k:"param",key:"gx",value:r}),this.engine.queue({k:"param",key:"gy",value:c}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),M("#mut",e).addEventListener("change",o=>{this.engine.queue({k:"param",key:"mutation",value:Number(o.target.value)}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),M("#rend",e).addEventListener("click",o=>{const n=o.target.closest("[data-r]");n&&this.switchRenderer(n.dataset.r)}),M("#qual",e).addEventListener("click",o=>{const n=o.target.closest("[data-q]");n&&this.setQuality(n.dataset.q==="auto"?"auto":Number(n.dataset.q))}),M("#heat-view",e).addEventListener("click",()=>{this.renderer.heatView=!this.renderer.heatView,this.syncMenu()}),M("#dyn-view",e).addEventListener("click",()=>{const o=this.renderer;this.renderer.kind!=="engine"||o.dynamics===void 0||(o.dynamics=!o.dynamics,ht(bi,o.dynamics?"1":"0"),this.syncMenu())}),e.querySelectorAll("#mesh8 [data-m]").forEach(o=>o.addEventListener("click",()=>{if(this.renderer.kind!=="engine")return;const n=o.dataset.m==="light";this.renderer.forceDensity=n?1:void 0,ht(xi,n?"light":"fine"),this.syncMenu()}));const t=o=>ht(qi,JSON.stringify({fx:o.fx8,s:$e.map(n=>+o.s8[n.idx].toFixed(2))})),i=o=>ht(Hi,JSON.stringify({fx:o.fx9,s:+o.s9[0].toFixed(2),t:+o.s9[1].toFixed(2),look:o.skyLook,land:o.landscape,wi:+o.s9[2].toFixed(2),ww:+o.s9[3].toFixed(2),vw:o.view.vista?1:0})),s=()=>this.renderer.kind==="engine"?this.renderer:null;M("#fx9-sky",e).addEventListener("click",()=>{const o=s();o&&(o.fx9=o.fx9&O.sky?o.fx9&$t:Wt|o.fx9&$t,i(o),this.syncMenu())}),M("#v9-vista",e).addEventListener("click",()=>{const o=s();o&&(o.view.vista=o.view.vista?0:1,i(o),this.syncMenu())}),e.querySelectorAll("#land9 [data-n]").forEach(o=>o.addEventListener("click",()=>{const n=s();n&&(n.landscape=Number(o.dataset.n),i(n),this.syncMenu())})),e.querySelectorAll("#wx9 [data-w]").forEach(o=>o.addEventListener("click",()=>{const n=s();if(!n)return;const r=Number(o.dataset.w);n.fx9=n.fx9&~$t|(r===1?O.rain:r===2?O.snow:0),i(n),this.syncMenu()})),M("#wx9-amt",e).addEventListener("input",o=>{const n=s();n&&(n.s9[2]=Number(o.target.value)/100,i(n),this.syncMenu())}),M("#wx9-wind",e).addEventListener("input",o=>{const n=s();n&&(n.s9[3]=Number(o.target.value)/100,i(n),this.syncMenu())}),M("#fx9-ter",e).addEventListener("click",()=>{const o=s();!o||!(o.fx9&O.sky)||(o.fx9=o.fx9&O.terrain?o.fx9&-25:o.fx9|O.terrain|O.ground,i(o),this.syncMenu())}),M("#fx9-gnd",e).addEventListener("click",()=>{const o=s();!o||!(o.fx9&O.terrain)||(o.fx9^=O.ground,i(o),this.syncMenu())}),M("#fx9s-ter",e).addEventListener("input",o=>{const n=s();n&&(n.s9[1]=Number(o.target.value)/100,i(n),this.syncMenu())}),M("#fx9-env",e).addEventListener("click",()=>{const o=s();!o||!(o.fx9&O.sky)||(o.fx9^=O.skyEnv,i(o),this.syncMenu())}),M("#fx9s-sky",e).addEventListener("input",o=>{const n=s();n&&(n.s9[0]=Number(o.target.value)/100,i(n),this.syncMenu())}),e.querySelectorAll("#look9 [data-l]").forEach(o=>o.addEventListener("click",()=>{const n=s();n&&(n.skyLook=Number(o.dataset.l),i(n),this.syncMenu())}));for(const o of $e)M(`#fx8-${o.bit}`,e).addEventListener("click",()=>{if(this.renderer.kind!=="engine")return;const n=this.renderer;n.fx8^=o.bit,t(n),this.syncMenu()}),M(`#fx8s-${o.bit}`,e).addEventListener("input",n=>{if(this.renderer.kind!=="engine")return;const r=this.renderer;r.s8[o.idx]=Number(n.target.value)/100,t(r),this.syncMenu()});return M("#bench-btn",e).addEventListener("click",()=>void this.runBenchmark()),M("#bench8-btn",e).addEventListener("click",()=>void this.runBenchmark({effects:!0})),M("#bench9-btn",e).addEventListener("click",()=>void this.runBenchmark({env9:!0})),M("#upd-btn",e).addEventListener("click",()=>void this.updateBuild()),M("#prof8-btn",e).addEventListener("click",()=>void this.runBenchmark({profile:!0,settle:1e3,measure:4e3})),M("#soup8-btn",e).addEventListener("click",()=>void this.runBenchmark({profile:!0,soup:!0,scenes:["replicator-soup"],settle:1e3,measure:6e3})),M("#sus8-btn",e).addEventListener("click",()=>void this.runSustained()),M("#sus8-last",e).addEventListener("click",()=>this.showLastSustained()),M("#touch8-btn",e).addEventListener("click",()=>this.startTouchTest()),M("#touch8-last",e).addEventListener("click",()=>this.showLastTouch()),M("#reseed-btn",e).addEventListener("click",()=>{this.loadExperiment(this.engine.experimentId,Date.now()%1e6+2),this.closeSheets()}),e}openSheet(e){this.closeSheets(),M("#scrim").classList.add("open"),M("#"+e).classList.add("open")}closeSheets(){M("#scrim").classList.remove("open"),document.querySelectorAll(".sheet.open").forEach(e=>e.classList.remove("open"))}syncControls(){document.querySelectorAll("[data-tool]").forEach(o=>o.setAttribute("aria-pressed",String(o.dataset.tool===this.tool))),document.querySelectorAll("[data-mat]").forEach(o=>o.setAttribute("aria-pressed",String(this.tool==="draw"&&Number(o.dataset.mat)===this.mat)));const e=M("#play-btn");e.innerHTML=this.playing?`${He.pause}<span>Pause</span>`:`${He.play}<span>Play</span>`,e.setAttribute("aria-label",this.playing?"Pause":"Play"),e.classList.toggle("paused",!this.playing),M("#speed-btn").textContent=`${lt[this.speedIdx]}x`;const t=M(".brush-dot"),i=4+this.brush*4;t.style.width=t.style.height=`${i}px`,M("#brush-btn").setAttribute("aria-label",`Brush size ${this.brush}`);const s=Ue(this.engine.experimentId);M("#exp-name").textContent=s.name,document.querySelectorAll("[data-exp]").forEach(o=>o.setAttribute("aria-current",String(o.dataset.exp===s.id)))}syncMenu(){const e=this.engine.world.params;document.querySelectorAll("#grav [data-g]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.g===`${e.gx},${e.gy}`))),M("#mut").value=String(e.mutation),M("#mut-val").textContent=`(${(e.mutation/10).toFixed(1)}%)`,M("#heat-view").setAttribute("aria-checked",String(this.renderer.heatView));const t=this.renderer.kind,i=M("#dyn-view");i.setAttribute("aria-checked",String(t==="engine"&&this.renderer.dynamics)),i.disabled=t!=="engine";{const r=t==="engine"&&this.renderer.forceDensity===1;document.querySelectorAll("#mesh8 [data-m]").forEach(c=>{c.setAttribute("aria-pressed",String(c.dataset.m==="light"===r)),c.disabled=t!=="engine"})}for(const r of $e){const c=t==="engine"?this.renderer:null,l=!!c&&(c.fx8&r.bit)!==0,f=M(`#fx8-${r.bit}`);f.setAttribute("aria-checked",String(l)),f.disabled=!c;const u=M(`#fx8s-${r.bit}`),d=c?Math.round(c.s8[r.idx]*100):r.def;u.value=String(d),u.disabled=!l,M(`#fx8v-${r.bit}`).textContent=l?`${d}%`:"off"}{const r=t==="engine"?this.renderer:null,c=!!r&&(r.fx9&O.sky)!==0,l=M("#fx9-sky");l.setAttribute("aria-checked",String(c)),l.disabled=!r;const f=M("#fx9-env");f.setAttribute("aria-checked",String(c&&(r.fx9&O.skyEnv)!==0)),f.disabled=!c;const u=M("#fx9s-sky"),d=r?Math.round(r.s9[0]*100):100;u.value=String(d),u.disabled=!c,M("#fx9v-sky").textContent=c?`${d}%`:"off";const m=c&&(r.fx9&O.terrain)!==0,g=M("#fx9-ter");g.setAttribute("aria-checked",String(m)),g.disabled=!c;const b=M("#fx9-gnd");b.setAttribute("aria-checked",String(m&&(r.fx9&O.ground)!==0)),b.disabled=!m;const v=M("#fx9s-ter"),x=r?Math.round(r.s9[1]*100):100;v.value=String(x),v.disabled=!m,M("#fx9v-ter").textContent=m?`${x}%`:"off";const y=M("#v9-vista");y.setAttribute("aria-checked",String(!!r&&r.view.vista===1)),y.disabled=!r,document.querySelectorAll("#land9 [data-n]").forEach(E=>{E.setAttribute("aria-pressed",String(!!r&&Number(E.dataset.n)===r.landscape)),E.disabled=!m});const R=r?r.fx9&O.rain?1:r.fx9&O.snow?2:0:0;document.querySelectorAll("#wx9 [data-w]").forEach(E=>{E.setAttribute("aria-pressed",String(Number(E.dataset.w)===R)),E.disabled=!r});const w=M("#wx9-amt"),A=M("#wx9-wind");w.value=String(r?Math.round(r.s9[2]*100):60),w.disabled=!R,A.value=String(r?Math.round(r.s9[3]*100):30),A.disabled=!R,M("#wx9v").textContent=R?`${w.value}%`:"off",M("#wind9v").textContent=R?`${A.value}%`:"",document.querySelectorAll("#look9 [data-l]").forEach(E=>{E.setAttribute("aria-pressed",String(!!r&&Number(E.dataset.l)===r.skyLook)),E.disabled=!c})}M("#bench-btn").disabled=t!=="engine",M("#bench8-btn").disabled=t!=="engine",M("#bench9-btn").disabled=t!=="engine",M("#prof8-btn").disabled=t!=="engine",M("#soup8-btn").disabled=t!=="engine",M("#sus8-btn").disabled=t!=="engine";const s=t!=="classic",o=t==="engine"?"engine":t==="living"?"living":t==="gl"?"enhanced":"classic";document.querySelectorAll("#rend [data-r]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.r===o))),document.querySelectorAll("#qual [data-q]").forEach(r=>{r.setAttribute("aria-pressed",String(r.dataset.q===String(this.quality.mode))),r.disabled=!s}),M("#gfx-note").textContent=this.rendererNote||(s?`${t==="engine"?"MORPH Engine (3D)":t==="living"?"Living matter (v3)":"WebGL 2 (v2)"} · ${(t==="engine"?mt:t==="living"?hs:vt)[this.quality.level].name}${t==="engine"&&this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}${this.quality.mode==="auto"?" (auto)":""}${this.quality.thermal?" · sustained-load hold":""}`:"Canvas 2D (v1 look)");const n="serviceWorker"in navigator?navigator.serviceWorker.controller?"Available offline.":"Offline cache not active yet.":"Offline mode not supported here.";M("#about").textContent=`v9.3.0-exp.3 · seed ${this.engine.seed} · ${n}`}async runSustained(e={}){if(this.bench||this.renderer.kind!=="engine"||this.replay)return"";const t=e.rounds??5,i=e.perSceneMs??6e4;await this.autosave(),this.closeSheets();const s=this.renderer,o={engine:this.engine,playing:this.playing,speedIdx:this.speedIdx,mode:this.quality.mode},n=this.bench={rec:null,work:null,stop:!1},r=M("#bench-ov"),c=r.querySelector("p"),l=c?.textContent??"";c&&(c.textContent="Sustained run"),r.classList.add("on"),M("#bench-stop").onclick=()=>{n.stop=!0};const f=k=>new Promise(T=>setTimeout(T,k));let u=null,d="not supported";const m=navigator.wakeLock,g=async()=>{if(m)try{u=await m.request("screen"),d="on"}catch{d="refused"}};await g();let b=0,v=0,x=0;const y=()=>{document.visibilityState==="hidden"?v=performance.now():(v&&(b+=performance.now()-v),v=0,g())},R=()=>{x++};document.addEventListener("visibilitychange",y),s.canvas.addEventListener("webglcontextlost",R);const w={v:"9.3.0-exp.3",started:new Date().toISOString(),done:!1,stopped:!1,rounds:t,perSceneMs:i,fx:s.fx8,fx9:s.fx9,vista:s.view.vista,mesh:s.forceDensity===1?"Light":"Fine",ua:navigator.userAgent,wake:d,lost:0,cells:[],saved:""},A=()=>{w.saved=new Date().toISOString(),w.wake=d,w.lost=x;try{localStorage.setItem(fi,JSON.stringify(w))}catch{}};A(),this.quality.setMode("auto",performance.now());const E=performance.now();try{e:for(let k=1;k<=t;k++)for(const T of je){if(n.stop)break e;const _=Math.ceil(((t-k)*je.length+je.length-je.indexOf(T))*i/6e4);M("#bench-msg").textContent=`Round ${k}/${t} · ${T.name} · about ${_} min left`,this.engine=new ut(T.id,1);for(let K=0;K<300;K++)this.engine.tick();s.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.playing=!0,this.speedIdx=lt.indexOf(1);const L=this.quality.changeCount,P=b;await f(1e3),n.rec=[],n.work=[];const F=performance.now()+i-1e3;for(;performance.now()<F&&!n.stop;)await f(250);const D=n.rec.slice(1),B=n.work.slice(1);n.rec=n.work=null;const le=D.reduce((K,V)=>K+V,0),C=D.slice().sort((K,V)=>K-V);w.cells.push({round:k,id:T.id,name:T.name,fps:D.length?D.length*1e3/le:0,p95:C[Math.floor(C.length*.95)]??0,work:B.length?B.reduce((K,V)=>K+V,0)/B.length:0,level:`${mt[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`,steps:this.quality.changeCount-L,hold:this.quality.thermal,hidden:b>P||!!v}),A()}w.done=!n.stop,w.stopped=n.stop,A()}finally{document.removeEventListener("visibilitychange",y),s.canvas.removeEventListener("webglcontextlost",R),u&&u.release().catch(()=>{}),this.engine=o.engine,this.quality.setMode(o.mode,performance.now()),this.playing=o.playing,this.speedIdx=o.speedIdx,s.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.bench=null,c&&(c.textContent=l),r.classList.remove("on"),this.syncControls(),this.syncMenu()}const S=mi(w,(performance.now()-E)/6e4);return M("#bench-out").textContent=S,this.openSheet("bench-sheet"),S}startTouchTest(){this.closeSheets(),this.tt={taps:[],cur:null,prevTool:this.tool,t0:performance.now(),frames:0},this.tool="draw",this.syncControls(),this.toast(`Touch test: tap the plate ${di} times with one finger, about a second apart`,"ok",5e3)}touchFrame(e){const t=this.tt;if(!t)return;t.frames++;const i=t.cur;i&&(i.visArmed&&Number.isNaN(i.vis)&&(i.vis=e-i.down),i.matArmed&&Number.isNaN(i.mat)&&(i.mat=e-i.down),!Number.isNaN(i.vis)&&!Number.isNaN(i.mat)?(t.taps.push(i),t.cur=null):e-i.down>1500&&(t.cur=null)),t.taps.length>=di&&this.finishTouchTest(e)}finishTouchTest(e){const t=this.tt;if(!t)return;this.tt=null,this.tool=t.prevTool,this.syncControls();const i=t.frames/Math.max(.001,(e-t.t0)/1e3),s={v:"9.3.0-exp.3",at:new Date().toISOString(),ua:navigator.userAgent,scene:Ue(this.engine.experimentId).name,quality:`${this.quality.mode==="auto"?"Auto":"fixed"} ${mt[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`,fx:this.renderer.kind==="engine"?this.renderer.fx8:0,fx9:this.renderer.kind==="engine"?this.renderer.fx9:0,mesh:this.renderer.kind==="engine"&&this.renderer.forceDensity===1?"Light":"Fine",fps:i,vis:t.taps.map(o=>o.vis),mat:t.taps.map(o=>o.mat)};try{localStorage.setItem(ui,JSON.stringify(s))}catch{}this.showTouch(s)}showTouch(e){const t=Zo,i=o=>`p50 ${t(o,.5).toFixed(0)} ms, p95 ${t(o,.95).toFixed(0)} ms, max ${Math.max(...o).toFixed(0)} ms; ${o.filter(n=>n>=100).length} of ${o.length} at 100 ms or more`,s=[`MORPH v${e.v} touch test ${e.at.slice(0,16).replace("T"," ")} UTC`,`Device: ${e.ua.replace(/^Mozilla\/5\.0 /,"")}`,`${e.scene}, ${e.quality}, v8 effects ${e.fx}${e.fx9!==void 0?`, v9 environment ${e.fx9}`:""}, surface mesh ${e.mesh}; ${e.vis.length} taps; ${e.fps.toFixed(1)} fps during the test`,`First visual response (the dent under the finger): ${i(e.vis)}`,`Matter appears (placed by the simulation):        ${i(e.mat)}`,"Each time runs from the touch event to the start of the display refresh that shows it; the display may add up to one more refresh (about 17 ms) that the page cannot see.",`Matter waits up to ${pi} ms after a finger lands so that a two-finger pinch never leaves a dab; lifting the finger sooner places it at once.`,`Per tap, visual / matter ms: ${e.vis.map((o,n)=>`${o.toFixed(0)}/${e.mat[n].toFixed(0)}`).join(" ")}`].join(`
`);return M("#bench-out").textContent=s,this.openSheet("bench-sheet"),s}showLastTouch(){try{const t=localStorage.getItem(ui);if(t)return this.closeSheets(),this.showTouch(JSON.parse(t))}catch{}this.closeSheets();const e="No touch test has been saved on this device yet.";return M("#bench-out").textContent=e,this.openSheet("bench-sheet"),e}showLastSustained(){let e="No sustained run has been saved on this device yet.";try{const t=localStorage.getItem(fi);t&&(e=mi(JSON.parse(t)))}catch{e="The saved sustained run could not be read."}return this.closeSheets(),M("#bench-out").textContent=e,this.openSheet("bench-sheet"),e}async updateBuild(){const e=M("#upd-btn");if(e.disabled||this.bench)return;const t="serviceWorker"in navigator?navigator.serviceWorker:null,i=t?await t.getRegistration("./").catch(()=>{}):void 0,s=e.textContent;e.disabled=!0,e.textContent="Checking for a newer build…";try{if(await this.autosave(),!t||!i){location.reload();return}const o=await i.update().then(()=>!0,()=>!1);(i.installing||i.waiting)&&(e.textContent="Getting the newer build…",await new Promise(f=>{const u=setTimeout(f,3e4);t.addEventListener("controllerchange",()=>{clearTimeout(u),f()},{once:!0})}));const r=document.querySelector('script[type="module"][src*="assets/index-"]')?.src.split("/").pop()??"",c=await fetch("./index.html",{cache:"no-store"}).then(f=>f.ok?f.text():"").catch(()=>""),l=/assets\/(index-[^"']+\.js)/.exec(c)?.[1]??"";if(l&&r&&l!==r){e.textContent="Reloading…",location.reload();return}o?this.toast("Already on the latest build (v9.3.0-exp.3).","ok",3200):this.toast("Couldn't check for a newer build just now (offline?). Still on v9.3.0-exp.3.","err",3600)}finally{e.disabled=!1,e.textContent=s}}toast(e,t="",i=2600){const s=M("#toast");s.textContent=e,s.className=`toast show ${t}`,clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>s.classList.remove("show"),i)}loadExperiment(e,t){this.replay=null,M("#replay-banner").classList.remove("on"),this.engine.reset(e,t),this.renderer.snap?.(),this.acc=0,this.dirty=!0,this.syncControls(),this.toast(Ue(e).hint,"",3600)}currentSaveBytes(){const e=this.engine;return xa(ga(Ue(e.experimentId).name,e.experimentId,e.seed,e.world,e.base,e.log))}async autosave(){if(!(!this.dirty||this.replay||this.bench)){this.dirty=!1;try{const e=await this.currentSaveBytes();await li({id:"autosave",name:"Autosave",createdAt:new Date().toISOString(),experimentId:this.engine.experimentId,tick:this.engine.world.tick,bytes:e})}catch(e){this.dirty=!0,console.warn("autosave failed",e)}}}async saveSlot(){try{const e=await this.currentSaveBytes(),t=`slot-${Date.now()}`,i=Ue(this.engine.experimentId);await li({id:t,name:i.name,createdAt:new Date().toISOString(),experimentId:i.id,tick:this.engine.world.tick,bytes:e}),on(),this.toast(`Saved ${i.name} at tick ${this.engine.world.tick}`,"ok"),await this.refreshSlots()}catch(e){this.toast(`Save failed: ${e.message}`,"err",4e3)}}async loadSlot(e,t=!1){try{const i=await tn(e);if(!i)throw new Error("Save not found");const s=await ya(i.bytes);return Ue(s.experimentId),this.engine=ut.fromWorlds(s.experimentId,s.seed,s.current,s.base,s.log),this.renderer.snap?.(),this.replay=null,this.acc=0,this.syncControls(),t||(this.toast(`Loaded ${s.name} · tick ${s.current.tick}`,"ok"),this.closeSheets()),!0}catch(i){return t||this.toast(`Could not load: ${i.message}`,"err",4e3),!1}}async refreshSlots(){const e=M("#slots");let t=[];try{t=await an()}catch{e.innerHTML='<p class="muted">Storage is unavailable in this browser mode.</p>';return}e.innerHTML=t.length?"":'<p class="muted">No saves yet.</p>';for(const i of t){const s=new Date(i.createdAt).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),o=fe(`<div class="slot" data-slot="${i.id}"><div class="meta"><div class="n"></div><div class="s"></div></div>
        <button class="btn" data-act="load">Load</button>${i.id==="autosave"?"":'<button class="btn del" data-act="del" aria-label="Delete save">✕</button>'}</div>`);M(".n",o).textContent=i.name,M(".s",o).textContent=`${s} · tick ${i.tick} · ${(i.size/1024).toFixed(0)} KB`,o.addEventListener("click",async n=>{const r=n.target.closest("[data-act]");r&&(r.dataset.act==="load"?await this.loadSlot(i.id):(await sn(i.id),await this.refreshSlots()))}),e.append(o)}}startReplay(){this.engine.flush();const e=this.engine;if(e.world.tick===e.base.tick){this.toast("Nothing to replay yet.");return}const t=Gt(e.base);for(Ai(t,e.base),this.replay={world:t,log:e.log.slice(),li:0,target:e.world.tick,expectHash:e.hash()};this.replay.li<this.replay.log.length&&this.replay.log[this.replay.li].t<t.tick;)this.replay.li++;M("#replay-banner").classList.add("on")}advanceReplay(e){const t=this.replay;if(t){for(let i=0;i<e&&t.world.tick<t.target;i++){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)Ft(t.world,t.log[t.li++]);ms(t.world)}if(M("#replay-banner").textContent=`Replaying ${t.world.tick} / ${t.target}`,t.world.tick>=t.target){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)Ft(t.world,t.log[t.li++]);const i=Ct(t.world),s=i===t.expectHash;this.replay=null,M("#replay-banner").classList.remove("on"),window.__morphLastReplay={ok:s,got:i,expected:t.expectHash,tick:t.target},this.toast(s?`Replay matched exactly (hash ${i})`:`Replay mismatch: ${i} ≠ ${t.expectHash}`,s?"ok":"err",4200)}}}bindCanvas(e){const t=n=>{const r=e.getBoundingClientRect();return{x:n.clientX-r.left,y:n.clientY-r.top}},i=()=>{const n=[...this.touches.values()],r=n[0],c=n[1];return{cx:(r.x+c.x)/2,cy:(r.y+c.y)/2,d:Math.max(8,Math.hypot(r.x-c.x,r.y-c.y))}},s=n=>{const r=this.pendingStroke;!r||r.id!==n||(clearTimeout(r.timer),this.pendingStroke=null,!(this.replay||this.gestureLock)&&(this.strokeCount++,this.pointers.set(n,r.c),this.brushAt(r.c.x,r.c.y,0,0)))};e.addEventListener("pointerdown",n=>{if(n.preventDefault(),e.setPointerCapture(n.pointerId),this.touches.set(n.pointerId,t(n)),this.touches.size>=2){this.pendingStroke&&clearTimeout(this.pendingStroke.timer),this.pendingStroke=null,this.pointers.clear(),this.gestureLock=!0,this.tt&&(this.tt.cur=null),this.renderer.setTouch(0,0,!1),this.gesture=i();return}if(this.replay||this.gestureLock)return;const r=t(n),c=this.renderer.view.toCell(r.x,r.y);if(!c)return;const l=this.renderer.view.toGrid(r.x,r.y);if(this.renderer.setTouch(l.x,l.y,!0),this.noteInput(n),this.tt&&(this.tt.cur={down:n.timeStamp||performance.now(),visArmed:!1,vis:NaN,matQueued:!1,matArmed:!1,mat:NaN}),n.pointerType!=="touch"){this.strokeCount++,this.pointers.set(n.pointerId,c),this.brushAt(c.x,c.y,0,0);return}const f=n.pointerId;this.pendingStroke={id:f,c,timer:window.setTimeout(()=>s(f),pi)}}),e.addEventListener("pointermove",n=>{if(this.touches.has(n.pointerId)&&this.touches.set(n.pointerId,t(n)),this.gesture&&this.touches.size>=2){n.preventDefault();const v=i(),x=this.renderer.view.camera,y=this.renderer.view.toGrid(this.gesture.cx,this.gesture.cy);x.zoomAt(v.d/this.gesture.d,y.x,y.y,!0);const R=this.renderer.view.rect.scale;x.pan((v.cx-this.gesture.cx)/R,(v.cy-this.gesture.cy)/R,!0),this.gesture=v;return}if(this.pendingStroke?.id===n.pointerId){const v=t(n),x=this.renderer.view.toCell(v.x,v.y),y=this.pendingStroke.c;x&&(x.x!==y.x||x.y!==y.y)&&s(n.pointerId)}const r=this.pointers.get(n.pointerId);if(!r||this.replay)return;n.preventDefault();const c=t(n),l=this.renderer.view.toGrid(c.x,c.y);this.renderer.setTouch(l.x,l.y,!0),this.noteInput(n);const f=this.renderer.view.toCell(c.x,c.y);if(!f)return;const u=f.x-r.x,d=f.y-r.y,m=Math.max(Math.abs(u),Math.abs(d));if(m===0)return;const g=Math.max(1,Math.floor(this.brush/2)),b=Math.ceil(m/g);for(let v=1;v<=b;v++)this.brushAt(Math.round(r.x+u*v/b),Math.round(r.y+d*v/b),u,d);this.pointers.set(n.pointerId,f)});const o=n=>{n.type==="pointerup"?s(n.pointerId):this.pendingStroke?.id===n.pointerId&&(clearTimeout(this.pendingStroke.timer),this.pendingStroke=null),this.pointers.delete(n.pointerId),this.touches.delete(n.pointerId),this.touches.size<2&&(this.gesture=null),this.touches.size===0&&(this.gestureLock=!1),this.pointers.size===0&&this.renderer.setTouch(0,0,!1)};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("wheel",n=>{n.preventDefault();const r=e.getBoundingClientRect(),c=this.renderer.view.toGrid(n.clientX-r.left,n.clientY-r.top);this.renderer.view.camera.zoomAt(Math.exp(-n.deltaY*.0015),c.x,c.y)},{passive:!1}),document.addEventListener("gesturestart",n=>n.preventDefault())}brushAt(e,t,i,s){if(this.tool==="push"&&i===0&&s===0)return;const o=this.mat===p.CRYSTAL?this.strokeCount&3:this.mat===p.REPLICATOR?2:0;this.engine.queue({k:"brush",tool:this.tool,mat:this.tool==="draw"?this.mat:void 0,gene:o,x:e,y:t,r:this.brush-1,dx:Math.sign(i),dy:Math.sign(s)}),this.dirty=!0,this.tt?.cur&&(this.tt.cur.matQueued=!0)}onResize(){const e=window.visualViewport,t=Math.round(e?.width??window.innerWidth),i=Math.round(e?.height??window.innerHeight),s=M(".hud-top").getBoundingClientRect().bottom-4,o=M("#dock").getBoundingClientRect(),n=Math.min(window.devicePixelRatio||1,3);if(this.immersive)this.renderer.resize(t,i,n,0,0);else if(o.top<i/2){const r=M("#safe-probe").getBoundingClientRect();this.renderer.resize(t,i,n,Math.max(0,s),r.height+4,Math.max(0,t-o.left+2),r.width)}else this.renderer.resize(t,i,n,Math.max(0,s),Math.max(0,i-o.top+2))}start(){const e=t=>t.addEventListener("scroll",()=>{(t.scrollTop||t.scrollLeft)&&t.scrollTo(0,0)},{passive:!0});e(document.documentElement),e(document.body),e(this.root),window.addEventListener("scroll",()=>{(window.scrollX||window.scrollY)&&window.scrollTo(0,0)},{passive:!0}),requestAnimationFrame(this.frame)}async runBenchmark(e={}){var T,_,L,P;if(e.env9&&(e={...e,effects:!0}),this.bench||this.renderer.kind!=="engine"||this.replay)return"";const t=e.settle??1500,i=e.measure??6e3,s=je.filter(F=>!e.scenes||e.scenes.includes(F.id));await this.autosave(),this.closeSheets();const o=this.renderer,n={engine:this.engine,playing:this.playing,speedIdx:this.speedIdx,mode:this.quality.mode,v7:o.v7,fx8:o.fx8,mesh:o.forceDensity,ebrArmed:o.ebrArmed,fx9:o.fx9,vista:o.view.vista};o.view.vista=0,o.fx9=0;const r=o.forceDensity===1?"Light":"Fine",c=o.fx8||us,l=n.fx9||Wt,f=this.bench={rec:null,work:null,stop:!1},u=M("#bench-ov");u.classList.add("on"),M("#bench-stop").onclick=()=>{f.stop=!0};const d=F=>new Promise(D=>setTimeout(D,F)),m=e.env9?[{label:"v8 High",v7:!0,fx:c,fx9:0,auto:!1},{label:"v9 High",v7:!0,fx:c,fx9:l,auto:!1},{label:"v9 no terrain",v7:!0,fx:c,fx9:l&-25,auto:!1},{label:"v8 Auto",v7:!0,fx:c,fx9:0,auto:!0,live:!0},{label:"v9 Auto",v7:!0,fx:c,fx9:l,auto:!0,live:!0}]:e.soup?[{label:"full frame",v7:!0,fx:c,auto:!1,mesh:"light"},{label:"no cache redraw",v7:!0,fx:c,auto:!1,mesh:"light",skip:["cache"]},{label:"no sim, no cache",v7:!0,fx:c,auto:!1,mesh:"light",paused:!0,skip:["cache"]},{label:"half res",v7:!0,fx:c,auto:!1,mesh:"light",scale:.5},{label:"no surface",v7:!0,fx:c,auto:!1,mesh:"light",skip:["surface"]},{label:"flat living",v7:!0,fx:c,auto:!1,mesh:"light",dbg:1},{label:"no cell pattern",v7:!0,fx:c,auto:!1,mesh:"light",dbg:4},{label:"no membrane",v7:!0,fx:c,auto:!1,mesh:"light",skip:["shell"]},{label:"flat plate",v7:!0,fx:c,auto:!1,mesh:"light",dbg:2}]:e.profile?[{label:"full frame",v7:!0,fx:c,auto:!1,mesh:"light"},{label:"flat living",v7:!0,fx:c,auto:!1,mesh:"light",dbg:1},{label:"no cell pattern",v7:!0,fx:c,auto:!1,mesh:"light",dbg:4},{label:"flat plate",v7:!0,fx:c,auto:!1,mesh:"light",dbg:2},{label:"half res",v7:!0,fx:c,auto:!1,mesh:"light",scale:.5},{label:"no surface",v7:!0,fx:c,auto:!1,skip:["surface"],mesh:"light"}]:e.effects?[{label:"v7 High",v7:!0,fx:0,auto:!1},{label:"v8 High",v7:!0,fx:c,auto:!1},{label:"v7 Auto",v7:!0,fx:0,auto:!0,live:!0},{label:"v8 Auto",v7:!0,fx:c,auto:!0,live:!0},{label:"v8 flat plate",v7:!0,fx:c,auto:!1,dbg:2}]:[{label:"v7 High",v7:!0,fx:0,auto:!1},{label:"v8 High",v7:!0,fx:c,auto:!1},{label:"v8 Auto",v7:!0,fx:c,auto:!0}],g=[],b=e.effects||e.profile?["ebr","shed8"].filter(F=>!o.off7.has(F)):[];for(const F of b)o.off7.add(F);const v=e.effects||e.profile?2:1;let x=[];const y=e.effects||e.profile,R=s.length*(m.length*v+(y?1:0));let w=0;try{for(const[F,D]of s.entries()){const B={id:D.id,name:D.name,fps:[],p95:[],work:[],settled:"",reps:m.map(()=>[]),phases:[]};g.push(B);const le=m.map((V,J)=>J),C=e.effects||e.profile?[...le,...le.slice().reverse()]:F%2===0?[0,1,2]:[1,0,2],K=(y?[-1]:[]).concat(C);for(const V of K){const J=V===-1,ye=J?C[0]:V,oe=m[ye];if(f.stop)break;w++,M("#bench-msg").textContent=`${w}/${R} · ${D.name} · ${J?"warm-up":oe.label}`,o.v7=oe.v7,o.fx8=oe.fx,o.fx9=oe.fx9??0,this.engine=new ut(D.id,1);for(let z=0;z<300;z++)this.engine.tick();if(o.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.playing=!oe.paused,this.speedIdx=lt.indexOf(1),this.quality.setMode(oe.auto?"auto":2,performance.now()),this.quality.forceScale=oe.scale,o.forceDensity=oe.mesh?oe.mesh==="light"?1:void 0:n.mesh,o.dbg8=oe.dbg??0,oe.live){for(const z of b)o.off7.delete(z);o.ebrArmed=!1}else for(const z of b)o.off7.add(z);x=(oe.skip??[]).filter(z=>!o.skip.has(z));for(const z of x)o.skip.add(z);oe.auto&&(this.quality.level=2);let De=0,Ne=!1;if(oe.auto&&!J){const z=performance.now();let W=this.quality.changeCount,ee=z;for(await d(t*2),this.quality.changeCount!==W&&(W=this.quality.changeCount,ee=performance.now());!f.stop;){const G=performance.now();if(this.quality.changeCount!==W&&(W=this.quality.changeCount,ee=G),G-ee>=nn&&this.quality.held>=2)break;if(G-z>=rn){Ne=!0;break}await d(100)}De=(Ne?performance.now():ee)-z}else await d(oe.auto?t*2:t);f.rec=[],f.work=[];const I=this.quality.changeCount;await d(J?Math.min(i,2e3):i);for(const z of x)o.skip.delete(z);if(x=[],J){f.rec=f.work=null,this.quality.forceScale=void 0;continue}const N=f.rec.slice(1),H=f.work.slice(1);f.rec=f.work=null;const $=N.reduce((z,W)=>z+W,0),q=N.slice().sort((z,W)=>z-W);if(B.fps[ye]=N.length?N.length*1e3/$:0,B.p95[ye]=q[Math.floor(q.length*.95)]??0,B.work[ye]=H.length?H.reduce((z,W)=>z+W,0)/H.length:0,B.reps[ye].push({fps:B.fps[ye],p95:B.p95[ye],work:B.work[ye]}),this.quality.forceScale=void 0,oe.auto){B.settled=`${mt[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`;const z=this.quality.changeCount-I,W=(T=B.stepsBy??(B.stepsBy={}))[_=oe.label]??(T[_]=[]);W.push(z);const ee=(L=B.settleBy??(B.settleBy={}))[P=oe.label]??(L[P]=[]);ee.push(Ne?"not settled in 20 s":`${(De/1e3).toFixed(1)} s`),(B.settledBy??(B.settledBy={}))[oe.label]=`${B.settled}, settled after ${ee.join(" / ")} (steps while measuring ${W.join("+")})`}}}}finally{this.engine=n.engine,o.v7=n.v7,o.fx8=n.fx8,o.fx9=n.fx9,o.view.vista=n.vista,o.forceDensity=n.mesh,o.dbg8=0,o.profile=!1,o.phaseSum=null;for(const F of x)o.skip.delete(F);for(const F of b)o.off7.delete(F);o.ebrArmed=n.ebrArmed,this.quality.forceScale=void 0,this.quality.setMode(n.mode,performance.now()),this.playing=n.playing,this.speedIdx=n.speedIdx,o.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.bench=null,u.classList.remove("on"),this.syncControls(),this.syncMenu()}const A=F=>F===void 0||F<=0?"  n/a":F.toFixed(1).padStart(5),E=[`MORPH v9.3.0-exp.3 benchmark ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC${f.stop?" (stopped early)":""}`,`Device: ${navigator.userAgent.replace(/^Mozilla\/5\.0 /,"").slice(0,110)}`,`Screen ${screen.width}x${screen.height} @${devicePixelRatio}x, sim 1x, ${i/1e3} s per run`,`v8 effects ${c} (${$e.map(F=>`${F.name} ${Math.round(o.s8[F.idx]*100)}%`).join(", ")}); surface mesh ${e.profile?"Light":r}`],S=g.filter(F=>m.every((D,B)=>F.fps[B]!==void 0));if(e.profile){E[0]=E[0].replace(" benchmark "," frame profile ");const F=(C,K)=>C.length?C.reduce((V,J)=>V+J[K],0)/C.length:-1,D=C=>C.length>1?Math.abs(C[0].fps-C[C.length-1].fps)/2:0;for(const C of g)m.forEach((K,V)=>{C.reps[V].length&&(C.fps[V]=F(C.reps[V],"fps"),C.p95[V]=F(C.reps[V],"p95"),C.work[V]=F(C.reps[V],"work"))});E.push("All eight effects, fixed High, busy-frame resolution drop and effect shedding held off; one uncounted warm-up per scene, then each run twice (mirrored)."),e.soup&&(E[0]=E[0].replace(" frame profile "," Replicator Soup profile ")),E.push(e.soup?"Each column takes one part away (no cache redraw keeps the surface cache as it is; no sim, no cache also runs no simulation ticks, so nothing changes or uploads; half res draws a quarter of the pixels; no surface skips the matter surface; flat living, no cell pattern and flat plate are test-only shading; no membrane skips the membrane layer). Per cell: fps ± half the difference of the two runs (CPU ms per frame);":"Each column simplifies or removes one part of the frame (flat living, no cell pattern and flat plate are test-only shading; half res draws a quarter of the pixels). Per cell: fps ± half the difference of the two runs (CPU ms per frame);"),E.push("below each scene, the ms per frame that taking the part away saved (its cost):"),E.push(`Scene               ${m.map(C=>C.label.padEnd(17)).join("| ")}`);const B=C=>C>0?C.toFixed(1):"n/a";for(const C of g){E.push(`${C.name.padEnd(19)} ${m.map((V,J)=>(C.reps[J].length?`${B(C.fps[J])}±${D(C.reps[J]).toFixed(1)} (${B(C.work[J])})`:"n/a").padEnd(17)).join("| ")}`);const K=C.fps[0]>0?1e3/C.fps[0]:NaN;E.push(`${"  saves ms".padEnd(19)} ${m.map((V,J)=>(J===0?`${B(K)} ms frame`:C.fps[J]>0?(K-1e3/C.fps[J]).toFixed(1):"n/a").padEnd(17)).join("| ")}`)}const le=E.join(`
`);return M("#bench-out").textContent=le,this.openSheet("bench-sheet"),le}if(e.effects){E[0]=E[0].replace(" benchmark ",e.env9?" v9 environment benchmark ":" v8 effects benchmark "),e.env9&&E.push(`v9 environment ${l} (sky ${Math.round(o.s9[0]*100)}%, terrain ${Math.round(o.s9[1]*100)}%, ${tt[o.skyLook]?.name??""})`);const F=(C,K)=>C.length?C.reduce((V,J)=>V+J[K],0)/C.length:-1,D=C=>C.length>1?Math.abs(C[0].fps-C[C.length-1].fps)/2:0;for(const C of g)m.forEach((K,V)=>{C.reps[V].length&&(C.fps[V]=F(C.reps[V],"fps"),C.p95[V]=F(C.reps[V],"p95"),C.work[V]=F(C.reps[V],"work"))});e.env9?E.push("High columns: fixed High, busy-frame resolution drop and shedding held off (cost); v9 no terrain = sky only. Auto columns: as in normal use, measured once Auto has held one level for 3 s (at most 20 s). One uncounted warm-up per scene, then each run twice (A..E then E..A)."):E.push("High columns: fixed High, busy-frame resolution drop and effect shedding held off (cost). Auto columns: as in normal use (auto quality, resolution drop and shedding armed), measured once Auto has held one level for 3 s (at most 20 s). v8 flat plate is test-only shading. One uncounted warm-up per scene, then each run twice (A..E then E..A). v7 columns draw exactly the v7 frame."),E.push("Per cell: fps ± half the difference of the two runs (p95 frame ms, CPU ms per frame):"),E.push(`Scene               ${m.map(C=>C.label.padEnd(21)).join("| ")}`);const B=C=>C>0?C.toFixed(1):"n/a";for(const C of g)E.push(`${C.name.padEnd(19)} ${m.map((K,V)=>(C.reps[V].length?`${B(C.fps[V])}±${D(C.reps[V]).toFixed(1)} (${Math.round(C.p95[V])}, ${B(C.work[V])})`:"n/a").padEnd(21)).join("| ")}`);if(S.length){const C=K=>S.reduce((V,J)=>V+J.fps[K],0)/S.length;E.push(`Average fps: ${m.map((K,V)=>`${K.label} ${C(V).toFixed(1)}`).join(", ")}`)}m.some(C=>C.live)&&E.push(`Auto settled at: ${g.map(C=>`${C.name} ${m.filter(K=>K.live).map(K=>`${K.label.split(" ")[0]} ${C.settledBy?.[K.label]??"n/a"}`).join(" / ")}`).join("; ")}`);const le=E.join(`
`);return M("#bench-out").textContent=le,this.openSheet("bench-sheet"),le}E.push("Scene               v7 High fps (p95 ms) | v8 High fps (p95 ms) | v8 Auto fps, settles at");for(const F of g)E.push(`${F.name.padEnd(19)} ${A(F.fps[0])} (${A(F.p95[0])})       | ${A(F.fps[1])} (${A(F.p95[1])})       | ${A(F.fps[2])}  ${F.settled}`);if(S.length){const F=D=>S.reduce((B,le)=>B+le.fps[D],0)/S.length;E.push(`Average fps: v7 High ${F(0).toFixed(1)}, v8 High ${F(1).toFixed(1)}, v8 Auto ${F(2).toFixed(1)}`)}const k=E.join(`
`);return M("#bench-out").textContent=k,this.openSheet("bench-sheet"),k}debug(){const e=this.engine.world,t=this.frameTimes.slice().sort((i,s)=>i-s);return{experiment:this.engine.experimentId,tick:e.tick,hash:this.engine.hash(),playing:this.playing,tool:this.tool,mat:this.mat,logLength:this.engine.log.length,counts:Object.fromEntries([1,2,3,4,5,6].map(i=>[Ts[i],ma(e,i)])),fps:this.fps,stepMs:this.stepMs,drawMs:this.drawMs,frameP50:t[Math.floor(t.length*.5)]??0,frameP95:t[Math.floor(t.length*.95)]??0,rect:this.renderer.view.rect,zoom:this.renderer.view.camera.zoom,render:this.renderer.stats(),replaying:!!this.replay,swControlled:!!navigator.serviceWorker?.controller}}}async function vn(){const a=new pn(document.getElementById("app"));window.__morph=a,await a.loadSlot("autosave",!0)?a.toast(`Resumed ${Ue(a.engine.experimentId).name} at tick ${a.engine.world.tick}`):a.toast(Ue(a.engine.experimentId).hint,"",3600),a.start(),new URLSearchParams(location.search).has("debug")&&Ki(()=>import("./debug-ivlq6PXI.js"),[],import.meta.url).then(t=>t.installDebug(a));try{sessionStorage.removeItem("morph.v7.bridge")}catch{}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(t=>console.warn("SW registration failed",t))}vn();window.__morphReplayLog=Ri;window.__morphHash=Ct;function yi(a){return a==="engine"||a==="v4"||a==="v5"||a==="v6"||a==="v7"?"engine":a==="living"||a==="v3"?"living":a==="enhanced"||a==="gl"||a==="v2"?"enhanced":a==="classic"?"classic":null}export{je as E,Oi as G,mt as a};
