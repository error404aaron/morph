var pi=Object.defineProperty;var vi=(i,e,t)=>e in i?pi(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var l=(i,e,t)=>vi(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();const gi="modulepreload",bi=function(i,e){return new URL(i,e).href},rs={},yi=function(e,t,a){let s=Promise.resolve();if(t&&t.length>0){let r=function(u){return Promise.all(u.map(d=>Promise.resolve(d).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const n=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),h=c?.nonce||c?.getAttribute("nonce");s=r(t.map(u=>{if(u=bi(u,a),u in rs)return;rs[u]=!0;const d=u.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(!!a)for(let b=n.length-1;b>=0;b--){const p=n[b];if(p.href===u&&(!d||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${f}`))return;const g=document.createElement("link");if(g.rel=d?"stylesheet":gi,d||(g.as="script"),g.crossOrigin="",g.href=u,h&&g.setAttribute("nonce",h),document.head.appendChild(g),d)return new Promise((b,p)=>{g.addEventListener("load",b),g.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${u}`)))})}))}function o(r){const n=new Event("vite:preloadError",{cancelable:!0});if(n.payload=r,window.dispatchEvent(n),!n.defaultPrevented)throw r}return s.then(r=>{for(const n of r||[])n.status==="rejected"&&o(n.reason);return e().catch(o)})},m={EMPTY:0,WALL:1,FEED:2,CRYSTAL:3,MESH:4,REPLICATOR:5,HEATER:6},ns={0:"Empty",1:"Wall",2:"Feed",3:"Crystal",4:"Mesh",5:"Replicator",6:"Heater"},$e={CRYSTAL_MELT:.72,CRYSTAL_GROW_MAX:.55,MESH_BURN:.8,MESH_REPAIR_MAX:.6,REPL_KILL_BASE:.45,REPL_KILL_STEP:.12},gt=i=>i&7,yt=i=>i>>3&3,tt=i=>i>>5&7,xi=i=>50+tt(i)*25,wi=i=>500+tt(i)*60,Ei=i=>$e.REPL_KILL_BASE+yt(i)*$e.REPL_KILL_STEP,Ee=[1,1,0,-1,-1,-1,0,1],_e=[0,1,1,1,0,-1,-1,-1],Ws=[[0,2,4,6],[1,3,5,7],[0,1,3,4,5,7],[0,1,2,3,4,5,6,7]];function _i(i){const e=new Uint32Array(4);let t=i>>>0;for(let a=0;a<4;a++){t=t+2654435769>>>0;let s=t;s=Math.imul(s^s>>>16,2246822507)>>>0,s=Math.imul(s^s>>>13,3266489909)>>>0,e[a]=(s^s>>>16)>>>0}return(e[0]|e[1]|e[2]|e[3])===0&&(e[0]=1),e}function es(i){const e=Math.imul(cs(Math.imul(i[1],5),7),9)>>>0,t=i[1]<<9;return i[2]^=i[0],i[3]^=i[1],i[1]^=i[2],i[0]^=i[3],i[2]^=t,i[3]=cs(i[3],11),e}function cs(i,e){return(i<<e|i>>>32-e)>>>0}function ge(i,e){return(es(i)>>>16)*e>>>16}function We(i,e){return es(i)>>>16<e}function bt(i,e){if(e.k==="param"){Ai(i,e.key,e.value);return}const t=Math.max(0,Math.min(8,e.r|0)),a=t*t+t,s=e.x|0,o=e.y|0;for(let r=-t;r<=t;r++)for(let n=-t;n<=t;n++){if(n*n+r*r>a)continue;const c=s+n,h=o+r;c<0||h<0||c>=i.w||h>=i.h||Ti(i,e,h*i.w+c)}}function Ai(i,e,t){const a=i.params;e==="gx"||e==="gy"?a[e]=t>0?1:t<0?-1:0:e==="mutation"?a.mutation=Math.max(0,Math.min(1e3,Math.round(t))):e==="ambient"&&(a.ambient=Math.max(0,Math.min(1,Math.fround(t))))}function ls(i,e){i.type[e]=m.EMPTY,i.energy[e]=0,i.gene[e]=0,i.age[e]=0}function we(i,e,t,a=0){i.type[e]=t,i.gene[e]=a&255,i.age[e]=0,i.energy[e]=t===m.MESH?60:t===m.REPLICATOR?40:0,i.blue[e]=t===m.MESH?m.MESH:0}function Ti(i,e,t){switch(e.tool){case"draw":{const a=e.mat??m.FEED,s=i.type[t];a===m.FEED?s===m.EMPTY&&We(i.rng,32768)&&we(i,t,a):(s===m.EMPTY||s===m.FEED||a===m.WALL||a===m.HEATER)&&we(i,t,a,e.gene??0);break}case"erase":ls(i,t),i.blue[t]=0;break;case"cut":i.type[t]!==m.WALL&&i.type[t]!==m.HEATER&&ls(i,t);break;case"heat":i.temp[t]=Math.min(1,i.temp[t]+.35);break;case"cool":i.temp[t]=Math.max(0,i.temp[t]-.35);break;case"push":{const a=Math.sign(e.dx??0),s=Math.sign(e.dy??0);i.fx[t]=a*6,i.fy[t]=s*6;break}}}const Ri=.2,Mi=.0015,Si=40,Li=220,hs=30;function ts(i){ki(i),Ci(i),Fi(i),i.tick++}function ki(i){const{w:e,h:t,temp:a,tempB:s,type:o}=i,r=i.params.ambient;for(let n=0;n<t;n++){const c=n*e;for(let h=0;h<e;h++){const u=c+h;if(o[u]===m.HEATER){s[u]=1;continue}const d=a[u],f=h>0?a[u-1]:d,v=h<e-1?a[u+1]:d,g=n>0?a[u-e]:d,b=n<t-1?a[u+e]:d;let p=d+Ri*((f+v+g+b)*.25-d);p+=Mi*(r-p),s[u]=p<0?0:p>1?1:p}}i.temp.set(s)}function Fi(i){const{fx:e,fy:t,n:a}=i;for(let s=0;s<a;s++){const o=e[s];o!==0&&(e[s]=o>0?o-1:o+1);const r=t[s];r!==0&&(t[s]=r>0?r-1:r+1)}}function Ci(i){const e=i.w,t=i.h,a=i.type,s=i.stamp,o=i.tick+1>>>0,r=i.params.gy,n=(i.tick&1)===0,c=r>0||r===0&&(i.tick&2)===0;for(let h=0;h<t;h++){const u=c?t-1-h:h;for(let d=0;d<e;d++){const f=n?d:e-1-d,v=u*e+f;if(s[v]===o)continue;switch(a[v]){case m.FEED:ss(i,f,u,v,o);break;case m.CRYSTAL:Di(i,f,u,v,o);break;case m.MESH:Bi(i,f,u,v,o);break;case m.REPLICATOR:Pi(i,f,u,v,o);break}}}}function dt(i,e,t,a){i.type[t]=i.type[e],i.energy[t]=i.energy[e],i.gene[t]=i.gene[e],i.age[t]=i.age[e],i.type[e]=m.EMPTY,i.energy[e]=0,i.gene[e]=0,i.age[e]=0,i.stamp[t]=a}function mt(i,e,t){return e>=0&&t>=0&&e<i.w&&t<i.h&&i.type[t*i.w+e]===m.EMPTY}function ss(i,e,t,a,s){let o=i.fx[a],r=i.fy[a];if(o=o>0?1:o<0?-1:0,r=r>0?1:r<0?-1:0,o===0&&r===0&&(o=i.params.gx,r=i.params.gy),o===0&&r===0){if(!We(i.rng,16384))return!1;const d=ge(i.rng,4)*2;return o=Ee[d],r=_e[d],mt(i,e+o,t+r)?(dt(i,a,(t+r)*i.w+e+o,s),!0):!1}if(mt(i,e+o,t+r))return dt(i,a,(t+r)*i.w+e+o,s),!0;let n,c,h,u;if(o===0||r===0?(n=o===0?-1:o,c=r===0?-1:r,h=o===0?1:o,u=r===0?1:r):(n=o,c=0,h=0,u=r),es(i.rng)&1){const d=n,f=c;n=h,c=u,h=d,u=f}return mt(i,e+n,t+c)?(dt(i,a,(t+c)*i.w+e+n,s),!0):mt(i,e+h,t+u)?(dt(i,a,(t+u)*i.w+e+h,s),!0):!1}function Di(i,e,t,a,s){const o=i.temp[a];if(o>$e.CRYSTAL_MELT){i.type[a]=m.FEED,i.energy[a]=0,i.stamp[a]=s;return}if(o>$e.CRYSTAL_GROW_MAX)return;const r=Math.floor(($e.CRYSTAL_GROW_MAX-o)*4e4);if(!We(i.rng,r))return;const n=Ws[i.gene[a]&3],c=n[ge(i.rng,n.length)],h=e+Ee[c],u=t+_e[c];if(h<0||u<0||h>=i.w||u>=i.h)return;const d=u*i.w+h;i.type[d]===m.FEED&&(i.type[d]=m.CRYSTAL,i.gene[d]=i.gene[a],i.energy[d]=0,i.age[d]=0,i.stamp[d]=s)}function Bi(i,e,t,a,s){const o=i.w;if(i.temp[a]>$e.MESH_BURN){i.type[a]=m.FEED,i.energy[a]=0,i.stamp[a]=s;return}let r=0;for(let f=0;f<8;f+=2){const v=e+Ee[f],g=t+_e[f];if(v<0||g<0||v>=o||g>=i.h)continue;const b=i.type[g*o+v];(b===m.MESH||b===m.WALL)&&r++}if(r===0){i.blue[a]=0,ss(i,e,t,a,s);return}const n=ge(i.rng,4)*2,c=e+Ee[n],h=t+_e[n];if(c<0||h<0||c>=o||h>=i.h)return;const u=h*o+c,d=i.type[u];if(d===m.FEED&&i.energy[a]<Li)i.type[u]=m.EMPTY,i.energy[a]=Math.min(255,i.energy[a]+Si),i.stamp[u]=s;else if(d===m.MESH){const f=i.energy[a]+i.energy[u],v=f>>1;i.energy[a]=v,i.energy[u]=f-v}else d===m.EMPTY&&i.blue[u]===m.MESH&&i.energy[a]>=hs&&i.temp[u]<$e.MESH_REPAIR_MAX&&(i.type[u]=m.MESH,i.energy[a]-=hs,i.energy[u]=0,i.gene[u]=0,i.age[u]=0,i.stamp[u]=s)}function Pi(i,e,t,a,s){const o=i.w,r=i.gene[a],n=i.age[a]+1;if(i.age[a]=n>65535?65535:n,i.temp[a]>Ei(r)||n>wi(r)){i.type[a]=m.FEED,i.energy[a]=0,i.gene[a]=0,i.age[a]=0,i.stamp[a]=s;return}if((n&1)===0){const d=3-yt(r),f=i.energy[a]+d;i.energy[a]=f>255?255:f}if(i.energy[a]>=xi(r)){const d=gt(r),f=We(i.rng,32768)?d:ge(i.rng,8);for(let v=0;v<8;v++){const g=f+v&7,b=e+Ee[g],p=t+_e[g];if(b<0||p<0||b>=o||p>=i.h)continue;const x=p*o+b;if(i.type[x]!==m.FEED)continue;let y=r;i.params.mutation>0&&ge(i.rng,1e3)<i.params.mutation&&(y=r^1<<ge(i.rng,8));const A=i.energy[a]>>1;i.type[x]=m.REPLICATOR,i.gene[x]=y,i.energy[x]=A,i.age[x]=0,i.energy[a]-=A,i.stamp[x]=s,i.stamp[a]=s;return}}if(i.fx[a]!==0||i.fy[a]!==0){ss(i,e,t,a,s);return}if(!We(i.rng,16384))return;const c=We(i.rng,32768)?gt(r):ge(i.rng,8),h=e+Ee[c],u=t+_e[c];mt(i,h,u)&&dt(i,a,u*o+h,s)}const Ni=128,Xs=176;function js(){return{gx:0,gy:1,mutation:10,ambient:.2}}function Ks(i,e=Ni,t=Xs,a=js()){const s=e*t,o={w:e,h:t,n:s,tick:0,type:new Uint8Array(s),energy:new Uint8Array(s),gene:new Uint8Array(s),age:new Uint16Array(s),blue:new Uint8Array(s),temp:new Float32Array(s),fx:new Int8Array(s),fy:new Int8Array(s),rng:_i(i),params:{...a},tempB:new Float32Array(s),stamp:new Uint32Array(s)};return o.temp.fill(a.ambient),o}function Bt(i){return{w:i.w,h:i.h,n:i.n,tick:i.tick,type:i.type.slice(),energy:i.energy.slice(),gene:i.gene.slice(),age:i.age.slice(),blue:i.blue.slice(),temp:i.temp.slice(),fx:i.fx.slice(),fy:i.fy.slice(),rng:i.rng.slice(),params:{...i.params},tempB:new Float32Array(i.n),stamp:new Uint32Array(i.n)}}function Qs(i,e){i.tick=e.tick,i.type.set(e.type),i.energy.set(e.energy),i.gene.set(e.gene),i.age.set(e.age),i.blue.set(e.blue),i.temp.set(e.temp),i.fx.set(e.fx),i.fy.set(e.fy),i.rng.set(e.rng),i.params={...e.params},i.stamp.fill(0)}function Ui(i,e){let t=0;const a=i.type;for(let s=0;s<i.n;s++)a[s]===e&&t++;return t}const Ze=i=>Math.round(Xs*i),_t={bridgeDeckY:Ze(.6),fireLatticeTop:Ze(.2),fireLatticeBottom:Ze(.76),fireFloorY:Ze(.9)};function Ii(i){for(let e=0;e<i.w;e++)we(i,e,m.WALL),we(i,(i.h-1)*i.w+e,m.WALL);for(let e=0;e<i.h;e++)we(i,e*i.w,m.WALL),we(i,e*i.w+i.w-1,m.WALL)}function ye(i,e,t,a,s,o,r=0){for(let n=t;n<=s;n++)for(let c=e;c<=a;c++)c>=0&&n>=0&&c<i.w&&n<i.h&&we(i,n*i.w+c,o,r)}function Ve(i,e,t,a,s,o,r){for(let n=t;n<=s;n++)for(let c=e;c<=a;c++){const h=n*i.w+c;i.type[h]===m.EMPTY&&We(i.rng,r)&&we(i,h,o)}}function Ke(i,e){const t=Ks(i,void 0,void 0,{...js(),...e});return Ii(t),t}const Ct=[{id:"crystal-garden",name:"Crystal Garden",blurb:"Seeds capture drifting feed and grow lattices.",hint:"Draw crystal seeds or heat a branch to melt it.",build(i){const e=Ke(i,{gx:0,gy:0,ambient:.15});Ve(e,1,1,e.w-2,e.h-2,m.FEED,Math.floor(65536*.28));for(let t=0;t<6;t++){const a=12+ge(e.rng,e.w-24),s=20+ge(e.rng,e.h-40);we(e,s*e.w+a,m.CRYSTAL,t&3)}return e}},{id:"healing-bridge",name:"Self-Healing Bridge",blurb:"Bonded mesh stores feed and rebuilds missing cells.",hint:"Use Cut on the bridge and watch it regrow.",build(i){const e=Ke(i,{gx:0,gy:1,ambient:.2}),t=_t.bridgeDeckY;ye(e,1,t,14,e.h-2,m.WALL),ye(e,e.w-15,t,e.w-2,e.h-2,m.WALL),ye(e,15,t-4,e.w-16,t+1,m.MESH);for(let a=20;a<e.w-20;a+=12)ye(e,a,t-14,a+1,t-5,m.MESH);return ye(e,15,t-16,e.w-16,t-15,m.MESH),Ve(e,16,12,e.w-17,t-40,m.FEED,Math.floor(65536*.4)),e}},{id:"fire-lattice",name:"Fire Lattice",blurb:"Heat burns mesh to debris; it rebuilds once it cools.",hint:"Heat the lattice, or erase the heater to let it heal.",build(i){const e=Ke(i,{gx:0,gy:1,ambient:.2}),t=_t.fireLatticeTop,a=_t.fireLatticeBottom,s=_t.fireFloorY;for(let o=t;o<=a;o+=10)ye(e,10,o,e.w-11,o+1,m.MESH);for(let o=10;o<=e.w-11;o+=12)ye(e,o,t,o+1,a+1,m.MESH);return ye(e,1,s,e.w-2,e.h-2,m.WALL),Ve(e,2,a+8,e.w-3,s-1,m.FEED,Math.floor(65536*.6)),Ve(e,2,3,e.w-3,t-6,m.FEED,Math.floor(65536*.3)),ye(e,58,s-4,69,s-1,m.HEATER),e}},{id:"replicator-soup",name:"Replicator Soup",blurb:"Replicators copy their genome into feed, with mutation.",hint:"Colours are lineages. Raise mutation in the menu.",build(i){const e=Ke(i,{gx:0,gy:0,ambient:.2,mutation:25});Ve(e,1,1,e.w-2,e.h-2,m.FEED,Math.floor(65536*.33));for(let t=0;t<8;t++){const a=8+ge(e.rng,e.w-16),s=8+ge(e.rng,e.h-16);we(e,s*e.w+a,m.REPLICATOR,t*37&231)}return e}},{id:"avalanche",name:"Avalanche",blurb:"Loose matter under gravity, deflected by shelves.",hint:"Push matter around or change gravity in the menu.",build(i){const e=Ke(i,{gx:0,gy:1,ambient:.2});Ve(e,20,3,e.w-21,Ze(.3),m.FEED,Math.floor(65536*.7));for(let t=0;t<6;t++){const a=Ze(.36)+t*16,s=t%2===0;for(let o=0;o<50;o++){const r=s?8+o:e.w-9-o;ye(e,r,a+(o>>2),r,a+(o>>2),m.WALL)}}return ye(e,40,e.h-12,87,e.h-10,m.MESH),e}},{id:"selection-pressure",name:"Selection Pressure",blurb:"A hot zone lets only heat-tolerant lineages survive.",hint:"Watch new colours take the warm side over time.",build(i){const e=Ke(i,{gx:0,gy:0,ambient:.2,mutation:60});ye(e,1,1,2,e.h-2,m.HEATER);for(const t of[18,34,50])for(let a=3;a<e.h-3;a+=5)we(e,a*e.w+t,m.HEATER);Ve(e,3,1,e.w-2,e.h-2,m.FEED,Math.floor(65536*.35));for(let t=0;t<10;t++){const a=70+ge(e.rng,50),s=10+ge(e.rng,e.h-20);we(e,s*e.w+a,m.REPLICATOR,2|(t&1)<<6)}for(let t=0;t<e.h;t++)for(let a=0;a<e.w;a++){const s=.2+.75*Math.max(0,1-a/64);e.temp[t*e.w+a]=Math.fround(s)}return e}}];function De(i){const e=Ct.find(t=>t.id===i);if(!e)throw new Error(`Unknown experiment: ${i}`);return e}function Ae(i,e){for(let t=0;t<e.length;t++)i^=e[t],i=Math.imul(i,16777619);return i>>>0}const Te=i=>new Uint8Array(i.buffer,i.byteOffset,i.byteLength);function xt(i){let e=2166136261;e=Ae(e,Te(i.type)),e=Ae(e,Te(i.energy)),e=Ae(e,Te(i.gene)),e=Ae(e,Te(i.age)),e=Ae(e,Te(i.blue)),e=Ae(e,Te(i.temp)),e=Ae(e,Te(i.fx)),e=Ae(e,Te(i.fy)),e=Ae(e,Te(i.rng));const t=i.params,a=new Float64Array([i.tick,i.w,i.h,t.gx,t.gy,t.mutation,t.ambient]);return e=Ae(e,Te(a)),e.toString(16).padStart(8,"0")}class vt{constructor(e,t){l(this,"world");l(this,"base");l(this,"log",[]);l(this,"experimentId");l(this,"seed");l(this,"pending",[]);this.experimentId=e,this.seed=t,this.world=De(e).build(t),this.base=Bt(this.world)}static fromWorlds(e,t,a,s,o){const r=Object.create(vt.prototype);return r.experimentId=e,r.seed=t,r.world=a,r.base=s,r.log=o.slice(),r.pending=[],r}reset(e=this.experimentId,t=this.seed){this.experimentId=e,this.seed=t,this.world=De(e).build(t),this.base=Bt(this.world),this.log=[],this.pending=[]}queue(e){this.pending.push({...e,t:this.world.tick})}flush(){if(this.pending.length!==0){for(const e of this.pending)e.t=this.world.tick,bt(this.world,e),this.log.push(e);this.pending.length=0}}tick(){this.flush(),ts(this.world)}hash(){return xt(this.world)}replay(e=this.world.tick){return Zs(this.base,this.log,e)}}function Zs(i,e,t){const a=Bt(i);Qs(a,i);let s=0;for(;s<e.length&&e[s].t<a.tick;)s++;for(;a.tick<t;){for(;s<e.length&&e[s].t===a.tick;)bt(a,e[s++]);ts(a)}for(;s<e.length&&e[s].t===a.tick;)bt(a,e[s++]);return a}const Js="morph-save",qt=1;function Le(i){const e=new Uint8Array(i.buffer,i.byteOffset,i.byteLength);let t="";const a=32768;for(let s=0;s<e.length;s+=a)t+=String.fromCharCode.apply(null,e.subarray(s,s+a));return btoa(t)}function Oi(i){const e=atob(i),t=new Uint8Array(e.length);for(let a=0;a<e.length;a++)t[a]=e.charCodeAt(a);return t}function ke(i,e,t){const a=Oi(e);if(a.byteLength!==i.byteLength)throw new Error(`Save is corrupt: ${t} has wrong size`);new Uint8Array(i.buffer,i.byteOffset,i.byteLength).set(a)}function us(i){return{w:i.w,h:i.h,tick:i.tick,params:{...i.params},rng:Le(i.rng),type:Le(i.type),energy:Le(i.energy),gene:Le(i.gene),age:Le(i.age),blue:Le(i.blue),temp:Le(i.temp),fx:Le(i.fx),fy:Le(i.fy)}}function fs(i){if(!(i.w>0&&i.h>0&&i.w*i.h<=1<<20))throw new Error("Save is corrupt: bad grid size");const e=Ks(0,i.w,i.h,i.params);return e.tick=i.tick,ke(e.rng,i.rng,"rng"),ke(e.type,i.type,"type"),ke(e.energy,i.energy,"energy"),ke(e.gene,i.gene,"gene"),ke(e.age,i.age,"age"),ke(e.blue,i.blue,"blue"),ke(e.temp,i.temp,"temp"),ke(e.fx,i.fx,"fx"),ke(e.fy,i.fy,"fy"),e}function zi(i,e,t,a,s,o){return{format:Js,version:1,name:i,createdAt:new Date().toISOString(),experimentId:e,seed:t,hash:xt(a),current:us(a),base:us(s),log:o.slice()}}const ds={};function Vi(i){if(!i||typeof i!="object")throw new Error("Not a MORPH save");let e=i;if(e.format!==Js)throw new Error("Not a MORPH save");for(;typeof e.version=="number"&&e.version<qt&&ds[e.version];)e=ds[e.version](e);if(e.version!==qt)throw new Error(`Unsupported save version ${String(e.version)} (this build reads version ${qt})`);const t=e,a=fs(t.current),s=fs(t.base),o=xt(a);if(o!==t.hash)throw new Error("Save is corrupt: state hash mismatch");return{name:t.name,createdAt:t.createdAt,experimentId:t.experimentId,seed:t.seed,hash:o,current:a,base:s,log:t.log}}async function ei(i,e){const t=new Response(new Blob([i]).stream().pipeThrough(e));return new Uint8Array(await t.arrayBuffer())}async function Hi(i){const e=new TextEncoder().encode(JSON.stringify(i));return ei(e,new CompressionStream("gzip"))}async function qi(i){let e;try{e=new TextDecoder().decode(await ei(i,new DecompressionStream("gzip")))}catch{throw new Error("Save is corrupt: cannot decompress")}let t;try{t=JSON.parse(e)}catch{throw new Error("Save is corrupt: bad JSON")}return Vi(t)}const ms=1,ps=8,At=(i,e,t)=>i<e?e:i>t?t:i;class Gi{constructor(e,t){l(this,"zoom",1);l(this,"cx");l(this,"cy");l(this,"tz",1);l(this,"tcx");l(this,"tcy");this.gw=e,this.gh=t,this.cx=this.tcx=e/2,this.cy=this.tcy=t/2}get isZoomed(){return this.tz>1.001||this.zoom>1.001}clampTarget(){this.tz=At(this.tz,ms,ps);const e=this.gw/(2*this.tz),t=this.gh/(2*this.tz);this.tcx=At(this.tcx,e,this.gw-e),this.tcy=At(this.tcy,t,this.gh-t)}zoomAt(e,t,a,s=!1){const o=At(this.tz*e,ms,ps),r=o/this.tz;this.tcx=t-(t-this.tcx)/r,this.tcy=a-(a-this.tcy)/r,this.tz=o,this.clampTarget(),s&&this.snap()}pan(e,t,a=!1){this.tcx-=e,this.tcy-=t,this.clampTarget(),a&&this.snap()}reset(e=!1){this.tz=1,this.tcx=this.gw/2,this.tcy=this.gh/2,e&&this.snap()}copyFrom(e){this.tz=e.tz,this.tcx=e.tcx,this.tcy=e.tcy,this.snap()}snap(){this.zoom=this.tz,this.cx=this.tcx,this.cy=this.tcy}update(e){const t=1-Math.exp(-e*.016),a=this.tz-this.zoom,s=this.tcx-this.cx,o=this.tcy-this.cy;return Math.abs(a)<1e-4&&Math.abs(s)<.001&&Math.abs(o)<.001?(this.snap(),!1):(this.zoom+=a*t,this.cx+=s*t,this.cy+=o*t,!0)}view(e){const t=e.scale*this.zoom;return{x:e.x+e.w/2-this.cx*t,y:e.y+e.h/2-this.cy*t,w:this.gw*t,h:this.gh*t,scale:t}}}function Yi(i,e,t,a,s=0,o=0,r=0,n=0){const c=Math.max(i/2,t-r-n),h=Math.max(e/2,a-s-o),u=Math.min(c/i,h/e),d=i*u,f=e*u;return{x:n+(c-d)/2,y:s+(h-f)/2,w:d,h:f,scale:u}}function $i(i,e,t,a,s){const o=Math.floor((a-i.x)/i.scale),r=Math.floor((s-i.y)/i.scale);return o<0||r<0||o>=e||r>=t?null:{x:o,y:r}}class It{constructor(e,t){l(this,"camera");l(this,"fit",{x:0,y:0,w:1,h:1,scale:1});l(this,"cssW",1);l(this,"cssH",1);l(this,"dpr",1);this.gw=e,this.gh=t,this.camera=new Gi(e,t)}layout(e,t,a,s=0,o=0,r=0,n=0){this.cssW=e,this.cssH=t,this.dpr=a,this.fit=Yi(this.gw,this.gh,e,t,s,o,r,n)}get rect(){return this.camera.view(this.fit)}toCell(e,t){return $i(this.rect,this.gw,this.gh,e,t)}toGrid(e,t){const a=this.rect;return{x:(e-a.x)/a.scale,y:(t-a.y)/a.scale}}}const me=(i,e,t)=>(255<<24|t<<16|e<<8|i)>>>0,Fe=i=>i<0?0:i>255?255:i|0;function Wi(i,e,t){const a=e*Math.min(t,1-t),s=o=>{const r=(o+i/30)%12;return t-a*Math.max(-1,Math.min(r-3,9-r,1))};return[s(0)*255,s(8)*255,s(4)*255]}const Qe=[6,8,15];function ti(i){const e=yt(i),t=[190,140,40,0][e]+gt(i)*6-tt(i)*4;return Wi((t+360)%360,.85,.52+tt(i)*.02)}class Tt{constructor(e,t,a){l(this,"kind","classic");l(this,"canvas");l(this,"view");l(this,"ctx");l(this,"off");l(this,"offCtx");l(this,"img");l(this,"px");l(this,"replPal",new Uint32Array(256));l(this,"crystalPal");l(this,"thermal",new Uint32Array(256));l(this,"heatView",!1);l(this,"dpr",1);this.canvas=e,this.view=new It(t,a);const s=e.getContext("2d",{alpha:!1});if(!s)throw new Error("Canvas 2D unavailable");this.ctx=s,this.off=document.createElement("canvas"),this.off.width=t,this.off.height=a;const o=this.off.getContext("2d");if(!o)throw new Error("Canvas 2D unavailable");this.offCtx=o,this.img=o.createImageData(t,a),this.px=new Uint32Array(this.img.data.buffer);for(let r=0;r<256;r++){const[n,c,h]=ti(r);this.replPal[r]=me(n,c,h)}this.crystalPal=new Uint32Array([me(120,220,255),me(140,255,210),me(190,170,255),me(235,245,255)]);for(let r=0;r<256;r++){const n=r/255,c=n<.35?0:n<.7?(n-.35)/.35*255:255,h=n<.7?0:n<.9?(n-.7)/.2*230:230+(n-.9)/.1*25,u=n<.35?(.35-n)/.35*200:n>.9?(n-.9)/.1*255:0;this.thermal[r]=me(Fe(c),Fe(h),Fe(u))}}resize(e,t,a,s=0,o=0,r=0,n=0){this.dpr=a,this.canvas.width=Math.max(1,Math.round(e*a)),this.canvas.height=Math.max(1,Math.round(t*a)),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.view.layout(e,t,a,s,o,r,n)}get rect(){return this.view.rect}setTouch(){}stats(){return{renderer:"classic"}}dispose(){}draw(e,t=0,a=0){const{px:s,replPal:o,crystalPal:r,thermal:n}=this,{type:c,temp:h,energy:u,gene:d,blue:f}=e,v=e.w,g=this.heatView,b=Qe[0],p=Qe[1],x=Qe[2];for(let T=0;T<e.n;T++){const M=c[T],L=h[T];let R;switch(M){case m.EMPTY:{if(f[T]===m.MESH)R=me(34,24,60);else{let _=b,E=p,S=x;if(L>.3){const k=(L-.3)*1.4;_+=120*k,E+=30*k*k}else L<.12&&(S+=(.12-L)*260);R=me(Fe(_),Fe(E),Fe(S))}break}case m.WALL:{const _=64+(T%v*7+(T/v|0)*13&7)*2;R=me(_,_+6,_+22);break}case m.FEED:{const _=(T*2654435761>>>28)*3;R=me(150+_,118+_,78+(_>>1));break}case m.CRYSTAL:R=r[d[T]&3];break;case m.MESH:{const _=.55+u[T]/255*.45;R=me(Fe(150*_),Fe(96*_),Fe(255*_));break}case m.REPLICATOR:R=o[d[T]];break;case m.HEATER:R=me(255,96+(T*31&31),40);break;default:R=me(255,0,255)}if(g){const _=n[L*255|0],E=(_&255)*.6+(R&255)*.4|0,S=(_>>8&255)*.6+(R>>8&255)*.4|0,k=(_>>16&255)*.6+(R>>16&255)*.4|0;R=me(E,S,k)}s[T]=R}this.offCtx.putImageData(this.img,0,0);const y=this.ctx,A=this.dpr;y.fillStyle=`rgb(${Qe[0]},${Qe[1]},${Qe[2]})`,y.fillRect(0,0,this.canvas.width,this.canvas.height),y.imageSmoothingEnabled=!1;const w=this.rect;y.drawImage(this.off,Math.round(w.x*A),Math.round(w.y*A),Math.round(w.w*A),Math.round(w.h*A))}}const et=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:150,detail:0},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:350,detail:.6},{name:"High",pixelRatio:2,bloomLevels:2,particles:600,detail:1},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:900,detail:1}],Rt=2,Xi=90,ji=1500,Ki=500,vs=20,gs=17.6,bs=2e3,Qi=100,ys=8e3,xs=3e4,lt=[1,.9,.8],Zi=4e3,Ji=6e4,ea=12e4,ws=3e5;class ta{constructor(e=Rt){l(this,"level");l(this,"mode","auto");l(this,"changes",[]);l(this,"fine",!1);l(this,"scaleIdx",0);l(this,"thermal",!1);l(this,"holdUntil",0);l(this,"fails",new Map);l(this,"buf",[]);l(this,"lastChange",0);l(this,"failedAt",new Map);l(this,"bufMs",0);l(this,"settleUntil",0);this.level=e}setMode(e,t=0){this.mode=e,this.buf=[],this.bufMs=0,this.lastChange=t,this.scaleIdx=0,this.thermal=!1,this.holdUntil=0,e!=="auto"?this.level=e:this.level=Math.min(this.level,Rt)}get scale(){return this.fine?lt[this.scaleIdx]:1}sample(e,t){if(this.mode!=="auto")return!1;if(e>1e3)return this.buf=[],this.bufMs=0,!1;if(t<this.settleUntil)return!1;const a=Math.min(e,250);this.buf.push(a),this.bufMs+=a;const s=this.buf.length>=3&&Math.min(...this.buf.slice(-3))>=Qi;if(this.buf.length<Xi&&!(this.bufMs>=ji&&this.buf.length>=10)&&!s)return!1;const o=this.buf.slice().sort((c,h)=>c-h);this.buf=[],this.bufMs=0;const r=o[Math.floor(o.length*.9)],n=t-this.lastChange;if(this.fine)return this.fineStep(r,t,n);if(r>vs&&this.level>0&&n>bs)return this.failedAt.set(this.level,t),this.change(this.level-1,t,r);if(r<gs&&this.level<Rt&&n>ys){const c=this.failedAt.get(this.level+1);if(c===void 0||t-c>xs)return this.change(this.level+1,t,r)}return!1}fineStep(e,t,a){if(e>vs&&a>bs&&(this.level>0||this.scaleIdx<lt.length-1)){const s=a>Ji,o=this.level*10+this.scaleIdx,r=(this.fails.get(o)??[]).filter(n=>t-n<ws);return r.push(t),this.fails.set(o,r),this.failedAt.set(o,t),s&&(this.thermal=!0,this.holdUntil=t+ea),this.scaleIdx<lt.length-1?this.change(this.level,t,e,this.scaleIdx+1):this.change(this.level-1,t,e,0)}if(e<gs&&a>Zi&&t>=this.holdUntil){this.thermal=!1;let s=this.level,o=this.scaleIdx-1;if(o<0){if(this.level>=Rt||a<=ys)return!1;s=this.level+1,o=lt.length-1}const r=s*10+o,n=(this.fails.get(r)??[]).filter(h=>t-h<ws),c=this.failedAt.get(r);return n.length>=2||c!==void 0&&t-c<xs?!1:this.change(s,t,e,o)}return!1}change(e,t,a,s=0){const o={at:Math.round(t),from:this.level,to:e,p90:Math.round(a*10)/10};return this.fine&&(o.scale=lt[s],this.thermal&&(o.thermal=!0)),this.changes.push(o),this.scaleIdx=this.fine?s:0,this.changes.length>20&&this.changes.shift(),this.level=e,this.lastChange=t,this.settleUntil=t+Ki,!0}get current(){return et[this.level]}}const st=7;class si{constructor(e=1200){l(this,"data");l(this,"vx");l(this,"vy");l(this,"life");l(this,"maxLife");l(this,"drag");l(this,"grav");l(this,"col");l(this,"size");l(this,"x");l(this,"y");l(this,"count",0);l(this,"cap",600);this.max=e,this.data=new Float32Array(e*st),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.x=new Float32Array(e),this.y=new Float32Array(e)}spawn(e,t,a,s,o,r,n,c,h,u=0,d=1.5){if(this.count>=this.cap||this.count>=this.max)return;const f=this.count++;this.x[f]=e,this.y[f]=t,this.vx[f]=a,this.vy[f]=s,this.life[f]=this.maxLife[f]=o,this.col[f*3]=r,this.col[f*3+1]=n,this.col[f*3+2]=c,this.size[f]=h,this.grav[f]=u,this.drag[f]=d}burst(e,t,a,s,o,r,n,c,h,u=0){for(let d=0;d<a;d++){const f=Math.random()*Math.PI*2,v=s*(.4+Math.random()*.6);this.spawn(e,t,Math.cos(f)*v,Math.sin(f)*v,o*(.6+Math.random()*.4),r,n,c,h,u)}}update(e,t,a){let s=0;const o=this.data;for(let r=0;r<this.count;r++){const n=this.life[r]-e;if(n<=0)continue;const c=Math.exp(-this.drag[r]*e);let h=this.vx[r]*c+t*this.grav[r]*e,u=this.vy[r]*c+a*this.grav[r]*e;const d=this.x[r]+h*e,f=this.y[r]+u*e;this.x[s]=d,this.y[s]=f,this.vx[s]=h,this.vy[s]=u,this.life[s]=n,this.maxLife[s]=this.maxLife[r],this.drag[s]=this.drag[r],this.grav[s]=this.grav[r],this.size[s]=this.size[r],this.col[s*3]=this.col[r*3],this.col[s*3+1]=this.col[r*3+1],this.col[s*3+2]=this.col[r*3+2];const v=s*st,g=n/this.maxLife[s];o[v]=d,o[v+1]=f,o[v+2]=this.col[s*3],o[v+3]=this.col[s*3+1],o[v+4]=this.col[s*3+2],o[v+5]=g*g*(3-2*g),o[v+6]=this.size[s],s++,h=u=0}this.count=s}clear(){this.count=0}}function Es(i,e,t,a){const s=i.createShader(e);if(!s)throw new Error("createShader failed");if(i.shaderSource(s,t),i.compileShader(s),!i.getShaderParameter(s,i.COMPILE_STATUS)&&!i.isContextLost()){const o=i.getShaderInfoLog(s);throw i.deleteShader(s),new Error(`${a} shader: ${o}`)}return s}function X(i,e,t,a,s=[]){const o=i.createProgram();if(!o)throw new Error("createProgram failed");const r=Es(i,i.VERTEX_SHADER,e,a+".vs"),n=Es(i,i.FRAGMENT_SHADER,t,a+".fs");if(i.attachShader(o,r),i.attachShader(o,n),s.forEach((u,d)=>i.bindAttribLocation(o,d,u)),i.linkProgram(o),!i.getProgramParameter(o,i.LINK_STATUS)&&!i.isContextLost())throw new Error(`${a} link: ${i.getProgramInfoLog(o)}`);i.deleteShader(r),i.deleteShader(n);const c={},h=i.getProgramParameter(o,i.ACTIVE_UNIFORMS);for(let u=0;u<h;u++){const d=i.getActiveUniform(o,u);d&&(c[d.name.replace(/\[0\]$/,"")]=i.getUniformLocation(o,d.name))}return{prog:o,u:c}}function Ge(i,e,t,a,s=null,o=i.RGBA8,r=i.RGBA){const n=i.createTexture();if(!n)throw new Error("createTexture failed");return i.bindTexture(i.TEXTURE_2D,n),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,a?i.LINEAR:i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,a?i.LINEAR:i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texImage2D(i.TEXTURE_2D,0,o,e,t,0,r,i.UNSIGNED_BYTE,s),n}function ve(i,e,t,a,s=1){const o=i.createFramebuffer();if(!o)throw new Error("createFramebuffer failed");i.bindFramebuffer(i.FRAMEBUFFER,o);const r=[],n=[];for(let h=0;h<s;h++){const u=Ge(i,e,t,a);i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+h,i.TEXTURE_2D,u,0),r.push(u),n.push(i.COLOR_ATTACHMENT0+h)}i.drawBuffers(n);const c=i.checkFramebufferStatus(i.FRAMEBUFFER);if(c!==i.FRAMEBUFFER_COMPLETE&&!i.isContextLost())throw new Error("framebuffer incomplete: 0x"+c.toString(16));return i.bindFramebuffer(i.FRAMEBUFFER,null),{fb:o,tex:r,w:e,h:t}}function Ye(i,e){e&&(i.deleteFramebuffer(e.fb),e.tex.forEach(t=>i.deleteTexture(t)))}const ht=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,ii=`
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
`,sa=`#version 300 es
precision highp float;
precision highp int;
${ii}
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
}`,ia=`#version 300 es
precision highp float;
precision highp int;
${ii}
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
}`,aa=`#version 300 es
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
}`,oa=`#version 300 es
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
}`,ra=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel; // 1 / source size
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,na=`#version 300 es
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
}`,ca=`#version 300 es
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
}`,la=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function ha(i,e,t){const a=e*Math.min(t,1-t),s=o=>{const r=(o+i/30)%12;return t-a*Math.max(-1,Math.min(r-3,9-r,1))};return[s(0),s(8),s(4)]}function ua(i){const e=[190,140,40,0][yt(i)]+gt(i)*6-tt(i)*4;return ha((e+360)%360,.85,.55)}class fa{constructor(e,t,a,s){l(this,"kind","gl");l(this,"canvas");l(this,"view");l(this,"heatView",!1);l(this,"onLost",null);l(this,"lost",!1);l(this,"gl");l(this,"quad");l(this,"pAnim");l(this,"pScene");l(this,"pPart");l(this,"pDown");l(this,"pBlur");l(this,"pComp");l(this,"stateCur");l(this,"statePrev");l(this,"blueTex");l(this,"black");l(this,"anim");l(this,"animIdx",0);l(this,"scene",null);l(this,"b1",[]);l(this,"b2",[]);l(this,"glow");l(this,"partVao");l(this,"partBuf");l(this,"pack");l(this,"lastType");l(this,"lastWorld",null);l(this,"lastTick",-1);l(this,"needReset",!0);l(this,"particles",new si);l(this,"touch",{x:0,y:0,s:0,on:!1});l(this,"time",0);l(this,"gw");l(this,"gh");l(this,"fboScale",1);l(this,"levelApplied",-1);l(this,"packMs",0);this.quality=s,this.canvas=e,this.gw=t,this.gh=a,this.view=new It(t,a);const o=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!o)throw new Error("WebGL 2 unavailable");this.gl=o,e.addEventListener("webglcontextlost",d=>{d.preventDefault(),this.lost=!0,this.onLost?.()}),this.pAnim=X(o,ht,sa,"anim",["aPos"]),this.pScene=X(o,ht,ia,"scene",["aPos"]),this.pPart=X(o,aa,oa,"particles",["aPos","aCol","aSize"]),this.pDown=X(o,ht,ra,"down",["aPos"]),this.pBlur=X(o,ht,na,"blur",["aPos"]),this.pComp=X(o,ht,ca,"composite",["aPos"]);const r=o.createVertexArray(),n=o.createBuffer();if(!r||!n)throw new Error("buffer alloc failed");this.quad=r,o.bindVertexArray(r),o.bindBuffer(o.ARRAY_BUFFER,n),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);const c=o.createVertexArray(),h=o.createBuffer();if(!c||!h)throw new Error("buffer alloc failed");this.partVao=c,this.partBuf=h,o.bindVertexArray(c),o.bindBuffer(o.ARRAY_BUFFER,h),o.bufferData(o.ARRAY_BUFFER,this.particles.data.byteLength,o.DYNAMIC_DRAW);const u=st*4;o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,u,0),o.enableVertexAttribArray(1),o.vertexAttribPointer(1,4,o.FLOAT,!1,u,8),o.enableVertexAttribArray(2),o.vertexAttribPointer(2,1,o.FLOAT,!1,u,24),o.bindVertexArray(null),o.pixelStorei(o.UNPACK_ALIGNMENT,1),this.pack=new Uint8Array(t*a*4),this.lastType=new Uint8Array(t*a),this.stateCur=Ge(o,t,a,!1,this.pack),this.statePrev=Ge(o,t,a,!1,this.pack),this.blueTex=Ge(o,t,a,!1,new Uint8Array(t*a),o.R8,o.RED),this.black=Ge(o,1,1,!0,new Uint8Array([0,0,0,255])),this.glow=this.black,this.anim=[ve(o,t,a,!1,2),ve(o,t,a,!1,2)]}resize(e,t,a,s=0,o=0,r=0,n=0){this.view.layout(e,t,a,s,o,r,n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.gl,t=this.quality.level;if(t===this.levelApplied)return;this.levelApplied=t;const a=et[t],s=this.view,o=s.dpr,r=a.pixelRatio===0?o:Math.min(o,a.pixelRatio),n=Math.max(1,Math.round(s.cssW*r)),c=Math.max(1,Math.round(s.cssH*r));(this.canvas.width!==n||this.canvas.height!==c)&&(this.canvas.width=n,this.canvas.height=c),this.fboScale=r,Ye(e,this.scene),this.b1.forEach(d=>Ye(e,d)),this.b2.forEach(d=>Ye(e,d)),this.scene=ve(e,n,c,!0,2);const h=Math.max(1,Math.round(n/4)),u=Math.max(1,Math.round(c/4));this.b1=[ve(e,h,u,!0),ve(e,h,u,!0)],this.b2=a.bloomLevels>1?[ve(e,Math.max(1,h>>1),Math.max(1,u>>1),!0),ve(e,Math.max(1,h>>1),Math.max(1,u>>1),!0)]:[],this.glow=this.black,this.particles.cap=a.particles}setTouch(e,t,a){this.touch.x=e,this.touch.y=t,this.touch.on=a}upload(e,t){const a=performance.now(),{type:s,energy:o,gene:r,temp:n,blue:c}=e,h=this.pack,u=this.lastType,d=this.particles,f=e.w,v=!t&&d.count<d.cap;for(let p=0;p<e.n;p++){const x=s[p],y=p<<2;h[y]=x,h[y+1]=o[p],h[y+2]=r[p];const A=n[p];h[y+3]=A<=0?0:A>=1?255:A*255|0;const w=u[p];if(v&&x!==w)this.events(p%f,p/f|0,w,x,r[p],A,c[p]);else if(v&&x===m.HEATER&&Math.random()<.004){const T=p%f,M=p/f|0;d.spawn(T+Math.random(),M+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.6,1,.45,.15,.55,-6,.8)}u[p]=x}const g=this.gl,b=this.statePrev;this.statePrev=this.stateCur,this.stateCur=b,g.bindTexture(g.TEXTURE_2D,this.stateCur),g.texSubImage2D(g.TEXTURE_2D,0,0,0,this.gw,this.gh,g.RGBA,g.UNSIGNED_BYTE,h),t&&(g.bindTexture(g.TEXTURE_2D,this.statePrev),g.texSubImage2D(g.TEXTURE_2D,0,0,0,this.gw,this.gh,g.RGBA,g.UNSIGNED_BYTE,h)),g.bindTexture(g.TEXTURE_2D,this.blueTex),g.texSubImage2D(g.TEXTURE_2D,0,0,0,this.gw,this.gh,g.RED,g.UNSIGNED_BYTE,c),this.packMs=this.packMs*.9+(performance.now()-a)*.1}events(e,t,a,s,o,r,n){const c=this.particles,h=e+.5,u=t+.5,d=Math.random();if(s===m.CRYSTAL&&a===m.FEED){if(d<.3){const f=la[o&3];c.burst(h,u,1,3,.7,f[0]*1.2,f[1]*1.2,f[2]*1.2,.35)}}else if(s===m.MESH&&n===m.MESH&&a!==m.MESH)d<.6&&c.burst(h,u,2,5,.6,.75,.6,1.4,.4);else if(s===m.REPLICATOR&&a===m.FEED){if(d<.35){const f=ua(o);c.burst(h,u,1,2.5,.9,f[0]*1.3,f[1]*1.3,f[2]*1.3,.45)}}else a===m.MESH&&s===m.FEED&&r>.7?d<.7&&c.burst(h,u,2,7,1,1.2,.5,.12,.45,-5):a===m.CRYSTAL&&s===m.FEED?d<.3&&c.burst(h,u,1,2,.8,.5,.75,1,.4,-3):s===m.EMPTY&&(a===m.MESH||a===m.CRYSTAL||a===m.WALL)&&d<.25&&c.burst(h,u,1,6,.5,.6,.65,.9,.3,4)}fullscreen(){const e=this.gl;e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,a){const s=this.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,t),a&&s.uniform1i(a,e)}draw(e,t,a){const s=this.gl;if(this.lost||s.isContextLost())return;this.applyQuality();const o=this.scene,r=Math.min(Math.max(a,0),100)/1e3;this.time=(this.time+r)%3600;const n=this.needReset||e!==this.lastWorld||e.tick<this.lastTick||e.tick-this.lastTick>16;this.needReset=!1,n&&this.particles.clear(),this.lastWorld=e,this.lastTick=e.tick,this.upload(e,n);const c=this.anim[this.animIdx],h=this.anim[this.animIdx^1];this.animIdx^=1,s.disable(s.BLEND),s.bindFramebuffer(s.FRAMEBUFFER,h.fb),s.viewport(0,0,this.gw,this.gh);let u=this.pAnim;s.useProgram(u.prog),this.bindTex(0,this.stateCur,u.u.uCur),this.bindTex(1,this.statePrev,u.u.uPrev),this.bindTex(2,this.blueTex,u.u.uBlue),this.bindTex(3,c.tex[0],u.u.uAnimA),this.bindTex(4,c.tex[1],u.u.uAnimB),s.uniform1f(u.u.uDt,r),s.uniform1f(u.u.uReset,n?1:0),s.uniform2i(u.u.uGrid,this.gw,this.gh),this.fullscreen();const d=this.fboScale,f=this.view.rect;s.bindFramebuffer(s.FRAMEBUFFER,o.fb),s.viewport(0,0,o.w,o.h),u=this.pScene,s.useProgram(u.prog),this.bindTex(0,h.tex[0],u.u.uAnimA),this.bindTex(1,h.tex[1],u.u.uAnimB),this.bindTex(2,this.glow,u.u.uGlow),s.uniform2i(u.u.uGrid,this.gw,this.gh),s.uniform2f(u.u.uRes,o.w,o.h),s.uniform3f(u.u.uView,f.x*d,f.y*d,f.scale*d),s.uniform1f(u.u.uTime,this.time);const v=this.touch;v.s+=((v.on?1:0)-v.s)*(1-Math.exp(-r*(v.on?14:4))),s.uniform4f(u.u.uTouch,v.x,v.y,v.s,0),s.uniform1f(u.u.uHeatView,this.heatView?1:0),s.uniform1f(u.u.uDetail,et[this.quality.level].detail),this.fullscreen();const g=this.particles;g.update(r,e.params.gx*20,e.params.gy*20),g.count>0&&(s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE),u=this.pPart,s.useProgram(u.prog),s.uniform2f(u.u.uRes,o.w,o.h),s.uniform3f(u.u.uView,f.x*d,f.y*d,f.scale*d),s.bindVertexArray(this.partVao),s.bindBuffer(s.ARRAY_BUFFER,this.partBuf),s.bufferSubData(s.ARRAY_BUFFER,0,g.data,0,g.count*st),s.drawArrays(s.POINTS,0,g.count),s.disable(s.BLEND));const b=(y,A,w,T)=>{s.bindFramebuffer(s.FRAMEBUFFER,T.fb),s.viewport(0,0,T.w,T.h);const M=this.pDown;s.useProgram(M.prog),this.bindTex(0,y,M.u.uSrc),s.uniform2f(M.u.uTexel,1/A,1/w),this.fullscreen()},p=y=>{const A=this.pBlur;s.useProgram(A.prog),s.bindFramebuffer(s.FRAMEBUFFER,y[1].fb),s.viewport(0,0,y[1].w,y[1].h),this.bindTex(0,y[0].tex[0],A.u.uSrc),s.uniform2f(A.u.uDir,1/y[0].w,0),this.fullscreen(),s.bindFramebuffer(s.FRAMEBUFFER,y[0].fb),this.bindTex(0,y[1].tex[0],A.u.uSrc),s.uniform2f(A.u.uDir,0,1/y[0].h),this.fullscreen()};b(o.tex[1],o.w,o.h,this.b1[0]),p(this.b1);const x=this.b2.length===2;x&&(b(this.b1[0].tex[0],this.b1[0].w,this.b1[0].h,this.b2[0]),p(this.b2)),s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,this.canvas.width,this.canvas.height),u=this.pComp,s.useProgram(u.prog),this.bindTex(0,o.tex[0],u.u.uScene),this.bindTex(1,this.b1[0].tex[0],u.u.uBloom1),this.bindTex(2,x?this.b2[0].tex[0]:this.black,u.u.uBloom2),s.uniform1f(u.u.uBloom2On,x?1:0),s.uniform1f(u.u.uBloomGain,1),s.uniform2f(u.u.uRes,this.canvas.width,this.canvas.height),this.fullscreen(),this.glow=x?this.b2[0].tex[0]:this.b1[0].tex[0]}snap(){this.needReset=!0}stats(){return{renderer:"gl",quality:et[this.quality.level].name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],particles:this.particles.count,packMs:Math.round(this.packMs*1e3)/1e3,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const ai=1,oi=2,Qt=5,_s=6e3,da=7,ma=3,pa=3.2,Gt=(()=>{const i=[];for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++){if(t===0&&e===0)continue;const a=t*t+e*e;a<=10&&i.push([t,e,a])}return i.sort((e,t)=>e[2]-t[2]||Math.abs(e[0]*e[1])-Math.abs(t[0]*t[1])||e[1]-t[1]||e[0]-t[0]),i.map(([e,t])=>[e,t])})();function As(i){let e=i+2654435769|0;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)&255}class va{constructor(e,t){l(this,"ox");l(this,"oy");l(this,"grow");l(this,"seed");l(this,"prevType");l(this,"events",new Int32Array(_s*Qt));l(this,"eventCount",0);l(this,"moves",0);l(this,"births",0);l(this,"deaths",0);l(this,"pOx");l(this,"pOy");l(this,"pGrow");l(this,"pSeed");l(this,"dep");l(this,"frame",0);l(this,"started",!1);this.w=e,this.h=t;const a=e*t;this.ox=new Float32Array(a),this.oy=new Float32Array(a),this.grow=new Float32Array(a),this.seed=new Uint8Array(a),this.prevType=new Uint8Array(a),this.pOx=new Float32Array(a),this.pOy=new Float32Array(a),this.pGrow=new Float32Array(a),this.pSeed=new Uint8Array(a),this.dep=new Int32Array(a)}reset(e){const t=e.n;this.prevType.set(e.type),this.ox.fill(0),this.oy.fill(0),this.grow.fill(1);for(let a=0;a<t;a++)this.seed[a]=As(a);this.dep.fill(0),this.eventCount=0,this.started=!0}emit(e,t,a,s){if(this.eventCount>=_s)return;const o=this.eventCount++*Qt,r=this.events;r[o]=e,r[o+1]=t%this.w,r[o+2]=t/this.w|0,r[o+3]=a,r[o+4]=s}update(e,t,a=!1){if(a||!this.started){this.reset(e);return}const s=this.w,o=this.h,r=e.n,n=e.type,c=this.prevType,h=this.dep,u=++this.frame;this.eventCount=0,this.moves=this.births=this.deaths=0,this.pOx.set(this.ox),this.pOy.set(this.oy),this.pGrow.set(this.grow),this.pSeed.set(this.seed);for(let p=0;p<r;p++){const x=c[p];x!==m.EMPTY&&n[p]!==x&&(h[p]=u)}for(let p=0;p<r;p++){const x=n[p],y=c[p];if(x===y||x===m.EMPTY)continue;const A=p%s,w=p/s|0;let T=-1;for(let M=0;M<Gt.length;M++){const L=A+Gt[M][0],R=w+Gt[M][1];if(L<0||R<0||L>=s||R>=o)continue;const _=R*s+L;if(h[_]===u&&c[_]===x){T=_;break}}if(T>=0){h[T]=-u;let M=this.pOx[T]+(T%s-A),L=this.pOy[T]+((T/s|0)-w);Math.hypot(M,L)>ma&&(M=L=0),this.ox[p]=M,this.oy[p]=L,this.grow[p]=this.pGrow[T],this.seed[p]=this.pSeed[T],this.moves++}else this.ox[p]=0,this.oy[p]=0,this.grow[p]=0,this.seed[p]=As(p+e.tick*7919),this.births++,this.emit(ai,p,x,y)}for(let p=0;p<r;p++)h[p]===u&&n[p]===m.EMPTY&&(this.deaths++,this.emit(oi,p,c[p],m.EMPTY),this.ox[p]=this.oy[p]=0);const d=Math.exp(-22*Math.max(0,Math.min(t,.1))),f=pa*Math.max(0,Math.min(t,.1)),v=this.ox,g=this.oy,b=this.grow;for(let p=0;p<r;p++){if(n[p]===m.EMPTY){(v[p]!==0||g[p]!==0)&&(v[p]=g[p]=0);continue}let x=v[p],y=g[p];(x!==0||y!==0)&&(x*=d,y*=d,x*x+y*y<1e-5&&(x=y=0),v[p]=x,g[p]=y),b[p]<1&&(b[p]=Math.min(1,b[p]+f))}c.set(n)}}function ga(i,e,t){const a=i.w,s=i.h,o=t*a+e,r=i.type[o];let n=0;if(r===m.WALL)for(let c=0;c<8;c++){const h=e+Ee[c],u=t+_e[c];h>=0&&u>=0&&h<a&&u<s&&i.type[u*a+h]===m.WALL&&(n|=1<<c)}else if(r===m.MESH)for(let c=0;c<8;c+=2){const h=e+Ee[c],u=t+_e[c];if(h<0||u<0||h>=a||u>=s)continue;const d=i.type[u*a+h];(d===m.MESH||d===m.WALL)&&(n|=1<<c)}else if(r===m.CRYSTAL){const c=i.gene[o]&3,h=Ws[c];for(let u=0;u<h.length;u++){const d=h[u],f=e+Ee[d],v=t+_e[d];if(f<0||v<0||f>=a||v>=s)continue;const g=v*a+f;i.type[g]===m.CRYSTAL&&(i.gene[g]&3)===c&&(n|=1<<d)}}else if(r===m.REPLICATOR||r===m.HEATER){const c=i.gene[o];for(let h=0;h<8;h++){const u=e+Ee[h],d=t+_e[h];if(u<0||d<0||u>=a||d>=s)continue;const f=d*a+u;i.type[f]===r&&(r===m.HEATER||i.gene[f]===c)&&(n|=1<<h)}}else if(r===m.EMPTY&&i.blue[o]===m.MESH)for(let c=0;c<8;c+=2){const h=e+Ee[c],u=t+_e[c];if(h<0||u<0||h>=a||u>=s)continue;const d=u*a+h;(i.blue[d]===m.MESH||i.type[d]===m.MESH)&&(n|=1<<c)}return n}const is=`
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
`,ut=`#version 300 es
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,ba=`#version 300 es
precision highp float;
${is}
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
}`,ya=`#version 300 es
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
}`,xa=`#version 300 es
precision highp float;
${is}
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
}`,Ts=`#version 300 es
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
}`,wa=`#version 300 es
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
}`,Ea=`#version 300 es
precision mediump float;
in vec4 vCol;
out vec4 o;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  o = vec4(vCol.rgb * exp(-r2 * 4.0) * vCol.a * 0.55, 0.0);
}`,_a=`#version 300 es
precision mediump float;
uniform vec4 uColor;
out vec4 o;
void main() { o = uColor; }`,Aa=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel;
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,Ta=`#version 300 es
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
}`,Ra=`#version 300 es
precision highp float;
${is}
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
}`,Zt=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:300,detail:0,trails:!1,distort:!1,shadows:!1},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:900,detail:.6,trails:!0,distort:!1,shadows:!0},{name:"High",pixelRatio:2,bloomLevels:2,particles:1800,detail:1,trails:!0,distort:!0,shadows:!0},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:2600,detail:1,trails:!0,distort:!0,shadows:!0}],He=20,Ma=3e3,Rs=260,Sa=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function La(i,e,t){const a=e*Math.min(t,1-t),s=o=>{const r=(o+i/30)%12;return t-a*Math.max(-1,Math.min(r-3,9-r,1))};return[s(0),s(8),s(4)]}function Ms(i){const e=[190,140,40,0][yt(i)]+gt(i)*6-tt(i)*4;return La((e+360)%360,.85,.55)}const ka=[0,255,170,235,235,210,220,0];class Fa{constructor(e,t,a,s){l(this,"kind","living");l(this,"canvas");l(this,"view");l(this,"heatView",!1);l(this,"onLost",null);l(this,"onRestored",null);l(this,"lost",!1);l(this,"restores",0);l(this,"s");l(this,"gw");l(this,"gh");l(this,"tracker");l(this,"inst");l(this,"f32");l(this,"u8");l(this,"i8");l(this,"fieldData");l(this,"count",0);l(this,"particles",new si(Ma));l(this,"touch",{x:0,y:0,s:0,on:!1});l(this,"time",0);l(this,"lastWorld",null);l(this,"lastTick",-1);l(this,"needReset",!0);l(this,"levelApplied",-1);l(this,"fboScale",1);l(this,"trailClear",!0);l(this,"ticksPerFrame",1);l(this,"totals",{moves:0,births:0,deaths:0,resets:0,frames:0});l(this,"packMs",0);l(this,"skip",0);l(this,"trackMs",0);this.quality=s,this.canvas=e,this.gw=t,this.gh=a,this.view=new It(t,a);const o=t*a;this.tracker=new va(t,a),this.inst=new ArrayBuffer(o*He),this.f32=new Float32Array(this.inst),this.u8=new Uint8Array(this.inst),this.i8=new Int8Array(this.inst),this.fieldData=new Uint8Array(o*2);const r=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!r)throw new Error("WebGL 2 unavailable");this.initGL(r),e.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(r),this.lost=!1,this.restores++,this.levelApplied=-1,this.needReset=!0,this.onRestored?.()}catch(n){console.warn("v3 renderer could not rebuild after context restore",n)}})}initGL(e){const t=(f,v)=>{if(!f)throw new Error(v+" alloc failed");return f},a=t(e.createVertexArray(),"vao");e.bindVertexArray(a);const s=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const o=t(e.createVertexArray(),"vao");e.bindVertexArray(o);const r=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const n=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,this.inst.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,He,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!1,He,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!1,He,12),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,2,e.BYTE,!0,He,16),e.vertexAttribDivisor(4,1);const c=t(e.createVertexArray(),"vao");e.bindVertexArray(c);const h=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferData(e.ARRAY_BUFFER,this.particles.data.byteLength,e.DYNAMIC_DRAW);const u=st*4;e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,u,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,u,8),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,u,24),e.bindVertexArray(null),e.pixelStorei(e.UNPACK_ALIGNMENT,1);const d=Ge(e,1,1,!0,new Uint8Array([0,0,0,255]));this.s={gl:e,quad:a,bodyVao:o,bodyBuf:n,partVao:c,partBuf:h,pBg:X(e,ut,ba,"v3.background"),pBody:X(e,ya,xa,"v3.body"),pPart:X(e,Ts,wa,"v3.particles"),pTrail:X(e,Ts,Ea,"v3.trail"),pSolid:X(e,ut,_a,"v3.solid"),pDown:X(e,ut,Aa,"v3.down"),pBlur:X(e,ut,Ta,"v3.blur"),pComp:X(e,ut,Ra,"v3.composite"),field:Ge(e,this.gw,this.gh,!0,this.fieldData,e.RG8,e.RG),black:d,scene:null,b1:[],b2:[],trail:null,glow:d}}get level(){return Zt[this.quality.level]}resize(e,t,a,s=0,o=0,r=0,n=0){this.view.layout(e,t,a,s,o,r,n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.quality.level;if(e===this.levelApplied)return;this.levelApplied=e;const t=this.s,a=t.gl,s=Zt[e],o=this.view,r=s.pixelRatio===0?o.dpr:Math.min(o.dpr,s.pixelRatio),n=Math.max(1,Math.round(o.cssW*r)),c=Math.max(1,Math.round(o.cssH*r));(this.canvas.width!==n||this.canvas.height!==c)&&(this.canvas.width=n,this.canvas.height=c),this.fboScale=r,Ye(a,t.scene),t.b1.forEach(d=>Ye(a,d)),t.b2.forEach(d=>Ye(a,d)),Ye(a,t.trail),t.scene=ve(a,n,c,!0,2);const h=Math.max(1,Math.round(n/4)),u=Math.max(1,Math.round(c/4));t.b1=[ve(a,h,u,!0),ve(a,h,u,!0)],t.b2=s.bloomLevels>1?[ve(a,Math.max(1,h>>1),Math.max(1,u>>1),!0),ve(a,Math.max(1,h>>1),Math.max(1,u>>1),!0)]:[],t.trail=s.trails?ve(a,Math.max(1,n>>1),Math.max(1,c>>1),!0):null,this.trailClear=!0,t.glow=t.black,this.particles.cap=s.particles}setTouch(e,t,a){this.touch.x=e,this.touch.y=t,this.touch.on=a}pack(e){const t=performance.now(),{type:a,energy:s,gene:o,temp:r,blue:n}=e,c=e.w,h=this.tracker,u=this.f32,d=this.u8,f=this.i8,v=this.fieldData,g=this.particles,b=g.count<g.cap;let p=0;for(let x=0;x<e.n;x++){const y=a[x],A=r[x],w=A<=0?0:A>=1?255:A*255|0;v[x*2+1]=w;const T=y===m.EMPTY&&n[x]===m.MESH;if(y===m.EMPTY&&!T){v[x*2]=0;continue}const M=T?da:y;v[x*2]=ka[M];const L=x%c,R=x/c|0,_=h.ox[x],E=h.oy[x],S=p*5;u[S]=L+.5+_,u[S+1]=R+.5+E;const k=p*He;d[k+8]=M,d[k+9]=s[x],d[k+10]=o[x],d[k+11]=w,d[k+12]=ga(e,L,R),d[k+13]=h.seed[x],d[k+14]=T?255:h.grow[x]*255|0,d[k+15]=0;const N=_*42,D=E*42;f[k+16]=N>127?127:N<-127?-127:N|0,f[k+17]=D>127?127:D<-127?-127:D|0,p++,b&&y===m.HEATER&&Math.random()<.006&&g.spawn(L+Math.random(),R+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.7,1.3,.5,.15,.5,-6,.8)}this.count=p,this.packMs=this.packMs*.9+(performance.now()-t)*.1}events(e){const t=this.tracker,a=this.particles,s=t.eventCount;if(s===0||a.count>=a.cap)return;const o=s>Rs?Rs/s:1,r=t.events,n=e.w;for(let c=0;c<s;c++){if(o<1&&Math.random()>o)continue;const h=c*Qt,u=r[h],d=r[h+1],f=r[h+2],v=r[h+3],g=r[h+4],b=d+.5,p=f+.5,x=f*n+d;if(u===ai)if(v===m.CRYSTAL&&g===m.FEED){const y=Sa[e.gene[x]&3];a.burst(b,p,2,2.6,.55,y[0]*1.5,y[1]*1.5,y[2]*1.5,.32)}else if(v===m.MESH&&e.blue[x]===m.MESH&&g===m.EMPTY)for(let y=0;y<4;y++){const A=Math.random()*Math.PI*2,w=1.3+Math.random()*.6;a.spawn(b+Math.cos(A)*w,p+Math.sin(A)*w,-Math.cos(A)*w*3.2,-Math.sin(A)*w*3.2,.32,.9,.75,1.7,.36,0,.6)}else if(v===m.REPLICATOR&&g===m.FEED){const y=Ms(e.gene[x]);a.burst(b,p,2,2.2,.8,y[0]*1.4,y[1]*1.4,y[2]*1.4,.38)}else v===m.FEED&&g===m.MESH?(a.burst(b,p,3,6,1,1.4,.55,.14,.42,-5),a.burst(b,p,1,4,.7,.6,.45,1,.3,6)):v===m.FEED&&g===m.CRYSTAL?a.burst(b,p,2,2.5,.8,.55,.85,1.2,.3,4):g===m.EMPTY&&this.ticksPerFrame<=2&&Math.random()<.35&&a.burst(b,p,1,1.2,.35,.7,.75,.95,.3);else if(u===oi)if(v===m.FEED)for(let y=0;y<8;y+=2){const A=d+(y===0?1:y===4?-1:0),w=f+(y===2?1:y===6?-1:0);if(A<0||w<0||A>=n||w>=e.h)continue;if(e.type[w*n+A]===m.MESH){a.spawn(b,p,(A-d)*5,(w-f)*5,.28,.95,.75,1.3,.32,0,.5);break}}else if(v===m.MESH||v===m.CRYSTAL||v===m.WALL){const y=v===m.MESH?[.6,.48,1.1]:v===m.CRYSTAL?[.5,.9,1.2]:[.45,.5,.62];a.burst(b,p,3,5,.9,y[0],y[1],y[2],.34,7)}else if(v===m.REPLICATOR){const y=Ms(e.gene[x]);a.burst(b,p,1,1.5,1.1,y[0]*.6,y[1]*.6,y[2]*.6,.4,-1)}else v===m.HEATER&&a.burst(b,p,3,4,.8,1.4,.5,.15,.4,-4);if(a.count>=a.cap)break}}fullscreen(){const e=this.s.gl;e.bindVertexArray(this.s.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,a){const s=this.s.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,t),a&&s.uniform1i(a,e)}draw(e,t,a){const s=this.s,o=s.gl;if(this.lost||o.isContextLost())return;this.applyQuality();const r=s.scene,n=this.level,c=Math.min(Math.max(a,0),100)/1e3;this.time=(this.time+c)%3600;const h=e.tick-this.lastTick,u=this.needReset||e!==this.lastWorld||h<0||h>48;this.ticksPerFrame=h>0&&!u?h:this.ticksPerFrame,this.needReset=!1,u&&(this.particles.clear(),this.trailClear=!0),this.lastWorld=e,this.lastTick=e.tick;const d=performance.now();this.tracker.update(e,c,u);const f=this.totals;f.frames++,u?f.resets++:(f.moves+=this.tracker.moves,f.births+=this.tracker.births,f.deaths+=this.tracker.deaths),u||this.events(e),this.trackMs=this.trackMs*.9+(performance.now()-d)*.1,this.pack(e),this.particles.update(c,e.params.gx*20,e.params.gy*20),o.bindTexture(o.TEXTURE_2D,s.field),o.texSubImage2D(o.TEXTURE_2D,0,0,0,this.gw,this.gh,o.RG,o.UNSIGNED_BYTE,this.fieldData),o.bindBuffer(o.ARRAY_BUFFER,s.bodyBuf),o.bufferSubData(o.ARRAY_BUFFER,0,this.u8,0,this.count*He);const v=this.particles;v.count>0&&(o.bindBuffer(o.ARRAY_BUFFER,s.partBuf),o.bufferSubData(o.ARRAY_BUFFER,0,v.data,0,v.count*st));const g=this.fboScale,b=this.view.rect,p=b.x*g,x=b.y*g,y=b.scale*g,A=this.touch;A.s+=((A.on?1:0)-A.s)*(1-Math.exp(-c*(A.on?14:4))),o.disable(o.BLEND),o.bindFramebuffer(o.FRAMEBUFFER,r.fb),o.viewport(0,0,r.w,r.h);let w=s.pBg;o.useProgram(w.prog),o.uniform2f(w.u.uRes,r.w,r.h),o.uniform3f(w.u.uView,p,x,y),o.uniform2f(w.u.uGrid,this.gw,this.gh),this.bindTex(0,s.field,w.u.uField),this.bindTex(1,s.glow,w.u.uGlow),o.uniform1f(w.u.uTime,this.time),o.uniform4f(w.u.uTouch,A.x,A.y,A.s,0),o.uniform1f(w.u.uShadows,n.shadows?1:0),o.uniform1f(w.u.uDetail,n.detail),this.fullscreen(),this.count>0&&!(this.skip&1)&&(o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),w=s.pBody,o.useProgram(w.prog),o.uniform2f(w.u.uRes,r.w,r.h),o.uniform3f(w.u.uView,p,x,y),o.uniform1f(w.u.uScale,y),o.uniform1f(w.u.uTime,this.time),this.bindTex(0,s.glow,w.u.uGlow),o.uniform4f(w.u.uTouch,A.x,A.y,A.s,0),o.uniform1f(w.u.uDetail,n.detail),o.uniform1f(w.u.uHeatView,this.heatView?1:0),o.bindVertexArray(s.bodyVao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,this.count)),v.count>0&&!(this.skip&2)&&(o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),w=s.pPart,o.useProgram(w.prog),o.uniform2f(w.u.uRes,r.w,r.h),o.uniform3f(w.u.uView,p,x,y),o.uniform1f(w.u.uSizeK,2.4),o.bindVertexArray(s.partVao),o.drawArrays(o.POINTS,0,v.count));const T=s.trail;if(T){o.bindFramebuffer(o.FRAMEBUFFER,T.fb),o.viewport(0,0,T.w,T.h),this.trailClear&&(o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),this.trailClear=!1),o.enable(o.BLEND),w=s.pSolid,o.useProgram(w.prog);const S=1-Math.pow(1-.16,c*60);if(o.blendFunc(o.ZERO,o.ONE_MINUS_SRC_ALPHA),o.uniform4f(w.u.uColor,0,0,0,Math.min(1,Math.max(.02,S))),this.fullscreen(),o.blendEquation(o.FUNC_REVERSE_SUBTRACT),o.blendFunc(o.ONE,o.ONE),o.uniform4f(w.u.uColor,1.5/255,1.5/255,1.5/255,0),this.fullscreen(),o.blendEquation(o.FUNC_ADD),v.count>0){w=s.pTrail,o.useProgram(w.prog),o.uniform2f(w.u.uRes,T.w,T.h);const k=T.w/r.w;o.uniform3f(w.u.uView,p*k,x*k,y*k),o.uniform1f(w.u.uSizeK,2),o.bindVertexArray(s.partVao),o.drawArrays(o.POINTS,0,v.count)}}o.disable(o.BLEND);const M=(E,S,k,N)=>{o.bindFramebuffer(o.FRAMEBUFFER,N.fb),o.viewport(0,0,N.w,N.h);const D=s.pDown;o.useProgram(D.prog),this.bindTex(0,E,D.u.uSrc),o.uniform2f(D.u.uTexel,1/S,1/k),this.fullscreen()},L=E=>{const S=s.pBlur;o.useProgram(S.prog),o.bindFramebuffer(o.FRAMEBUFFER,E[1].fb),o.viewport(0,0,E[1].w,E[1].h),this.bindTex(0,E[0].tex[0],S.u.uSrc),o.uniform2f(S.u.uDir,1/E[0].w,0),this.fullscreen(),o.bindFramebuffer(o.FRAMEBUFFER,E[0].fb),this.bindTex(0,E[1].tex[0],S.u.uSrc),o.uniform2f(S.u.uDir,0,1/E[0].h),this.fullscreen()};M(r.tex[1],r.w,r.h,s.b1[0]),L(s.b1);const R=s.b2.length===2;R&&(M(s.b1[0].tex[0],s.b1[0].w,s.b1[0].h,s.b2[0]),L(s.b2)),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,this.canvas.width,this.canvas.height),w=s.pComp,o.useProgram(w.prog),this.bindTex(0,r.tex[0],w.u.uScene),this.bindTex(1,s.b1[0].tex[0],w.u.uBloom1),this.bindTex(2,R?s.b2[0].tex[0]:s.black,w.u.uBloom2),this.bindTex(3,T?T.tex[0]:s.black,w.u.uTrail),this.bindTex(4,s.field,w.u.uField),o.uniform1f(w.u.uBloom2On,R?1:0),o.uniform1f(w.u.uTrailOn,T?1:0),o.uniform1f(w.u.uDistort,n.distort?1:0),o.uniform2f(w.u.uRes,this.canvas.width,this.canvas.height);const _=this.canvas.width/r.w;o.uniform3f(w.u.uView,p*_,x*_,y*_),o.uniform2f(w.u.uGrid,this.gw,this.gh),o.uniform1f(w.u.uTime,this.time),this.fullscreen(),s.glow=R?s.b2[0].tex[0]:s.b1[0].tex[0]}snap(){this.needReset=!0}stats(){const e=this.level;return{renderer:"living",engine:"v3",quality:e.name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],bodies:this.count,particles:this.particles.count,moves:this.tracker.moves,births:this.tracker.births,deaths:this.tracker.deaths,ticksPerFrame:this.ticksPerFrame,totals:{...this.totals},packMs:Math.round(this.packMs*1e3)/1e3,trackMs:Math.round(this.trackMs*1e3)/1e3,trails:e.trails,distort:e.distort,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.s.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const Mt=()=>{const i=new Float32Array(16);return i[0]=i[5]=i[10]=i[15]=1,i};function Ca(i,e,t){for(let a=0;a<4;a++){const s=t[a*4],o=t[a*4+1],r=t[a*4+2],n=t[a*4+3];i[a*4]=e[0]*s+e[4]*o+e[8]*r+e[12]*n,i[a*4+1]=e[1]*s+e[5]*o+e[9]*r+e[13]*n,i[a*4+2]=e[2]*s+e[6]*o+e[10]*r+e[14]*n,i[a*4+3]=e[3]*s+e[7]*o+e[11]*r+e[15]*n}return i}function Da(i,e,t,a,s,o=0,r=0){const n=1/Math.tan(e/2);return i.fill(0),i[0]=n/t,i[5]=n,i[8]=-o,i[9]=-r,i[10]=(s+a)/(a-s),i[11]=-1,i[14]=2*s*a/(a-s),i}function Ba(i,e,t,a,s,o,r,n=0,c=1,h=0){let u=e-s,d=t-o,f=a-r,v=Math.hypot(u,d,f)||1;u/=v,d/=v,f/=v;let g=c*f-h*d,b=h*u-n*f,p=n*d-c*u;v=Math.hypot(g,b,p)||1,g/=v,b/=v,p/=v;const x=d*p-f*b,y=f*g-u*p,A=u*b-d*g;return i[0]=g,i[1]=x,i[2]=u,i[3]=0,i[4]=b,i[5]=y,i[6]=d,i[7]=0,i[8]=p,i[9]=A,i[10]=f,i[11]=0,i[12]=-(g*e+b*t+p*a),i[13]=-(x*e+y*t+A*a),i[14]=-(u*e+d*t+f*a),i[15]=1,i}function Pa(i,e){const t=e[0],a=e[1],s=e[2],o=e[3],r=e[4],n=e[5],c=e[6],h=e[7],u=e[8],d=e[9],f=e[10],v=e[11],g=e[12],b=e[13],p=e[14],x=e[15],y=t*n-a*r,A=t*c-s*r,w=t*h-o*r,T=a*c-s*n,M=a*h-o*n,L=s*h-o*c,R=u*b-d*g,_=u*p-f*g,E=u*x-v*g,S=d*p-f*b,k=d*x-v*b,N=f*x-v*p;let D=y*N-A*k+w*S+T*E-M*_+L*R;return D?(D=1/D,i[0]=(n*N-c*k+h*S)*D,i[1]=(s*k-a*N-o*S)*D,i[2]=(b*L-p*M+x*T)*D,i[3]=(f*M-d*L-v*T)*D,i[4]=(c*E-r*N-h*_)*D,i[5]=(t*N-s*E+o*_)*D,i[6]=(p*w-g*L-x*A)*D,i[7]=(u*L-f*w+v*A)*D,i[8]=(r*k-n*E+h*R)*D,i[9]=(a*E-t*k-o*R)*D,i[10]=(g*M-b*w+x*y)*D,i[11]=(d*w-u*M-v*y)*D,i[12]=(n*_-r*S-c*R)*D,i[13]=(t*S-a*_+s*R)*D,i[14]=(b*A-g*T-p*y)*D,i[15]=(u*T-d*A+f*y)*D,i):null}const Jt=(i,e,t)=>i<e?e:i>t?t:i,Na=(i,e,t)=>{const a=Jt((t-i)/(e-i),0,1);return a*a*(3-2*a)},Ss=1.2;class Ua extends It{constructor(){super(...arguments);l(this,"proj",Mt());l(this,"viewM",Mt());l(this,"viewProj",Mt());l(this,"inv",Mt());l(this,"eye",[0,0,1]);l(this,"fovy",34*Math.PI/180);l(this,"basePitch",.2);l(this,"macroPitch",.58);l(this,"orbit",{yaw:0,pitch:0});l(this,"near",1);l(this,"far",2e3)}update(){const t=this.fit,a=this.camera,s=t.scale*a.zoom,o=Math.tan(this.fovy/2),r=this.cssH/(s*2*o),n=Jt(this.basePitch+this.macroPitch*Na(1,6,a.zoom)+this.orbit.pitch,-.2,1.2),c=Jt(this.orbit.yaw,-.9,.9),h=a.cx,u=-a.cy,d=Ss,f=h+r*Math.sin(c)*Math.cos(n),v=u+r*Math.sin(n),g=d+r*Math.cos(n)*Math.cos(c);this.eye=[f,v,g];const b=t.x+t.w/2,p=t.y+t.h/2,x=b/this.cssW*2-1,y=1-p/this.cssH*2;this.near=Math.max(.5,r*.05),this.far=r*4+400,Da(this.proj,this.fovy,this.cssW/this.cssH,this.near,this.far,x,y),Ba(this.viewM,f,v,g,h,u,d),Ca(this.viewProj,this.proj,this.viewM),Pa(this.inv,this.viewProj)}toGrid(t,a){this.update();const s=t/this.cssW*2-1,o=1-a/this.cssH*2,r=Ls(this.inv,s,o,-1),n=Ls(this.inv,s,o,1),c=n[2]-r[2],h=Math.abs(c)<1e-9?0:(Ss-r[2])/c,u=r[0]+(n[0]-r[0])*h,d=r[1]+(n[1]-r[1])*h;return{x:u,y:-d}}toCell(t,a){const s=this.toGrid(t,a),o=Math.floor(s.x),r=Math.floor(s.y);return o<0||r<0||o>=this.gw||r>=this.gh?null:{x:o,y:r}}project(t,a,s){const o=this.viewProj,r=o[0]*t+o[4]*a+o[8]*s+o[12],n=o[1]*t+o[5]*a+o[9]*s+o[13],c=o[3]*t+o[7]*a+o[11]*s+o[15];return{x:(r/c+1)/2*this.cssW,y:(1-n/c)/2*this.cssH}}}function Ls(i,e,t,a){const s=i[0]*e+i[4]*t+i[8]*a+i[12],o=i[1]*e+i[5]*t+i[9]*a+i[13],r=i[2]*e+i[6]*t+i[10]*a+i[14],n=i[3]*e+i[7]*t+i[11]*a+i[15];return[s/n,o/n,r/n]}const Pt=1,as=2,it=new Uint8Array(8);it[m.MESH]=1;it[m.CRYSTAL]=1;it[m.REPLICATOR]=1;it[m.WALL]=1;class Ia{constructor(e,t,a=600){l(this,"n");l(this,"presence");l(this,"visMat");l(this,"prevType");l(this,"field");l(this,"attr");l(this,"cls");l(this,"dyn");l(this,"wv");l(this,"waveAcc",0);l(this,"waveGain",0);l(this,"touch",{x:0,y:0,on:!1});l(this,"events");l(this,"lastTick",-1);l(this,"frames",0);l(this,"maxDepth",4);l(this,"shapes",[]);this.w=e,this.h=t,this.eventCap=a,this.n=e*t,this.presence=new Float32Array(this.n),this.visMat=new Uint8Array(this.n),this.prevType=new Uint8Array(this.n),this.field=new Uint8Array(this.n*4),this.attr=new Uint8Array(this.n*4),this.cls=new Uint8Array(this.n*4),this.dyn=new Float32Array(this.n*2),this.wv=new Float32Array(this.n),this.events={count:0,x:new Int16Array(a),y:new Int16Array(a),mat:new Uint8Array(a),kind:new Uint8Array(a)}}update(e,t){const a=this.n,s=e.type,o=this.presence,r=this.visMat,n=this.prevType,c=this.events;c.count=0;const h=this.lastTick<0||e.tick<this.lastTick||e.tick-this.lastTick>48,u=h?1:1-Math.exp(-t/65),d=h?1:1-Math.exp(-t/50),f=this.w;if(!h&&e.tick!==this.lastTick)for(let M=0;M<a;M++){const L=n[M],R=s[M];if(L!==R){if(c.count>=this.eventCap)break;if(it[L]&&L!==m.WALL){const _=c.count++;c.x[_]=M%f,c.y[_]=M/f|0,c.mat[_]=L,c.kind[_]=Pt}else if(it[R]&&R!==m.WALL){const _=c.count++;c.x[_]=M%f,c.y[_]=M/f|0,c.mat[_]=R,c.kind[_]=as}}}const v=this.shapes,g=this.maxDepth,b=this.field,p=this.attr,x=this.cls,y=e.temp,A=e.energy,w=e.gene,T=e.params.ambient;for(let M=0;M<a;M++){const L=s[M];let R=o[M];L!==0?(r[M]!==L&&(r[M]===0&&(R=h?1:R),r[M]=L),R+=(1-R)*u):(R-=R*d,R<.004&&(R=0,r[M]=0)),o[M]=R,n[M]=L;const _=r[M],E=v[_],S=M*4;if(_===0||!E)b[S]=0,b[S+1]=0,b[S+3]=0;else{const D=R*E.cover;b[S]=D*255+.5|0,b[S+1]=D*E.depth/g*255+.5|0,b[S+3]=R*E.grain*255+.5|0}let k=(y[M]-Math.max(T,.3))*1.6;L===m.HEATER&&(k=1),b[S+2]=k<=0?0:k>=1?255:k*255|0;const N=R*255+.5|0;x[S]=_===m.REPLICATOR?N:0,x[S+1]=_===m.CRYSTAL?N:0,x[S+2]=_===m.MESH?N:0,x[S+3]=_===m.WALL||_===m.FEED||_===m.HEATER?N:0,p[S]=_,p[S+1]=A[M],p[S+2]=w[M],p[S+3]=Math.min(255,Math.max(0,y[M]*255))|0}return this.closeGaps(),this.deform(h?0:t),this.lastTick=e.tick,this.frames++,h}deform(e){const t=this.n,a=this.w,s=this.h,o=this.dyn,r=this.wv,n=this.events,c=this.presence;if(e<=0){o.fill(0),r.fill(0),this.waveAcc=0;return}const h=Math.exp(-e/280);for(let d=0;d<t;d++)o[d*2+1]*=h;const u=this.waveGain;for(let d=0;d<n.count;d++){const f=n.y[d]*a+n.x[d],v=n.kind[d]===Pt;o[f*2+1]=Math.max(o[f*2+1],v?.8:1),u>0&&(r[f]+=v?-40:30)}if(!(u<=0)){if(this.touch.on){const d=this.touch.x|0,f=this.touch.y|0;for(let v=-2;v<=2;v++)for(let g=-2;g<=2;g++){const b=d+g,p=f+v;b>0&&p>0&&b<a-1&&p<s-1&&(r[p*a+b]-=3*e/16.7)}}for(this.waveAcc=Math.min(this.waveAcc+e,67);this.waveAcc>=16.7;){this.waveAcc-=16.7;for(let d=1;d<s-1;d++){let f=d*a+1;for(let v=1;v<a-1;v++,f++){const g=o[f*2],b=o[(f-1)*2]+o[(f+1)*2]+o[(f-a)*2]+o[(f+a)*2]-4*g,p=c[f]>.3?.9:.55;r[f]=(r[f]+b*.2*60)*p-g*1.5}}for(let d=0;d<t;d++){const f=o[d*2]+r[d]/60;o[d*2]=f>1.5?1.5:f<-1.5?-1.5:f}}}}closeGaps(){const e=this.w,t=this.h,a=this.field,s=this.visMat,o=this.presence,r=this.maxDepth;for(let n=1;n<t-1;n++)for(let c=1;c<e-1;c++){const h=n*e+c,u=s[h];if(u===m.CRYSTAL||u===m.MESH||u===m.WALL)continue;const d=s[h-1],f=s[h+1],v=s[h-e],g=s[h+e],b=d===m.WALL||d===m.MESH||d===m.CRYSTAL?d:f===m.WALL||f===m.MESH||f===m.CRYSTAL?f:0;if(b&&(v===b||g===b?b:0)&&u!==m.FEED){const R=this.shapes[b];if(R&&R.cover>0){const _=.42*R.cover,E=h*4,S=_*255+.5|0;S>a[E]&&(a[E]=S,a[E+1]=Math.max(a[E+1],_*R.depth/r*255+.5|0))}}let x=0,y=0,A=0;for(let R=-1;R<=1;R++)for(let _=-1;_<=1;_++){if(!_&&!R)continue;const E=h+R*e+_,S=s[E];(S===m.CRYSTAL||S===m.MESH)&&(y===0||S===y)&&(y=S,x++,A+=o[E])}if(x<5)continue;const w=this.shapes[y];if(!w)continue;const T=A/x*.9*w.cover,M=h*4,L=T*255+.5|0;L>a[M]&&(a[M]=L,a[M+1]=Math.max(a[M+1],T*w.depth/r*255+.5|0),a[M+3]=0)}}}const ks={metal:0,organic:1,nano:2,materials:3},pt={shape:{depth:0,cover:0,grain:0},albedo:[0,0,0],metal:0,rough:1,emit:0,emitColor:[0,0,0],special:0,sss:0},Q=i=>({...pt,...i});function St(i){const e=Math.hypot(i[0],i[1],i[2]);return[i[0]/e,i[1]/e,i[2]/e]}const Fs={metal:{id:"metal",name:"A · Programmable metal",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:St([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const i=[];return i[m.EMPTY]=pt,i[m.WALL]=Q({shape:{depth:3.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),i[m.FEED]=Q({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.46,special:3}),i[m.CRYSTAL]=Q({shape:{depth:2.9,cover:1,grain:0},albedo:[.14,.62,.58],metal:.15,rough:.05,special:1,emit:.1,emitColor:[.3,1,.85]}),i[m.MESH]=Q({shape:{depth:2.3,cover:1,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),i[m.REPLICATOR]=Q({shape:{depth:2.1,cover:1,grain:.15},albedo:[.92,.94,.97],metal:1,rough:.16,special:2}),i[m.HEATER]=Q({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:.55,emitColor:[1,.42,.12]}),i})()},organic:{id:"organic",name:"B · Artificial biology",maxDepth:4,iso:[.08,.66,.5,1],plate:[.02,0,.6,1],light:{dir:St([-.45,.7,.6]),color:[1,.95,.9]},exposure:1.15,bloom:.7,mats:(()=>{const i=[];return i[m.EMPTY]=pt,i[m.WALL]=Q({shape:{depth:3.2,cover:1,grain:0},albedo:[.62,.52,.42],rough:.5,sss:.9}),i[m.FEED]=Q({shape:{depth:1.9,cover:.95,grain:.85},albedo:[.92,.85,.42],rough:.3,special:3,sss:.6}),i[m.CRYSTAL]=Q({shape:{depth:2.8,cover:1,grain:0},albedo:[.5,.95,.95],rough:.15,special:1,sss:.75,emit:.2,emitColor:[.3,1,.9]}),i[m.MESH]=Q({shape:{depth:2.4,cover:1,grain:0},albedo:[.85,.38,.82],rough:.35,special:4,sss:.55}),i[m.REPLICATOR]=Q({shape:{depth:2.5,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.5}),i[m.HEATER]=Q({shape:{depth:2.6,cover:1,grain:0},albedo:[1,.32,.22],rough:.4,special:5,emit:1.4,emitColor:[1,.3,.12],sss:.8}),i})()},nano:{id:"nano",name:"C · Nanostructures",maxDepth:4,iso:[.16,.6,0,.35],plate:[.085,.35,.48,1],light:{dir:St([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const i=[];return i[m.EMPTY]=pt,i[m.WALL]=Q({shape:{depth:2.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),i[m.FEED]=Q({shape:{depth:0,cover:0,grain:0},albedo:[.95,.72,.38],metal:1,rough:.28,special:3}),i[m.CRYSTAL]=Q({shape:{depth:0,cover:0,grain:0},albedo:[.3,.95,.82],metal:.2,rough:.06,special:1}),i[m.MESH]=Q({shape:{depth:0,cover:0,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),i[m.REPLICATOR]=Q({shape:{depth:0,cover:0,grain:0},albedo:[.92,.94,.97],metal:1,rough:.12,special:2}),i[m.HEATER]=Q({shape:{depth:0,cover:0,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:1.6,emitColor:[1,.42,.12]}),i})()},materials:{id:"materials",name:"v5 · Advanced materials",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:St([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.6,wave:.45,shell:3.3,phys:1,mats:(()=>{const i=[];return i[m.EMPTY]=pt,i[m.WALL]=Q({shape:{depth:3.4,cover:1,grain:0},albedo:[.46,.48,.52],metal:1,rough:.3}),i[m.FEED]=Q({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.42,special:3}),i[m.CRYSTAL]=Q({shape:{depth:3.2,cover:1,grain:0},albedo:[.14,.62,.58],metal:0,rough:.03,special:1,emit:.12,emitColor:[.3,1,.85]}),i[m.MESH]=Q({shape:{depth:.9,cover:1,grain:0},albedo:[.56,.46,1],metal:.7,rough:.32,special:4}),i[m.REPLICATOR]=Q({shape:{depth:2.6,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.55}),i[m.HEATER]=Q({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.56,.36],metal:1,rough:.36,special:5,emit:.6,emitColor:[1,.42,.12]}),i})()}};function Cs(i){const e=new Float32Array(32),t=new Float32Array(32),a=new Float32Array(24);return i.mats.forEach((s,o)=>{s&&(e.set([...s.albedo,s.metal],o*4),t.set([s.rough,s.emit,s.special,s.sss],o*4),a.set(s.emitColor,o*3))}),{A:e,B:t,E:a}}function Oa(i,e,t,a,s){const o=Math.round((t-i)*s)+1,r=Math.round((a-e)*s)+1,n=new Float32Array(o*r*2);for(let u=0;u<r;u++)for(let d=0;d<o;d++){const f=(u*o+d)*2;n[f]=i+d/(o-1)*(t-i),n[f+1]=e+u/(r-1)*(a-e)}const c=new Uint32Array((o-1)*(r-1)*6);let h=0;for(let u=0;u<r-1;u++)for(let d=0;d<o-1;d++){const f=u*o+d,v=f+1,g=f+o,b=g+1;d+u&1?(c[h++]=f,c[h++]=g,c[h++]=v,c[h++]=v,c[h++]=g,c[h++]=b):(c[h++]=f,c[h++]=g,c[h++]=b,c[h++]=f,c[h++]=b,c[h++]=v)}return{pos:n,idx:c}}class Pe{constructor(){l(this,"p",[]);l(this,"n",[]);l(this,"i",[])}tri(e,t,a,s=!1,o){const r=this.p.length/3;let n,c,h;const u=t[0]-e[0],d=t[1]-e[1],f=t[2]-e[2],v=a[0]-e[0],g=a[1]-e[1],b=a[2]-e[2];n=d*b-f*g,c=f*v-u*b,h=u*g-d*v;const p=Math.hypot(n,c,h)||1;n/=p,c/=p,h/=p;for(const x of[e,t,a])if(this.p.push(x[0],x[1],x[2]),s&&o){const y=x[0]-o[0],A=x[1]-o[1],w=x[2]-o[2],T=Math.hypot(y,A,w)||1;this.n.push(y/T,A/T,w/T)}else this.n.push(n,c,h);this.i.push(r,r+1,r+2)}build(){return{pos:new Float32Array(this.p),nrm:new Float32Array(this.n),idx:new Uint16Array(this.i)}}}function za(i){const e=(1+Math.sqrt(5))/2;let t=[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]].map(s=>{const o=Math.hypot(s[0],s[1],s[2]);return[s[0]/o,s[1]/o,s[2]/o]}),a=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let s=0;s<i;s++){const o=new Map,r=(c,h)=>{const u=c<h?`${c}_${h}`:`${h}_${c}`,d=o.get(u);if(d!==void 0)return d;const f=[(t[c][0]+t[h][0])/2,(t[c][1]+t[h][1])/2,(t[c][2]+t[h][2])/2],v=Math.hypot(f[0],f[1],f[2]);return t.push([f[0]/v,f[1]/v,f[2]/v]),o.set(u,t.length-1),t.length-1},n=[];for(const[c,h,u]of a){const d=r(c,h),f=r(h,u),v=r(u,c);n.push([c,d,v],[h,f,d],[u,v,f],[d,f,v])}a=n,t=t.slice()}return{v:t,f:a}}function Yt(i,e,t,a){const{v:s,f:o}=za(a);for(const[r,n,c]of o){const h=[r,n,c].map(d=>[e[0]+s[d][0]*t[0],e[1]+s[d][1]*t[1],e[2]+s[d][2]*t[2]]),u=i.p.length/3;for(let d=0;d<3;d++){const f=[r,n,c][d];i.p.push(h[d][0],h[d][1],h[d][2]);const v=s[f][0]/t[0],g=s[f][1]/t[1],b=s[f][2]/t[2],p=Math.hypot(v,g,b);i.n.push(v/p,g/p,b/p)}i.i.push(u,u+1,u+2)}}function $t(i,e,t,a,s,o,r,n){const c=s/2,h=o/2,u=[];for(const d of[-1,1])for(const f of[-1,1])for(const v of[0,1]){const g=e+d*c,b=t+f*h,p=a+v*r;u.push([g-d*n,b,p],[g,b-f*n,p],[g,b,p-(v?1:-1)*n])}Dt(i,u)}function Ds(i,e,t,a,s,o){const r=[];for(const n of[-1,1])for(const c of[-1,1])for(const h of[0,1])r.push([i+n*a/2,e+c*s/2,t+h*o]);return r}function Dt(i,e){const t=e.length,a=[0,0,0];for(const n of e)a[0]+=n[0]/t,a[1]+=n[1]/t,a[2]+=n[2]/t;const s=[];for(let n=0;n<t;n++)for(let c=n+1;c<t;c++)for(let h=c+1;h<t;h++){const u=e[n],d=e[c],f=e[h],v=d[0]-u[0],g=d[1]-u[1],b=d[2]-u[2],p=f[0]-u[0],x=f[1]-u[1],y=f[2]-u[2];let A=g*y-b*x,w=b*p-v*y,T=v*x-g*p;const M=Math.hypot(A,w,T);if(M<1e-9)continue;A/=M,w/=M,T/=M;let L=0,R=0;for(let S=0;S<t;S++){const k=(e[S][0]-u[0])*A+(e[S][1]-u[1])*w+(e[S][2]-u[2])*T;if(k>1e-6?L++:k<-1e-6&&R++,L&&R)break}if(L&&R)continue;const _=(a[0]-u[0])*A+(a[1]-u[1])*w+(a[2]-u[2])*T,E=`${Math.round(A*1e4)},${Math.round(w*1e4)},${Math.round(T*1e4)}`;s.push([n,c,h,_>0?1:0,0]),s[s.length-1].key=E}const o=new Map,r=new Map;for(const n of s){const c=n.key,h=o.get(c)??new Set;h.add(n[0]),h.add(n[1]),h.add(n[2]),o.set(c,h),r.set(c,n[3])}for(const[n,c]of o){const[h,u,d]=n.split(",").map(L=>Number(L)/1e4);let f=[h,u,d];r.get(n)&&(f=[-h,-u,-d]);const v=[...c],g=[0,0,0];for(const L of v)g[0]+=e[L][0]/v.length,g[1]+=e[L][1]/v.length,g[2]+=e[L][2]/v.length;const b=Math.abs(f[0])<.9?[1,0,0]:[0,1,0];let p=f[1]*b[2]-f[2]*b[1],x=f[2]*b[0]-f[0]*b[2],y=f[0]*b[1]-f[1]*b[0];const A=Math.hypot(p,x,y);p/=A,x/=A,y/=A;const w=f[1]*y-f[2]*x,T=f[2]*p-f[0]*y,M=f[0]*x-f[1]*p;v.sort((L,R)=>{const _=e[L],E=e[R],S=Math.atan2((_[0]-g[0])*w+(_[1]-g[1])*T+(_[2]-g[2])*M,(_[0]-g[0])*p+(_[1]-g[1])*x+(_[2]-g[2])*y),k=Math.atan2((E[0]-g[0])*w+(E[1]-g[1])*T+(E[2]-g[2])*M,(E[0]-g[0])*p+(E[1]-g[1])*x+(E[2]-g[2])*y);return S-k});for(let L=1;L+1<v.length;L++){const R=e[v[0]],_=e[v[L]],E=e[v[L+1]],S=i.p.length/3;i.p.push(...R,..._,...E),i.n.push(...f,...f,...f);const k=(_[1]-R[1])*(E[2]-R[2])-(_[2]-R[2])*(E[1]-R[1]),N=(_[2]-R[2])*(E[0]-R[0])-(_[0]-R[0])*(E[2]-R[2]),D=(_[0]-R[0])*(E[1]-R[1])-(_[1]-R[1])*(E[0]-R[0]);k*f[0]+N*f[1]+D*f[2]>=0?i.i.push(S,S+1,S+2):i.i.push(S,S+2,S+1)}}}function Va(i){const e=Array.from(i.pos),t=Array.from(i.nrm),a=Array.from(i.idx),s=i.pos.length/3;let o=0,r=0,n=0;for(let c=0;c<s;c++)o+=i.pos[c*3]/s,r+=i.pos[c*3+1]/s,n+=i.pos[c*3+2]/s;for(let c=0;c<a.length;c+=3){const h=a[c],u=a[c+1],d=a[c+2],f=h*3,v=u*3,g=d*3,b=i.pos,p=b[v]-b[f],x=b[v+1]-b[f+1],y=b[v+2]-b[f+2],A=b[g]-b[f],w=b[g+1]-b[f+1],T=b[g+2]-b[f+2],M=x*T-y*w,L=y*A-p*T,R=p*w-x*A,_=(b[f]+b[v]+b[g])/3-o,E=(b[f+1]+b[v+1]+b[g+1])/3-r,S=(b[f+2]+b[v+2]+b[g+2])/3-n;if(M*_+L*E+R*S>=0)continue;const k=[h,d,u];for(let N=0;N<3;N++){const D=k[N]*3;a[c+N]=e.length/3,e.push(i.pos[D],i.pos[D+1],i.pos[D+2]),t.push(-i.nrm[D],-i.nrm[D+1],-i.nrm[D+2])}}if(e.length/3>65535)throw new Error("orientOutward: too many vertices");return{pos:new Float32Array(e),nrm:new Float32Array(t),idx:new Uint16Array(a)}}const Bs=[!0,!0,!1,!1,!1,!1,!1,!1];function Ha(){const i=[];{const e=new Pe;Yt(e,[0,0,.4],[.42,.42,.36],1),i.push(e.build())}{const e=new Pe,t=[];for(let a=0;a<6;a++){const s=a/6*Math.PI*2;t.push([Math.cos(s)*.48,Math.sin(s)*.48,.62])}Dt(e,[...t,[0,0,1.55],[0,0,.05]]),i.push(e.build())}{const e=new Pe;$t(e,0,0,.35,.5,.5,.5,.1),i.push(e.build())}{const e=new Pe;Yt(e,[0,0,.42],[.46,.34,.32],1),Yt(e,[.22,0,.62],[.15,.15,.12],1),i.push(e.build())}{const e=new Pe;$t(e,0,0,0,.94,.94,.9,.16),i.push(e.build())}{const e=new Pe;$t(e,.5,0,.5,1,.16,.16,.04),i.push(e.build())}{const e=new Pe;Dt(e,Ds(0,0,.35,.5,.5,.5)),i.push(e.build())}{const e=new Pe;Dt(e,Ds(.5,0,.5,1,.16,.16)),i.push(e.build())}return i}const Je=8;class Ps{constructor(e){l(this,"x");l(this,"y");l(this,"z");l(this,"vx");l(this,"vy");l(this,"vz");l(this,"life");l(this,"max");l(this,"size");l(this,"r");l(this,"g");l(this,"b");l(this,"tx");l(this,"ty");l(this,"kind");l(this,"gs");l(this,"out");l(this,"count",0);l(this,"cap");this.capacity=e;const t=()=>new Float32Array(e);this.x=t(),this.y=t(),this.z=t(),this.vx=t(),this.vy=t(),this.vz=t(),this.life=t(),this.max=t(),this.size=t(),this.r=t(),this.g=t(),this.b=t(),this.tx=t(),this.ty=t(),this.kind=new Uint8Array(e),this.gs=t(),this.out=new Float32Array(e*Je),this.cap=e}spawn(e,t,a,s,o,r,n,c,h,u,d,f=NaN,v=NaN,g=0,b=1){if(this.count>=this.cap)return;const p=this.count++;this.kind[p]=g,this.gs[p]=b,this.x[p]=e,this.y[p]=t,this.z[p]=a,this.vx[p]=s,this.vy[p]=o,this.vz[p]=r,this.life[p]=this.max[p]=n,this.size[p]=c,this.r[p]=h,this.g[p]=u,this.b[p]=d,this.tx[p]=f,this.ty[p]=v}step(e,t,a,s,o){let r=0;const n=Math.exp(-o*e);for(;r<this.count;){if(this.life[r]-=e,this.life[r]<=0){this.kill(r);continue}if(this.tx[r]===this.tx[r]){const c=1-Math.exp(-e*9);this.x[r]+=(this.tx[r]-this.x[r])*c,this.y[r]+=(this.ty[r]-this.y[r])*c,this.z[r]+=(.9-this.z[r])*c}else{const c=s*this.gs[r];this.vx[r]=this.vx[r]*n+t*c*e,this.vy[r]=this.vy[r]*n+a*c*e,this.vz[r]=this.vz[r]*n-c*.6*e,this.x[r]+=this.vx[r]*e,this.y[r]+=this.vy[r]*e,this.z[r]+=this.vz[r]*e,this.z[r]<.15&&(this.z[r]=.15,this.vz[r]=Math.abs(this.vz[r])*.35,this.vx[r]*=.6,this.vy[r]*=.6)}r++}return this.count}kill(e){const t=--this.count;e!==t&&(this.x[e]=this.x[t],this.y[e]=this.y[t],this.z[e]=this.z[t],this.vx[e]=this.vx[t],this.vy[e]=this.vy[t],this.vz[e]=this.vz[t],this.life[e]=this.life[t],this.max[e]=this.max[t],this.size[e]=this.size[t],this.r[e]=this.r[t],this.g[e]=this.g[t],this.b[e]=this.b[t],this.tx[e]=this.tx[t],this.ty[e]=this.ty[t],this.kind[e]=this.kind[t],this.gs[e]=this.gs[t])}pack(e){const t=this.out;for(let a=0;a<this.count;a++){const s=this.life[a]/this.max[a],o=a*Je;t[o]=this.x[a],t[o+1]=this.y[a],t[o+2]=this.z[a],t[o+3]=this.size[a]*(e?.4+.6*s:1),t[o+4]=this.r[a],t[o+5]=this.g[a],t[o+6]=this.b[a],t[o+7]=this.kind[a]+Math.min(.999,s*2.5)}return this.count}clear(){this.count=0}}const os={k:0,c:0,damp:.5,sag:0,burst:0,pull:0,crack:0},Re=[];Re[m.EMPTY]=os;Re[m.WALL]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};Re[m.HEATER]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};Re[m.FEED]={k:70,c:50,damp:.86,sag:2,burst:10,pull:4,crack:0};Re[m.CRYSTAL]={k:420,c:260,damp:.9,sag:0,burst:16,pull:8,crack:18};Re[m.MESH]={k:170,c:190,damp:.93,sag:1,burst:12,pull:10,crack:7};Re[m.REPLICATOR]={k:42,c:120,damp:.965,sag:7,burst:9,pull:7,crack:0};const ri=new Float32Array(8),ni=new Float32Array(8),ci=new Float32Array(8),li=new Float32Array(8),hi=new Float32Array(8);for(let i=0;i<8;i++){const e=Re[i]??os;ri[i]=e.k,ni[i]=e.c,ci[i]=e.damp,li[i]=e.sag,hi[i]=i===m.CRYSTAL?1.6:i===m.MESH?1.2:i===m.REPLICATOR?.7:1}const Ns=32896,Ne=1.3,Ue=1/60,Wt=160,Lt=64;class qa{constructor(e,t){l(this,"n");l(this,"phys");l(this,"phys32");l(this,"flow");l(this,"ux");l(this,"uy");l(this,"vx");l(this,"vy");l(this,"dmg");l(this,"energy");l(this,"tFast");l(this,"tSlow");l(this,"front");l(this,"heal");l(this,"melt");l(this,"scratch");l(this,"walkers",[]);l(this,"acc",0);l(this,"lastTouch",{x:0,y:0,on:!1});l(this,"settled",!1);l(this,"parity",0);l(this,"debris",{count:0,x:new Float32Array(Lt),y:new Float32Array(Lt),mat:new Uint8Array(Lt)});l(this,"gain",1);l(this,"idle",!1);l(this,"rnd",2654435769);this.w=e,this.h=t;const a=this.n=e*t;this.phys=new Uint8Array(a*4),this.phys32=new Uint32Array(this.phys.buffer);for(let s=0;s<a;s++)this.phys32[s]=Ns;this.flow=new Uint8Array(a*4),this.ux=new Float32Array(a),this.uy=new Float32Array(a),this.vx=new Float32Array(a),this.vy=new Float32Array(a),this.dmg=new Float32Array(a),this.energy=new Float32Array(a),this.tFast=new Float32Array(a),this.tSlow=new Float32Array(a),this.front=new Float32Array(a),this.heal=new Float32Array(a),this.melt=new Float32Array(a),this.scratch=new Float32Array(a)}rand(){let e=this.rnd;return e^=e<<13,e^=e>>>17,e^=e<<5,this.rnd=e>>>0,this.rnd/4294967296}reset(e){this.ux.fill(0),this.uy.fill(0),this.vx.fill(0),this.vy.fill(0),this.dmg.fill(0),this.front.fill(0),this.heal.fill(0),this.melt.fill(0),this.walkers.length=0,this.acc=0;const t=e.temp,a=e.energy,s=e.type;for(let o=0;o<this.n;o++)this.tFast[o]=this.tSlow[o]=t[o],this.energy[o]=s[o]===m.MESH||s[o]===m.REPLICATOR?a[o]/255:0;this.settled=!1}update(e,t,a,s,o){s&&this.reset(e);const r=this.n,n=this.w,c=this.h,h=t.presence,u=t.visMat,d=this.ux,f=this.uy,v=this.vx,g=this.vy,b=Math.min(Math.max(a,0),100)/1e3,p=this.gain;this.debris.count=0;const x=t.events;if(!s){const Y=Math.min(x.count,220);for(let $=0;$<Y;$++){const U=x.count<=Y?$:Math.floor($*x.count/Y),I=x.x[U],O=x.y[U],F=x.mat[U],q=Re[F]??os,Z=x.kind[U]===Pt,W=(Z?q.burst:-q.pull)*p;if(W!==0)for(let re=-2;re<=2;re++)for(let se=-2;se<=2;se++){if(!se&&!re)continue;const ae=I+se,oe=O+re;if(ae<1||oe<1||ae>=n-1||oe>=c-1)continue;const K=Math.hypot(se,re);if(K>2.3)continue;const ne=oe*n+ae,fe=W/K*(1-K/3);v[ne]+=se/K*fe,g[ne]+=re/K*fe}const ie=O*n+I;Z?(q.crack>0&&this.walkers.length<Wt&&this.rand()<(F===m.CRYSTAL?.35:.2)&&this.startCrack(I,O,F),this.dmg[ie]=Math.max(this.dmg[ie],.8)):x.kind[U]===as&&(this.heal[ie]=1)}}this.stepCracks(t);const y=e.temp,A=e.energy,w=e.type,T=b*2,M=1-Math.exp(-T/.12),L=1-Math.exp(-T/.9),R=1-Math.exp(-T/.25),_=1-Math.exp(-T/.35),E=Math.exp(-T/2.4),S=Math.exp(-T/1.6),k=Math.exp(-T/.8),N=Math.exp(-T/.7),D=T*1.6,G=this.energy,Me=this.scratch,Ie=this.tFast,be=this.tSlow,Et=this.front,ot=this.melt,rt=this.dmg,Oe=this.heal;let ze=0;this.parity^=1;for(let Y=this.parity;Y<c;Y+=2){const $=(Y+1)*n;for(let U=Y*n;U<$;U++){const I=y[U],O=Ie[U]+=(I-Ie[U])*M,F=be[U]+=(I-be[U])*L,q=(O-F)*6;Et[U]=q>0?q>1?1:q:0;const Z=w[U],W=Z===m.MESH||Z===m.REPLICATOR?A[U]*(1/255):0;G[U]+=(W-G[U])*R;const ie=u[U];let re=0;if(I>.5&&(ie===m.CRYSTAL||ie===m.MESH||ie===m.REPLICATOR||ie===m.FEED)){const K=I>=.8?1:(I-.5)*3.3333333333333335;re=K*K*(3-2*K)*h[U]}const se=ot[U];if(re!==0||se!==0){const K=se+(re-se)*_;ot[U]=K<.004?0:K}let ae=rt[U];ae>0&&(ae*=ie===m.CRYSTAL?E:ie===m.MESH?S:k,ae-=Oe[U]*D,rt[U]=ae<.01?0:ae,ze++);const oe=Oe[U];oe!==0&&(Oe[U]=oe<.01?0:oe*N)}}for(let Y=1;Y<c-1;Y++){let $=Y*n+1;for(let U=1;U<n-1;U++,$++){if(h[$]<.3){Me[$]=G[$]*.9;continue}const I=G[$-1]+G[$+1]+G[$-n]+G[$+n]-4*G[$];Me[$]=G[$]+I*.12}}for(let Y=1;Y<c-1;Y++)for(let $=1,U=Y*n+1;$<n-1;$++,U++)G[U]=Me[U];const B=e.params.gx,P=e.params.gy;this.acc=Math.min(this.acc+b,Ue*2);let H=0,z=0;o.on&&this.lastTouch.on&&(H=o.x-this.lastTouch.x,z=o.y-this.lastTouch.y),this.lastTouch.on=o.on,this.lastTouch.x=o.x,this.lastTouch.y=o.y;let j=0;for(;this.acc>=Ue;){if(this.acc-=Ue,o.on){const O=o.x,F=o.y,q=4.5,Z=Math.max(1,Math.floor(O-q)),W=Math.min(n-2,Math.ceil(O+q)),ie=Math.max(1,Math.floor(F-q)),re=Math.min(c-2,Math.ceil(F+q));for(let se=ie;se<=re;se++)for(let ae=Z;ae<=W;ae++){const oe=ae+.5-O,K=se+.5-F,ne=Math.hypot(oe,K);if(ne>q)continue;const fe=se*n+ae;if(h[fe]<.1)continue;const de=1-ne/q,Be=150*de*p*Ue;ne>.3&&(v[fe]+=oe/ne*Be,g[fe]+=K/ne*Be),v[fe]+=H*7*de*p,g[fe]+=z*7*de*p}H=z=0}const Y=30*p,$=this.melt,U=this.dmg,I=P*n+B;for(let O=1;O<c-1;O++){let F=O*n+1;for(let q=1;q<n-1;q++,F++){const Z=h[F],W=u[F];if(Z<.05||W===0){if(d[F]!==0||f[F]!==0){const je=d[F]*.7,Ht=f[F]*.7;d[F]=je<.002&&je>-.002?0:je,f[F]=Ht<.002&&Ht>-.002?0:Ht,v[F]=0,g[F]=0}continue}const ie=$[F],re=ri[W]*(1-.8*ie),se=d[F],ae=f[F];let oe=0,K=0,ne=0;h[F-1]>.05&&(oe+=d[F-1],K+=f[F-1],ne++),h[F+1]>.05&&(oe+=d[F+1],K+=f[F+1],ne++),h[F-n]>.05&&(oe+=d[F-n],K+=f[F-n],ne++),h[F+n]>.05&&(oe+=d[F+n],K+=f[F+n],ne++);const fe=ni[W]*(1-.5*ie)*(1-.7*U[F]);let de=-re*se+fe*(oe-ne*se)-(y[F+1]-y[F-1])*Y,Be=-re*ae+fe*(K-ne*ae)-(y[F+n]-y[F-n])*Y;const Xe=(li[W]+40*ie)*Z*p;if(Xe>0){const je=h[F+I]>.3?Xe*.35:Xe;de+=B*je,Be+=P*je}const ct=ci[W],di=(v[F]+de*Ue)*ct,mi=(g[F]+Be*Ue)*ct;v[F]=di,g[F]=mi}}for(let O=0;O<r;O++){const F=v[O],q=g[O];if(F===0&&q===0){(d[O]!==0||f[O]!==0)&&j++;continue}let Z=d[O]+F*Ue,W=f[O]+q*Ue;Z=Z>Ne?Ne:Z<-Ne?-Ne:Z,W=W>Ne?Ne:W<-Ne?-Ne:W,Z<.002&&Z>-.002&&F<.05&&F>-.05&&(Z=0,v[O]=0),W<.002&&W>-.002&&q<.05&&q>-.05&&(W=0,g[O]=0),d[O]=Z,f[O]=W,(Z!==0||W!==0)&&j++}}const te=this.phys32,ue=this.flow,pe=this.dmg,V=this.front,he=this.heal,ce=this.melt,Se=ze>0||this.walkers.length>0;let nt=ze+this.walkers.length+j;for(let Y=0;Y<c;Y++){const $=Y===0||Y===c-1;for(let U=0,I=Y*n;U<n;U++,I++){const O=d[I],F=f[I];let q=0;if(!$&&U>0&&U<n-1&&h[I]>.05){const oe=(d[I+1]-d[I-1])*.5,K=(f[I+n]-f[I-n])*.5,ne=(d[I+n]-d[I-n]+f[I+1]-f[I-1])*.25,fe=oe*oe+K*K+2*ne*ne;if(fe>1e-6&&(q=Math.sqrt(fe)*4*hi[u[I]]),Se){let de=pe[I-1];const Be=pe[I+1],Xe=pe[I-n],ct=pe[I+n];Be>de&&(de=Be),Xe>de&&(de=Xe),ct>de&&(de=ct),q+=de*.45}q>1&&(q=1)}const Z=pe[I];O===0&&F===0&&q===0&&Z===0?te[I]=Ns:te[I]=128.5+O*98&255|(128.5+F*98&255)<<8|(q*255+.5&255)<<16|(Z*255+.5&255)<<24;const W=I*4,ie=G[I];ue[W]=ie<=0?0:ie>=1?255:ie*255|0;const re=V[I],se=he[I],ae=ce[I];ue[W+1]=re*255|0,ue[W+2]=se*255|0,ue[W+3]=ae*255|0,(re>.02||se>0||ae>.02)&&nt++}}this.idle=this.settled&&nt===0,this.settled=nt===0}startCrack(e,t,a){const s=Re[a];let o;a===m.CRYSTAL?o=Math.floor(this.rand()*6)*(Math.PI/3)+(this.rand()-.5)*.25:o=Math.floor(this.rand()*4)*(Math.PI/2);const r=s.crack*(.5+this.rand());this.walkers.push({x:e+.5,y:t+.5,dx:Math.cos(o),dy:Math.sin(o),mat:a,life:r,branch:a===m.CRYSTAL?2:0,grace:4}),this.walkers.length<Wt&&this.walkers.push({x:e+.5,y:t+.5,dx:-Math.cos(o),dy:-Math.sin(o),mat:a,life:r*.7,branch:0,grace:4})}stepCracks(e){const t=this.w,a=this.h,s=e.presence,o=e.visMat,r=this.walkers,n=2;for(let c=r.length-1;c>=0;c--){const h=r[c];let u=!0;for(let d=0;d<n&&u;d++){h.x+=h.dx,h.y+=h.dy;const f=(this.rand()-.5)*(h.mat===m.CRYSTAL?.12:.05),v=h.dx-h.dy*f,g=h.dy+h.dx*f,b=Math.hypot(v,g);h.dx=v/b,h.dy=g/b;const p=h.x|0,x=h.y|0;if(p<1||x<1||p>=t-1||x>=a-1){u=!1;break}const y=x*t+p;if(o[y]!==h.mat||s[y]<.3){if(h.grace>0){h.grace--,this.dmg[y]=Math.max(this.dmg[y],.9);continue}u=!1;break}h.grace=2,this.dmg[y]=1;const A=-h.dy,w=h.dx,T=(h.mat===m.CRYSTAL?14:9)*this.gain;for(let L=-1;L<=1;L+=2)for(let R=1;R<=2;R++){const _=Math.round(h.x+A*L*R-.5),E=Math.round(h.y+w*L*R-.5);if(_<1||E<1||_>=t-1||E>=a-1)continue;const S=E*t+_;this.vx[S]+=A*L*T/R,this.vy[S]+=w*L*T/R}const M=this.debris;if(M.count<Lt&&this.rand()<.22){const L=M.count++;M.x[L]=h.x,M.y[L]=h.y,M.mat[L]=h.mat}if(--h.life<=0){u=!1;break}if(h.branch>0&&this.rand()<.12&&r.length<Wt){h.branch--;const L=(this.rand()<.5?1:-1)*(Math.PI/3),R=Math.cos(L),_=Math.sin(L);r.push({x:h.x,y:h.y,dx:h.dx*R-h.dy*_,dy:h.dx*_+h.dy*R,mat:h.mat,life:h.life*.6,branch:0,grace:0})}}u||(r[c]=r[r.length-1],r.pop())}}}const le=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,at=`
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
`,Ot=`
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
`,wt=`
vec3 aces(vec3 x) {
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}
vec3 toSRGB(vec3 c) { return pow(c, vec3(1.0 / 2.2)); }
`,Ga=`${le}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,ui=`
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
`,Ya=`
float shellAt(vec2 g) {
  g = wp(g);
  float c = textureLod(u_cls, g / u_grid, 1.1).r;
  float s = smoothstep(0.18, 0.62, c);
  float breathe = 1.0 + 0.05 * sin(u_time * 1.6 + g.x * 0.37 + g.y * 0.23);
  return u_shell * s * (0.55 + 0.45 * s) * breathe * inside(g);
}
`;function $a(i){return`${le}#define STYLE ${i}
#define CACHE_PASS 1
${at}
${ui}
#define heightLin shadowH
${Ot}
#undef heightLin
${Ya}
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
}`}const zt=`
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
`;function Wa(i,e){return`${le}#define STYLE ${i}
${e?"#define CACHE 1":""}
${at}
${zt}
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
}`}function Xa(i,e,t){return`${le}#define STYLE ${i}
${e?"#define DIRECT 1":""}
${t?"#define CACHE 1":""}
${at}
${zt}
${ui}
#define heightLin shadowH
${Ot}
#undef heightLin
${wt}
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
  col = toSRGB(aces(col * 1.1));
#endif
  return col;
}

void main() {
  vec2 gp = v_g;   // plate position
  vec2 g = wp(gp); // material position (v6: the matter seen here came from g, deformed)
  vec4 F = fieldB(g);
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
    vec3 pc = plateColor(gp, V0, sh0, ao0);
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
    }
    m += emitC * (0.5 + 0.5 * sin(u_time * 3.0 + g.x * 0.3));
    if (wRepl > 0.05) m += alb * energy * 0.6 * wRepl * (0.6 + 0.4 * sin(u_time * 4.0 + g.y * 0.4));
#endif
    m += blackbody(heatS) * smoothstep(0.05, 0.9, heatS) * 0.35;
    col = mix(plate, m, mw);
  }
  o = vec4(finishCol(col, g, F), 1.0);
}`}const ja=`${le}#define STYLE 3
${at}
${zt}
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
}`,Ka=`${le}#define STYLE 3
${at}
${zt}
${Ot}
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
}`,Qa=`
uniform sampler2D u_occ;
float shadowH(vec2 g, float lod) {
  float o = textureLod(u_occ, g / u_grid, lod).r;
  return max(heightLin(g, lod), smoothstep(0.15, 0.7, o) * 1.15 * inside(g));
}
#define heightLin shadowH
${Ot}
#undef heightLin
`,Za=`${le}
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
}`,Ja=`${le}
${at}
${Qa}
${wt}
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
}`,Us=`${le}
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
}`,eo=`${le}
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
}`,to=`${le}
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
${wt}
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
}`,so=`${le}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 1.0, 1.0); }`,kt=`${le}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,Is=`${le}
uniform int u_style;
uniform int u_direct;
in vec2 v_uv;
out vec4 o;
${wt}
void main() {
  vec3 top = u_style == 1 ? vec3(0.004, 0.016, 0.02) : vec3(0.012, 0.014, 0.02);
  vec3 bot = u_style == 1 ? vec3(0.002, 0.006, 0.008) : vec3(0.004, 0.005, 0.008);
  vec3 c = mix(bot, top, v_uv.y);
  if (u_direct == 1) c = toSRGB(aces(c));
  o = vec4(c, 1.0);
}`,io=`${le}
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
}`,ao=`${le}
uniform sampler2D u_src;
uniform vec2 u_dir;
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = texture(u_src, v_uv).rgb * 0.227;
  c += (texture(u_src, v_uv + u_dir * 1.385).rgb + texture(u_src, v_uv - u_dir * 1.385).rgb) * 0.316;
  c += (texture(u_src, v_uv + u_dir * 3.231).rgb + texture(u_src, v_uv - u_dir * 3.231).rgb) * 0.07;
  o = vec4(c, 1.0);
}`,oo=`${le}
uniform sampler2D u_scene;
uniform sampler2D u_bloom1;
uniform sampler2D u_bloom2;
uniform float u_bloom;
uniform float u_exposure;
uniform vec4 u_sub; // EBR: xy = part of the scene drawn this frame, zw = clamp for bilinear taps
in vec2 v_uv;
out vec4 o;
${wt}
float h12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
void main() {
  vec3 c = texture(u_scene, min(v_uv * u_sub.xy, u_sub.zw)).rgb;
  vec3 b = texture(u_bloom1, v_uv).rgb * 0.7 + texture(u_bloom2, v_uv).rgb * 0.9;
  c += b * u_bloom;
  vec2 q = v_uv - 0.5;
  c *= 1.0 - dot(q, q) * 0.55;
  c = aces(c * u_exposure);
  c = toSRGB(c);
  c += (h12(gl_FragCoord.xy) - 0.5) / 255.0;
  o = vec4(c, 1.0);
}`,Nt=[{name:"Low",pixelRatio:1,density:1,shadowSteps:5,bloom:!1,detail:0,shards:250,sparks:300,cache:2},{name:"Medium",pixelRatio:1.6,density:2,shadowSteps:7,bloom:!0,detail:.6,shards:600,sparks:700,cache:3},{name:"High",pixelRatio:2,density:2,shadowSteps:9,bloom:!0,detail:1,shards:1e3,sparks:1200,cache:4},{name:"Ultra",pixelRatio:0,density:3,shadowSteps:11,bloom:!0,detail:1,shards:1600,sparks:2e3,cache:5}],J=8,qe=16,Os=.6,Ft=36,zs=[-1,-1,0,1,2,3,4];function ro(i){let e=i*2654435761>>>0;return e^=e>>>15,e=Math.imul(e,2246822519)>>>0,e^=e>>>13,(e>>>8)/16777216}class no{constructor(e,t,a,s,o="materials"){l(this,"kind","engine");l(this,"view");l(this,"heatView",!1);l(this,"fieldF");l(this,"fieldHalf",!0);l(this,"lost",!1);l(this,"onLost",null);l(this,"onRestored",null);l(this,"style");l(this,"gl");l(this,"hdr",!1);l(this,"direct",!1);l(this,"vs");l(this,"occ");l(this,"levelApplied",-1);l(this,"cachePer",-1);l(this,"b2aCarry");l(this,"b2aParity",0);l(this,"time",0);l(this,"touch",{x:0,y:0,s:0,on:!1});l(this,"shards");l(this,"sparks");l(this,"frameMs",0);l(this,"uploadMs",0);l(this,"drawCalls",0);l(this,"tris",0);l(this,"instCount",0);l(this,"restores",0);l(this,"profile",!1);l(this,"phases",{});l(this,"syncPx",new Uint8Array(4));l(this,"dbgUpBytes",0);l(this,"dbgPhysUp",!1);l(this,"gpuT",null);l(this,"skip",new Set);l(this,"syncFb",null);l(this,"P",{});l(this,"texField");l(this,"texAttr");l(this,"texOcc");l(this,"texCls");l(this,"texDyn");l(this,"texPhys");l(this,"texFlow");l(this,"dyn6");l(this,"dynamics",!0);l(this,"dynBuilt",!1);l(this,"physZero",!0);l(this,"physMs",0);l(this,"cache",null);l(this,"useCache",!1);l(this,"cacheEnabled",!0);l(this,"v7",!0);l(this,"v7Built",!1);l(this,"v7Shader",!1);l(this,"progSets",new Map);l(this,"cacheValid",!1);l(this,"texValid",!1);l(this,"tilesX");l(this,"tilesY");l(this,"tileChg");l(this,"tileDirty");l(this,"prev7");l(this,"prevTouch",{x:0,y:0,s:0});l(this,"cacheShare",1);l(this,"uploadsSkipped",0);l(this,"off7",new Set);l(this,"why7",{field:0,cls:0,dyn:0,phys:0,occ:0,shell:0,touch:0,full:0,tiles:0,b2a:0,ebr:0});l(this,"ebrScale",.8);l(this,"ebrIn",2);l(this,"ebrOut",45);l(this,"ebrArmed",!1);l(this,"ebrBusyN",0);l(this,"ebrMisses",[]);l(this,"ebrBusyRun",0);l(this,"ebrCalmRun",0);l(this,"ebrOn",!1);l(this,"sceneFrac",1);l(this,"quad");l(this,"relief",new Map);l(this,"micro",[]);l(this,"instBuf");l(this,"instF32");l(this,"instU8");l(this,"instAB");l(this,"kindCount",new Int32Array(6));l(this,"kindOff",new Int32Array(6));l(this,"partVao");l(this,"partBuf");l(this,"scene",null);l(this,"bloomA",[]);l(this,"bloomB",[]);l(this,"mats");this.canvas=e,this.gw=t,this.gh=a,this.quality=s,this.view=new Ua(t,a),this.style=Fs[o],this.mats=Cs(this.style),this.vs=new Ia(t,a),this.dyn6=new qa(t,a),this.fieldF=new Float32Array(t*a*4),this.applyStyleShapes(),this.occ=new Uint8Array(t*a),this.tilesX=Math.ceil((t+J*2)/qe),this.tilesY=Math.ceil((a+J*2)/qe),this.tileChg=new Uint8Array(this.tilesX*this.tilesY),this.tileDirty=new Uint8Array(this.tilesX*this.tilesY),this.b2aCarry=new Uint8Array(this.tilesX*this.tilesY),this.prev7={field:new Uint8Array(t*a*4),attr:new Uint8Array(t*a*4),cls:new Uint8Array(t*a*4),dyn:new Float32Array(t*a*2),phys:new Uint8Array(t*a*4),flow:new Uint8Array(t*a*4),occ:new Uint8Array(t*a)};const r=t*a*3;this.instAB=new ArrayBuffer(r*20),this.instF32=new Float32Array(this.instAB),this.instU8=new Uint8Array(this.instAB),this.shards=new Ps(1600),this.sparks=new Ps(2e3);const n=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!n)throw new Error("WebGL 2 unavailable");this.initGL(n),e.addEventListener("webglcontextlost",c=>{c.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(n),this.lost=!1,this.restores++,this.levelApplied=-1,this.onRestored?.()}catch(c){console.warn("engine rebuild failed",c)}})}mark(e,t){if(this.gpuT&&this.gpuT.lap(e),!this.profile)return t;const a=this.gl;if(!this.syncFb){const r=a.createTexture();a.bindTexture(a.TEXTURE_2D,r),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,1,1,0,a.RGBA,a.UNSIGNED_BYTE,null),this.syncFb=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,this.syncFb),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,r,0)}const s=a.getParameter(a.FRAMEBUFFER_BINDING);a.bindFramebuffer(a.FRAMEBUFFER,this.syncFb),a.readPixels(0,0,1,1,a.RGBA,a.UNSIGNED_BYTE,this.syncPx),a.bindFramebuffer(a.FRAMEBUFFER,s);const o=performance.now();return this.phases[e]=(this.phases[e]??0)*.8+(o-t)*.2,o}applyStyleShapes(){this.vs.shapes=this.style.mats.map(e=>e?e.shape:{depth:0,cover:0,grain:0}),this.vs.maxDepth=this.style.maxDepth,this.vs.waveGain=this.style.wave??0}setStyle(e){this.style.id!==e&&(this.style=Fs[e],this.mats=Cs(this.style),this.applyStyleShapes(),this.vs.lastTick=-1,this.buildPrograms())}initGL(e){this.gl=e,this.relief.clear(),this.progSets.clear();const t=e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float");this.hdr=!!t,this.direct=!this.hdr,this.buildPrograms();const a=(r,n,c,h,u,d,f=e.UNSIGNED_BYTE)=>{const v=e.createTexture();return e.bindTexture(e.TEXTURE_2D,v),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,u?d?e.LINEAR_MIPMAP_LINEAR:e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,u?e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,c,r,n,0,h,f,null),d&&e.generateMipmap(e.TEXTURE_2D),v};e.pixelStorei(e.UNPACK_ALIGNMENT,1),this.fieldHalf=this.hdr,this.texField=this.fieldHalf?a(this.gw,this.gh,e.RGBA16F,e.RGBA,!0,!0,e.FLOAT):a(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texAttr=a(this.gw,this.gh,e.RGBA8,e.RGBA,!1,!1),this.texOcc=a(this.gw,this.gh,e.R8,e.RED,!0,!0),this.texCls=a(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texDyn=a(this.gw,this.gh,e.RG16F,e.RG,!0,!1,e.FLOAT),this.texPhys=a(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.texFlow=a(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.physZero=!1,this.cache=null,this.texValid=!1,this.cacheValid=!1,this.quad=e.createVertexArray(),e.bindVertexArray(this.quad);const s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.instBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.bufferData(e.ARRAY_BUFFER,this.instAB.byteLength,e.DYNAMIC_DRAW),this.micro=Ha().map((r,n)=>Bs[n]?Va(r):r).map(r=>{const n=e.createVertexArray();e.bindVertexArray(n);const c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,r.pos,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);const h=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferData(e.ARRAY_BUFFER,r.nrm,e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,0,0);const u=e.createBuffer();return e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,u),e.bufferData(e.ELEMENT_ARRAY_BUFFER,r.idx,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.enableVertexAttribArray(2),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribDivisor(3,1),{vao:n,count:r.idx.length}}),this.partVao=e.createVertexArray(),e.bindVertexArray(this.partVao);const o=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.partBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.partBuf),e.bufferData(e.ARRAY_BUFFER,2e3*Je*4,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Je*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,Je*4,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null),this.scene=null,this.syncFb=null,this.bloomA=[],this.bloomB=[]}get physOn(){return this.dynamics&&(this.style.phys??0)>0}buildPrograms(){const e=this.gl,t=ks[this.style.id],a=this.useCache,s=this.physOn;this.dynBuilt=s,this.v7Built=this.v7,this.v7Shader=this.v7&&!this.off7.has("shader"),this.cacheValid=!1,this.texValid=!1;const o=(s?`#define DYN 1
`:"")+(this.v7Shader?`#define V7 1
`:""),r=h=>o?h.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+o):h,n=`${t}|${a}|${this.direct}|${o}`,c=this.progSets.get(n);if(c){this.P=c;return}if(this.progSets.size>=4){const[h,u]=this.progSets.entries().next().value;if(this.progSets.delete(h),u!==this.P)for(const d of Object.values(u))e.deleteProgram(d.prog)}this.P={surface:X(e,r(Wa(t,a)),r(Xa(t,this.direct,a)),"surface"),cache:X(e,Ga,r($a(t)),"cache"),...a&&t===3?{shell:X(e,r(ja),r(Ka),"shell")}:{},nano:X(e,r(Za),r(Ja),"nano"),spark:X(e,Us,eo,"spark"),shard:X(e,Us,to,"shard"),bg:X(e,kt,Is,"bg"),bgFar:X(e,so,Is,"bg-far"),bright:X(e,kt,io,"bright"),blur:X(e,kt,ao,"blur"),comp:X(e,kt,oo,"composite")},this.progSets.set(n,this.P)}reliefMesh(e){const t=this.relief.get(e);if(t)return t;const a=this.gl,s=Oa(-J,-J,this.gw+J,this.gh+J,e),o=a.createVertexArray();a.bindVertexArray(o);const r=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,r),a.bufferData(a.ARRAY_BUFFER,s.pos,a.STATIC_DRAW),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0);const n=a.createBuffer();a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,n),a.bufferData(a.ELEMENT_ARRAY_BUFFER,s.idx,a.STATIC_DRAW),a.bindVertexArray(null);const c={vao:o,count:s.idx.length,type:a.UNSIGNED_INT};return this.relief.set(e,c),c}get level(){return Nt[this.quality.level]}resize(e,t,a,s=0,o=0,r=0,n=0){this.view.layout(e,t,a,s,o,r,n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}freeT(e){if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.tex),e.depth&&t.deleteRenderbuffer(e.depth)}makeT(e,t,a){const s=this.gl,o=s.createTexture();s.bindTexture(s.TEXTURE_2D,o),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texImage2D(s.TEXTURE_2D,0,s.RGBA16F,e,t,0,s.RGBA,s.HALF_FLOAT,null);const r=s.createFramebuffer();s.bindFramebuffer(s.FRAMEBUFFER,r),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,o,0);let n=null;a&&(n=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,n),s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_COMPONENT24,e,t),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,n));const c=s.checkFramebufferStatus(s.FRAMEBUFFER)===s.FRAMEBUFFER_COMPLETE;s.bindFramebuffer(s.FRAMEBUFFER,null);const h={fb:r,tex:o,depth:n,w:e,h:t};return c?h:(this.freeT(h),null)}applyQuality(){const e=this.quality.level,t=this.v7?this.quality.scale:1,a=e+t*16;if(a===this.levelApplied)return;this.levelApplied=a;const s=Nt[e],o=this.view,r=(s.pixelRatio===0?o.dpr:Math.min(o.dpr,s.pixelRatio))*t,n=Math.max(1,Math.round(o.cssW*r)),c=Math.max(1,Math.round(o.cssH*r));if((this.canvas.width!==n||this.canvas.height!==c)&&(this.canvas.width=n,this.canvas.height=c),this.freeT(this.scene),this.bloomA.forEach(u=>this.freeT(u)),this.bloomB.forEach(u=>this.freeT(u)),this.scene=null,this.bloomA=[],this.bloomB=[],this.hdr)if(this.scene=this.makeT(n,c,!0),!this.scene)this.hdr=!1,this.direct=!0,this.buildPrograms();else for(const u of[2,4,8]){const d=this.makeT(Math.max(1,Math.round(n/u)),Math.max(1,Math.round(c/u)),!1),f=this.makeT(Math.max(1,Math.round(n/u)),Math.max(1,Math.round(c/u)),!1);d&&f&&(this.bloomA.push(d),this.bloomB.push(f))}this.v7&&this.cache!==null&&this.cachePer===s.cache&&this.useCache===(this.hdr&&this.cacheEnabled)||this.buildCache(s.cache),this.cachePer=s.cache,this.shards.cap=Math.min(this.shards.capacity,s.shards),this.sparks.cap=Math.min(this.sparks.capacity,s.sparks)}freeCache(){const e=this.cache;if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.a),t.deleteTexture(e.b),this.cache=null}buildCache(e){const t=this.gl;this.freeCache();let a=this.hdr&&this.cacheEnabled;if(a){const s=(this.gw+J*2)*e+1,o=(this.gh+J*2)*e+1,r=()=>{const u=t.createTexture();return t.bindTexture(t.TEXTURE_2D,u),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,s,o,0,t.RGBA,t.HALF_FLOAT,null),u},n=r(),c=r(),h=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,h),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT1,t.TEXTURE_2D,c,0),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),a=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),a?this.cache={fb:h,a:n,b:c,w:s,h:o}:(t.deleteFramebuffer(h),t.deleteTexture(n),t.deleteTexture(c))}this.cacheValid=!1,a!==this.useCache&&(this.useCache=a,this.buildPrograms())}diff7(e,t){const a=this.vs,s=this.prev7,o=this.gw,r=this.gw*this.gh,n=a.field,c=a.attr,h=a.cls,u=a.dyn,d=this.dyn6.phys,f=this.dyn6.flow,v=this.occ,g=this.tilesX,b=this.tileChg,p=this.physOn,x=this.style.id==="nano",y=this.style.id==="materials"&&(this.style.shell??0)>0;b.fill(0);let A=!1;const w=this.why7;w.field=w.cls=w.dyn=w.phys=w.occ=w.shell=w.touch=0;for(let _=0;_<r;_++){const E=_*4;let S=!1;if(n[E]!==s.field[E]||n[E+1]!==s.field[E+1]||n[E+3]!==s.field[E+3]?(S=!0,e.field=!0,w.field++):n[E+2]!==s.field[E+2]&&(e.field=!0),(h[E]!==s.cls[E]||h[E+1]!==s.cls[E+1]||h[E+2]!==s.cls[E+2]||h[E+3]!==s.cls[E+3])&&(S=!0,e.cls=!0,w.cls++),u[_*2]!==s.dyn[_*2]?(S=!0,e.dyn=!0,w.dyn++):u[_*2+1]!==s.dyn[_*2+1]&&(e.dyn=!0),!e.attr&&(c[E]!==s.attr[E]||c[E+1]!==s.attr[E+1]||c[E+2]!==s.attr[E+2]||c[E+3]!==s.attr[E+3])&&(e.attr=!0),p&&(d[E]!==s.phys[E]||d[E+1]!==s.phys[E+1]||d[E+3]!==s.phys[E+3]||f[E+3]!==s.flow[E+3]?(S=!0,e.phys=!0,w.phys++):(d[E+2]!==s.phys[E+2]||f[E]!==s.flow[E]||f[E+1]!==s.flow[E+1]||f[E+2]!==s.flow[E+2])&&(e.phys=!0)),t&&v[_]!==s.occ[_]&&(e.occ=!0,x&&(S=!0,w.occ++)),y&&h[E]>0&&(S=!0,w.shell++),S){A=!0;const k=_%o,N=_/o|0;b[(N+J>>4)*g+(k+J>>4)]=1}}const T=this.touch,M=this.prevTouch;if((T.s>0||M.s>0)&&(T.s!==M.s||T.x!==M.x||T.y!==M.y)){A=!0,w.touch=1;for(const _ of[T,M]){const E=Math.max(0,Math.floor((_.x-Ft+J)/qe)),S=Math.min(g-1,Math.floor((_.x+Ft+J)/qe)),k=Math.max(0,Math.floor((_.y-Ft+J)/qe)),N=Math.min(this.tilesY-1,Math.floor((_.y+Ft+J)/qe));for(let D=k;D<=N;D++)for(let G=E;G<=S;G++)b[D*g+G]=1}}if(!A)return this.tileDirty.fill(0),!1;const L=this.tilesY,R=this.tileDirty;for(let _=0;_<L;_++)for(let E=0;E<g;E++){let S=0;for(let k=-1;k<=1&&!S;k++){const N=_+k;if(!(N<0||N>=L))for(let D=-1;D<=1;D++){const G=E+D;if(G>=0&&G<g&&b[N*g+G]){S=1;break}}}R[_*g+E]=S}return!0}keep7(e){const t=this.vs,a=this.prev7;a.field.set(t.field),a.attr.set(t.attr),a.cls.set(t.cls),a.dyn.set(t.dyn),this.physOn&&(a.phys.set(this.dyn6.phys),a.flow.set(this.dyn6.flow)),e&&a.occ.set(this.occ),this.prevTouch.x=this.touch.x,this.prevTouch.y=this.touch.y,this.prevTouch.s=this.touch.s}snap(){this.vs.lastTick=-1}setTouch(e,t,a){this.touch.on=a,a&&(this.touch.x=e,this.touch.y=t),this.vs.touch.on=a,a&&(this.vs.touch.x=e,this.vs.touch.y=t)}spawnEvents(e){const t=this.vs.events,a=this.style,s=this.level,o=Math.min(t.count,s.shards>500?140:60);for(let n=0;n<o;n++){const c=t.count<=o?n:Math.floor(n*t.count/o),h=t.x[c]+.5,u=t.y[c]+.5,d=t.mat[c],f=a.mats[d]?.albedo??[1,1,1],v=a.id==="materials";if(t.kind[c]===Pt){const g=e.temp[t.y[c]*e.w+t.x[c]]>.6;if(v&&d===m.CRYSTAL){for(let b=0;b<3;b++){const p=Math.random()*Math.PI*2,x=4+Math.random()*6;this.shards.spawn(h,u,1.4,Math.cos(p)*x,Math.sin(p)*x-2,4+Math.random()*5,.7+Math.random()*.7,.22+Math.random()*.2,f[0]*.8+.2,f[1]*.8+.2,f[2]*.8+.2,NaN,NaN,1)}this.sparks.spawn(h,u,1.8,0,0,0,.45,1.1,f[0],f[1],f[2],NaN,NaN,3,0)}else if(v&&d===m.REPLICATOR){const b=Math.random()*Math.PI*2,p=1.5+Math.random()*2.5;this.shards.spawn(h,u,1.2,Math.cos(b)*p,Math.sin(b)*p,2+Math.random()*2,.9+Math.random()*.7,.26+Math.random()*.18,f[0],f[1],f[2],NaN,NaN,2,.6),Math.random()<.6&&this.sparks.spawn(h,u,1.6,(Math.random()-.5)*2,(Math.random()-.5)*2,1+Math.random(),1.4+Math.random()*1.2,.18,.5,.95,.75,NaN,NaN,1,-.15)}else if(v&&d===m.MESH){for(let b=0;b<2;b++){const p=Math.random()*Math.PI*2,x=2+Math.random()*4;this.shards.spawn(h,u,1,Math.cos(p)*x,Math.sin(p)*x-1,2+Math.random()*3,.6+Math.random()*.6,.2,.5,.52,.6,NaN,NaN,3)}this.sparks.spawn(h,u,1.3,(Math.random()-.5)*4,(Math.random()-.5)*4,1.5,.6,.2,.55,.7,1,NaN,NaN,2,.1)}else{const b=d===m.REPLICATOR?1:2;for(let p=0;p<b;p++){const x=Math.random()*Math.PI*2,y=2+Math.random()*5;this.shards.spawn(h,u,1.2,Math.cos(x)*y,Math.sin(x)*y-2,3+Math.random()*5,.7+Math.random()*.8,.16+Math.random()*.18,f[0],f[1],f[2])}}g&&this.sparks.spawn(h,u,1.5,(Math.random()-.5)*6,-3-Math.random()*4,2+Math.random()*3,.5+Math.random()*.5,.35,1,.45,.12)}else if(t.kind[c]===as){const g=Math.random()*Math.PI*2,b=2+Math.random()*2.5,p=v?d===m.CRYSTAL?3:d===m.REPLICATOR?1:d===m.MESH?2:0:0,x=p===2?b*1.8:b;this.sparks.spawn(h+Math.cos(g)*x,u+Math.sin(g)*x,2.5,0,0,0,.32,p===2?.25:.4,f[0]*.9+.2,f[1]*.9+.2,f[2]*.9+.2,h,u,p)}}const r=this.vs.field;for(let n=0;n<24;n++){const c=Math.random()*e.n|0;if(r[c*4+2]>170&&Math.random()<.5){const h=e.params.gx,u=e.params.gy;this.sparks.spawn(c%e.w+Math.random(),(c/e.w|0)+Math.random(),1+Math.random()*2,-h*3+(Math.random()-.5)*2,-u*3-Math.random()*3-(u===0?2:0),1+Math.random()*2,.8+Math.random()*.9,.22,1,.42+Math.random()*.2,.1)}}}spawnDebris(){const e=this.dyn6.debris,t=this.style;for(let a=0;a<e.count;a++){const s=e.mat[a],o=t.mats[s]?.albedo??[1,1,1],r=Math.random()*Math.PI*2,n=1.5+Math.random()*3;s===m.CRYSTAL?this.shards.spawn(e.x[a],e.y[a],1.6,Math.cos(r)*n,Math.sin(r)*n,3+Math.random()*4,.6+Math.random()*.6,.18+Math.random()*.14,o[0]*.8+.2,o[1]*.8+.2,o[2]*.8+.2,NaN,NaN,1):this.shards.spawn(e.x[a],e.y[a],1.4,Math.cos(r)*n,Math.sin(r)*n,2+Math.random()*3,.5+Math.random()*.5,.16,.5,.52,.6,NaN,NaN,3)}}packInstances(e){const t=this.vs,a=t.presence,s=t.visMat,o=this.gw,r=e.n,n=this.kindCount,c=this.style.id==="materials";n.fill(0);for(let g=0;g<r;g++){const b=s[g];if(b===0||a[g]<.02||c&&b!==m.MESH)continue;const p=zs[b];if(!(p<0)&&(n[p]++,b===m.MESH)){const y=g%o+1<o?e.type[g+1]:0,A=g+o<r?e.type[g+o]:0;(y===m.MESH||y===m.WALL)&&n[5]++,(A===m.MESH||A===m.WALL)&&n[5]++}}let h=0;for(let g=0;g<6;g++)this.kindOff[g]=h,h+=n[g];const u=this.kindOff.slice(),d=this.instF32,f=this.instU8,v=(g,b,p,x,y,A,w)=>{const T=u[g]++;d[T*5]=b,d[T*5+1]=p,d[T*5+2]=x,d[T*5+3]=y;const M=T*20+16;f[M]=w,f[M+1]=e.energy[A],f[M+2]=e.gene[A],f[M+3]=Math.min(255,e.temp[A]*255)|0};for(let g=0;g<r;g++){const b=s[g];if(b===0||a[g]<.02||c&&b!==m.MESH)continue;const p=zs[b];if(p<0)continue;const x=g%o,y=g/o|0;if(v(p,x,y,a[g],ro(g),g,b),b===m.MESH){const A=x+1<o?e.type[g+1]:0,w=g+o<r?e.type[g+o]:0;(A===m.MESH||A===m.WALL)&&v(5,x,y,a[g],0,g,b),(w===m.MESH||w===m.WALL)&&v(5,x,y,a[g],-Math.PI/2,g,b)}}return h}organicRows(){const e=this.vs.cls,t=this.gw;let a=!1,s=-1,o=-1;for(let r=0;r<e.length;r+=4){const n=e[r];if(n>0){const c=(r>>2)/t|0;s<0&&(s=c),o=c,n>40&&(a=!0)}}return a?[s,o]:null}bindCommon(e){const t=this.gl,a=e.u,s=this.style,o=this.level;t.useProgram(e.prog),t.uniformMatrix4fv(a.u_viewProj,!1,this.view.viewProj),t.uniform2f(a.u_grid,this.gw,this.gh),t.uniform1f(a.u_maxDepth,s.maxDepth),t.uniform4fv(a.u_iso,s.iso),t.uniform4f(a.u_touch,this.touch.x,this.touch.y,this.touch.s,3.5),t.uniform1f(a.u_time,this.time),t.uniform3fv(a.u_eye,this.view.eye),t.uniform3fv(a.u_lightDir,s.light.dir),t.uniform3fv(a.u_lightCol,s.light.color),t.uniform1f(a.u_detail,o.detail),t.uniform1i(a.u_shadowSteps,o.shadowSteps),t.uniform4fv(a.u_mA,this.mats.A),t.uniform4fv(a.u_mB,this.mats.B),t.uniform3fv(a.u_mE,this.mats.E),t.uniform4fv(a.u_plate,s.plate),t.uniform1i(a.u_direct,this.direct?1:0),t.uniform1f(a.u_heatView,this.heatView?1:0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texField),t.uniform1i(a.u_field,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.texAttr),t.uniform1i(a.u_attr,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.texOcc),t.uniform1i(a.u_occ,2),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.texCls),t.uniform1i(a.u_cls,3),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,this.texDyn),t.uniform1i(a.u_dyn,4),a.u_phys&&(t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,this.texPhys),t.uniform1i(a.u_phys,7)),a.u_flow&&(t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,this.texFlow),t.uniform1i(a.u_flow,8)),t.uniform1f(a.u_wave,s.wave??0),t.uniform1f(a.u_shell,s.shell??0);const r=.5/o.cache;t.uniform4f(a.u_cacheRect,-J-r,-J-r,this.gw+J+r,this.gh+J+r),this.cache&&a.u_cacheA&&(t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,this.cache.a),t.uniform1i(a.u_cacheA,5),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,this.cache.b),t.uniform1i(a.u_cacheB,6))}draw(e,t,a){const s=this.gl;if(this.lost||s.isContextLost())return;const o=performance.now();this.gpuT?.frameStart(),this.dbgUpBytes=0,this.dbgPhysUp=!1;let r=this.mark("pre",o);this.applyQuality();const n=this.level,c=Math.min(Math.max(a,0),100)/1e3;this.time=(this.time+c)%3600,this.touch.s+=((this.touch.on?1:0)-this.touch.s)*(1-Math.exp(-c*14));const h=this.vs.update(e,Math.min(a,100));if(h?(this.shards.clear(),this.sparks.clear()):this.spawnEvents(e),this.quality.fine!==this.v7&&(this.quality.fine=this.v7,this.quality.scaleIdx=0),(this.physOn!==this.dynBuilt||this.v7!==this.v7Built||(this.v7&&!this.off7.has("shader"))!==this.v7Shader)&&this.buildPrograms(),this.physOn){const B=performance.now();this.dyn6.update(e,this.vs,Math.min(a,100),h,this.vs.touch),this.spawnDebris(),this.dyn6.idle&&this.physZero||(s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,this.texPhys),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.dyn6.phys),s.bindTexture(s.TEXTURE_2D,this.texFlow),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.dyn6.flow),this.physZero=this.dyn6.idle,this.dbgPhysUp=!0),this.physMs=this.physMs*.9+(performance.now()-B)*.1}const u=this.vs.presence,d=this.style.id==="nano"||this.style.id==="materials";if(this.style.id==="nano")for(let B=0;B<this.occ.length;B++)this.occ[B]=u[B]*255|0;else if(d){const B=this.vs.visMat;for(let P=0;P<this.occ.length;P++)this.occ[P]=B[P]===m.MESH?u[P]*255|0:0}const f=d,v={field:!0,attr:!0,cls:!0,dyn:!0,phys:!0,occ:!0};let g=!0,b=!0;this.v7&&(this.texValid&&this.cacheValid&&!h&&(v.field=v.attr=v.cls=v.dyn=v.phys=v.occ=!1,b=this.diff7(v,f),g=!1,this.ebrPlan(a),b=this.b2aPlan(b)||b),(!this.cacheValid||h)&&(g=!0,b=!0),h&&(this.ebrOn=!1,this.ebrBusyRun=0,this.ebrCalmRun=0),(!this.texValid||h)&&(v.field=v.attr=v.cls=v.dyn=v.occ=!0),this.off7.has("tiles")&&(g=!0,b=!0),this.off7.has("uploads")&&(v.field=v.attr=v.cls=v.dyn=v.phys=v.occ=!0)),s.activeTexture(s.TEXTURE0);let p=0;if(v.field){if(s.bindTexture(s.TEXTURE_2D,this.texField),this.fieldHalf){const B=this.vs.field,P=this.fieldF;for(let H=0;H<B.length;H++)P[H]=B[H]*(1/255);s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.FLOAT,this.fieldF)}else s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.field);s.generateMipmap(s.TEXTURE_2D)}else p++;v.attr?(s.bindTexture(s.TEXTURE_2D,this.texAttr),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.attr)):p++,v.cls?(s.bindTexture(s.TEXTURE_2D,this.texCls),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.cls),s.generateMipmap(s.TEXTURE_2D)):p++,v.dyn?(s.bindTexture(s.TEXTURE_2D,this.texDyn),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RG,s.FLOAT,this.vs.dyn)):p++,f&&(v.occ?(s.bindTexture(s.TEXTURE_2D,this.texOcc),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RED,s.UNSIGNED_BYTE,this.occ),s.generateMipmap(s.TEXTURE_2D)):p++),this.uploadsSkipped=p;{const B=this.gw*this.gh;let P=0;v.field&&(P+=B*(this.fieldHalf?16:4)),v.attr&&(P+=B*4),v.cls&&(P+=B*4),v.dyn&&(P+=B*8),f&&v.occ&&(P+=B),this.dbgPhysUp&&(P+=B*8),this.dbgUpBytes=P}this.v7&&(this.keep7(f),this.texValid=!0);let x=0;f&&(x=this.packInstances(e),s.bindBuffer(s.ARRAY_BUFFER,this.instBuf),s.bufferSubData(s.ARRAY_BUFFER,0,this.instU8,0,x*20),this.dbgUpBytes+=x*20),this.instCount=x,this.shards.step(c,e.params.gx,e.params.gy,14,1.2),this.sparks.step(c,e.params.gx,e.params.gy,2,1.8);const y=this.shards.pack(!1),A=this.sparks.pack(!0);this.uploadMs=performance.now()-o,r=this.mark("upload",r);let w=0;const T=this.view;T.update();const M=T.viewM,L=[M[0],M[4],M[8]],R=[M[1],M[5],M[9]],_=this.v7&&!this.off7.has("b1");if(this.cache&&this.useCache){const B=this.cache;s.bindFramebuffer(s.FRAMEBUFFER,B.fb),s.viewport(0,0,B.w,B.h),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.activeTexture(s.TEXTURE5),s.bindTexture(s.TEXTURE_2D,null),s.activeTexture(s.TEXTURE6),s.bindTexture(s.TEXTURE_2D,null);const P=this.P.cache;if(this.why7.full=!this.v7||g?1:0,this.why7.tiles=0,!this.v7||g)this.b2aCarry.fill(0),this.why7.b2a=0,_&&s.clear(s.COLOR_BUFFER_BIT),s.useProgram(P.prog),this.bindCommon(P),s.bindVertexArray(this.quad),s.drawArrays(s.TRIANGLE_STRIP,0,4),w++,this.cacheShare=this.cacheShare*.9+.1;else if(b){s.useProgram(P.prog),this.bindCommon(P),s.bindVertexArray(this.quad),s.enable(s.SCISSOR_TEST);const H=n.cache,z=this.tilesX,j=this.tilesY,te=this.tileDirty,ue=(V,he,ce)=>V>=ce?he:V*qe*H;let pe=0;for(let V=0;V<j;V++){let he=0;for(;he<z;){if(!te[V*z+he]){he++;continue}let ce=he;for(;ce+1<z&&te[V*z+ce+1];)ce++;let Se=V;const nt=O=>{for(let F=he;F<=ce;F++)if(!te[O*z+F])return!1;return(he===0||!te[O*z+he-1])&&(ce===z-1||!te[O*z+ce+1])};for(;Se+1<j&&nt(Se+1);)Se++;const Y=ue(he,B.w,z),$=ue(ce+1,B.w,z),U=ue(V,B.h,j),I=ue(Se+1,B.h,j);s.scissor(Y,U,$-Y,I-U),s.drawArrays(s.TRIANGLE_STRIP,0,4),w++;for(let O=V;O<=Se;O++)for(let F=he;F<=ce;F++)te[O*z+F]=0,pe++;he=ce+1}}s.disable(s.SCISSOR_TEST),this.cacheShare=this.cacheShare*.9+pe/(z*j)*.1,this.why7.tiles=pe}else this.cacheShare*=.9;this.cacheValid=!0,r=this.mark("cache",r)}const E=this.scene;s.bindFramebuffer(s.FRAMEBUFFER,E?E.fb:null);const S=this.v7?this.quality.scale:1,k=E&&this.ebrOn?Math.min(1,this.ebrScale/S):1,N=E?Math.max(1,Math.round(E.w*k)):this.canvas.width,D=E?Math.max(1,Math.round(E.h*k)):this.canvas.height;this.sceneFrac=k,this.why7.ebr=k<1?1:0,s.viewport(0,0,N,D),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.depthMask(!0),s.clear(_?s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT:s.DEPTH_BUFFER_BIT);let G=w,Me=0;const Ie=this.v7,be=this.reliefMesh(n.density),Et=B=>{const P=B?this.P.bgFar:this.P.bg;s.useProgram(P.prog),s.uniform1i(P.u.u_style,ks[this.style.id]),s.uniform1i(P.u.u_direct,this.direct?1:0),s.bindVertexArray(this.quad),s.drawArrays(s.TRIANGLE_STRIP,0,4),G++},ot=()=>{if(!(f&&x>0))return;const B=this.P.nano;this.bindCommon(B);for(let P=0;P<6;P++){const H=this.kindCount[P];if(!H)continue;const j=this.style.id==="materials"&&(P===2||P===5)&&(n.detail<1||H>2500)?P===2?6:7:P,te=this.micro[j];Ie&&Bs[j]&&!this.off7.has("cull")&&!this.off7.has("cull"+j)?s.enable(s.CULL_FACE):s.disable(s.CULL_FACE),s.bindVertexArray(te.vao),s.bindBuffer(s.ARRAY_BUFFER,this.instBuf);const ue=this.kindOff[P]*20;s.vertexAttribPointer(2,4,s.FLOAT,!1,20,ue),s.vertexAttribPointer(3,4,s.UNSIGNED_BYTE,!0,20,ue+16),s.uniform1i(B.u.u_kind,P),s.uniform1f(B.u.u_zBase,this.style.id==="materials"?.55:0),s.uniform1i(B.u.u_v5,this.style.id==="materials"?1:0),s.drawElementsInstanced(s.TRIANGLES,te.count,s.UNSIGNED_SHORT,0,H),G++,Me+=te.count/3*H}s.disable(s.CULL_FACE)},rt=()=>{this.bindCommon(this.P.surface),s.bindVertexArray(be.vao),this.skip.has("surface")||s.drawElements(s.TRIANGLES,be.count,be.type,0),G++,Me+=be.count/3};!Ie||this.off7.has("order")?(Et(!1),s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),rt(),r=this.mark("surface",r),ot()):(s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),ot(),r=this.mark("micro",r),s.depthFunc(s.LESS),rt(),s.depthFunc(s.LEQUAL),s.depthMask(!1),Et(!0),s.depthMask(!0),r=this.mark("surface",r));const Oe=this.P.shell,ze=Oe&&n.detail>0&&(this.style.shell??0)>0?this.organicRows():null;if(Oe&&ze){if(this.bindCommon(Oe),s.bindVertexArray(be.vao),s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.depthMask(!1),!Ie||this.off7.has("shellrows"))s.drawElements(s.TRIANGLES,be.count,be.type,0);else{const B=n.density,P=(this.gw+J*2)*B,H=(this.gh+J*2)*B,z=Math.max(0,Math.floor((ze[0]-10+J)*B)),j=Math.min(H,Math.ceil((ze[1]+11+J)*B));j>z&&s.drawElements(s.TRIANGLES,(j-z)*P*6,be.type,z*P*6*4)}s.depthMask(!0),s.disable(s.BLEND),G++,Me+=be.count/3}if(Ie?r=this.mark("shell",r):r=this.mark("micro",r),y+A>0&&!this.skip.has("particles")){s.bindVertexArray(this.partVao),s.bindBuffer(s.ARRAY_BUFFER,this.partBuf);const B=(P,H,z)=>{s.bufferSubData(s.ARRAY_BUFFER,0,P.out,0,H*Je),s.useProgram(z.prog),s.uniformMatrix4fv(z.u.u_viewProj,!1,T.viewProj),s.uniform3fv(z.u.u_camR,L),s.uniform3fv(z.u.u_camU,R),s.uniform3fv(z.u.u_eye,T.eye),s.uniform3fv(z.u.u_lightDir,this.style.light.dir),s.uniform3fv(z.u.u_lightCol,this.style.light.color),s.uniform1i(z.u.u_direct,this.direct?1:0),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,H),G++,Me+=H*2};y&&(s.enable(s.BLEND),s.blendFunc(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA),B(this.shards,y,this.P.shard)),A&&(s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE),s.depthMask(!1),B(this.sparks,A,this.P.spark),s.depthMask(!0)),s.disable(s.BLEND)}if(s.disable(s.DEPTH_TEST),r=this.mark("particles",r),E&&_&&E.depth&&s.invalidateFramebuffer(s.FRAMEBUFFER,[s.DEPTH_ATTACHMENT]),E){const B=n.bloom&&this.bloomA.length===3&&!this.skip.has("bloom");if(s.bindVertexArray(this.quad),B){const H=(V,he,ce,Se)=>{s.bindFramebuffer(s.FRAMEBUFFER,ce.fb),s.viewport(0,0,ce.w,ce.h),_&&s.clear(s.COLOR_BUFFER_BIT),s.useProgram(V.prog),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,he),s.uniform1i(V.u.u_src,0),Se(V.u),s.drawArrays(s.TRIANGLE_STRIP,0,4),G++},[z,j,te]=this.bloomA,[,ue,pe]=this.bloomB;H(this.P.bright,E.tex,z,V=>{s.uniform2f(V.u_texel,.5/E.w,.5/E.h),s.uniform4f(V.u_sub,N/E.w,D/E.h,(N-.5)/E.w,(D-.5)/E.h)}),H(this.P.blur,z.tex,j,V=>s.uniform2f(V.u_dir,1/z.w,0)),H(this.P.blur,j.tex,ue,V=>s.uniform2f(V.u_dir,1/j.w,0)),H(this.P.blur,ue.tex,j,V=>s.uniform2f(V.u_dir,0,1/j.h)),H(this.P.blur,j.tex,te,V=>s.uniform2f(V.u_dir,1/j.w,0)),H(this.P.blur,te.tex,pe,V=>s.uniform2f(V.u_dir,0,1/te.h)),H(this.P.blur,pe.tex,te,V=>s.uniform2f(V.u_dir,2/te.w,0)),H(this.P.blur,te.tex,pe,V=>s.uniform2f(V.u_dir,0,2/te.h))}s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,this.canvas.width,this.canvas.height),_&&(s.depthMask(!0),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT));const P=this.P.comp;s.useProgram(P.prog),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,E.tex),s.uniform1i(P.u.u_scene,0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,B?this.bloomA[1].tex:E.tex),s.uniform1i(P.u.u_bloom1,1),s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,B?this.bloomB[2].tex:E.tex),s.uniform1i(P.u.u_bloom2,2),s.uniform1f(P.u.u_bloom,B?this.style.bloom:0),s.uniform1f(P.u.u_exposure,this.style.exposure),s.uniform4f(P.u.u_sub,N/E.w,D/E.h,(N-.5)/E.w,(D-.5)/E.h),s.drawArrays(s.TRIANGLE_STRIP,0,4),_&&s.invalidateFramebuffer(s.FRAMEBUFFER,[s.DEPTH]),G++}s.bindVertexArray(null),r=this.mark("post",r),this.gpuT?.frameEnd(),this.drawCalls=G,this.tris=Math.round(Me),this.frameMs=performance.now()-o}ebrPlan(e){const t=this.tileDirty,a=t.length;let s=0;for(let c=0;c<a;c++)s+=t[c];const o=this.v7&&!this.off7.has("ebr"),r=o&&!this.why7.touch&&s>=a*Os;r&&(this.ebrBusyN++,e>=25&&e<=250&&(this.ebrMisses.push(this.ebrBusyN),this.ebrMisses.length>3&&this.ebrMisses.shift(),this.ebrMisses.length===3&&this.ebrBusyN-this.ebrMisses[0]<120&&(this.ebrArmed=!0)));const n=this.ebrArmed||this.off7.has("ebrarm");r&&n?(this.ebrBusyRun++,this.ebrCalmRun=0):r||(this.ebrCalmRun++,this.ebrBusyRun=0),!this.ebrOn&&n&&this.ebrBusyRun>=this.ebrIn?this.ebrOn=!0:this.ebrOn&&this.ebrCalmRun>=this.ebrOut&&(this.ebrOn=!1),o||(this.ebrOn=!1)}get ebrMissCount(){return this.ebrMisses.length}b2aPlan(e){const t=this.tileDirty,a=this.b2aCarry,s=t.length;let o=!1;for(let h=0;h<s;h++)a[h]&&(t[h]=1,o=!0);if(!e&&!o)return!1;this.b2aParity^=1;let r=0;for(let h=0;h<s;h++)r+=t[h];const n=this.v7&&!this.off7.has("b2a")&&!this.why7.touch&&r>=s*Os;this.why7.b2a=n?1:0;const c=this.tilesX;for(let h=0;h<s;h++){const u=n&&t[h]===1&&((h/c|0)&1)===this.b2aParity;a[h]=u?1:0,u&&(t[h]=0)}return!0}invalidate7(){this.cacheValid=!1,this.texValid=!1}readCache(){const e=this.cache;if(!e||!this.useCache)return null;const t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,e.fb);const a=[];for(const s of[t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]){t.readBuffer(s);const o=new Float32Array(e.w*e.h*4);t.readPixels(0,0,e.w,e.h,t.RGBA,t.FLOAT,o),a.push(o)}return t.readBuffer(t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.FRAMEBUFFER,null),a}readFrame(){const e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null);const t=new Uint8Array(this.canvas.width*this.canvas.height*4);return e.readPixels(0,0,this.canvas.width,this.canvas.height,e.RGBA,e.UNSIGNED_BYTE,t),t}stats(){return{renderer:"engine",engine:this.v7?"v7":"v6",v7:this.v7,cacheShare:+this.cacheShare.toFixed(3),uploadsSkipped:this.uploadsSkipped,dynamics:this.physOn,physMs:+this.physMs.toFixed(2),style:this.style.id,quality:this.level.name,qualityMode:this.quality.mode,qualityScale:this.v7?this.quality.scale:1,thermalHold:this.quality.thermal,buffer:[this.canvas.width,this.canvas.height],hdr:this.hdr,draws:this.drawCalls,triangles:this.tris,instances:this.instCount,shards:this.shards.count,sparks:this.sparks.count,cpuMs:Math.round(this.frameMs*100)/100,uploadMs:Math.round(this.uploadMs*100)/100,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}class fi{constructor(e,t){l(this,"ext");l(this,"open",null);l(this,"frame",[]);l(this,"pending",[]);l(this,"free",[]);l(this,"ms",{});l(this,"total",0);l(this,"frames",0);l(this,"disjoint",0);l(this,"winSum",0);l(this,"winN",0);this.gl=e,this.ext=t}resetWindow(){this.winSum=0,this.winN=0}static create(e){const t=e.getExtension("EXT_disjoint_timer_query_webgl2");return t?new fi(e,t):null}q(){return this.free.pop()??this.gl.createQuery()}frameStart(){this.poll(),this.frame=[],this.begin("pre")}begin(e){if(this.pending.length>6){this.open=null;return}const t=this.q();this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT,t),this.open={name:e,q:t}}lap(e){this.open&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.frame.push({name:e,q:this.open.q}),this.begin("next"))}frameEnd(){this.open&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.frame.push({name:"tail",q:this.open.q}),this.open=null),this.frame.length&&this.pending.push(this.frame),this.frame=[]}poll(){const e=this.gl;for(;this.pending.length;){const t=this.pending[0];if(!e.getQueryParameter(t[t.length-1].q,e.QUERY_RESULT_AVAILABLE))break;this.pending.shift();const a=e.getParameter(this.ext.GPU_DISJOINT_EXT);a&&this.disjoint++;const s={};let o=0;for(const{name:r,q:n}of t){const c=e.getQueryParameter(n,e.QUERY_RESULT);this.free.push(n),!a&&(s[r]=(s[r]??0)+c/1e6,o+=c/1e6)}if(!a){for(const r of Object.keys(s))this.ms[r]=(this.ms[r]??s[r])*.9+s[r]*.1;this.total=this.frames?this.total*.9+o*.1:o,this.frames++,this.winSum+=o,this.winN++}}}}const co="morph",Ut="saves";function lo(){return new Promise((i,e)=>{const t=indexedDB.open(co,1);t.onupgradeneeded=()=>{t.result.objectStoreNames.contains(Ut)||t.result.createObjectStore(Ut,{keyPath:"id"})},t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error??new Error("IndexedDB unavailable"))})}async function Vt(i,e){const t=await lo();try{return await new Promise((a,s)=>{const o=t.transaction(Ut,i),r=e(o.objectStore(Ut));o.oncomplete=()=>a(r.result),o.onerror=()=>s(o.error??new Error("Storage error")),o.onabort=()=>s(o.error??new Error("Storage aborted (quota?)"))})}finally{t.close()}}const Vs=i=>Vt("readwrite",e=>e.put(i)).then(()=>{}),ho=i=>Vt("readonly",e=>e.get(i)),uo=i=>Vt("readwrite",e=>e.delete(i)).then(()=>{});async function fo(){return(await Vt("readonly",e=>e.getAll())??[]).map(({bytes:e,...t})=>({...t,size:e.byteLength})).sort((e,t)=>t.createdAt.localeCompare(e.createdAt))}async function mo(){try{return await navigator.storage?.persist?.()??!1}catch{return!1}}const xe=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`,Ce={zoomOut:xe('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6"/>'),expand:xe('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),collapse:xe('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),draw:xe('<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16l-1 4z"/>'),erase:xe('<path d="M7 21h10M5 15l7-7 6 6-5 5H9z"/><path d="M12 8l3-3 6 6-3 3"/>'),cut:xe('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>'),heat:xe('<path d="M12 22a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-3-2 2-3 4-3 7a6 6 0 0 0 6 6z"/>'),cool:xe('<path d="M12 2v20M4.9 6l14.2 12M19.1 6L4.9 18M9 4l3 2 3-2M9 20l3-2 3 2"/>'),push:xe('<path d="M5 12h14M13 6l6 6-6 6"/>'),play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l13-7.5z"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',step:xe('<path d="M6 5v14l9-7zM18 5v14"/>'),reset:xe('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),menu:xe('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>')},Xt=1e3/60,Hs=16,po=70,ft=[.25,.5,1,2,4],vo=[m.FEED,m.CRYSTAL,m.MESH,m.REPLICATOR,m.WALL,m.HEATER],go={[m.FEED]:"radial-gradient(circle at 35% 30%, #d9b27a, #8a6438)",[m.CRYSTAL]:"linear-gradient(135deg, #e8fbff 0%, #6fdcff 45%, #2a6f9c 100%)",[m.MESH]:"linear-gradient(160deg, #f2eeff 0%, #a497d8 40%, #4b3f82 100%)",[m.REPLICATOR]:`radial-gradient(circle at 40% 40%, #fff 0 12%, rgb(${ti(2).map(i=>i|0).join(",")}) 30%, #12331f 100%)`,[m.WALL]:"linear-gradient(160deg, #5c6478, #2a3040)",[m.HEATER]:"radial-gradient(circle at 50% 50%, #fff3c0 0 10%, #ff9a30 35%, #ff2d55 100%)"},bo=2500,yo=2,qs="morph.v7.renderer",Gs="morph.quality",Ys="morph.v7.dynamics";function jt(i){try{return localStorage.getItem(i)}catch{return null}}function Kt(i,e){try{localStorage.setItem(i,e)}catch{}}const xo=[{id:"draw",label:"Draw"},{id:"erase",label:"Erase"},{id:"cut",label:"Cut"},{id:"heat",label:"Heat"},{id:"cool",label:"Cool"},{id:"push",label:"Push"}],C=(i,e=document)=>e.querySelector(i),ee=i=>{const e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstElementChild};class wo{constructor(e){l(this,"engine");l(this,"renderer");l(this,"quality",new ta);l(this,"rendererPref","engine");l(this,"rebuilds",0);l(this,"restoreTimer",0);l(this,"rendererNote","");l(this,"immersive",!1);l(this,"tool","draw");l(this,"mat",m.FEED);l(this,"brush",2);l(this,"playing",!0);l(this,"speedIdx",2);l(this,"strokeCount",0);l(this,"replay",null);l(this,"dirty",!1);l(this,"fps",0);l(this,"stepMs",0);l(this,"drawMs",0);l(this,"touchLat",[]);l(this,"inputTs",0);l(this,"drawnInputTs",0);l(this,"frameTimes",[]);l(this,"dbgIdle",!1);l(this,"dbgFrame",null);l(this,"bench",null);l(this,"acc",0);l(this,"last",0);l(this,"pointers",new Map);l(this,"touches",new Map);l(this,"gesture",null);l(this,"gestureLock",!1);l(this,"pendingStroke",null);l(this,"root");l(this,"toastTimer",0);l(this,"frame",e=>{const t=this.last?Math.min(e-this.last,250):Xt;if(this.last=e,this.drawnInputTs&&(this.touchLat.push(e-this.drawnInputTs),this.touchLat.length>300&&this.touchLat.shift(),this.drawnInputTs=0),this.frameTimes.push(t),this.bench?.rec&&this.bench.rec.push(t),this.frameTimes.length>240&&this.frameTimes.shift(),this.dbgIdle){this.dbgFrame?.(t,0),requestAnimationFrame(this.frame);return}const a=performance.now();let s=0;if(this.replay)this.advanceReplay(Math.max(1,ft[this.speedIdx]*4));else if(this.playing){for(this.acc+=t*ft[this.speedIdx];this.acc>=Xt&&s<Hs;)this.engine.tick(),this.acc-=Xt,s++;s===Hs&&(this.acc=0),s>0&&(this.dirty=!0)}else this.engine.flush();const o=performance.now(),r=this.renderer.view.camera;r.update(t);const n=C("#zoom-reset");n.hidden===r.isZoomed&&(n.hidden=!r.isZoomed),this.quality.sample(t,e)&&this.syncMenu(),this.renderer.draw(this.replay?this.replay.world:this.engine.world,e,t),this.inputTs&&(this.drawnInputTs=this.inputTs,this.inputTs=0);const c=performance.now();this.stepMs=this.stepMs*.9+(o-a)*.1,this.drawMs=this.drawMs*.9+(c-o)*.1,this.bench?.work&&this.bench.work.push(c-a),this.dbgFrame?.(t,c-a,e,a,s),this.fps=this.fps*.95+1e3/Math.max(t,1)*.05,((this.engine.world.tick&15)===0||!this.playing)&&(C("#st-a").textContent=`tick ${this.engine.world.tick}`,C("#st-b").textContent=this.renderer.kind!=="classic"?`${this.fps.toFixed(0)} fps · ${this.quality.current.name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`:`${this.fps.toFixed(0)} fps`),requestAnimationFrame(this.frame)});e.innerHTML="",this.root=e,this.engine=new vt(Ct[0].id,1);const t=new URLSearchParams(location.search),a=t.get("renderer");this.rendererPref=$s(a)??$s(jt(qs))??"engine";const s=t.get("quality")??jt(Gs)??"auto";this.quality.setMode(s==="auto"||!/^[0-3]$/.test(s)?"auto":Number(s)),this.renderer=this.makeRenderer(this.rendererPref),this.buildUI(e),this.onResize(),window.addEventListener("resize",()=>this.onResize()),window.visualViewport?.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&this.autosave()}),window.addEventListener("pagehide",()=>void this.autosave()),setInterval(()=>void this.autosave(),15e3)}noteInput(e){this.inputTs||(this.inputTs=e.timeStamp||performance.now())}makeRenderer(e){const t=ee('<canvas id="world" aria-label="Simulation canvas"></canvas>'),a=document.getElementById("world");a?a.replaceWith(t):this.root.prepend(t);const{w:s,h:o}=this.engine.world;let r;if(this.rendererNote="",e==="engine")try{const n=new no(t,s,o,this.quality,"materials");n.dynamics=jt(Ys)!=="0",n.onLost=()=>this.onGpuLost(n,"engine"),n.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},r=n}catch(n){console.warn("MORPH Engine unavailable, using Classic",n),this.rendererNote="The MORPH Engine needs WebGL 2; using Classic.";const c=ee('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),r=new Tt(c,s,o)}else if(e==="living")try{const n=new Fa(t,s,o,this.quality);n.onLost=()=>this.onGpuLost(n,"living"),n.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},r=n}catch(n){console.warn("v3 renderer unavailable, using Classic",n),this.rendererNote="Living graphics need WebGL 2; using Classic.";const c=ee('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),r=new Tt(c,s,o)}else if(e==="enhanced")try{const n=new fa(t,s,o,this.quality);n.onLost=()=>{this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)},r=n}catch(n){console.warn("WebGL 2 renderer unavailable, using Classic",n),this.rendererNote="Enhanced graphics need WebGL 2; using Classic.";const c=ee('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),r=new Tt(c,s,o)}else r=new Tt(t,s,o);return this.renderer&&(r.view.camera.copyFrom(this.renderer.view.camera),r.heatView=this.renderer.heatView,this.renderer.dispose()),this.bindCanvas(r.canvas),r}onGpuLost(e,t){window.clearTimeout(this.restoreTimer),this.restoreTimer=window.setTimeout(()=>{this.renderer!==e||!e.lost||(this.rebuilds<yo?(this.rebuilds++,this.rendererNote="",this.switchRenderer(t,!1)):(this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)))},bo)}switchRenderer(e,t=!0){this.rendererPref=e,t&&Kt(qs,e),this.renderer=this.makeRenderer(e),this.onResize(),this.syncMenu()}setQuality(e){this.quality.setMode(e,performance.now()),Kt(Gs,String(e)),this.syncMenu()}setImmersive(e){this.immersive=e,document.body.classList.toggle("immersive",e),this.onResize()}buildUI(e){e.append(ee(`<div class="hud-top">
        <button class="pill" id="exp-btn" aria-haspopup="dialog"><span id="exp-name"></span><span class="caret">▼</span></button>
        <div class="stats" id="stats" aria-live="off"><div id="st-a">tick 0</div><div id="st-b">-- fps</div></div>
        <button class="icon-btn" id="zoom-reset" aria-label="Reset zoom" hidden>${Ce.zoomOut}</button>
        <button class="icon-btn" id="immersive-btn" aria-label="Immersive view">${Ce.expand}</button>
        <button class="icon-btn" id="menu-btn" aria-label="Menu">${Ce.menu}</button>
      </div>`),ee(`<button class="icon-btn exit-immersive" id="exit-immersive" aria-label="Show controls">${Ce.collapse}</button>`),ee('<div class="replay-banner" id="replay-banner">Replaying…</div>'),ee('<div class="toast" id="toast" role="status"></div>'),ee('<div class="bench-ov" id="bench-ov" role="status"><div><p>Benchmark running</p><p class="muted small" id="bench-msg"></p><p class="muted small">Keep the phone still and the screen on.</p><button class="btn" id="bench-stop">Stop</button></div></div>'),ee('<div id="safe-probe" aria-hidden="true"></div>'));const t=ee('<div class="dock" id="dock"></div>'),a=ee('<div class="row mats" id="mats" role="toolbar" aria-label="Material"></div>');for(const r of vo)a.append(ee(`<button class="chip" data-mat="${r}" aria-pressed="false"><span class="sw" style="background:${go[r]}"></span>${ns[r]}</button>`));const s=ee('<div class="row tools" id="tools" role="toolbar" aria-label="Tools"></div>');for(const r of xo)s.append(ee(`<button class="tool" data-tool="${r.id}" aria-pressed="false">${Ce[r.id]}<span>${r.label}</span></button>`));const o=ee(`<div class="row transport">
      <button class="tbtn" id="reset-btn" aria-label="Reset experiment">${Ce.reset}</button>
      <button class="tbtn" id="step-btn" aria-label="Single step">${Ce.step}</button>
      <button class="tbtn primary" id="play-btn" aria-label="Pause"></button>
      <button class="tbtn" id="speed-btn" aria-label="Speed">1x</button>
      <button class="tbtn" id="brush-btn" aria-label="Brush size"><span class="brush-dot"></span></button>
    </div>`);t.append(a,s,o),e.append(t),e.append(ee('<div class="scrim" id="scrim"></div>')),e.append(this.buildExperimentSheet(),this.buildMenuSheet(),this.buildBenchSheet()),C("#exp-btn").addEventListener("click",()=>this.openSheet("exp-sheet")),C("#menu-btn").addEventListener("click",()=>{this.refreshSlots(),this.syncMenu(),this.openSheet("menu-sheet")}),C("#scrim").addEventListener("click",()=>this.closeSheets()),C("#zoom-reset").addEventListener("click",()=>this.renderer.view.camera.reset()),C("#immersive-btn").addEventListener("click",()=>this.setImmersive(!0)),C("#exit-immersive").addEventListener("click",()=>this.setImmersive(!1)),a.addEventListener("click",r=>{const n=r.target.closest("[data-mat]");n&&(this.mat=Number(n.dataset.mat),this.tool="draw",this.syncControls())}),s.addEventListener("click",r=>{const n=r.target.closest("[data-tool]");n&&(this.tool=n.dataset.tool,this.syncControls())}),C("#play-btn").addEventListener("click",()=>{this.playing=!this.playing,this.syncControls()}),C("#step-btn").addEventListener("click",()=>{this.replay||(this.playing=!1,this.engine.tick(),this.dirty=!0,this.syncControls())}),C("#speed-btn").addEventListener("click",()=>{this.speedIdx=(this.speedIdx+1)%ft.length,this.syncControls()}),C("#brush-btn").addEventListener("click",()=>{this.brush=this.brush%4+1,this.syncControls()}),C("#reset-btn").addEventListener("click",()=>this.loadExperiment(this.engine.experimentId,this.engine.seed)),this.syncControls()}buildExperimentSheet(){const e=ee('<div class="sheet" id="exp-sheet" role="dialog" aria-label="Experiments"><div class="grab"></div><h2>Experiments</h2><div class="cards" id="exp-cards"></div></div>'),t=C("#exp-cards",e);return Ct.forEach((a,s)=>{const o=ee(`<button class="card" data-exp="${a.id}"><span class="t">${s+1}. ${a.name}</span><span class="d">${a.blurb}</span></button>`);o.addEventListener("click",()=>{this.loadExperiment(a.id,1),this.closeSheets()}),t.append(o)}),e}buildBenchSheet(){const e=ee(`<div class="sheet" id="bench-sheet" role="dialog" aria-label="Benchmark results"><div class="grab"></div>
      <h2>Benchmark</h2>
      <pre class="bench-out" id="bench-out"></pre>
      <div class="btn-row"><button class="btn accent" id="bench-copy">Copy results</button><button class="btn" id="bench-close">Close</button></div>
    </div>`);return C("#bench-copy",e).addEventListener("click",()=>{const t=C("#bench-out").textContent??"",a=()=>this.toast("Results copied","ok"),s=()=>{const o=document.createRange();o.selectNodeContents(C("#bench-out"));const r=window.getSelection();r?.removeAllRanges(),r?.addRange(o),this.toast(document.execCommand?.("copy")?"Results copied":"Select the text to copy it","")};navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(a,s):s()}),C("#bench-close",e).addEventListener("click",()=>this.closeSheets()),e}buildMenuSheet(){const e=ee(`<div class="sheet" id="menu-sheet" role="dialog" aria-label="Menu"><div class="grab"></div>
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
        <button data-q="auto">Auto</button>${et.map((t,a)=>`<button data-q="${a}">${t.name}</button>`).join("")}
      </div>
      <p class="muted small" id="gfx-note"></p>
      <div class="row-between"><span>Matter dynamics</span><button class="switch" id="dyn-view" role="switch" aria-checked="true" aria-label="Matter dynamics"></button></div>
      <div class="row-between"><span>Heat overlay</span><button class="switch" id="heat-view" role="switch" aria-checked="false" aria-label="Heat overlay"></button></div>
      <h3>Run</h3>
      <div class="btn-row"><button class="btn" id="reseed-btn">New random seed</button><button class="btn" id="bench-btn">Benchmark</button></div>
      <p class="muted" id="about"></p>
    </div>`);return C("#save-btn",e).addEventListener("click",()=>void this.saveSlot()),C("#replay-btn",e).addEventListener("click",()=>{this.closeSheets(),this.startReplay()}),C("#grav",e).addEventListener("click",t=>{const a=t.target.closest("[data-g]");if(!a)return;const[s,o]=(a.dataset.g??"0,1").split(",").map(Number);this.engine.queue({k:"param",key:"gx",value:s}),this.engine.queue({k:"param",key:"gy",value:o}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),C("#mut",e).addEventListener("change",t=>{this.engine.queue({k:"param",key:"mutation",value:Number(t.target.value)}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),C("#rend",e).addEventListener("click",t=>{const a=t.target.closest("[data-r]");a&&this.switchRenderer(a.dataset.r)}),C("#qual",e).addEventListener("click",t=>{const a=t.target.closest("[data-q]");a&&this.setQuality(a.dataset.q==="auto"?"auto":Number(a.dataset.q))}),C("#heat-view",e).addEventListener("click",()=>{this.renderer.heatView=!this.renderer.heatView,this.syncMenu()}),C("#dyn-view",e).addEventListener("click",()=>{const t=this.renderer;this.renderer.kind!=="engine"||t.dynamics===void 0||(t.dynamics=!t.dynamics,Kt(Ys,t.dynamics?"1":"0"),this.syncMenu())}),C("#bench-btn",e).addEventListener("click",()=>void this.runBenchmark()),C("#reseed-btn",e).addEventListener("click",()=>{this.loadExperiment(this.engine.experimentId,Date.now()%1e6+2),this.closeSheets()}),e}openSheet(e){this.closeSheets(),C("#scrim").classList.add("open"),C("#"+e).classList.add("open")}closeSheets(){C("#scrim").classList.remove("open"),document.querySelectorAll(".sheet.open").forEach(e=>e.classList.remove("open"))}syncControls(){document.querySelectorAll("[data-tool]").forEach(o=>o.setAttribute("aria-pressed",String(o.dataset.tool===this.tool))),document.querySelectorAll("[data-mat]").forEach(o=>o.setAttribute("aria-pressed",String(this.tool==="draw"&&Number(o.dataset.mat)===this.mat)));const e=C("#play-btn");e.innerHTML=this.playing?`${Ce.pause}<span>Pause</span>`:`${Ce.play}<span>Play</span>`,e.setAttribute("aria-label",this.playing?"Pause":"Play"),e.classList.toggle("paused",!this.playing),C("#speed-btn").textContent=`${ft[this.speedIdx]}x`;const t=C(".brush-dot"),a=4+this.brush*4;t.style.width=t.style.height=`${a}px`,C("#brush-btn").setAttribute("aria-label",`Brush size ${this.brush}`);const s=De(this.engine.experimentId);C("#exp-name").textContent=s.name,document.querySelectorAll("[data-exp]").forEach(o=>o.setAttribute("aria-current",String(o.dataset.exp===s.id)))}syncMenu(){const e=this.engine.world.params;document.querySelectorAll("#grav [data-g]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.g===`${e.gx},${e.gy}`))),C("#mut").value=String(e.mutation),C("#mut-val").textContent=`(${(e.mutation/10).toFixed(1)}%)`,C("#heat-view").setAttribute("aria-checked",String(this.renderer.heatView));const t=this.renderer.kind,a=C("#dyn-view");a.setAttribute("aria-checked",String(t==="engine"&&this.renderer.dynamics)),a.disabled=t!=="engine",C("#bench-btn").disabled=t!=="engine";const s=t!=="classic",o=t==="engine"?"engine":t==="living"?"living":t==="gl"?"enhanced":"classic";document.querySelectorAll("#rend [data-r]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.r===o))),document.querySelectorAll("#qual [data-q]").forEach(n=>{n.setAttribute("aria-pressed",String(n.dataset.q===String(this.quality.mode))),n.disabled=!s}),C("#gfx-note").textContent=this.rendererNote||(s?`${t==="engine"?"MORPH Engine (3D)":t==="living"?"Living matter (v3)":"WebGL 2 (v2)"} · ${(t==="engine"?Nt:t==="living"?Zt:et)[this.quality.level].name}${t==="engine"&&this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}${this.quality.mode==="auto"?" (auto)":""}${this.quality.thermal?" · sustained-load hold":""}`:"Canvas 2D (v1 look)");const r="serviceWorker"in navigator?navigator.serviceWorker.controller?"Available offline.":"Offline cache not active yet.":"Offline mode not supported here.";C("#about").textContent=`v7.0.4-exp.2 · seed ${this.engine.seed} · ${r}`}toast(e,t="",a=2600){const s=C("#toast");s.textContent=e,s.className=`toast show ${t}`,clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>s.classList.remove("show"),a)}loadExperiment(e,t){this.replay=null,C("#replay-banner").classList.remove("on"),this.engine.reset(e,t),this.renderer.snap?.(),this.acc=0,this.dirty=!0,this.syncControls(),this.toast(De(e).hint,"",3600)}currentSaveBytes(){const e=this.engine;return Hi(zi(De(e.experimentId).name,e.experimentId,e.seed,e.world,e.base,e.log))}async autosave(){if(!(!this.dirty||this.replay||this.bench)){this.dirty=!1;try{const e=await this.currentSaveBytes();await Vs({id:"autosave",name:"Autosave",createdAt:new Date().toISOString(),experimentId:this.engine.experimentId,tick:this.engine.world.tick,bytes:e})}catch(e){this.dirty=!0,console.warn("autosave failed",e)}}}async saveSlot(){try{const e=await this.currentSaveBytes(),t=`slot-${Date.now()}`,a=De(this.engine.experimentId);await Vs({id:t,name:a.name,createdAt:new Date().toISOString(),experimentId:a.id,tick:this.engine.world.tick,bytes:e}),mo(),this.toast(`Saved ${a.name} at tick ${this.engine.world.tick}`,"ok"),await this.refreshSlots()}catch(e){this.toast(`Save failed: ${e.message}`,"err",4e3)}}async loadSlot(e,t=!1){try{const a=await ho(e);if(!a)throw new Error("Save not found");const s=await qi(a.bytes);return De(s.experimentId),this.engine=vt.fromWorlds(s.experimentId,s.seed,s.current,s.base,s.log),this.renderer.snap?.(),this.replay=null,this.acc=0,this.syncControls(),t||(this.toast(`Loaded ${s.name} · tick ${s.current.tick}`,"ok"),this.closeSheets()),!0}catch(a){return t||this.toast(`Could not load: ${a.message}`,"err",4e3),!1}}async refreshSlots(){const e=C("#slots");let t=[];try{t=await fo()}catch{e.innerHTML='<p class="muted">Storage is unavailable in this browser mode.</p>';return}e.innerHTML=t.length?"":'<p class="muted">No saves yet.</p>';for(const a of t){const s=new Date(a.createdAt).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),o=ee(`<div class="slot" data-slot="${a.id}"><div class="meta"><div class="n"></div><div class="s"></div></div>
        <button class="btn" data-act="load">Load</button>${a.id==="autosave"?"":'<button class="btn del" data-act="del" aria-label="Delete save">✕</button>'}</div>`);C(".n",o).textContent=a.name,C(".s",o).textContent=`${s} · tick ${a.tick} · ${(a.size/1024).toFixed(0)} KB`,o.addEventListener("click",async r=>{const n=r.target.closest("[data-act]");n&&(n.dataset.act==="load"?await this.loadSlot(a.id):(await uo(a.id),await this.refreshSlots()))}),e.append(o)}}startReplay(){this.engine.flush();const e=this.engine;if(e.world.tick===e.base.tick){this.toast("Nothing to replay yet.");return}const t=Bt(e.base);for(Qs(t,e.base),this.replay={world:t,log:e.log.slice(),li:0,target:e.world.tick,expectHash:e.hash()};this.replay.li<this.replay.log.length&&this.replay.log[this.replay.li].t<t.tick;)this.replay.li++;C("#replay-banner").classList.add("on")}advanceReplay(e){const t=this.replay;if(t){for(let a=0;a<e&&t.world.tick<t.target;a++){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)bt(t.world,t.log[t.li++]);ts(t.world)}if(C("#replay-banner").textContent=`Replaying ${t.world.tick} / ${t.target}`,t.world.tick>=t.target){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)bt(t.world,t.log[t.li++]);const a=xt(t.world),s=a===t.expectHash;this.replay=null,C("#replay-banner").classList.remove("on"),window.__morphLastReplay={ok:s,got:a,expected:t.expectHash,tick:t.target},this.toast(s?`Replay matched exactly (hash ${a})`:`Replay mismatch: ${a} ≠ ${t.expectHash}`,s?"ok":"err",4200)}}}bindCanvas(e){const t=r=>{const n=e.getBoundingClientRect();return{x:r.clientX-n.left,y:r.clientY-n.top}},a=()=>{const r=[...this.touches.values()],n=r[0],c=r[1];return{cx:(n.x+c.x)/2,cy:(n.y+c.y)/2,d:Math.max(8,Math.hypot(n.x-c.x,n.y-c.y))}},s=r=>{const n=this.pendingStroke;!n||n.id!==r||(clearTimeout(n.timer),this.pendingStroke=null,!(this.replay||this.gestureLock)&&(this.strokeCount++,this.pointers.set(r,n.c),this.brushAt(n.c.x,n.c.y,0,0)))};e.addEventListener("pointerdown",r=>{if(r.preventDefault(),e.setPointerCapture(r.pointerId),this.touches.set(r.pointerId,t(r)),this.touches.size>=2){this.pendingStroke&&clearTimeout(this.pendingStroke.timer),this.pendingStroke=null,this.pointers.clear(),this.gestureLock=!0,this.renderer.setTouch(0,0,!1),this.gesture=a();return}if(this.replay||this.gestureLock)return;const n=t(r),c=this.renderer.view.toCell(n.x,n.y);if(!c)return;const h=this.renderer.view.toGrid(n.x,n.y);if(this.renderer.setTouch(h.x,h.y,!0),this.noteInput(r),r.pointerType!=="touch"){this.strokeCount++,this.pointers.set(r.pointerId,c),this.brushAt(c.x,c.y,0,0);return}const u=r.pointerId;this.pendingStroke={id:u,c,timer:window.setTimeout(()=>s(u),po)}}),e.addEventListener("pointermove",r=>{if(this.touches.has(r.pointerId)&&this.touches.set(r.pointerId,t(r)),this.gesture&&this.touches.size>=2){r.preventDefault();const p=a(),x=this.renderer.view.camera,y=this.renderer.view.toGrid(this.gesture.cx,this.gesture.cy);x.zoomAt(p.d/this.gesture.d,y.x,y.y,!0);const A=this.renderer.view.rect.scale;x.pan((p.cx-this.gesture.cx)/A,(p.cy-this.gesture.cy)/A,!0),this.gesture=p;return}if(this.pendingStroke?.id===r.pointerId){const p=t(r),x=this.renderer.view.toCell(p.x,p.y),y=this.pendingStroke.c;x&&(x.x!==y.x||x.y!==y.y)&&s(r.pointerId)}const n=this.pointers.get(r.pointerId);if(!n||this.replay)return;r.preventDefault();const c=t(r),h=this.renderer.view.toGrid(c.x,c.y);this.renderer.setTouch(h.x,h.y,!0),this.noteInput(r);const u=this.renderer.view.toCell(c.x,c.y);if(!u)return;const d=u.x-n.x,f=u.y-n.y,v=Math.max(Math.abs(d),Math.abs(f));if(v===0)return;const g=Math.max(1,Math.floor(this.brush/2)),b=Math.ceil(v/g);for(let p=1;p<=b;p++)this.brushAt(Math.round(n.x+d*p/b),Math.round(n.y+f*p/b),d,f);this.pointers.set(r.pointerId,u)});const o=r=>{r.type==="pointerup"?s(r.pointerId):this.pendingStroke?.id===r.pointerId&&(clearTimeout(this.pendingStroke.timer),this.pendingStroke=null),this.pointers.delete(r.pointerId),this.touches.delete(r.pointerId),this.touches.size<2&&(this.gesture=null),this.touches.size===0&&(this.gestureLock=!1),this.pointers.size===0&&this.renderer.setTouch(0,0,!1)};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("wheel",r=>{r.preventDefault();const n=e.getBoundingClientRect(),c=this.renderer.view.toGrid(r.clientX-n.left,r.clientY-n.top);this.renderer.view.camera.zoomAt(Math.exp(-r.deltaY*.0015),c.x,c.y)},{passive:!1}),document.addEventListener("gesturestart",r=>r.preventDefault())}brushAt(e,t,a,s){if(this.tool==="push"&&a===0&&s===0)return;const o=this.mat===m.CRYSTAL?this.strokeCount&3:this.mat===m.REPLICATOR?2:0;this.engine.queue({k:"brush",tool:this.tool,mat:this.tool==="draw"?this.mat:void 0,gene:o,x:e,y:t,r:this.brush-1,dx:Math.sign(a),dy:Math.sign(s)}),this.dirty=!0}onResize(){const e=window.visualViewport,t=Math.round(e?.width??window.innerWidth),a=Math.round(e?.height??window.innerHeight),s=C(".hud-top").getBoundingClientRect().bottom-4,o=C("#dock").getBoundingClientRect(),r=Math.min(window.devicePixelRatio||1,3);if(this.immersive)this.renderer.resize(t,a,r,0,0);else if(o.top<a/2){const n=C("#safe-probe").getBoundingClientRect();this.renderer.resize(t,a,r,Math.max(0,s),n.height+4,Math.max(0,t-o.left+2),n.width)}else this.renderer.resize(t,a,r,Math.max(0,s),Math.max(0,a-o.top+2))}start(){const e=t=>t.addEventListener("scroll",()=>{(t.scrollTop||t.scrollLeft)&&t.scrollTo(0,0)},{passive:!0});e(document.documentElement),e(document.body),e(this.root),window.addEventListener("scroll",()=>{(window.scrollX||window.scrollY)&&window.scrollTo(0,0)},{passive:!0}),requestAnimationFrame(this.frame)}async runBenchmark(e={}){if(this.bench||this.renderer.kind!=="engine"||this.replay)return"";const t=e.settle??1500,a=e.measure??6e3,s=Ct.filter(y=>!e.scenes||e.scenes.includes(y.id));await this.autosave(),this.closeSheets();const o=this.renderer,r={engine:this.engine,playing:this.playing,speedIdx:this.speedIdx,mode:this.quality.mode,v7:o.v7},n=this.bench={rec:null,work:null,stop:!1},c=C("#bench-ov");c.classList.add("on"),C("#bench-stop").onclick=()=>{n.stop=!0};const h=y=>new Promise(A=>setTimeout(A,y)),u=[{label:"v6 High",v7:!1,auto:!1},{label:"v7 High",v7:!0,auto:!1},{label:"v7 Auto",v7:!0,auto:!0}],d=[],f=s.length*u.length;let v=0;try{for(const[y,A]of s.entries()){const w={id:A.id,name:A.name,fps:[],p95:[],work:[],settled:""};d.push(w);const T=y%2===0?[0,1,2]:[1,0,2];for(const M of T){const L=u[M];if(n.stop)break;v++,C("#bench-msg").textContent=`${v}/${f} · ${A.name} · ${L.label}`,o.v7=L.v7,this.engine=new vt(A.id,1);for(let k=0;k<300;k++)this.engine.tick();o.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.playing=!0,this.speedIdx=ft.indexOf(1),this.quality.setMode(L.auto?"auto":2,performance.now()),L.auto&&(this.quality.level=2),await h(L.auto?t*2:t),n.rec=[],n.work=[],await h(a);const R=n.rec.slice(1),_=n.work.slice(1);n.rec=n.work=null;const E=R.reduce((k,N)=>k+N,0),S=R.slice().sort((k,N)=>k-N);w.fps[M]=R.length?R.length*1e3/E:0,w.p95[M]=S[Math.floor(S.length*.95)]??0,w.work[M]=_.length?_.reduce((k,N)=>k+N,0)/_.length:0,L.auto&&(w.settled=`${Nt[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`)}}}finally{this.engine=r.engine,o.v7=r.v7,this.quality.setMode(r.mode,performance.now()),this.playing=r.playing,this.speedIdx=r.speedIdx,o.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.bench=null,c.classList.remove("on"),this.syncControls(),this.syncMenu()}const g=y=>y===void 0||y<=0?"  n/a":y.toFixed(1).padStart(5),b=[`MORPH v7.0.4-exp.2 benchmark ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC${n.stop?" (stopped early)":""}`,`Device: ${navigator.userAgent.replace(/^Mozilla\/5\.0 /,"").slice(0,110)}`,`Screen ${screen.width}x${screen.height} @${devicePixelRatio}x, sim 1x, ${a/1e3} s per run`,"Scene               v6 High fps (p95 ms) | v7 High fps (p95 ms) | v7 Auto fps, settles at"],p=d.filter(y=>u.every((A,w)=>y.fps[w]!==void 0));for(const y of d)b.push(`${y.name.padEnd(19)} ${g(y.fps[0])} (${g(y.p95[0])})       | ${g(y.fps[1])} (${g(y.p95[1])})       | ${g(y.fps[2])}  ${y.settled}`);if(p.length){const y=A=>p.reduce((w,T)=>w+T.fps[A],0)/p.length;b.push(`Average fps: v6 High ${y(0).toFixed(1)}, v7 High ${y(1).toFixed(1)}, v7 Auto ${y(2).toFixed(1)}`)}const x=b.join(`
`);return C("#bench-out").textContent=x,this.openSheet("bench-sheet"),x}debug(){const e=this.engine.world,t=this.frameTimes.slice().sort((a,s)=>a-s);return{experiment:this.engine.experimentId,tick:e.tick,hash:this.engine.hash(),playing:this.playing,tool:this.tool,mat:this.mat,logLength:this.engine.log.length,counts:Object.fromEntries([1,2,3,4,5,6].map(a=>[ns[a],Ui(e,a)])),fps:this.fps,stepMs:this.stepMs,drawMs:this.drawMs,frameP50:t[Math.floor(t.length*.5)]??0,frameP95:t[Math.floor(t.length*.95)]??0,rect:this.renderer.view.rect,zoom:this.renderer.view.camera.zoom,render:this.renderer.stats(),replaying:!!this.replay,swControlled:!!navigator.serviceWorker?.controller}}}async function Eo(){const i=new wo(document.getElementById("app"));window.__morph=i,await i.loadSlot("autosave",!0)?i.toast(`Resumed ${De(i.engine.experimentId).name} at tick ${i.engine.world.tick}`):i.toast(De(i.engine.experimentId).hint,"",3600),i.start(),new URLSearchParams(location.search).has("debug")&&yi(()=>import("./debug-DRZClS95.js"),[],import.meta.url).then(t=>t.installDebug(i));try{sessionStorage.removeItem("morph.v7.bridge")}catch{}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(t=>console.warn("SW registration failed",t))}Eo();window.__morphReplayLog=Zs;window.__morphHash=xt;function $s(i){return i==="engine"||i==="v4"||i==="v5"||i==="v6"||i==="v7"?"engine":i==="living"||i==="v3"?"living":i==="enhanced"||i==="gl"||i==="v2"?"enhanced":i==="classic"?"classic":null}export{Ct as E,fi as G,Nt as a};
