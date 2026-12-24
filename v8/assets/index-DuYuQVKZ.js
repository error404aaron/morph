var Fi=Object.defineProperty;var Li=(a,e,t)=>e in a?Fi(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var h=(a,e,t)=>Li(a,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();const Ci="modulepreload",Di=function(a,e){return new URL(a,e).href},us={},Ni=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let n=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const r=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");s=n(t.map(f=>{if(f=Di(f,i),f in us)return;us[f]=!0;const d=f.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(!!i)for(let b=r.length-1;b>=0;b--){const p=r[b];if(p.href===f&&(!d||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${u}`))return;const g=document.createElement("link");if(g.rel=d?"stylesheet":Ci,d||(g.as="script"),g.crossOrigin="",g.href=f,l&&g.setAttribute("nonce",l),document.head.appendChild(g),d)return new Promise((b,p)=>{g.addEventListener("load",b),g.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${f}`)))})}))}function o(n){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=n,window.dispatchEvent(r),!r.defaultPrevented)throw n}return s.then(n=>{for(const r of n||[])r.status==="rejected"&&o(r.reason);return e().catch(o)})},m={EMPTY:0,WALL:1,FEED:2,CRYSTAL:3,MESH:4,REPLICATOR:5,HEATER:6},ds={0:"Empty",1:"Wall",2:"Feed",3:"Crystal",4:"Mesh",5:"Replicator",6:"Heater"},et={CRYSTAL_MELT:.72,CRYSTAL_GROW_MAX:.55,MESH_BURN:.8,MESH_REPAIR_MAX:.6,REPL_KILL_BASE:.45,REPL_KILL_STEP:.12},Rt=a=>a&7,St=a=>a>>3&3,dt=a=>a>>5&7,Pi=a=>50+dt(a)*25,Bi=a=>500+dt(a)*60,Ui=a=>et.REPL_KILL_BASE+St(a)*et.REPL_KILL_STEP,Fe=[1,1,0,-1,-1,-1,0,1],Le=[0,1,1,1,0,-1,-1,-1],ri=[[0,2,4,6],[1,3,5,7],[0,1,3,4,5,7],[0,1,2,3,4,5,6,7]];function Ii(a){const e=new Uint32Array(4);let t=a>>>0;for(let i=0;i<4;i++){t=t+2654435769>>>0;let s=t;s=Math.imul(s^s>>>16,2246822507)>>>0,s=Math.imul(s^s>>>13,3266489909)>>>0,e[i]=(s^s>>>16)>>>0}return(e[0]|e[1]|e[2]|e[3])===0&&(e[0]=1),e}function ns(a){const e=Math.imul(ms(Math.imul(a[1],5),7),9)>>>0,t=a[1]<<9;return a[2]^=a[0],a[3]^=a[1],a[1]^=a[2],a[0]^=a[3],a[2]^=t,a[3]=ms(a[3],11),e}function ms(a,e){return(a<<e|a>>>32-e)>>>0}function Te(a,e){return(ns(a)>>>16)*e>>>16}function tt(a,e){return ns(a)>>>16<e}function Mt(a,e){if(e.k==="param"){Vi(a,e.key,e.value);return}const t=Math.max(0,Math.min(8,e.r|0)),i=t*t+t,s=e.x|0,o=e.y|0;for(let n=-t;n<=t;n++)for(let r=-t;r<=t;r++){if(r*r+n*n>i)continue;const c=s+r,l=o+n;c<0||l<0||c>=a.w||l>=a.h||Oi(a,e,l*a.w+c)}}function Vi(a,e,t){const i=a.params;e==="gx"||e==="gy"?i[e]=t>0?1:t<0?-1:0:e==="mutation"?i.mutation=Math.max(0,Math.min(1e3,Math.round(t))):e==="ambient"&&(i.ambient=Math.max(0,Math.min(1,Math.fround(t))))}function ps(a,e){a.type[e]=m.EMPTY,a.energy[e]=0,a.gene[e]=0,a.age[e]=0}function Me(a,e,t,i=0){a.type[e]=t,a.gene[e]=i&255,a.age[e]=0,a.energy[e]=t===m.MESH?60:t===m.REPLICATOR?40:0,a.blue[e]=t===m.MESH?m.MESH:0}function Oi(a,e,t){switch(e.tool){case"draw":{const i=e.mat??m.FEED,s=a.type[t];i===m.FEED?s===m.EMPTY&&tt(a.rng,32768)&&Me(a,t,i):(s===m.EMPTY||s===m.FEED||i===m.WALL||i===m.HEATER)&&Me(a,t,i,e.gene??0);break}case"erase":ps(a,t),a.blue[t]=0;break;case"cut":a.type[t]!==m.WALL&&a.type[t]!==m.HEATER&&ps(a,t);break;case"heat":a.temp[t]=Math.min(1,a.temp[t]+.35);break;case"cool":a.temp[t]=Math.max(0,a.temp[t]-.35);break;case"push":{const i=Math.sign(e.dx??0),s=Math.sign(e.dy??0);a.fx[t]=i*6,a.fy[t]=s*6;break}}}const zi=.2,qi=.0015,Hi=40,$i=220,vs=30;function rs(a){Gi(a),Xi(a),Yi(a),a.tick++}function Gi(a){const{w:e,h:t,temp:i,tempB:s,type:o}=a,n=a.params.ambient;for(let r=0;r<t;r++){const c=r*e;for(let l=0;l<e;l++){const f=c+l;if(o[f]===m.HEATER){s[f]=1;continue}const d=i[f],u=l>0?i[f-1]:d,v=l<e-1?i[f+1]:d,g=r>0?i[f-e]:d,b=r<t-1?i[f+e]:d;let p=d+zi*((u+v+g+b)*.25-d);p+=qi*(n-p),s[f]=p<0?0:p>1?1:p}}a.temp.set(s)}function Yi(a){const{fx:e,fy:t,n:i}=a;for(let s=0;s<i;s++){const o=e[s];o!==0&&(e[s]=o>0?o-1:o+1);const n=t[s];n!==0&&(t[s]=n>0?n-1:n+1)}}function Xi(a){const e=a.w,t=a.h,i=a.type,s=a.stamp,o=a.tick+1>>>0,n=a.params.gy,r=(a.tick&1)===0,c=n>0||n===0&&(a.tick&2)===0;for(let l=0;l<t;l++){const f=c?t-1-l:l;for(let d=0;d<e;d++){const u=r?d:e-1-d,v=f*e+u;if(s[v]===o)continue;switch(i[v]){case m.FEED:cs(a,u,f,v,o);break;case m.CRYSTAL:Wi(a,u,f,v,o);break;case m.MESH:ji(a,u,f,v,o);break;case m.REPLICATOR:Ki(a,u,f,v,o);break}}}}function wt(a,e,t,i){a.type[t]=a.type[e],a.energy[t]=a.energy[e],a.gene[t]=a.gene[e],a.age[t]=a.age[e],a.type[e]=m.EMPTY,a.energy[e]=0,a.gene[e]=0,a.age[e]=0,a.stamp[t]=i}function Et(a,e,t){return e>=0&&t>=0&&e<a.w&&t<a.h&&a.type[t*a.w+e]===m.EMPTY}function cs(a,e,t,i,s){let o=a.fx[i],n=a.fy[i];if(o=o>0?1:o<0?-1:0,n=n>0?1:n<0?-1:0,o===0&&n===0&&(o=a.params.gx,n=a.params.gy),o===0&&n===0){if(!tt(a.rng,16384))return!1;const d=Te(a.rng,4)*2;return o=Fe[d],n=Le[d],Et(a,e+o,t+n)?(wt(a,i,(t+n)*a.w+e+o,s),!0):!1}if(Et(a,e+o,t+n))return wt(a,i,(t+n)*a.w+e+o,s),!0;let r,c,l,f;if(o===0||n===0?(r=o===0?-1:o,c=n===0?-1:n,l=o===0?1:o,f=n===0?1:n):(r=o,c=0,l=0,f=n),ns(a.rng)&1){const d=r,u=c;r=l,c=f,l=d,f=u}return Et(a,e+r,t+c)?(wt(a,i,(t+c)*a.w+e+r,s),!0):Et(a,e+l,t+f)?(wt(a,i,(t+f)*a.w+e+l,s),!0):!1}function Wi(a,e,t,i,s){const o=a.temp[i];if(o>et.CRYSTAL_MELT){a.type[i]=m.FEED,a.energy[i]=0,a.stamp[i]=s;return}if(o>et.CRYSTAL_GROW_MAX)return;const n=Math.floor((et.CRYSTAL_GROW_MAX-o)*4e4);if(!tt(a.rng,n))return;const r=ri[a.gene[i]&3],c=r[Te(a.rng,r.length)],l=e+Fe[c],f=t+Le[c];if(l<0||f<0||l>=a.w||f>=a.h)return;const d=f*a.w+l;a.type[d]===m.FEED&&(a.type[d]=m.CRYSTAL,a.gene[d]=a.gene[i],a.energy[d]=0,a.age[d]=0,a.stamp[d]=s)}function ji(a,e,t,i,s){const o=a.w;if(a.temp[i]>et.MESH_BURN){a.type[i]=m.FEED,a.energy[i]=0,a.stamp[i]=s;return}let n=0;for(let u=0;u<8;u+=2){const v=e+Fe[u],g=t+Le[u];if(v<0||g<0||v>=o||g>=a.h)continue;const b=a.type[g*o+v];(b===m.MESH||b===m.WALL)&&n++}if(n===0){a.blue[i]=0,cs(a,e,t,i,s);return}const r=Te(a.rng,4)*2,c=e+Fe[r],l=t+Le[r];if(c<0||l<0||c>=o||l>=a.h)return;const f=l*o+c,d=a.type[f];if(d===m.FEED&&a.energy[i]<$i)a.type[f]=m.EMPTY,a.energy[i]=Math.min(255,a.energy[i]+Hi),a.stamp[f]=s;else if(d===m.MESH){const u=a.energy[i]+a.energy[f],v=u>>1;a.energy[i]=v,a.energy[f]=u-v}else d===m.EMPTY&&a.blue[f]===m.MESH&&a.energy[i]>=vs&&a.temp[f]<et.MESH_REPAIR_MAX&&(a.type[f]=m.MESH,a.energy[i]-=vs,a.energy[f]=0,a.gene[f]=0,a.age[f]=0,a.stamp[f]=s)}function Ki(a,e,t,i,s){const o=a.w,n=a.gene[i],r=a.age[i]+1;if(a.age[i]=r>65535?65535:r,a.temp[i]>Ui(n)||r>Bi(n)){a.type[i]=m.FEED,a.energy[i]=0,a.gene[i]=0,a.age[i]=0,a.stamp[i]=s;return}if((r&1)===0){const d=3-St(n),u=a.energy[i]+d;a.energy[i]=u>255?255:u}if(a.energy[i]>=Pi(n)){const d=Rt(n),u=tt(a.rng,32768)?d:Te(a.rng,8);for(let v=0;v<8;v++){const g=u+v&7,b=e+Fe[g],p=t+Le[g];if(b<0||p<0||b>=o||p>=a.h)continue;const x=p*o+b;if(a.type[x]!==m.FEED)continue;let y=n;a.params.mutation>0&&Te(a.rng,1e3)<a.params.mutation&&(y=n^1<<Te(a.rng,8));const R=a.energy[i]>>1;a.type[x]=m.REPLICATOR,a.gene[x]=y,a.energy[x]=R,a.age[x]=0,a.energy[i]-=R,a.stamp[x]=s,a.stamp[i]=s;return}}if(a.fx[i]!==0||a.fy[i]!==0){cs(a,e,t,i,s);return}if(!tt(a.rng,16384))return;const c=tt(a.rng,32768)?Rt(n):Te(a.rng,8),l=e+Fe[c],f=t+Le[c];Et(a,l,f)&&wt(a,i,f*o+l,s)}const Qi=128,ci=176;function li(){return{gx:0,gy:1,mutation:10,ambient:.2}}function hi(a,e=Qi,t=ci,i=li()){const s=e*t,o={w:e,h:t,n:s,tick:0,type:new Uint8Array(s),energy:new Uint8Array(s),gene:new Uint8Array(s),age:new Uint16Array(s),blue:new Uint8Array(s),temp:new Float32Array(s),fx:new Int8Array(s),fy:new Int8Array(s),rng:Ii(a),params:{...i},tempB:new Float32Array(s),stamp:new Uint32Array(s)};return o.temp.fill(i.ambient),o}function Ot(a){return{w:a.w,h:a.h,n:a.n,tick:a.tick,type:a.type.slice(),energy:a.energy.slice(),gene:a.gene.slice(),age:a.age.slice(),blue:a.blue.slice(),temp:a.temp.slice(),fx:a.fx.slice(),fy:a.fy.slice(),rng:a.rng.slice(),params:{...a.params},tempB:new Float32Array(a.n),stamp:new Uint32Array(a.n)}}function fi(a,e){a.tick=e.tick,a.type.set(e.type),a.energy.set(e.energy),a.gene.set(e.gene),a.age.set(e.age),a.blue.set(e.blue),a.temp.set(e.temp),a.fx.set(e.fx),a.fy.set(e.fy),a.rng.set(e.rng),a.params={...e.params},a.stamp.fill(0)}function Zi(a,e){let t=0;const i=a.type;for(let s=0;s<a.n;s++)i[s]===e&&t++;return t}const ct=a=>Math.round(ci*a),Lt={bridgeDeckY:ct(.6),fireLatticeTop:ct(.2),fireLatticeBottom:ct(.76),fireFloorY:ct(.9)};function Ji(a){for(let e=0;e<a.w;e++)Me(a,e,m.WALL),Me(a,(a.h-1)*a.w+e,m.WALL);for(let e=0;e<a.h;e++)Me(a,e*a.w,m.WALL),Me(a,e*a.w+a.w-1,m.WALL)}function Ae(a,e,t,i,s,o,n=0){for(let r=t;r<=s;r++)for(let c=e;c<=i;c++)c>=0&&r>=0&&c<a.w&&r<a.h&&Me(a,r*a.w+c,o,n)}function We(a,e,t,i,s,o,n){for(let r=t;r<=s;r++)for(let c=e;c<=i;c++){const l=r*a.w+c;a.type[l]===m.EMPTY&&tt(a.rng,n)&&Me(a,l,o)}}function at(a,e){const t=hi(a,void 0,void 0,{...li(),...e});return Ji(t),t}const Xe=[{id:"crystal-garden",name:"Crystal Garden",blurb:"Seeds capture drifting feed and grow lattices.",hint:"Draw crystal seeds or heat a branch to melt it.",build(a){const e=at(a,{gx:0,gy:0,ambient:.15});We(e,1,1,e.w-2,e.h-2,m.FEED,Math.floor(65536*.28));for(let t=0;t<6;t++){const i=12+Te(e.rng,e.w-24),s=20+Te(e.rng,e.h-40);Me(e,s*e.w+i,m.CRYSTAL,t&3)}return e}},{id:"healing-bridge",name:"Self-Healing Bridge",blurb:"Bonded mesh stores feed and rebuilds missing cells.",hint:"Use Cut on the bridge and watch it regrow.",build(a){const e=at(a,{gx:0,gy:1,ambient:.2}),t=Lt.bridgeDeckY;Ae(e,1,t,14,e.h-2,m.WALL),Ae(e,e.w-15,t,e.w-2,e.h-2,m.WALL),Ae(e,15,t-4,e.w-16,t+1,m.MESH);for(let i=20;i<e.w-20;i+=12)Ae(e,i,t-14,i+1,t-5,m.MESH);return Ae(e,15,t-16,e.w-16,t-15,m.MESH),We(e,16,12,e.w-17,t-40,m.FEED,Math.floor(65536*.4)),e}},{id:"fire-lattice",name:"Fire Lattice",blurb:"Heat burns mesh to debris; it rebuilds once it cools.",hint:"Heat the lattice, or erase the heater to let it heal.",build(a){const e=at(a,{gx:0,gy:1,ambient:.2}),t=Lt.fireLatticeTop,i=Lt.fireLatticeBottom,s=Lt.fireFloorY;for(let o=t;o<=i;o+=10)Ae(e,10,o,e.w-11,o+1,m.MESH);for(let o=10;o<=e.w-11;o+=12)Ae(e,o,t,o+1,i+1,m.MESH);return Ae(e,1,s,e.w-2,e.h-2,m.WALL),We(e,2,i+8,e.w-3,s-1,m.FEED,Math.floor(65536*.6)),We(e,2,3,e.w-3,t-6,m.FEED,Math.floor(65536*.3)),Ae(e,58,s-4,69,s-1,m.HEATER),e}},{id:"replicator-soup",name:"Replicator Soup",blurb:"Replicators copy their genome into feed, with mutation.",hint:"Colours are lineages. Raise mutation in the menu.",build(a){const e=at(a,{gx:0,gy:0,ambient:.2,mutation:25});We(e,1,1,e.w-2,e.h-2,m.FEED,Math.floor(65536*.33));for(let t=0;t<8;t++){const i=8+Te(e.rng,e.w-16),s=8+Te(e.rng,e.h-16);Me(e,s*e.w+i,m.REPLICATOR,t*37&231)}return e}},{id:"avalanche",name:"Avalanche",blurb:"Loose matter under gravity, deflected by shelves.",hint:"Push matter around or change gravity in the menu.",build(a){const e=at(a,{gx:0,gy:1,ambient:.2});We(e,20,3,e.w-21,ct(.3),m.FEED,Math.floor(65536*.7));for(let t=0;t<6;t++){const i=ct(.36)+t*16,s=t%2===0;for(let o=0;o<50;o++){const n=s?8+o:e.w-9-o;Ae(e,n,i+(o>>2),n,i+(o>>2),m.WALL)}}return Ae(e,40,e.h-12,87,e.h-10,m.MESH),e}},{id:"selection-pressure",name:"Selection Pressure",blurb:"A hot zone lets only heat-tolerant lineages survive.",hint:"Watch new colours take the warm side over time.",build(a){const e=at(a,{gx:0,gy:0,ambient:.2,mutation:60});Ae(e,1,1,2,e.h-2,m.HEATER);for(const t of[18,34,50])for(let i=3;i<e.h-3;i+=5)Me(e,i*e.w+t,m.HEATER);We(e,3,1,e.w-2,e.h-2,m.FEED,Math.floor(65536*.35));for(let t=0;t<10;t++){const i=70+Te(e.rng,50),s=10+Te(e.rng,e.h-20);Me(e,s*e.w+i,m.REPLICATOR,2|(t&1)<<6)}for(let t=0;t<e.h;t++)for(let i=0;i<e.w;i++){const s=.2+.75*Math.max(0,1-i/64);e.temp[t*e.w+i]=Math.fround(s)}return e}}];function Ne(a){const e=Xe.find(t=>t.id===a);if(!e)throw new Error(`Unknown experiment: ${a}`);return e}function Ce(a,e){for(let t=0;t<e.length;t++)a^=e[t],a=Math.imul(a,16777619);return a>>>0}const De=a=>new Uint8Array(a.buffer,a.byteOffset,a.byteLength);function kt(a){let e=2166136261;e=Ce(e,De(a.type)),e=Ce(e,De(a.energy)),e=Ce(e,De(a.gene)),e=Ce(e,De(a.age)),e=Ce(e,De(a.blue)),e=Ce(e,De(a.temp)),e=Ce(e,De(a.fx)),e=Ce(e,De(a.fy)),e=Ce(e,De(a.rng));const t=a.params,i=new Float64Array([a.tick,a.w,a.h,t.gx,t.gy,t.mutation,t.ambient]);return e=Ce(e,De(i)),e.toString(16).padStart(8,"0")}class lt{constructor(e,t){h(this,"world");h(this,"base");h(this,"log",[]);h(this,"experimentId");h(this,"seed");h(this,"pending",[]);this.experimentId=e,this.seed=t,this.world=Ne(e).build(t),this.base=Ot(this.world)}static fromWorlds(e,t,i,s,o){const n=Object.create(lt.prototype);return n.experimentId=e,n.seed=t,n.world=i,n.base=s,n.log=o.slice(),n.pending=[],n}reset(e=this.experimentId,t=this.seed){this.experimentId=e,this.seed=t,this.world=Ne(e).build(t),this.base=Ot(this.world),this.log=[],this.pending=[]}queue(e){this.pending.push({...e,t:this.world.tick})}flush(){if(this.pending.length!==0){for(const e of this.pending)e.t=this.world.tick,Mt(this.world,e),this.log.push(e);this.pending.length=0}}tick(){this.flush(),rs(this.world)}hash(){return kt(this.world)}replay(e=this.world.tick){return ui(this.base,this.log,e)}}function ui(a,e,t){const i=Ot(a);fi(i,a);let s=0;for(;s<e.length&&e[s].t<i.tick;)s++;for(;i.tick<t;){for(;s<e.length&&e[s].t===i.tick;)Mt(i,e[s++]);rs(i)}for(;s<e.length&&e[s].t===i.tick;)Mt(i,e[s++]);return i}const di="morph-save",jt=1;function Ue(a){const e=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);let t="";const i=32768;for(let s=0;s<e.length;s+=i)t+=String.fromCharCode.apply(null,e.subarray(s,s+i));return btoa(t)}function ea(a){const e=atob(a),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t}function Ie(a,e,t){const i=ea(e);if(i.byteLength!==a.byteLength)throw new Error(`Save is corrupt: ${t} has wrong size`);new Uint8Array(a.buffer,a.byteOffset,a.byteLength).set(i)}function gs(a){return{w:a.w,h:a.h,tick:a.tick,params:{...a.params},rng:Ue(a.rng),type:Ue(a.type),energy:Ue(a.energy),gene:Ue(a.gene),age:Ue(a.age),blue:Ue(a.blue),temp:Ue(a.temp),fx:Ue(a.fx),fy:Ue(a.fy)}}function bs(a){if(!(a.w>0&&a.h>0&&a.w*a.h<=1<<20))throw new Error("Save is corrupt: bad grid size");const e=hi(0,a.w,a.h,a.params);return e.tick=a.tick,Ie(e.rng,a.rng,"rng"),Ie(e.type,a.type,"type"),Ie(e.energy,a.energy,"energy"),Ie(e.gene,a.gene,"gene"),Ie(e.age,a.age,"age"),Ie(e.blue,a.blue,"blue"),Ie(e.temp,a.temp,"temp"),Ie(e.fx,a.fx,"fx"),Ie(e.fy,a.fy,"fy"),e}function ta(a,e,t,i,s,o){return{format:di,version:1,name:a,createdAt:new Date().toISOString(),experimentId:e,seed:t,hash:kt(i),current:gs(i),base:gs(s),log:o.slice()}}const xs={};function sa(a){if(!a||typeof a!="object")throw new Error("Not a MORPH save");let e=a;if(e.format!==di)throw new Error("Not a MORPH save");for(;typeof e.version=="number"&&e.version<jt&&xs[e.version];)e=xs[e.version](e);if(e.version!==jt)throw new Error(`Unsupported save version ${String(e.version)} (this build reads version ${jt})`);const t=e,i=bs(t.current),s=bs(t.base),o=kt(i);if(o!==t.hash)throw new Error("Save is corrupt: state hash mismatch");return{name:t.name,createdAt:t.createdAt,experimentId:t.experimentId,seed:t.seed,hash:o,current:i,base:s,log:t.log}}async function mi(a,e){const t=new Response(new Blob([a]).stream().pipeThrough(e));return new Uint8Array(await t.arrayBuffer())}async function ia(a){const e=new TextEncoder().encode(JSON.stringify(a));return mi(e,new CompressionStream("gzip"))}async function aa(a){let e;try{e=new TextDecoder().decode(await mi(a,new DecompressionStream("gzip")))}catch{throw new Error("Save is corrupt: cannot decompress")}let t;try{t=JSON.parse(e)}catch{throw new Error("Save is corrupt: bad JSON")}return sa(t)}const ys=1,ws=8,Ct=(a,e,t)=>a<e?e:a>t?t:a;class oa{constructor(e,t){h(this,"zoom",1);h(this,"cx");h(this,"cy");h(this,"tz",1);h(this,"tcx");h(this,"tcy");this.gw=e,this.gh=t,this.cx=this.tcx=e/2,this.cy=this.tcy=t/2}get isZoomed(){return this.tz>1.001||this.zoom>1.001}clampTarget(){this.tz=Ct(this.tz,ys,ws);const e=this.gw/(2*this.tz),t=this.gh/(2*this.tz);this.tcx=Ct(this.tcx,e,this.gw-e),this.tcy=Ct(this.tcy,t,this.gh-t)}zoomAt(e,t,i,s=!1){const o=Ct(this.tz*e,ys,ws),n=o/this.tz;this.tcx=t-(t-this.tcx)/n,this.tcy=i-(i-this.tcy)/n,this.tz=o,this.clampTarget(),s&&this.snap()}pan(e,t,i=!1){this.tcx-=e,this.tcy-=t,this.clampTarget(),i&&this.snap()}reset(e=!1){this.tz=1,this.tcx=this.gw/2,this.tcy=this.gh/2,e&&this.snap()}copyFrom(e){this.tz=e.tz,this.tcx=e.tcx,this.tcy=e.tcy,this.snap()}snap(){this.zoom=this.tz,this.cx=this.tcx,this.cy=this.tcy}update(e){const t=1-Math.exp(-e*.016),i=this.tz-this.zoom,s=this.tcx-this.cx,o=this.tcy-this.cy;return Math.abs(i)<1e-4&&Math.abs(s)<.001&&Math.abs(o)<.001?(this.snap(),!1):(this.zoom+=i*t,this.cx+=s*t,this.cy+=o*t,!0)}view(e){const t=e.scale*this.zoom;return{x:e.x+e.w/2-this.cx*t,y:e.y+e.h/2-this.cy*t,w:this.gw*t,h:this.gh*t,scale:t}}}function na(a,e,t,i,s=0,o=0,n=0,r=0){const c=Math.max(a/2,t-n-r),l=Math.max(e/2,i-s-o),f=Math.min(c/a,l/e),d=a*f,u=e*f;return{x:r+(c-d)/2,y:s+(l-u)/2,w:d,h:u,scale:f}}function ra(a,e,t,i,s){const o=Math.floor((i-a.x)/a.scale),n=Math.floor((s-a.y)/a.scale);return o<0||n<0||o>=e||n>=t?null:{x:o,y:n}}class Ht{constructor(e,t){h(this,"camera");h(this,"fit",{x:0,y:0,w:1,h:1,scale:1});h(this,"cssW",1);h(this,"cssH",1);h(this,"dpr",1);this.gw=e,this.gh=t,this.camera=new oa(e,t)}layout(e,t,i,s=0,o=0,n=0,r=0){this.cssW=e,this.cssH=t,this.dpr=i,this.fit=na(this.gw,this.gh,e,t,s,o,n,r)}get rect(){return this.camera.view(this.fit)}toCell(e,t){return ra(this.rect,this.gw,this.gh,e,t)}toGrid(e,t){const i=this.rect;return{x:(e-i.x)/i.scale,y:(t-i.y)/i.scale}}}const we=(a,e,t)=>(255<<24|t<<16|e<<8|a)>>>0,Ve=a=>a<0?0:a>255?255:a|0;function ca(a,e,t){const i=e*Math.min(t,1-t),s=o=>{const n=(o+a/30)%12;return t-i*Math.max(-1,Math.min(n-3,9-n,1))};return[s(0)*255,s(8)*255,s(4)*255]}const ot=[6,8,15];function pi(a){const e=St(a),t=[190,140,40,0][e]+Rt(a)*6-dt(a)*4;return ca((t+360)%360,.85,.52+dt(a)*.02)}class Dt{constructor(e,t,i){h(this,"kind","classic");h(this,"canvas");h(this,"view");h(this,"ctx");h(this,"off");h(this,"offCtx");h(this,"img");h(this,"px");h(this,"replPal",new Uint32Array(256));h(this,"crystalPal");h(this,"thermal",new Uint32Array(256));h(this,"heatView",!1);h(this,"dpr",1);this.canvas=e,this.view=new Ht(t,i);const s=e.getContext("2d",{alpha:!1});if(!s)throw new Error("Canvas 2D unavailable");this.ctx=s,this.off=document.createElement("canvas"),this.off.width=t,this.off.height=i;const o=this.off.getContext("2d");if(!o)throw new Error("Canvas 2D unavailable");this.offCtx=o,this.img=o.createImageData(t,i),this.px=new Uint32Array(this.img.data.buffer);for(let n=0;n<256;n++){const[r,c,l]=pi(n);this.replPal[n]=we(r,c,l)}this.crystalPal=new Uint32Array([we(120,220,255),we(140,255,210),we(190,170,255),we(235,245,255)]);for(let n=0;n<256;n++){const r=n/255,c=r<.35?0:r<.7?(r-.35)/.35*255:255,l=r<.7?0:r<.9?(r-.7)/.2*230:230+(r-.9)/.1*25,f=r<.35?(.35-r)/.35*200:r>.9?(r-.9)/.1*255:0;this.thermal[n]=we(Ve(c),Ve(l),Ve(f))}}resize(e,t,i,s=0,o=0,n=0,r=0){this.dpr=i,this.canvas.width=Math.max(1,Math.round(e*i)),this.canvas.height=Math.max(1,Math.round(t*i)),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.view.layout(e,t,i,s,o,n,r)}get rect(){return this.view.rect}setTouch(){}stats(){return{renderer:"classic"}}dispose(){}draw(e,t=0,i=0){const{px:s,replPal:o,crystalPal:n,thermal:r}=this,{type:c,temp:l,energy:f,gene:d,blue:u}=e,v=e.w,g=this.heatView,b=ot[0],p=ot[1],x=ot[2];for(let _=0;_<e.n;_++){const M=c[_],L=l[_];let A;switch(M){case m.EMPTY:{if(u[_]===m.MESH)A=we(34,24,60);else{let T=b,E=p,F=x;if(L>.3){const S=(L-.3)*1.4;T+=120*S,E+=30*S*S}else L<.12&&(F+=(.12-L)*260);A=we(Ve(T),Ve(E),Ve(F))}break}case m.WALL:{const T=64+(_%v*7+(_/v|0)*13&7)*2;A=we(T,T+6,T+22);break}case m.FEED:{const T=(_*2654435761>>>28)*3;A=we(150+T,118+T,78+(T>>1));break}case m.CRYSTAL:A=n[d[_]&3];break;case m.MESH:{const T=.55+f[_]/255*.45;A=we(Ve(150*T),Ve(96*T),Ve(255*T));break}case m.REPLICATOR:A=o[d[_]];break;case m.HEATER:A=we(255,96+(_*31&31),40);break;default:A=we(255,0,255)}if(g){const T=r[L*255|0],E=(T&255)*.6+(A&255)*.4|0,F=(T>>8&255)*.6+(A>>8&255)*.4|0,S=(T>>16&255)*.6+(A>>16&255)*.4|0;A=we(E,F,S)}s[_]=A}this.offCtx.putImageData(this.img,0,0);const y=this.ctx,R=this.dpr;y.fillStyle=`rgb(${ot[0]},${ot[1]},${ot[2]})`,y.fillRect(0,0,this.canvas.width,this.canvas.height),y.imageSmoothingEnabled=!1;const w=this.rect;y.drawImage(this.off,Math.round(w.x*R),Math.round(w.y*R),Math.round(w.w*R),Math.round(w.h*R))}}const ut=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:150,detail:0},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:350,detail:.6},{name:"High",pixelRatio:2,bloomLevels:2,particles:600,detail:1},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:900,detail:1}],Nt=2,la=90,ha=1500,fa=500,Es=20,_s=17.6,Kt=2e3,ua=100,Ts=8e3,As=3e4,nt=[1,.9,.8],da=4e3,ma=6e4,pa=12e4,Rs=3e5,va=150,ga=1e3,Ms=[!1,!0,!1,!1];class ba{constructor(e=Nt){h(this,"level");h(this,"mode","auto");h(this,"changes",[]);h(this,"fine",!1);h(this,"scaleIdx",0);h(this,"thermal",!1);h(this,"holdUntil",0);h(this,"fails",new Map);h(this,"buf",[]);h(this,"lastChange",0);h(this,"failedAt",new Map);h(this,"bufMs",0);h(this,"settleUntil",0);h(this,"v8",!1);h(this,"changeCount",0);h(this,"held",0);h(this,"forceScale");this.level=e}setMode(e,t=0){this.mode=e,this.buf=[],this.bufMs=0,this.lastChange=t,this.scaleIdx=0,this.thermal=!1,this.holdUntil=0,this.held=0,e!=="auto"?this.level=e:this.level=Math.min(this.level,Nt)}get scale(){return this.fine?this.forceScale??nt[this.scaleIdx]:1}sample(e,t){if(this.mode!=="auto")return!1;if(e>1e3)return this.buf=[],this.bufMs=0,!1;if(t<this.settleUntil)return!1;const i=Math.min(e,250);this.buf.push(i),this.bufMs+=i;const s=this.buf.length>=3&&Math.min(...this.buf.slice(-3))>=ua;if(this.buf.length<la&&!(this.bufMs>=ha&&this.buf.length>=10)&&!s)return!1;const o=this.buf.slice().sort((l,f)=>l-f);this.buf=[],this.bufMs=0;const n=o[Math.floor(o.length*.9)],r=t-this.lastChange,c=this.decide(n,t,r);return!c&&r>Kt&&this.held++,c}decide(e,t,i){if(this.fine)return this.fineStep(e,t,i);if(e>Es&&this.level>0&&i>Kt)return this.failedAt.set(this.level,t),this.change(this.level-1,t,e);if(e<_s&&this.level<Nt&&i>Ts){const s=this.failedAt.get(this.level+1);if(s===void 0||t-s>As)return this.change(this.level+1,t,e)}return!1}fineStep(e,t,i){const s=this.v8&&this.scaleIdx<nt.length-1?ga:Kt;if(e>Es&&i>s&&(this.level>0||this.scaleIdx<nt.length-1)){const o=i>ma,n=this.level*10+this.scaleIdx,r=(this.fails.get(n)??[]).filter(c=>t-c<Rs);return r.push(t),this.fails.set(n,r),this.failedAt.set(n,t),o&&(this.thermal=!0,this.holdUntil=t+pa),this.scaleIdx<nt.length-1?this.change(this.level,t,e,this.scaleIdx+1):this.change(this.level-1,t,e,this.v8&&Ms[this.level-1]?1:0)}if(e<_s&&i>da&&t>=this.holdUntil){this.thermal=!1;let o=this.level,n=this.scaleIdx-1;if(this.v8&&n===0&&Ms[o]&&(n=-1),n<0){if(this.level>=Nt||i<=Ts)return!1;o=this.level+1,n=nt.length-1}const r=o*10+n,c=(this.fails.get(r)??[]).filter(f=>t-f<Rs),l=this.failedAt.get(r);return c.length>=2||l!==void 0&&t-l<As?!1:this.change(o,t,e,n)}return!1}change(e,t,i,s=0){const o={at:Math.round(t),from:this.level,to:e,p90:Math.round(i*10)/10};return this.fine&&(o.scale=nt[s],this.thermal&&(o.thermal=!0)),this.changeCount++,this.held=0,this.changes.push(o),this.scaleIdx=this.fine?s:0,this.changes.length>20&&this.changes.shift(),this.level=e,this.lastChange=t,this.settleUntil=t+(this.v8&&e===o.from?va:fa),!0}get current(){return ut[this.level]}}const mt=7;class vi{constructor(e=1200){h(this,"data");h(this,"vx");h(this,"vy");h(this,"life");h(this,"maxLife");h(this,"drag");h(this,"grav");h(this,"col");h(this,"size");h(this,"x");h(this,"y");h(this,"count",0);h(this,"cap",600);this.max=e,this.data=new Float32Array(e*mt),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.x=new Float32Array(e),this.y=new Float32Array(e)}spawn(e,t,i,s,o,n,r,c,l,f=0,d=1.5){if(this.count>=this.cap||this.count>=this.max)return;const u=this.count++;this.x[u]=e,this.y[u]=t,this.vx[u]=i,this.vy[u]=s,this.life[u]=this.maxLife[u]=o,this.col[u*3]=n,this.col[u*3+1]=r,this.col[u*3+2]=c,this.size[u]=l,this.grav[u]=f,this.drag[u]=d}burst(e,t,i,s,o,n,r,c,l,f=0){for(let d=0;d<i;d++){const u=Math.random()*Math.PI*2,v=s*(.4+Math.random()*.6);this.spawn(e,t,Math.cos(u)*v,Math.sin(u)*v,o*(.6+Math.random()*.4),n,r,c,l,f)}}update(e,t,i){let s=0;const o=this.data;for(let n=0;n<this.count;n++){const r=this.life[n]-e;if(r<=0)continue;const c=Math.exp(-this.drag[n]*e);let l=this.vx[n]*c+t*this.grav[n]*e,f=this.vy[n]*c+i*this.grav[n]*e;const d=this.x[n]+l*e,u=this.y[n]+f*e;this.x[s]=d,this.y[s]=u,this.vx[s]=l,this.vy[s]=f,this.life[s]=r,this.maxLife[s]=this.maxLife[n],this.drag[s]=this.drag[n],this.grav[s]=this.grav[n],this.size[s]=this.size[n],this.col[s*3]=this.col[n*3],this.col[s*3+1]=this.col[n*3+1],this.col[s*3+2]=this.col[n*3+2];const v=s*mt,g=r/this.maxLife[s];o[v]=d,o[v+1]=u,o[v+2]=this.col[s*3],o[v+3]=this.col[s*3+1],o[v+4]=this.col[s*3+2],o[v+5]=g*g*(3-2*g),o[v+6]=this.size[s],s++,l=f=0}this.count=s}clear(){this.count=0}}function Ss(a,e,t,i){const s=a.createShader(e);if(!s)throw new Error("createShader failed");if(a.shaderSource(s,t),a.compileShader(s),!a.getShaderParameter(s,a.COMPILE_STATUS)&&!a.isContextLost()){const o=a.getShaderInfoLog(s);throw a.deleteShader(s),new Error(`${i} shader: ${o}`)}return s}function J(a,e,t,i,s=[]){const o=a.createProgram();if(!o)throw new Error("createProgram failed");const n=Ss(a,a.VERTEX_SHADER,e,i+".vs"),r=Ss(a,a.FRAGMENT_SHADER,t,i+".fs");if(a.attachShader(o,n),a.attachShader(o,r),s.forEach((f,d)=>a.bindAttribLocation(o,d,f)),a.linkProgram(o),!a.getProgramParameter(o,a.LINK_STATUS)&&!a.isContextLost())throw new Error(`${i} link: ${a.getProgramInfoLog(o)}`);a.deleteShader(n),a.deleteShader(r);const c={},l=a.getProgramParameter(o,a.ACTIVE_UNIFORMS);for(let f=0;f<l;f++){const d=a.getActiveUniform(o,f);d&&(c[d.name.replace(/\[0\]$/,"")]=a.getUniformLocation(o,d.name))}return{prog:o,u:c}}function Ze(a,e,t,i,s=null,o=a.RGBA8,n=a.RGBA){const r=a.createTexture();if(!r)throw new Error("createTexture failed");return a.bindTexture(a.TEXTURE_2D,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,i?a.LINEAR:a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,i?a.LINEAR:a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texImage2D(a.TEXTURE_2D,0,o,e,t,0,n,a.UNSIGNED_BYTE,s),r}function _e(a,e,t,i,s=1){const o=a.createFramebuffer();if(!o)throw new Error("createFramebuffer failed");a.bindFramebuffer(a.FRAMEBUFFER,o);const n=[],r=[];for(let l=0;l<s;l++){const f=Ze(a,e,t,i);a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+l,a.TEXTURE_2D,f,0),n.push(f),r.push(a.COLOR_ATTACHMENT0+l)}a.drawBuffers(r);const c=a.checkFramebufferStatus(a.FRAMEBUFFER);if(c!==a.FRAMEBUFFER_COMPLETE&&!a.isContextLost())throw new Error("framebuffer incomplete: 0x"+c.toString(16));return a.bindFramebuffer(a.FRAMEBUFFER,null),{fb:o,tex:n,w:e,h:t}}function Je(a,e){e&&(a.deleteFramebuffer(e.fb),e.tex.forEach(t=>a.deleteTexture(t)))}const bt=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,gi=`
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
`,xa=`#version 300 es
precision highp float;
precision highp int;
${gi}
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
}`,ya=`#version 300 es
precision highp float;
precision highp int;
${gi}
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
}`,wa=`#version 300 es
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
}`,Ea=`#version 300 es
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
}`,_a=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel; // 1 / source size
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,Ta=`#version 300 es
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
}`,Aa=`#version 300 es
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
}`,Ra=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function Ma(a,e,t){const i=e*Math.min(t,1-t),s=o=>{const n=(o+a/30)%12;return t-i*Math.max(-1,Math.min(n-3,9-n,1))};return[s(0),s(8),s(4)]}function Sa(a){const e=[190,140,40,0][St(a)]+Rt(a)*6-dt(a)*4;return Ma((e+360)%360,.85,.55)}class ka{constructor(e,t,i,s){h(this,"kind","gl");h(this,"canvas");h(this,"view");h(this,"heatView",!1);h(this,"onLost",null);h(this,"lost",!1);h(this,"gl");h(this,"quad");h(this,"pAnim");h(this,"pScene");h(this,"pPart");h(this,"pDown");h(this,"pBlur");h(this,"pComp");h(this,"stateCur");h(this,"statePrev");h(this,"blueTex");h(this,"black");h(this,"anim");h(this,"animIdx",0);h(this,"scene",null);h(this,"b1",[]);h(this,"b2",[]);h(this,"glow");h(this,"partVao");h(this,"partBuf");h(this,"pack");h(this,"lastType");h(this,"lastWorld",null);h(this,"lastTick",-1);h(this,"needReset",!0);h(this,"particles",new vi);h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"time",0);h(this,"gw");h(this,"gh");h(this,"fboScale",1);h(this,"levelApplied",-1);h(this,"packMs",0);this.quality=s,this.canvas=e,this.gw=t,this.gh=i,this.view=new Ht(t,i);const o=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!o)throw new Error("WebGL 2 unavailable");this.gl=o,e.addEventListener("webglcontextlost",d=>{d.preventDefault(),this.lost=!0,this.onLost?.()}),this.pAnim=J(o,bt,xa,"anim",["aPos"]),this.pScene=J(o,bt,ya,"scene",["aPos"]),this.pPart=J(o,wa,Ea,"particles",["aPos","aCol","aSize"]),this.pDown=J(o,bt,_a,"down",["aPos"]),this.pBlur=J(o,bt,Ta,"blur",["aPos"]),this.pComp=J(o,bt,Aa,"composite",["aPos"]);const n=o.createVertexArray(),r=o.createBuffer();if(!n||!r)throw new Error("buffer alloc failed");this.quad=n,o.bindVertexArray(n),o.bindBuffer(o.ARRAY_BUFFER,r),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);const c=o.createVertexArray(),l=o.createBuffer();if(!c||!l)throw new Error("buffer alloc failed");this.partVao=c,this.partBuf=l,o.bindVertexArray(c),o.bindBuffer(o.ARRAY_BUFFER,l),o.bufferData(o.ARRAY_BUFFER,this.particles.data.byteLength,o.DYNAMIC_DRAW);const f=mt*4;o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,f,0),o.enableVertexAttribArray(1),o.vertexAttribPointer(1,4,o.FLOAT,!1,f,8),o.enableVertexAttribArray(2),o.vertexAttribPointer(2,1,o.FLOAT,!1,f,24),o.bindVertexArray(null),o.pixelStorei(o.UNPACK_ALIGNMENT,1),this.pack=new Uint8Array(t*i*4),this.lastType=new Uint8Array(t*i),this.stateCur=Ze(o,t,i,!1,this.pack),this.statePrev=Ze(o,t,i,!1,this.pack),this.blueTex=Ze(o,t,i,!1,new Uint8Array(t*i),o.R8,o.RED),this.black=Ze(o,1,1,!0,new Uint8Array([0,0,0,255])),this.glow=this.black,this.anim=[_e(o,t,i,!1,2),_e(o,t,i,!1,2)]}resize(e,t,i,s=0,o=0,n=0,r=0){this.view.layout(e,t,i,s,o,n,r),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.gl,t=this.quality.level;if(t===this.levelApplied)return;this.levelApplied=t;const i=ut[t],s=this.view,o=s.dpr,n=i.pixelRatio===0?o:Math.min(o,i.pixelRatio),r=Math.max(1,Math.round(s.cssW*n)),c=Math.max(1,Math.round(s.cssH*n));(this.canvas.width!==r||this.canvas.height!==c)&&(this.canvas.width=r,this.canvas.height=c),this.fboScale=n,Je(e,this.scene),this.b1.forEach(d=>Je(e,d)),this.b2.forEach(d=>Je(e,d)),this.scene=_e(e,r,c,!0,2);const l=Math.max(1,Math.round(r/4)),f=Math.max(1,Math.round(c/4));this.b1=[_e(e,l,f,!0),_e(e,l,f,!0)],this.b2=i.bloomLevels>1?[_e(e,Math.max(1,l>>1),Math.max(1,f>>1),!0),_e(e,Math.max(1,l>>1),Math.max(1,f>>1),!0)]:[],this.glow=this.black,this.particles.cap=i.particles}setTouch(e,t,i){this.touch.x=e,this.touch.y=t,this.touch.on=i}upload(e,t){const i=performance.now(),{type:s,energy:o,gene:n,temp:r,blue:c}=e,l=this.pack,f=this.lastType,d=this.particles,u=e.w,v=!t&&d.count<d.cap;for(let p=0;p<e.n;p++){const x=s[p],y=p<<2;l[y]=x,l[y+1]=o[p],l[y+2]=n[p];const R=r[p];l[y+3]=R<=0?0:R>=1?255:R*255|0;const w=f[p];if(v&&x!==w)this.events(p%u,p/u|0,w,x,n[p],R,c[p]);else if(v&&x===m.HEATER&&Math.random()<.004){const _=p%u,M=p/u|0;d.spawn(_+Math.random(),M+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.6,1,.45,.15,.55,-6,.8)}f[p]=x}const g=this.gl,b=this.statePrev;this.statePrev=this.stateCur,this.stateCur=b,g.bindTexture(g.TEXTURE_2D,this.stateCur),g.texSubImage2D(g.TEXTURE_2D,0,0,0,this.gw,this.gh,g.RGBA,g.UNSIGNED_BYTE,l),t&&(g.bindTexture(g.TEXTURE_2D,this.statePrev),g.texSubImage2D(g.TEXTURE_2D,0,0,0,this.gw,this.gh,g.RGBA,g.UNSIGNED_BYTE,l)),g.bindTexture(g.TEXTURE_2D,this.blueTex),g.texSubImage2D(g.TEXTURE_2D,0,0,0,this.gw,this.gh,g.RED,g.UNSIGNED_BYTE,c),this.packMs=this.packMs*.9+(performance.now()-i)*.1}events(e,t,i,s,o,n,r){const c=this.particles,l=e+.5,f=t+.5,d=Math.random();if(s===m.CRYSTAL&&i===m.FEED){if(d<.3){const u=Ra[o&3];c.burst(l,f,1,3,.7,u[0]*1.2,u[1]*1.2,u[2]*1.2,.35)}}else if(s===m.MESH&&r===m.MESH&&i!==m.MESH)d<.6&&c.burst(l,f,2,5,.6,.75,.6,1.4,.4);else if(s===m.REPLICATOR&&i===m.FEED){if(d<.35){const u=Sa(o);c.burst(l,f,1,2.5,.9,u[0]*1.3,u[1]*1.3,u[2]*1.3,.45)}}else i===m.MESH&&s===m.FEED&&n>.7?d<.7&&c.burst(l,f,2,7,1,1.2,.5,.12,.45,-5):i===m.CRYSTAL&&s===m.FEED?d<.3&&c.burst(l,f,1,2,.8,.5,.75,1,.4,-3):s===m.EMPTY&&(i===m.MESH||i===m.CRYSTAL||i===m.WALL)&&d<.25&&c.burst(l,f,1,6,.5,.6,.65,.9,.3,4)}fullscreen(){const e=this.gl;e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,i){const s=this.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,t),i&&s.uniform1i(i,e)}draw(e,t,i){const s=this.gl;if(this.lost||s.isContextLost())return;this.applyQuality();const o=this.scene,n=Math.min(Math.max(i,0),100)/1e3;this.time=(this.time+n)%3600;const r=this.needReset||e!==this.lastWorld||e.tick<this.lastTick||e.tick-this.lastTick>16;this.needReset=!1,r&&this.particles.clear(),this.lastWorld=e,this.lastTick=e.tick,this.upload(e,r);const c=this.anim[this.animIdx],l=this.anim[this.animIdx^1];this.animIdx^=1,s.disable(s.BLEND),s.bindFramebuffer(s.FRAMEBUFFER,l.fb),s.viewport(0,0,this.gw,this.gh);let f=this.pAnim;s.useProgram(f.prog),this.bindTex(0,this.stateCur,f.u.uCur),this.bindTex(1,this.statePrev,f.u.uPrev),this.bindTex(2,this.blueTex,f.u.uBlue),this.bindTex(3,c.tex[0],f.u.uAnimA),this.bindTex(4,c.tex[1],f.u.uAnimB),s.uniform1f(f.u.uDt,n),s.uniform1f(f.u.uReset,r?1:0),s.uniform2i(f.u.uGrid,this.gw,this.gh),this.fullscreen();const d=this.fboScale,u=this.view.rect;s.bindFramebuffer(s.FRAMEBUFFER,o.fb),s.viewport(0,0,o.w,o.h),f=this.pScene,s.useProgram(f.prog),this.bindTex(0,l.tex[0],f.u.uAnimA),this.bindTex(1,l.tex[1],f.u.uAnimB),this.bindTex(2,this.glow,f.u.uGlow),s.uniform2i(f.u.uGrid,this.gw,this.gh),s.uniform2f(f.u.uRes,o.w,o.h),s.uniform3f(f.u.uView,u.x*d,u.y*d,u.scale*d),s.uniform1f(f.u.uTime,this.time);const v=this.touch;v.s+=((v.on?1:0)-v.s)*(1-Math.exp(-n*(v.on?14:4))),s.uniform4f(f.u.uTouch,v.x,v.y,v.s,0),s.uniform1f(f.u.uHeatView,this.heatView?1:0),s.uniform1f(f.u.uDetail,ut[this.quality.level].detail),this.fullscreen();const g=this.particles;g.update(n,e.params.gx*20,e.params.gy*20),g.count>0&&(s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE),f=this.pPart,s.useProgram(f.prog),s.uniform2f(f.u.uRes,o.w,o.h),s.uniform3f(f.u.uView,u.x*d,u.y*d,u.scale*d),s.bindVertexArray(this.partVao),s.bindBuffer(s.ARRAY_BUFFER,this.partBuf),s.bufferSubData(s.ARRAY_BUFFER,0,g.data,0,g.count*mt),s.drawArrays(s.POINTS,0,g.count),s.disable(s.BLEND));const b=(y,R,w,_)=>{s.bindFramebuffer(s.FRAMEBUFFER,_.fb),s.viewport(0,0,_.w,_.h);const M=this.pDown;s.useProgram(M.prog),this.bindTex(0,y,M.u.uSrc),s.uniform2f(M.u.uTexel,1/R,1/w),this.fullscreen()},p=y=>{const R=this.pBlur;s.useProgram(R.prog),s.bindFramebuffer(s.FRAMEBUFFER,y[1].fb),s.viewport(0,0,y[1].w,y[1].h),this.bindTex(0,y[0].tex[0],R.u.uSrc),s.uniform2f(R.u.uDir,1/y[0].w,0),this.fullscreen(),s.bindFramebuffer(s.FRAMEBUFFER,y[0].fb),this.bindTex(0,y[1].tex[0],R.u.uSrc),s.uniform2f(R.u.uDir,0,1/y[0].h),this.fullscreen()};b(o.tex[1],o.w,o.h,this.b1[0]),p(this.b1);const x=this.b2.length===2;x&&(b(this.b1[0].tex[0],this.b1[0].w,this.b1[0].h,this.b2[0]),p(this.b2)),s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,this.canvas.width,this.canvas.height),f=this.pComp,s.useProgram(f.prog),this.bindTex(0,o.tex[0],f.u.uScene),this.bindTex(1,this.b1[0].tex[0],f.u.uBloom1),this.bindTex(2,x?this.b2[0].tex[0]:this.black,f.u.uBloom2),s.uniform1f(f.u.uBloom2On,x?1:0),s.uniform1f(f.u.uBloomGain,1),s.uniform2f(f.u.uRes,this.canvas.width,this.canvas.height),this.fullscreen(),this.glow=x?this.b2[0].tex[0]:this.b1[0].tex[0]}snap(){this.needReset=!0}stats(){return{renderer:"gl",quality:ut[this.quality.level].name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],particles:this.particles.count,packMs:Math.round(this.packMs*1e3)/1e3,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const bi=1,xi=2,ss=5,ks=6e3,Fa=7,La=3,Ca=3.2,Qt=(()=>{const a=[];for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++){if(t===0&&e===0)continue;const i=t*t+e*e;i<=10&&a.push([t,e,i])}return a.sort((e,t)=>e[2]-t[2]||Math.abs(e[0]*e[1])-Math.abs(t[0]*t[1])||e[1]-t[1]||e[0]-t[0]),a.map(([e,t])=>[e,t])})();function Fs(a){let e=a+2654435769|0;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)&255}class Da{constructor(e,t){h(this,"ox");h(this,"oy");h(this,"grow");h(this,"seed");h(this,"prevType");h(this,"events",new Int32Array(ks*ss));h(this,"eventCount",0);h(this,"moves",0);h(this,"births",0);h(this,"deaths",0);h(this,"pOx");h(this,"pOy");h(this,"pGrow");h(this,"pSeed");h(this,"dep");h(this,"frame",0);h(this,"started",!1);this.w=e,this.h=t;const i=e*t;this.ox=new Float32Array(i),this.oy=new Float32Array(i),this.grow=new Float32Array(i),this.seed=new Uint8Array(i),this.prevType=new Uint8Array(i),this.pOx=new Float32Array(i),this.pOy=new Float32Array(i),this.pGrow=new Float32Array(i),this.pSeed=new Uint8Array(i),this.dep=new Int32Array(i)}reset(e){const t=e.n;this.prevType.set(e.type),this.ox.fill(0),this.oy.fill(0),this.grow.fill(1);for(let i=0;i<t;i++)this.seed[i]=Fs(i);this.dep.fill(0),this.eventCount=0,this.started=!0}emit(e,t,i,s){if(this.eventCount>=ks)return;const o=this.eventCount++*ss,n=this.events;n[o]=e,n[o+1]=t%this.w,n[o+2]=t/this.w|0,n[o+3]=i,n[o+4]=s}update(e,t,i=!1){if(i||!this.started){this.reset(e);return}const s=this.w,o=this.h,n=e.n,r=e.type,c=this.prevType,l=this.dep,f=++this.frame;this.eventCount=0,this.moves=this.births=this.deaths=0,this.pOx.set(this.ox),this.pOy.set(this.oy),this.pGrow.set(this.grow),this.pSeed.set(this.seed);for(let p=0;p<n;p++){const x=c[p];x!==m.EMPTY&&r[p]!==x&&(l[p]=f)}for(let p=0;p<n;p++){const x=r[p],y=c[p];if(x===y||x===m.EMPTY)continue;const R=p%s,w=p/s|0;let _=-1;for(let M=0;M<Qt.length;M++){const L=R+Qt[M][0],A=w+Qt[M][1];if(L<0||A<0||L>=s||A>=o)continue;const T=A*s+L;if(l[T]===f&&c[T]===x){_=T;break}}if(_>=0){l[_]=-f;let M=this.pOx[_]+(_%s-R),L=this.pOy[_]+((_/s|0)-w);Math.hypot(M,L)>La&&(M=L=0),this.ox[p]=M,this.oy[p]=L,this.grow[p]=this.pGrow[_],this.seed[p]=this.pSeed[_],this.moves++}else this.ox[p]=0,this.oy[p]=0,this.grow[p]=0,this.seed[p]=Fs(p+e.tick*7919),this.births++,this.emit(bi,p,x,y)}for(let p=0;p<n;p++)l[p]===f&&r[p]===m.EMPTY&&(this.deaths++,this.emit(xi,p,c[p],m.EMPTY),this.ox[p]=this.oy[p]=0);const d=Math.exp(-22*Math.max(0,Math.min(t,.1))),u=Ca*Math.max(0,Math.min(t,.1)),v=this.ox,g=this.oy,b=this.grow;for(let p=0;p<n;p++){if(r[p]===m.EMPTY){(v[p]!==0||g[p]!==0)&&(v[p]=g[p]=0);continue}let x=v[p],y=g[p];(x!==0||y!==0)&&(x*=d,y*=d,x*x+y*y<1e-5&&(x=y=0),v[p]=x,g[p]=y),b[p]<1&&(b[p]=Math.min(1,b[p]+u))}c.set(r)}}function Na(a,e,t){const i=a.w,s=a.h,o=t*i+e,n=a.type[o];let r=0;if(n===m.WALL)for(let c=0;c<8;c++){const l=e+Fe[c],f=t+Le[c];l>=0&&f>=0&&l<i&&f<s&&a.type[f*i+l]===m.WALL&&(r|=1<<c)}else if(n===m.MESH)for(let c=0;c<8;c+=2){const l=e+Fe[c],f=t+Le[c];if(l<0||f<0||l>=i||f>=s)continue;const d=a.type[f*i+l];(d===m.MESH||d===m.WALL)&&(r|=1<<c)}else if(n===m.CRYSTAL){const c=a.gene[o]&3,l=ri[c];for(let f=0;f<l.length;f++){const d=l[f],u=e+Fe[d],v=t+Le[d];if(u<0||v<0||u>=i||v>=s)continue;const g=v*i+u;a.type[g]===m.CRYSTAL&&(a.gene[g]&3)===c&&(r|=1<<d)}}else if(n===m.REPLICATOR||n===m.HEATER){const c=a.gene[o];for(let l=0;l<8;l++){const f=e+Fe[l],d=t+Le[l];if(f<0||d<0||f>=i||d>=s)continue;const u=d*i+f;a.type[u]===n&&(n===m.HEATER||a.gene[u]===c)&&(r|=1<<l)}}else if(n===m.EMPTY&&a.blue[o]===m.MESH)for(let c=0;c<8;c+=2){const l=e+Fe[c],f=t+Le[c];if(l<0||f<0||l>=i||f>=s)continue;const d=f*i+l;(a.blue[d]===m.MESH||a.type[d]===m.MESH)&&(r|=1<<c)}return r}const ls=`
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
`,xt=`#version 300 es
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Pa=`#version 300 es
precision highp float;
${ls}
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
}`,Ba=`#version 300 es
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
}`,Ua=`#version 300 es
precision highp float;
${ls}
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
}`,Ls=`#version 300 es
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
}`,Ia=`#version 300 es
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
}`,Va=`#version 300 es
precision mediump float;
in vec4 vCol;
out vec4 o;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  o = vec4(vCol.rgb * exp(-r2 * 4.0) * vCol.a * 0.55, 0.0);
}`,Oa=`#version 300 es
precision mediump float;
uniform vec4 uColor;
out vec4 o;
void main() { o = uColor; }`,za=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel;
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,qa=`#version 300 es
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
}`,Ha=`#version 300 es
precision highp float;
${ls}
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
}`,is=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:300,detail:0,trails:!1,distort:!1,shadows:!1},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:900,detail:.6,trails:!0,distort:!1,shadows:!0},{name:"High",pixelRatio:2,bloomLevels:2,particles:1800,detail:1,trails:!0,distort:!0,shadows:!0},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:2600,detail:1,trails:!0,distort:!0,shadows:!0}],je=20,$a=3e3,Cs=260,Ga=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function Ya(a,e,t){const i=e*Math.min(t,1-t),s=o=>{const n=(o+a/30)%12;return t-i*Math.max(-1,Math.min(n-3,9-n,1))};return[s(0),s(8),s(4)]}function Ds(a){const e=[190,140,40,0][St(a)]+Rt(a)*6-dt(a)*4;return Ya((e+360)%360,.85,.55)}const Xa=[0,255,170,235,235,210,220,0];class Wa{constructor(e,t,i,s){h(this,"kind","living");h(this,"canvas");h(this,"view");h(this,"heatView",!1);h(this,"onLost",null);h(this,"onRestored",null);h(this,"lost",!1);h(this,"restores",0);h(this,"s");h(this,"gw");h(this,"gh");h(this,"tracker");h(this,"inst");h(this,"f32");h(this,"u8");h(this,"i8");h(this,"fieldData");h(this,"count",0);h(this,"particles",new vi($a));h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"time",0);h(this,"lastWorld",null);h(this,"lastTick",-1);h(this,"needReset",!0);h(this,"levelApplied",-1);h(this,"fboScale",1);h(this,"trailClear",!0);h(this,"ticksPerFrame",1);h(this,"totals",{moves:0,births:0,deaths:0,resets:0,frames:0});h(this,"packMs",0);h(this,"skip",0);h(this,"trackMs",0);this.quality=s,this.canvas=e,this.gw=t,this.gh=i,this.view=new Ht(t,i);const o=t*i;this.tracker=new Da(t,i),this.inst=new ArrayBuffer(o*je),this.f32=new Float32Array(this.inst),this.u8=new Uint8Array(this.inst),this.i8=new Int8Array(this.inst),this.fieldData=new Uint8Array(o*2);const n=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!n)throw new Error("WebGL 2 unavailable");this.initGL(n),e.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(n),this.lost=!1,this.restores++,this.levelApplied=-1,this.needReset=!0,this.onRestored?.()}catch(r){console.warn("v3 renderer could not rebuild after context restore",r)}})}initGL(e){const t=(u,v)=>{if(!u)throw new Error(v+" alloc failed");return u},i=t(e.createVertexArray(),"vao");e.bindVertexArray(i);const s=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const o=t(e.createVertexArray(),"vao");e.bindVertexArray(o);const n=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const r=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,this.inst.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,je,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!1,je,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!1,je,12),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,2,e.BYTE,!0,je,16),e.vertexAttribDivisor(4,1);const c=t(e.createVertexArray(),"vao");e.bindVertexArray(c);const l=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,this.particles.data.byteLength,e.DYNAMIC_DRAW);const f=mt*4;e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,f,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,f,8),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,f,24),e.bindVertexArray(null),e.pixelStorei(e.UNPACK_ALIGNMENT,1);const d=Ze(e,1,1,!0,new Uint8Array([0,0,0,255]));this.s={gl:e,quad:i,bodyVao:o,bodyBuf:r,partVao:c,partBuf:l,pBg:J(e,xt,Pa,"v3.background"),pBody:J(e,Ba,Ua,"v3.body"),pPart:J(e,Ls,Ia,"v3.particles"),pTrail:J(e,Ls,Va,"v3.trail"),pSolid:J(e,xt,Oa,"v3.solid"),pDown:J(e,xt,za,"v3.down"),pBlur:J(e,xt,qa,"v3.blur"),pComp:J(e,xt,Ha,"v3.composite"),field:Ze(e,this.gw,this.gh,!0,this.fieldData,e.RG8,e.RG),black:d,scene:null,b1:[],b2:[],trail:null,glow:d}}get level(){return is[this.quality.level]}resize(e,t,i,s=0,o=0,n=0,r=0){this.view.layout(e,t,i,s,o,n,r),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.quality.level;if(e===this.levelApplied)return;this.levelApplied=e;const t=this.s,i=t.gl,s=is[e],o=this.view,n=s.pixelRatio===0?o.dpr:Math.min(o.dpr,s.pixelRatio),r=Math.max(1,Math.round(o.cssW*n)),c=Math.max(1,Math.round(o.cssH*n));(this.canvas.width!==r||this.canvas.height!==c)&&(this.canvas.width=r,this.canvas.height=c),this.fboScale=n,Je(i,t.scene),t.b1.forEach(d=>Je(i,d)),t.b2.forEach(d=>Je(i,d)),Je(i,t.trail),t.scene=_e(i,r,c,!0,2);const l=Math.max(1,Math.round(r/4)),f=Math.max(1,Math.round(c/4));t.b1=[_e(i,l,f,!0),_e(i,l,f,!0)],t.b2=s.bloomLevels>1?[_e(i,Math.max(1,l>>1),Math.max(1,f>>1),!0),_e(i,Math.max(1,l>>1),Math.max(1,f>>1),!0)]:[],t.trail=s.trails?_e(i,Math.max(1,r>>1),Math.max(1,c>>1),!0):null,this.trailClear=!0,t.glow=t.black,this.particles.cap=s.particles}setTouch(e,t,i){this.touch.x=e,this.touch.y=t,this.touch.on=i}pack(e){const t=performance.now(),{type:i,energy:s,gene:o,temp:n,blue:r}=e,c=e.w,l=this.tracker,f=this.f32,d=this.u8,u=this.i8,v=this.fieldData,g=this.particles,b=g.count<g.cap;let p=0;for(let x=0;x<e.n;x++){const y=i[x],R=n[x],w=R<=0?0:R>=1?255:R*255|0;v[x*2+1]=w;const _=y===m.EMPTY&&r[x]===m.MESH;if(y===m.EMPTY&&!_){v[x*2]=0;continue}const M=_?Fa:y;v[x*2]=Xa[M];const L=x%c,A=x/c|0,T=l.ox[x],E=l.oy[x],F=p*5;f[F]=L+.5+T,f[F+1]=A+.5+E;const S=p*je;d[S+8]=M,d[S+9]=s[x],d[S+10]=o[x],d[S+11]=w,d[S+12]=Na(e,L,A),d[S+13]=l.seed[x],d[S+14]=_?255:l.grow[x]*255|0,d[S+15]=0;const B=T*42,k=E*42;u[S+16]=B>127?127:B<-127?-127:B|0,u[S+17]=k>127?127:k<-127?-127:k|0,p++,b&&y===m.HEATER&&Math.random()<.006&&g.spawn(L+Math.random(),A+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.7,1.3,.5,.15,.5,-6,.8)}this.count=p,this.packMs=this.packMs*.9+(performance.now()-t)*.1}events(e){const t=this.tracker,i=this.particles,s=t.eventCount;if(s===0||i.count>=i.cap)return;const o=s>Cs?Cs/s:1,n=t.events,r=e.w;for(let c=0;c<s;c++){if(o<1&&Math.random()>o)continue;const l=c*ss,f=n[l],d=n[l+1],u=n[l+2],v=n[l+3],g=n[l+4],b=d+.5,p=u+.5,x=u*r+d;if(f===bi)if(v===m.CRYSTAL&&g===m.FEED){const y=Ga[e.gene[x]&3];i.burst(b,p,2,2.6,.55,y[0]*1.5,y[1]*1.5,y[2]*1.5,.32)}else if(v===m.MESH&&e.blue[x]===m.MESH&&g===m.EMPTY)for(let y=0;y<4;y++){const R=Math.random()*Math.PI*2,w=1.3+Math.random()*.6;i.spawn(b+Math.cos(R)*w,p+Math.sin(R)*w,-Math.cos(R)*w*3.2,-Math.sin(R)*w*3.2,.32,.9,.75,1.7,.36,0,.6)}else if(v===m.REPLICATOR&&g===m.FEED){const y=Ds(e.gene[x]);i.burst(b,p,2,2.2,.8,y[0]*1.4,y[1]*1.4,y[2]*1.4,.38)}else v===m.FEED&&g===m.MESH?(i.burst(b,p,3,6,1,1.4,.55,.14,.42,-5),i.burst(b,p,1,4,.7,.6,.45,1,.3,6)):v===m.FEED&&g===m.CRYSTAL?i.burst(b,p,2,2.5,.8,.55,.85,1.2,.3,4):g===m.EMPTY&&this.ticksPerFrame<=2&&Math.random()<.35&&i.burst(b,p,1,1.2,.35,.7,.75,.95,.3);else if(f===xi)if(v===m.FEED)for(let y=0;y<8;y+=2){const R=d+(y===0?1:y===4?-1:0),w=u+(y===2?1:y===6?-1:0);if(R<0||w<0||R>=r||w>=e.h)continue;if(e.type[w*r+R]===m.MESH){i.spawn(b,p,(R-d)*5,(w-u)*5,.28,.95,.75,1.3,.32,0,.5);break}}else if(v===m.MESH||v===m.CRYSTAL||v===m.WALL){const y=v===m.MESH?[.6,.48,1.1]:v===m.CRYSTAL?[.5,.9,1.2]:[.45,.5,.62];i.burst(b,p,3,5,.9,y[0],y[1],y[2],.34,7)}else if(v===m.REPLICATOR){const y=Ds(e.gene[x]);i.burst(b,p,1,1.5,1.1,y[0]*.6,y[1]*.6,y[2]*.6,.4,-1)}else v===m.HEATER&&i.burst(b,p,3,4,.8,1.4,.5,.15,.4,-4);if(i.count>=i.cap)break}}fullscreen(){const e=this.s.gl;e.bindVertexArray(this.s.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,i){const s=this.s.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,t),i&&s.uniform1i(i,e)}draw(e,t,i){const s=this.s,o=s.gl;if(this.lost||o.isContextLost())return;this.applyQuality();const n=s.scene,r=this.level,c=Math.min(Math.max(i,0),100)/1e3;this.time=(this.time+c)%3600;const l=e.tick-this.lastTick,f=this.needReset||e!==this.lastWorld||l<0||l>48;this.ticksPerFrame=l>0&&!f?l:this.ticksPerFrame,this.needReset=!1,f&&(this.particles.clear(),this.trailClear=!0),this.lastWorld=e,this.lastTick=e.tick;const d=performance.now();this.tracker.update(e,c,f);const u=this.totals;u.frames++,f?u.resets++:(u.moves+=this.tracker.moves,u.births+=this.tracker.births,u.deaths+=this.tracker.deaths),f||this.events(e),this.trackMs=this.trackMs*.9+(performance.now()-d)*.1,this.pack(e),this.particles.update(c,e.params.gx*20,e.params.gy*20),o.bindTexture(o.TEXTURE_2D,s.field),o.texSubImage2D(o.TEXTURE_2D,0,0,0,this.gw,this.gh,o.RG,o.UNSIGNED_BYTE,this.fieldData),o.bindBuffer(o.ARRAY_BUFFER,s.bodyBuf),o.bufferSubData(o.ARRAY_BUFFER,0,this.u8,0,this.count*je);const v=this.particles;v.count>0&&(o.bindBuffer(o.ARRAY_BUFFER,s.partBuf),o.bufferSubData(o.ARRAY_BUFFER,0,v.data,0,v.count*mt));const g=this.fboScale,b=this.view.rect,p=b.x*g,x=b.y*g,y=b.scale*g,R=this.touch;R.s+=((R.on?1:0)-R.s)*(1-Math.exp(-c*(R.on?14:4))),o.disable(o.BLEND),o.bindFramebuffer(o.FRAMEBUFFER,n.fb),o.viewport(0,0,n.w,n.h);let w=s.pBg;o.useProgram(w.prog),o.uniform2f(w.u.uRes,n.w,n.h),o.uniform3f(w.u.uView,p,x,y),o.uniform2f(w.u.uGrid,this.gw,this.gh),this.bindTex(0,s.field,w.u.uField),this.bindTex(1,s.glow,w.u.uGlow),o.uniform1f(w.u.uTime,this.time),o.uniform4f(w.u.uTouch,R.x,R.y,R.s,0),o.uniform1f(w.u.uShadows,r.shadows?1:0),o.uniform1f(w.u.uDetail,r.detail),this.fullscreen(),this.count>0&&!(this.skip&1)&&(o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),w=s.pBody,o.useProgram(w.prog),o.uniform2f(w.u.uRes,n.w,n.h),o.uniform3f(w.u.uView,p,x,y),o.uniform1f(w.u.uScale,y),o.uniform1f(w.u.uTime,this.time),this.bindTex(0,s.glow,w.u.uGlow),o.uniform4f(w.u.uTouch,R.x,R.y,R.s,0),o.uniform1f(w.u.uDetail,r.detail),o.uniform1f(w.u.uHeatView,this.heatView?1:0),o.bindVertexArray(s.bodyVao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,this.count)),v.count>0&&!(this.skip&2)&&(o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),w=s.pPart,o.useProgram(w.prog),o.uniform2f(w.u.uRes,n.w,n.h),o.uniform3f(w.u.uView,p,x,y),o.uniform1f(w.u.uSizeK,2.4),o.bindVertexArray(s.partVao),o.drawArrays(o.POINTS,0,v.count));const _=s.trail;if(_){o.bindFramebuffer(o.FRAMEBUFFER,_.fb),o.viewport(0,0,_.w,_.h),this.trailClear&&(o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),this.trailClear=!1),o.enable(o.BLEND),w=s.pSolid,o.useProgram(w.prog);const F=1-Math.pow(1-.16,c*60);if(o.blendFunc(o.ZERO,o.ONE_MINUS_SRC_ALPHA),o.uniform4f(w.u.uColor,0,0,0,Math.min(1,Math.max(.02,F))),this.fullscreen(),o.blendEquation(o.FUNC_REVERSE_SUBTRACT),o.blendFunc(o.ONE,o.ONE),o.uniform4f(w.u.uColor,1.5/255,1.5/255,1.5/255,0),this.fullscreen(),o.blendEquation(o.FUNC_ADD),v.count>0){w=s.pTrail,o.useProgram(w.prog),o.uniform2f(w.u.uRes,_.w,_.h);const S=_.w/n.w;o.uniform3f(w.u.uView,p*S,x*S,y*S),o.uniform1f(w.u.uSizeK,2),o.bindVertexArray(s.partVao),o.drawArrays(o.POINTS,0,v.count)}}o.disable(o.BLEND);const M=(E,F,S,B)=>{o.bindFramebuffer(o.FRAMEBUFFER,B.fb),o.viewport(0,0,B.w,B.h);const k=s.pDown;o.useProgram(k.prog),this.bindTex(0,E,k.u.uSrc),o.uniform2f(k.u.uTexel,1/F,1/S),this.fullscreen()},L=E=>{const F=s.pBlur;o.useProgram(F.prog),o.bindFramebuffer(o.FRAMEBUFFER,E[1].fb),o.viewport(0,0,E[1].w,E[1].h),this.bindTex(0,E[0].tex[0],F.u.uSrc),o.uniform2f(F.u.uDir,1/E[0].w,0),this.fullscreen(),o.bindFramebuffer(o.FRAMEBUFFER,E[0].fb),this.bindTex(0,E[1].tex[0],F.u.uSrc),o.uniform2f(F.u.uDir,0,1/E[0].h),this.fullscreen()};M(n.tex[1],n.w,n.h,s.b1[0]),L(s.b1);const A=s.b2.length===2;A&&(M(s.b1[0].tex[0],s.b1[0].w,s.b1[0].h,s.b2[0]),L(s.b2)),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,this.canvas.width,this.canvas.height),w=s.pComp,o.useProgram(w.prog),this.bindTex(0,n.tex[0],w.u.uScene),this.bindTex(1,s.b1[0].tex[0],w.u.uBloom1),this.bindTex(2,A?s.b2[0].tex[0]:s.black,w.u.uBloom2),this.bindTex(3,_?_.tex[0]:s.black,w.u.uTrail),this.bindTex(4,s.field,w.u.uField),o.uniform1f(w.u.uBloom2On,A?1:0),o.uniform1f(w.u.uTrailOn,_?1:0),o.uniform1f(w.u.uDistort,r.distort?1:0),o.uniform2f(w.u.uRes,this.canvas.width,this.canvas.height);const T=this.canvas.width/n.w;o.uniform3f(w.u.uView,p*T,x*T,y*T),o.uniform2f(w.u.uGrid,this.gw,this.gh),o.uniform1f(w.u.uTime,this.time),this.fullscreen(),s.glow=A?s.b2[0].tex[0]:s.b1[0].tex[0]}snap(){this.needReset=!0}stats(){const e=this.level;return{renderer:"living",engine:"v3",quality:e.name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],bodies:this.count,particles:this.particles.count,moves:this.tracker.moves,births:this.tracker.births,deaths:this.tracker.deaths,ticksPerFrame:this.ticksPerFrame,totals:{...this.totals},packMs:Math.round(this.packMs*1e3)/1e3,trackMs:Math.round(this.trackMs*1e3)/1e3,trails:e.trails,distort:e.distort,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.s.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const Pt=()=>{const a=new Float32Array(16);return a[0]=a[5]=a[10]=a[15]=1,a};function ja(a,e,t){for(let i=0;i<4;i++){const s=t[i*4],o=t[i*4+1],n=t[i*4+2],r=t[i*4+3];a[i*4]=e[0]*s+e[4]*o+e[8]*n+e[12]*r,a[i*4+1]=e[1]*s+e[5]*o+e[9]*n+e[13]*r,a[i*4+2]=e[2]*s+e[6]*o+e[10]*n+e[14]*r,a[i*4+3]=e[3]*s+e[7]*o+e[11]*n+e[15]*r}return a}function Ka(a,e,t,i,s,o=0,n=0){const r=1/Math.tan(e/2);return a.fill(0),a[0]=r/t,a[5]=r,a[8]=-o,a[9]=-n,a[10]=(s+i)/(i-s),a[11]=-1,a[14]=2*s*i/(i-s),a}function Qa(a,e,t,i,s,o,n,r=0,c=1,l=0){let f=e-s,d=t-o,u=i-n,v=Math.hypot(f,d,u)||1;f/=v,d/=v,u/=v;let g=c*u-l*d,b=l*f-r*u,p=r*d-c*f;v=Math.hypot(g,b,p)||1,g/=v,b/=v,p/=v;const x=d*p-u*b,y=u*g-f*p,R=f*b-d*g;return a[0]=g,a[1]=x,a[2]=f,a[3]=0,a[4]=b,a[5]=y,a[6]=d,a[7]=0,a[8]=p,a[9]=R,a[10]=u,a[11]=0,a[12]=-(g*e+b*t+p*i),a[13]=-(x*e+y*t+R*i),a[14]=-(f*e+d*t+u*i),a[15]=1,a}function Za(a,e){const t=e[0],i=e[1],s=e[2],o=e[3],n=e[4],r=e[5],c=e[6],l=e[7],f=e[8],d=e[9],u=e[10],v=e[11],g=e[12],b=e[13],p=e[14],x=e[15],y=t*r-i*n,R=t*c-s*n,w=t*l-o*n,_=i*c-s*r,M=i*l-o*r,L=s*l-o*c,A=f*b-d*g,T=f*p-u*g,E=f*x-v*g,F=d*p-u*b,S=d*x-v*b,B=u*x-v*p;let k=y*B-R*S+w*F+_*E-M*T+L*A;return k?(k=1/k,a[0]=(r*B-c*S+l*F)*k,a[1]=(s*S-i*B-o*F)*k,a[2]=(b*L-p*M+x*_)*k,a[3]=(u*M-d*L-v*_)*k,a[4]=(c*E-n*B-l*T)*k,a[5]=(t*B-s*E+o*T)*k,a[6]=(p*w-g*L-x*R)*k,a[7]=(f*L-u*w+v*R)*k,a[8]=(n*S-r*E+l*A)*k,a[9]=(i*E-t*S-o*A)*k,a[10]=(g*M-b*w+x*y)*k,a[11]=(d*w-f*M-v*y)*k,a[12]=(r*T-n*F-c*A)*k,a[13]=(t*F-i*T+s*A)*k,a[14]=(b*R-g*_-p*y)*k,a[15]=(f*_-d*R+u*y)*k,a):null}const as=(a,e,t)=>a<e?e:a>t?t:a,Ja=(a,e,t)=>{const i=as((t-a)/(e-a),0,1);return i*i*(3-2*i)},Ns=1.2;class eo extends Ht{constructor(){super(...arguments);h(this,"proj",Pt());h(this,"viewM",Pt());h(this,"viewProj",Pt());h(this,"inv",Pt());h(this,"eye",[0,0,1]);h(this,"fovy",34*Math.PI/180);h(this,"basePitch",.2);h(this,"macroPitch",.58);h(this,"orbit",{yaw:0,pitch:0});h(this,"near",1);h(this,"far",2e3)}update(){const t=this.fit,i=this.camera,s=t.scale*i.zoom,o=Math.tan(this.fovy/2),n=this.cssH/(s*2*o),r=as(this.basePitch+this.macroPitch*Ja(1,6,i.zoom)+this.orbit.pitch,-.2,1.2),c=as(this.orbit.yaw,-.9,.9),l=i.cx,f=-i.cy,d=Ns,u=l+n*Math.sin(c)*Math.cos(r),v=f+n*Math.sin(r),g=d+n*Math.cos(r)*Math.cos(c);this.eye=[u,v,g];const b=t.x+t.w/2,p=t.y+t.h/2,x=b/this.cssW*2-1,y=1-p/this.cssH*2;this.near=Math.max(.5,n*.05),this.far=n*4+400,Ka(this.proj,this.fovy,this.cssW/this.cssH,this.near,this.far,x,y),Qa(this.viewM,u,v,g,l,f,d),ja(this.viewProj,this.proj,this.viewM),Za(this.inv,this.viewProj)}toGrid(t,i){this.update();const s=t/this.cssW*2-1,o=1-i/this.cssH*2,n=Ps(this.inv,s,o,-1),r=Ps(this.inv,s,o,1),c=r[2]-n[2],l=Math.abs(c)<1e-9?0:(Ns-n[2])/c,f=n[0]+(r[0]-n[0])*l,d=n[1]+(r[1]-n[1])*l;return{x:f,y:-d}}toCell(t,i){const s=this.toGrid(t,i),o=Math.floor(s.x),n=Math.floor(s.y);return o<0||n<0||o>=this.gw||n>=this.gh?null:{x:o,y:n}}project(t,i,s){const o=this.viewProj,n=o[0]*t+o[4]*i+o[8]*s+o[12],r=o[1]*t+o[5]*i+o[9]*s+o[13],c=o[3]*t+o[7]*i+o[11]*s+o[15];return{x:(n/c+1)/2*this.cssW,y:(1-r/c)/2*this.cssH}}}function Ps(a,e,t,i){const s=a[0]*e+a[4]*t+a[8]*i+a[12],o=a[1]*e+a[5]*t+a[9]*i+a[13],n=a[2]*e+a[6]*t+a[10]*i+a[14],r=a[3]*e+a[7]*t+a[11]*i+a[15];return[s/r,o/r,n/r]}const zt=1,hs=2,pt=new Uint8Array(8);pt[m.MESH]=1;pt[m.CRYSTAL]=1;pt[m.REPLICATOR]=1;pt[m.WALL]=1;class to{constructor(e,t,i=600){h(this,"n");h(this,"presence");h(this,"visMat");h(this,"prevType");h(this,"field");h(this,"attr");h(this,"cls");h(this,"dyn");h(this,"wv");h(this,"waveAcc",0);h(this,"waveGain",0);h(this,"touch",{x:0,y:0,on:!1});h(this,"events");h(this,"lastTick",-1);h(this,"frames",0);h(this,"maxDepth",4);h(this,"shapes",[]);this.w=e,this.h=t,this.eventCap=i,this.n=e*t,this.presence=new Float32Array(this.n),this.visMat=new Uint8Array(this.n),this.prevType=new Uint8Array(this.n),this.field=new Uint8Array(this.n*4),this.attr=new Uint8Array(this.n*4),this.cls=new Uint8Array(this.n*4),this.dyn=new Float32Array(this.n*2),this.wv=new Float32Array(this.n),this.events={count:0,x:new Int16Array(i),y:new Int16Array(i),mat:new Uint8Array(i),kind:new Uint8Array(i)}}update(e,t){const i=this.n,s=e.type,o=this.presence,n=this.visMat,r=this.prevType,c=this.events;c.count=0;const l=this.lastTick<0||e.tick<this.lastTick||e.tick-this.lastTick>48,f=l?1:1-Math.exp(-t/65),d=l?1:1-Math.exp(-t/50),u=this.w;if(!l&&e.tick!==this.lastTick)for(let M=0;M<i;M++){const L=r[M],A=s[M];if(L!==A){if(c.count>=this.eventCap)break;if(pt[L]&&L!==m.WALL){const T=c.count++;c.x[T]=M%u,c.y[T]=M/u|0,c.mat[T]=L,c.kind[T]=zt}else if(pt[A]&&A!==m.WALL){const T=c.count++;c.x[T]=M%u,c.y[T]=M/u|0,c.mat[T]=A,c.kind[T]=hs}}}const v=this.shapes,g=this.maxDepth,b=this.field,p=this.attr,x=this.cls,y=e.temp,R=e.energy,w=e.gene,_=e.params.ambient;for(let M=0;M<i;M++){const L=s[M];let A=o[M];L!==0?(n[M]!==L&&(n[M]===0&&(A=l?1:A),n[M]=L),A+=(1-A)*f):(A-=A*d,A<.004&&(A=0,n[M]=0)),o[M]=A,r[M]=L;const T=n[M],E=v[T],F=M*4;if(T===0||!E)b[F]=0,b[F+1]=0,b[F+3]=0;else{const k=A*E.cover;b[F]=k*255+.5|0,b[F+1]=k*E.depth/g*255+.5|0,b[F+3]=A*E.grain*255+.5|0}let S=(y[M]-Math.max(_,.3))*1.6;L===m.HEATER&&(S=1),b[F+2]=S<=0?0:S>=1?255:S*255|0;const B=A*255+.5|0;x[F]=T===m.REPLICATOR?B:0,x[F+1]=T===m.CRYSTAL?B:0,x[F+2]=T===m.MESH?B:0,x[F+3]=T===m.WALL||T===m.FEED||T===m.HEATER?B:0,p[F]=T,p[F+1]=R[M],p[F+2]=w[M],p[F+3]=Math.min(255,Math.max(0,y[M]*255))|0}return this.closeGaps(),this.deform(l?0:t),this.lastTick=e.tick,this.frames++,l}deform(e){const t=this.n,i=this.w,s=this.h,o=this.dyn,n=this.wv,r=this.events,c=this.presence;if(e<=0){o.fill(0),n.fill(0),this.waveAcc=0;return}const l=Math.exp(-e/280);for(let d=0;d<t;d++)o[d*2+1]*=l;const f=this.waveGain;for(let d=0;d<r.count;d++){const u=r.y[d]*i+r.x[d],v=r.kind[d]===zt;o[u*2+1]=Math.max(o[u*2+1],v?.8:1),f>0&&(n[u]+=v?-40:30)}if(!(f<=0)){if(this.touch.on){const d=this.touch.x|0,u=this.touch.y|0;for(let v=-2;v<=2;v++)for(let g=-2;g<=2;g++){const b=d+g,p=u+v;b>0&&p>0&&b<i-1&&p<s-1&&(n[p*i+b]-=3*e/16.7)}}for(this.waveAcc=Math.min(this.waveAcc+e,67);this.waveAcc>=16.7;){this.waveAcc-=16.7;for(let d=1;d<s-1;d++){let u=d*i+1;for(let v=1;v<i-1;v++,u++){const g=o[u*2],b=o[(u-1)*2]+o[(u+1)*2]+o[(u-i)*2]+o[(u+i)*2]-4*g,p=c[u]>.3?.9:.55;n[u]=(n[u]+b*.2*60)*p-g*1.5}}for(let d=0;d<t;d++){const u=o[d*2]+n[d]/60;o[d*2]=u>1.5?1.5:u<-1.5?-1.5:u}}}}closeGaps(){const e=this.w,t=this.h,i=this.field,s=this.visMat,o=this.presence,n=this.maxDepth;for(let r=1;r<t-1;r++)for(let c=1;c<e-1;c++){const l=r*e+c,f=s[l];if(f===m.CRYSTAL||f===m.MESH||f===m.WALL)continue;const d=s[l-1],u=s[l+1],v=s[l-e],g=s[l+e],b=d===m.WALL||d===m.MESH||d===m.CRYSTAL?d:u===m.WALL||u===m.MESH||u===m.CRYSTAL?u:0;if(b&&(v===b||g===b?b:0)&&f!==m.FEED){const A=this.shapes[b];if(A&&A.cover>0){const T=.42*A.cover,E=l*4,F=T*255+.5|0;F>i[E]&&(i[E]=F,i[E+1]=Math.max(i[E+1],T*A.depth/n*255+.5|0))}}let x=0,y=0,R=0;for(let A=-1;A<=1;A++)for(let T=-1;T<=1;T++){if(!T&&!A)continue;const E=l+A*e+T,F=s[E];(F===m.CRYSTAL||F===m.MESH)&&(y===0||F===y)&&(y=F,x++,R+=o[E])}if(x<5)continue;const w=this.shapes[y];if(!w)continue;const _=R/x*.9*w.cover,M=l*4,L=_*255+.5|0;L>i[M]&&(i[M]=L,i[M+1]=Math.max(i[M+1],_*w.depth/n*255+.5|0),i[M+3]=0)}}}const Bs={metal:0,organic:1,nano:2,materials:3},_t={shape:{depth:0,cover:0,grain:0},albedo:[0,0,0],metal:0,rough:1,emit:0,emitColor:[0,0,0],special:0,sss:0},ae=a=>({..._t,...a});function Bt(a){const e=Math.hypot(a[0],a[1],a[2]);return[a[0]/e,a[1]/e,a[2]/e]}const Us={metal:{id:"metal",name:"A · Programmable metal",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:Bt([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const a=[];return a[m.EMPTY]=_t,a[m.WALL]=ae({shape:{depth:3.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),a[m.FEED]=ae({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.46,special:3}),a[m.CRYSTAL]=ae({shape:{depth:2.9,cover:1,grain:0},albedo:[.14,.62,.58],metal:.15,rough:.05,special:1,emit:.1,emitColor:[.3,1,.85]}),a[m.MESH]=ae({shape:{depth:2.3,cover:1,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),a[m.REPLICATOR]=ae({shape:{depth:2.1,cover:1,grain:.15},albedo:[.92,.94,.97],metal:1,rough:.16,special:2}),a[m.HEATER]=ae({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:.55,emitColor:[1,.42,.12]}),a})()},organic:{id:"organic",name:"B · Artificial biology",maxDepth:4,iso:[.08,.66,.5,1],plate:[.02,0,.6,1],light:{dir:Bt([-.45,.7,.6]),color:[1,.95,.9]},exposure:1.15,bloom:.7,mats:(()=>{const a=[];return a[m.EMPTY]=_t,a[m.WALL]=ae({shape:{depth:3.2,cover:1,grain:0},albedo:[.62,.52,.42],rough:.5,sss:.9}),a[m.FEED]=ae({shape:{depth:1.9,cover:.95,grain:.85},albedo:[.92,.85,.42],rough:.3,special:3,sss:.6}),a[m.CRYSTAL]=ae({shape:{depth:2.8,cover:1,grain:0},albedo:[.5,.95,.95],rough:.15,special:1,sss:.75,emit:.2,emitColor:[.3,1,.9]}),a[m.MESH]=ae({shape:{depth:2.4,cover:1,grain:0},albedo:[.85,.38,.82],rough:.35,special:4,sss:.55}),a[m.REPLICATOR]=ae({shape:{depth:2.5,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.5}),a[m.HEATER]=ae({shape:{depth:2.6,cover:1,grain:0},albedo:[1,.32,.22],rough:.4,special:5,emit:1.4,emitColor:[1,.3,.12],sss:.8}),a})()},nano:{id:"nano",name:"C · Nanostructures",maxDepth:4,iso:[.16,.6,0,.35],plate:[.085,.35,.48,1],light:{dir:Bt([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const a=[];return a[m.EMPTY]=_t,a[m.WALL]=ae({shape:{depth:2.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),a[m.FEED]=ae({shape:{depth:0,cover:0,grain:0},albedo:[.95,.72,.38],metal:1,rough:.28,special:3}),a[m.CRYSTAL]=ae({shape:{depth:0,cover:0,grain:0},albedo:[.3,.95,.82],metal:.2,rough:.06,special:1}),a[m.MESH]=ae({shape:{depth:0,cover:0,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),a[m.REPLICATOR]=ae({shape:{depth:0,cover:0,grain:0},albedo:[.92,.94,.97],metal:1,rough:.12,special:2}),a[m.HEATER]=ae({shape:{depth:0,cover:0,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:1.6,emitColor:[1,.42,.12]}),a})()},materials:{id:"materials",name:"v5 · Advanced materials",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:Bt([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.6,wave:.45,shell:3.3,phys:1,mats:(()=>{const a=[];return a[m.EMPTY]=_t,a[m.WALL]=ae({shape:{depth:3.4,cover:1,grain:0},albedo:[.46,.48,.52],metal:1,rough:.3}),a[m.FEED]=ae({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.42,special:3}),a[m.CRYSTAL]=ae({shape:{depth:3.2,cover:1,grain:0},albedo:[.14,.62,.58],metal:0,rough:.03,special:1,emit:.12,emitColor:[.3,1,.85]}),a[m.MESH]=ae({shape:{depth:.9,cover:1,grain:0},albedo:[.56,.46,1],metal:.7,rough:.32,special:4}),a[m.REPLICATOR]=ae({shape:{depth:2.6,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.55}),a[m.HEATER]=ae({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.56,.36],metal:1,rough:.36,special:5,emit:.6,emitColor:[1,.42,.12]}),a})()}};function Is(a){const e=new Float32Array(32),t=new Float32Array(32),i=new Float32Array(24);return a.mats.forEach((s,o)=>{s&&(e.set([...s.albedo,s.metal],o*4),t.set([s.rough,s.emit,s.special,s.sss],o*4),i.set(s.emitColor,o*3))}),{A:e,B:t,E:i}}function so(a,e,t,i,s){const o=Math.round((t-a)*s)+1,n=Math.round((i-e)*s)+1,r=new Float32Array(o*n*2);for(let f=0;f<n;f++)for(let d=0;d<o;d++){const u=(f*o+d)*2;r[u]=a+d/(o-1)*(t-a),r[u+1]=e+f/(n-1)*(i-e)}const c=new Uint32Array((o-1)*(n-1)*6);let l=0;for(let f=0;f<n-1;f++)for(let d=0;d<o-1;d++){const u=f*o+d,v=u+1,g=u+o,b=g+1;d+f&1?(c[l++]=u,c[l++]=g,c[l++]=v,c[l++]=v,c[l++]=g,c[l++]=b):(c[l++]=u,c[l++]=g,c[l++]=b,c[l++]=u,c[l++]=b,c[l++]=v)}return{pos:r,idx:c}}class $e{constructor(){h(this,"p",[]);h(this,"n",[]);h(this,"i",[])}tri(e,t,i,s=!1,o){const n=this.p.length/3;let r,c,l;const f=t[0]-e[0],d=t[1]-e[1],u=t[2]-e[2],v=i[0]-e[0],g=i[1]-e[1],b=i[2]-e[2];r=d*b-u*g,c=u*v-f*b,l=f*g-d*v;const p=Math.hypot(r,c,l)||1;r/=p,c/=p,l/=p;for(const x of[e,t,i])if(this.p.push(x[0],x[1],x[2]),s&&o){const y=x[0]-o[0],R=x[1]-o[1],w=x[2]-o[2],_=Math.hypot(y,R,w)||1;this.n.push(y/_,R/_,w/_)}else this.n.push(r,c,l);this.i.push(n,n+1,n+2)}build(){return{pos:new Float32Array(this.p),nrm:new Float32Array(this.n),idx:new Uint16Array(this.i)}}}function io(a){const e=(1+Math.sqrt(5))/2;let t=[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]].map(s=>{const o=Math.hypot(s[0],s[1],s[2]);return[s[0]/o,s[1]/o,s[2]/o]}),i=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let s=0;s<a;s++){const o=new Map,n=(c,l)=>{const f=c<l?`${c}_${l}`:`${l}_${c}`,d=o.get(f);if(d!==void 0)return d;const u=[(t[c][0]+t[l][0])/2,(t[c][1]+t[l][1])/2,(t[c][2]+t[l][2])/2],v=Math.hypot(u[0],u[1],u[2]);return t.push([u[0]/v,u[1]/v,u[2]/v]),o.set(f,t.length-1),t.length-1},r=[];for(const[c,l,f]of i){const d=n(c,l),u=n(l,f),v=n(f,c);r.push([c,d,v],[l,u,d],[f,v,u],[d,u,v])}i=r,t=t.slice()}return{v:t,f:i}}function Zt(a,e,t,i){const{v:s,f:o}=io(i);for(const[n,r,c]of o){const l=[n,r,c].map(d=>[e[0]+s[d][0]*t[0],e[1]+s[d][1]*t[1],e[2]+s[d][2]*t[2]]),f=a.p.length/3;for(let d=0;d<3;d++){const u=[n,r,c][d];a.p.push(l[d][0],l[d][1],l[d][2]);const v=s[u][0]/t[0],g=s[u][1]/t[1],b=s[u][2]/t[2],p=Math.hypot(v,g,b);a.n.push(v/p,g/p,b/p)}a.i.push(f,f+1,f+2)}}function Jt(a,e,t,i,s,o,n,r){const c=s/2,l=o/2,f=[];for(const d of[-1,1])for(const u of[-1,1])for(const v of[0,1]){const g=e+d*c,b=t+u*l,p=i+v*n;f.push([g-d*r,b,p],[g,b-u*r,p],[g,b,p-(v?1:-1)*r])}Vt(a,f)}function Vs(a,e,t,i,s,o){const n=[];for(const r of[-1,1])for(const c of[-1,1])for(const l of[0,1])n.push([a+r*i/2,e+c*s/2,t+l*o]);return n}let At=!1;function Vt(a,e){const t=e.length,i=[0,0,0];for(const r of e)i[0]+=r[0]/t,i[1]+=r[1]/t,i[2]+=r[2]/t;const s=[];for(let r=0;r<t;r++)for(let c=r+1;c<t;c++)for(let l=c+1;l<t;l++){const f=e[r],d=e[c],u=e[l],v=d[0]-f[0],g=d[1]-f[1],b=d[2]-f[2],p=u[0]-f[0],x=u[1]-f[1],y=u[2]-f[2];let R=g*y-b*x,w=b*p-v*y,_=v*x-g*p;const M=Math.hypot(R,w,_);if(M<1e-9)continue;R/=M,w/=M,_/=M;let L=0,A=0;for(let S=0;S<t;S++){const B=(e[S][0]-f[0])*R+(e[S][1]-f[1])*w+(e[S][2]-f[2])*_;if(B>1e-6?L++:B<-1e-6&&A++,L&&A)break}if(L&&A)continue;const T=(i[0]-f[0])*R+(i[1]-f[1])*w+(i[2]-f[2])*_,E=At&&T>0?-1:1,F=`${Math.round(R*E*1e4)},${Math.round(w*E*1e4)},${Math.round(_*E*1e4)}`;s.push([r,c,l,At?0:T>0?1:0,0]),s[s.length-1].key=F}const o=new Map,n=new Map;for(const r of s){const c=r.key,l=o.get(c)??new Set;l.add(r[0]),l.add(r[1]),l.add(r[2]),o.set(c,l),n.set(c,r[3])}for(const[r,c]of o){const[l,f,d]=r.split(",").map(L=>Number(L)/1e4);let u=[l,f,d];n.get(r)&&(u=[-l,-f,-d]);const v=[...c],g=[0,0,0];for(const L of v)g[0]+=e[L][0]/v.length,g[1]+=e[L][1]/v.length,g[2]+=e[L][2]/v.length;const b=Math.abs(u[0])<.9?[1,0,0]:[0,1,0];let p=u[1]*b[2]-u[2]*b[1],x=u[2]*b[0]-u[0]*b[2],y=u[0]*b[1]-u[1]*b[0];const R=Math.hypot(p,x,y);p/=R,x/=R,y/=R;const w=u[1]*y-u[2]*x,_=u[2]*p-u[0]*y,M=u[0]*x-u[1]*p;v.sort((L,A)=>{const T=e[L],E=e[A],F=Math.atan2((T[0]-g[0])*w+(T[1]-g[1])*_+(T[2]-g[2])*M,(T[0]-g[0])*p+(T[1]-g[1])*x+(T[2]-g[2])*y),S=Math.atan2((E[0]-g[0])*w+(E[1]-g[1])*_+(E[2]-g[2])*M,(E[0]-g[0])*p+(E[1]-g[1])*x+(E[2]-g[2])*y);return F-S});for(let L=1;L+1<v.length;L++){const A=e[v[0]],T=e[v[L]],E=e[v[L+1]],F=a.p.length/3;a.p.push(...A,...T,...E),a.n.push(...u,...u,...u);const S=(T[1]-A[1])*(E[2]-A[2])-(T[2]-A[2])*(E[1]-A[1]),B=(T[2]-A[2])*(E[0]-A[0])-(T[0]-A[0])*(E[2]-A[2]),k=(T[0]-A[0])*(E[1]-A[1])-(T[1]-A[1])*(E[0]-A[0]);S*u[0]+B*u[1]+k*u[2]>=0?a.i.push(F,F+1,F+2):a.i.push(F,F+2,F+1)}}}function ao(a){const e=Array.from(a.pos),t=Array.from(a.nrm),i=Array.from(a.idx),s=a.pos.length/3;let o=0,n=0,r=0;for(let c=0;c<s;c++)o+=a.pos[c*3]/s,n+=a.pos[c*3+1]/s,r+=a.pos[c*3+2]/s;for(let c=0;c<i.length;c+=3){const l=i[c],f=i[c+1],d=i[c+2],u=l*3,v=f*3,g=d*3,b=a.pos,p=b[v]-b[u],x=b[v+1]-b[u+1],y=b[v+2]-b[u+2],R=b[g]-b[u],w=b[g+1]-b[u+1],_=b[g+2]-b[u+2],M=x*_-y*w,L=y*R-p*_,A=p*w-x*R,T=(b[u]+b[v]+b[g])/3-o,E=(b[u+1]+b[v+1]+b[g+1])/3-n,F=(b[u+2]+b[v+2]+b[g+2])/3-r;if(M*T+L*E+A*F>=0)continue;const S=[l,d,f];for(let B=0;B<3;B++){const k=S[B]*3;i[c+B]=e.length/3,e.push(a.pos[k],a.pos[k+1],a.pos[k+2]),t.push(-a.nrm[k],-a.nrm[k+1],-a.nrm[k+2])}}if(e.length/3>65535)throw new Error("orientOutward: too many vertices");return{pos:new Float32Array(e),nrm:new Float32Array(t),idx:new Uint16Array(i)}}const Os=[!0,!0,!1,!1,!1,!1,!1,!1],oo=[!0,!0,!0,!1,!0,!0,!0,!0];function zs(a=!1){const e=At;At=a;try{return no()}finally{At=e}}function no(){const a=[];{const e=new $e;Zt(e,[0,0,.4],[.42,.42,.36],1),a.push(e.build())}{const e=new $e,t=[];for(let i=0;i<6;i++){const s=i/6*Math.PI*2;t.push([Math.cos(s)*.48,Math.sin(s)*.48,.62])}Vt(e,[...t,[0,0,1.55],[0,0,.05]]),a.push(e.build())}{const e=new $e;Jt(e,0,0,.35,.5,.5,.5,.1),a.push(e.build())}{const e=new $e;Zt(e,[0,0,.42],[.46,.34,.32],1),Zt(e,[.22,0,.62],[.15,.15,.12],1),a.push(e.build())}{const e=new $e;Jt(e,0,0,0,.94,.94,.9,.16),a.push(e.build())}{const e=new $e;Jt(e,.5,0,.5,1,.16,.16,.04),a.push(e.build())}{const e=new $e;Vt(e,Vs(0,0,.35,.5,.5,.5)),a.push(e.build())}{const e=new $e;Vt(e,Vs(.5,0,.5,1,.16,.16)),a.push(e.build())}return a}const ht=8;class qs{constructor(e){h(this,"x");h(this,"y");h(this,"z");h(this,"vx");h(this,"vy");h(this,"vz");h(this,"life");h(this,"max");h(this,"size");h(this,"r");h(this,"g");h(this,"b");h(this,"tx");h(this,"ty");h(this,"kind");h(this,"gs");h(this,"out");h(this,"count",0);h(this,"cap");this.capacity=e;const t=()=>new Float32Array(e);this.x=t(),this.y=t(),this.z=t(),this.vx=t(),this.vy=t(),this.vz=t(),this.life=t(),this.max=t(),this.size=t(),this.r=t(),this.g=t(),this.b=t(),this.tx=t(),this.ty=t(),this.kind=new Uint8Array(e),this.gs=t(),this.out=new Float32Array(e*ht),this.cap=e}spawn(e,t,i,s,o,n,r,c,l,f,d,u=NaN,v=NaN,g=0,b=1){if(this.count>=this.cap)return;const p=this.count++;this.kind[p]=g,this.gs[p]=b,this.x[p]=e,this.y[p]=t,this.z[p]=i,this.vx[p]=s,this.vy[p]=o,this.vz[p]=n,this.life[p]=this.max[p]=r,this.size[p]=c,this.r[p]=l,this.g[p]=f,this.b[p]=d,this.tx[p]=u,this.ty[p]=v}step(e,t,i,s,o){let n=0;const r=Math.exp(-o*e);for(;n<this.count;){if(this.life[n]-=e,this.life[n]<=0){this.kill(n);continue}if(this.tx[n]===this.tx[n]){const c=1-Math.exp(-e*9);this.x[n]+=(this.tx[n]-this.x[n])*c,this.y[n]+=(this.ty[n]-this.y[n])*c,this.z[n]+=(.9-this.z[n])*c}else{const c=s*this.gs[n];this.vx[n]=this.vx[n]*r+t*c*e,this.vy[n]=this.vy[n]*r+i*c*e,this.vz[n]=this.vz[n]*r-c*.6*e,this.x[n]+=this.vx[n]*e,this.y[n]+=this.vy[n]*e,this.z[n]+=this.vz[n]*e,this.z[n]<.15&&(this.z[n]=.15,this.vz[n]=Math.abs(this.vz[n])*.35,this.vx[n]*=.6,this.vy[n]*=.6)}n++}return this.count}kill(e){const t=--this.count;e!==t&&(this.x[e]=this.x[t],this.y[e]=this.y[t],this.z[e]=this.z[t],this.vx[e]=this.vx[t],this.vy[e]=this.vy[t],this.vz[e]=this.vz[t],this.life[e]=this.life[t],this.max[e]=this.max[t],this.size[e]=this.size[t],this.r[e]=this.r[t],this.g[e]=this.g[t],this.b[e]=this.b[t],this.tx[e]=this.tx[t],this.ty[e]=this.ty[t],this.kind[e]=this.kind[t],this.gs[e]=this.gs[t])}pack(e){const t=this.out;for(let i=0;i<this.count;i++){const s=this.life[i]/this.max[i],o=i*ht;t[o]=this.x[i],t[o+1]=this.y[i],t[o+2]=this.z[i],t[o+3]=this.size[i]*(e?.4+.6*s:1),t[o+4]=this.r[i],t[o+5]=this.g[i],t[o+6]=this.b[i],t[o+7]=this.kind[i]+Math.min(.999,s*2.5)}return this.count}clear(){this.count=0}}const fs={k:0,c:0,damp:.5,sag:0,burst:0,pull:0,crack:0},Pe=[];Pe[m.EMPTY]=fs;Pe[m.WALL]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};Pe[m.HEATER]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};Pe[m.FEED]={k:70,c:50,damp:.86,sag:2,burst:10,pull:4,crack:0};Pe[m.CRYSTAL]={k:420,c:260,damp:.9,sag:0,burst:16,pull:8,crack:18};Pe[m.MESH]={k:170,c:190,damp:.93,sag:1,burst:12,pull:10,crack:7};Pe[m.REPLICATOR]={k:42,c:120,damp:.965,sag:7,burst:9,pull:7,crack:0};const yi=new Float32Array(8),wi=new Float32Array(8),Ei=new Float32Array(8),_i=new Float32Array(8),Ti=new Float32Array(8);for(let a=0;a<8;a++){const e=Pe[a]??fs;yi[a]=e.k,wi[a]=e.c,Ei[a]=e.damp,_i[a]=e.sag,Ti[a]=a===m.CRYSTAL?1.6:a===m.MESH?1.2:a===m.REPLICATOR?.7:1}const Hs=32896,Ge=1.3,Ye=1/60,es=160,Ut=64;class ro{constructor(e,t){h(this,"n");h(this,"phys");h(this,"phys32");h(this,"flow");h(this,"ux");h(this,"uy");h(this,"vx");h(this,"vy");h(this,"dmg");h(this,"energy");h(this,"tFast");h(this,"tSlow");h(this,"front");h(this,"heal");h(this,"melt");h(this,"scratch");h(this,"walkers",[]);h(this,"acc",0);h(this,"lastTouch",{x:0,y:0,on:!1});h(this,"settled",!1);h(this,"parity",0);h(this,"debris",{count:0,x:new Float32Array(Ut),y:new Float32Array(Ut),mat:new Uint8Array(Ut)});h(this,"gain",1);h(this,"idle",!1);h(this,"rnd",2654435769);this.w=e,this.h=t;const i=this.n=e*t;this.phys=new Uint8Array(i*4),this.phys32=new Uint32Array(this.phys.buffer);for(let s=0;s<i;s++)this.phys32[s]=Hs;this.flow=new Uint8Array(i*4),this.ux=new Float32Array(i),this.uy=new Float32Array(i),this.vx=new Float32Array(i),this.vy=new Float32Array(i),this.dmg=new Float32Array(i),this.energy=new Float32Array(i),this.tFast=new Float32Array(i),this.tSlow=new Float32Array(i),this.front=new Float32Array(i),this.heal=new Float32Array(i),this.melt=new Float32Array(i),this.scratch=new Float32Array(i)}rand(){let e=this.rnd;return e^=e<<13,e^=e>>>17,e^=e<<5,this.rnd=e>>>0,this.rnd/4294967296}reset(e){this.ux.fill(0),this.uy.fill(0),this.vx.fill(0),this.vy.fill(0),this.dmg.fill(0),this.front.fill(0),this.heal.fill(0),this.melt.fill(0),this.walkers.length=0,this.acc=0;const t=e.temp,i=e.energy,s=e.type;for(let o=0;o<this.n;o++)this.tFast[o]=this.tSlow[o]=t[o],this.energy[o]=s[o]===m.MESH||s[o]===m.REPLICATOR?i[o]/255:0;this.settled=!1}update(e,t,i,s,o){s&&this.reset(e);const n=this.n,r=this.w,c=this.h,l=t.presence,f=t.visMat,d=this.ux,u=this.uy,v=this.vx,g=this.vy,b=Math.min(Math.max(i,0),100)/1e3,p=this.gain;this.debris.count=0;const x=t.events;if(!s){const ee=Math.min(x.count,220);for(let Z=0;Z<ee;Z++){const z=x.count<=ee?Z:Math.floor(Z*x.count/ee),H=x.x[z],K=x.y[z],N=x.mat[z],Y=Pe[N]??fs,ne=x.kind[z]===zt,te=(ne?Y.burst:-Y.pull)*p;if(te!==0)for(let ve=-2;ve<=2;ve++)for(let le=-2;le<=2;le++){if(!le&&!ve)continue;const ue=H+le,me=K+ve;if(ue<1||me<1||ue>=r-1||me>=c-1)continue;const ie=Math.hypot(le,ve);if(ie>2.3)continue;const ge=me*r+ue,xe=te/ie*(1-ie/3);v[ge]+=le/ie*xe,g[ge]+=ve/ie*xe}const fe=K*r+H;ne?(Y.crack>0&&this.walkers.length<es&&this.rand()<(N===m.CRYSTAL?.35:.2)&&this.startCrack(H,K,N),this.dmg[fe]=Math.max(this.dmg[fe],.8)):x.kind[z]===hs&&(this.heal[fe]=1)}}this.stepCracks(t);const y=e.temp,R=e.energy,w=e.type,_=b*2,M=1-Math.exp(-_/.12),L=1-Math.exp(-_/.9),A=1-Math.exp(-_/.25),T=1-Math.exp(-_/.35),E=Math.exp(-_/2.4),F=Math.exp(-_/1.6),S=Math.exp(-_/.8),B=Math.exp(-_/.7),k=_*1.6,O=this.energy,D=this.scratch,j=this.tFast,V=this.tSlow,$=this.front,be=this.melt,se=this.dmg,Be=this.heal;let Se=0;this.parity^=1;for(let ee=this.parity;ee<c;ee+=2){const Z=(ee+1)*r;for(let z=ee*r;z<Z;z++){const H=y[z],K=j[z]+=(H-j[z])*M,N=V[z]+=(H-V[z])*L,Y=(K-N)*6;$[z]=Y>0?Y>1?1:Y:0;const ne=w[z],te=ne===m.MESH||ne===m.REPLICATOR?R[z]*(1/255):0;O[z]+=(te-O[z])*A;const fe=f[z];let ve=0;if(H>.5&&(fe===m.CRYSTAL||fe===m.MESH||fe===m.REPLICATOR||fe===m.FEED)){const ie=H>=.8?1:(H-.5)*3.3333333333333335;ve=ie*ie*(3-2*ie)*l[z]}const le=be[z];if(ve!==0||le!==0){const ie=le+(ve-le)*T;be[z]=ie<.004?0:ie}let ue=se[z];ue>0&&(ue*=fe===m.CRYSTAL?E:fe===m.MESH?F:S,ue-=Be[z]*k,se[z]=ue<.01?0:ue,Se++);const me=Be[z];me!==0&&(Be[z]=me<.01?0:me*B)}}for(let ee=1;ee<c-1;ee++){let Z=ee*r+1;for(let z=1;z<r-1;z++,Z++){if(l[Z]<.3){D[Z]=O[Z]*.9;continue}const H=O[Z-1]+O[Z+1]+O[Z-r]+O[Z+r]-4*O[Z];D[Z]=O[Z]+H*.12}}for(let ee=1;ee<c-1;ee++)for(let Z=1,z=ee*r+1;Z<r-1;Z++,z++)O[z]=D[z];const qe=e.params.gx,I=e.params.gy;this.acc=Math.min(this.acc+b,Ye*2);let U=0,X=0;o.on&&this.lastTouch.on&&(U=o.x-this.lastTouch.x,X=o.y-this.lastTouch.y),this.lastTouch.on=o.on,this.lastTouch.x=o.x,this.lastTouch.y=o.y;let q=0;for(;this.acc>=Ye;){if(this.acc-=Ye,o.on){const K=o.x,N=o.y,Y=4.5,ne=Math.max(1,Math.floor(K-Y)),te=Math.min(r-2,Math.ceil(K+Y)),fe=Math.max(1,Math.floor(N-Y)),ve=Math.min(c-2,Math.ceil(N+Y));for(let le=fe;le<=ve;le++)for(let ue=ne;ue<=te;ue++){const me=ue+.5-K,ie=le+.5-N,ge=Math.hypot(me,ie);if(ge>Y)continue;const xe=le*r+ue;if(l[xe]<.1)continue;const ye=1-ge/Y,He=150*ye*p*Ye;ge>.3&&(v[xe]+=me/ge*He,g[xe]+=ie/ge*He),v[xe]+=U*7*ye*p,g[xe]+=X*7*ye*p}U=X=0}const ee=30*p,Z=this.melt,z=this.dmg,H=I*r+qe;for(let K=1;K<c-1;K++){let N=K*r+1;for(let Y=1;Y<r-1;Y++,N++){const ne=l[N],te=f[N];if(ne<.05||te===0){if(d[N]!==0||u[N]!==0){const it=d[N]*.7,Wt=u[N]*.7;d[N]=it<.002&&it>-.002?0:it,u[N]=Wt<.002&&Wt>-.002?0:Wt,v[N]=0,g[N]=0}continue}const fe=Z[N],ve=yi[te]*(1-.8*fe),le=d[N],ue=u[N];let me=0,ie=0,ge=0;l[N-1]>.05&&(me+=d[N-1],ie+=u[N-1],ge++),l[N+1]>.05&&(me+=d[N+1],ie+=u[N+1],ge++),l[N-r]>.05&&(me+=d[N-r],ie+=u[N-r],ge++),l[N+r]>.05&&(me+=d[N+r],ie+=u[N+r],ge++);const xe=wi[te]*(1-.5*fe)*(1-.7*z[N]);let ye=-ve*le+xe*(me-ge*le)-(y[N+1]-y[N-1])*ee,He=-ve*ue+xe*(ie-ge*ue)-(y[N+r]-y[N-r])*ee;const st=(_i[te]+40*fe)*ne*p;if(st>0){const it=l[N+H]>.3?st*.35:st;ye+=qe*it,He+=I*it}const gt=Ei[te],Si=(v[N]+ye*Ye)*gt,ki=(g[N]+He*Ye)*gt;v[N]=Si,g[N]=ki}}for(let K=0;K<n;K++){const N=v[K],Y=g[K];if(N===0&&Y===0){(d[K]!==0||u[K]!==0)&&q++;continue}let ne=d[K]+N*Ye,te=u[K]+Y*Ye;ne=ne>Ge?Ge:ne<-Ge?-Ge:ne,te=te>Ge?Ge:te<-Ge?-Ge:te,ne<.002&&ne>-.002&&N<.05&&N>-.05&&(ne=0,v[K]=0),te<.002&&te>-.002&&Y<.05&&Y>-.05&&(te=0,g[K]=0),d[K]=ne,u[K]=te,(ne!==0||te!==0)&&q++}}const P=this.phys32,G=this.flow,Q=this.dmg,he=this.front,W=this.heal,pe=this.melt,ce=Se>0||this.walkers.length>0;let ke=Se+this.walkers.length+q;for(let ee=0;ee<c;ee++){const Z=ee===0||ee===c-1;for(let z=0,H=ee*r;z<r;z++,H++){const K=d[H],N=u[H];let Y=0;if(!Z&&z>0&&z<r-1&&l[H]>.05){const me=(d[H+1]-d[H-1])*.5,ie=(u[H+r]-u[H-r])*.5,ge=(d[H+r]-d[H-r]+u[H+1]-u[H-1])*.25,xe=me*me+ie*ie+2*ge*ge;if(xe>1e-6&&(Y=Math.sqrt(xe)*4*Ti[f[H]]),ce){let ye=Q[H-1];const He=Q[H+1],st=Q[H-r],gt=Q[H+r];He>ye&&(ye=He),st>ye&&(ye=st),gt>ye&&(ye=gt),Y+=ye*.45}Y>1&&(Y=1)}const ne=Q[H];K===0&&N===0&&Y===0&&ne===0?P[H]=Hs:P[H]=128.5+K*98&255|(128.5+N*98&255)<<8|(Y*255+.5&255)<<16|(ne*255+.5&255)<<24;const te=H*4,fe=O[H];G[te]=fe<=0?0:fe>=1?255:fe*255|0;const ve=he[H],le=W[H],ue=pe[H];G[te+1]=ve*255|0,G[te+2]=le*255|0,G[te+3]=ue*255|0,(ve>.02||le>0||ue>.02)&&ke++}}this.idle=this.settled&&ke===0,this.settled=ke===0}startCrack(e,t,i){const s=Pe[i];let o;i===m.CRYSTAL?o=Math.floor(this.rand()*6)*(Math.PI/3)+(this.rand()-.5)*.25:o=Math.floor(this.rand()*4)*(Math.PI/2);const n=s.crack*(.5+this.rand());this.walkers.push({x:e+.5,y:t+.5,dx:Math.cos(o),dy:Math.sin(o),mat:i,life:n,branch:i===m.CRYSTAL?2:0,grace:4}),this.walkers.length<es&&this.walkers.push({x:e+.5,y:t+.5,dx:-Math.cos(o),dy:-Math.sin(o),mat:i,life:n*.7,branch:0,grace:4})}stepCracks(e){const t=this.w,i=this.h,s=e.presence,o=e.visMat,n=this.walkers,r=2;for(let c=n.length-1;c>=0;c--){const l=n[c];let f=!0;for(let d=0;d<r&&f;d++){l.x+=l.dx,l.y+=l.dy;const u=(this.rand()-.5)*(l.mat===m.CRYSTAL?.12:.05),v=l.dx-l.dy*u,g=l.dy+l.dx*u,b=Math.hypot(v,g);l.dx=v/b,l.dy=g/b;const p=l.x|0,x=l.y|0;if(p<1||x<1||p>=t-1||x>=i-1){f=!1;break}const y=x*t+p;if(o[y]!==l.mat||s[y]<.3){if(l.grace>0){l.grace--,this.dmg[y]=Math.max(this.dmg[y],.9);continue}f=!1;break}l.grace=2,this.dmg[y]=1;const R=-l.dy,w=l.dx,_=(l.mat===m.CRYSTAL?14:9)*this.gain;for(let L=-1;L<=1;L+=2)for(let A=1;A<=2;A++){const T=Math.round(l.x+R*L*A-.5),E=Math.round(l.y+w*L*A-.5);if(T<1||E<1||T>=t-1||E>=i-1)continue;const F=E*t+T;this.vx[F]+=R*L*_/A,this.vy[F]+=w*L*_/A}const M=this.debris;if(M.count<Ut&&this.rand()<.22){const L=M.count++;M.x[L]=l.x,M.y[L]=l.y,M.mat[L]=l.mat}if(--l.life<=0){f=!1;break}if(l.branch>0&&this.rand()<.12&&n.length<es){l.branch--;const L=(this.rand()<.5?1:-1)*(Math.PI/3),A=Math.cos(L),T=Math.sin(L);n.push({x:l.x,y:l.y,dx:l.dx*A-l.dy*T,dy:l.dx*T+l.dy*A,mat:l.mat,life:l.life*.6,branch:0,grace:0})}}f||(n[c]=n[n.length-1],n.pop())}}}const de=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,vt=`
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
`,$t=`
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
vec3 envStudio(vec3 r, float rough) {
  vec4 e = textureLod(u_env8, r, sqrt(clamp(rough, 0.0, 1.0)) * 5.0);
  return e.rgb * (e.a * 8.0);
}
vec3 envDiffuse(vec3 n) {
  vec3 c = mix(vec3(0.05, 0.04, 0.032), vec3(0.10, 0.11, 0.135), n.z * 0.5 + 0.5);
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
`,Ft=`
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
`,co=`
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
    c += u_fx8.x * vec3(0.78, 0.82, 0.9) * 0.95 * panel * dim;
  }
  // cool rim strip opposite the key
  c += u_fx8.x * vec3(0.36, 0.55, 1.0) * 2.2 * (1.0 - smoothstep(-blur, blur, rectE8(r, u_rim8, vec2(0.09, 0.75)))) * dim;
  return c;
}
`,lo=`${de}
uniform vec3 u_lightCol;
uniform mat3 u_key8;
uniform mat3 u_rim8;
uniform vec4 u_fx8;
uniform int u_face;
uniform float u_rough;
uniform float u_size;
out vec4 o;
${co}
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
}`,ho=`${de}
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
}`,fo=`${de}
out vec4 o;
void main() {
  vec2 c = vec2(ivec2(gl_FragCoord.xy) - 16);
  o = vec4(fract(sin(dot(c, vec2(41.3, 289.1))) * 43758.5), fract(sin(dot(c, vec2(17.7, 93.9))) * 24634.6), 0.0, 1.0);
}`,uo=`${de}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,Ai=`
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
`,mo=`
float shellAt(vec2 g) {
  g = wp(g);
  float c = textureLod(u_cls, g / u_grid, 1.1).r;
  float s = smoothstep(0.18, 0.62, c);
  float breathe = 1.0 + 0.05 * sin(u_time * 1.6 + g.x * 0.37 + g.y * 0.23);
  return u_shell * s * (0.55 + 0.45 * s) * breathe * inside(g);
}
`;function po(a){return`${de}#define STYLE ${a}
#define CACHE_PASS 1
${vt}
${Ai}
#define heightLin shadowH
${$t}
#undef heightLin
${mo}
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
}`}const Gt=`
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
`;function vo(a,e){return`${de}#define STYLE ${a}
${e?"#define CACHE 1":""}
${vt}
${Gt}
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
}`}function go(a,e,t){return`${de}#define STYLE ${a}
${e?"#define DIRECT 1":""}
${t?"#define CACHE 1":""}
${vt}
${Gt}
${Ai}
#define heightLin shadowH
${$t}
#undef heightLin
${Ft}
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
}`}const bo=`${de}#define STYLE 3
${vt}
${Gt}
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
}`,xo=`${de}#define STYLE 3
${vt}
${Gt}
${$t}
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
}`,yo=`
uniform sampler2D u_occ;
float shadowH(vec2 g, float lod) {
  float o = textureLod(u_occ, g / u_grid, lod).r;
  return max(heightLin(g, lod), smoothstep(0.15, 0.7, o) * 1.15 * inside(g));
}
#define heightLin shadowH
${$t}
#undef heightLin
`,wo=`${de}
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
}`,Eo=`${de}
${vt}
${yo}
${Ft}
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
}`,$s=`${de}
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
}`,_o=`${de}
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
}`,To=`${de}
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
${Ft}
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
}`,Ao=`${de}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 1.0, 1.0); }`,Ke=`${de}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,Gs=`${de}
uniform int u_style;
uniform int u_direct;
in vec2 v_uv;
out vec4 o;
${Ft}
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
  if (u_direct == 1) c = DISPLAY(c);
  o = vec4(c, 1.0);
}`,Ro=`${de}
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
}`,Mo=`${de}
uniform sampler2D u_src;
uniform vec2 u_dir;
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = texture(u_src, v_uv).rgb * 0.227;
  c += (texture(u_src, v_uv + u_dir * 1.385).rgb + texture(u_src, v_uv - u_dir * 1.385).rgb) * 0.316;
  c += (texture(u_src, v_uv + u_dir * 3.231).rgb + texture(u_src, v_uv - u_dir * 3.231).rgb) * 0.07;
  o = vec4(c, 1.0);
}`,So=`${de}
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
${Ft}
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
}`,ft=[{name:"Low",pixelRatio:1,density:1,shadowSteps:5,bloom:!1,detail:0,shards:250,sparks:300,cache:2},{name:"Medium",pixelRatio:1.6,density:2,shadowSteps:7,bloom:!0,detail:.6,shards:600,sparks:700,cache:3},{name:"High",pixelRatio:2,density:2,shadowSteps:9,bloom:!0,detail:1,shards:1e3,sparks:1200,cache:4},{name:"Ultra",pixelRatio:0,density:3,shadowSteps:11,bloom:!0,detail:1,shards:1600,sparks:2e3,cache:5}],Ee={env:1,tone:2,bloom:4,plate:8,coat:16,fire:32,haze:64,agx:128,gem:256,mat:512,bounce:1024};function ko(a){if(!a)return"";let e=`#define V8 1
#define FX8_U 1
uniform vec4 u_fx8;
uniform vec4 u_fx8b;
uniform int u_dbg8;
`;for(const[t,i]of Object.entries(Ee))a&i&&(e+=`#define V8_${t.toUpperCase()} 1
`);return e}function Ys(a){const e=o=>{const n=Math.hypot(o[0],o[1],o[2]);return o.map(r=>r/n)},t=(o,n)=>[o[1]*n[2]-o[2]*n[1],o[2]*n[0]-o[0]*n[2],o[0]*n[1]-o[1]*n[0]],i=o=>{const n=e(t(o,[0,0,1]));return new Float32Array([...o,...n,...t(n,o)])},s=e([a[0],a[1],a[2]+.18]);return{key:i(s),rim:i(e([-s[0],-s[1],.35]))}}const oe=8,Qe=16,Xs=.6,It=36,Ws=[-1,-1,0,1,2,3,4];function Fo(a){let e=a*2654435761>>>0;return e^=e>>>15,e=Math.imul(e,2246822519)>>>0,e^=e>>>13,(e>>>8)/16777216}class Lo{constructor(e,t,i,s,o="materials"){h(this,"kind","engine");h(this,"view");h(this,"heatView",!1);h(this,"fieldF");h(this,"fieldHalf",!0);h(this,"lost",!1);h(this,"onLost",null);h(this,"onRestored",null);h(this,"style");h(this,"gl");h(this,"hdr",!1);h(this,"direct",!1);h(this,"vs");h(this,"occ");h(this,"levelApplied",-1);h(this,"cachePer",-1);h(this,"b2aCarry");h(this,"b2aParity",0);h(this,"time",0);h(this,"touch",{x:0,y:0,s:0,on:!1});h(this,"shards");h(this,"sparks");h(this,"frameMs",0);h(this,"uploadMs",0);h(this,"drawCalls",0);h(this,"tris",0);h(this,"instCount",0);h(this,"restores",0);h(this,"profile",!1);h(this,"phases",{});h(this,"phaseSum",null);h(this,"phaseFrames",0);h(this,"syncPx",new Uint8Array(4));h(this,"dbgUpBytes",0);h(this,"dbgPhysUp",!1);h(this,"gpuT",null);h(this,"skip",new Set);h(this,"syncFb",null);h(this,"P",{});h(this,"texField");h(this,"texAttr");h(this,"texOcc");h(this,"texCls");h(this,"texDyn");h(this,"texPhys");h(this,"texFlow");h(this,"dyn6");h(this,"dynamics",!0);h(this,"dynBuilt",!1);h(this,"physZero",!0);h(this,"physMs",0);h(this,"cache",null);h(this,"useCache",!1);h(this,"cacheEnabled",!0);h(this,"v7",!0);h(this,"v7Built",!1);h(this,"v7Shader",!1);h(this,"progSets",new Map);h(this,"cacheValid",!1);h(this,"texValid",!1);h(this,"tilesX");h(this,"tilesY");h(this,"tileChg");h(this,"tileDirty");h(this,"prev7");h(this,"prevTouch",{x:0,y:0,s:0});h(this,"cacheShare",1);h(this,"uploadsSkipped",0);h(this,"off7",new Set);h(this,"fx8",0);h(this,"fx8Built",0);h(this,"s8",new Float32Array([1,1,1,.7,1,1,1,1]));h(this,"s8shed",new Float32Array(4));h(this,"dbg8",0);h(this,"env8Tex",null);h(this,"env8Fb",null);h(this,"env8Prog",null);h(this,"bnc8Tex",null);h(this,"cell8Tex",null);h(this,"bnc8Fb",null);h(this,"bnc8Prog",null);h(this,"bnc8Dirty",!0);h(this,"bake8Always",!1);h(this,"bnc8Bakes",0);h(this,"bnc8Res",4);h(this,"forceDensity");h(this,"meshPer8",0);h(this,"env8Key","");h(this,"why7",{field:0,cls:0,dyn:0,phys:0,occ:0,shell:0,touch:0,full:0,tiles:0,b2a:0,ebr:0});h(this,"ebrScale",.8);h(this,"ebrIn",2);h(this,"ebrOut",45);h(this,"ebrArmed",!1);h(this,"ebrBusyN",0);h(this,"ebrMisses",[]);h(this,"ebrBusyRun",0);h(this,"ebrCalmRun",0);h(this,"ebrOn",!1);h(this,"sceneFrac",1);h(this,"quad");h(this,"relief",new Map);h(this,"micro",[]);h(this,"micro8",[]);h(this,"instBuf");h(this,"instF32");h(this,"instU8");h(this,"instAB");h(this,"kindCount",new Int32Array(6));h(this,"kindOff",new Int32Array(6));h(this,"partVao");h(this,"partBuf");h(this,"scene",null);h(this,"bloomA",[]);h(this,"bloomB",[]);h(this,"mats");h(this,"cell8Bakes",0);this.canvas=e,this.gw=t,this.gh=i,this.quality=s,this.view=new eo(t,i),this.style=Us[o],this.mats=Is(this.style),this.vs=new to(t,i),this.dyn6=new ro(t,i),this.fieldF=new Float32Array(t*i*4),this.applyStyleShapes(),this.occ=new Uint8Array(t*i),this.tilesX=Math.ceil((t+oe*2)/Qe),this.tilesY=Math.ceil((i+oe*2)/Qe),this.tileChg=new Uint8Array(this.tilesX*this.tilesY),this.tileDirty=new Uint8Array(this.tilesX*this.tilesY),this.b2aCarry=new Uint8Array(this.tilesX*this.tilesY),this.prev7={field:new Uint8Array(t*i*4),attr:new Uint8Array(t*i*4),cls:new Uint8Array(t*i*4),dyn:new Float32Array(t*i*2),phys:new Uint8Array(t*i*4),flow:new Uint8Array(t*i*4),occ:new Uint8Array(t*i)};const n=t*i*3;this.instAB=new ArrayBuffer(n*20),this.instF32=new Float32Array(this.instAB),this.instU8=new Uint8Array(this.instAB),this.shards=new qs(1600),this.sparks=new qs(2e3);const r=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!r)throw new Error("WebGL 2 unavailable");this.initGL(r),e.addEventListener("webglcontextlost",c=>{c.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(r),this.lost=!1,this.restores++,this.levelApplied=-1,this.onRestored?.()}catch(c){console.warn("engine rebuild failed",c)}})}mark(e,t){if(this.gpuT&&this.gpuT.lap(e),!this.profile)return t;const i=this.gl;if(!this.syncFb){const n=i.createTexture();i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA8,1,1,0,i.RGBA,i.UNSIGNED_BYTE,null),this.syncFb=i.createFramebuffer(),i.bindFramebuffer(i.FRAMEBUFFER,this.syncFb),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,n,0)}const s=i.getParameter(i.FRAMEBUFFER_BINDING);i.bindFramebuffer(i.FRAMEBUFFER,this.syncFb),i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,this.syncPx),i.bindFramebuffer(i.FRAMEBUFFER,s);const o=performance.now();return this.phases[e]=(this.phases[e]??0)*.8+(o-t)*.2,this.phaseSum&&(this.phaseSum[e]=(this.phaseSum[e]??0)+(o-t),e==="pre"&&this.phaseFrames++),o}setFx8(e){this.gl.uniform4fv(e.u_fx8,this.s8.subarray(0,4)),e.u_dbg8&&this.gl.uniform1i(e.u_dbg8,this.dbg8),this.shed8?(this.s8shed.set(this.s8.subarray(4,8)),this.s8shed[2]=0,this.s8shed[3]=0,this.gl.uniform4fv(e.u_fx8b,this.s8shed)):this.gl.uniform4fv(e.u_fx8b,this.s8.subarray(4,8))}get shed8(){return this.ebrOn&&!this.off7.has("shed8")&&(this.fx8&(Ee.mat|Ee.bounce))!==0}get sub8(){return this.v7&&this.fx8!==0&&!this.off7.has("sub8")&&this.quality.mode==="auto"&&this.quality.forceScale===void 0}applyStyleShapes(){this.vs.shapes=this.style.mats.map(e=>e?e.shape:{depth:0,cover:0,grain:0}),this.vs.maxDepth=this.style.maxDepth,this.vs.waveGain=this.style.wave??0}setStyle(e){this.style.id!==e&&(this.style=Us[e],this.mats=Is(this.style),this.applyStyleShapes(),this.vs.lastTick=-1,this.buildPrograms())}initGL(e){this.gl=e,this.relief.clear(),this.progSets.clear();const t=e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float");this.hdr=!!t,this.direct=!this.hdr,this.buildPrograms();const i=(r,c,l,f,d,u,v=e.UNSIGNED_BYTE)=>{const g=e.createTexture();return e.bindTexture(e.TEXTURE_2D,g),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,d?u?e.LINEAR_MIPMAP_LINEAR:e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,d?e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,l,r,c,0,f,v,null),u&&e.generateMipmap(e.TEXTURE_2D),g};e.pixelStorei(e.UNPACK_ALIGNMENT,1),this.fieldHalf=this.hdr,this.texField=this.fieldHalf?i(this.gw,this.gh,e.RGBA16F,e.RGBA,!0,!0,e.FLOAT):i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texAttr=i(this.gw,this.gh,e.RGBA8,e.RGBA,!1,!1),this.texOcc=i(this.gw,this.gh,e.R8,e.RED,!0,!0),this.texCls=i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texDyn=i(this.gw,this.gh,e.RG16F,e.RG,!0,!1,e.FLOAT),this.texPhys=i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.texFlow=i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.physZero=!1,this.cache=null,this.texValid=!1,this.cacheValid=!1,this.quad=e.createVertexArray(),e.bindVertexArray(this.quad);const s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.instBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.bufferData(e.ARRAY_BUFFER,this.instAB.byteLength,e.DYNAMIC_DRAW);const o=r=>{const c=e.createVertexArray();e.bindVertexArray(c);const l=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,r.pos,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);const f=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,r.nrm,e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,0,0);const d=e.createBuffer();return e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,d),e.bufferData(e.ELEMENT_ARRAY_BUFFER,r.idx,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.enableVertexAttribArray(2),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribDivisor(3,1),{vao:c,count:r.idx.length}};this.micro=zs().map((r,c)=>Os[c]?ao(r):r).map(o),this.micro8=zs(!0).map(o),this.partVao=e.createVertexArray(),e.bindVertexArray(this.partVao);const n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.partBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.partBuf),e.bufferData(e.ARRAY_BUFFER,2e3*ht*4,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,ht*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,ht*4,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null),this.scene=null,this.syncFb=null,this.env8Tex=null,this.env8Fb=null,this.env8Prog=null,this.env8Key="",this.bnc8Tex=null,this.bnc8Fb=null,this.bnc8Prog=null,this.bnc8Dirty=!0,this.cell8Tex=null,this.bloomA=[],this.bloomB=[]}get physOn(){return this.dynamics&&(this.style.phys??0)>0}buildPrograms(){const e=this.gl,t=Bs[this.style.id],i=this.useCache,s=this.physOn;this.dynBuilt=s,this.v7Built=this.v7,this.v7Shader=this.v7&&!this.off7.has("shader"),this.fx8Built=this.fx8,this.cacheValid=!1,this.texValid=!1;const o=(s?`#define DYN 1
`:"")+(this.v7Shader?`#define V7 1
`:"")+ko(this.fx8)+(this.fx8&&this.hdr&&!this.off7.has("cell8")?`#define CELL8 1
`:""),n=l=>o?l.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+o):l,r=`${t}|${i}|${this.direct}|${o}`,c=this.progSets.get(r);if(c){this.P=c;return}if(this.progSets.size>=4){const[l,f]=this.progSets.entries().next().value;if(this.progSets.delete(l),f!==this.P)for(const d of Object.values(f))e.deleteProgram(d.prog)}this.P={surface:J(e,n(vo(t,i)),n(go(t,this.direct,i)),"surface"),cache:J(e,uo,n(po(t)),"cache"),...i&&t===3?{shell:J(e,n(bo),n(xo),"shell")}:{},nano:J(e,n(wo),n(Eo),"nano"),spark:J(e,$s,n(_o),"spark"),shard:J(e,$s,n(To),"shard"),bg:J(e,Ke,n(Gs),"bg"),bgFar:J(e,Ao,n(Gs),"bg-far"),bright:J(e,Ke,n(Ro),"bright"),blur:J(e,Ke,n(Mo),"blur"),comp:J(e,Ke,n(So),"composite")},this.progSets.set(r,this.P)}reliefMesh(e){const t=this.relief.get(e);if(t)return t;const i=this.gl,s=so(-oe,-oe,this.gw+oe,this.gh+oe,e),o=i.createVertexArray();i.bindVertexArray(o);const n=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,n),i.bufferData(i.ARRAY_BUFFER,s.pos,i.STATIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,0,0);const r=i.createBuffer();i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,r),i.bufferData(i.ELEMENT_ARRAY_BUFFER,s.idx,i.STATIC_DRAW),i.bindVertexArray(null);const c={vao:o,count:s.idx.length,type:i.UNSIGNED_INT};return this.relief.set(e,c),c}get level(){return ft[this.quality.level]}resize(e,t,i,s=0,o=0,n=0,r=0){this.view.layout(e,t,i,s,o,n,r),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}freeT(e){if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.tex),e.depth&&t.deleteRenderbuffer(e.depth)}makeT(e,t,i){const s=this.gl,o=s.createTexture();s.bindTexture(s.TEXTURE_2D,o),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texImage2D(s.TEXTURE_2D,0,s.RGBA16F,e,t,0,s.RGBA,s.HALF_FLOAT,null);const n=s.createFramebuffer();s.bindFramebuffer(s.FRAMEBUFFER,n),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,o,0);let r=null;i&&(r=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,r),s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_COMPONENT24,e,t),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,r));const c=s.checkFramebufferStatus(s.FRAMEBUFFER)===s.FRAMEBUFFER_COMPLETE;s.bindFramebuffer(s.FRAMEBUFFER,null);const l={fb:n,tex:o,depth:r,w:e,h:t};return c?l:(this.freeT(l),null)}applyQuality(){const e=this.quality.level,t=this.v7&&!this.sub8?this.quality.scale:1,i=e+t*16+(this.sub8?64:0);if(i===this.levelApplied)return;this.levelApplied=i;const s=ft[e],o=this.view,n=(s.pixelRatio===0?o.dpr:Math.min(o.dpr,s.pixelRatio))*t,r=Math.max(1,Math.round(o.cssW*n)),c=Math.max(1,Math.round(o.cssH*n));if((this.canvas.width!==r||this.canvas.height!==c)&&(this.canvas.width=r,this.canvas.height=c),this.freeT(this.scene),this.bloomA.forEach(f=>this.freeT(f)),this.bloomB.forEach(f=>this.freeT(f)),this.scene=null,this.bloomA=[],this.bloomB=[],this.hdr)if(this.scene=this.makeT(r,c,!0),!this.scene)this.hdr=!1,this.direct=!0,this.buildPrograms();else for(const f of[2,4,8]){const d=this.makeT(Math.max(1,Math.round(r/f)),Math.max(1,Math.round(c/f)),!1),u=this.makeT(Math.max(1,Math.round(r/f)),Math.max(1,Math.round(c/f)),!1);d&&u&&(this.bloomA.push(d),this.bloomB.push(u))}this.v7&&this.cache!==null&&this.cachePer===s.cache&&this.useCache===(this.hdr&&this.cacheEnabled)||this.buildCache(s.cache),this.cachePer=s.cache,this.shards.cap=Math.min(this.shards.capacity,s.shards),this.sparks.cap=Math.min(this.sparks.capacity,s.sparks)}freeCache(){const e=this.cache;if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.a),t.deleteTexture(e.b),this.cache=null}buildCache(e){const t=this.gl;this.freeCache();let i=this.hdr&&this.cacheEnabled;if(i){const s=(this.gw+oe*2)*e+1,o=(this.gh+oe*2)*e+1,n=()=>{const f=t.createTexture();return t.bindTexture(t.TEXTURE_2D,f),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,s,o,0,t.RGBA,t.HALF_FLOAT,null),f},r=n(),c=n(),l=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,l),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,r,0),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT1,t.TEXTURE_2D,c,0),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),i=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),i?this.cache={fb:l,a:r,b:c,w:s,h:o}:(t.deleteFramebuffer(l),t.deleteTexture(r),t.deleteTexture(c))}this.cacheValid=!1,i!==this.useCache&&(this.useCache=i,this.buildPrograms())}diff7(e,t){const i=this.vs,s=this.prev7,o=this.gw,n=this.gw*this.gh,r=i.field,c=i.attr,l=i.cls,f=i.dyn,d=this.dyn6.phys,u=this.dyn6.flow,v=this.occ,g=this.tilesX,b=this.tileChg,p=this.physOn,x=this.style.id==="nano",y=this.style.id==="materials"&&(this.style.shell??0)>0;b.fill(0);let R=!1;const w=this.why7;w.field=w.cls=w.dyn=w.phys=w.occ=w.shell=w.touch=0;for(let T=0;T<n;T++){const E=T*4;let F=!1;if(r[E]!==s.field[E]||r[E+1]!==s.field[E+1]||r[E+3]!==s.field[E+3]?(F=!0,e.field=!0,w.field++):r[E+2]!==s.field[E+2]&&(e.field=!0),(l[E]!==s.cls[E]||l[E+1]!==s.cls[E+1]||l[E+2]!==s.cls[E+2]||l[E+3]!==s.cls[E+3])&&(F=!0,e.cls=!0,w.cls++),f[T*2]!==s.dyn[T*2]?(F=!0,e.dyn=!0,w.dyn++):f[T*2+1]!==s.dyn[T*2+1]&&(e.dyn=!0),!e.attr&&(c[E]!==s.attr[E]||c[E+1]!==s.attr[E+1]||c[E+2]!==s.attr[E+2]||c[E+3]!==s.attr[E+3])&&(e.attr=!0),p&&(d[E]!==s.phys[E]||d[E+1]!==s.phys[E+1]||d[E+3]!==s.phys[E+3]||u[E+3]!==s.flow[E+3]?(F=!0,e.phys=!0,w.phys++):(d[E+2]!==s.phys[E+2]||u[E]!==s.flow[E]||u[E+1]!==s.flow[E+1]||u[E+2]!==s.flow[E+2])&&(e.phys=!0)),t&&v[T]!==s.occ[T]&&(e.occ=!0,x&&(F=!0,w.occ++)),y&&l[E]>0&&(F=!0,w.shell++),F){R=!0;const S=T%o,B=T/o|0;b[(B+oe>>4)*g+(S+oe>>4)]=1}}const _=this.touch,M=this.prevTouch;if((_.s>0||M.s>0)&&(_.s!==M.s||_.x!==M.x||_.y!==M.y)){R=!0,w.touch=1;for(const T of[_,M]){const E=Math.max(0,Math.floor((T.x-It+oe)/Qe)),F=Math.min(g-1,Math.floor((T.x+It+oe)/Qe)),S=Math.max(0,Math.floor((T.y-It+oe)/Qe)),B=Math.min(this.tilesY-1,Math.floor((T.y+It+oe)/Qe));for(let k=S;k<=B;k++)for(let O=E;O<=F;O++)b[k*g+O]=1}}if(!R)return this.tileDirty.fill(0),!1;const L=this.tilesY,A=this.tileDirty;for(let T=0;T<L;T++)for(let E=0;E<g;E++){let F=0;for(let S=-1;S<=1&&!F;S++){const B=T+S;if(!(B<0||B>=L))for(let k=-1;k<=1;k++){const O=E+k;if(O>=0&&O<g&&b[B*g+O]){F=1;break}}}A[T*g+E]=F}return!0}keep7(e){const t=this.vs,i=this.prev7;i.field.set(t.field),i.attr.set(t.attr),i.cls.set(t.cls),i.dyn.set(t.dyn),this.physOn&&(i.phys.set(this.dyn6.phys),i.flow.set(this.dyn6.flow)),e&&i.occ.set(this.occ),this.prevTouch.x=this.touch.x,this.prevTouch.y=this.touch.y,this.prevTouch.s=this.touch.s}snap(){this.vs.lastTick=-1}setTouch(e,t,i){this.touch.on=i,i&&(this.touch.x=e,this.touch.y=t),this.vs.touch.on=i,i&&(this.vs.touch.x=e,this.vs.touch.y=t)}spawnEvents(e){const t=this.vs.events,i=this.style,s=this.level,o=Math.min(t.count,s.shards>500?140:60);for(let r=0;r<o;r++){const c=t.count<=o?r:Math.floor(r*t.count/o),l=t.x[c]+.5,f=t.y[c]+.5,d=t.mat[c],u=i.mats[d]?.albedo??[1,1,1],v=i.id==="materials";if(t.kind[c]===zt){const g=e.temp[t.y[c]*e.w+t.x[c]]>.6;if(v&&d===m.CRYSTAL){for(let b=0;b<3;b++){const p=Math.random()*Math.PI*2,x=4+Math.random()*6;this.shards.spawn(l,f,1.4,Math.cos(p)*x,Math.sin(p)*x-2,4+Math.random()*5,.7+Math.random()*.7,.22+Math.random()*.2,u[0]*.8+.2,u[1]*.8+.2,u[2]*.8+.2,NaN,NaN,1)}this.sparks.spawn(l,f,1.8,0,0,0,.45,1.1,u[0],u[1],u[2],NaN,NaN,3,0)}else if(v&&d===m.REPLICATOR){const b=Math.random()*Math.PI*2,p=1.5+Math.random()*2.5;this.shards.spawn(l,f,1.2,Math.cos(b)*p,Math.sin(b)*p,2+Math.random()*2,.9+Math.random()*.7,.26+Math.random()*.18,u[0],u[1],u[2],NaN,NaN,2,.6),Math.random()<.6&&this.sparks.spawn(l,f,1.6,(Math.random()-.5)*2,(Math.random()-.5)*2,1+Math.random(),1.4+Math.random()*1.2,.18,.5,.95,.75,NaN,NaN,1,-.15)}else if(v&&d===m.MESH){for(let b=0;b<2;b++){const p=Math.random()*Math.PI*2,x=2+Math.random()*4;this.shards.spawn(l,f,1,Math.cos(p)*x,Math.sin(p)*x-1,2+Math.random()*3,.6+Math.random()*.6,.2,.5,.52,.6,NaN,NaN,3)}this.sparks.spawn(l,f,1.3,(Math.random()-.5)*4,(Math.random()-.5)*4,1.5,.6,.2,.55,.7,1,NaN,NaN,2,.1)}else{const b=d===m.REPLICATOR?1:2;for(let p=0;p<b;p++){const x=Math.random()*Math.PI*2,y=2+Math.random()*5;this.shards.spawn(l,f,1.2,Math.cos(x)*y,Math.sin(x)*y-2,3+Math.random()*5,.7+Math.random()*.8,.16+Math.random()*.18,u[0],u[1],u[2])}}g&&this.sparks.spawn(l,f,1.5,(Math.random()-.5)*6,-3-Math.random()*4,2+Math.random()*3,.5+Math.random()*.5,.35,1,.45,.12)}else if(t.kind[c]===hs){const g=Math.random()*Math.PI*2,b=2+Math.random()*2.5,p=v?d===m.CRYSTAL?3:d===m.REPLICATOR?1:d===m.MESH?2:0:0,x=p===2?b*1.8:b;this.sparks.spawn(l+Math.cos(g)*x,f+Math.sin(g)*x,2.5,0,0,0,.32,p===2?.25:.4,u[0]*.9+.2,u[1]*.9+.2,u[2]*.9+.2,l,f,p)}}const n=this.vs.field;for(let r=0;r<24;r++){const c=Math.random()*e.n|0;if(n[c*4+2]>170&&Math.random()<.5){const l=e.params.gx,f=e.params.gy;this.sparks.spawn(c%e.w+Math.random(),(c/e.w|0)+Math.random(),1+Math.random()*2,-l*3+(Math.random()-.5)*2,-f*3-Math.random()*3-(f===0?2:0),1+Math.random()*2,.8+Math.random()*.9,.22,1,.42+Math.random()*.2,.1)}}}spawnDebris(){const e=this.dyn6.debris,t=this.style;for(let i=0;i<e.count;i++){const s=e.mat[i],o=t.mats[s]?.albedo??[1,1,1],n=Math.random()*Math.PI*2,r=1.5+Math.random()*3;s===m.CRYSTAL?this.shards.spawn(e.x[i],e.y[i],1.6,Math.cos(n)*r,Math.sin(n)*r,3+Math.random()*4,.6+Math.random()*.6,.18+Math.random()*.14,o[0]*.8+.2,o[1]*.8+.2,o[2]*.8+.2,NaN,NaN,1):this.shards.spawn(e.x[i],e.y[i],1.4,Math.cos(n)*r,Math.sin(n)*r,2+Math.random()*3,.5+Math.random()*.5,.16,.5,.52,.6,NaN,NaN,3)}}packInstances(e){const t=this.vs,i=t.presence,s=t.visMat,o=this.gw,n=e.n,r=this.kindCount,c=this.style.id==="materials";r.fill(0);for(let g=0;g<n;g++){const b=s[g];if(b===0||i[g]<.02||c&&b!==m.MESH)continue;const p=Ws[b];if(!(p<0)&&(r[p]++,b===m.MESH)){const y=g%o+1<o?e.type[g+1]:0,R=g+o<n?e.type[g+o]:0;(y===m.MESH||y===m.WALL)&&r[5]++,(R===m.MESH||R===m.WALL)&&r[5]++}}let l=0;for(let g=0;g<6;g++)this.kindOff[g]=l,l+=r[g];const f=this.kindOff.slice(),d=this.instF32,u=this.instU8,v=(g,b,p,x,y,R,w)=>{const _=f[g]++;d[_*5]=b,d[_*5+1]=p,d[_*5+2]=x,d[_*5+3]=y;const M=_*20+16;u[M]=w,u[M+1]=e.energy[R],u[M+2]=e.gene[R],u[M+3]=Math.min(255,e.temp[R]*255)|0};for(let g=0;g<n;g++){const b=s[g];if(b===0||i[g]<.02||c&&b!==m.MESH)continue;const p=Ws[b];if(p<0)continue;const x=g%o,y=g/o|0;if(v(p,x,y,i[g],Fo(g),g,b),b===m.MESH){const R=x+1<o?e.type[g+1]:0,w=g+o<n?e.type[g+o]:0;(R===m.MESH||R===m.WALL)&&v(5,x,y,i[g],0,g,b),(w===m.MESH||w===m.WALL)&&v(5,x,y,i[g],-Math.PI/2,g,b)}}return l}organicRows(){const e=this.vs.cls,t=this.gw;let i=!1,s=-1,o=-1;for(let n=0;n<e.length;n+=4){const r=e[n];if(r>0){const c=(n>>2)/t|0;s<0&&(s=c),o=c,r>40&&(i=!0)}}return i?[s,o]:null}bindCommon(e){const t=this.gl,i=e.u,s=this.style,o=this.level;if(t.useProgram(e.prog),t.uniformMatrix4fv(i.u_viewProj,!1,this.view.viewProj),t.uniform2f(i.u_grid,this.gw,this.gh),t.uniform1f(i.u_maxDepth,s.maxDepth),t.uniform4fv(i.u_iso,s.iso),t.uniform4f(i.u_touch,this.touch.x,this.touch.y,this.touch.s,3.5),t.uniform1f(i.u_time,this.time),t.uniform3fv(i.u_eye,this.view.eye),t.uniform3fv(i.u_lightDir,s.light.dir),t.uniform3fv(i.u_lightCol,s.light.color),this.fx8){if(this.setFx8(i),i.u_env8&&this.env8Tex){const r=Ys(s.light.dir);t.uniformMatrix3fv(i.u_key8,!1,r.key),t.uniformMatrix3fv(i.u_rim8,!1,r.rim),t.activeTexture(t.TEXTURE9),t.bindTexture(t.TEXTURE_CUBE_MAP,this.env8Tex),t.uniform1i(i.u_env8,9)}i.u_bounce8&&this.bnc8Tex&&(t.activeTexture(t.TEXTURE10),t.bindTexture(t.TEXTURE_2D,this.bnc8Tex),t.uniform1i(i.u_bounce8,10)),i.u_cell8&&(this.cell8Tex||this.bakeCell8(),t.activeTexture(t.TEXTURE11),t.bindTexture(t.TEXTURE_2D,this.cell8Tex),t.uniform1i(i.u_cell8,11))}t.uniform1f(i.u_detail,o.detail),t.uniform1i(i.u_shadowSteps,o.shadowSteps),t.uniform4fv(i.u_mA,this.mats.A),t.uniform4fv(i.u_mB,this.mats.B),t.uniform3fv(i.u_mE,this.mats.E),t.uniform4fv(i.u_plate,s.plate),t.uniform1i(i.u_direct,this.direct?1:0),t.uniform1f(i.u_heatView,this.heatView?1:0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texField),t.uniform1i(i.u_field,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.texAttr),t.uniform1i(i.u_attr,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.texOcc),t.uniform1i(i.u_occ,2),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.texCls),t.uniform1i(i.u_cls,3),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,this.texDyn),t.uniform1i(i.u_dyn,4),i.u_phys&&(t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,this.texPhys),t.uniform1i(i.u_phys,7)),i.u_flow&&(t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,this.texFlow),t.uniform1i(i.u_flow,8)),t.uniform1f(i.u_wave,s.wave??0),t.uniform1f(i.u_shell,s.shell??0);const n=.5/o.cache;t.uniform4f(i.u_cacheRect,-oe-n,-oe-n,this.gw+oe+n,this.gh+oe+n),this.cache&&i.u_cacheA&&(t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,this.cache.a),t.uniform1i(i.u_cacheA,5),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,this.cache.b),t.uniform1i(i.u_cacheB,6))}draw(e,t,i){const s=this.gl;if(this.lost||s.isContextLost())return;const o=performance.now();this.gpuT?.frameStart(),this.dbgUpBytes=0,this.dbgPhysUp=!1;let n=this.mark("pre",o);this.applyQuality();const r=this.level,c=Math.min(Math.max(i,0),100)/1e3;this.time=(this.time+c)%3600,this.touch.s+=((this.touch.on?1:0)-this.touch.s)*(1-Math.exp(-c*14));const l=this.vs.update(e,Math.min(i,100));if(l?(this.shards.clear(),this.sparks.clear()):this.spawnEvents(e),this.quality.fine!==this.v7&&(this.quality.fine=this.v7,this.quality.scaleIdx=0),this.quality.v8=this.v7&&this.fx8!==0&&!this.off7.has("ng8"),(this.physOn!==this.dynBuilt||this.v7!==this.v7Built||(this.v7&&!this.off7.has("shader"))!==this.v7Shader||this.fx8!==this.fx8Built)&&this.buildPrograms(),this.fx8&Ee.env&&this.bakeEnv8(),this.physOn){const I=performance.now();this.dyn6.update(e,this.vs,Math.min(i,100),l,this.vs.touch),this.spawnDebris(),this.dyn6.idle&&this.physZero||(s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,this.texPhys),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.dyn6.phys),s.bindTexture(s.TEXTURE_2D,this.texFlow),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.dyn6.flow),this.physZero=this.dyn6.idle,this.dbgPhysUp=!0),this.physMs=this.physMs*.9+(performance.now()-I)*.1}const f=this.vs.presence,d=this.style.id==="nano"||this.style.id==="materials";if(this.style.id==="nano")for(let I=0;I<this.occ.length;I++)this.occ[I]=f[I]*255|0;else if(d){const I=this.vs.visMat;for(let U=0;U<this.occ.length;U++)this.occ[U]=I[U]===m.MESH?f[U]*255|0:0}const u=d,v={field:!0,attr:!0,cls:!0,dyn:!0,phys:!0,occ:!0};let g=!0,b=!0;this.v7&&(this.texValid&&this.cacheValid&&!l&&(v.field=v.attr=v.cls=v.dyn=v.phys=v.occ=!1,b=this.diff7(v,u),g=!1,this.ebrPlan(i),b=this.b2aPlan(b)||b),(!this.cacheValid||l)&&(g=!0,b=!0),l&&(this.ebrOn=!1,this.ebrBusyRun=0,this.ebrCalmRun=0),(!this.texValid||l)&&(v.field=v.attr=v.cls=v.dyn=v.occ=!0),this.off7.has("tiles")&&(g=!0,b=!0),this.skip.has("cache")&&this.cacheValid&&!l&&(g=!1,b=!1),this.off7.has("uploads")&&(v.field=v.attr=v.cls=v.dyn=v.phys=v.occ=!0)),s.activeTexture(s.TEXTURE0);let p=0;if(v.field){if(s.bindTexture(s.TEXTURE_2D,this.texField),this.fieldHalf){const I=this.vs.field,U=this.fieldF;for(let X=0;X<I.length;X++)U[X]=I[X]*(1/255);s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.FLOAT,this.fieldF)}else s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.field);s.generateMipmap(s.TEXTURE_2D)}else p++;v.attr?(s.bindTexture(s.TEXTURE_2D,this.texAttr),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.attr)):p++,v.cls?(s.bindTexture(s.TEXTURE_2D,this.texCls),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.cls),s.generateMipmap(s.TEXTURE_2D)):p++,v.dyn?(s.bindTexture(s.TEXTURE_2D,this.texDyn),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RG,s.FLOAT,this.vs.dyn)):p++,u&&(v.occ?(s.bindTexture(s.TEXTURE_2D,this.texOcc),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RED,s.UNSIGNED_BYTE,this.occ),s.generateMipmap(s.TEXTURE_2D)):p++),this.uploadsSkipped=p,(v.field||v.cls)&&(this.bnc8Dirty=!0);{const I=this.gw*this.gh;let U=0;v.field&&(U+=I*(this.fieldHalf?16:4)),v.attr&&(U+=I*4),v.cls&&(U+=I*4),v.dyn&&(U+=I*8),u&&v.occ&&(U+=I),this.dbgPhysUp&&(U+=I*8),this.dbgUpBytes=U}this.v7&&(this.keep7(u),this.texValid=!0);let x=0;u&&(x=this.packInstances(e),s.bindBuffer(s.ARRAY_BUFFER,this.instBuf),s.bufferSubData(s.ARRAY_BUFFER,0,this.instU8,0,x*20),this.dbgUpBytes+=x*20),this.instCount=x,this.shards.step(c,e.params.gx,e.params.gy,14,1.2),this.sparks.step(c,e.params.gx,e.params.gy,2,1.8);const y=this.shards.pack(!1),R=this.sparks.pack(!0);this.uploadMs=performance.now()-o,n=this.mark("upload",n);let w=0;const _=this.view;_.update();const M=_.viewM,L=[M[0],M[4],M[8]],A=[M[1],M[5],M[9]],T=this.v7&&!this.off7.has("b1");if(this.cache&&this.useCache){const I=this.cache;s.bindFramebuffer(s.FRAMEBUFFER,I.fb),s.viewport(0,0,I.w,I.h),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.activeTexture(s.TEXTURE5),s.bindTexture(s.TEXTURE_2D,null),s.activeTexture(s.TEXTURE6),s.bindTexture(s.TEXTURE_2D,null);const U=this.P.cache;if(this.why7.full=!this.v7||g?1:0,this.why7.tiles=0,!this.v7||g)this.b2aCarry.fill(0),this.why7.b2a=0,T&&s.clear(s.COLOR_BUFFER_BIT),s.useProgram(U.prog),this.bindCommon(U),s.bindVertexArray(this.quad),s.drawArrays(s.TRIANGLE_STRIP,0,4),w++,this.cacheShare=this.cacheShare*.9+.1;else if(b){s.useProgram(U.prog),this.bindCommon(U),s.bindVertexArray(this.quad),s.enable(s.SCISSOR_TEST);const X=r.cache,q=this.tilesX,P=this.tilesY,G=this.tileDirty,Q=(W,pe,ce)=>W>=ce?pe:W*Qe*X;let he=0;for(let W=0;W<P;W++){let pe=0;for(;pe<q;){if(!G[W*q+pe]){pe++;continue}let ce=pe;for(;ce+1<q&&G[W*q+ce+1];)ce++;let ke=W;const ee=N=>{for(let Y=pe;Y<=ce;Y++)if(!G[N*q+Y])return!1;return(pe===0||!G[N*q+pe-1])&&(ce===q-1||!G[N*q+ce+1])};for(;ke+1<P&&ee(ke+1);)ke++;const Z=Q(pe,I.w,q),z=Q(ce+1,I.w,q),H=Q(W,I.h,P),K=Q(ke+1,I.h,P);s.scissor(Z,H,z-Z,K-H),s.drawArrays(s.TRIANGLE_STRIP,0,4),w++;for(let N=W;N<=ke;N++)for(let Y=pe;Y<=ce;Y++)G[N*q+Y]=0,he++;pe=ce+1}}s.disable(s.SCISSOR_TEST),this.cacheShare=this.cacheShare*.9+he/(q*P)*.1,this.why7.tiles=he}else this.cacheShare*=.9;this.cacheValid=!0,n=this.mark("cache",n)}this.fx8&Ee.bounce&&!this.shed8&&(this.bnc8Dirty||this.bake8Always||!this.bnc8Tex)&&(this.bakeBounce8(),w++,n=this.mark("bake8",n));const E=this.scene;s.bindFramebuffer(s.FRAMEBUFFER,E?E.fb:null);const F=this.v7?this.quality.scale:1,S=E&&this.sub8?this.ebrOn?Math.min(F,this.ebrScale):F:E&&this.ebrOn?Math.min(1,this.ebrScale/F):1,B=E?Math.max(1,Math.round(E.w*S)):this.canvas.width,k=E?Math.max(1,Math.round(E.h*S)):this.canvas.height;this.sceneFrac=S,this.why7.ebr=S<1?1:0,s.viewport(0,0,B,k),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.depthMask(!0),s.clear(T?s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT:s.DEPTH_BUFFER_BIT);let O=w,D=0;const j=this.v7,V=this.forceDensity!==void 0&&this.fx8!==0?this.forceDensity:r.density;this.meshPer8=V;const $=this.reliefMesh(V),be=I=>{const U=I?this.P.bgFar:this.P.bg;s.useProgram(U.prog),s.uniform1i(U.u.u_style,Bs[this.style.id]),s.uniform1i(U.u.u_direct,this.direct?1:0),this.fx8&&this.setFx8(U.u),s.bindVertexArray(this.quad),s.drawArrays(s.TRIANGLE_STRIP,0,4),O++},se=()=>{if(!(u&&x>0)||this.skip.has("micro"))return;const I=this.P.nano;this.bindCommon(I);for(let U=0;U<6;U++){const X=this.kindCount[U];if(!X)continue;const P=this.style.id==="materials"&&(U===2||U===5)&&(r.detail<1||X>2500)?U===2?6:7:U,G=this.fx8!==0&&!this.off7.has("hull8"),Q=(G?this.micro8:this.micro)[P];j&&(G?oo:Os)[P]&&!this.off7.has("cull")&&!this.off7.has("cull"+P)?s.enable(s.CULL_FACE):s.disable(s.CULL_FACE),s.bindVertexArray(Q.vao),s.bindBuffer(s.ARRAY_BUFFER,this.instBuf);const he=this.kindOff[U]*20;s.vertexAttribPointer(2,4,s.FLOAT,!1,20,he),s.vertexAttribPointer(3,4,s.UNSIGNED_BYTE,!0,20,he+16),s.uniform1i(I.u.u_kind,U),s.uniform1f(I.u.u_zBase,this.style.id==="materials"?.55:0),s.uniform1i(I.u.u_v5,this.style.id==="materials"?1:0),s.drawElementsInstanced(s.TRIANGLES,Q.count,s.UNSIGNED_SHORT,0,X),O++,D+=Q.count/3*X}s.disable(s.CULL_FACE)},Be=()=>{this.bindCommon(this.P.surface),s.bindVertexArray($.vao),this.skip.has("surface")||s.drawElements(s.TRIANGLES,$.count,$.type,0),O++,D+=$.count/3};!j||this.off7.has("order")?(be(!1),s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),Be(),n=this.mark("surface",n),se()):(s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),se(),n=this.mark("micro",n),s.depthFunc(s.LESS),Be(),s.depthFunc(s.LEQUAL),s.depthMask(!1),be(!0),s.depthMask(!0),n=this.mark("surface",n));const Se=this.P.shell,qe=Se&&r.detail>0&&(this.style.shell??0)>0?this.organicRows():null;if(Se&&qe&&!this.skip.has("shell")){if(this.bindCommon(Se),s.bindVertexArray($.vao),s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.depthMask(!1),!j||this.off7.has("shellrows"))s.drawElements(s.TRIANGLES,$.count,$.type,0);else{const I=V,U=(this.gw+oe*2)*I,X=(this.gh+oe*2)*I,q=Math.max(0,Math.floor((qe[0]-10+oe)*I)),P=Math.min(X,Math.ceil((qe[1]+11+oe)*I));P>q&&s.drawElements(s.TRIANGLES,(P-q)*U*6,$.type,q*U*6*4)}s.depthMask(!0),s.disable(s.BLEND),O++,D+=$.count/3}if(j?n=this.mark("shell",n):n=this.mark("micro",n),y+R>0&&!this.skip.has("particles")){s.bindVertexArray(this.partVao),s.bindBuffer(s.ARRAY_BUFFER,this.partBuf);const I=(U,X,q)=>{s.bufferSubData(s.ARRAY_BUFFER,0,U.out,0,X*ht),s.useProgram(q.prog),s.uniformMatrix4fv(q.u.u_viewProj,!1,_.viewProj),s.uniform3fv(q.u.u_camR,L),s.uniform3fv(q.u.u_camU,A),s.uniform3fv(q.u.u_eye,_.eye),s.uniform3fv(q.u.u_lightDir,this.style.light.dir),s.uniform3fv(q.u.u_lightCol,this.style.light.color),s.uniform1i(q.u.u_direct,this.direct?1:0),this.fx8&&this.setFx8(q.u),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,X),O++,D+=X*2};y&&(s.enable(s.BLEND),s.blendFunc(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA),I(this.shards,y,this.P.shard)),R&&(s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE),s.depthMask(!1),I(this.sparks,R,this.P.spark),s.depthMask(!0)),s.disable(s.BLEND)}if(s.disable(s.DEPTH_TEST),n=this.mark("particles",n),E&&T&&E.depth&&s.invalidateFramebuffer(s.FRAMEBUFFER,[s.DEPTH_ATTACHMENT]),E){const I=r.bloom&&this.bloomA.length===3&&!this.skip.has("bloom");if(s.bindVertexArray(this.quad),I){const X=(W,pe,ce,ke)=>{s.bindFramebuffer(s.FRAMEBUFFER,ce.fb),s.viewport(0,0,ce.w,ce.h),T&&s.clear(s.COLOR_BUFFER_BIT),s.useProgram(W.prog),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,pe),s.uniform1i(W.u.u_src,0),ke(W.u),s.drawArrays(s.TRIANGLE_STRIP,0,4),O++},[q,P,G]=this.bloomA,[,Q,he]=this.bloomB;X(this.P.bright,E.tex,q,W=>{s.uniform2f(W.u_texel,.5/E.w,.5/E.h),s.uniform4f(W.u_sub,B/E.w,k/E.h,(B-.5)/E.w,(k-.5)/E.h)}),X(this.P.blur,q.tex,P,W=>s.uniform2f(W.u_dir,1/q.w,0)),X(this.P.blur,P.tex,Q,W=>s.uniform2f(W.u_dir,1/P.w,0)),X(this.P.blur,Q.tex,P,W=>s.uniform2f(W.u_dir,0,1/P.h)),X(this.P.blur,P.tex,G,W=>s.uniform2f(W.u_dir,1/P.w,0)),X(this.P.blur,G.tex,he,W=>s.uniform2f(W.u_dir,0,1/G.h)),X(this.P.blur,he.tex,G,W=>s.uniform2f(W.u_dir,2/G.w,0)),X(this.P.blur,G.tex,he,W=>s.uniform2f(W.u_dir,0,2/G.h))}s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,this.canvas.width,this.canvas.height),T&&(s.depthMask(!0),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT));const U=this.P.comp;if(s.useProgram(U.prog),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,E.tex),s.uniform1i(U.u.u_scene,0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,I?this.bloomA[1].tex:E.tex),s.uniform1i(U.u.u_bloom1,1),s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,I?this.bloomB[2].tex:E.tex),s.uniform1i(U.u.u_bloom2,2),s.uniform1f(U.u.u_bloom,I?this.style.bloom:0),s.uniform1f(U.u.u_exposure,this.style.exposure),s.uniform4f(U.u.u_sub,B/E.w,k/E.h,(B-.5)/E.w,(k-.5)/E.h),this.fx8&&this.setFx8(U.u),this.fx8&Ee.haze){const X=this.style.light.dir,q=400,P=_.viewProj,G=this.gw/2+X[0]*q,Q=-this.gh/2+X[1]*q,he=X[2]*q,W=P[0]*G+P[4]*Q+P[8]*he+P[12],pe=P[1]*G+P[5]*Q+P[9]*he+P[13],ce=P[3]*G+P[7]*Q+P[11]*he+P[15];ce>.001?s.uniform3f(U.u.u_sun,W/ce*.5+.5,pe/ce*.5+.5,1):s.uniform3f(U.u.u_sun,.5,1.5,.5)}s.drawArrays(s.TRIANGLE_STRIP,0,4),T&&s.invalidateFramebuffer(s.FRAMEBUFFER,[s.DEPTH]),O++}s.bindVertexArray(null),n=this.mark("post",n),this.gpuT?.frameEnd(),this.drawCalls=O,this.tris=Math.round(D),this.frameMs=performance.now()-o}ebrPlan(e){const t=this.tileDirty,i=t.length;let s=0;for(let c=0;c<i;c++)s+=t[c];const o=this.v7&&!this.off7.has("ebr"),n=o&&!this.why7.touch&&s>=i*Xs;n&&(this.ebrBusyN++,e>=25&&e<=250&&(this.ebrMisses.push(this.ebrBusyN),this.ebrMisses.length>3&&this.ebrMisses.shift(),this.ebrMisses.length===3&&this.ebrBusyN-this.ebrMisses[0]<120&&(this.ebrArmed=!0)));const r=this.ebrArmed||this.off7.has("ebrarm");n&&r?(this.ebrBusyRun++,this.ebrCalmRun=0):n||(this.ebrCalmRun++,this.ebrBusyRun=0),!this.ebrOn&&r&&this.ebrBusyRun>=this.ebrIn?this.ebrOn=!0:this.ebrOn&&this.ebrCalmRun>=this.ebrOut&&(this.ebrOn=!1),o||(this.ebrOn=!1)}get ebrMissCount(){return this.ebrMisses.length}b2aPlan(e){const t=this.tileDirty,i=this.b2aCarry,s=t.length;let o=!1;for(let l=0;l<s;l++)i[l]&&(t[l]=1,o=!0);if(!e&&!o)return!1;this.b2aParity^=1;let n=0;for(let l=0;l<s;l++)n+=t[l];const r=this.v7&&!this.off7.has("b2a")&&!this.why7.touch&&n>=s*Xs;this.why7.b2a=r?1:0;const c=this.tilesX;for(let l=0;l<s;l++){const f=r&&t[l]===1&&((l/c|0)&1)===this.b2aParity;i[l]=f?1:0,f&&(t[l]=0)}return!0}invalidate7(){this.cacheValid=!1,this.texValid=!1}bakeEnv8(){const e=this.gl,t=this.style,i=`${t.light.dir.join()}|${t.light.color.join()}|${this.s8[0]}`;if(i===this.env8Key&&this.env8Tex)return;this.env8Prog||(this.env8Prog=J(e,Ke,lo,"env8-bake")),this.env8Tex||(this.env8Tex=e.createTexture(),e.bindTexture(e.TEXTURE_CUBE_MAP,this.env8Tex),e.texStorage2D(e.TEXTURE_CUBE_MAP,6,e.RGBA8,128,128),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.env8Fb=e.createFramebuffer()),this.env8Key=i;const s=this.env8Prog,o=s.u,n=Ys(t.light.dir);e.useProgram(s.prog),e.uniform3fv(o.u_lightCol,t.light.color),e.uniformMatrix3fv(o.u_key8,!1,n.key),e.uniformMatrix3fv(o.u_rim8,!1,n.rim),this.setFx8(o),e.bindFramebuffer(e.FRAMEBUFFER,this.env8Fb),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.bindVertexArray(this.quad);for(let r=0;r<6;r++){const c=128>>r;e.viewport(0,0,c,c),e.uniform1f(o.u_size,c),e.uniform1f(o.u_rough,r/5*(r/5));for(let l=0;l<6;l++)e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+l,this.env8Tex,r),e.uniform1i(o.u_face,l),e.drawArrays(e.TRIANGLE_STRIP,0,4)}e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null)}bakeBounce8(){const e=this.gl;this.bnc8Prog||(this.bnc8Prog=J(e,Ke,ho,"bounce8-bake")),this.bnc8Tex||(this.bnc8Tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.bnc8Tex),e.texStorage2D(e.TEXTURE_2D,1,this.hdr?e.RGBA16F:e.RGBA8,this.gw*this.bnc8Res,this.gh*this.bnc8Res),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.bnc8Fb=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.bnc8Fb),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.bnc8Tex,0));const t=this.bnc8Prog,i=t.u;e.useProgram(t.prog),e.bindFramebuffer(e.FRAMEBUFFER,this.bnc8Fb),e.viewport(0,0,this.gw*this.bnc8Res,this.gh*this.bnc8Res),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.uniform2f(i.u_grid,this.gw*this.bnc8Res,this.gh*this.bnc8Res),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.texField),e.uniform1i(i.u_field,0),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,this.texCls),e.uniform1i(i.u_cls,3),e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),this.bnc8Dirty=!1,this.bnc8Bakes++}bakeCell8(){const e=this.gl,t=Math.ceil((this.gw+oe*2)*.62)+34,i=Math.ceil((this.gh+oe*2)*.62)+34,s=J(e,Ke,fo,"cell8-bake"),o=!!e.getExtension("EXT_color_buffer_float");this.cell8Tex=e.createTexture(),e.activeTexture(e.TEXTURE11),e.bindTexture(e.TEXTURE_2D,this.cell8Tex),e.texStorage2D(e.TEXTURE_2D,1,o?e.RG32F:e.RG16F,t,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST);const n=e.createFramebuffer(),r=e.getParameter(e.FRAMEBUFFER_BINDING),c=e.getParameter(e.VIEWPORT),l=e.getParameter(e.CURRENT_PROGRAM);e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.cell8Tex,0),e.useProgram(s.prog),e.viewport(0,0,t,i);const f=e.isEnabled(e.BLEND),d=e.isEnabled(e.DEPTH_TEST),u=e.isEnabled(e.SCISSOR_TEST);e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST);const v=e.getParameter(e.VERTEX_ARRAY_BINDING);e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindVertexArray(v),f&&e.enable(e.BLEND),d&&e.enable(e.DEPTH_TEST),u&&e.enable(e.SCISSOR_TEST),e.bindFramebuffer(e.FRAMEBUFFER,r),e.viewport(c[0],c[1],c[2],c[3]),e.useProgram(l),e.deleteFramebuffer(n),e.deleteProgram(s.prog),this.cell8Bakes++}readCache(){const e=this.cache;if(!e||!this.useCache)return null;const t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,e.fb);const i=[];for(const s of[t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]){t.readBuffer(s);const o=new Float32Array(e.w*e.h*4);t.readPixels(0,0,e.w,e.h,t.RGBA,t.FLOAT,o),i.push(o)}return t.readBuffer(t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.FRAMEBUFFER,null),i}readFrame(){const e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null);const t=new Uint8Array(this.canvas.width*this.canvas.height*4);return e.readPixels(0,0,this.canvas.width,this.canvas.height,e.RGBA,e.UNSIGNED_BYTE,t),t}stats(){return{renderer:"engine",engine:this.v7?"v7":"v6",fx8:this.fx8,shed8:this.shed8,v7:this.v7,cacheShare:+this.cacheShare.toFixed(3),uploadsSkipped:this.uploadsSkipped,dynamics:this.physOn,physMs:+this.physMs.toFixed(2),style:this.style.id,quality:this.level.name,qualityMode:this.quality.mode,qualityScale:this.v7?this.quality.scale:1,thermalHold:this.quality.thermal,buffer:[this.canvas.width,this.canvas.height],hdr:this.hdr,draws:this.drawCalls,triangles:this.tris,instances:this.instCount,shards:this.shards.count,sparks:this.sparks.count,cpuMs:Math.round(this.frameMs*100)/100,uploadMs:Math.round(this.uploadMs*100)/100,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}class Ri{constructor(e,t){h(this,"ext");h(this,"open",null);h(this,"frame",[]);h(this,"pending",[]);h(this,"free",[]);h(this,"ms",{});h(this,"total",0);h(this,"frames",0);h(this,"disjoint",0);h(this,"winSum",0);h(this,"winN",0);this.gl=e,this.ext=t}resetWindow(){this.winSum=0,this.winN=0}static create(e){const t=e.getExtension("EXT_disjoint_timer_query_webgl2");return t?new Ri(e,t):null}q(){return this.free.pop()??this.gl.createQuery()}frameStart(){this.poll(),this.frame=[],this.begin("pre")}begin(e){if(this.pending.length>6){this.open=null;return}const t=this.q();this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT,t),this.open={name:e,q:t}}lap(e){this.open&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.frame.push({name:e,q:this.open.q}),this.begin("next"))}frameEnd(){this.open&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.frame.push({name:"tail",q:this.open.q}),this.open=null),this.frame.length&&this.pending.push(this.frame),this.frame=[]}poll(){const e=this.gl;for(;this.pending.length;){const t=this.pending[0];if(!e.getQueryParameter(t[t.length-1].q,e.QUERY_RESULT_AVAILABLE))break;this.pending.shift();const i=e.getParameter(this.ext.GPU_DISJOINT_EXT);i&&this.disjoint++;const s={};let o=0;for(const{name:n,q:r}of t){const c=e.getQueryParameter(r,e.QUERY_RESULT);this.free.push(r),!i&&(s[n]=(s[n]??0)+c/1e6,o+=c/1e6)}if(!i){for(const n of Object.keys(s))this.ms[n]=(this.ms[n]??s[n])*.9+s[n]*.1;this.total=this.frames?this.total*.9+o*.1:o,this.frames++,this.winSum+=o,this.winN++}}}}const Co="morph",qt="saves";function Do(){return new Promise((a,e)=>{const t=indexedDB.open(Co,1);t.onupgradeneeded=()=>{t.result.objectStoreNames.contains(qt)||t.result.createObjectStore(qt,{keyPath:"id"})},t.onsuccess=()=>a(t.result),t.onerror=()=>e(t.error??new Error("IndexedDB unavailable"))})}async function Yt(a,e){const t=await Do();try{return await new Promise((i,s)=>{const o=t.transaction(qt,a),n=e(o.objectStore(qt));o.oncomplete=()=>i(n.result),o.onerror=()=>s(o.error??new Error("Storage error")),o.onabort=()=>s(o.error??new Error("Storage aborted (quota?)"))})}finally{t.close()}}const js=a=>Yt("readwrite",e=>e.put(a)).then(()=>{}),No=a=>Yt("readonly",e=>e.get(a)),Po=a=>Yt("readwrite",e=>e.delete(a)).then(()=>{});async function Bo(){return(await Yt("readonly",e=>e.getAll())??[]).map(({bytes:e,...t})=>({...t,size:e.byteLength})).sort((e,t)=>t.createdAt.localeCompare(e.createdAt))}async function Uo(){try{return await navigator.storage?.persist?.()??!1}catch{return!1}}const Re=a=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`,Oe={zoomOut:Re('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6"/>'),expand:Re('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),collapse:Re('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),draw:Re('<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16l-1 4z"/>'),erase:Re('<path d="M7 21h10M5 15l7-7 6 6-5 5H9z"/><path d="M12 8l3-3 6 6-3 3"/>'),cut:Re('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>'),heat:Re('<path d="M12 22a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-3-2 2-3 4-3 7a6 6 0 0 0 6 6z"/>'),cool:Re('<path d="M12 2v20M4.9 6l14.2 12M19.1 6L4.9 18M9 4l3 2 3-2M9 20l3-2 3 2"/>'),push:Re('<path d="M5 12h14M13 6l6 6-6 6"/>'),play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l13-7.5z"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',step:Re('<path d="M6 5v14l9-7zM18 5v14"/>'),reset:Re('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),menu:Re('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>')},ts=1e3/60,Ks=16,Io=3e3,Vo=2e4,Xt=typeof location<"u"&&/^\/morph\/(index\.html)?$/.test(location.pathname)?"morph.main.":"morph.",Qs=Xt+"v8.sustain",Zs=Xt+"v8.touch",Js=20;function ei(a,e){const t=c=>c>0?c.toFixed(1):"n/a",i=[...new Set(a.cells.map(c=>c.name))],s=a.cells.reduce((c,l)=>Math.max(c,l.round),0),o=a.done?"completed":a.stopped?`stopped early by the Stop button after ${a.cells.length} scene-minutes`:`did not finish: the page stopped after ${a.cells.length} of ${a.rounds*Math.max(i.length,6)} scene-minutes (last saved ${a.saved.slice(11,16)} UTC)`,n=[`MORPH v${a.v} sustained run ${a.started.slice(0,16).replace("T"," ")} UTC: ${o}`,`Device: ${a.ua.replace(/^Mozilla\/5\.0 /,"").slice(0,110)}`,`v8 effects ${a.fx}, surface mesh ${a.mesh}; Auto quality as in normal use, running the whole time; sim 1x; each scene ${Math.round(a.perSceneMs/1e3)} s per round, ${a.rounds} rounds${e!==void 0?` (${e.toFixed(1)} min in all)`:""}`,`Screen kept awake: ${a.wake}; graphics context lost: ${a.lost} time(s)${a.cells.some(c=>c.hidden)?"; the page was hidden during at least one scene (marked *)":""}`,"Per cell: fps (p95 frame ms, CPU ms per frame) and the quality Auto held at the end of that minute; + marks a sustained-load hold:",`Scene               ${Array.from({length:s},(c,l)=>`round ${l+1}`.padEnd(28)).join("| ")}`];for(const c of i)n.push(`${c.padEnd(19)} ${Array.from({length:s},(l,f)=>{const d=a.cells.find(u=>u.name===c&&u.round===f+1);return(d?`${t(d.fps)} (${Math.round(d.p95)}, ${t(d.work)}) ${d.level}${d.hold?"+":""}${d.hidden?"*":""}`:"-").padEnd(28)}).join("| ")}`);const r=c=>{const l=a.cells.filter(f=>f.round===c&&!f.hidden);return l.length?l.reduce((f,d)=>f+d.fps,0)/l.length:0};if(n.push(`Average fps by round: ${Array.from({length:s},(c,l)=>`${l+1}: ${t(r(l+1))}`).join(", ")}`),s>=2){const c=r(1),l=r(s);c>0&&l>0&&n.push(`Last round against the first: ${l>=c?"+":""}${((l-c)/c*100).toFixed(1)}% fps; Auto steps in all: ${a.cells.reduce((f,d)=>f+d.steps,0)}`)}return n.join(`
`)}const ti=30,rt=[.25,.5,1,2,4],Oo=[m.FEED,m.CRYSTAL,m.MESH,m.REPLICATOR,m.WALL,m.HEATER],zo={[m.FEED]:"radial-gradient(circle at 35% 30%, #d9b27a, #8a6438)",[m.CRYSTAL]:"linear-gradient(135deg, #e8fbff 0%, #6fdcff 45%, #2a6f9c 100%)",[m.MESH]:"linear-gradient(160deg, #f2eeff 0%, #a497d8 40%, #4b3f82 100%)",[m.REPLICATOR]:`radial-gradient(circle at 40% 40%, #fff 0 12%, rgb(${pi(2).map(a=>a|0).join(",")}) 30%, #12331f 100%)`,[m.WALL]:"linear-gradient(160deg, #5c6478, #2a3040)",[m.HEATER]:"radial-gradient(circle at 50% 50%, #fff3c0 0 10%, #ff9a30 35%, #ff2d55 100%)"},qo=2500,Ho=2,si="morph.v7.renderer",ii="morph.quality",ai="morph.v7.dynamics",Mi=Xt+"v8.fx",oi=Xt+"v8.mesh",ze=[{bit:Ee.env,idx:0,name:"Studio lighting",max:150,def:100},{bit:Ee.tone,idx:1,name:"Tone and colour",max:100,def:100},{bit:Ee.bloom,idx:2,name:"Soft bloom",max:200,def:100},{bit:Ee.plate,idx:3,name:"Mirror plate",max:100,def:70},{bit:Ee.fire,idx:4,name:"Crystal flashes",max:200,def:100},{bit:Ee.gem,idx:5,name:"Crystal optics",max:150,def:100},{bit:Ee.mat,idx:6,name:"Material models",max:150,def:100},{bit:Ee.bounce,idx:7,name:"Bounce light",max:200,def:100}],os=ze.reduce((a,e)=>a|e.bit,0);function $o(){const a={fx:os,s:ze.map(e=>e.def/100)};try{const e=JSON.parse(Tt(Mi)??"null");if(e&&typeof e.fx=="number"&&Array.isArray(e.s)&&e.s.length>=4){const t=ze.map((s,o)=>o<e.s.length?Math.min(s.max/100,Math.max(0,Number(e.s[o])||0)):s.def/100),i=ze.reduce((s,o,n)=>n>=e.s.length?s|o.bit:s,0);return{fx:(e.fx|i)&os,s:t}}}catch{}return a}function Tt(a){try{return localStorage.getItem(a)}catch{return null}}function yt(a,e){try{localStorage.setItem(a,e)}catch{}}const Go=[{id:"draw",label:"Draw"},{id:"erase",label:"Erase"},{id:"cut",label:"Cut"},{id:"heat",label:"Heat"},{id:"cool",label:"Cool"},{id:"push",label:"Push"}],C=(a,e=document)=>e.querySelector(a),re=a=>{const e=document.createElement("template");return e.innerHTML=a.trim(),e.content.firstElementChild};class Yo{constructor(e){h(this,"engine");h(this,"renderer");h(this,"quality",new ba);h(this,"rendererPref","engine");h(this,"rebuilds",0);h(this,"restoreTimer",0);h(this,"rendererNote","");h(this,"immersive",!1);h(this,"tool","draw");h(this,"mat",m.FEED);h(this,"brush",2);h(this,"playing",!0);h(this,"speedIdx",2);h(this,"strokeCount",0);h(this,"replay",null);h(this,"dirty",!1);h(this,"fps",0);h(this,"stepMs",0);h(this,"drawMs",0);h(this,"touchLat",[]);h(this,"inputTs",0);h(this,"drawnInputTs",0);h(this,"frameTimes",[]);h(this,"dbgIdle",!1);h(this,"dbgFrame",null);h(this,"bench",null);h(this,"acc",0);h(this,"last",0);h(this,"pointers",new Map);h(this,"touches",new Map);h(this,"gesture",null);h(this,"gestureLock",!1);h(this,"pendingStroke",null);h(this,"tt",null);h(this,"root");h(this,"toastTimer",0);h(this,"frame",e=>{const t=this.last?Math.min(e-this.last,250):ts;if(this.last=e,this.drawnInputTs&&(this.touchLat.push(e-this.drawnInputTs),this.touchLat.length>300&&this.touchLat.shift(),this.drawnInputTs=0),this.tt&&this.touchFrame(e),this.frameTimes.push(t),this.bench?.rec&&this.bench.rec.push(t),this.frameTimes.length>240&&this.frameTimes.shift(),this.dbgIdle){this.dbgFrame?.(t,0),requestAnimationFrame(this.frame);return}const i=performance.now();let s=0;if(this.replay)this.advanceReplay(Math.max(1,rt[this.speedIdx]*4));else if(this.playing){for(this.acc+=t*rt[this.speedIdx];this.acc>=ts&&s<Ks;)this.engine.tick(),this.acc-=ts,s++;s===Ks&&(this.acc=0),s>0&&(this.dirty=!0)}else this.engine.flush();const o=performance.now(),n=this.renderer.view.camera;n.update(t);const r=C("#zoom-reset");r.hidden===n.isZoomed&&(r.hidden=!n.isZoomed),this.quality.sample(t,e)&&this.syncMenu(),this.renderer.draw(this.replay?this.replay.world:this.engine.world,e,t),this.inputTs&&(this.drawnInputTs=this.inputTs,this.inputTs=0);const c=this.tt?.cur;c&&(c.visArmed=!0,c.matQueued&&this.engine.pending.length===0&&(c.matArmed=!0));const l=performance.now();this.stepMs=this.stepMs*.9+(o-i)*.1,this.drawMs=this.drawMs*.9+(l-o)*.1,this.bench?.work&&this.bench.work.push(l-i),this.dbgFrame?.(t,l-i,e,i,s),this.fps=this.fps*.95+1e3/Math.max(t,1)*.05,((this.engine.world.tick&15)===0||!this.playing)&&(C("#st-a").textContent=`tick ${this.engine.world.tick}`,C("#st-b").textContent=this.renderer.kind!=="classic"?`${this.fps.toFixed(0)} fps · ${this.quality.current.name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`:`${this.fps.toFixed(0)} fps`),requestAnimationFrame(this.frame)});e.innerHTML="",this.root=e,this.engine=new lt(Xe[0].id,1);const t=new URLSearchParams(location.search),i=t.get("renderer");this.rendererPref=ni(i)??ni(Tt(si))??"engine";const s=t.get("quality")??Tt(ii)??"auto";this.quality.setMode(s==="auto"||!/^[0-3]$/.test(s)?"auto":Number(s)),this.renderer=this.makeRenderer(this.rendererPref),this.buildUI(e),this.onResize(),window.addEventListener("resize",()=>this.onResize()),window.visualViewport?.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&this.autosave()}),window.addEventListener("pagehide",()=>void this.autosave()),setInterval(()=>void this.autosave(),15e3)}noteInput(e){this.inputTs||(this.inputTs=e.timeStamp||performance.now())}makeRenderer(e){const t=re('<canvas id="world" aria-label="Simulation canvas"></canvas>'),i=document.getElementById("world");i?i.replaceWith(t):this.root.prepend(t);const{w:s,h:o}=this.engine.world;let n;if(this.rendererNote="",e==="engine")try{const r=new Lo(t,s,o,this.quality,"materials");r.dynamics=Tt(ai)!=="0";const c=$o();r.fx8=c.fx,r.s8.set(c.s),r.forceDensity=Tt(oi)==="fine"?void 0:1,r.onLost=()=>this.onGpuLost(r,"engine"),r.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},n=r}catch(r){console.warn("MORPH Engine unavailable, using Classic",r),this.rendererNote="The MORPH Engine needs WebGL 2; using Classic.";const c=re('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),n=new Dt(c,s,o)}else if(e==="living")try{const r=new Wa(t,s,o,this.quality);r.onLost=()=>this.onGpuLost(r,"living"),r.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},n=r}catch(r){console.warn("v3 renderer unavailable, using Classic",r),this.rendererNote="Living graphics need WebGL 2; using Classic.";const c=re('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),n=new Dt(c,s,o)}else if(e==="enhanced")try{const r=new ka(t,s,o,this.quality);r.onLost=()=>{this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)},n=r}catch(r){console.warn("WebGL 2 renderer unavailable, using Classic",r),this.rendererNote="Enhanced graphics need WebGL 2; using Classic.";const c=re('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),n=new Dt(c,s,o)}else n=new Dt(t,s,o);return this.renderer&&(n.view.camera.copyFrom(this.renderer.view.camera),n.heatView=this.renderer.heatView,this.renderer.dispose()),this.bindCanvas(n.canvas),n}onGpuLost(e,t){window.clearTimeout(this.restoreTimer),this.restoreTimer=window.setTimeout(()=>{this.renderer!==e||!e.lost||(this.rebuilds<Ho?(this.rebuilds++,this.rendererNote="",this.switchRenderer(t,!1)):(this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)))},qo)}switchRenderer(e,t=!0){this.rendererPref=e,t&&yt(si,e),this.renderer=this.makeRenderer(e),this.onResize(),this.syncMenu()}setQuality(e){this.quality.setMode(e,performance.now()),yt(ii,String(e)),this.syncMenu()}setImmersive(e){this.immersive=e,document.body.classList.toggle("immersive",e),this.onResize()}buildUI(e){e.append(re(`<div class="hud-top">
        <button class="pill" id="exp-btn" aria-haspopup="dialog"><span id="exp-name"></span><span class="caret">▼</span></button>
        <div class="stats" id="stats" aria-live="off"><div id="st-a">tick 0</div><div id="st-b">-- fps</div></div>
        <button class="icon-btn" id="zoom-reset" aria-label="Reset zoom" hidden>${Oe.zoomOut}</button>
        <button class="icon-btn" id="immersive-btn" aria-label="Immersive view">${Oe.expand}</button>
        <button class="icon-btn" id="menu-btn" aria-label="Menu">${Oe.menu}</button>
      </div>`),re(`<button class="icon-btn exit-immersive" id="exit-immersive" aria-label="Show controls">${Oe.collapse}</button>`),re('<div class="replay-banner" id="replay-banner">Replaying…</div>'),re('<div class="toast" id="toast" role="status"></div>'),re('<div class="bench-ov" id="bench-ov" role="status"><div><p>Benchmark running</p><p class="muted small" id="bench-msg"></p><p class="muted small">Keep the phone still and the screen on.</p><button class="btn" id="bench-stop">Stop</button></div></div>'),re('<div id="safe-probe" aria-hidden="true"></div>'));const t=re('<div class="dock" id="dock"></div>'),i=re('<div class="row mats" id="mats" role="toolbar" aria-label="Material"></div>');for(const n of Oo)i.append(re(`<button class="chip" data-mat="${n}" aria-pressed="false"><span class="sw" style="background:${zo[n]}"></span>${ds[n]}</button>`));const s=re('<div class="row tools" id="tools" role="toolbar" aria-label="Tools"></div>');for(const n of Go)s.append(re(`<button class="tool" data-tool="${n.id}" aria-pressed="false">${Oe[n.id]}<span>${n.label}</span></button>`));const o=re(`<div class="row transport">
      <button class="tbtn" id="reset-btn" aria-label="Reset experiment">${Oe.reset}</button>
      <button class="tbtn" id="step-btn" aria-label="Single step">${Oe.step}</button>
      <button class="tbtn primary" id="play-btn" aria-label="Pause"></button>
      <button class="tbtn" id="speed-btn" aria-label="Speed">1x</button>
      <button class="tbtn" id="brush-btn" aria-label="Brush size"><span class="brush-dot"></span></button>
    </div>`);t.append(i,s,o),e.append(t),e.append(re('<div class="scrim" id="scrim"></div>')),e.append(this.buildExperimentSheet(),this.buildMenuSheet(),this.buildBenchSheet()),C("#exp-btn").addEventListener("click",()=>this.openSheet("exp-sheet")),C("#menu-btn").addEventListener("click",()=>{this.refreshSlots(),this.syncMenu(),this.openSheet("menu-sheet")}),C("#scrim").addEventListener("click",()=>this.closeSheets()),C("#zoom-reset").addEventListener("click",()=>this.renderer.view.camera.reset()),C("#immersive-btn").addEventListener("click",()=>this.setImmersive(!0)),C("#exit-immersive").addEventListener("click",()=>this.setImmersive(!1)),i.addEventListener("click",n=>{const r=n.target.closest("[data-mat]");r&&(this.mat=Number(r.dataset.mat),this.tool="draw",this.syncControls())}),s.addEventListener("click",n=>{const r=n.target.closest("[data-tool]");r&&(this.tool=r.dataset.tool,this.syncControls())}),C("#play-btn").addEventListener("click",()=>{this.playing=!this.playing,this.syncControls()}),C("#step-btn").addEventListener("click",()=>{this.replay||(this.playing=!1,this.engine.tick(),this.dirty=!0,this.syncControls())}),C("#speed-btn").addEventListener("click",()=>{this.speedIdx=(this.speedIdx+1)%rt.length,this.syncControls()}),C("#brush-btn").addEventListener("click",()=>{this.brush=this.brush%4+1,this.syncControls()}),C("#reset-btn").addEventListener("click",()=>this.loadExperiment(this.engine.experimentId,this.engine.seed)),this.syncControls()}buildExperimentSheet(){const e=re('<div class="sheet" id="exp-sheet" role="dialog" aria-label="Experiments"><div class="grab"></div><h2>Experiments</h2><div class="cards" id="exp-cards"></div></div>'),t=C("#exp-cards",e);return Xe.forEach((i,s)=>{const o=re(`<button class="card" data-exp="${i.id}"><span class="t">${s+1}. ${i.name}</span><span class="d">${i.blurb}</span></button>`);o.addEventListener("click",()=>{this.loadExperiment(i.id,1),this.closeSheets()}),t.append(o)}),e}buildBenchSheet(){const e=re(`<div class="sheet" id="bench-sheet" role="dialog" aria-label="Benchmark results"><div class="grab"></div>
      <h2>Benchmark</h2>
      <pre class="bench-out" id="bench-out"></pre>
      <div class="btn-row"><button class="btn accent" id="bench-copy">Copy results</button><button class="btn" id="bench-close">Close</button></div>
    </div>`);return C("#bench-copy",e).addEventListener("click",()=>{const t=C("#bench-out").textContent??"",i=()=>this.toast("Results copied","ok"),s=()=>{const o=document.createRange();o.selectNodeContents(C("#bench-out"));const n=window.getSelection();n?.removeAllRanges(),n?.addRange(o),this.toast(document.execCommand?.("copy")?"Results copied":"Select the text to copy it","")};navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(i,s):s()}),C("#bench-close",e).addEventListener("click",()=>this.closeSheets()),e}buildMenuSheet(){const e=re(`<div class="sheet" id="menu-sheet" role="dialog" aria-label="Menu"><div class="grab"></div>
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
        <button data-q="auto">Auto</button>${ut.map((i,s)=>`<button data-q="${s}">${i.name}</button>`).join("")}
      </div>
      <p class="muted small" id="gfx-note"></p>
      <div class="row-between"><span>Matter dynamics</span><button class="switch" id="dyn-view" role="switch" aria-checked="true" aria-label="Matter dynamics"></button></div>
      <h3>v8 rendering</h3>
      ${ze.map(i=>`<div class="row-between"><span>${i.name} <span class="muted small" id="fx8v-${i.bit}"></span></span><button class="switch" id="fx8-${i.bit}" role="switch" aria-checked="true" aria-label="${i.name}"></button></div>
      <input class="range" id="fx8s-${i.bit}" type="range" min="0" max="${i.max}" step="5" aria-label="${i.name} strength" />`).join("")}
      <div class="row-between"><span>Surface mesh</span><div class="seg" id="mesh8" style="min-width:150px"><button data-m="fine">Fine</button><button data-m="light">Light</button></div></div>
      <div class="row-between"><span>Heat overlay</span><button class="switch" id="heat-view" role="switch" aria-checked="false" aria-label="Heat overlay"></button></div>
      <h3>Run</h3>
      <div class="btn-row"><button class="btn" id="reseed-btn">New random seed</button><button class="btn" id="bench-btn">Benchmark</button></div>
      <div class="btn-row"><button class="btn" id="bench8-btn">Benchmark v8 effects</button></div>
      <div class="btn-row"><button class="btn" id="prof8-btn">Profile v8 frame</button></div>
      <div class="btn-row"><button class="btn" id="soup8-btn">Profile Replicator Soup</button></div>
      <div class="btn-row"><button class="btn" id="sus8-btn">Sustained run (30 min)</button><button class="btn" id="sus8-last">Last sustained run</button></div>
      <div class="btn-row"><button class="btn" id="touch8-btn">Touch test</button><button class="btn" id="touch8-last">Last touch test</button></div>
      <p class="muted" id="about"></p>
      <div class="btn-row"><button class="btn" id="upd-btn">Update to latest build</button></div>
    </div>`);C("#save-btn",e).addEventListener("click",()=>void this.saveSlot()),C("#replay-btn",e).addEventListener("click",()=>{this.closeSheets(),this.startReplay()}),C("#grav",e).addEventListener("click",i=>{const s=i.target.closest("[data-g]");if(!s)return;const[o,n]=(s.dataset.g??"0,1").split(",").map(Number);this.engine.queue({k:"param",key:"gx",value:o}),this.engine.queue({k:"param",key:"gy",value:n}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),C("#mut",e).addEventListener("change",i=>{this.engine.queue({k:"param",key:"mutation",value:Number(i.target.value)}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),C("#rend",e).addEventListener("click",i=>{const s=i.target.closest("[data-r]");s&&this.switchRenderer(s.dataset.r)}),C("#qual",e).addEventListener("click",i=>{const s=i.target.closest("[data-q]");s&&this.setQuality(s.dataset.q==="auto"?"auto":Number(s.dataset.q))}),C("#heat-view",e).addEventListener("click",()=>{this.renderer.heatView=!this.renderer.heatView,this.syncMenu()}),C("#dyn-view",e).addEventListener("click",()=>{const i=this.renderer;this.renderer.kind!=="engine"||i.dynamics===void 0||(i.dynamics=!i.dynamics,yt(ai,i.dynamics?"1":"0"),this.syncMenu())}),e.querySelectorAll("#mesh8 [data-m]").forEach(i=>i.addEventListener("click",()=>{if(this.renderer.kind!=="engine")return;const s=i.dataset.m==="light";this.renderer.forceDensity=s?1:void 0,yt(oi,s?"light":"fine"),this.syncMenu()}));const t=i=>yt(Mi,JSON.stringify({fx:i.fx8,s:ze.map(s=>+i.s8[s.idx].toFixed(2))}));for(const i of ze)C(`#fx8-${i.bit}`,e).addEventListener("click",()=>{if(this.renderer.kind!=="engine")return;const s=this.renderer;s.fx8^=i.bit,t(s),this.syncMenu()}),C(`#fx8s-${i.bit}`,e).addEventListener("input",s=>{if(this.renderer.kind!=="engine")return;const o=this.renderer;o.s8[i.idx]=Number(s.target.value)/100,t(o),this.syncMenu()});return C("#bench-btn",e).addEventListener("click",()=>void this.runBenchmark()),C("#bench8-btn",e).addEventListener("click",()=>void this.runBenchmark({effects:!0})),C("#upd-btn",e).addEventListener("click",()=>void this.updateBuild()),C("#prof8-btn",e).addEventListener("click",()=>void this.runBenchmark({profile:!0,settle:1e3,measure:4e3})),C("#soup8-btn",e).addEventListener("click",()=>void this.runBenchmark({profile:!0,soup:!0,scenes:["replicator-soup"],settle:1e3,measure:6e3})),C("#sus8-btn",e).addEventListener("click",()=>void this.runSustained()),C("#sus8-last",e).addEventListener("click",()=>this.showLastSustained()),C("#touch8-btn",e).addEventListener("click",()=>this.startTouchTest()),C("#touch8-last",e).addEventListener("click",()=>this.showLastTouch()),C("#reseed-btn",e).addEventListener("click",()=>{this.loadExperiment(this.engine.experimentId,Date.now()%1e6+2),this.closeSheets()}),e}openSheet(e){this.closeSheets(),C("#scrim").classList.add("open"),C("#"+e).classList.add("open")}closeSheets(){C("#scrim").classList.remove("open"),document.querySelectorAll(".sheet.open").forEach(e=>e.classList.remove("open"))}syncControls(){document.querySelectorAll("[data-tool]").forEach(o=>o.setAttribute("aria-pressed",String(o.dataset.tool===this.tool))),document.querySelectorAll("[data-mat]").forEach(o=>o.setAttribute("aria-pressed",String(this.tool==="draw"&&Number(o.dataset.mat)===this.mat)));const e=C("#play-btn");e.innerHTML=this.playing?`${Oe.pause}<span>Pause</span>`:`${Oe.play}<span>Play</span>`,e.setAttribute("aria-label",this.playing?"Pause":"Play"),e.classList.toggle("paused",!this.playing),C("#speed-btn").textContent=`${rt[this.speedIdx]}x`;const t=C(".brush-dot"),i=4+this.brush*4;t.style.width=t.style.height=`${i}px`,C("#brush-btn").setAttribute("aria-label",`Brush size ${this.brush}`);const s=Ne(this.engine.experimentId);C("#exp-name").textContent=s.name,document.querySelectorAll("[data-exp]").forEach(o=>o.setAttribute("aria-current",String(o.dataset.exp===s.id)))}syncMenu(){const e=this.engine.world.params;document.querySelectorAll("#grav [data-g]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.g===`${e.gx},${e.gy}`))),C("#mut").value=String(e.mutation),C("#mut-val").textContent=`(${(e.mutation/10).toFixed(1)}%)`,C("#heat-view").setAttribute("aria-checked",String(this.renderer.heatView));const t=this.renderer.kind,i=C("#dyn-view");i.setAttribute("aria-checked",String(t==="engine"&&this.renderer.dynamics)),i.disabled=t!=="engine";{const r=t==="engine"&&this.renderer.forceDensity===1;document.querySelectorAll("#mesh8 [data-m]").forEach(c=>{c.setAttribute("aria-pressed",String(c.dataset.m==="light"===r)),c.disabled=t!=="engine"})}for(const r of ze){const c=t==="engine"?this.renderer:null,l=!!c&&(c.fx8&r.bit)!==0,f=C(`#fx8-${r.bit}`);f.setAttribute("aria-checked",String(l)),f.disabled=!c;const d=C(`#fx8s-${r.bit}`),u=c?Math.round(c.s8[r.idx]*100):r.def;d.value=String(u),d.disabled=!l,C(`#fx8v-${r.bit}`).textContent=l?`${u}%`:"off"}C("#bench-btn").disabled=t!=="engine",C("#bench8-btn").disabled=t!=="engine",C("#prof8-btn").disabled=t!=="engine",C("#soup8-btn").disabled=t!=="engine",C("#sus8-btn").disabled=t!=="engine";const s=t!=="classic",o=t==="engine"?"engine":t==="living"?"living":t==="gl"?"enhanced":"classic";document.querySelectorAll("#rend [data-r]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.r===o))),document.querySelectorAll("#qual [data-q]").forEach(r=>{r.setAttribute("aria-pressed",String(r.dataset.q===String(this.quality.mode))),r.disabled=!s}),C("#gfx-note").textContent=this.rendererNote||(s?`${t==="engine"?"MORPH Engine (3D)":t==="living"?"Living matter (v3)":"WebGL 2 (v2)"} · ${(t==="engine"?ft:t==="living"?is:ut)[this.quality.level].name}${t==="engine"&&this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}${this.quality.mode==="auto"?" (auto)":""}${this.quality.thermal?" · sustained-load hold":""}`:"Canvas 2D (v1 look)");const n="serviceWorker"in navigator?navigator.serviceWorker.controller?"Available offline.":"Offline cache not active yet.":"Offline mode not supported here.";C("#about").textContent=`v8.2.15-rc.2 · seed ${this.engine.seed} · ${n}`}async runSustained(e={}){if(this.bench||this.renderer.kind!=="engine"||this.replay)return"";const t=e.rounds??5,i=e.perSceneMs??6e4;await this.autosave(),this.closeSheets();const s=this.renderer,o={engine:this.engine,playing:this.playing,speedIdx:this.speedIdx,mode:this.quality.mode},n=this.bench={rec:null,work:null,stop:!1},r=C("#bench-ov"),c=r.querySelector("p"),l=c?.textContent??"";c&&(c.textContent="Sustained run"),r.classList.add("on"),C("#bench-stop").onclick=()=>{n.stop=!0};const f=A=>new Promise(T=>setTimeout(T,A));let d=null,u="not supported";const v=navigator.wakeLock,g=async()=>{if(v)try{d=await v.request("screen"),u="on"}catch{u="refused"}};await g();let b=0,p=0,x=0;const y=()=>{document.visibilityState==="hidden"?p=performance.now():(p&&(b+=performance.now()-p),p=0,g())},R=()=>{x++};document.addEventListener("visibilitychange",y),s.canvas.addEventListener("webglcontextlost",R);const w={v:"8.2.15-rc.2",started:new Date().toISOString(),done:!1,stopped:!1,rounds:t,perSceneMs:i,fx:s.fx8,mesh:s.forceDensity===1?"Light":"Fine",ua:navigator.userAgent,wake:u,lost:0,cells:[],saved:""},_=()=>{w.saved=new Date().toISOString(),w.wake=u,w.lost=x;try{localStorage.setItem(Qs,JSON.stringify(w))}catch{}};_(),this.quality.setMode("auto",performance.now());const M=performance.now();try{e:for(let A=1;A<=t;A++)for(const T of Xe){if(n.stop)break e;const E=Math.ceil(((t-A)*Xe.length+Xe.length-Xe.indexOf(T))*i/6e4);C("#bench-msg").textContent=`Round ${A}/${t} · ${T.name} · about ${E} min left`,this.engine=new lt(T.id,1);for(let V=0;V<300;V++)this.engine.tick();s.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.playing=!0,this.speedIdx=rt.indexOf(1);const F=this.quality.changeCount,S=b;await f(1e3),n.rec=[],n.work=[];const B=performance.now()+i-1e3;for(;performance.now()<B&&!n.stop;)await f(250);const k=n.rec.slice(1),O=n.work.slice(1);n.rec=n.work=null;const D=k.reduce((V,$)=>V+$,0),j=k.slice().sort((V,$)=>V-$);w.cells.push({round:A,id:T.id,name:T.name,fps:k.length?k.length*1e3/D:0,p95:j[Math.floor(j.length*.95)]??0,work:O.length?O.reduce((V,$)=>V+$,0)/O.length:0,level:`${ft[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`,steps:this.quality.changeCount-F,hold:this.quality.thermal,hidden:b>S||!!p}),_()}w.done=!n.stop,w.stopped=n.stop,_()}finally{document.removeEventListener("visibilitychange",y),s.canvas.removeEventListener("webglcontextlost",R),d&&d.release().catch(()=>{}),this.engine=o.engine,this.quality.setMode(o.mode,performance.now()),this.playing=o.playing,this.speedIdx=o.speedIdx,s.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.bench=null,c&&(c.textContent=l),r.classList.remove("on"),this.syncControls(),this.syncMenu()}const L=ei(w,(performance.now()-M)/6e4);return C("#bench-out").textContent=L,this.openSheet("bench-sheet"),L}startTouchTest(){this.closeSheets(),this.tt={taps:[],cur:null,prevTool:this.tool,t0:performance.now(),frames:0},this.tool="draw",this.syncControls(),this.toast(`Touch test: tap the plate ${Js} times with one finger, about a second apart`,"ok",5e3)}touchFrame(e){const t=this.tt;if(!t)return;t.frames++;const i=t.cur;i&&(i.visArmed&&Number.isNaN(i.vis)&&(i.vis=e-i.down),i.matArmed&&Number.isNaN(i.mat)&&(i.mat=e-i.down),!Number.isNaN(i.vis)&&!Number.isNaN(i.mat)?(t.taps.push(i),t.cur=null):e-i.down>1500&&(t.cur=null)),t.taps.length>=Js&&this.finishTouchTest(e)}finishTouchTest(e){const t=this.tt;if(!t)return;this.tt=null,this.tool=t.prevTool,this.syncControls();const i=t.frames/Math.max(.001,(e-t.t0)/1e3),s={v:"8.2.15-rc.2",at:new Date().toISOString(),ua:navigator.userAgent,scene:Ne(this.engine.experimentId).name,quality:`${this.quality.mode==="auto"?"Auto":"fixed"} ${ft[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`,fx:this.renderer.kind==="engine"?this.renderer.fx8:0,mesh:this.renderer.kind==="engine"&&this.renderer.forceDensity===1?"Light":"Fine",fps:i,vis:t.taps.map(o=>o.vis),mat:t.taps.map(o=>o.mat)};try{localStorage.setItem(Zs,JSON.stringify(s))}catch{}this.showTouch(s)}showTouch(e){const t=(o,n)=>{const r=[...o].sort((c,l)=>c-l);return r[Math.min(r.length-1,Math.floor(n*r.length))]??NaN},i=o=>`p50 ${t(o,.5).toFixed(0)} ms, p95 ${t(o,.95).toFixed(0)} ms, max ${Math.max(...o).toFixed(0)} ms; ${o.filter(n=>n>=100).length} of ${o.length} at 100 ms or more`,s=[`MORPH v${e.v} touch test ${e.at.slice(0,16).replace("T"," ")} UTC`,`Device: ${e.ua.replace(/^Mozilla\/5\.0 /,"")}`,`${e.scene}, ${e.quality}, v8 effects ${e.fx}, surface mesh ${e.mesh}; ${e.vis.length} taps; ${e.fps.toFixed(1)} fps during the test`,`First visual response (the dent under the finger): ${i(e.vis)}`,`Matter appears (placed by the simulation):        ${i(e.mat)}`,"Each time runs from the touch event to the start of the display refresh that shows it; the display may add up to one more refresh (about 17 ms) that the page cannot see.",`Matter waits up to ${ti} ms after a finger lands so that a two-finger pinch never leaves a dab; lifting the finger sooner places it at once.`,`Per tap, visual / matter ms: ${e.vis.map((o,n)=>`${o.toFixed(0)}/${e.mat[n].toFixed(0)}`).join(" ")}`].join(`
`);return C("#bench-out").textContent=s,this.openSheet("bench-sheet"),s}showLastTouch(){try{const t=localStorage.getItem(Zs);if(t)return this.closeSheets(),this.showTouch(JSON.parse(t))}catch{}this.closeSheets();const e="No touch test has been saved on this device yet.";return C("#bench-out").textContent=e,this.openSheet("bench-sheet"),e}showLastSustained(){let e="No sustained run has been saved on this device yet.";try{const t=localStorage.getItem(Qs);t&&(e=ei(JSON.parse(t)))}catch{e="The saved sustained run could not be read."}return this.closeSheets(),C("#bench-out").textContent=e,this.openSheet("bench-sheet"),e}async updateBuild(){const e=C("#upd-btn");if(e.disabled||this.bench)return;const t="serviceWorker"in navigator?navigator.serviceWorker:null,i=t?await t.getRegistration("./").catch(()=>{}):void 0,s=e.textContent;e.disabled=!0,e.textContent="Checking for a newer build…";try{if(await this.autosave(),!t||!i){location.reload();return}const o=await i.update().then(()=>!0,()=>!1);(i.installing||i.waiting)&&(e.textContent="Getting the newer build…",await new Promise(f=>{const d=setTimeout(f,3e4);t.addEventListener("controllerchange",()=>{clearTimeout(d),f()},{once:!0})}));const r=document.querySelector('script[type="module"][src*="assets/index-"]')?.src.split("/").pop()??"",c=await fetch("./index.html",{cache:"no-store"}).then(f=>f.ok?f.text():"").catch(()=>""),l=/assets\/(index-[^"']+\.js)/.exec(c)?.[1]??"";if(l&&r&&l!==r){e.textContent="Reloading…",location.reload();return}o?this.toast("Already on the latest build (v8.2.15-rc.2).","ok",3200):this.toast("Couldn't check for a newer build just now (offline?). Still on v8.2.15-rc.2.","err",3600)}finally{e.disabled=!1,e.textContent=s}}toast(e,t="",i=2600){const s=C("#toast");s.textContent=e,s.className=`toast show ${t}`,clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>s.classList.remove("show"),i)}loadExperiment(e,t){this.replay=null,C("#replay-banner").classList.remove("on"),this.engine.reset(e,t),this.renderer.snap?.(),this.acc=0,this.dirty=!0,this.syncControls(),this.toast(Ne(e).hint,"",3600)}currentSaveBytes(){const e=this.engine;return ia(ta(Ne(e.experimentId).name,e.experimentId,e.seed,e.world,e.base,e.log))}async autosave(){if(!(!this.dirty||this.replay||this.bench)){this.dirty=!1;try{const e=await this.currentSaveBytes();await js({id:"autosave",name:"Autosave",createdAt:new Date().toISOString(),experimentId:this.engine.experimentId,tick:this.engine.world.tick,bytes:e})}catch(e){this.dirty=!0,console.warn("autosave failed",e)}}}async saveSlot(){try{const e=await this.currentSaveBytes(),t=`slot-${Date.now()}`,i=Ne(this.engine.experimentId);await js({id:t,name:i.name,createdAt:new Date().toISOString(),experimentId:i.id,tick:this.engine.world.tick,bytes:e}),Uo(),this.toast(`Saved ${i.name} at tick ${this.engine.world.tick}`,"ok"),await this.refreshSlots()}catch(e){this.toast(`Save failed: ${e.message}`,"err",4e3)}}async loadSlot(e,t=!1){try{const i=await No(e);if(!i)throw new Error("Save not found");const s=await aa(i.bytes);return Ne(s.experimentId),this.engine=lt.fromWorlds(s.experimentId,s.seed,s.current,s.base,s.log),this.renderer.snap?.(),this.replay=null,this.acc=0,this.syncControls(),t||(this.toast(`Loaded ${s.name} · tick ${s.current.tick}`,"ok"),this.closeSheets()),!0}catch(i){return t||this.toast(`Could not load: ${i.message}`,"err",4e3),!1}}async refreshSlots(){const e=C("#slots");let t=[];try{t=await Bo()}catch{e.innerHTML='<p class="muted">Storage is unavailable in this browser mode.</p>';return}e.innerHTML=t.length?"":'<p class="muted">No saves yet.</p>';for(const i of t){const s=new Date(i.createdAt).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),o=re(`<div class="slot" data-slot="${i.id}"><div class="meta"><div class="n"></div><div class="s"></div></div>
        <button class="btn" data-act="load">Load</button>${i.id==="autosave"?"":'<button class="btn del" data-act="del" aria-label="Delete save">✕</button>'}</div>`);C(".n",o).textContent=i.name,C(".s",o).textContent=`${s} · tick ${i.tick} · ${(i.size/1024).toFixed(0)} KB`,o.addEventListener("click",async n=>{const r=n.target.closest("[data-act]");r&&(r.dataset.act==="load"?await this.loadSlot(i.id):(await Po(i.id),await this.refreshSlots()))}),e.append(o)}}startReplay(){this.engine.flush();const e=this.engine;if(e.world.tick===e.base.tick){this.toast("Nothing to replay yet.");return}const t=Ot(e.base);for(fi(t,e.base),this.replay={world:t,log:e.log.slice(),li:0,target:e.world.tick,expectHash:e.hash()};this.replay.li<this.replay.log.length&&this.replay.log[this.replay.li].t<t.tick;)this.replay.li++;C("#replay-banner").classList.add("on")}advanceReplay(e){const t=this.replay;if(t){for(let i=0;i<e&&t.world.tick<t.target;i++){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)Mt(t.world,t.log[t.li++]);rs(t.world)}if(C("#replay-banner").textContent=`Replaying ${t.world.tick} / ${t.target}`,t.world.tick>=t.target){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)Mt(t.world,t.log[t.li++]);const i=kt(t.world),s=i===t.expectHash;this.replay=null,C("#replay-banner").classList.remove("on"),window.__morphLastReplay={ok:s,got:i,expected:t.expectHash,tick:t.target},this.toast(s?`Replay matched exactly (hash ${i})`:`Replay mismatch: ${i} ≠ ${t.expectHash}`,s?"ok":"err",4200)}}}bindCanvas(e){const t=n=>{const r=e.getBoundingClientRect();return{x:n.clientX-r.left,y:n.clientY-r.top}},i=()=>{const n=[...this.touches.values()],r=n[0],c=n[1];return{cx:(r.x+c.x)/2,cy:(r.y+c.y)/2,d:Math.max(8,Math.hypot(r.x-c.x,r.y-c.y))}},s=n=>{const r=this.pendingStroke;!r||r.id!==n||(clearTimeout(r.timer),this.pendingStroke=null,!(this.replay||this.gestureLock)&&(this.strokeCount++,this.pointers.set(n,r.c),this.brushAt(r.c.x,r.c.y,0,0)))};e.addEventListener("pointerdown",n=>{if(n.preventDefault(),e.setPointerCapture(n.pointerId),this.touches.set(n.pointerId,t(n)),this.touches.size>=2){this.pendingStroke&&clearTimeout(this.pendingStroke.timer),this.pendingStroke=null,this.pointers.clear(),this.gestureLock=!0,this.tt&&(this.tt.cur=null),this.renderer.setTouch(0,0,!1),this.gesture=i();return}if(this.replay||this.gestureLock)return;const r=t(n),c=this.renderer.view.toCell(r.x,r.y);if(!c)return;const l=this.renderer.view.toGrid(r.x,r.y);if(this.renderer.setTouch(l.x,l.y,!0),this.noteInput(n),this.tt&&(this.tt.cur={down:n.timeStamp||performance.now(),visArmed:!1,vis:NaN,matQueued:!1,matArmed:!1,mat:NaN}),n.pointerType!=="touch"){this.strokeCount++,this.pointers.set(n.pointerId,c),this.brushAt(c.x,c.y,0,0);return}const f=n.pointerId;this.pendingStroke={id:f,c,timer:window.setTimeout(()=>s(f),ti)}}),e.addEventListener("pointermove",n=>{if(this.touches.has(n.pointerId)&&this.touches.set(n.pointerId,t(n)),this.gesture&&this.touches.size>=2){n.preventDefault();const p=i(),x=this.renderer.view.camera,y=this.renderer.view.toGrid(this.gesture.cx,this.gesture.cy);x.zoomAt(p.d/this.gesture.d,y.x,y.y,!0);const R=this.renderer.view.rect.scale;x.pan((p.cx-this.gesture.cx)/R,(p.cy-this.gesture.cy)/R,!0),this.gesture=p;return}if(this.pendingStroke?.id===n.pointerId){const p=t(n),x=this.renderer.view.toCell(p.x,p.y),y=this.pendingStroke.c;x&&(x.x!==y.x||x.y!==y.y)&&s(n.pointerId)}const r=this.pointers.get(n.pointerId);if(!r||this.replay)return;n.preventDefault();const c=t(n),l=this.renderer.view.toGrid(c.x,c.y);this.renderer.setTouch(l.x,l.y,!0),this.noteInput(n);const f=this.renderer.view.toCell(c.x,c.y);if(!f)return;const d=f.x-r.x,u=f.y-r.y,v=Math.max(Math.abs(d),Math.abs(u));if(v===0)return;const g=Math.max(1,Math.floor(this.brush/2)),b=Math.ceil(v/g);for(let p=1;p<=b;p++)this.brushAt(Math.round(r.x+d*p/b),Math.round(r.y+u*p/b),d,u);this.pointers.set(n.pointerId,f)});const o=n=>{n.type==="pointerup"?s(n.pointerId):this.pendingStroke?.id===n.pointerId&&(clearTimeout(this.pendingStroke.timer),this.pendingStroke=null),this.pointers.delete(n.pointerId),this.touches.delete(n.pointerId),this.touches.size<2&&(this.gesture=null),this.touches.size===0&&(this.gestureLock=!1),this.pointers.size===0&&this.renderer.setTouch(0,0,!1)};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("wheel",n=>{n.preventDefault();const r=e.getBoundingClientRect(),c=this.renderer.view.toGrid(n.clientX-r.left,n.clientY-r.top);this.renderer.view.camera.zoomAt(Math.exp(-n.deltaY*.0015),c.x,c.y)},{passive:!1}),document.addEventListener("gesturestart",n=>n.preventDefault())}brushAt(e,t,i,s){if(this.tool==="push"&&i===0&&s===0)return;const o=this.mat===m.CRYSTAL?this.strokeCount&3:this.mat===m.REPLICATOR?2:0;this.engine.queue({k:"brush",tool:this.tool,mat:this.tool==="draw"?this.mat:void 0,gene:o,x:e,y:t,r:this.brush-1,dx:Math.sign(i),dy:Math.sign(s)}),this.dirty=!0,this.tt?.cur&&(this.tt.cur.matQueued=!0)}onResize(){const e=window.visualViewport,t=Math.round(e?.width??window.innerWidth),i=Math.round(e?.height??window.innerHeight),s=C(".hud-top").getBoundingClientRect().bottom-4,o=C("#dock").getBoundingClientRect(),n=Math.min(window.devicePixelRatio||1,3);if(this.immersive)this.renderer.resize(t,i,n,0,0);else if(o.top<i/2){const r=C("#safe-probe").getBoundingClientRect();this.renderer.resize(t,i,n,Math.max(0,s),r.height+4,Math.max(0,t-o.left+2),r.width)}else this.renderer.resize(t,i,n,Math.max(0,s),Math.max(0,i-o.top+2))}start(){const e=t=>t.addEventListener("scroll",()=>{(t.scrollTop||t.scrollLeft)&&t.scrollTo(0,0)},{passive:!0});e(document.documentElement),e(document.body),e(this.root),window.addEventListener("scroll",()=>{(window.scrollX||window.scrollY)&&window.scrollTo(0,0)},{passive:!0}),requestAnimationFrame(this.frame)}async runBenchmark(e={}){var A,T,E,F;if(this.bench||this.renderer.kind!=="engine"||this.replay)return"";const t=e.settle??1500,i=e.measure??6e3,s=Xe.filter(S=>!e.scenes||e.scenes.includes(S.id));await this.autosave(),this.closeSheets();const o=this.renderer,n={engine:this.engine,playing:this.playing,speedIdx:this.speedIdx,mode:this.quality.mode,v7:o.v7,fx8:o.fx8,mesh:o.forceDensity,ebrArmed:o.ebrArmed},r=o.forceDensity===1?"Light":"Fine",c=o.fx8||os,l=this.bench={rec:null,work:null,stop:!1},f=C("#bench-ov");f.classList.add("on"),C("#bench-stop").onclick=()=>{l.stop=!0};const d=S=>new Promise(B=>setTimeout(B,S)),u=e.soup?[{label:"full frame",v7:!0,fx:c,auto:!1,mesh:"light"},{label:"no cache redraw",v7:!0,fx:c,auto:!1,mesh:"light",skip:["cache"]},{label:"no sim, no cache",v7:!0,fx:c,auto:!1,mesh:"light",paused:!0,skip:["cache"]},{label:"half res",v7:!0,fx:c,auto:!1,mesh:"light",scale:.5},{label:"no surface",v7:!0,fx:c,auto:!1,mesh:"light",skip:["surface"]},{label:"flat living",v7:!0,fx:c,auto:!1,mesh:"light",dbg:1},{label:"no cell pattern",v7:!0,fx:c,auto:!1,mesh:"light",dbg:4},{label:"no membrane",v7:!0,fx:c,auto:!1,mesh:"light",skip:["shell"]},{label:"flat plate",v7:!0,fx:c,auto:!1,mesh:"light",dbg:2}]:e.profile?[{label:"full frame",v7:!0,fx:c,auto:!1,mesh:"light"},{label:"flat living",v7:!0,fx:c,auto:!1,mesh:"light",dbg:1},{label:"no cell pattern",v7:!0,fx:c,auto:!1,mesh:"light",dbg:4},{label:"flat plate",v7:!0,fx:c,auto:!1,mesh:"light",dbg:2},{label:"half res",v7:!0,fx:c,auto:!1,mesh:"light",scale:.5},{label:"no surface",v7:!0,fx:c,auto:!1,skip:["surface"],mesh:"light"}]:e.effects?[{label:"v7 High",v7:!0,fx:0,auto:!1},{label:"v8 High",v7:!0,fx:c,auto:!1},{label:"v7 Auto",v7:!0,fx:0,auto:!0,live:!0},{label:"v8 Auto",v7:!0,fx:c,auto:!0,live:!0},{label:"v8 flat plate",v7:!0,fx:c,auto:!1,dbg:2}]:[{label:"v7 High",v7:!0,fx:0,auto:!1},{label:"v8 High",v7:!0,fx:c,auto:!1},{label:"v8 Auto",v7:!0,fx:c,auto:!0}],v=[],g=e.effects||e.profile?["ebr","shed8"].filter(S=>!o.off7.has(S)):[];for(const S of g)o.off7.add(S);const b=e.effects||e.profile?2:1;let p=[];const x=e.effects||e.profile,y=s.length*(u.length*b+(x?1:0));let R=0;try{for(const[S,B]of s.entries()){const k={id:B.id,name:B.name,fps:[],p95:[],work:[],settled:"",reps:u.map(()=>[]),phases:[]};v.push(k);const O=u.map((V,$)=>$),D=e.effects||e.profile?[...O,...O.slice().reverse()]:S%2===0?[0,1,2]:[1,0,2],j=(x?[-1]:[]).concat(D);for(const V of j){const $=V===-1,be=$?D[0]:V,se=u[be];if(l.stop)break;R++,C("#bench-msg").textContent=`${R}/${y} · ${B.name} · ${$?"warm-up":se.label}`,o.v7=se.v7,o.fx8=se.fx,this.engine=new lt(B.id,1);for(let P=0;P<300;P++)this.engine.tick();if(o.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.playing=!se.paused,this.speedIdx=rt.indexOf(1),this.quality.setMode(se.auto?"auto":2,performance.now()),this.quality.forceScale=se.scale,o.forceDensity=se.mesh?se.mesh==="light"?1:void 0:n.mesh,o.dbg8=se.dbg??0,se.live){for(const P of g)o.off7.delete(P);o.ebrArmed=!1}else for(const P of g)o.off7.add(P);p=(se.skip??[]).filter(P=>!o.skip.has(P));for(const P of p)o.skip.add(P);se.auto&&(this.quality.level=2);let Be=0,Se=!1;if(se.auto&&!$){const P=performance.now();let G=this.quality.changeCount,Q=P;for(await d(t*2),this.quality.changeCount!==G&&(G=this.quality.changeCount,Q=performance.now());!l.stop;){const he=performance.now();if(this.quality.changeCount!==G&&(G=this.quality.changeCount,Q=he),he-Q>=Io&&this.quality.held>=2)break;if(he-P>=Vo){Se=!0;break}await d(100)}Be=(Se?performance.now():Q)-P}else await d(se.auto?t*2:t);l.rec=[],l.work=[];const qe=this.quality.changeCount;await d($?Math.min(i,2e3):i);for(const P of p)o.skip.delete(P);if(p=[],$){l.rec=l.work=null,this.quality.forceScale=void 0;continue}const I=l.rec.slice(1),U=l.work.slice(1);l.rec=l.work=null;const X=I.reduce((P,G)=>P+G,0),q=I.slice().sort((P,G)=>P-G);if(k.fps[be]=I.length?I.length*1e3/X:0,k.p95[be]=q[Math.floor(q.length*.95)]??0,k.work[be]=U.length?U.reduce((P,G)=>P+G,0)/U.length:0,k.reps[be].push({fps:k.fps[be],p95:k.p95[be],work:k.work[be]}),this.quality.forceScale=void 0,se.auto){k.settled=`${ft[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`;const P=this.quality.changeCount-qe,G=(A=k.stepsBy??(k.stepsBy={}))[T=se.label]??(A[T]=[]);G.push(P);const Q=(E=k.settleBy??(k.settleBy={}))[F=se.label]??(E[F]=[]);Q.push(Se?"not settled in 20 s":`${(Be/1e3).toFixed(1)} s`),(k.settledBy??(k.settledBy={}))[se.label]=`${k.settled}, settled after ${Q.join(" / ")} (steps while measuring ${G.join("+")})`}}}}finally{this.engine=n.engine,o.v7=n.v7,o.fx8=n.fx8,o.forceDensity=n.mesh,o.dbg8=0,o.profile=!1,o.phaseSum=null;for(const S of p)o.skip.delete(S);for(const S of g)o.off7.delete(S);o.ebrArmed=n.ebrArmed,this.quality.forceScale=void 0,this.quality.setMode(n.mode,performance.now()),this.playing=n.playing,this.speedIdx=n.speedIdx,o.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.bench=null,f.classList.remove("on"),this.syncControls(),this.syncMenu()}const w=S=>S===void 0||S<=0?"  n/a":S.toFixed(1).padStart(5),_=[`MORPH v8.2.15-rc.2 benchmark ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC${l.stop?" (stopped early)":""}`,`Device: ${navigator.userAgent.replace(/^Mozilla\/5\.0 /,"").slice(0,110)}`,`Screen ${screen.width}x${screen.height} @${devicePixelRatio}x, sim 1x, ${i/1e3} s per run`,`v8 effects ${c} (${ze.map(S=>`${S.name} ${Math.round(o.s8[S.idx]*100)}%`).join(", ")}); surface mesh ${e.profile?"Light":r}`],M=v.filter(S=>u.every((B,k)=>S.fps[k]!==void 0));if(e.profile){_[0]=_[0].replace(" benchmark "," frame profile ");const S=(D,j)=>D.length?D.reduce((V,$)=>V+$[j],0)/D.length:-1,B=D=>D.length>1?Math.abs(D[0].fps-D[D.length-1].fps)/2:0;for(const D of v)u.forEach((j,V)=>{D.reps[V].length&&(D.fps[V]=S(D.reps[V],"fps"),D.p95[V]=S(D.reps[V],"p95"),D.work[V]=S(D.reps[V],"work"))});_.push("All eight effects, fixed High, busy-frame resolution drop and effect shedding held off; one uncounted warm-up per scene, then each run twice (mirrored)."),e.soup&&(_[0]=_[0].replace(" frame profile "," Replicator Soup profile ")),_.push(e.soup?"Each column takes one part away (no cache redraw keeps the surface cache as it is; no sim, no cache also runs no simulation ticks, so nothing changes or uploads; half res draws a quarter of the pixels; no surface skips the matter surface; flat living, no cell pattern and flat plate are test-only shading; no membrane skips the membrane layer). Per cell: fps ± half the difference of the two runs (CPU ms per frame);":"Each column simplifies or removes one part of the frame (flat living, no cell pattern and flat plate are test-only shading; half res draws a quarter of the pixels). Per cell: fps ± half the difference of the two runs (CPU ms per frame);"),_.push("below each scene, the ms per frame that taking the part away saved (its cost):"),_.push(`Scene               ${u.map(D=>D.label.padEnd(17)).join("| ")}`);const k=D=>D>0?D.toFixed(1):"n/a";for(const D of v){_.push(`${D.name.padEnd(19)} ${u.map((V,$)=>(D.reps[$].length?`${k(D.fps[$])}±${B(D.reps[$]).toFixed(1)} (${k(D.work[$])})`:"n/a").padEnd(17)).join("| ")}`);const j=D.fps[0]>0?1e3/D.fps[0]:NaN;_.push(`${"  saves ms".padEnd(19)} ${u.map((V,$)=>($===0?`${k(j)} ms frame`:D.fps[$]>0?(j-1e3/D.fps[$]).toFixed(1):"n/a").padEnd(17)).join("| ")}`)}const O=_.join(`
`);return C("#bench-out").textContent=O,this.openSheet("bench-sheet"),O}if(e.effects){_[0]=_[0].replace(" benchmark "," v8 effects benchmark ");const S=(D,j)=>D.length?D.reduce((V,$)=>V+$[j],0)/D.length:-1,B=D=>D.length>1?Math.abs(D[0].fps-D[D.length-1].fps)/2:0;for(const D of v)u.forEach((j,V)=>{D.reps[V].length&&(D.fps[V]=S(D.reps[V],"fps"),D.p95[V]=S(D.reps[V],"p95"),D.work[V]=S(D.reps[V],"work"))});_.push("High columns: fixed High, busy-frame resolution drop and effect shedding held off (cost). Auto columns: as in normal use (auto quality, resolution drop and shedding armed), measured once Auto has held one level for 3 s (at most 20 s). v8 flat plate is test-only shading. One uncounted warm-up per scene, then each run twice (A..E then E..A). v7 columns draw exactly the v7 frame."),_.push("Per cell: fps ± half the difference of the two runs (p95 frame ms, CPU ms per frame):"),_.push(`Scene               ${u.map(D=>D.label.padEnd(21)).join("| ")}`);const k=D=>D>0?D.toFixed(1):"n/a";for(const D of v)_.push(`${D.name.padEnd(19)} ${u.map((j,V)=>(D.reps[V].length?`${k(D.fps[V])}±${B(D.reps[V]).toFixed(1)} (${Math.round(D.p95[V])}, ${k(D.work[V])})`:"n/a").padEnd(21)).join("| ")}`);if(M.length){const D=j=>M.reduce((V,$)=>V+$.fps[j],0)/M.length;_.push(`Average fps: ${u.map((j,V)=>`${j.label} ${D(V).toFixed(1)}`).join(", ")}`)}u.some(D=>D.live)&&_.push(`Auto settled at: ${v.map(D=>`${D.name} ${u.filter(j=>j.live).map(j=>`${j.label.split(" ")[0]} ${D.settledBy?.[j.label]??"n/a"}`).join(" / ")}`).join("; ")}`);const O=_.join(`
`);return C("#bench-out").textContent=O,this.openSheet("bench-sheet"),O}_.push("Scene               v7 High fps (p95 ms) | v8 High fps (p95 ms) | v8 Auto fps, settles at");for(const S of v)_.push(`${S.name.padEnd(19)} ${w(S.fps[0])} (${w(S.p95[0])})       | ${w(S.fps[1])} (${w(S.p95[1])})       | ${w(S.fps[2])}  ${S.settled}`);if(M.length){const S=B=>M.reduce((k,O)=>k+O.fps[B],0)/M.length;_.push(`Average fps: v7 High ${S(0).toFixed(1)}, v8 High ${S(1).toFixed(1)}, v8 Auto ${S(2).toFixed(1)}`)}const L=_.join(`
`);return C("#bench-out").textContent=L,this.openSheet("bench-sheet"),L}debug(){const e=this.engine.world,t=this.frameTimes.slice().sort((i,s)=>i-s);return{experiment:this.engine.experimentId,tick:e.tick,hash:this.engine.hash(),playing:this.playing,tool:this.tool,mat:this.mat,logLength:this.engine.log.length,counts:Object.fromEntries([1,2,3,4,5,6].map(i=>[ds[i],Zi(e,i)])),fps:this.fps,stepMs:this.stepMs,drawMs:this.drawMs,frameP50:t[Math.floor(t.length*.5)]??0,frameP95:t[Math.floor(t.length*.95)]??0,rect:this.renderer.view.rect,zoom:this.renderer.view.camera.zoom,render:this.renderer.stats(),replaying:!!this.replay,swControlled:!!navigator.serviceWorker?.controller}}}async function Xo(){const a=new Yo(document.getElementById("app"));window.__morph=a,await a.loadSlot("autosave",!0)?a.toast(`Resumed ${Ne(a.engine.experimentId).name} at tick ${a.engine.world.tick}`):a.toast(Ne(a.engine.experimentId).hint,"",3600),a.start(),new URLSearchParams(location.search).has("debug")&&Ni(()=>import("./debug-kYvli51P.js"),[],import.meta.url).then(t=>t.installDebug(a));try{sessionStorage.removeItem("morph.v7.bridge")}catch{}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(t=>console.warn("SW registration failed",t))}Xo();window.__morphReplayLog=ui;window.__morphHash=kt;function ni(a){return a==="engine"||a==="v4"||a==="v5"||a==="v6"||a==="v7"?"engine":a==="living"||a==="v3"?"living":a==="enhanced"||a==="gl"||a==="v2"?"enhanced":a==="classic"?"classic":null}export{Xe as E,Ri as G,ft as a};
