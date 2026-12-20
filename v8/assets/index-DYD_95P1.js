var yi=Object.defineProperty;var wi=(a,e,s)=>e in a?yi(a,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):a[e]=s;var l=(a,e,s)=>wi(a,typeof e!="symbol"?e+"":e,s);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))i(t);new MutationObserver(t=>{for(const o of t)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function s(t){const o={};return t.integrity&&(o.integrity=t.integrity),t.referrerPolicy&&(o.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?o.credentials="include":t.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(t){if(t.ep)return;t.ep=!0;const o=s(t);fetch(t.href,o)}})();const Ei="modulepreload",_i=function(a,e){return new URL(a,e).href},ls={},Ai=function(e,s,i){let t=Promise.resolve();if(s&&s.length>0){let r=function(f){return Promise.all(f.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const n=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),h=c?.nonce||c?.getAttribute("nonce");t=r(s.map(f=>{if(f=_i(f,i),f in ls)return;ls[f]=!0;const u=f.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(!!i)for(let x=n.length-1;x>=0;x--){const p=n[x];if(p.href===f&&(!u||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${d}`))return;const b=document.createElement("link");if(b.rel=u?"stylesheet":Ei,u||(b.as="script"),b.crossOrigin="",b.href=f,h&&b.setAttribute("nonce",h),document.head.appendChild(b),u)return new Promise((x,p)=>{b.addEventListener("load",x),b.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${f}`)))})}))}function o(r){const n=new Event("vite:preloadError",{cancelable:!0});if(n.payload=r,window.dispatchEvent(n),!n.defaultPrevented)throw r}return t.then(r=>{for(const n of r||[])n.status==="rejected"&&o(n.reason);return e().catch(o)})},m={EMPTY:0,WALL:1,FEED:2,CRYSTAL:3,MESH:4,REPLICATOR:5,HEATER:6},hs={0:"Empty",1:"Wall",2:"Feed",3:"Crystal",4:"Mesh",5:"Replicator",6:"Heater"},We={CRYSTAL_MELT:.72,CRYSTAL_GROW_MAX:.55,MESH_BURN:.8,MESH_REPAIR_MAX:.6,REPL_KILL_BASE:.45,REPL_KILL_STEP:.12},yt=a=>a&7,Et=a=>a>>3&3,at=a=>a>>5&7,Ti=a=>50+at(a)*25,Ri=a=>500+at(a)*60,Mi=a=>We.REPL_KILL_BASE+Et(a)*We.REPL_KILL_STEP,Te=[1,1,0,-1,-1,-1,0,1],Re=[0,1,1,1,0,-1,-1,-1],Qs=[[0,2,4,6],[1,3,5,7],[0,1,3,4,5,7],[0,1,2,3,4,5,6,7]];function ki(a){const e=new Uint32Array(4);let s=a>>>0;for(let i=0;i<4;i++){s=s+2654435769>>>0;let t=s;t=Math.imul(t^t>>>16,2246822507)>>>0,t=Math.imul(t^t>>>13,3266489909)>>>0,e[i]=(t^t>>>16)>>>0}return(e[0]|e[1]|e[2]|e[3])===0&&(e[0]=1),e}function is(a){const e=Math.imul(fs(Math.imul(a[1],5),7),9)>>>0,s=a[1]<<9;return a[2]^=a[0],a[3]^=a[1],a[1]^=a[2],a[0]^=a[3],a[2]^=s,a[3]=fs(a[3],11),e}function fs(a,e){return(a<<e|a>>>32-e)>>>0}function ye(a,e){return(is(a)>>>16)*e>>>16}function je(a,e){return is(a)>>>16<e}function wt(a,e){if(e.k==="param"){Si(a,e.key,e.value);return}const s=Math.max(0,Math.min(8,e.r|0)),i=s*s+s,t=e.x|0,o=e.y|0;for(let r=-s;r<=s;r++)for(let n=-s;n<=s;n++){if(n*n+r*r>i)continue;const c=t+n,h=o+r;c<0||h<0||c>=a.w||h>=a.h||Fi(a,e,h*a.w+c)}}function Si(a,e,s){const i=a.params;e==="gx"||e==="gy"?i[e]=s>0?1:s<0?-1:0:e==="mutation"?i.mutation=Math.max(0,Math.min(1e3,Math.round(s))):e==="ambient"&&(i.ambient=Math.max(0,Math.min(1,Math.fround(s))))}function us(a,e){a.type[e]=m.EMPTY,a.energy[e]=0,a.gene[e]=0,a.age[e]=0}function Ae(a,e,s,i=0){a.type[e]=s,a.gene[e]=i&255,a.age[e]=0,a.energy[e]=s===m.MESH?60:s===m.REPLICATOR?40:0,a.blue[e]=s===m.MESH?m.MESH:0}function Fi(a,e,s){switch(e.tool){case"draw":{const i=e.mat??m.FEED,t=a.type[s];i===m.FEED?t===m.EMPTY&&je(a.rng,32768)&&Ae(a,s,i):(t===m.EMPTY||t===m.FEED||i===m.WALL||i===m.HEATER)&&Ae(a,s,i,e.gene??0);break}case"erase":us(a,s),a.blue[s]=0;break;case"cut":a.type[s]!==m.WALL&&a.type[s]!==m.HEATER&&us(a,s);break;case"heat":a.temp[s]=Math.min(1,a.temp[s]+.35);break;case"cool":a.temp[s]=Math.max(0,a.temp[s]-.35);break;case"push":{const i=Math.sign(e.dx??0),t=Math.sign(e.dy??0);a.fx[s]=i*6,a.fy[s]=t*6;break}}}const Li=.2,Ci=.0015,Di=40,Bi=220,ds=30;function as(a){Ni(a),Ui(a),Pi(a),a.tick++}function Ni(a){const{w:e,h:s,temp:i,tempB:t,type:o}=a,r=a.params.ambient;for(let n=0;n<s;n++){const c=n*e;for(let h=0;h<e;h++){const f=c+h;if(o[f]===m.HEATER){t[f]=1;continue}const u=i[f],d=h>0?i[f-1]:u,v=h<e-1?i[f+1]:u,b=n>0?i[f-e]:u,x=n<s-1?i[f+e]:u;let p=u+Li*((d+v+b+x)*.25-u);p+=Ci*(r-p),t[f]=p<0?0:p>1?1:p}}a.temp.set(t)}function Pi(a){const{fx:e,fy:s,n:i}=a;for(let t=0;t<i;t++){const o=e[t];o!==0&&(e[t]=o>0?o-1:o+1);const r=s[t];r!==0&&(s[t]=r>0?r-1:r+1)}}function Ui(a){const e=a.w,s=a.h,i=a.type,t=a.stamp,o=a.tick+1>>>0,r=a.params.gy,n=(a.tick&1)===0,c=r>0||r===0&&(a.tick&2)===0;for(let h=0;h<s;h++){const f=c?s-1-h:h;for(let u=0;u<e;u++){const d=n?u:e-1-u,v=f*e+d;if(t[v]===o)continue;switch(i[v]){case m.FEED:os(a,d,f,v,o);break;case m.CRYSTAL:Ii(a,d,f,v,o);break;case m.MESH:Vi(a,d,f,v,o);break;case m.REPLICATOR:zi(a,d,f,v,o);break}}}}function vt(a,e,s,i){a.type[s]=a.type[e],a.energy[s]=a.energy[e],a.gene[s]=a.gene[e],a.age[s]=a.age[e],a.type[e]=m.EMPTY,a.energy[e]=0,a.gene[e]=0,a.age[e]=0,a.stamp[s]=i}function bt(a,e,s){return e>=0&&s>=0&&e<a.w&&s<a.h&&a.type[s*a.w+e]===m.EMPTY}function os(a,e,s,i,t){let o=a.fx[i],r=a.fy[i];if(o=o>0?1:o<0?-1:0,r=r>0?1:r<0?-1:0,o===0&&r===0&&(o=a.params.gx,r=a.params.gy),o===0&&r===0){if(!je(a.rng,16384))return!1;const u=ye(a.rng,4)*2;return o=Te[u],r=Re[u],bt(a,e+o,s+r)?(vt(a,i,(s+r)*a.w+e+o,t),!0):!1}if(bt(a,e+o,s+r))return vt(a,i,(s+r)*a.w+e+o,t),!0;let n,c,h,f;if(o===0||r===0?(n=o===0?-1:o,c=r===0?-1:r,h=o===0?1:o,f=r===0?1:r):(n=o,c=0,h=0,f=r),is(a.rng)&1){const u=n,d=c;n=h,c=f,h=u,f=d}return bt(a,e+n,s+c)?(vt(a,i,(s+c)*a.w+e+n,t),!0):bt(a,e+h,s+f)?(vt(a,i,(s+f)*a.w+e+h,t),!0):!1}function Ii(a,e,s,i,t){const o=a.temp[i];if(o>We.CRYSTAL_MELT){a.type[i]=m.FEED,a.energy[i]=0,a.stamp[i]=t;return}if(o>We.CRYSTAL_GROW_MAX)return;const r=Math.floor((We.CRYSTAL_GROW_MAX-o)*4e4);if(!je(a.rng,r))return;const n=Qs[a.gene[i]&3],c=n[ye(a.rng,n.length)],h=e+Te[c],f=s+Re[c];if(h<0||f<0||h>=a.w||f>=a.h)return;const u=f*a.w+h;a.type[u]===m.FEED&&(a.type[u]=m.CRYSTAL,a.gene[u]=a.gene[i],a.energy[u]=0,a.age[u]=0,a.stamp[u]=t)}function Vi(a,e,s,i,t){const o=a.w;if(a.temp[i]>We.MESH_BURN){a.type[i]=m.FEED,a.energy[i]=0,a.stamp[i]=t;return}let r=0;for(let d=0;d<8;d+=2){const v=e+Te[d],b=s+Re[d];if(v<0||b<0||v>=o||b>=a.h)continue;const x=a.type[b*o+v];(x===m.MESH||x===m.WALL)&&r++}if(r===0){a.blue[i]=0,os(a,e,s,i,t);return}const n=ye(a.rng,4)*2,c=e+Te[n],h=s+Re[n];if(c<0||h<0||c>=o||h>=a.h)return;const f=h*o+c,u=a.type[f];if(u===m.FEED&&a.energy[i]<Bi)a.type[f]=m.EMPTY,a.energy[i]=Math.min(255,a.energy[i]+Di),a.stamp[f]=t;else if(u===m.MESH){const d=a.energy[i]+a.energy[f],v=d>>1;a.energy[i]=v,a.energy[f]=d-v}else u===m.EMPTY&&a.blue[f]===m.MESH&&a.energy[i]>=ds&&a.temp[f]<We.MESH_REPAIR_MAX&&(a.type[f]=m.MESH,a.energy[i]-=ds,a.energy[f]=0,a.gene[f]=0,a.age[f]=0,a.stamp[f]=t)}function zi(a,e,s,i,t){const o=a.w,r=a.gene[i],n=a.age[i]+1;if(a.age[i]=n>65535?65535:n,a.temp[i]>Mi(r)||n>Ri(r)){a.type[i]=m.FEED,a.energy[i]=0,a.gene[i]=0,a.age[i]=0,a.stamp[i]=t;return}if((n&1)===0){const u=3-Et(r),d=a.energy[i]+u;a.energy[i]=d>255?255:d}if(a.energy[i]>=Ti(r)){const u=yt(r),d=je(a.rng,32768)?u:ye(a.rng,8);for(let v=0;v<8;v++){const b=d+v&7,x=e+Te[b],p=s+Re[b];if(x<0||p<0||x>=o||p>=a.h)continue;const y=p*o+x;if(a.type[y]!==m.FEED)continue;let w=r;a.params.mutation>0&&ye(a.rng,1e3)<a.params.mutation&&(w=r^1<<ye(a.rng,8));const T=a.energy[i]>>1;a.type[y]=m.REPLICATOR,a.gene[y]=w,a.energy[y]=T,a.age[y]=0,a.energy[i]-=T,a.stamp[y]=t,a.stamp[i]=t;return}}if(a.fx[i]!==0||a.fy[i]!==0){os(a,e,s,i,t);return}if(!je(a.rng,16384))return;const c=je(a.rng,32768)?yt(r):ye(a.rng,8),h=e+Te[c],f=s+Re[c];bt(a,h,f)&&vt(a,i,f*o+h,t)}const Oi=128,Zs=176;function Js(){return{gx:0,gy:1,mutation:10,ambient:.2}}function ei(a,e=Oi,s=Zs,i=Js()){const t=e*s,o={w:e,h:s,n:t,tick:0,type:new Uint8Array(t),energy:new Uint8Array(t),gene:new Uint8Array(t),age:new Uint16Array(t),blue:new Uint8Array(t),temp:new Float32Array(t),fx:new Int8Array(t),fy:new Int8Array(t),rng:ki(a),params:{...i},tempB:new Float32Array(t),stamp:new Uint32Array(t)};return o.temp.fill(i.ambient),o}function It(a){return{w:a.w,h:a.h,n:a.n,tick:a.tick,type:a.type.slice(),energy:a.energy.slice(),gene:a.gene.slice(),age:a.age.slice(),blue:a.blue.slice(),temp:a.temp.slice(),fx:a.fx.slice(),fy:a.fy.slice(),rng:a.rng.slice(),params:{...a.params},tempB:new Float32Array(a.n),stamp:new Uint32Array(a.n)}}function ti(a,e){a.tick=e.tick,a.type.set(e.type),a.energy.set(e.energy),a.gene.set(e.gene),a.age.set(e.age),a.blue.set(e.blue),a.temp.set(e.temp),a.fx.set(e.fx),a.fy.set(e.fy),a.rng.set(e.rng),a.params={...e.params},a.stamp.fill(0)}function qi(a,e){let s=0;const i=a.type;for(let t=0;t<a.n;t++)i[t]===e&&s++;return s}const tt=a=>Math.round(Zs*a),Rt={bridgeDeckY:tt(.6),fireLatticeTop:tt(.2),fireLatticeBottom:tt(.76),fireFloorY:tt(.9)};function Hi(a){for(let e=0;e<a.w;e++)Ae(a,e,m.WALL),Ae(a,(a.h-1)*a.w+e,m.WALL);for(let e=0;e<a.h;e++)Ae(a,e*a.w,m.WALL),Ae(a,e*a.w+a.w-1,m.WALL)}function Ee(a,e,s,i,t,o,r=0){for(let n=s;n<=t;n++)for(let c=e;c<=i;c++)c>=0&&n>=0&&c<a.w&&n<a.h&&Ae(a,n*a.w+c,o,r)}function He(a,e,s,i,t,o,r){for(let n=s;n<=t;n++)for(let c=e;c<=i;c++){const h=n*a.w+c;a.type[h]===m.EMPTY&&je(a.rng,r)&&Ae(a,h,o)}}function Ze(a,e){const s=ei(a,void 0,void 0,{...Js(),...e});return Hi(s),s}const Nt=[{id:"crystal-garden",name:"Crystal Garden",blurb:"Seeds capture drifting feed and grow lattices.",hint:"Draw crystal seeds or heat a branch to melt it.",build(a){const e=Ze(a,{gx:0,gy:0,ambient:.15});He(e,1,1,e.w-2,e.h-2,m.FEED,Math.floor(65536*.28));for(let s=0;s<6;s++){const i=12+ye(e.rng,e.w-24),t=20+ye(e.rng,e.h-40);Ae(e,t*e.w+i,m.CRYSTAL,s&3)}return e}},{id:"healing-bridge",name:"Self-Healing Bridge",blurb:"Bonded mesh stores feed and rebuilds missing cells.",hint:"Use Cut on the bridge and watch it regrow.",build(a){const e=Ze(a,{gx:0,gy:1,ambient:.2}),s=Rt.bridgeDeckY;Ee(e,1,s,14,e.h-2,m.WALL),Ee(e,e.w-15,s,e.w-2,e.h-2,m.WALL),Ee(e,15,s-4,e.w-16,s+1,m.MESH);for(let i=20;i<e.w-20;i+=12)Ee(e,i,s-14,i+1,s-5,m.MESH);return Ee(e,15,s-16,e.w-16,s-15,m.MESH),He(e,16,12,e.w-17,s-40,m.FEED,Math.floor(65536*.4)),e}},{id:"fire-lattice",name:"Fire Lattice",blurb:"Heat burns mesh to debris; it rebuilds once it cools.",hint:"Heat the lattice, or erase the heater to let it heal.",build(a){const e=Ze(a,{gx:0,gy:1,ambient:.2}),s=Rt.fireLatticeTop,i=Rt.fireLatticeBottom,t=Rt.fireFloorY;for(let o=s;o<=i;o+=10)Ee(e,10,o,e.w-11,o+1,m.MESH);for(let o=10;o<=e.w-11;o+=12)Ee(e,o,s,o+1,i+1,m.MESH);return Ee(e,1,t,e.w-2,e.h-2,m.WALL),He(e,2,i+8,e.w-3,t-1,m.FEED,Math.floor(65536*.6)),He(e,2,3,e.w-3,s-6,m.FEED,Math.floor(65536*.3)),Ee(e,58,t-4,69,t-1,m.HEATER),e}},{id:"replicator-soup",name:"Replicator Soup",blurb:"Replicators copy their genome into feed, with mutation.",hint:"Colours are lineages. Raise mutation in the menu.",build(a){const e=Ze(a,{gx:0,gy:0,ambient:.2,mutation:25});He(e,1,1,e.w-2,e.h-2,m.FEED,Math.floor(65536*.33));for(let s=0;s<8;s++){const i=8+ye(e.rng,e.w-16),t=8+ye(e.rng,e.h-16);Ae(e,t*e.w+i,m.REPLICATOR,s*37&231)}return e}},{id:"avalanche",name:"Avalanche",blurb:"Loose matter under gravity, deflected by shelves.",hint:"Push matter around or change gravity in the menu.",build(a){const e=Ze(a,{gx:0,gy:1,ambient:.2});He(e,20,3,e.w-21,tt(.3),m.FEED,Math.floor(65536*.7));for(let s=0;s<6;s++){const i=tt(.36)+s*16,t=s%2===0;for(let o=0;o<50;o++){const r=t?8+o:e.w-9-o;Ee(e,r,i+(o>>2),r,i+(o>>2),m.WALL)}}return Ee(e,40,e.h-12,87,e.h-10,m.MESH),e}},{id:"selection-pressure",name:"Selection Pressure",blurb:"A hot zone lets only heat-tolerant lineages survive.",hint:"Watch new colours take the warm side over time.",build(a){const e=Ze(a,{gx:0,gy:0,ambient:.2,mutation:60});Ee(e,1,1,2,e.h-2,m.HEATER);for(const s of[18,34,50])for(let i=3;i<e.h-3;i+=5)Ae(e,i*e.w+s,m.HEATER);He(e,3,1,e.w-2,e.h-2,m.FEED,Math.floor(65536*.35));for(let s=0;s<10;s++){const i=70+ye(e.rng,50),t=10+ye(e.rng,e.h-20);Ae(e,t*e.w+i,m.REPLICATOR,2|(s&1)<<6)}for(let s=0;s<e.h;s++)for(let i=0;i<e.w;i++){const t=.2+.75*Math.max(0,1-i/64);e.temp[s*e.w+i]=Math.fround(t)}return e}}];function Ne(a){const e=Nt.find(s=>s.id===a);if(!e)throw new Error(`Unknown experiment: ${a}`);return e}function Me(a,e){for(let s=0;s<e.length;s++)a^=e[s],a=Math.imul(a,16777619);return a>>>0}const ke=a=>new Uint8Array(a.buffer,a.byteOffset,a.byteLength);function _t(a){let e=2166136261;e=Me(e,ke(a.type)),e=Me(e,ke(a.energy)),e=Me(e,ke(a.gene)),e=Me(e,ke(a.age)),e=Me(e,ke(a.blue)),e=Me(e,ke(a.temp)),e=Me(e,ke(a.fx)),e=Me(e,ke(a.fy)),e=Me(e,ke(a.rng));const s=a.params,i=new Float64Array([a.tick,a.w,a.h,s.gx,s.gy,s.mutation,s.ambient]);return e=Me(e,ke(i)),e.toString(16).padStart(8,"0")}class xt{constructor(e,s){l(this,"world");l(this,"base");l(this,"log",[]);l(this,"experimentId");l(this,"seed");l(this,"pending",[]);this.experimentId=e,this.seed=s,this.world=Ne(e).build(s),this.base=It(this.world)}static fromWorlds(e,s,i,t,o){const r=Object.create(xt.prototype);return r.experimentId=e,r.seed=s,r.world=i,r.base=t,r.log=o.slice(),r.pending=[],r}reset(e=this.experimentId,s=this.seed){this.experimentId=e,this.seed=s,this.world=Ne(e).build(s),this.base=It(this.world),this.log=[],this.pending=[]}queue(e){this.pending.push({...e,t:this.world.tick})}flush(){if(this.pending.length!==0){for(const e of this.pending)e.t=this.world.tick,wt(this.world,e),this.log.push(e);this.pending.length=0}}tick(){this.flush(),as(this.world)}hash(){return _t(this.world)}replay(e=this.world.tick){return si(this.base,this.log,e)}}function si(a,e,s){const i=It(a);ti(i,a);let t=0;for(;t<e.length&&e[t].t<i.tick;)t++;for(;i.tick<s;){for(;t<e.length&&e[t].t===i.tick;)wt(i,e[t++]);as(i)}for(;t<e.length&&e[t].t===i.tick;)wt(i,e[t++]);return i}const ii="morph-save",Xt=1;function Le(a){const e=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);let s="";const i=32768;for(let t=0;t<e.length;t+=i)s+=String.fromCharCode.apply(null,e.subarray(t,t+i));return btoa(s)}function Gi(a){const e=atob(a),s=new Uint8Array(e.length);for(let i=0;i<e.length;i++)s[i]=e.charCodeAt(i);return s}function Ce(a,e,s){const i=Gi(e);if(i.byteLength!==a.byteLength)throw new Error(`Save is corrupt: ${s} has wrong size`);new Uint8Array(a.buffer,a.byteOffset,a.byteLength).set(i)}function ms(a){return{w:a.w,h:a.h,tick:a.tick,params:{...a.params},rng:Le(a.rng),type:Le(a.type),energy:Le(a.energy),gene:Le(a.gene),age:Le(a.age),blue:Le(a.blue),temp:Le(a.temp),fx:Le(a.fx),fy:Le(a.fy)}}function ps(a){if(!(a.w>0&&a.h>0&&a.w*a.h<=1<<20))throw new Error("Save is corrupt: bad grid size");const e=ei(0,a.w,a.h,a.params);return e.tick=a.tick,Ce(e.rng,a.rng,"rng"),Ce(e.type,a.type,"type"),Ce(e.energy,a.energy,"energy"),Ce(e.gene,a.gene,"gene"),Ce(e.age,a.age,"age"),Ce(e.blue,a.blue,"blue"),Ce(e.temp,a.temp,"temp"),Ce(e.fx,a.fx,"fx"),Ce(e.fy,a.fy,"fy"),e}function Yi(a,e,s,i,t,o){return{format:ii,version:1,name:a,createdAt:new Date().toISOString(),experimentId:e,seed:s,hash:_t(i),current:ms(i),base:ms(t),log:o.slice()}}const vs={};function $i(a){if(!a||typeof a!="object")throw new Error("Not a MORPH save");let e=a;if(e.format!==ii)throw new Error("Not a MORPH save");for(;typeof e.version=="number"&&e.version<Xt&&vs[e.version];)e=vs[e.version](e);if(e.version!==Xt)throw new Error(`Unsupported save version ${String(e.version)} (this build reads version ${Xt})`);const s=e,i=ps(s.current),t=ps(s.base),o=_t(i);if(o!==s.hash)throw new Error("Save is corrupt: state hash mismatch");return{name:s.name,createdAt:s.createdAt,experimentId:s.experimentId,seed:s.seed,hash:o,current:i,base:t,log:s.log}}async function ai(a,e){const s=new Response(new Blob([a]).stream().pipeThrough(e));return new Uint8Array(await s.arrayBuffer())}async function Xi(a){const e=new TextEncoder().encode(JSON.stringify(a));return ai(e,new CompressionStream("gzip"))}async function Wi(a){let e;try{e=new TextDecoder().decode(await ai(a,new DecompressionStream("gzip")))}catch{throw new Error("Save is corrupt: cannot decompress")}let s;try{s=JSON.parse(e)}catch{throw new Error("Save is corrupt: bad JSON")}return $i(s)}const bs=1,gs=8,Mt=(a,e,s)=>a<e?e:a>s?s:a;class ji{constructor(e,s){l(this,"zoom",1);l(this,"cx");l(this,"cy");l(this,"tz",1);l(this,"tcx");l(this,"tcy");this.gw=e,this.gh=s,this.cx=this.tcx=e/2,this.cy=this.tcy=s/2}get isZoomed(){return this.tz>1.001||this.zoom>1.001}clampTarget(){this.tz=Mt(this.tz,bs,gs);const e=this.gw/(2*this.tz),s=this.gh/(2*this.tz);this.tcx=Mt(this.tcx,e,this.gw-e),this.tcy=Mt(this.tcy,s,this.gh-s)}zoomAt(e,s,i,t=!1){const o=Mt(this.tz*e,bs,gs),r=o/this.tz;this.tcx=s-(s-this.tcx)/r,this.tcy=i-(i-this.tcy)/r,this.tz=o,this.clampTarget(),t&&this.snap()}pan(e,s,i=!1){this.tcx-=e,this.tcy-=s,this.clampTarget(),i&&this.snap()}reset(e=!1){this.tz=1,this.tcx=this.gw/2,this.tcy=this.gh/2,e&&this.snap()}copyFrom(e){this.tz=e.tz,this.tcx=e.tcx,this.tcy=e.tcy,this.snap()}snap(){this.zoom=this.tz,this.cx=this.tcx,this.cy=this.tcy}update(e){const s=1-Math.exp(-e*.016),i=this.tz-this.zoom,t=this.tcx-this.cx,o=this.tcy-this.cy;return Math.abs(i)<1e-4&&Math.abs(t)<.001&&Math.abs(o)<.001?(this.snap(),!1):(this.zoom+=i*s,this.cx+=t*s,this.cy+=o*s,!0)}view(e){const s=e.scale*this.zoom;return{x:e.x+e.w/2-this.cx*s,y:e.y+e.h/2-this.cy*s,w:this.gw*s,h:this.gh*s,scale:s}}}function Ki(a,e,s,i,t=0,o=0,r=0,n=0){const c=Math.max(a/2,s-r-n),h=Math.max(e/2,i-t-o),f=Math.min(c/a,h/e),u=a*f,d=e*f;return{x:n+(c-u)/2,y:t+(h-d)/2,w:u,h:d,scale:f}}function Qi(a,e,s,i,t){const o=Math.floor((i-a.x)/a.scale),r=Math.floor((t-a.y)/a.scale);return o<0||r<0||o>=e||r>=s?null:{x:o,y:r}}class qt{constructor(e,s){l(this,"camera");l(this,"fit",{x:0,y:0,w:1,h:1,scale:1});l(this,"cssW",1);l(this,"cssH",1);l(this,"dpr",1);this.gw=e,this.gh=s,this.camera=new ji(e,s)}layout(e,s,i,t=0,o=0,r=0,n=0){this.cssW=e,this.cssH=s,this.dpr=i,this.fit=Ki(this.gw,this.gh,e,s,t,o,r,n)}get rect(){return this.camera.view(this.fit)}toCell(e,s){return Qi(this.rect,this.gw,this.gh,e,s)}toGrid(e,s){const i=this.rect;return{x:(e-i.x)/i.scale,y:(s-i.y)/i.scale}}}const be=(a,e,s)=>(255<<24|s<<16|e<<8|a)>>>0,De=a=>a<0?0:a>255?255:a|0;function Zi(a,e,s){const i=e*Math.min(s,1-s),t=o=>{const r=(o+a/30)%12;return s-i*Math.max(-1,Math.min(r-3,9-r,1))};return[t(0)*255,t(8)*255,t(4)*255]}const Je=[6,8,15];function oi(a){const e=Et(a),s=[190,140,40,0][e]+yt(a)*6-at(a)*4;return Zi((s+360)%360,.85,.52+at(a)*.02)}class kt{constructor(e,s,i){l(this,"kind","classic");l(this,"canvas");l(this,"view");l(this,"ctx");l(this,"off");l(this,"offCtx");l(this,"img");l(this,"px");l(this,"replPal",new Uint32Array(256));l(this,"crystalPal");l(this,"thermal",new Uint32Array(256));l(this,"heatView",!1);l(this,"dpr",1);this.canvas=e,this.view=new qt(s,i);const t=e.getContext("2d",{alpha:!1});if(!t)throw new Error("Canvas 2D unavailable");this.ctx=t,this.off=document.createElement("canvas"),this.off.width=s,this.off.height=i;const o=this.off.getContext("2d");if(!o)throw new Error("Canvas 2D unavailable");this.offCtx=o,this.img=o.createImageData(s,i),this.px=new Uint32Array(this.img.data.buffer);for(let r=0;r<256;r++){const[n,c,h]=oi(r);this.replPal[r]=be(n,c,h)}this.crystalPal=new Uint32Array([be(120,220,255),be(140,255,210),be(190,170,255),be(235,245,255)]);for(let r=0;r<256;r++){const n=r/255,c=n<.35?0:n<.7?(n-.35)/.35*255:255,h=n<.7?0:n<.9?(n-.7)/.2*230:230+(n-.9)/.1*25,f=n<.35?(.35-n)/.35*200:n>.9?(n-.9)/.1*255:0;this.thermal[r]=be(De(c),De(h),De(f))}}resize(e,s,i,t=0,o=0,r=0,n=0){this.dpr=i,this.canvas.width=Math.max(1,Math.round(e*i)),this.canvas.height=Math.max(1,Math.round(s*i)),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${s}px`,this.view.layout(e,s,i,t,o,r,n)}get rect(){return this.view.rect}setTouch(){}stats(){return{renderer:"classic"}}dispose(){}draw(e,s=0,i=0){const{px:t,replPal:o,crystalPal:r,thermal:n}=this,{type:c,temp:h,energy:f,gene:u,blue:d}=e,v=e.w,b=this.heatView,x=Je[0],p=Je[1],y=Je[2];for(let k=0;k<e.n;k++){const E=c[k],F=h[k];let R;switch(E){case m.EMPTY:{if(d[k]===m.MESH)R=be(34,24,60);else{let A=x,g=p,M=y;if(F>.3){const S=(F-.3)*1.4;A+=120*S,g+=30*S*S}else F<.12&&(M+=(.12-F)*260);R=be(De(A),De(g),De(M))}break}case m.WALL:{const A=64+(k%v*7+(k/v|0)*13&7)*2;R=be(A,A+6,A+22);break}case m.FEED:{const A=(k*2654435761>>>28)*3;R=be(150+A,118+A,78+(A>>1));break}case m.CRYSTAL:R=r[u[k]&3];break;case m.MESH:{const A=.55+f[k]/255*.45;R=be(De(150*A),De(96*A),De(255*A));break}case m.REPLICATOR:R=o[u[k]];break;case m.HEATER:R=be(255,96+(k*31&31),40);break;default:R=be(255,0,255)}if(b){const A=n[F*255|0],g=(A&255)*.6+(R&255)*.4|0,M=(A>>8&255)*.6+(R>>8&255)*.4|0,S=(A>>16&255)*.6+(R>>16&255)*.4|0;R=be(g,M,S)}t[k]=R}this.offCtx.putImageData(this.img,0,0);const w=this.ctx,T=this.dpr;w.fillStyle=`rgb(${Je[0]},${Je[1]},${Je[2]})`,w.fillRect(0,0,this.canvas.width,this.canvas.height),w.imageSmoothingEnabled=!1;const _=this.rect;w.drawImage(this.off,Math.round(_.x*T),Math.round(_.y*T),Math.round(_.w*T),Math.round(_.h*T))}}const it=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:150,detail:0},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:350,detail:.6},{name:"High",pixelRatio:2,bloomLevels:2,particles:600,detail:1},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:900,detail:1}],St=2,Ji=90,ea=1500,ta=500,xs=20,ys=17.6,ws=2e3,sa=100,Es=8e3,_s=3e4,ut=[1,.9,.8],ia=4e3,aa=6e4,oa=12e4,As=3e5;class ra{constructor(e=St){l(this,"level");l(this,"mode","auto");l(this,"changes",[]);l(this,"fine",!1);l(this,"scaleIdx",0);l(this,"thermal",!1);l(this,"holdUntil",0);l(this,"fails",new Map);l(this,"buf",[]);l(this,"lastChange",0);l(this,"failedAt",new Map);l(this,"bufMs",0);l(this,"settleUntil",0);l(this,"forceScale");this.level=e}setMode(e,s=0){this.mode=e,this.buf=[],this.bufMs=0,this.lastChange=s,this.scaleIdx=0,this.thermal=!1,this.holdUntil=0,e!=="auto"?this.level=e:this.level=Math.min(this.level,St)}get scale(){return this.fine?this.forceScale??ut[this.scaleIdx]:1}sample(e,s){if(this.mode!=="auto")return!1;if(e>1e3)return this.buf=[],this.bufMs=0,!1;if(s<this.settleUntil)return!1;const i=Math.min(e,250);this.buf.push(i),this.bufMs+=i;const t=this.buf.length>=3&&Math.min(...this.buf.slice(-3))>=sa;if(this.buf.length<Ji&&!(this.bufMs>=ea&&this.buf.length>=10)&&!t)return!1;const o=this.buf.slice().sort((c,h)=>c-h);this.buf=[],this.bufMs=0;const r=o[Math.floor(o.length*.9)],n=s-this.lastChange;if(this.fine)return this.fineStep(r,s,n);if(r>xs&&this.level>0&&n>ws)return this.failedAt.set(this.level,s),this.change(this.level-1,s,r);if(r<ys&&this.level<St&&n>Es){const c=this.failedAt.get(this.level+1);if(c===void 0||s-c>_s)return this.change(this.level+1,s,r)}return!1}fineStep(e,s,i){if(e>xs&&i>ws&&(this.level>0||this.scaleIdx<ut.length-1)){const t=i>aa,o=this.level*10+this.scaleIdx,r=(this.fails.get(o)??[]).filter(n=>s-n<As);return r.push(s),this.fails.set(o,r),this.failedAt.set(o,s),t&&(this.thermal=!0,this.holdUntil=s+oa),this.scaleIdx<ut.length-1?this.change(this.level,s,e,this.scaleIdx+1):this.change(this.level-1,s,e,0)}if(e<ys&&i>ia&&s>=this.holdUntil){this.thermal=!1;let t=this.level,o=this.scaleIdx-1;if(o<0){if(this.level>=St||i<=Es)return!1;t=this.level+1,o=ut.length-1}const r=t*10+o,n=(this.fails.get(r)??[]).filter(h=>s-h<As),c=this.failedAt.get(r);return n.length>=2||c!==void 0&&s-c<_s?!1:this.change(t,s,e,o)}return!1}change(e,s,i,t=0){const o={at:Math.round(s),from:this.level,to:e,p90:Math.round(i*10)/10};return this.fine&&(o.scale=ut[t],this.thermal&&(o.thermal=!0)),this.changes.push(o),this.scaleIdx=this.fine?t:0,this.changes.length>20&&this.changes.shift(),this.level=e,this.lastChange=s,this.settleUntil=s+ta,!0}get current(){return it[this.level]}}const ot=7;class ri{constructor(e=1200){l(this,"data");l(this,"vx");l(this,"vy");l(this,"life");l(this,"maxLife");l(this,"drag");l(this,"grav");l(this,"col");l(this,"size");l(this,"x");l(this,"y");l(this,"count",0);l(this,"cap",600);this.max=e,this.data=new Float32Array(e*ot),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.x=new Float32Array(e),this.y=new Float32Array(e)}spawn(e,s,i,t,o,r,n,c,h,f=0,u=1.5){if(this.count>=this.cap||this.count>=this.max)return;const d=this.count++;this.x[d]=e,this.y[d]=s,this.vx[d]=i,this.vy[d]=t,this.life[d]=this.maxLife[d]=o,this.col[d*3]=r,this.col[d*3+1]=n,this.col[d*3+2]=c,this.size[d]=h,this.grav[d]=f,this.drag[d]=u}burst(e,s,i,t,o,r,n,c,h,f=0){for(let u=0;u<i;u++){const d=Math.random()*Math.PI*2,v=t*(.4+Math.random()*.6);this.spawn(e,s,Math.cos(d)*v,Math.sin(d)*v,o*(.6+Math.random()*.4),r,n,c,h,f)}}update(e,s,i){let t=0;const o=this.data;for(let r=0;r<this.count;r++){const n=this.life[r]-e;if(n<=0)continue;const c=Math.exp(-this.drag[r]*e);let h=this.vx[r]*c+s*this.grav[r]*e,f=this.vy[r]*c+i*this.grav[r]*e;const u=this.x[r]+h*e,d=this.y[r]+f*e;this.x[t]=u,this.y[t]=d,this.vx[t]=h,this.vy[t]=f,this.life[t]=n,this.maxLife[t]=this.maxLife[r],this.drag[t]=this.drag[r],this.grav[t]=this.grav[r],this.size[t]=this.size[r],this.col[t*3]=this.col[r*3],this.col[t*3+1]=this.col[r*3+1],this.col[t*3+2]=this.col[r*3+2];const v=t*ot,b=n/this.maxLife[t];o[v]=u,o[v+1]=d,o[v+2]=this.col[t*3],o[v+3]=this.col[t*3+1],o[v+4]=this.col[t*3+2],o[v+5]=b*b*(3-2*b),o[v+6]=this.size[t],t++,h=f=0}this.count=t}clear(){this.count=0}}function Ts(a,e,s,i){const t=a.createShader(e);if(!t)throw new Error("createShader failed");if(a.shaderSource(t,s),a.compileShader(t),!a.getShaderParameter(t,a.COMPILE_STATUS)&&!a.isContextLost()){const o=a.getShaderInfoLog(t);throw a.deleteShader(t),new Error(`${i} shader: ${o}`)}return t}function j(a,e,s,i,t=[]){const o=a.createProgram();if(!o)throw new Error("createProgram failed");const r=Ts(a,a.VERTEX_SHADER,e,i+".vs"),n=Ts(a,a.FRAGMENT_SHADER,s,i+".fs");if(a.attachShader(o,r),a.attachShader(o,n),t.forEach((f,u)=>a.bindAttribLocation(o,u,f)),a.linkProgram(o),!a.getProgramParameter(o,a.LINK_STATUS)&&!a.isContextLost())throw new Error(`${i} link: ${a.getProgramInfoLog(o)}`);a.deleteShader(r),a.deleteShader(n);const c={},h=a.getProgramParameter(o,a.ACTIVE_UNIFORMS);for(let f=0;f<h;f++){const u=a.getActiveUniform(o,f);u&&(c[u.name.replace(/\[0\]$/,"")]=a.getUniformLocation(o,u.name))}return{prog:o,u:c}}function $e(a,e,s,i,t=null,o=a.RGBA8,r=a.RGBA){const n=a.createTexture();if(!n)throw new Error("createTexture failed");return a.bindTexture(a.TEXTURE_2D,n),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,i?a.LINEAR:a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,i?a.LINEAR:a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texImage2D(a.TEXTURE_2D,0,o,e,s,0,r,a.UNSIGNED_BYTE,t),n}function xe(a,e,s,i,t=1){const o=a.createFramebuffer();if(!o)throw new Error("createFramebuffer failed");a.bindFramebuffer(a.FRAMEBUFFER,o);const r=[],n=[];for(let h=0;h<t;h++){const f=$e(a,e,s,i);a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+h,a.TEXTURE_2D,f,0),r.push(f),n.push(a.COLOR_ATTACHMENT0+h)}a.drawBuffers(n);const c=a.checkFramebufferStatus(a.FRAMEBUFFER);if(c!==a.FRAMEBUFFER_COMPLETE&&!a.isContextLost())throw new Error("framebuffer incomplete: 0x"+c.toString(16));return a.bindFramebuffer(a.FRAMEBUFFER,null),{fb:o,tex:r,w:e,h:s}}function Xe(a,e){e&&(a.deleteFramebuffer(e.fb),e.tex.forEach(s=>a.deleteTexture(s)))}const dt=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,ni=`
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
`,na=`#version 300 es
precision highp float;
precision highp int;
${ni}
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
}`,ca=`#version 300 es
precision highp float;
precision highp int;
${ni}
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
}`,la=`#version 300 es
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
}`,ha=`#version 300 es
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
}`,fa=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel; // 1 / source size
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,ua=`#version 300 es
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
}`,da=`#version 300 es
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
}`,ma=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function pa(a,e,s){const i=e*Math.min(s,1-s),t=o=>{const r=(o+a/30)%12;return s-i*Math.max(-1,Math.min(r-3,9-r,1))};return[t(0),t(8),t(4)]}function va(a){const e=[190,140,40,0][Et(a)]+yt(a)*6-at(a)*4;return pa((e+360)%360,.85,.55)}class ba{constructor(e,s,i,t){l(this,"kind","gl");l(this,"canvas");l(this,"view");l(this,"heatView",!1);l(this,"onLost",null);l(this,"lost",!1);l(this,"gl");l(this,"quad");l(this,"pAnim");l(this,"pScene");l(this,"pPart");l(this,"pDown");l(this,"pBlur");l(this,"pComp");l(this,"stateCur");l(this,"statePrev");l(this,"blueTex");l(this,"black");l(this,"anim");l(this,"animIdx",0);l(this,"scene",null);l(this,"b1",[]);l(this,"b2",[]);l(this,"glow");l(this,"partVao");l(this,"partBuf");l(this,"pack");l(this,"lastType");l(this,"lastWorld",null);l(this,"lastTick",-1);l(this,"needReset",!0);l(this,"particles",new ri);l(this,"touch",{x:0,y:0,s:0,on:!1});l(this,"time",0);l(this,"gw");l(this,"gh");l(this,"fboScale",1);l(this,"levelApplied",-1);l(this,"packMs",0);this.quality=t,this.canvas=e,this.gw=s,this.gh=i,this.view=new qt(s,i);const o=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!o)throw new Error("WebGL 2 unavailable");this.gl=o,e.addEventListener("webglcontextlost",u=>{u.preventDefault(),this.lost=!0,this.onLost?.()}),this.pAnim=j(o,dt,na,"anim",["aPos"]),this.pScene=j(o,dt,ca,"scene",["aPos"]),this.pPart=j(o,la,ha,"particles",["aPos","aCol","aSize"]),this.pDown=j(o,dt,fa,"down",["aPos"]),this.pBlur=j(o,dt,ua,"blur",["aPos"]),this.pComp=j(o,dt,da,"composite",["aPos"]);const r=o.createVertexArray(),n=o.createBuffer();if(!r||!n)throw new Error("buffer alloc failed");this.quad=r,o.bindVertexArray(r),o.bindBuffer(o.ARRAY_BUFFER,n),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);const c=o.createVertexArray(),h=o.createBuffer();if(!c||!h)throw new Error("buffer alloc failed");this.partVao=c,this.partBuf=h,o.bindVertexArray(c),o.bindBuffer(o.ARRAY_BUFFER,h),o.bufferData(o.ARRAY_BUFFER,this.particles.data.byteLength,o.DYNAMIC_DRAW);const f=ot*4;o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,f,0),o.enableVertexAttribArray(1),o.vertexAttribPointer(1,4,o.FLOAT,!1,f,8),o.enableVertexAttribArray(2),o.vertexAttribPointer(2,1,o.FLOAT,!1,f,24),o.bindVertexArray(null),o.pixelStorei(o.UNPACK_ALIGNMENT,1),this.pack=new Uint8Array(s*i*4),this.lastType=new Uint8Array(s*i),this.stateCur=$e(o,s,i,!1,this.pack),this.statePrev=$e(o,s,i,!1,this.pack),this.blueTex=$e(o,s,i,!1,new Uint8Array(s*i),o.R8,o.RED),this.black=$e(o,1,1,!0,new Uint8Array([0,0,0,255])),this.glow=this.black,this.anim=[xe(o,s,i,!1,2),xe(o,s,i,!1,2)]}resize(e,s,i,t=0,o=0,r=0,n=0){this.view.layout(e,s,i,t,o,r,n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${s}px`,this.levelApplied=-1}applyQuality(){const e=this.gl,s=this.quality.level;if(s===this.levelApplied)return;this.levelApplied=s;const i=it[s],t=this.view,o=t.dpr,r=i.pixelRatio===0?o:Math.min(o,i.pixelRatio),n=Math.max(1,Math.round(t.cssW*r)),c=Math.max(1,Math.round(t.cssH*r));(this.canvas.width!==n||this.canvas.height!==c)&&(this.canvas.width=n,this.canvas.height=c),this.fboScale=r,Xe(e,this.scene),this.b1.forEach(u=>Xe(e,u)),this.b2.forEach(u=>Xe(e,u)),this.scene=xe(e,n,c,!0,2);const h=Math.max(1,Math.round(n/4)),f=Math.max(1,Math.round(c/4));this.b1=[xe(e,h,f,!0),xe(e,h,f,!0)],this.b2=i.bloomLevels>1?[xe(e,Math.max(1,h>>1),Math.max(1,f>>1),!0),xe(e,Math.max(1,h>>1),Math.max(1,f>>1),!0)]:[],this.glow=this.black,this.particles.cap=i.particles}setTouch(e,s,i){this.touch.x=e,this.touch.y=s,this.touch.on=i}upload(e,s){const i=performance.now(),{type:t,energy:o,gene:r,temp:n,blue:c}=e,h=this.pack,f=this.lastType,u=this.particles,d=e.w,v=!s&&u.count<u.cap;for(let p=0;p<e.n;p++){const y=t[p],w=p<<2;h[w]=y,h[w+1]=o[p],h[w+2]=r[p];const T=n[p];h[w+3]=T<=0?0:T>=1?255:T*255|0;const _=f[p];if(v&&y!==_)this.events(p%d,p/d|0,_,y,r[p],T,c[p]);else if(v&&y===m.HEATER&&Math.random()<.004){const k=p%d,E=p/d|0;u.spawn(k+Math.random(),E+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.6,1,.45,.15,.55,-6,.8)}f[p]=y}const b=this.gl,x=this.statePrev;this.statePrev=this.stateCur,this.stateCur=x,b.bindTexture(b.TEXTURE_2D,this.stateCur),b.texSubImage2D(b.TEXTURE_2D,0,0,0,this.gw,this.gh,b.RGBA,b.UNSIGNED_BYTE,h),s&&(b.bindTexture(b.TEXTURE_2D,this.statePrev),b.texSubImage2D(b.TEXTURE_2D,0,0,0,this.gw,this.gh,b.RGBA,b.UNSIGNED_BYTE,h)),b.bindTexture(b.TEXTURE_2D,this.blueTex),b.texSubImage2D(b.TEXTURE_2D,0,0,0,this.gw,this.gh,b.RED,b.UNSIGNED_BYTE,c),this.packMs=this.packMs*.9+(performance.now()-i)*.1}events(e,s,i,t,o,r,n){const c=this.particles,h=e+.5,f=s+.5,u=Math.random();if(t===m.CRYSTAL&&i===m.FEED){if(u<.3){const d=ma[o&3];c.burst(h,f,1,3,.7,d[0]*1.2,d[1]*1.2,d[2]*1.2,.35)}}else if(t===m.MESH&&n===m.MESH&&i!==m.MESH)u<.6&&c.burst(h,f,2,5,.6,.75,.6,1.4,.4);else if(t===m.REPLICATOR&&i===m.FEED){if(u<.35){const d=va(o);c.burst(h,f,1,2.5,.9,d[0]*1.3,d[1]*1.3,d[2]*1.3,.45)}}else i===m.MESH&&t===m.FEED&&r>.7?u<.7&&c.burst(h,f,2,7,1,1.2,.5,.12,.45,-5):i===m.CRYSTAL&&t===m.FEED?u<.3&&c.burst(h,f,1,2,.8,.5,.75,1,.4,-3):t===m.EMPTY&&(i===m.MESH||i===m.CRYSTAL||i===m.WALL)&&u<.25&&c.burst(h,f,1,6,.5,.6,.65,.9,.3,4)}fullscreen(){const e=this.gl;e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,s,i){const t=this.gl;t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,s),i&&t.uniform1i(i,e)}draw(e,s,i){const t=this.gl;if(this.lost||t.isContextLost())return;this.applyQuality();const o=this.scene,r=Math.min(Math.max(i,0),100)/1e3;this.time=(this.time+r)%3600;const n=this.needReset||e!==this.lastWorld||e.tick<this.lastTick||e.tick-this.lastTick>16;this.needReset=!1,n&&this.particles.clear(),this.lastWorld=e,this.lastTick=e.tick,this.upload(e,n);const c=this.anim[this.animIdx],h=this.anim[this.animIdx^1];this.animIdx^=1,t.disable(t.BLEND),t.bindFramebuffer(t.FRAMEBUFFER,h.fb),t.viewport(0,0,this.gw,this.gh);let f=this.pAnim;t.useProgram(f.prog),this.bindTex(0,this.stateCur,f.u.uCur),this.bindTex(1,this.statePrev,f.u.uPrev),this.bindTex(2,this.blueTex,f.u.uBlue),this.bindTex(3,c.tex[0],f.u.uAnimA),this.bindTex(4,c.tex[1],f.u.uAnimB),t.uniform1f(f.u.uDt,r),t.uniform1f(f.u.uReset,n?1:0),t.uniform2i(f.u.uGrid,this.gw,this.gh),this.fullscreen();const u=this.fboScale,d=this.view.rect;t.bindFramebuffer(t.FRAMEBUFFER,o.fb),t.viewport(0,0,o.w,o.h),f=this.pScene,t.useProgram(f.prog),this.bindTex(0,h.tex[0],f.u.uAnimA),this.bindTex(1,h.tex[1],f.u.uAnimB),this.bindTex(2,this.glow,f.u.uGlow),t.uniform2i(f.u.uGrid,this.gw,this.gh),t.uniform2f(f.u.uRes,o.w,o.h),t.uniform3f(f.u.uView,d.x*u,d.y*u,d.scale*u),t.uniform1f(f.u.uTime,this.time);const v=this.touch;v.s+=((v.on?1:0)-v.s)*(1-Math.exp(-r*(v.on?14:4))),t.uniform4f(f.u.uTouch,v.x,v.y,v.s,0),t.uniform1f(f.u.uHeatView,this.heatView?1:0),t.uniform1f(f.u.uDetail,it[this.quality.level].detail),this.fullscreen();const b=this.particles;b.update(r,e.params.gx*20,e.params.gy*20),b.count>0&&(t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),f=this.pPart,t.useProgram(f.prog),t.uniform2f(f.u.uRes,o.w,o.h),t.uniform3f(f.u.uView,d.x*u,d.y*u,d.scale*u),t.bindVertexArray(this.partVao),t.bindBuffer(t.ARRAY_BUFFER,this.partBuf),t.bufferSubData(t.ARRAY_BUFFER,0,b.data,0,b.count*ot),t.drawArrays(t.POINTS,0,b.count),t.disable(t.BLEND));const x=(w,T,_,k)=>{t.bindFramebuffer(t.FRAMEBUFFER,k.fb),t.viewport(0,0,k.w,k.h);const E=this.pDown;t.useProgram(E.prog),this.bindTex(0,w,E.u.uSrc),t.uniform2f(E.u.uTexel,1/T,1/_),this.fullscreen()},p=w=>{const T=this.pBlur;t.useProgram(T.prog),t.bindFramebuffer(t.FRAMEBUFFER,w[1].fb),t.viewport(0,0,w[1].w,w[1].h),this.bindTex(0,w[0].tex[0],T.u.uSrc),t.uniform2f(T.u.uDir,1/w[0].w,0),this.fullscreen(),t.bindFramebuffer(t.FRAMEBUFFER,w[0].fb),this.bindTex(0,w[1].tex[0],T.u.uSrc),t.uniform2f(T.u.uDir,0,1/w[0].h),this.fullscreen()};x(o.tex[1],o.w,o.h,this.b1[0]),p(this.b1);const y=this.b2.length===2;y&&(x(this.b1[0].tex[0],this.b1[0].w,this.b1[0].h,this.b2[0]),p(this.b2)),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),f=this.pComp,t.useProgram(f.prog),this.bindTex(0,o.tex[0],f.u.uScene),this.bindTex(1,this.b1[0].tex[0],f.u.uBloom1),this.bindTex(2,y?this.b2[0].tex[0]:this.black,f.u.uBloom2),t.uniform1f(f.u.uBloom2On,y?1:0),t.uniform1f(f.u.uBloomGain,1),t.uniform2f(f.u.uRes,this.canvas.width,this.canvas.height),this.fullscreen(),this.glow=y?this.b2[0].tex[0]:this.b1[0].tex[0]}snap(){this.needReset=!0}stats(){return{renderer:"gl",quality:it[this.quality.level].name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],particles:this.particles.count,packMs:Math.round(this.packMs*1e3)/1e3,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const ci=1,li=2,Jt=5,Rs=6e3,ga=7,xa=3,ya=3.2,Wt=(()=>{const a=[];for(let e=-3;e<=3;e++)for(let s=-3;s<=3;s++){if(s===0&&e===0)continue;const i=s*s+e*e;i<=10&&a.push([s,e,i])}return a.sort((e,s)=>e[2]-s[2]||Math.abs(e[0]*e[1])-Math.abs(s[0]*s[1])||e[1]-s[1]||e[0]-s[0]),a.map(([e,s])=>[e,s])})();function Ms(a){let e=a+2654435769|0;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)&255}class wa{constructor(e,s){l(this,"ox");l(this,"oy");l(this,"grow");l(this,"seed");l(this,"prevType");l(this,"events",new Int32Array(Rs*Jt));l(this,"eventCount",0);l(this,"moves",0);l(this,"births",0);l(this,"deaths",0);l(this,"pOx");l(this,"pOy");l(this,"pGrow");l(this,"pSeed");l(this,"dep");l(this,"frame",0);l(this,"started",!1);this.w=e,this.h=s;const i=e*s;this.ox=new Float32Array(i),this.oy=new Float32Array(i),this.grow=new Float32Array(i),this.seed=new Uint8Array(i),this.prevType=new Uint8Array(i),this.pOx=new Float32Array(i),this.pOy=new Float32Array(i),this.pGrow=new Float32Array(i),this.pSeed=new Uint8Array(i),this.dep=new Int32Array(i)}reset(e){const s=e.n;this.prevType.set(e.type),this.ox.fill(0),this.oy.fill(0),this.grow.fill(1);for(let i=0;i<s;i++)this.seed[i]=Ms(i);this.dep.fill(0),this.eventCount=0,this.started=!0}emit(e,s,i,t){if(this.eventCount>=Rs)return;const o=this.eventCount++*Jt,r=this.events;r[o]=e,r[o+1]=s%this.w,r[o+2]=s/this.w|0,r[o+3]=i,r[o+4]=t}update(e,s,i=!1){if(i||!this.started){this.reset(e);return}const t=this.w,o=this.h,r=e.n,n=e.type,c=this.prevType,h=this.dep,f=++this.frame;this.eventCount=0,this.moves=this.births=this.deaths=0,this.pOx.set(this.ox),this.pOy.set(this.oy),this.pGrow.set(this.grow),this.pSeed.set(this.seed);for(let p=0;p<r;p++){const y=c[p];y!==m.EMPTY&&n[p]!==y&&(h[p]=f)}for(let p=0;p<r;p++){const y=n[p],w=c[p];if(y===w||y===m.EMPTY)continue;const T=p%t,_=p/t|0;let k=-1;for(let E=0;E<Wt.length;E++){const F=T+Wt[E][0],R=_+Wt[E][1];if(F<0||R<0||F>=t||R>=o)continue;const A=R*t+F;if(h[A]===f&&c[A]===y){k=A;break}}if(k>=0){h[k]=-f;let E=this.pOx[k]+(k%t-T),F=this.pOy[k]+((k/t|0)-_);Math.hypot(E,F)>xa&&(E=F=0),this.ox[p]=E,this.oy[p]=F,this.grow[p]=this.pGrow[k],this.seed[p]=this.pSeed[k],this.moves++}else this.ox[p]=0,this.oy[p]=0,this.grow[p]=0,this.seed[p]=Ms(p+e.tick*7919),this.births++,this.emit(ci,p,y,w)}for(let p=0;p<r;p++)h[p]===f&&n[p]===m.EMPTY&&(this.deaths++,this.emit(li,p,c[p],m.EMPTY),this.ox[p]=this.oy[p]=0);const u=Math.exp(-22*Math.max(0,Math.min(s,.1))),d=ya*Math.max(0,Math.min(s,.1)),v=this.ox,b=this.oy,x=this.grow;for(let p=0;p<r;p++){if(n[p]===m.EMPTY){(v[p]!==0||b[p]!==0)&&(v[p]=b[p]=0);continue}let y=v[p],w=b[p];(y!==0||w!==0)&&(y*=u,w*=u,y*y+w*w<1e-5&&(y=w=0),v[p]=y,b[p]=w),x[p]<1&&(x[p]=Math.min(1,x[p]+d))}c.set(n)}}function Ea(a,e,s){const i=a.w,t=a.h,o=s*i+e,r=a.type[o];let n=0;if(r===m.WALL)for(let c=0;c<8;c++){const h=e+Te[c],f=s+Re[c];h>=0&&f>=0&&h<i&&f<t&&a.type[f*i+h]===m.WALL&&(n|=1<<c)}else if(r===m.MESH)for(let c=0;c<8;c+=2){const h=e+Te[c],f=s+Re[c];if(h<0||f<0||h>=i||f>=t)continue;const u=a.type[f*i+h];(u===m.MESH||u===m.WALL)&&(n|=1<<c)}else if(r===m.CRYSTAL){const c=a.gene[o]&3,h=Qs[c];for(let f=0;f<h.length;f++){const u=h[f],d=e+Te[u],v=s+Re[u];if(d<0||v<0||d>=i||v>=t)continue;const b=v*i+d;a.type[b]===m.CRYSTAL&&(a.gene[b]&3)===c&&(n|=1<<u)}}else if(r===m.REPLICATOR||r===m.HEATER){const c=a.gene[o];for(let h=0;h<8;h++){const f=e+Te[h],u=s+Re[h];if(f<0||u<0||f>=i||u>=t)continue;const d=u*i+f;a.type[d]===r&&(r===m.HEATER||a.gene[d]===c)&&(n|=1<<h)}}else if(r===m.EMPTY&&a.blue[o]===m.MESH)for(let c=0;c<8;c+=2){const h=e+Te[c],f=s+Re[c];if(h<0||f<0||h>=i||f>=t)continue;const u=f*i+h;(a.blue[u]===m.MESH||a.type[u]===m.MESH)&&(n|=1<<c)}return n}const rs=`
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
`,mt=`#version 300 es
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,_a=`#version 300 es
precision highp float;
${rs}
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
}`,Aa=`#version 300 es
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
}`,Ta=`#version 300 es
precision highp float;
${rs}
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
}`,ks=`#version 300 es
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
}`,Ra=`#version 300 es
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
}`,Ma=`#version 300 es
precision mediump float;
in vec4 vCol;
out vec4 o;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  o = vec4(vCol.rgb * exp(-r2 * 4.0) * vCol.a * 0.55, 0.0);
}`,ka=`#version 300 es
precision mediump float;
uniform vec4 uColor;
out vec4 o;
void main() { o = uColor; }`,Sa=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel;
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,Fa=`#version 300 es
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
}`,La=`#version 300 es
precision highp float;
${rs}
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
}`,es=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:300,detail:0,trails:!1,distort:!1,shadows:!1},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:900,detail:.6,trails:!0,distort:!1,shadows:!0},{name:"High",pixelRatio:2,bloomLevels:2,particles:1800,detail:1,trails:!0,distort:!0,shadows:!0},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:2600,detail:1,trails:!0,distort:!0,shadows:!0}],Ge=20,Ca=3e3,Ss=260,Da=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function Ba(a,e,s){const i=e*Math.min(s,1-s),t=o=>{const r=(o+a/30)%12;return s-i*Math.max(-1,Math.min(r-3,9-r,1))};return[t(0),t(8),t(4)]}function Fs(a){const e=[190,140,40,0][Et(a)]+yt(a)*6-at(a)*4;return Ba((e+360)%360,.85,.55)}const Na=[0,255,170,235,235,210,220,0];class Pa{constructor(e,s,i,t){l(this,"kind","living");l(this,"canvas");l(this,"view");l(this,"heatView",!1);l(this,"onLost",null);l(this,"onRestored",null);l(this,"lost",!1);l(this,"restores",0);l(this,"s");l(this,"gw");l(this,"gh");l(this,"tracker");l(this,"inst");l(this,"f32");l(this,"u8");l(this,"i8");l(this,"fieldData");l(this,"count",0);l(this,"particles",new ri(Ca));l(this,"touch",{x:0,y:0,s:0,on:!1});l(this,"time",0);l(this,"lastWorld",null);l(this,"lastTick",-1);l(this,"needReset",!0);l(this,"levelApplied",-1);l(this,"fboScale",1);l(this,"trailClear",!0);l(this,"ticksPerFrame",1);l(this,"totals",{moves:0,births:0,deaths:0,resets:0,frames:0});l(this,"packMs",0);l(this,"skip",0);l(this,"trackMs",0);this.quality=t,this.canvas=e,this.gw=s,this.gh=i,this.view=new qt(s,i);const o=s*i;this.tracker=new wa(s,i),this.inst=new ArrayBuffer(o*Ge),this.f32=new Float32Array(this.inst),this.u8=new Uint8Array(this.inst),this.i8=new Int8Array(this.inst),this.fieldData=new Uint8Array(o*2);const r=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!r)throw new Error("WebGL 2 unavailable");this.initGL(r),e.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(r),this.lost=!1,this.restores++,this.levelApplied=-1,this.needReset=!0,this.onRestored?.()}catch(n){console.warn("v3 renderer could not rebuild after context restore",n)}})}initGL(e){const s=(d,v)=>{if(!d)throw new Error(v+" alloc failed");return d},i=s(e.createVertexArray(),"vao");e.bindVertexArray(i);const t=s(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const o=s(e.createVertexArray(),"vao");e.bindVertexArray(o);const r=s(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const n=s(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,this.inst.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,Ge,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!1,Ge,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!1,Ge,12),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,2,e.BYTE,!0,Ge,16),e.vertexAttribDivisor(4,1);const c=s(e.createVertexArray(),"vao");e.bindVertexArray(c);const h=s(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferData(e.ARRAY_BUFFER,this.particles.data.byteLength,e.DYNAMIC_DRAW);const f=ot*4;e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,f,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,f,8),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,f,24),e.bindVertexArray(null),e.pixelStorei(e.UNPACK_ALIGNMENT,1);const u=$e(e,1,1,!0,new Uint8Array([0,0,0,255]));this.s={gl:e,quad:i,bodyVao:o,bodyBuf:n,partVao:c,partBuf:h,pBg:j(e,mt,_a,"v3.background"),pBody:j(e,Aa,Ta,"v3.body"),pPart:j(e,ks,Ra,"v3.particles"),pTrail:j(e,ks,Ma,"v3.trail"),pSolid:j(e,mt,ka,"v3.solid"),pDown:j(e,mt,Sa,"v3.down"),pBlur:j(e,mt,Fa,"v3.blur"),pComp:j(e,mt,La,"v3.composite"),field:$e(e,this.gw,this.gh,!0,this.fieldData,e.RG8,e.RG),black:u,scene:null,b1:[],b2:[],trail:null,glow:u}}get level(){return es[this.quality.level]}resize(e,s,i,t=0,o=0,r=0,n=0){this.view.layout(e,s,i,t,o,r,n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${s}px`,this.levelApplied=-1}applyQuality(){const e=this.quality.level;if(e===this.levelApplied)return;this.levelApplied=e;const s=this.s,i=s.gl,t=es[e],o=this.view,r=t.pixelRatio===0?o.dpr:Math.min(o.dpr,t.pixelRatio),n=Math.max(1,Math.round(o.cssW*r)),c=Math.max(1,Math.round(o.cssH*r));(this.canvas.width!==n||this.canvas.height!==c)&&(this.canvas.width=n,this.canvas.height=c),this.fboScale=r,Xe(i,s.scene),s.b1.forEach(u=>Xe(i,u)),s.b2.forEach(u=>Xe(i,u)),Xe(i,s.trail),s.scene=xe(i,n,c,!0,2);const h=Math.max(1,Math.round(n/4)),f=Math.max(1,Math.round(c/4));s.b1=[xe(i,h,f,!0),xe(i,h,f,!0)],s.b2=t.bloomLevels>1?[xe(i,Math.max(1,h>>1),Math.max(1,f>>1),!0),xe(i,Math.max(1,h>>1),Math.max(1,f>>1),!0)]:[],s.trail=t.trails?xe(i,Math.max(1,n>>1),Math.max(1,c>>1),!0):null,this.trailClear=!0,s.glow=s.black,this.particles.cap=t.particles}setTouch(e,s,i){this.touch.x=e,this.touch.y=s,this.touch.on=i}pack(e){const s=performance.now(),{type:i,energy:t,gene:o,temp:r,blue:n}=e,c=e.w,h=this.tracker,f=this.f32,u=this.u8,d=this.i8,v=this.fieldData,b=this.particles,x=b.count<b.cap;let p=0;for(let y=0;y<e.n;y++){const w=i[y],T=r[y],_=T<=0?0:T>=1?255:T*255|0;v[y*2+1]=_;const k=w===m.EMPTY&&n[y]===m.MESH;if(w===m.EMPTY&&!k){v[y*2]=0;continue}const E=k?ga:w;v[y*2]=Na[E];const F=y%c,R=y/c|0,A=h.ox[y],g=h.oy[y],M=p*5;f[M]=F+.5+A,f[M+1]=R+.5+g;const S=p*Ge;u[S+8]=E,u[S+9]=t[y],u[S+10]=o[y],u[S+11]=_,u[S+12]=Ea(e,F,R),u[S+13]=h.seed[y],u[S+14]=k?255:h.grow[y]*255|0,u[S+15]=0;const D=A*42,B=g*42;d[S+16]=D>127?127:D<-127?-127:D|0,d[S+17]=B>127?127:B<-127?-127:B|0,p++,x&&w===m.HEATER&&Math.random()<.006&&b.spawn(F+Math.random(),R+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.7,1.3,.5,.15,.5,-6,.8)}this.count=p,this.packMs=this.packMs*.9+(performance.now()-s)*.1}events(e){const s=this.tracker,i=this.particles,t=s.eventCount;if(t===0||i.count>=i.cap)return;const o=t>Ss?Ss/t:1,r=s.events,n=e.w;for(let c=0;c<t;c++){if(o<1&&Math.random()>o)continue;const h=c*Jt,f=r[h],u=r[h+1],d=r[h+2],v=r[h+3],b=r[h+4],x=u+.5,p=d+.5,y=d*n+u;if(f===ci)if(v===m.CRYSTAL&&b===m.FEED){const w=Da[e.gene[y]&3];i.burst(x,p,2,2.6,.55,w[0]*1.5,w[1]*1.5,w[2]*1.5,.32)}else if(v===m.MESH&&e.blue[y]===m.MESH&&b===m.EMPTY)for(let w=0;w<4;w++){const T=Math.random()*Math.PI*2,_=1.3+Math.random()*.6;i.spawn(x+Math.cos(T)*_,p+Math.sin(T)*_,-Math.cos(T)*_*3.2,-Math.sin(T)*_*3.2,.32,.9,.75,1.7,.36,0,.6)}else if(v===m.REPLICATOR&&b===m.FEED){const w=Fs(e.gene[y]);i.burst(x,p,2,2.2,.8,w[0]*1.4,w[1]*1.4,w[2]*1.4,.38)}else v===m.FEED&&b===m.MESH?(i.burst(x,p,3,6,1,1.4,.55,.14,.42,-5),i.burst(x,p,1,4,.7,.6,.45,1,.3,6)):v===m.FEED&&b===m.CRYSTAL?i.burst(x,p,2,2.5,.8,.55,.85,1.2,.3,4):b===m.EMPTY&&this.ticksPerFrame<=2&&Math.random()<.35&&i.burst(x,p,1,1.2,.35,.7,.75,.95,.3);else if(f===li)if(v===m.FEED)for(let w=0;w<8;w+=2){const T=u+(w===0?1:w===4?-1:0),_=d+(w===2?1:w===6?-1:0);if(T<0||_<0||T>=n||_>=e.h)continue;if(e.type[_*n+T]===m.MESH){i.spawn(x,p,(T-u)*5,(_-d)*5,.28,.95,.75,1.3,.32,0,.5);break}}else if(v===m.MESH||v===m.CRYSTAL||v===m.WALL){const w=v===m.MESH?[.6,.48,1.1]:v===m.CRYSTAL?[.5,.9,1.2]:[.45,.5,.62];i.burst(x,p,3,5,.9,w[0],w[1],w[2],.34,7)}else if(v===m.REPLICATOR){const w=Fs(e.gene[y]);i.burst(x,p,1,1.5,1.1,w[0]*.6,w[1]*.6,w[2]*.6,.4,-1)}else v===m.HEATER&&i.burst(x,p,3,4,.8,1.4,.5,.15,.4,-4);if(i.count>=i.cap)break}}fullscreen(){const e=this.s.gl;e.bindVertexArray(this.s.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,s,i){const t=this.s.gl;t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,s),i&&t.uniform1i(i,e)}draw(e,s,i){const t=this.s,o=t.gl;if(this.lost||o.isContextLost())return;this.applyQuality();const r=t.scene,n=this.level,c=Math.min(Math.max(i,0),100)/1e3;this.time=(this.time+c)%3600;const h=e.tick-this.lastTick,f=this.needReset||e!==this.lastWorld||h<0||h>48;this.ticksPerFrame=h>0&&!f?h:this.ticksPerFrame,this.needReset=!1,f&&(this.particles.clear(),this.trailClear=!0),this.lastWorld=e,this.lastTick=e.tick;const u=performance.now();this.tracker.update(e,c,f);const d=this.totals;d.frames++,f?d.resets++:(d.moves+=this.tracker.moves,d.births+=this.tracker.births,d.deaths+=this.tracker.deaths),f||this.events(e),this.trackMs=this.trackMs*.9+(performance.now()-u)*.1,this.pack(e),this.particles.update(c,e.params.gx*20,e.params.gy*20),o.bindTexture(o.TEXTURE_2D,t.field),o.texSubImage2D(o.TEXTURE_2D,0,0,0,this.gw,this.gh,o.RG,o.UNSIGNED_BYTE,this.fieldData),o.bindBuffer(o.ARRAY_BUFFER,t.bodyBuf),o.bufferSubData(o.ARRAY_BUFFER,0,this.u8,0,this.count*Ge);const v=this.particles;v.count>0&&(o.bindBuffer(o.ARRAY_BUFFER,t.partBuf),o.bufferSubData(o.ARRAY_BUFFER,0,v.data,0,v.count*ot));const b=this.fboScale,x=this.view.rect,p=x.x*b,y=x.y*b,w=x.scale*b,T=this.touch;T.s+=((T.on?1:0)-T.s)*(1-Math.exp(-c*(T.on?14:4))),o.disable(o.BLEND),o.bindFramebuffer(o.FRAMEBUFFER,r.fb),o.viewport(0,0,r.w,r.h);let _=t.pBg;o.useProgram(_.prog),o.uniform2f(_.u.uRes,r.w,r.h),o.uniform3f(_.u.uView,p,y,w),o.uniform2f(_.u.uGrid,this.gw,this.gh),this.bindTex(0,t.field,_.u.uField),this.bindTex(1,t.glow,_.u.uGlow),o.uniform1f(_.u.uTime,this.time),o.uniform4f(_.u.uTouch,T.x,T.y,T.s,0),o.uniform1f(_.u.uShadows,n.shadows?1:0),o.uniform1f(_.u.uDetail,n.detail),this.fullscreen(),this.count>0&&!(this.skip&1)&&(o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),_=t.pBody,o.useProgram(_.prog),o.uniform2f(_.u.uRes,r.w,r.h),o.uniform3f(_.u.uView,p,y,w),o.uniform1f(_.u.uScale,w),o.uniform1f(_.u.uTime,this.time),this.bindTex(0,t.glow,_.u.uGlow),o.uniform4f(_.u.uTouch,T.x,T.y,T.s,0),o.uniform1f(_.u.uDetail,n.detail),o.uniform1f(_.u.uHeatView,this.heatView?1:0),o.bindVertexArray(t.bodyVao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,this.count)),v.count>0&&!(this.skip&2)&&(o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),_=t.pPart,o.useProgram(_.prog),o.uniform2f(_.u.uRes,r.w,r.h),o.uniform3f(_.u.uView,p,y,w),o.uniform1f(_.u.uSizeK,2.4),o.bindVertexArray(t.partVao),o.drawArrays(o.POINTS,0,v.count));const k=t.trail;if(k){o.bindFramebuffer(o.FRAMEBUFFER,k.fb),o.viewport(0,0,k.w,k.h),this.trailClear&&(o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),this.trailClear=!1),o.enable(o.BLEND),_=t.pSolid,o.useProgram(_.prog);const M=1-Math.pow(1-.16,c*60);if(o.blendFunc(o.ZERO,o.ONE_MINUS_SRC_ALPHA),o.uniform4f(_.u.uColor,0,0,0,Math.min(1,Math.max(.02,M))),this.fullscreen(),o.blendEquation(o.FUNC_REVERSE_SUBTRACT),o.blendFunc(o.ONE,o.ONE),o.uniform4f(_.u.uColor,1.5/255,1.5/255,1.5/255,0),this.fullscreen(),o.blendEquation(o.FUNC_ADD),v.count>0){_=t.pTrail,o.useProgram(_.prog),o.uniform2f(_.u.uRes,k.w,k.h);const S=k.w/r.w;o.uniform3f(_.u.uView,p*S,y*S,w*S),o.uniform1f(_.u.uSizeK,2),o.bindVertexArray(t.partVao),o.drawArrays(o.POINTS,0,v.count)}}o.disable(o.BLEND);const E=(g,M,S,D)=>{o.bindFramebuffer(o.FRAMEBUFFER,D.fb),o.viewport(0,0,D.w,D.h);const B=t.pDown;o.useProgram(B.prog),this.bindTex(0,g,B.u.uSrc),o.uniform2f(B.u.uTexel,1/M,1/S),this.fullscreen()},F=g=>{const M=t.pBlur;o.useProgram(M.prog),o.bindFramebuffer(o.FRAMEBUFFER,g[1].fb),o.viewport(0,0,g[1].w,g[1].h),this.bindTex(0,g[0].tex[0],M.u.uSrc),o.uniform2f(M.u.uDir,1/g[0].w,0),this.fullscreen(),o.bindFramebuffer(o.FRAMEBUFFER,g[0].fb),this.bindTex(0,g[1].tex[0],M.u.uSrc),o.uniform2f(M.u.uDir,0,1/g[0].h),this.fullscreen()};E(r.tex[1],r.w,r.h,t.b1[0]),F(t.b1);const R=t.b2.length===2;R&&(E(t.b1[0].tex[0],t.b1[0].w,t.b1[0].h,t.b2[0]),F(t.b2)),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,this.canvas.width,this.canvas.height),_=t.pComp,o.useProgram(_.prog),this.bindTex(0,r.tex[0],_.u.uScene),this.bindTex(1,t.b1[0].tex[0],_.u.uBloom1),this.bindTex(2,R?t.b2[0].tex[0]:t.black,_.u.uBloom2),this.bindTex(3,k?k.tex[0]:t.black,_.u.uTrail),this.bindTex(4,t.field,_.u.uField),o.uniform1f(_.u.uBloom2On,R?1:0),o.uniform1f(_.u.uTrailOn,k?1:0),o.uniform1f(_.u.uDistort,n.distort?1:0),o.uniform2f(_.u.uRes,this.canvas.width,this.canvas.height);const A=this.canvas.width/r.w;o.uniform3f(_.u.uView,p*A,y*A,w*A),o.uniform2f(_.u.uGrid,this.gw,this.gh),o.uniform1f(_.u.uTime,this.time),this.fullscreen(),t.glow=R?t.b2[0].tex[0]:t.b1[0].tex[0]}snap(){this.needReset=!0}stats(){const e=this.level;return{renderer:"living",engine:"v3",quality:e.name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],bodies:this.count,particles:this.particles.count,moves:this.tracker.moves,births:this.tracker.births,deaths:this.tracker.deaths,ticksPerFrame:this.ticksPerFrame,totals:{...this.totals},packMs:Math.round(this.packMs*1e3)/1e3,trackMs:Math.round(this.trackMs*1e3)/1e3,trails:e.trails,distort:e.distort,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.s.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const Ft=()=>{const a=new Float32Array(16);return a[0]=a[5]=a[10]=a[15]=1,a};function Ua(a,e,s){for(let i=0;i<4;i++){const t=s[i*4],o=s[i*4+1],r=s[i*4+2],n=s[i*4+3];a[i*4]=e[0]*t+e[4]*o+e[8]*r+e[12]*n,a[i*4+1]=e[1]*t+e[5]*o+e[9]*r+e[13]*n,a[i*4+2]=e[2]*t+e[6]*o+e[10]*r+e[14]*n,a[i*4+3]=e[3]*t+e[7]*o+e[11]*r+e[15]*n}return a}function Ia(a,e,s,i,t,o=0,r=0){const n=1/Math.tan(e/2);return a.fill(0),a[0]=n/s,a[5]=n,a[8]=-o,a[9]=-r,a[10]=(t+i)/(i-t),a[11]=-1,a[14]=2*t*i/(i-t),a}function Va(a,e,s,i,t,o,r,n=0,c=1,h=0){let f=e-t,u=s-o,d=i-r,v=Math.hypot(f,u,d)||1;f/=v,u/=v,d/=v;let b=c*d-h*u,x=h*f-n*d,p=n*u-c*f;v=Math.hypot(b,x,p)||1,b/=v,x/=v,p/=v;const y=u*p-d*x,w=d*b-f*p,T=f*x-u*b;return a[0]=b,a[1]=y,a[2]=f,a[3]=0,a[4]=x,a[5]=w,a[6]=u,a[7]=0,a[8]=p,a[9]=T,a[10]=d,a[11]=0,a[12]=-(b*e+x*s+p*i),a[13]=-(y*e+w*s+T*i),a[14]=-(f*e+u*s+d*i),a[15]=1,a}function za(a,e){const s=e[0],i=e[1],t=e[2],o=e[3],r=e[4],n=e[5],c=e[6],h=e[7],f=e[8],u=e[9],d=e[10],v=e[11],b=e[12],x=e[13],p=e[14],y=e[15],w=s*n-i*r,T=s*c-t*r,_=s*h-o*r,k=i*c-t*n,E=i*h-o*n,F=t*h-o*c,R=f*x-u*b,A=f*p-d*b,g=f*y-v*b,M=u*p-d*x,S=u*y-v*x,D=d*y-v*p;let B=w*D-T*S+_*M+k*g-E*A+F*R;return B?(B=1/B,a[0]=(n*D-c*S+h*M)*B,a[1]=(t*S-i*D-o*M)*B,a[2]=(x*F-p*E+y*k)*B,a[3]=(d*E-u*F-v*k)*B,a[4]=(c*g-r*D-h*A)*B,a[5]=(s*D-t*g+o*A)*B,a[6]=(p*_-b*F-y*T)*B,a[7]=(f*F-d*_+v*T)*B,a[8]=(r*S-n*g+h*R)*B,a[9]=(i*g-s*S-o*R)*B,a[10]=(b*E-x*_+y*w)*B,a[11]=(u*_-f*E-v*w)*B,a[12]=(n*A-r*M-c*R)*B,a[13]=(s*M-i*A+t*R)*B,a[14]=(x*T-b*k-p*w)*B,a[15]=(f*k-u*T+d*w)*B,a):null}const ts=(a,e,s)=>a<e?e:a>s?s:a,Oa=(a,e,s)=>{const i=ts((s-a)/(e-a),0,1);return i*i*(3-2*i)},Ls=1.2;class qa extends qt{constructor(){super(...arguments);l(this,"proj",Ft());l(this,"viewM",Ft());l(this,"viewProj",Ft());l(this,"inv",Ft());l(this,"eye",[0,0,1]);l(this,"fovy",34*Math.PI/180);l(this,"basePitch",.2);l(this,"macroPitch",.58);l(this,"orbit",{yaw:0,pitch:0});l(this,"near",1);l(this,"far",2e3)}update(){const s=this.fit,i=this.camera,t=s.scale*i.zoom,o=Math.tan(this.fovy/2),r=this.cssH/(t*2*o),n=ts(this.basePitch+this.macroPitch*Oa(1,6,i.zoom)+this.orbit.pitch,-.2,1.2),c=ts(this.orbit.yaw,-.9,.9),h=i.cx,f=-i.cy,u=Ls,d=h+r*Math.sin(c)*Math.cos(n),v=f+r*Math.sin(n),b=u+r*Math.cos(n)*Math.cos(c);this.eye=[d,v,b];const x=s.x+s.w/2,p=s.y+s.h/2,y=x/this.cssW*2-1,w=1-p/this.cssH*2;this.near=Math.max(.5,r*.05),this.far=r*4+400,Ia(this.proj,this.fovy,this.cssW/this.cssH,this.near,this.far,y,w),Va(this.viewM,d,v,b,h,f,u),Ua(this.viewProj,this.proj,this.viewM),za(this.inv,this.viewProj)}toGrid(s,i){this.update();const t=s/this.cssW*2-1,o=1-i/this.cssH*2,r=Cs(this.inv,t,o,-1),n=Cs(this.inv,t,o,1),c=n[2]-r[2],h=Math.abs(c)<1e-9?0:(Ls-r[2])/c,f=r[0]+(n[0]-r[0])*h,u=r[1]+(n[1]-r[1])*h;return{x:f,y:-u}}toCell(s,i){const t=this.toGrid(s,i),o=Math.floor(t.x),r=Math.floor(t.y);return o<0||r<0||o>=this.gw||r>=this.gh?null:{x:o,y:r}}project(s,i,t){const o=this.viewProj,r=o[0]*s+o[4]*i+o[8]*t+o[12],n=o[1]*s+o[5]*i+o[9]*t+o[13],c=o[3]*s+o[7]*i+o[11]*t+o[15];return{x:(r/c+1)/2*this.cssW,y:(1-n/c)/2*this.cssH}}}function Cs(a,e,s,i){const t=a[0]*e+a[4]*s+a[8]*i+a[12],o=a[1]*e+a[5]*s+a[9]*i+a[13],r=a[2]*e+a[6]*s+a[10]*i+a[14],n=a[3]*e+a[7]*s+a[11]*i+a[15];return[t/n,o/n,r/n]}const Vt=1,ns=2,rt=new Uint8Array(8);rt[m.MESH]=1;rt[m.CRYSTAL]=1;rt[m.REPLICATOR]=1;rt[m.WALL]=1;class Ha{constructor(e,s,i=600){l(this,"n");l(this,"presence");l(this,"visMat");l(this,"prevType");l(this,"field");l(this,"attr");l(this,"cls");l(this,"dyn");l(this,"wv");l(this,"waveAcc",0);l(this,"waveGain",0);l(this,"touch",{x:0,y:0,on:!1});l(this,"events");l(this,"lastTick",-1);l(this,"frames",0);l(this,"maxDepth",4);l(this,"shapes",[]);this.w=e,this.h=s,this.eventCap=i,this.n=e*s,this.presence=new Float32Array(this.n),this.visMat=new Uint8Array(this.n),this.prevType=new Uint8Array(this.n),this.field=new Uint8Array(this.n*4),this.attr=new Uint8Array(this.n*4),this.cls=new Uint8Array(this.n*4),this.dyn=new Float32Array(this.n*2),this.wv=new Float32Array(this.n),this.events={count:0,x:new Int16Array(i),y:new Int16Array(i),mat:new Uint8Array(i),kind:new Uint8Array(i)}}update(e,s){const i=this.n,t=e.type,o=this.presence,r=this.visMat,n=this.prevType,c=this.events;c.count=0;const h=this.lastTick<0||e.tick<this.lastTick||e.tick-this.lastTick>48,f=h?1:1-Math.exp(-s/65),u=h?1:1-Math.exp(-s/50),d=this.w;if(!h&&e.tick!==this.lastTick)for(let E=0;E<i;E++){const F=n[E],R=t[E];if(F!==R){if(c.count>=this.eventCap)break;if(rt[F]&&F!==m.WALL){const A=c.count++;c.x[A]=E%d,c.y[A]=E/d|0,c.mat[A]=F,c.kind[A]=Vt}else if(rt[R]&&R!==m.WALL){const A=c.count++;c.x[A]=E%d,c.y[A]=E/d|0,c.mat[A]=R,c.kind[A]=ns}}}const v=this.shapes,b=this.maxDepth,x=this.field,p=this.attr,y=this.cls,w=e.temp,T=e.energy,_=e.gene,k=e.params.ambient;for(let E=0;E<i;E++){const F=t[E];let R=o[E];F!==0?(r[E]!==F&&(r[E]===0&&(R=h?1:R),r[E]=F),R+=(1-R)*f):(R-=R*u,R<.004&&(R=0,r[E]=0)),o[E]=R,n[E]=F;const A=r[E],g=v[A],M=E*4;if(A===0||!g)x[M]=0,x[M+1]=0,x[M+3]=0;else{const B=R*g.cover;x[M]=B*255+.5|0,x[M+1]=B*g.depth/b*255+.5|0,x[M+3]=R*g.grain*255+.5|0}let S=(w[E]-Math.max(k,.3))*1.6;F===m.HEATER&&(S=1),x[M+2]=S<=0?0:S>=1?255:S*255|0;const D=R*255+.5|0;y[M]=A===m.REPLICATOR?D:0,y[M+1]=A===m.CRYSTAL?D:0,y[M+2]=A===m.MESH?D:0,y[M+3]=A===m.WALL||A===m.FEED||A===m.HEATER?D:0,p[M]=A,p[M+1]=T[E],p[M+2]=_[E],p[M+3]=Math.min(255,Math.max(0,w[E]*255))|0}return this.closeGaps(),this.deform(h?0:s),this.lastTick=e.tick,this.frames++,h}deform(e){const s=this.n,i=this.w,t=this.h,o=this.dyn,r=this.wv,n=this.events,c=this.presence;if(e<=0){o.fill(0),r.fill(0),this.waveAcc=0;return}const h=Math.exp(-e/280);for(let u=0;u<s;u++)o[u*2+1]*=h;const f=this.waveGain;for(let u=0;u<n.count;u++){const d=n.y[u]*i+n.x[u],v=n.kind[u]===Vt;o[d*2+1]=Math.max(o[d*2+1],v?.8:1),f>0&&(r[d]+=v?-40:30)}if(!(f<=0)){if(this.touch.on){const u=this.touch.x|0,d=this.touch.y|0;for(let v=-2;v<=2;v++)for(let b=-2;b<=2;b++){const x=u+b,p=d+v;x>0&&p>0&&x<i-1&&p<t-1&&(r[p*i+x]-=3*e/16.7)}}for(this.waveAcc=Math.min(this.waveAcc+e,67);this.waveAcc>=16.7;){this.waveAcc-=16.7;for(let u=1;u<t-1;u++){let d=u*i+1;for(let v=1;v<i-1;v++,d++){const b=o[d*2],x=o[(d-1)*2]+o[(d+1)*2]+o[(d-i)*2]+o[(d+i)*2]-4*b,p=c[d]>.3?.9:.55;r[d]=(r[d]+x*.2*60)*p-b*1.5}}for(let u=0;u<s;u++){const d=o[u*2]+r[u]/60;o[u*2]=d>1.5?1.5:d<-1.5?-1.5:d}}}}closeGaps(){const e=this.w,s=this.h,i=this.field,t=this.visMat,o=this.presence,r=this.maxDepth;for(let n=1;n<s-1;n++)for(let c=1;c<e-1;c++){const h=n*e+c,f=t[h];if(f===m.CRYSTAL||f===m.MESH||f===m.WALL)continue;const u=t[h-1],d=t[h+1],v=t[h-e],b=t[h+e],x=u===m.WALL||u===m.MESH||u===m.CRYSTAL?u:d===m.WALL||d===m.MESH||d===m.CRYSTAL?d:0;if(x&&(v===x||b===x?x:0)&&f!==m.FEED){const R=this.shapes[x];if(R&&R.cover>0){const A=.42*R.cover,g=h*4,M=A*255+.5|0;M>i[g]&&(i[g]=M,i[g+1]=Math.max(i[g+1],A*R.depth/r*255+.5|0))}}let y=0,w=0,T=0;for(let R=-1;R<=1;R++)for(let A=-1;A<=1;A++){if(!A&&!R)continue;const g=h+R*e+A,M=t[g];(M===m.CRYSTAL||M===m.MESH)&&(w===0||M===w)&&(w=M,y++,T+=o[g])}if(y<5)continue;const _=this.shapes[w];if(!_)continue;const k=T/y*.9*_.cover,E=h*4,F=k*255+.5|0;F>i[E]&&(i[E]=F,i[E+1]=Math.max(i[E+1],k*_.depth/r*255+.5|0),i[E+3]=0)}}}const Ds={metal:0,organic:1,nano:2,materials:3},gt={shape:{depth:0,cover:0,grain:0},albedo:[0,0,0],metal:0,rough:1,emit:0,emitColor:[0,0,0],special:0,sss:0},Z=a=>({...gt,...a});function Lt(a){const e=Math.hypot(a[0],a[1],a[2]);return[a[0]/e,a[1]/e,a[2]/e]}const Bs={metal:{id:"metal",name:"A · Programmable metal",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:Lt([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const a=[];return a[m.EMPTY]=gt,a[m.WALL]=Z({shape:{depth:3.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),a[m.FEED]=Z({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.46,special:3}),a[m.CRYSTAL]=Z({shape:{depth:2.9,cover:1,grain:0},albedo:[.14,.62,.58],metal:.15,rough:.05,special:1,emit:.1,emitColor:[.3,1,.85]}),a[m.MESH]=Z({shape:{depth:2.3,cover:1,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),a[m.REPLICATOR]=Z({shape:{depth:2.1,cover:1,grain:.15},albedo:[.92,.94,.97],metal:1,rough:.16,special:2}),a[m.HEATER]=Z({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:.55,emitColor:[1,.42,.12]}),a})()},organic:{id:"organic",name:"B · Artificial biology",maxDepth:4,iso:[.08,.66,.5,1],plate:[.02,0,.6,1],light:{dir:Lt([-.45,.7,.6]),color:[1,.95,.9]},exposure:1.15,bloom:.7,mats:(()=>{const a=[];return a[m.EMPTY]=gt,a[m.WALL]=Z({shape:{depth:3.2,cover:1,grain:0},albedo:[.62,.52,.42],rough:.5,sss:.9}),a[m.FEED]=Z({shape:{depth:1.9,cover:.95,grain:.85},albedo:[.92,.85,.42],rough:.3,special:3,sss:.6}),a[m.CRYSTAL]=Z({shape:{depth:2.8,cover:1,grain:0},albedo:[.5,.95,.95],rough:.15,special:1,sss:.75,emit:.2,emitColor:[.3,1,.9]}),a[m.MESH]=Z({shape:{depth:2.4,cover:1,grain:0},albedo:[.85,.38,.82],rough:.35,special:4,sss:.55}),a[m.REPLICATOR]=Z({shape:{depth:2.5,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.5}),a[m.HEATER]=Z({shape:{depth:2.6,cover:1,grain:0},albedo:[1,.32,.22],rough:.4,special:5,emit:1.4,emitColor:[1,.3,.12],sss:.8}),a})()},nano:{id:"nano",name:"C · Nanostructures",maxDepth:4,iso:[.16,.6,0,.35],plate:[.085,.35,.48,1],light:{dir:Lt([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const a=[];return a[m.EMPTY]=gt,a[m.WALL]=Z({shape:{depth:2.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),a[m.FEED]=Z({shape:{depth:0,cover:0,grain:0},albedo:[.95,.72,.38],metal:1,rough:.28,special:3}),a[m.CRYSTAL]=Z({shape:{depth:0,cover:0,grain:0},albedo:[.3,.95,.82],metal:.2,rough:.06,special:1}),a[m.MESH]=Z({shape:{depth:0,cover:0,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),a[m.REPLICATOR]=Z({shape:{depth:0,cover:0,grain:0},albedo:[.92,.94,.97],metal:1,rough:.12,special:2}),a[m.HEATER]=Z({shape:{depth:0,cover:0,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:1.6,emitColor:[1,.42,.12]}),a})()},materials:{id:"materials",name:"v5 · Advanced materials",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:Lt([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.6,wave:.45,shell:3.3,phys:1,mats:(()=>{const a=[];return a[m.EMPTY]=gt,a[m.WALL]=Z({shape:{depth:3.4,cover:1,grain:0},albedo:[.46,.48,.52],metal:1,rough:.3}),a[m.FEED]=Z({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.42,special:3}),a[m.CRYSTAL]=Z({shape:{depth:3.2,cover:1,grain:0},albedo:[.14,.62,.58],metal:0,rough:.03,special:1,emit:.12,emitColor:[.3,1,.85]}),a[m.MESH]=Z({shape:{depth:.9,cover:1,grain:0},albedo:[.56,.46,1],metal:.7,rough:.32,special:4}),a[m.REPLICATOR]=Z({shape:{depth:2.6,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.55}),a[m.HEATER]=Z({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.56,.36],metal:1,rough:.36,special:5,emit:.6,emitColor:[1,.42,.12]}),a})()}};function Ns(a){const e=new Float32Array(32),s=new Float32Array(32),i=new Float32Array(24);return a.mats.forEach((t,o)=>{t&&(e.set([...t.albedo,t.metal],o*4),s.set([t.rough,t.emit,t.special,t.sss],o*4),i.set(t.emitColor,o*3))}),{A:e,B:s,E:i}}function Ga(a,e,s,i,t){const o=Math.round((s-a)*t)+1,r=Math.round((i-e)*t)+1,n=new Float32Array(o*r*2);for(let f=0;f<r;f++)for(let u=0;u<o;u++){const d=(f*o+u)*2;n[d]=a+u/(o-1)*(s-a),n[d+1]=e+f/(r-1)*(i-e)}const c=new Uint32Array((o-1)*(r-1)*6);let h=0;for(let f=0;f<r-1;f++)for(let u=0;u<o-1;u++){const d=f*o+u,v=d+1,b=d+o,x=b+1;u+f&1?(c[h++]=d,c[h++]=b,c[h++]=v,c[h++]=v,c[h++]=b,c[h++]=x):(c[h++]=d,c[h++]=b,c[h++]=x,c[h++]=d,c[h++]=x,c[h++]=v)}return{pos:n,idx:c}}class Ie{constructor(){l(this,"p",[]);l(this,"n",[]);l(this,"i",[])}tri(e,s,i,t=!1,o){const r=this.p.length/3;let n,c,h;const f=s[0]-e[0],u=s[1]-e[1],d=s[2]-e[2],v=i[0]-e[0],b=i[1]-e[1],x=i[2]-e[2];n=u*x-d*b,c=d*v-f*x,h=f*b-u*v;const p=Math.hypot(n,c,h)||1;n/=p,c/=p,h/=p;for(const y of[e,s,i])if(this.p.push(y[0],y[1],y[2]),t&&o){const w=y[0]-o[0],T=y[1]-o[1],_=y[2]-o[2],k=Math.hypot(w,T,_)||1;this.n.push(w/k,T/k,_/k)}else this.n.push(n,c,h);this.i.push(r,r+1,r+2)}build(){return{pos:new Float32Array(this.p),nrm:new Float32Array(this.n),idx:new Uint16Array(this.i)}}}function Ya(a){const e=(1+Math.sqrt(5))/2;let s=[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]].map(t=>{const o=Math.hypot(t[0],t[1],t[2]);return[t[0]/o,t[1]/o,t[2]/o]}),i=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let t=0;t<a;t++){const o=new Map,r=(c,h)=>{const f=c<h?`${c}_${h}`:`${h}_${c}`,u=o.get(f);if(u!==void 0)return u;const d=[(s[c][0]+s[h][0])/2,(s[c][1]+s[h][1])/2,(s[c][2]+s[h][2])/2],v=Math.hypot(d[0],d[1],d[2]);return s.push([d[0]/v,d[1]/v,d[2]/v]),o.set(f,s.length-1),s.length-1},n=[];for(const[c,h,f]of i){const u=r(c,h),d=r(h,f),v=r(f,c);n.push([c,u,v],[h,d,u],[f,v,d],[u,d,v])}i=n,s=s.slice()}return{v:s,f:i}}function jt(a,e,s,i){const{v:t,f:o}=Ya(i);for(const[r,n,c]of o){const h=[r,n,c].map(u=>[e[0]+t[u][0]*s[0],e[1]+t[u][1]*s[1],e[2]+t[u][2]*s[2]]),f=a.p.length/3;for(let u=0;u<3;u++){const d=[r,n,c][u];a.p.push(h[u][0],h[u][1],h[u][2]);const v=t[d][0]/s[0],b=t[d][1]/s[1],x=t[d][2]/s[2],p=Math.hypot(v,b,x);a.n.push(v/p,b/p,x/p)}a.i.push(f,f+1,f+2)}}function Kt(a,e,s,i,t,o,r,n){const c=t/2,h=o/2,f=[];for(const u of[-1,1])for(const d of[-1,1])for(const v of[0,1]){const b=e+u*c,x=s+d*h,p=i+v*r;f.push([b-u*n,x,p],[b,x-d*n,p],[b,x,p-(v?1:-1)*n])}Pt(a,f)}function Ps(a,e,s,i,t,o){const r=[];for(const n of[-1,1])for(const c of[-1,1])for(const h of[0,1])r.push([a+n*i/2,e+c*t/2,s+h*o]);return r}function Pt(a,e){const s=e.length,i=[0,0,0];for(const n of e)i[0]+=n[0]/s,i[1]+=n[1]/s,i[2]+=n[2]/s;const t=[];for(let n=0;n<s;n++)for(let c=n+1;c<s;c++)for(let h=c+1;h<s;h++){const f=e[n],u=e[c],d=e[h],v=u[0]-f[0],b=u[1]-f[1],x=u[2]-f[2],p=d[0]-f[0],y=d[1]-f[1],w=d[2]-f[2];let T=b*w-x*y,_=x*p-v*w,k=v*y-b*p;const E=Math.hypot(T,_,k);if(E<1e-9)continue;T/=E,_/=E,k/=E;let F=0,R=0;for(let M=0;M<s;M++){const S=(e[M][0]-f[0])*T+(e[M][1]-f[1])*_+(e[M][2]-f[2])*k;if(S>1e-6?F++:S<-1e-6&&R++,F&&R)break}if(F&&R)continue;const A=(i[0]-f[0])*T+(i[1]-f[1])*_+(i[2]-f[2])*k,g=`${Math.round(T*1e4)},${Math.round(_*1e4)},${Math.round(k*1e4)}`;t.push([n,c,h,A>0?1:0,0]),t[t.length-1].key=g}const o=new Map,r=new Map;for(const n of t){const c=n.key,h=o.get(c)??new Set;h.add(n[0]),h.add(n[1]),h.add(n[2]),o.set(c,h),r.set(c,n[3])}for(const[n,c]of o){const[h,f,u]=n.split(",").map(F=>Number(F)/1e4);let d=[h,f,u];r.get(n)&&(d=[-h,-f,-u]);const v=[...c],b=[0,0,0];for(const F of v)b[0]+=e[F][0]/v.length,b[1]+=e[F][1]/v.length,b[2]+=e[F][2]/v.length;const x=Math.abs(d[0])<.9?[1,0,0]:[0,1,0];let p=d[1]*x[2]-d[2]*x[1],y=d[2]*x[0]-d[0]*x[2],w=d[0]*x[1]-d[1]*x[0];const T=Math.hypot(p,y,w);p/=T,y/=T,w/=T;const _=d[1]*w-d[2]*y,k=d[2]*p-d[0]*w,E=d[0]*y-d[1]*p;v.sort((F,R)=>{const A=e[F],g=e[R],M=Math.atan2((A[0]-b[0])*_+(A[1]-b[1])*k+(A[2]-b[2])*E,(A[0]-b[0])*p+(A[1]-b[1])*y+(A[2]-b[2])*w),S=Math.atan2((g[0]-b[0])*_+(g[1]-b[1])*k+(g[2]-b[2])*E,(g[0]-b[0])*p+(g[1]-b[1])*y+(g[2]-b[2])*w);return M-S});for(let F=1;F+1<v.length;F++){const R=e[v[0]],A=e[v[F]],g=e[v[F+1]],M=a.p.length/3;a.p.push(...R,...A,...g),a.n.push(...d,...d,...d);const S=(A[1]-R[1])*(g[2]-R[2])-(A[2]-R[2])*(g[1]-R[1]),D=(A[2]-R[2])*(g[0]-R[0])-(A[0]-R[0])*(g[2]-R[2]),B=(A[0]-R[0])*(g[1]-R[1])-(A[1]-R[1])*(g[0]-R[0]);S*d[0]+D*d[1]+B*d[2]>=0?a.i.push(M,M+1,M+2):a.i.push(M,M+2,M+1)}}}function $a(a){const e=Array.from(a.pos),s=Array.from(a.nrm),i=Array.from(a.idx),t=a.pos.length/3;let o=0,r=0,n=0;for(let c=0;c<t;c++)o+=a.pos[c*3]/t,r+=a.pos[c*3+1]/t,n+=a.pos[c*3+2]/t;for(let c=0;c<i.length;c+=3){const h=i[c],f=i[c+1],u=i[c+2],d=h*3,v=f*3,b=u*3,x=a.pos,p=x[v]-x[d],y=x[v+1]-x[d+1],w=x[v+2]-x[d+2],T=x[b]-x[d],_=x[b+1]-x[d+1],k=x[b+2]-x[d+2],E=y*k-w*_,F=w*T-p*k,R=p*_-y*T,A=(x[d]+x[v]+x[b])/3-o,g=(x[d+1]+x[v+1]+x[b+1])/3-r,M=(x[d+2]+x[v+2]+x[b+2])/3-n;if(E*A+F*g+R*M>=0)continue;const S=[h,u,f];for(let D=0;D<3;D++){const B=S[D]*3;i[c+D]=e.length/3,e.push(a.pos[B],a.pos[B+1],a.pos[B+2]),s.push(-a.nrm[B],-a.nrm[B+1],-a.nrm[B+2])}}if(e.length/3>65535)throw new Error("orientOutward: too many vertices");return{pos:new Float32Array(e),nrm:new Float32Array(s),idx:new Uint16Array(i)}}const Us=[!0,!0,!1,!1,!1,!1,!1,!1];function Xa(){const a=[];{const e=new Ie;jt(e,[0,0,.4],[.42,.42,.36],1),a.push(e.build())}{const e=new Ie,s=[];for(let i=0;i<6;i++){const t=i/6*Math.PI*2;s.push([Math.cos(t)*.48,Math.sin(t)*.48,.62])}Pt(e,[...s,[0,0,1.55],[0,0,.05]]),a.push(e.build())}{const e=new Ie;Kt(e,0,0,.35,.5,.5,.5,.1),a.push(e.build())}{const e=new Ie;jt(e,[0,0,.42],[.46,.34,.32],1),jt(e,[.22,0,.62],[.15,.15,.12],1),a.push(e.build())}{const e=new Ie;Kt(e,0,0,0,.94,.94,.9,.16),a.push(e.build())}{const e=new Ie;Kt(e,.5,0,.5,1,.16,.16,.04),a.push(e.build())}{const e=new Ie;Pt(e,Ps(0,0,.35,.5,.5,.5)),a.push(e.build())}{const e=new Ie;Pt(e,Ps(.5,0,.5,1,.16,.16)),a.push(e.build())}return a}const st=8;class Is{constructor(e){l(this,"x");l(this,"y");l(this,"z");l(this,"vx");l(this,"vy");l(this,"vz");l(this,"life");l(this,"max");l(this,"size");l(this,"r");l(this,"g");l(this,"b");l(this,"tx");l(this,"ty");l(this,"kind");l(this,"gs");l(this,"out");l(this,"count",0);l(this,"cap");this.capacity=e;const s=()=>new Float32Array(e);this.x=s(),this.y=s(),this.z=s(),this.vx=s(),this.vy=s(),this.vz=s(),this.life=s(),this.max=s(),this.size=s(),this.r=s(),this.g=s(),this.b=s(),this.tx=s(),this.ty=s(),this.kind=new Uint8Array(e),this.gs=s(),this.out=new Float32Array(e*st),this.cap=e}spawn(e,s,i,t,o,r,n,c,h,f,u,d=NaN,v=NaN,b=0,x=1){if(this.count>=this.cap)return;const p=this.count++;this.kind[p]=b,this.gs[p]=x,this.x[p]=e,this.y[p]=s,this.z[p]=i,this.vx[p]=t,this.vy[p]=o,this.vz[p]=r,this.life[p]=this.max[p]=n,this.size[p]=c,this.r[p]=h,this.g[p]=f,this.b[p]=u,this.tx[p]=d,this.ty[p]=v}step(e,s,i,t,o){let r=0;const n=Math.exp(-o*e);for(;r<this.count;){if(this.life[r]-=e,this.life[r]<=0){this.kill(r);continue}if(this.tx[r]===this.tx[r]){const c=1-Math.exp(-e*9);this.x[r]+=(this.tx[r]-this.x[r])*c,this.y[r]+=(this.ty[r]-this.y[r])*c,this.z[r]+=(.9-this.z[r])*c}else{const c=t*this.gs[r];this.vx[r]=this.vx[r]*n+s*c*e,this.vy[r]=this.vy[r]*n+i*c*e,this.vz[r]=this.vz[r]*n-c*.6*e,this.x[r]+=this.vx[r]*e,this.y[r]+=this.vy[r]*e,this.z[r]+=this.vz[r]*e,this.z[r]<.15&&(this.z[r]=.15,this.vz[r]=Math.abs(this.vz[r])*.35,this.vx[r]*=.6,this.vy[r]*=.6)}r++}return this.count}kill(e){const s=--this.count;e!==s&&(this.x[e]=this.x[s],this.y[e]=this.y[s],this.z[e]=this.z[s],this.vx[e]=this.vx[s],this.vy[e]=this.vy[s],this.vz[e]=this.vz[s],this.life[e]=this.life[s],this.max[e]=this.max[s],this.size[e]=this.size[s],this.r[e]=this.r[s],this.g[e]=this.g[s],this.b[e]=this.b[s],this.tx[e]=this.tx[s],this.ty[e]=this.ty[s],this.kind[e]=this.kind[s],this.gs[e]=this.gs[s])}pack(e){const s=this.out;for(let i=0;i<this.count;i++){const t=this.life[i]/this.max[i],o=i*st;s[o]=this.x[i],s[o+1]=this.y[i],s[o+2]=this.z[i],s[o+3]=this.size[i]*(e?.4+.6*t:1),s[o+4]=this.r[i],s[o+5]=this.g[i],s[o+6]=this.b[i],s[o+7]=this.kind[i]+Math.min(.999,t*2.5)}return this.count}clear(){this.count=0}}const cs={k:0,c:0,damp:.5,sag:0,burst:0,pull:0,crack:0},Se=[];Se[m.EMPTY]=cs;Se[m.WALL]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};Se[m.HEATER]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};Se[m.FEED]={k:70,c:50,damp:.86,sag:2,burst:10,pull:4,crack:0};Se[m.CRYSTAL]={k:420,c:260,damp:.9,sag:0,burst:16,pull:8,crack:18};Se[m.MESH]={k:170,c:190,damp:.93,sag:1,burst:12,pull:10,crack:7};Se[m.REPLICATOR]={k:42,c:120,damp:.965,sag:7,burst:9,pull:7,crack:0};const hi=new Float32Array(8),fi=new Float32Array(8),ui=new Float32Array(8),di=new Float32Array(8),mi=new Float32Array(8);for(let a=0;a<8;a++){const e=Se[a]??cs;hi[a]=e.k,fi[a]=e.c,ui[a]=e.damp,di[a]=e.sag,mi[a]=a===m.CRYSTAL?1.6:a===m.MESH?1.2:a===m.REPLICATOR?.7:1}const Vs=32896,Ve=1.3,ze=1/60,Qt=160,Ct=64;class Wa{constructor(e,s){l(this,"n");l(this,"phys");l(this,"phys32");l(this,"flow");l(this,"ux");l(this,"uy");l(this,"vx");l(this,"vy");l(this,"dmg");l(this,"energy");l(this,"tFast");l(this,"tSlow");l(this,"front");l(this,"heal");l(this,"melt");l(this,"scratch");l(this,"walkers",[]);l(this,"acc",0);l(this,"lastTouch",{x:0,y:0,on:!1});l(this,"settled",!1);l(this,"parity",0);l(this,"debris",{count:0,x:new Float32Array(Ct),y:new Float32Array(Ct),mat:new Uint8Array(Ct)});l(this,"gain",1);l(this,"idle",!1);l(this,"rnd",2654435769);this.w=e,this.h=s;const i=this.n=e*s;this.phys=new Uint8Array(i*4),this.phys32=new Uint32Array(this.phys.buffer);for(let t=0;t<i;t++)this.phys32[t]=Vs;this.flow=new Uint8Array(i*4),this.ux=new Float32Array(i),this.uy=new Float32Array(i),this.vx=new Float32Array(i),this.vy=new Float32Array(i),this.dmg=new Float32Array(i),this.energy=new Float32Array(i),this.tFast=new Float32Array(i),this.tSlow=new Float32Array(i),this.front=new Float32Array(i),this.heal=new Float32Array(i),this.melt=new Float32Array(i),this.scratch=new Float32Array(i)}rand(){let e=this.rnd;return e^=e<<13,e^=e>>>17,e^=e<<5,this.rnd=e>>>0,this.rnd/4294967296}reset(e){this.ux.fill(0),this.uy.fill(0),this.vx.fill(0),this.vy.fill(0),this.dmg.fill(0),this.front.fill(0),this.heal.fill(0),this.melt.fill(0),this.walkers.length=0,this.acc=0;const s=e.temp,i=e.energy,t=e.type;for(let o=0;o<this.n;o++)this.tFast[o]=this.tSlow[o]=s[o],this.energy[o]=t[o]===m.MESH||t[o]===m.REPLICATOR?i[o]/255:0;this.settled=!1}update(e,s,i,t,o){t&&this.reset(e);const r=this.n,n=this.w,c=this.h,h=s.presence,f=s.visMat,u=this.ux,d=this.uy,v=this.vx,b=this.vy,x=Math.min(Math.max(i,0),100)/1e3,p=this.gain;this.debris.count=0;const y=s.events;if(!t){const $=Math.min(y.count,220);for(let X=0;X<$;X++){const U=y.count<=$?X:Math.floor(X*y.count/$),I=y.x[U],O=y.y[U],C=y.mat[U],Y=Se[C]??cs,J=y.kind[U]===Vt,W=(J?Y.burst:-Y.pull)*p;if(W!==0)for(let ue=-2;ue<=2;ue++)for(let ae=-2;ae<=2;ae++){if(!ae&&!ue)continue;const re=I+ae,ce=O+ue;if(re<1||ce<1||re>=n-1||ce>=c-1)continue;const Q=Math.hypot(ae,ue);if(Q>2.3)continue;const de=ce*n+re,pe=W/Q*(1-Q/3);v[de]+=ae/Q*pe,b[de]+=ue/Q*pe}const oe=O*n+I;J?(Y.crack>0&&this.walkers.length<Qt&&this.rand()<(C===m.CRYSTAL?.35:.2)&&this.startCrack(I,O,C),this.dmg[oe]=Math.max(this.dmg[oe],.8)):y.kind[U]===ns&&(this.heal[oe]=1)}}this.stepCracks(s);const w=e.temp,T=e.energy,_=e.type,k=x*2,E=1-Math.exp(-k/.12),F=1-Math.exp(-k/.9),R=1-Math.exp(-k/.25),A=1-Math.exp(-k/.35),g=Math.exp(-k/2.4),M=Math.exp(-k/1.6),S=Math.exp(-k/.8),D=Math.exp(-k/.7),B=k*1.6,G=this.energy,we=this.scratch,ee=this.tFast,he=this.tSlow,Tt=this.front,ct=this.melt,lt=this.dmg,Oe=this.heal;let qe=0;this.parity^=1;for(let $=this.parity;$<c;$+=2){const X=($+1)*n;for(let U=$*n;U<X;U++){const I=w[U],O=ee[U]+=(I-ee[U])*E,C=he[U]+=(I-he[U])*F,Y=(O-C)*6;Tt[U]=Y>0?Y>1?1:Y:0;const J=_[U],W=J===m.MESH||J===m.REPLICATOR?T[U]*(1/255):0;G[U]+=(W-G[U])*R;const oe=f[U];let ue=0;if(I>.5&&(oe===m.CRYSTAL||oe===m.MESH||oe===m.REPLICATOR||oe===m.FEED)){const Q=I>=.8?1:(I-.5)*3.3333333333333335;ue=Q*Q*(3-2*Q)*h[U]}const ae=ct[U];if(ue!==0||ae!==0){const Q=ae+(ue-ae)*A;ct[U]=Q<.004?0:Q}let re=lt[U];re>0&&(re*=oe===m.CRYSTAL?g:oe===m.MESH?M:S,re-=Oe[U]*B,lt[U]=re<.01?0:re,qe++);const ce=Oe[U];ce!==0&&(Oe[U]=ce<.01?0:ce*D)}}for(let $=1;$<c-1;$++){let X=$*n+1;for(let U=1;U<n-1;U++,X++){if(h[X]<.3){we[X]=G[X]*.9;continue}const I=G[X-1]+G[X+1]+G[X-n]+G[X+n]-4*G[X];we[X]=G[X]+I*.12}}for(let $=1;$<c-1;$++)for(let X=1,U=$*n+1;X<n-1;X++,U++)G[U]=we[U];const P=e.params.gx,N=e.params.gy;this.acc=Math.min(this.acc+x,ze*2);let H=0,V=0;o.on&&this.lastTouch.on&&(H=o.x-this.lastTouch.x,V=o.y-this.lastTouch.y),this.lastTouch.on=o.on,this.lastTouch.x=o.x,this.lastTouch.y=o.y;let z=0;for(;this.acc>=ze;){if(this.acc-=ze,o.on){const O=o.x,C=o.y,Y=4.5,J=Math.max(1,Math.floor(O-Y)),W=Math.min(n-2,Math.ceil(O+Y)),oe=Math.max(1,Math.floor(C-Y)),ue=Math.min(c-2,Math.ceil(C+Y));for(let ae=oe;ae<=ue;ae++)for(let re=J;re<=W;re++){const ce=re+.5-O,Q=ae+.5-C,de=Math.hypot(ce,Q);if(de>Y)continue;const pe=ae*n+re;if(h[pe]<.1)continue;const ve=1-de/Y,Ue=150*ve*p*ze;de>.3&&(v[pe]+=ce/de*Ue,b[pe]+=Q/de*Ue),v[pe]+=H*7*ve*p,b[pe]+=V*7*ve*p}H=V=0}const $=30*p,X=this.melt,U=this.dmg,I=N*n+P;for(let O=1;O<c-1;O++){let C=O*n+1;for(let Y=1;Y<n-1;Y++,C++){const J=h[C],W=f[C];if(J<.05||W===0){if(u[C]!==0||d[C]!==0){const Qe=u[C]*.7,$t=d[C]*.7;u[C]=Qe<.002&&Qe>-.002?0:Qe,d[C]=$t<.002&&$t>-.002?0:$t,v[C]=0,b[C]=0}continue}const oe=X[C],ue=hi[W]*(1-.8*oe),ae=u[C],re=d[C];let ce=0,Q=0,de=0;h[C-1]>.05&&(ce+=u[C-1],Q+=d[C-1],de++),h[C+1]>.05&&(ce+=u[C+1],Q+=d[C+1],de++),h[C-n]>.05&&(ce+=u[C-n],Q+=d[C-n],de++),h[C+n]>.05&&(ce+=u[C+n],Q+=d[C+n],de++);const pe=fi[W]*(1-.5*oe)*(1-.7*U[C]);let ve=-ue*ae+pe*(ce-de*ae)-(w[C+1]-w[C-1])*$,Ue=-ue*re+pe*(Q-de*re)-(w[C+n]-w[C-n])*$;const Ke=(di[W]+40*oe)*J*p;if(Ke>0){const Qe=h[C+I]>.3?Ke*.35:Ke;ve+=P*Qe,Ue+=N*Qe}const ft=ui[W],gi=(v[C]+ve*ze)*ft,xi=(b[C]+Ue*ze)*ft;v[C]=gi,b[C]=xi}}for(let O=0;O<r;O++){const C=v[O],Y=b[O];if(C===0&&Y===0){(u[O]!==0||d[O]!==0)&&z++;continue}let J=u[O]+C*ze,W=d[O]+Y*ze;J=J>Ve?Ve:J<-Ve?-Ve:J,W=W>Ve?Ve:W<-Ve?-Ve:W,J<.002&&J>-.002&&C<.05&&C>-.05&&(J=0,v[O]=0),W<.002&&W>-.002&&Y<.05&&Y>-.05&&(W=0,b[O]=0),u[O]=J,d[O]=W,(J!==0||W!==0)&&z++}}const K=this.phys32,ne=this.flow,me=this.dmg,q=this.front,fe=this.heal,ie=this.melt,Fe=qe>0||this.walkers.length>0;let ht=qe+this.walkers.length+z;for(let $=0;$<c;$++){const X=$===0||$===c-1;for(let U=0,I=$*n;U<n;U++,I++){const O=u[I],C=d[I];let Y=0;if(!X&&U>0&&U<n-1&&h[I]>.05){const ce=(u[I+1]-u[I-1])*.5,Q=(d[I+n]-d[I-n])*.5,de=(u[I+n]-u[I-n]+d[I+1]-d[I-1])*.25,pe=ce*ce+Q*Q+2*de*de;if(pe>1e-6&&(Y=Math.sqrt(pe)*4*mi[f[I]]),Fe){let ve=me[I-1];const Ue=me[I+1],Ke=me[I-n],ft=me[I+n];Ue>ve&&(ve=Ue),Ke>ve&&(ve=Ke),ft>ve&&(ve=ft),Y+=ve*.45}Y>1&&(Y=1)}const J=me[I];O===0&&C===0&&Y===0&&J===0?K[I]=Vs:K[I]=128.5+O*98&255|(128.5+C*98&255)<<8|(Y*255+.5&255)<<16|(J*255+.5&255)<<24;const W=I*4,oe=G[I];ne[W]=oe<=0?0:oe>=1?255:oe*255|0;const ue=q[I],ae=fe[I],re=ie[I];ne[W+1]=ue*255|0,ne[W+2]=ae*255|0,ne[W+3]=re*255|0,(ue>.02||ae>0||re>.02)&&ht++}}this.idle=this.settled&&ht===0,this.settled=ht===0}startCrack(e,s,i){const t=Se[i];let o;i===m.CRYSTAL?o=Math.floor(this.rand()*6)*(Math.PI/3)+(this.rand()-.5)*.25:o=Math.floor(this.rand()*4)*(Math.PI/2);const r=t.crack*(.5+this.rand());this.walkers.push({x:e+.5,y:s+.5,dx:Math.cos(o),dy:Math.sin(o),mat:i,life:r,branch:i===m.CRYSTAL?2:0,grace:4}),this.walkers.length<Qt&&this.walkers.push({x:e+.5,y:s+.5,dx:-Math.cos(o),dy:-Math.sin(o),mat:i,life:r*.7,branch:0,grace:4})}stepCracks(e){const s=this.w,i=this.h,t=e.presence,o=e.visMat,r=this.walkers,n=2;for(let c=r.length-1;c>=0;c--){const h=r[c];let f=!0;for(let u=0;u<n&&f;u++){h.x+=h.dx,h.y+=h.dy;const d=(this.rand()-.5)*(h.mat===m.CRYSTAL?.12:.05),v=h.dx-h.dy*d,b=h.dy+h.dx*d,x=Math.hypot(v,b);h.dx=v/x,h.dy=b/x;const p=h.x|0,y=h.y|0;if(p<1||y<1||p>=s-1||y>=i-1){f=!1;break}const w=y*s+p;if(o[w]!==h.mat||t[w]<.3){if(h.grace>0){h.grace--,this.dmg[w]=Math.max(this.dmg[w],.9);continue}f=!1;break}h.grace=2,this.dmg[w]=1;const T=-h.dy,_=h.dx,k=(h.mat===m.CRYSTAL?14:9)*this.gain;for(let F=-1;F<=1;F+=2)for(let R=1;R<=2;R++){const A=Math.round(h.x+T*F*R-.5),g=Math.round(h.y+_*F*R-.5);if(A<1||g<1||A>=s-1||g>=i-1)continue;const M=g*s+A;this.vx[M]+=T*F*k/R,this.vy[M]+=_*F*k/R}const E=this.debris;if(E.count<Ct&&this.rand()<.22){const F=E.count++;E.x[F]=h.x,E.y[F]=h.y,E.mat[F]=h.mat}if(--h.life<=0){f=!1;break}if(h.branch>0&&this.rand()<.12&&r.length<Qt){h.branch--;const F=(this.rand()<.5?1:-1)*(Math.PI/3),R=Math.cos(F),A=Math.sin(F);r.push({x:h.x,y:h.y,dx:h.dx*R-h.dy*A,dy:h.dx*A+h.dy*R,mat:h.mat,life:h.life*.6,branch:0,grace:0})}}f||(r[c]=r[r.length-1],r.pop())}}}const le=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,nt=`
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
`,Ht=`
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
`,At=`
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
`,ja=`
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
`,Ka=`${le}
uniform vec3 u_lightCol;
uniform mat3 u_key8;
uniform mat3 u_rim8;
uniform vec4 u_fx8;
uniform int u_face;
uniform float u_rough;
uniform float u_size;
out vec4 o;
${ja}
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
}`,Qa=`${le}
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
}`,Za=`${le}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,pi=`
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
`,Ja=`
float shellAt(vec2 g) {
  g = wp(g);
  float c = textureLod(u_cls, g / u_grid, 1.1).r;
  float s = smoothstep(0.18, 0.62, c);
  float breathe = 1.0 + 0.05 * sin(u_time * 1.6 + g.x * 0.37 + g.y * 0.23);
  return u_shell * s * (0.55 + 0.45 * s) * breathe * inside(g);
}
`;function eo(a){return`${le}#define STYLE ${a}
#define CACHE_PASS 1
${nt}
${pi}
#define heightLin shadowH
${Ht}
#undef heightLin
${Ja}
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
`;function to(a,e){return`${le}#define STYLE ${a}
${e?"#define CACHE 1":""}
${nt}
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
}`}function so(a,e,s){return`${le}#define STYLE ${a}
${e?"#define DIRECT 1":""}
${s?"#define CACHE 1":""}
${nt}
${Gt}
${pi}
#define heightLin shadowH
${Ht}
#undef heightLin
${At}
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
}`}const io=`${le}#define STYLE 3
${nt}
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
}`,ao=`${le}#define STYLE 3
${nt}
${Gt}
${Ht}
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
}`,oo=`
uniform sampler2D u_occ;
float shadowH(vec2 g, float lod) {
  float o = textureLod(u_occ, g / u_grid, lod).r;
  return max(heightLin(g, lod), smoothstep(0.15, 0.7, o) * 1.15 * inside(g));
}
#define heightLin shadowH
${Ht}
#undef heightLin
`,ro=`${le}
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
}`,no=`${le}
${nt}
${oo}
${At}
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
}`,zs=`${le}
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
}`,co=`${le}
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
}`,lo=`${le}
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
}`,ho=`${le}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 1.0, 1.0); }`,et=`${le}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,Os=`${le}
uniform int u_style;
uniform int u_direct;
in vec2 v_uv;
out vec4 o;
${At}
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
}`,fo=`${le}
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
}`,uo=`${le}
uniform sampler2D u_src;
uniform vec2 u_dir;
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = texture(u_src, v_uv).rgb * 0.227;
  c += (texture(u_src, v_uv + u_dir * 1.385).rgb + texture(u_src, v_uv - u_dir * 1.385).rgb) * 0.316;
  c += (texture(u_src, v_uv + u_dir * 3.231).rgb + texture(u_src, v_uv - u_dir * 3.231).rgb) * 0.07;
  o = vec4(c, 1.0);
}`,mo=`${le}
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
${At}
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
}`,zt=[{name:"Low",pixelRatio:1,density:1,shadowSteps:5,bloom:!1,detail:0,shards:250,sparks:300,cache:2},{name:"Medium",pixelRatio:1.6,density:2,shadowSteps:7,bloom:!0,detail:.6,shards:600,sparks:700,cache:3},{name:"High",pixelRatio:2,density:2,shadowSteps:9,bloom:!0,detail:1,shards:1e3,sparks:1200,cache:4},{name:"Ultra",pixelRatio:0,density:3,shadowSteps:11,bloom:!0,detail:1,shards:1600,sparks:2e3,cache:5}],ge={env:1,tone:2,bloom:4,plate:8,coat:16,fire:32,haze:64,agx:128,gem:256,mat:512,bounce:1024};function po(a){if(!a)return"";let e=`#define V8 1
#define FX8_U 1
uniform vec4 u_fx8;
uniform vec4 u_fx8b;
`;for(const[s,i]of Object.entries(ge))a&i&&(e+=`#define V8_${s.toUpperCase()} 1
`);return e}function qs(a){const e=o=>{const r=Math.hypot(o[0],o[1],o[2]);return o.map(n=>n/r)},s=(o,r)=>[o[1]*r[2]-o[2]*r[1],o[2]*r[0]-o[0]*r[2],o[0]*r[1]-o[1]*r[0]],i=o=>{const r=e(s(o,[0,0,1]));return new Float32Array([...o,...r,...s(r,o)])},t=e([a[0],a[1],a[2]+.18]);return{key:i(t),rim:i(e([-t[0],-t[1],.35]))}}const te=8,Ye=16,Hs=.6,Dt=36,Gs=[-1,-1,0,1,2,3,4];function vo(a){let e=a*2654435761>>>0;return e^=e>>>15,e=Math.imul(e,2246822519)>>>0,e^=e>>>13,(e>>>8)/16777216}class bo{constructor(e,s,i,t,o="materials"){l(this,"kind","engine");l(this,"view");l(this,"heatView",!1);l(this,"fieldF");l(this,"fieldHalf",!0);l(this,"lost",!1);l(this,"onLost",null);l(this,"onRestored",null);l(this,"style");l(this,"gl");l(this,"hdr",!1);l(this,"direct",!1);l(this,"vs");l(this,"occ");l(this,"levelApplied",-1);l(this,"cachePer",-1);l(this,"b2aCarry");l(this,"b2aParity",0);l(this,"time",0);l(this,"touch",{x:0,y:0,s:0,on:!1});l(this,"shards");l(this,"sparks");l(this,"frameMs",0);l(this,"uploadMs",0);l(this,"drawCalls",0);l(this,"tris",0);l(this,"instCount",0);l(this,"restores",0);l(this,"profile",!1);l(this,"phases",{});l(this,"phaseSum",null);l(this,"phaseFrames",0);l(this,"syncPx",new Uint8Array(4));l(this,"dbgUpBytes",0);l(this,"dbgPhysUp",!1);l(this,"gpuT",null);l(this,"skip",new Set);l(this,"syncFb",null);l(this,"P",{});l(this,"texField");l(this,"texAttr");l(this,"texOcc");l(this,"texCls");l(this,"texDyn");l(this,"texPhys");l(this,"texFlow");l(this,"dyn6");l(this,"dynamics",!0);l(this,"dynBuilt",!1);l(this,"physZero",!0);l(this,"physMs",0);l(this,"cache",null);l(this,"useCache",!1);l(this,"cacheEnabled",!0);l(this,"v7",!0);l(this,"v7Built",!1);l(this,"v7Shader",!1);l(this,"progSets",new Map);l(this,"cacheValid",!1);l(this,"texValid",!1);l(this,"tilesX");l(this,"tilesY");l(this,"tileChg");l(this,"tileDirty");l(this,"prev7");l(this,"prevTouch",{x:0,y:0,s:0});l(this,"cacheShare",1);l(this,"uploadsSkipped",0);l(this,"off7",new Set);l(this,"fx8",0);l(this,"fx8Built",0);l(this,"s8",new Float32Array([1,1,1,.7,1,1,1,1]));l(this,"s8shed",new Float32Array(4));l(this,"env8Tex",null);l(this,"env8Fb",null);l(this,"env8Prog",null);l(this,"bnc8Tex",null);l(this,"bnc8Fb",null);l(this,"bnc8Prog",null);l(this,"bnc8Dirty",!0);l(this,"bake8Always",!1);l(this,"bnc8Bakes",0);l(this,"bnc8Res",4);l(this,"env8Key","");l(this,"why7",{field:0,cls:0,dyn:0,phys:0,occ:0,shell:0,touch:0,full:0,tiles:0,b2a:0,ebr:0});l(this,"ebrScale",.8);l(this,"ebrIn",2);l(this,"ebrOut",45);l(this,"ebrArmed",!1);l(this,"ebrBusyN",0);l(this,"ebrMisses",[]);l(this,"ebrBusyRun",0);l(this,"ebrCalmRun",0);l(this,"ebrOn",!1);l(this,"sceneFrac",1);l(this,"quad");l(this,"relief",new Map);l(this,"micro",[]);l(this,"instBuf");l(this,"instF32");l(this,"instU8");l(this,"instAB");l(this,"kindCount",new Int32Array(6));l(this,"kindOff",new Int32Array(6));l(this,"partVao");l(this,"partBuf");l(this,"scene",null);l(this,"bloomA",[]);l(this,"bloomB",[]);l(this,"mats");this.canvas=e,this.gw=s,this.gh=i,this.quality=t,this.view=new qa(s,i),this.style=Bs[o],this.mats=Ns(this.style),this.vs=new Ha(s,i),this.dyn6=new Wa(s,i),this.fieldF=new Float32Array(s*i*4),this.applyStyleShapes(),this.occ=new Uint8Array(s*i),this.tilesX=Math.ceil((s+te*2)/Ye),this.tilesY=Math.ceil((i+te*2)/Ye),this.tileChg=new Uint8Array(this.tilesX*this.tilesY),this.tileDirty=new Uint8Array(this.tilesX*this.tilesY),this.b2aCarry=new Uint8Array(this.tilesX*this.tilesY),this.prev7={field:new Uint8Array(s*i*4),attr:new Uint8Array(s*i*4),cls:new Uint8Array(s*i*4),dyn:new Float32Array(s*i*2),phys:new Uint8Array(s*i*4),flow:new Uint8Array(s*i*4),occ:new Uint8Array(s*i)};const r=s*i*3;this.instAB=new ArrayBuffer(r*20),this.instF32=new Float32Array(this.instAB),this.instU8=new Uint8Array(this.instAB),this.shards=new Is(1600),this.sparks=new Is(2e3);const n=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!n)throw new Error("WebGL 2 unavailable");this.initGL(n),e.addEventListener("webglcontextlost",c=>{c.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(n),this.lost=!1,this.restores++,this.levelApplied=-1,this.onRestored?.()}catch(c){console.warn("engine rebuild failed",c)}})}mark(e,s){if(this.gpuT&&this.gpuT.lap(e),!this.profile)return s;const i=this.gl;if(!this.syncFb){const r=i.createTexture();i.bindTexture(i.TEXTURE_2D,r),i.texImage2D(i.TEXTURE_2D,0,i.RGBA8,1,1,0,i.RGBA,i.UNSIGNED_BYTE,null),this.syncFb=i.createFramebuffer(),i.bindFramebuffer(i.FRAMEBUFFER,this.syncFb),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,r,0)}const t=i.getParameter(i.FRAMEBUFFER_BINDING);i.bindFramebuffer(i.FRAMEBUFFER,this.syncFb),i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,this.syncPx),i.bindFramebuffer(i.FRAMEBUFFER,t);const o=performance.now();return this.phases[e]=(this.phases[e]??0)*.8+(o-s)*.2,this.phaseSum&&(this.phaseSum[e]=(this.phaseSum[e]??0)+(o-s),e==="pre"&&this.phaseFrames++),o}setFx8(e){this.gl.uniform4fv(e.u_fx8,this.s8.subarray(0,4)),this.shed8?(this.s8shed.set(this.s8.subarray(4,8)),this.s8shed[2]=0,this.s8shed[3]=0,this.gl.uniform4fv(e.u_fx8b,this.s8shed)):this.gl.uniform4fv(e.u_fx8b,this.s8.subarray(4,8))}get shed8(){return this.ebrOn&&!this.off7.has("shed8")&&(this.fx8&(ge.mat|ge.bounce))!==0}applyStyleShapes(){this.vs.shapes=this.style.mats.map(e=>e?e.shape:{depth:0,cover:0,grain:0}),this.vs.maxDepth=this.style.maxDepth,this.vs.waveGain=this.style.wave??0}setStyle(e){this.style.id!==e&&(this.style=Bs[e],this.mats=Ns(this.style),this.applyStyleShapes(),this.vs.lastTick=-1,this.buildPrograms())}initGL(e){this.gl=e,this.relief.clear(),this.progSets.clear();const s=e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float");this.hdr=!!s,this.direct=!this.hdr,this.buildPrograms();const i=(r,n,c,h,f,u,d=e.UNSIGNED_BYTE)=>{const v=e.createTexture();return e.bindTexture(e.TEXTURE_2D,v),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,f?u?e.LINEAR_MIPMAP_LINEAR:e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,f?e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,c,r,n,0,h,d,null),u&&e.generateMipmap(e.TEXTURE_2D),v};e.pixelStorei(e.UNPACK_ALIGNMENT,1),this.fieldHalf=this.hdr,this.texField=this.fieldHalf?i(this.gw,this.gh,e.RGBA16F,e.RGBA,!0,!0,e.FLOAT):i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texAttr=i(this.gw,this.gh,e.RGBA8,e.RGBA,!1,!1),this.texOcc=i(this.gw,this.gh,e.R8,e.RED,!0,!0),this.texCls=i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texDyn=i(this.gw,this.gh,e.RG16F,e.RG,!0,!1,e.FLOAT),this.texPhys=i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.texFlow=i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.physZero=!1,this.cache=null,this.texValid=!1,this.cacheValid=!1,this.quad=e.createVertexArray(),e.bindVertexArray(this.quad);const t=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.instBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.bufferData(e.ARRAY_BUFFER,this.instAB.byteLength,e.DYNAMIC_DRAW),this.micro=Xa().map((r,n)=>Us[n]?$a(r):r).map(r=>{const n=e.createVertexArray();e.bindVertexArray(n);const c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,r.pos,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);const h=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferData(e.ARRAY_BUFFER,r.nrm,e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,0,0);const f=e.createBuffer();return e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,f),e.bufferData(e.ELEMENT_ARRAY_BUFFER,r.idx,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.enableVertexAttribArray(2),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribDivisor(3,1),{vao:n,count:r.idx.length}}),this.partVao=e.createVertexArray(),e.bindVertexArray(this.partVao);const o=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.partBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.partBuf),e.bufferData(e.ARRAY_BUFFER,2e3*st*4,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,st*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,st*4,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null),this.scene=null,this.syncFb=null,this.env8Tex=null,this.env8Fb=null,this.env8Prog=null,this.env8Key="",this.bnc8Tex=null,this.bnc8Fb=null,this.bnc8Prog=null,this.bnc8Dirty=!0,this.bloomA=[],this.bloomB=[]}get physOn(){return this.dynamics&&(this.style.phys??0)>0}buildPrograms(){const e=this.gl,s=Ds[this.style.id],i=this.useCache,t=this.physOn;this.dynBuilt=t,this.v7Built=this.v7,this.v7Shader=this.v7&&!this.off7.has("shader"),this.fx8Built=this.fx8,this.cacheValid=!1,this.texValid=!1;const o=(t?`#define DYN 1
`:"")+(this.v7Shader?`#define V7 1
`:"")+po(this.fx8),r=h=>o?h.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+o):h,n=`${s}|${i}|${this.direct}|${o}`,c=this.progSets.get(n);if(c){this.P=c;return}if(this.progSets.size>=4){const[h,f]=this.progSets.entries().next().value;if(this.progSets.delete(h),f!==this.P)for(const u of Object.values(f))e.deleteProgram(u.prog)}this.P={surface:j(e,r(to(s,i)),r(so(s,this.direct,i)),"surface"),cache:j(e,Za,r(eo(s)),"cache"),...i&&s===3?{shell:j(e,r(io),r(ao),"shell")}:{},nano:j(e,r(ro),r(no),"nano"),spark:j(e,zs,r(co),"spark"),shard:j(e,zs,r(lo),"shard"),bg:j(e,et,r(Os),"bg"),bgFar:j(e,ho,r(Os),"bg-far"),bright:j(e,et,r(fo),"bright"),blur:j(e,et,r(uo),"blur"),comp:j(e,et,r(mo),"composite")},this.progSets.set(n,this.P)}reliefMesh(e){const s=this.relief.get(e);if(s)return s;const i=this.gl,t=Ga(-te,-te,this.gw+te,this.gh+te,e),o=i.createVertexArray();i.bindVertexArray(o);const r=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,r),i.bufferData(i.ARRAY_BUFFER,t.pos,i.STATIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,0,0);const n=i.createBuffer();i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,n),i.bufferData(i.ELEMENT_ARRAY_BUFFER,t.idx,i.STATIC_DRAW),i.bindVertexArray(null);const c={vao:o,count:t.idx.length,type:i.UNSIGNED_INT};return this.relief.set(e,c),c}get level(){return zt[this.quality.level]}resize(e,s,i,t=0,o=0,r=0,n=0){this.view.layout(e,s,i,t,o,r,n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${s}px`,this.levelApplied=-1}freeT(e){if(!e)return;const s=this.gl;s.deleteFramebuffer(e.fb),s.deleteTexture(e.tex),e.depth&&s.deleteRenderbuffer(e.depth)}makeT(e,s,i){const t=this.gl,o=t.createTexture();t.bindTexture(t.TEXTURE_2D,o),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,e,s,0,t.RGBA,t.HALF_FLOAT,null);const r=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,r),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,o,0);let n=null;i&&(n=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,n),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,e,s),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,n));const c=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE;t.bindFramebuffer(t.FRAMEBUFFER,null);const h={fb:r,tex:o,depth:n,w:e,h:s};return c?h:(this.freeT(h),null)}applyQuality(){const e=this.quality.level,s=this.v7?this.quality.scale:1,i=e+s*16;if(i===this.levelApplied)return;this.levelApplied=i;const t=zt[e],o=this.view,r=(t.pixelRatio===0?o.dpr:Math.min(o.dpr,t.pixelRatio))*s,n=Math.max(1,Math.round(o.cssW*r)),c=Math.max(1,Math.round(o.cssH*r));if((this.canvas.width!==n||this.canvas.height!==c)&&(this.canvas.width=n,this.canvas.height=c),this.freeT(this.scene),this.bloomA.forEach(f=>this.freeT(f)),this.bloomB.forEach(f=>this.freeT(f)),this.scene=null,this.bloomA=[],this.bloomB=[],this.hdr)if(this.scene=this.makeT(n,c,!0),!this.scene)this.hdr=!1,this.direct=!0,this.buildPrograms();else for(const f of[2,4,8]){const u=this.makeT(Math.max(1,Math.round(n/f)),Math.max(1,Math.round(c/f)),!1),d=this.makeT(Math.max(1,Math.round(n/f)),Math.max(1,Math.round(c/f)),!1);u&&d&&(this.bloomA.push(u),this.bloomB.push(d))}this.v7&&this.cache!==null&&this.cachePer===t.cache&&this.useCache===(this.hdr&&this.cacheEnabled)||this.buildCache(t.cache),this.cachePer=t.cache,this.shards.cap=Math.min(this.shards.capacity,t.shards),this.sparks.cap=Math.min(this.sparks.capacity,t.sparks)}freeCache(){const e=this.cache;if(!e)return;const s=this.gl;s.deleteFramebuffer(e.fb),s.deleteTexture(e.a),s.deleteTexture(e.b),this.cache=null}buildCache(e){const s=this.gl;this.freeCache();let i=this.hdr&&this.cacheEnabled;if(i){const t=(this.gw+te*2)*e+1,o=(this.gh+te*2)*e+1,r=()=>{const f=s.createTexture();return s.bindTexture(s.TEXTURE_2D,f),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texImage2D(s.TEXTURE_2D,0,s.RGBA16F,t,o,0,s.RGBA,s.HALF_FLOAT,null),f},n=r(),c=r(),h=s.createFramebuffer();s.bindFramebuffer(s.FRAMEBUFFER,h),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,n,0),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT1,s.TEXTURE_2D,c,0),s.drawBuffers([s.COLOR_ATTACHMENT0,s.COLOR_ATTACHMENT1]),i=s.checkFramebufferStatus(s.FRAMEBUFFER)===s.FRAMEBUFFER_COMPLETE,s.bindFramebuffer(s.FRAMEBUFFER,null),i?this.cache={fb:h,a:n,b:c,w:t,h:o}:(s.deleteFramebuffer(h),s.deleteTexture(n),s.deleteTexture(c))}this.cacheValid=!1,i!==this.useCache&&(this.useCache=i,this.buildPrograms())}diff7(e,s){const i=this.vs,t=this.prev7,o=this.gw,r=this.gw*this.gh,n=i.field,c=i.attr,h=i.cls,f=i.dyn,u=this.dyn6.phys,d=this.dyn6.flow,v=this.occ,b=this.tilesX,x=this.tileChg,p=this.physOn,y=this.style.id==="nano",w=this.style.id==="materials"&&(this.style.shell??0)>0;x.fill(0);let T=!1;const _=this.why7;_.field=_.cls=_.dyn=_.phys=_.occ=_.shell=_.touch=0;for(let A=0;A<r;A++){const g=A*4;let M=!1;if(n[g]!==t.field[g]||n[g+1]!==t.field[g+1]||n[g+3]!==t.field[g+3]?(M=!0,e.field=!0,_.field++):n[g+2]!==t.field[g+2]&&(e.field=!0),(h[g]!==t.cls[g]||h[g+1]!==t.cls[g+1]||h[g+2]!==t.cls[g+2]||h[g+3]!==t.cls[g+3])&&(M=!0,e.cls=!0,_.cls++),f[A*2]!==t.dyn[A*2]?(M=!0,e.dyn=!0,_.dyn++):f[A*2+1]!==t.dyn[A*2+1]&&(e.dyn=!0),!e.attr&&(c[g]!==t.attr[g]||c[g+1]!==t.attr[g+1]||c[g+2]!==t.attr[g+2]||c[g+3]!==t.attr[g+3])&&(e.attr=!0),p&&(u[g]!==t.phys[g]||u[g+1]!==t.phys[g+1]||u[g+3]!==t.phys[g+3]||d[g+3]!==t.flow[g+3]?(M=!0,e.phys=!0,_.phys++):(u[g+2]!==t.phys[g+2]||d[g]!==t.flow[g]||d[g+1]!==t.flow[g+1]||d[g+2]!==t.flow[g+2])&&(e.phys=!0)),s&&v[A]!==t.occ[A]&&(e.occ=!0,y&&(M=!0,_.occ++)),w&&h[g]>0&&(M=!0,_.shell++),M){T=!0;const S=A%o,D=A/o|0;x[(D+te>>4)*b+(S+te>>4)]=1}}const k=this.touch,E=this.prevTouch;if((k.s>0||E.s>0)&&(k.s!==E.s||k.x!==E.x||k.y!==E.y)){T=!0,_.touch=1;for(const A of[k,E]){const g=Math.max(0,Math.floor((A.x-Dt+te)/Ye)),M=Math.min(b-1,Math.floor((A.x+Dt+te)/Ye)),S=Math.max(0,Math.floor((A.y-Dt+te)/Ye)),D=Math.min(this.tilesY-1,Math.floor((A.y+Dt+te)/Ye));for(let B=S;B<=D;B++)for(let G=g;G<=M;G++)x[B*b+G]=1}}if(!T)return this.tileDirty.fill(0),!1;const F=this.tilesY,R=this.tileDirty;for(let A=0;A<F;A++)for(let g=0;g<b;g++){let M=0;for(let S=-1;S<=1&&!M;S++){const D=A+S;if(!(D<0||D>=F))for(let B=-1;B<=1;B++){const G=g+B;if(G>=0&&G<b&&x[D*b+G]){M=1;break}}}R[A*b+g]=M}return!0}keep7(e){const s=this.vs,i=this.prev7;i.field.set(s.field),i.attr.set(s.attr),i.cls.set(s.cls),i.dyn.set(s.dyn),this.physOn&&(i.phys.set(this.dyn6.phys),i.flow.set(this.dyn6.flow)),e&&i.occ.set(this.occ),this.prevTouch.x=this.touch.x,this.prevTouch.y=this.touch.y,this.prevTouch.s=this.touch.s}snap(){this.vs.lastTick=-1}setTouch(e,s,i){this.touch.on=i,i&&(this.touch.x=e,this.touch.y=s),this.vs.touch.on=i,i&&(this.vs.touch.x=e,this.vs.touch.y=s)}spawnEvents(e){const s=this.vs.events,i=this.style,t=this.level,o=Math.min(s.count,t.shards>500?140:60);for(let n=0;n<o;n++){const c=s.count<=o?n:Math.floor(n*s.count/o),h=s.x[c]+.5,f=s.y[c]+.5,u=s.mat[c],d=i.mats[u]?.albedo??[1,1,1],v=i.id==="materials";if(s.kind[c]===Vt){const b=e.temp[s.y[c]*e.w+s.x[c]]>.6;if(v&&u===m.CRYSTAL){for(let x=0;x<3;x++){const p=Math.random()*Math.PI*2,y=4+Math.random()*6;this.shards.spawn(h,f,1.4,Math.cos(p)*y,Math.sin(p)*y-2,4+Math.random()*5,.7+Math.random()*.7,.22+Math.random()*.2,d[0]*.8+.2,d[1]*.8+.2,d[2]*.8+.2,NaN,NaN,1)}this.sparks.spawn(h,f,1.8,0,0,0,.45,1.1,d[0],d[1],d[2],NaN,NaN,3,0)}else if(v&&u===m.REPLICATOR){const x=Math.random()*Math.PI*2,p=1.5+Math.random()*2.5;this.shards.spawn(h,f,1.2,Math.cos(x)*p,Math.sin(x)*p,2+Math.random()*2,.9+Math.random()*.7,.26+Math.random()*.18,d[0],d[1],d[2],NaN,NaN,2,.6),Math.random()<.6&&this.sparks.spawn(h,f,1.6,(Math.random()-.5)*2,(Math.random()-.5)*2,1+Math.random(),1.4+Math.random()*1.2,.18,.5,.95,.75,NaN,NaN,1,-.15)}else if(v&&u===m.MESH){for(let x=0;x<2;x++){const p=Math.random()*Math.PI*2,y=2+Math.random()*4;this.shards.spawn(h,f,1,Math.cos(p)*y,Math.sin(p)*y-1,2+Math.random()*3,.6+Math.random()*.6,.2,.5,.52,.6,NaN,NaN,3)}this.sparks.spawn(h,f,1.3,(Math.random()-.5)*4,(Math.random()-.5)*4,1.5,.6,.2,.55,.7,1,NaN,NaN,2,.1)}else{const x=u===m.REPLICATOR?1:2;for(let p=0;p<x;p++){const y=Math.random()*Math.PI*2,w=2+Math.random()*5;this.shards.spawn(h,f,1.2,Math.cos(y)*w,Math.sin(y)*w-2,3+Math.random()*5,.7+Math.random()*.8,.16+Math.random()*.18,d[0],d[1],d[2])}}b&&this.sparks.spawn(h,f,1.5,(Math.random()-.5)*6,-3-Math.random()*4,2+Math.random()*3,.5+Math.random()*.5,.35,1,.45,.12)}else if(s.kind[c]===ns){const b=Math.random()*Math.PI*2,x=2+Math.random()*2.5,p=v?u===m.CRYSTAL?3:u===m.REPLICATOR?1:u===m.MESH?2:0:0,y=p===2?x*1.8:x;this.sparks.spawn(h+Math.cos(b)*y,f+Math.sin(b)*y,2.5,0,0,0,.32,p===2?.25:.4,d[0]*.9+.2,d[1]*.9+.2,d[2]*.9+.2,h,f,p)}}const r=this.vs.field;for(let n=0;n<24;n++){const c=Math.random()*e.n|0;if(r[c*4+2]>170&&Math.random()<.5){const h=e.params.gx,f=e.params.gy;this.sparks.spawn(c%e.w+Math.random(),(c/e.w|0)+Math.random(),1+Math.random()*2,-h*3+(Math.random()-.5)*2,-f*3-Math.random()*3-(f===0?2:0),1+Math.random()*2,.8+Math.random()*.9,.22,1,.42+Math.random()*.2,.1)}}}spawnDebris(){const e=this.dyn6.debris,s=this.style;for(let i=0;i<e.count;i++){const t=e.mat[i],o=s.mats[t]?.albedo??[1,1,1],r=Math.random()*Math.PI*2,n=1.5+Math.random()*3;t===m.CRYSTAL?this.shards.spawn(e.x[i],e.y[i],1.6,Math.cos(r)*n,Math.sin(r)*n,3+Math.random()*4,.6+Math.random()*.6,.18+Math.random()*.14,o[0]*.8+.2,o[1]*.8+.2,o[2]*.8+.2,NaN,NaN,1):this.shards.spawn(e.x[i],e.y[i],1.4,Math.cos(r)*n,Math.sin(r)*n,2+Math.random()*3,.5+Math.random()*.5,.16,.5,.52,.6,NaN,NaN,3)}}packInstances(e){const s=this.vs,i=s.presence,t=s.visMat,o=this.gw,r=e.n,n=this.kindCount,c=this.style.id==="materials";n.fill(0);for(let b=0;b<r;b++){const x=t[b];if(x===0||i[b]<.02||c&&x!==m.MESH)continue;const p=Gs[x];if(!(p<0)&&(n[p]++,x===m.MESH)){const w=b%o+1<o?e.type[b+1]:0,T=b+o<r?e.type[b+o]:0;(w===m.MESH||w===m.WALL)&&n[5]++,(T===m.MESH||T===m.WALL)&&n[5]++}}let h=0;for(let b=0;b<6;b++)this.kindOff[b]=h,h+=n[b];const f=this.kindOff.slice(),u=this.instF32,d=this.instU8,v=(b,x,p,y,w,T,_)=>{const k=f[b]++;u[k*5]=x,u[k*5+1]=p,u[k*5+2]=y,u[k*5+3]=w;const E=k*20+16;d[E]=_,d[E+1]=e.energy[T],d[E+2]=e.gene[T],d[E+3]=Math.min(255,e.temp[T]*255)|0};for(let b=0;b<r;b++){const x=t[b];if(x===0||i[b]<.02||c&&x!==m.MESH)continue;const p=Gs[x];if(p<0)continue;const y=b%o,w=b/o|0;if(v(p,y,w,i[b],vo(b),b,x),x===m.MESH){const T=y+1<o?e.type[b+1]:0,_=b+o<r?e.type[b+o]:0;(T===m.MESH||T===m.WALL)&&v(5,y,w,i[b],0,b,x),(_===m.MESH||_===m.WALL)&&v(5,y,w,i[b],-Math.PI/2,b,x)}}return h}organicRows(){const e=this.vs.cls,s=this.gw;let i=!1,t=-1,o=-1;for(let r=0;r<e.length;r+=4){const n=e[r];if(n>0){const c=(r>>2)/s|0;t<0&&(t=c),o=c,n>40&&(i=!0)}}return i?[t,o]:null}bindCommon(e){const s=this.gl,i=e.u,t=this.style,o=this.level;if(s.useProgram(e.prog),s.uniformMatrix4fv(i.u_viewProj,!1,this.view.viewProj),s.uniform2f(i.u_grid,this.gw,this.gh),s.uniform1f(i.u_maxDepth,t.maxDepth),s.uniform4fv(i.u_iso,t.iso),s.uniform4f(i.u_touch,this.touch.x,this.touch.y,this.touch.s,3.5),s.uniform1f(i.u_time,this.time),s.uniform3fv(i.u_eye,this.view.eye),s.uniform3fv(i.u_lightDir,t.light.dir),s.uniform3fv(i.u_lightCol,t.light.color),this.fx8){if(this.setFx8(i),i.u_env8&&this.env8Tex){const n=qs(t.light.dir);s.uniformMatrix3fv(i.u_key8,!1,n.key),s.uniformMatrix3fv(i.u_rim8,!1,n.rim),s.activeTexture(s.TEXTURE9),s.bindTexture(s.TEXTURE_CUBE_MAP,this.env8Tex),s.uniform1i(i.u_env8,9)}i.u_bounce8&&this.bnc8Tex&&(s.activeTexture(s.TEXTURE10),s.bindTexture(s.TEXTURE_2D,this.bnc8Tex),s.uniform1i(i.u_bounce8,10))}s.uniform1f(i.u_detail,o.detail),s.uniform1i(i.u_shadowSteps,o.shadowSteps),s.uniform4fv(i.u_mA,this.mats.A),s.uniform4fv(i.u_mB,this.mats.B),s.uniform3fv(i.u_mE,this.mats.E),s.uniform4fv(i.u_plate,t.plate),s.uniform1i(i.u_direct,this.direct?1:0),s.uniform1f(i.u_heatView,this.heatView?1:0),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,this.texField),s.uniform1i(i.u_field,0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,this.texAttr),s.uniform1i(i.u_attr,1),s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,this.texOcc),s.uniform1i(i.u_occ,2),s.activeTexture(s.TEXTURE3),s.bindTexture(s.TEXTURE_2D,this.texCls),s.uniform1i(i.u_cls,3),s.activeTexture(s.TEXTURE4),s.bindTexture(s.TEXTURE_2D,this.texDyn),s.uniform1i(i.u_dyn,4),i.u_phys&&(s.activeTexture(s.TEXTURE7),s.bindTexture(s.TEXTURE_2D,this.texPhys),s.uniform1i(i.u_phys,7)),i.u_flow&&(s.activeTexture(s.TEXTURE8),s.bindTexture(s.TEXTURE_2D,this.texFlow),s.uniform1i(i.u_flow,8)),s.uniform1f(i.u_wave,t.wave??0),s.uniform1f(i.u_shell,t.shell??0);const r=.5/o.cache;s.uniform4f(i.u_cacheRect,-te-r,-te-r,this.gw+te+r,this.gh+te+r),this.cache&&i.u_cacheA&&(s.activeTexture(s.TEXTURE5),s.bindTexture(s.TEXTURE_2D,this.cache.a),s.uniform1i(i.u_cacheA,5),s.activeTexture(s.TEXTURE6),s.bindTexture(s.TEXTURE_2D,this.cache.b),s.uniform1i(i.u_cacheB,6))}draw(e,s,i){const t=this.gl;if(this.lost||t.isContextLost())return;const o=performance.now();this.gpuT?.frameStart(),this.dbgUpBytes=0,this.dbgPhysUp=!1;let r=this.mark("pre",o);this.applyQuality();const n=this.level,c=Math.min(Math.max(i,0),100)/1e3;this.time=(this.time+c)%3600,this.touch.s+=((this.touch.on?1:0)-this.touch.s)*(1-Math.exp(-c*14));const h=this.vs.update(e,Math.min(i,100));if(h?(this.shards.clear(),this.sparks.clear()):this.spawnEvents(e),this.quality.fine!==this.v7&&(this.quality.fine=this.v7,this.quality.scaleIdx=0),(this.physOn!==this.dynBuilt||this.v7!==this.v7Built||(this.v7&&!this.off7.has("shader"))!==this.v7Shader||this.fx8!==this.fx8Built)&&this.buildPrograms(),this.fx8&ge.env&&this.bakeEnv8(),this.physOn){const P=performance.now();this.dyn6.update(e,this.vs,Math.min(i,100),h,this.vs.touch),this.spawnDebris(),this.dyn6.idle&&this.physZero||(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texPhys),t.texSubImage2D(t.TEXTURE_2D,0,0,0,this.gw,this.gh,t.RGBA,t.UNSIGNED_BYTE,this.dyn6.phys),t.bindTexture(t.TEXTURE_2D,this.texFlow),t.texSubImage2D(t.TEXTURE_2D,0,0,0,this.gw,this.gh,t.RGBA,t.UNSIGNED_BYTE,this.dyn6.flow),this.physZero=this.dyn6.idle,this.dbgPhysUp=!0),this.physMs=this.physMs*.9+(performance.now()-P)*.1}const f=this.vs.presence,u=this.style.id==="nano"||this.style.id==="materials";if(this.style.id==="nano")for(let P=0;P<this.occ.length;P++)this.occ[P]=f[P]*255|0;else if(u){const P=this.vs.visMat;for(let N=0;N<this.occ.length;N++)this.occ[N]=P[N]===m.MESH?f[N]*255|0:0}const d=u,v={field:!0,attr:!0,cls:!0,dyn:!0,phys:!0,occ:!0};let b=!0,x=!0;this.v7&&(this.texValid&&this.cacheValid&&!h&&(v.field=v.attr=v.cls=v.dyn=v.phys=v.occ=!1,x=this.diff7(v,d),b=!1,this.ebrPlan(i),x=this.b2aPlan(x)||x),(!this.cacheValid||h)&&(b=!0,x=!0),h&&(this.ebrOn=!1,this.ebrBusyRun=0,this.ebrCalmRun=0),(!this.texValid||h)&&(v.field=v.attr=v.cls=v.dyn=v.occ=!0),this.off7.has("tiles")&&(b=!0,x=!0),this.skip.has("cache")&&this.cacheValid&&!h&&(b=!1,x=!1),this.off7.has("uploads")&&(v.field=v.attr=v.cls=v.dyn=v.phys=v.occ=!0)),t.activeTexture(t.TEXTURE0);let p=0;if(v.field){if(t.bindTexture(t.TEXTURE_2D,this.texField),this.fieldHalf){const P=this.vs.field,N=this.fieldF;for(let H=0;H<P.length;H++)N[H]=P[H]*(1/255);t.texSubImage2D(t.TEXTURE_2D,0,0,0,this.gw,this.gh,t.RGBA,t.FLOAT,this.fieldF)}else t.texSubImage2D(t.TEXTURE_2D,0,0,0,this.gw,this.gh,t.RGBA,t.UNSIGNED_BYTE,this.vs.field);t.generateMipmap(t.TEXTURE_2D)}else p++;v.attr?(t.bindTexture(t.TEXTURE_2D,this.texAttr),t.texSubImage2D(t.TEXTURE_2D,0,0,0,this.gw,this.gh,t.RGBA,t.UNSIGNED_BYTE,this.vs.attr)):p++,v.cls?(t.bindTexture(t.TEXTURE_2D,this.texCls),t.texSubImage2D(t.TEXTURE_2D,0,0,0,this.gw,this.gh,t.RGBA,t.UNSIGNED_BYTE,this.vs.cls),t.generateMipmap(t.TEXTURE_2D)):p++,v.dyn?(t.bindTexture(t.TEXTURE_2D,this.texDyn),t.texSubImage2D(t.TEXTURE_2D,0,0,0,this.gw,this.gh,t.RG,t.FLOAT,this.vs.dyn)):p++,d&&(v.occ?(t.bindTexture(t.TEXTURE_2D,this.texOcc),t.texSubImage2D(t.TEXTURE_2D,0,0,0,this.gw,this.gh,t.RED,t.UNSIGNED_BYTE,this.occ),t.generateMipmap(t.TEXTURE_2D)):p++),this.uploadsSkipped=p,(v.field||v.cls)&&(this.bnc8Dirty=!0);{const P=this.gw*this.gh;let N=0;v.field&&(N+=P*(this.fieldHalf?16:4)),v.attr&&(N+=P*4),v.cls&&(N+=P*4),v.dyn&&(N+=P*8),d&&v.occ&&(N+=P),this.dbgPhysUp&&(N+=P*8),this.dbgUpBytes=N}this.v7&&(this.keep7(d),this.texValid=!0);let y=0;d&&(y=this.packInstances(e),t.bindBuffer(t.ARRAY_BUFFER,this.instBuf),t.bufferSubData(t.ARRAY_BUFFER,0,this.instU8,0,y*20),this.dbgUpBytes+=y*20),this.instCount=y,this.shards.step(c,e.params.gx,e.params.gy,14,1.2),this.sparks.step(c,e.params.gx,e.params.gy,2,1.8);const w=this.shards.pack(!1),T=this.sparks.pack(!0);this.uploadMs=performance.now()-o,r=this.mark("upload",r);let _=0;const k=this.view;k.update();const E=k.viewM,F=[E[0],E[4],E[8]],R=[E[1],E[5],E[9]],A=this.v7&&!this.off7.has("b1");if(this.cache&&this.useCache){const P=this.cache;t.bindFramebuffer(t.FRAMEBUFFER,P.fb),t.viewport(0,0,P.w,P.h),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,null);const N=this.P.cache;if(this.why7.full=!this.v7||b?1:0,this.why7.tiles=0,!this.v7||b)this.b2aCarry.fill(0),this.why7.b2a=0,A&&t.clear(t.COLOR_BUFFER_BIT),t.useProgram(N.prog),this.bindCommon(N),t.bindVertexArray(this.quad),t.drawArrays(t.TRIANGLE_STRIP,0,4),_++,this.cacheShare=this.cacheShare*.9+.1;else if(x){t.useProgram(N.prog),this.bindCommon(N),t.bindVertexArray(this.quad),t.enable(t.SCISSOR_TEST);const H=n.cache,V=this.tilesX,z=this.tilesY,K=this.tileDirty,ne=(q,fe,ie)=>q>=ie?fe:q*Ye*H;let me=0;for(let q=0;q<z;q++){let fe=0;for(;fe<V;){if(!K[q*V+fe]){fe++;continue}let ie=fe;for(;ie+1<V&&K[q*V+ie+1];)ie++;let Fe=q;const ht=O=>{for(let C=fe;C<=ie;C++)if(!K[O*V+C])return!1;return(fe===0||!K[O*V+fe-1])&&(ie===V-1||!K[O*V+ie+1])};for(;Fe+1<z&&ht(Fe+1);)Fe++;const $=ne(fe,P.w,V),X=ne(ie+1,P.w,V),U=ne(q,P.h,z),I=ne(Fe+1,P.h,z);t.scissor($,U,X-$,I-U),t.drawArrays(t.TRIANGLE_STRIP,0,4),_++;for(let O=q;O<=Fe;O++)for(let C=fe;C<=ie;C++)K[O*V+C]=0,me++;fe=ie+1}}t.disable(t.SCISSOR_TEST),this.cacheShare=this.cacheShare*.9+me/(V*z)*.1,this.why7.tiles=me}else this.cacheShare*=.9;this.cacheValid=!0,r=this.mark("cache",r)}this.fx8&ge.bounce&&!this.shed8&&(this.bnc8Dirty||this.bake8Always||!this.bnc8Tex)&&(this.bakeBounce8(),_++,r=this.mark("bake8",r));const g=this.scene;t.bindFramebuffer(t.FRAMEBUFFER,g?g.fb:null);const M=this.v7?this.quality.scale:1,S=g&&this.ebrOn?Math.min(1,this.ebrScale/M):1,D=g?Math.max(1,Math.round(g.w*S)):this.canvas.width,B=g?Math.max(1,Math.round(g.h*S)):this.canvas.height;this.sceneFrac=S,this.why7.ebr=S<1?1:0,t.viewport(0,0,D,B),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.depthMask(!0),t.clear(A?t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT:t.DEPTH_BUFFER_BIT);let G=_,we=0;const ee=this.v7,he=this.reliefMesh(n.density),Tt=P=>{const N=P?this.P.bgFar:this.P.bg;t.useProgram(N.prog),t.uniform1i(N.u.u_style,Ds[this.style.id]),t.uniform1i(N.u.u_direct,this.direct?1:0),this.fx8&&this.setFx8(N.u),t.bindVertexArray(this.quad),t.drawArrays(t.TRIANGLE_STRIP,0,4),G++},ct=()=>{if(!(d&&y>0)||this.skip.has("micro"))return;const P=this.P.nano;this.bindCommon(P);for(let N=0;N<6;N++){const H=this.kindCount[N];if(!H)continue;const z=this.style.id==="materials"&&(N===2||N===5)&&(n.detail<1||H>2500)?N===2?6:7:N,K=this.micro[z];ee&&Us[z]&&!this.off7.has("cull")&&!this.off7.has("cull"+z)?t.enable(t.CULL_FACE):t.disable(t.CULL_FACE),t.bindVertexArray(K.vao),t.bindBuffer(t.ARRAY_BUFFER,this.instBuf);const ne=this.kindOff[N]*20;t.vertexAttribPointer(2,4,t.FLOAT,!1,20,ne),t.vertexAttribPointer(3,4,t.UNSIGNED_BYTE,!0,20,ne+16),t.uniform1i(P.u.u_kind,N),t.uniform1f(P.u.u_zBase,this.style.id==="materials"?.55:0),t.uniform1i(P.u.u_v5,this.style.id==="materials"?1:0),t.drawElementsInstanced(t.TRIANGLES,K.count,t.UNSIGNED_SHORT,0,H),G++,we+=K.count/3*H}t.disable(t.CULL_FACE)},lt=()=>{this.bindCommon(this.P.surface),t.bindVertexArray(he.vao),this.skip.has("surface")||t.drawElements(t.TRIANGLES,he.count,he.type,0),G++,we+=he.count/3};!ee||this.off7.has("order")?(Tt(!1),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),lt(),r=this.mark("surface",r),ct()):(t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),ct(),r=this.mark("micro",r),t.depthFunc(t.LESS),lt(),t.depthFunc(t.LEQUAL),t.depthMask(!1),Tt(!0),t.depthMask(!0),r=this.mark("surface",r));const Oe=this.P.shell,qe=Oe&&n.detail>0&&(this.style.shell??0)>0?this.organicRows():null;if(Oe&&qe&&!this.skip.has("shell")){if(this.bindCommon(Oe),t.bindVertexArray(he.vao),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.depthMask(!1),!ee||this.off7.has("shellrows"))t.drawElements(t.TRIANGLES,he.count,he.type,0);else{const P=n.density,N=(this.gw+te*2)*P,H=(this.gh+te*2)*P,V=Math.max(0,Math.floor((qe[0]-10+te)*P)),z=Math.min(H,Math.ceil((qe[1]+11+te)*P));z>V&&t.drawElements(t.TRIANGLES,(z-V)*N*6,he.type,V*N*6*4)}t.depthMask(!0),t.disable(t.BLEND),G++,we+=he.count/3}if(ee?r=this.mark("shell",r):r=this.mark("micro",r),w+T>0&&!this.skip.has("particles")){t.bindVertexArray(this.partVao),t.bindBuffer(t.ARRAY_BUFFER,this.partBuf);const P=(N,H,V)=>{t.bufferSubData(t.ARRAY_BUFFER,0,N.out,0,H*st),t.useProgram(V.prog),t.uniformMatrix4fv(V.u.u_viewProj,!1,k.viewProj),t.uniform3fv(V.u.u_camR,F),t.uniform3fv(V.u.u_camU,R),t.uniform3fv(V.u.u_eye,k.eye),t.uniform3fv(V.u.u_lightDir,this.style.light.dir),t.uniform3fv(V.u.u_lightCol,this.style.light.color),t.uniform1i(V.u.u_direct,this.direct?1:0),this.fx8&&this.setFx8(V.u),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,H),G++,we+=H*2};w&&(t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),P(this.shards,w,this.P.shard)),T&&(t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.depthMask(!1),P(this.sparks,T,this.P.spark),t.depthMask(!0)),t.disable(t.BLEND)}if(t.disable(t.DEPTH_TEST),r=this.mark("particles",r),g&&A&&g.depth&&t.invalidateFramebuffer(t.FRAMEBUFFER,[t.DEPTH_ATTACHMENT]),g){const P=n.bloom&&this.bloomA.length===3&&!this.skip.has("bloom");if(t.bindVertexArray(this.quad),P){const H=(q,fe,ie,Fe)=>{t.bindFramebuffer(t.FRAMEBUFFER,ie.fb),t.viewport(0,0,ie.w,ie.h),A&&t.clear(t.COLOR_BUFFER_BIT),t.useProgram(q.prog),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,fe),t.uniform1i(q.u.u_src,0),Fe(q.u),t.drawArrays(t.TRIANGLE_STRIP,0,4),G++},[V,z,K]=this.bloomA,[,ne,me]=this.bloomB;H(this.P.bright,g.tex,V,q=>{t.uniform2f(q.u_texel,.5/g.w,.5/g.h),t.uniform4f(q.u_sub,D/g.w,B/g.h,(D-.5)/g.w,(B-.5)/g.h)}),H(this.P.blur,V.tex,z,q=>t.uniform2f(q.u_dir,1/V.w,0)),H(this.P.blur,z.tex,ne,q=>t.uniform2f(q.u_dir,1/z.w,0)),H(this.P.blur,ne.tex,z,q=>t.uniform2f(q.u_dir,0,1/z.h)),H(this.P.blur,z.tex,K,q=>t.uniform2f(q.u_dir,1/z.w,0)),H(this.P.blur,K.tex,me,q=>t.uniform2f(q.u_dir,0,1/K.h)),H(this.P.blur,me.tex,K,q=>t.uniform2f(q.u_dir,2/K.w,0)),H(this.P.blur,K.tex,me,q=>t.uniform2f(q.u_dir,0,2/K.h))}t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),A&&(t.depthMask(!0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT));const N=this.P.comp;if(t.useProgram(N.prog),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,g.tex),t.uniform1i(N.u.u_scene,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,P?this.bloomA[1].tex:g.tex),t.uniform1i(N.u.u_bloom1,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,P?this.bloomB[2].tex:g.tex),t.uniform1i(N.u.u_bloom2,2),t.uniform1f(N.u.u_bloom,P?this.style.bloom:0),t.uniform1f(N.u.u_exposure,this.style.exposure),t.uniform4f(N.u.u_sub,D/g.w,B/g.h,(D-.5)/g.w,(B-.5)/g.h),this.fx8&&this.setFx8(N.u),this.fx8&ge.haze){const H=this.style.light.dir,V=400,z=k.viewProj,K=this.gw/2+H[0]*V,ne=-this.gh/2+H[1]*V,me=H[2]*V,q=z[0]*K+z[4]*ne+z[8]*me+z[12],fe=z[1]*K+z[5]*ne+z[9]*me+z[13],ie=z[3]*K+z[7]*ne+z[11]*me+z[15];ie>.001?t.uniform3f(N.u.u_sun,q/ie*.5+.5,fe/ie*.5+.5,1):t.uniform3f(N.u.u_sun,.5,1.5,.5)}t.drawArrays(t.TRIANGLE_STRIP,0,4),A&&t.invalidateFramebuffer(t.FRAMEBUFFER,[t.DEPTH]),G++}t.bindVertexArray(null),r=this.mark("post",r),this.gpuT?.frameEnd(),this.drawCalls=G,this.tris=Math.round(we),this.frameMs=performance.now()-o}ebrPlan(e){const s=this.tileDirty,i=s.length;let t=0;for(let c=0;c<i;c++)t+=s[c];const o=this.v7&&!this.off7.has("ebr"),r=o&&!this.why7.touch&&t>=i*Hs;r&&(this.ebrBusyN++,e>=25&&e<=250&&(this.ebrMisses.push(this.ebrBusyN),this.ebrMisses.length>3&&this.ebrMisses.shift(),this.ebrMisses.length===3&&this.ebrBusyN-this.ebrMisses[0]<120&&(this.ebrArmed=!0)));const n=this.ebrArmed||this.off7.has("ebrarm");r&&n?(this.ebrBusyRun++,this.ebrCalmRun=0):r||(this.ebrCalmRun++,this.ebrBusyRun=0),!this.ebrOn&&n&&this.ebrBusyRun>=this.ebrIn?this.ebrOn=!0:this.ebrOn&&this.ebrCalmRun>=this.ebrOut&&(this.ebrOn=!1),o||(this.ebrOn=!1)}get ebrMissCount(){return this.ebrMisses.length}b2aPlan(e){const s=this.tileDirty,i=this.b2aCarry,t=s.length;let o=!1;for(let h=0;h<t;h++)i[h]&&(s[h]=1,o=!0);if(!e&&!o)return!1;this.b2aParity^=1;let r=0;for(let h=0;h<t;h++)r+=s[h];const n=this.v7&&!this.off7.has("b2a")&&!this.why7.touch&&r>=t*Hs;this.why7.b2a=n?1:0;const c=this.tilesX;for(let h=0;h<t;h++){const f=n&&s[h]===1&&((h/c|0)&1)===this.b2aParity;i[h]=f?1:0,f&&(s[h]=0)}return!0}invalidate7(){this.cacheValid=!1,this.texValid=!1}bakeEnv8(){const e=this.gl,s=this.style,i=`${s.light.dir.join()}|${s.light.color.join()}|${this.s8[0]}`;if(i===this.env8Key&&this.env8Tex)return;this.env8Prog||(this.env8Prog=j(e,et,Ka,"env8-bake")),this.env8Tex||(this.env8Tex=e.createTexture(),e.bindTexture(e.TEXTURE_CUBE_MAP,this.env8Tex),e.texStorage2D(e.TEXTURE_CUBE_MAP,6,e.RGBA8,128,128),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.env8Fb=e.createFramebuffer()),this.env8Key=i;const t=this.env8Prog,o=t.u,r=qs(s.light.dir);e.useProgram(t.prog),e.uniform3fv(o.u_lightCol,s.light.color),e.uniformMatrix3fv(o.u_key8,!1,r.key),e.uniformMatrix3fv(o.u_rim8,!1,r.rim),this.setFx8(o),e.bindFramebuffer(e.FRAMEBUFFER,this.env8Fb),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.bindVertexArray(this.quad);for(let n=0;n<6;n++){const c=128>>n;e.viewport(0,0,c,c),e.uniform1f(o.u_size,c),e.uniform1f(o.u_rough,n/5*(n/5));for(let h=0;h<6;h++)e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+h,this.env8Tex,n),e.uniform1i(o.u_face,h),e.drawArrays(e.TRIANGLE_STRIP,0,4)}e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null)}bakeBounce8(){const e=this.gl;this.bnc8Prog||(this.bnc8Prog=j(e,et,Qa,"bounce8-bake")),this.bnc8Tex||(this.bnc8Tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.bnc8Tex),e.texStorage2D(e.TEXTURE_2D,1,this.hdr?e.RGBA16F:e.RGBA8,this.gw*this.bnc8Res,this.gh*this.bnc8Res),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.bnc8Fb=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.bnc8Fb),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.bnc8Tex,0));const s=this.bnc8Prog,i=s.u;e.useProgram(s.prog),e.bindFramebuffer(e.FRAMEBUFFER,this.bnc8Fb),e.viewport(0,0,this.gw*this.bnc8Res,this.gh*this.bnc8Res),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.uniform2f(i.u_grid,this.gw*this.bnc8Res,this.gh*this.bnc8Res),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.texField),e.uniform1i(i.u_field,0),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,this.texCls),e.uniform1i(i.u_cls,3),e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),this.bnc8Dirty=!1,this.bnc8Bakes++}readCache(){const e=this.cache;if(!e||!this.useCache)return null;const s=this.gl;s.bindFramebuffer(s.FRAMEBUFFER,e.fb);const i=[];for(const t of[s.COLOR_ATTACHMENT0,s.COLOR_ATTACHMENT1]){s.readBuffer(t);const o=new Float32Array(e.w*e.h*4);s.readPixels(0,0,e.w,e.h,s.RGBA,s.FLOAT,o),i.push(o)}return s.readBuffer(s.COLOR_ATTACHMENT0),s.bindFramebuffer(s.FRAMEBUFFER,null),i}readFrame(){const e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null);const s=new Uint8Array(this.canvas.width*this.canvas.height*4);return e.readPixels(0,0,this.canvas.width,this.canvas.height,e.RGBA,e.UNSIGNED_BYTE,s),s}stats(){return{renderer:"engine",engine:this.v7?"v7":"v6",fx8:this.fx8,shed8:this.shed8,v7:this.v7,cacheShare:+this.cacheShare.toFixed(3),uploadsSkipped:this.uploadsSkipped,dynamics:this.physOn,physMs:+this.physMs.toFixed(2),style:this.style.id,quality:this.level.name,qualityMode:this.quality.mode,qualityScale:this.v7?this.quality.scale:1,thermalHold:this.quality.thermal,buffer:[this.canvas.width,this.canvas.height],hdr:this.hdr,draws:this.drawCalls,triangles:this.tris,instances:this.instCount,shards:this.shards.count,sparks:this.sparks.count,cpuMs:Math.round(this.frameMs*100)/100,uploadMs:Math.round(this.uploadMs*100)/100,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}class vi{constructor(e,s){l(this,"ext");l(this,"open",null);l(this,"frame",[]);l(this,"pending",[]);l(this,"free",[]);l(this,"ms",{});l(this,"total",0);l(this,"frames",0);l(this,"disjoint",0);l(this,"winSum",0);l(this,"winN",0);this.gl=e,this.ext=s}resetWindow(){this.winSum=0,this.winN=0}static create(e){const s=e.getExtension("EXT_disjoint_timer_query_webgl2");return s?new vi(e,s):null}q(){return this.free.pop()??this.gl.createQuery()}frameStart(){this.poll(),this.frame=[],this.begin("pre")}begin(e){if(this.pending.length>6){this.open=null;return}const s=this.q();this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT,s),this.open={name:e,q:s}}lap(e){this.open&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.frame.push({name:e,q:this.open.q}),this.begin("next"))}frameEnd(){this.open&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.frame.push({name:"tail",q:this.open.q}),this.open=null),this.frame.length&&this.pending.push(this.frame),this.frame=[]}poll(){const e=this.gl;for(;this.pending.length;){const s=this.pending[0];if(!e.getQueryParameter(s[s.length-1].q,e.QUERY_RESULT_AVAILABLE))break;this.pending.shift();const i=e.getParameter(this.ext.GPU_DISJOINT_EXT);i&&this.disjoint++;const t={};let o=0;for(const{name:r,q:n}of s){const c=e.getQueryParameter(n,e.QUERY_RESULT);this.free.push(n),!i&&(t[r]=(t[r]??0)+c/1e6,o+=c/1e6)}if(!i){for(const r of Object.keys(t))this.ms[r]=(this.ms[r]??t[r])*.9+t[r]*.1;this.total=this.frames?this.total*.9+o*.1:o,this.frames++,this.winSum+=o,this.winN++}}}}const go="morph",Ot="saves";function xo(){return new Promise((a,e)=>{const s=indexedDB.open(go,1);s.onupgradeneeded=()=>{s.result.objectStoreNames.contains(Ot)||s.result.createObjectStore(Ot,{keyPath:"id"})},s.onsuccess=()=>a(s.result),s.onerror=()=>e(s.error??new Error("IndexedDB unavailable"))})}async function Yt(a,e){const s=await xo();try{return await new Promise((i,t)=>{const o=s.transaction(Ot,a),r=e(o.objectStore(Ot));o.oncomplete=()=>i(r.result),o.onerror=()=>t(o.error??new Error("Storage error")),o.onabort=()=>t(o.error??new Error("Storage aborted (quota?)"))})}finally{s.close()}}const Ys=a=>Yt("readwrite",e=>e.put(a)).then(()=>{}),yo=a=>Yt("readonly",e=>e.get(a)),wo=a=>Yt("readwrite",e=>e.delete(a)).then(()=>{});async function Eo(){return(await Yt("readonly",e=>e.getAll())??[]).map(({bytes:e,...s})=>({...s,size:e.byteLength})).sort((e,s)=>s.createdAt.localeCompare(e.createdAt))}async function _o(){try{return await navigator.storage?.persist?.()??!1}catch{return!1}}const _e=a=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`,Be={zoomOut:_e('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6"/>'),expand:_e('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),collapse:_e('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),draw:_e('<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16l-1 4z"/>'),erase:_e('<path d="M7 21h10M5 15l7-7 6 6-5 5H9z"/><path d="M12 8l3-3 6 6-3 3"/>'),cut:_e('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>'),heat:_e('<path d="M12 22a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-3-2 2-3 4-3 7a6 6 0 0 0 6 6z"/>'),cool:_e('<path d="M12 2v20M4.9 6l14.2 12M19.1 6L4.9 18M9 4l3 2 3-2M9 20l3-2 3 2"/>'),push:_e('<path d="M5 12h14M13 6l6 6-6 6"/>'),play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l13-7.5z"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',step:_e('<path d="M6 5v14l9-7zM18 5v14"/>'),reset:_e('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),menu:_e('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>')},Zt=1e3/60,$s=16,Ao=70,pt=[.25,.5,1,2,4],To=[m.FEED,m.CRYSTAL,m.MESH,m.REPLICATOR,m.WALL,m.HEATER],Ro={[m.FEED]:"radial-gradient(circle at 35% 30%, #d9b27a, #8a6438)",[m.CRYSTAL]:"linear-gradient(135deg, #e8fbff 0%, #6fdcff 45%, #2a6f9c 100%)",[m.MESH]:"linear-gradient(160deg, #f2eeff 0%, #a497d8 40%, #4b3f82 100%)",[m.REPLICATOR]:`radial-gradient(circle at 40% 40%, #fff 0 12%, rgb(${oi(2).map(a=>a|0).join(",")}) 30%, #12331f 100%)`,[m.WALL]:"linear-gradient(160deg, #5c6478, #2a3040)",[m.HEATER]:"radial-gradient(circle at 50% 50%, #fff3c0 0 10%, #ff9a30 35%, #ff2d55 100%)"},Mo=2500,ko=2,Xs="morph.v7.renderer",Ws="morph.quality",js="morph.v7.dynamics",bi="morph.v8.fx",Pe=[{bit:ge.env,idx:0,name:"Studio lighting",max:150,def:100},{bit:ge.tone,idx:1,name:"Tone and colour",max:100,def:100},{bit:ge.bloom,idx:2,name:"Soft bloom",max:200,def:100},{bit:ge.plate,idx:3,name:"Mirror plate",max:100,def:70},{bit:ge.fire,idx:4,name:"Crystal flashes",max:200,def:100},{bit:ge.gem,idx:5,name:"Crystal optics",max:150,def:100},{bit:ge.mat,idx:6,name:"Material models",max:150,def:100},{bit:ge.bounce,idx:7,name:"Bounce light",max:200,def:100}],ss=Pe.reduce((a,e)=>a|e.bit,0);function So(){const a={fx:ss,s:Pe.map(e=>e.def/100)};try{const e=JSON.parse(Ut(bi)??"null");if(e&&typeof e.fx=="number"&&Array.isArray(e.s)&&e.s.length>=4){const s=Pe.map((t,o)=>o<e.s.length?Math.min(t.max/100,Math.max(0,Number(e.s[o])||0)):t.def/100),i=Pe.reduce((t,o,r)=>r>=e.s.length?t|o.bit:t,0);return{fx:(e.fx|i)&ss,s}}}catch{}return a}function Ut(a){try{return localStorage.getItem(a)}catch{return null}}function Bt(a,e){try{localStorage.setItem(a,e)}catch{}}const Fo=[{id:"draw",label:"Draw"},{id:"erase",label:"Erase"},{id:"cut",label:"Cut"},{id:"heat",label:"Heat"},{id:"cool",label:"Cool"},{id:"push",label:"Push"}],L=(a,e=document)=>e.querySelector(a),se=a=>{const e=document.createElement("template");return e.innerHTML=a.trim(),e.content.firstElementChild};class Lo{constructor(e){l(this,"engine");l(this,"renderer");l(this,"quality",new ra);l(this,"rendererPref","engine");l(this,"rebuilds",0);l(this,"restoreTimer",0);l(this,"rendererNote","");l(this,"immersive",!1);l(this,"tool","draw");l(this,"mat",m.FEED);l(this,"brush",2);l(this,"playing",!0);l(this,"speedIdx",2);l(this,"strokeCount",0);l(this,"replay",null);l(this,"dirty",!1);l(this,"fps",0);l(this,"stepMs",0);l(this,"drawMs",0);l(this,"touchLat",[]);l(this,"inputTs",0);l(this,"drawnInputTs",0);l(this,"frameTimes",[]);l(this,"dbgIdle",!1);l(this,"dbgFrame",null);l(this,"bench",null);l(this,"acc",0);l(this,"last",0);l(this,"pointers",new Map);l(this,"touches",new Map);l(this,"gesture",null);l(this,"gestureLock",!1);l(this,"pendingStroke",null);l(this,"root");l(this,"toastTimer",0);l(this,"frame",e=>{const s=this.last?Math.min(e-this.last,250):Zt;if(this.last=e,this.drawnInputTs&&(this.touchLat.push(e-this.drawnInputTs),this.touchLat.length>300&&this.touchLat.shift(),this.drawnInputTs=0),this.frameTimes.push(s),this.bench?.rec&&this.bench.rec.push(s),this.frameTimes.length>240&&this.frameTimes.shift(),this.dbgIdle){this.dbgFrame?.(s,0),requestAnimationFrame(this.frame);return}const i=performance.now();let t=0;if(this.replay)this.advanceReplay(Math.max(1,pt[this.speedIdx]*4));else if(this.playing){for(this.acc+=s*pt[this.speedIdx];this.acc>=Zt&&t<$s;)this.engine.tick(),this.acc-=Zt,t++;t===$s&&(this.acc=0),t>0&&(this.dirty=!0)}else this.engine.flush();const o=performance.now(),r=this.renderer.view.camera;r.update(s);const n=L("#zoom-reset");n.hidden===r.isZoomed&&(n.hidden=!r.isZoomed),this.quality.sample(s,e)&&this.syncMenu(),this.renderer.draw(this.replay?this.replay.world:this.engine.world,e,s),this.inputTs&&(this.drawnInputTs=this.inputTs,this.inputTs=0);const c=performance.now();this.stepMs=this.stepMs*.9+(o-i)*.1,this.drawMs=this.drawMs*.9+(c-o)*.1,this.bench?.work&&this.bench.work.push(c-i),this.dbgFrame?.(s,c-i,e,i,t),this.fps=this.fps*.95+1e3/Math.max(s,1)*.05,((this.engine.world.tick&15)===0||!this.playing)&&(L("#st-a").textContent=`tick ${this.engine.world.tick}`,L("#st-b").textContent=this.renderer.kind!=="classic"?`${this.fps.toFixed(0)} fps · ${this.quality.current.name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`:`${this.fps.toFixed(0)} fps`),requestAnimationFrame(this.frame)});e.innerHTML="",this.root=e,this.engine=new xt(Nt[0].id,1);const s=new URLSearchParams(location.search),i=s.get("renderer");this.rendererPref=Ks(i)??Ks(Ut(Xs))??"engine";const t=s.get("quality")??Ut(Ws)??"auto";this.quality.setMode(t==="auto"||!/^[0-3]$/.test(t)?"auto":Number(t)),this.renderer=this.makeRenderer(this.rendererPref),this.buildUI(e),this.onResize(),window.addEventListener("resize",()=>this.onResize()),window.visualViewport?.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&this.autosave()}),window.addEventListener("pagehide",()=>void this.autosave()),setInterval(()=>void this.autosave(),15e3)}noteInput(e){this.inputTs||(this.inputTs=e.timeStamp||performance.now())}makeRenderer(e){const s=se('<canvas id="world" aria-label="Simulation canvas"></canvas>'),i=document.getElementById("world");i?i.replaceWith(s):this.root.prepend(s);const{w:t,h:o}=this.engine.world;let r;if(this.rendererNote="",e==="engine")try{const n=new bo(s,t,o,this.quality,"materials");n.dynamics=Ut(js)!=="0";const c=So();n.fx8=c.fx,n.s8.set(c.s),n.onLost=()=>this.onGpuLost(n,"engine"),n.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},r=n}catch(n){console.warn("MORPH Engine unavailable, using Classic",n),this.rendererNote="The MORPH Engine needs WebGL 2; using Classic.";const c=se('<canvas id="world" aria-label="Simulation canvas"></canvas>');s.replaceWith(c),r=new kt(c,t,o)}else if(e==="living")try{const n=new Pa(s,t,o,this.quality);n.onLost=()=>this.onGpuLost(n,"living"),n.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},r=n}catch(n){console.warn("v3 renderer unavailable, using Classic",n),this.rendererNote="Living graphics need WebGL 2; using Classic.";const c=se('<canvas id="world" aria-label="Simulation canvas"></canvas>');s.replaceWith(c),r=new kt(c,t,o)}else if(e==="enhanced")try{const n=new ba(s,t,o,this.quality);n.onLost=()=>{this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)},r=n}catch(n){console.warn("WebGL 2 renderer unavailable, using Classic",n),this.rendererNote="Enhanced graphics need WebGL 2; using Classic.";const c=se('<canvas id="world" aria-label="Simulation canvas"></canvas>');s.replaceWith(c),r=new kt(c,t,o)}else r=new kt(s,t,o);return this.renderer&&(r.view.camera.copyFrom(this.renderer.view.camera),r.heatView=this.renderer.heatView,this.renderer.dispose()),this.bindCanvas(r.canvas),r}onGpuLost(e,s){window.clearTimeout(this.restoreTimer),this.restoreTimer=window.setTimeout(()=>{this.renderer!==e||!e.lost||(this.rebuilds<ko?(this.rebuilds++,this.rendererNote="",this.switchRenderer(s,!1)):(this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)))},Mo)}switchRenderer(e,s=!0){this.rendererPref=e,s&&Bt(Xs,e),this.renderer=this.makeRenderer(e),this.onResize(),this.syncMenu()}setQuality(e){this.quality.setMode(e,performance.now()),Bt(Ws,String(e)),this.syncMenu()}setImmersive(e){this.immersive=e,document.body.classList.toggle("immersive",e),this.onResize()}buildUI(e){e.append(se(`<div class="hud-top">
        <button class="pill" id="exp-btn" aria-haspopup="dialog"><span id="exp-name"></span><span class="caret">▼</span></button>
        <div class="stats" id="stats" aria-live="off"><div id="st-a">tick 0</div><div id="st-b">-- fps</div></div>
        <button class="icon-btn" id="zoom-reset" aria-label="Reset zoom" hidden>${Be.zoomOut}</button>
        <button class="icon-btn" id="immersive-btn" aria-label="Immersive view">${Be.expand}</button>
        <button class="icon-btn" id="menu-btn" aria-label="Menu">${Be.menu}</button>
      </div>`),se(`<button class="icon-btn exit-immersive" id="exit-immersive" aria-label="Show controls">${Be.collapse}</button>`),se('<div class="replay-banner" id="replay-banner">Replaying…</div>'),se('<div class="toast" id="toast" role="status"></div>'),se('<div class="bench-ov" id="bench-ov" role="status"><div><p>Benchmark running</p><p class="muted small" id="bench-msg"></p><p class="muted small">Keep the phone still and the screen on.</p><button class="btn" id="bench-stop">Stop</button></div></div>'),se('<div id="safe-probe" aria-hidden="true"></div>'));const s=se('<div class="dock" id="dock"></div>'),i=se('<div class="row mats" id="mats" role="toolbar" aria-label="Material"></div>');for(const r of To)i.append(se(`<button class="chip" data-mat="${r}" aria-pressed="false"><span class="sw" style="background:${Ro[r]}"></span>${hs[r]}</button>`));const t=se('<div class="row tools" id="tools" role="toolbar" aria-label="Tools"></div>');for(const r of Fo)t.append(se(`<button class="tool" data-tool="${r.id}" aria-pressed="false">${Be[r.id]}<span>${r.label}</span></button>`));const o=se(`<div class="row transport">
      <button class="tbtn" id="reset-btn" aria-label="Reset experiment">${Be.reset}</button>
      <button class="tbtn" id="step-btn" aria-label="Single step">${Be.step}</button>
      <button class="tbtn primary" id="play-btn" aria-label="Pause"></button>
      <button class="tbtn" id="speed-btn" aria-label="Speed">1x</button>
      <button class="tbtn" id="brush-btn" aria-label="Brush size"><span class="brush-dot"></span></button>
    </div>`);s.append(i,t,o),e.append(s),e.append(se('<div class="scrim" id="scrim"></div>')),e.append(this.buildExperimentSheet(),this.buildMenuSheet(),this.buildBenchSheet()),L("#exp-btn").addEventListener("click",()=>this.openSheet("exp-sheet")),L("#menu-btn").addEventListener("click",()=>{this.refreshSlots(),this.syncMenu(),this.openSheet("menu-sheet")}),L("#scrim").addEventListener("click",()=>this.closeSheets()),L("#zoom-reset").addEventListener("click",()=>this.renderer.view.camera.reset()),L("#immersive-btn").addEventListener("click",()=>this.setImmersive(!0)),L("#exit-immersive").addEventListener("click",()=>this.setImmersive(!1)),i.addEventListener("click",r=>{const n=r.target.closest("[data-mat]");n&&(this.mat=Number(n.dataset.mat),this.tool="draw",this.syncControls())}),t.addEventListener("click",r=>{const n=r.target.closest("[data-tool]");n&&(this.tool=n.dataset.tool,this.syncControls())}),L("#play-btn").addEventListener("click",()=>{this.playing=!this.playing,this.syncControls()}),L("#step-btn").addEventListener("click",()=>{this.replay||(this.playing=!1,this.engine.tick(),this.dirty=!0,this.syncControls())}),L("#speed-btn").addEventListener("click",()=>{this.speedIdx=(this.speedIdx+1)%pt.length,this.syncControls()}),L("#brush-btn").addEventListener("click",()=>{this.brush=this.brush%4+1,this.syncControls()}),L("#reset-btn").addEventListener("click",()=>this.loadExperiment(this.engine.experimentId,this.engine.seed)),this.syncControls()}buildExperimentSheet(){const e=se('<div class="sheet" id="exp-sheet" role="dialog" aria-label="Experiments"><div class="grab"></div><h2>Experiments</h2><div class="cards" id="exp-cards"></div></div>'),s=L("#exp-cards",e);return Nt.forEach((i,t)=>{const o=se(`<button class="card" data-exp="${i.id}"><span class="t">${t+1}. ${i.name}</span><span class="d">${i.blurb}</span></button>`);o.addEventListener("click",()=>{this.loadExperiment(i.id,1),this.closeSheets()}),s.append(o)}),e}buildBenchSheet(){const e=se(`<div class="sheet" id="bench-sheet" role="dialog" aria-label="Benchmark results"><div class="grab"></div>
      <h2>Benchmark</h2>
      <pre class="bench-out" id="bench-out"></pre>
      <div class="btn-row"><button class="btn accent" id="bench-copy">Copy results</button><button class="btn" id="bench-close">Close</button></div>
    </div>`);return L("#bench-copy",e).addEventListener("click",()=>{const s=L("#bench-out").textContent??"",i=()=>this.toast("Results copied","ok"),t=()=>{const o=document.createRange();o.selectNodeContents(L("#bench-out"));const r=window.getSelection();r?.removeAllRanges(),r?.addRange(o),this.toast(document.execCommand?.("copy")?"Results copied":"Select the text to copy it","")};navigator.clipboard?.writeText?navigator.clipboard.writeText(s).then(i,t):t()}),L("#bench-close",e).addEventListener("click",()=>this.closeSheets()),e}buildMenuSheet(){const e=se(`<div class="sheet" id="menu-sheet" role="dialog" aria-label="Menu"><div class="grab"></div>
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
        <button data-q="auto">Auto</button>${it.map((i,t)=>`<button data-q="${t}">${i.name}</button>`).join("")}
      </div>
      <p class="muted small" id="gfx-note"></p>
      <div class="row-between"><span>Matter dynamics</span><button class="switch" id="dyn-view" role="switch" aria-checked="true" aria-label="Matter dynamics"></button></div>
      <h3>v8 rendering</h3>
      ${Pe.map(i=>`<div class="row-between"><span>${i.name} <span class="muted small" id="fx8v-${i.bit}"></span></span><button class="switch" id="fx8-${i.bit}" role="switch" aria-checked="true" aria-label="${i.name}"></button></div>
      <input class="range" id="fx8s-${i.bit}" type="range" min="0" max="${i.max}" step="5" aria-label="${i.name} strength" />`).join("")}
      <div class="row-between"><span>Heat overlay</span><button class="switch" id="heat-view" role="switch" aria-checked="false" aria-label="Heat overlay"></button></div>
      <h3>Run</h3>
      <div class="btn-row"><button class="btn" id="reseed-btn">New random seed</button><button class="btn" id="bench-btn">Benchmark</button></div>
      <div class="btn-row"><button class="btn" id="bench8-btn">Benchmark v8 effects</button></div>
      <div class="btn-row"><button class="btn" id="prof8-btn">Profile v8 frame</button></div>
      <p class="muted" id="about"></p>
    </div>`);L("#save-btn",e).addEventListener("click",()=>void this.saveSlot()),L("#replay-btn",e).addEventListener("click",()=>{this.closeSheets(),this.startReplay()}),L("#grav",e).addEventListener("click",i=>{const t=i.target.closest("[data-g]");if(!t)return;const[o,r]=(t.dataset.g??"0,1").split(",").map(Number);this.engine.queue({k:"param",key:"gx",value:o}),this.engine.queue({k:"param",key:"gy",value:r}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),L("#mut",e).addEventListener("change",i=>{this.engine.queue({k:"param",key:"mutation",value:Number(i.target.value)}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),L("#rend",e).addEventListener("click",i=>{const t=i.target.closest("[data-r]");t&&this.switchRenderer(t.dataset.r)}),L("#qual",e).addEventListener("click",i=>{const t=i.target.closest("[data-q]");t&&this.setQuality(t.dataset.q==="auto"?"auto":Number(t.dataset.q))}),L("#heat-view",e).addEventListener("click",()=>{this.renderer.heatView=!this.renderer.heatView,this.syncMenu()}),L("#dyn-view",e).addEventListener("click",()=>{const i=this.renderer;this.renderer.kind!=="engine"||i.dynamics===void 0||(i.dynamics=!i.dynamics,Bt(js,i.dynamics?"1":"0"),this.syncMenu())});const s=i=>Bt(bi,JSON.stringify({fx:i.fx8,s:Pe.map(t=>+i.s8[t.idx].toFixed(2))}));for(const i of Pe)L(`#fx8-${i.bit}`,e).addEventListener("click",()=>{if(this.renderer.kind!=="engine")return;const t=this.renderer;t.fx8^=i.bit,s(t),this.syncMenu()}),L(`#fx8s-${i.bit}`,e).addEventListener("input",t=>{if(this.renderer.kind!=="engine")return;const o=this.renderer;o.s8[i.idx]=Number(t.target.value)/100,s(o),this.syncMenu()});return L("#bench-btn",e).addEventListener("click",()=>void this.runBenchmark()),L("#bench8-btn",e).addEventListener("click",()=>void this.runBenchmark({effects:!0})),L("#prof8-btn",e).addEventListener("click",()=>void this.runBenchmark({profile:!0,settle:1e3,measure:4e3})),L("#reseed-btn",e).addEventListener("click",()=>{this.loadExperiment(this.engine.experimentId,Date.now()%1e6+2),this.closeSheets()}),e}openSheet(e){this.closeSheets(),L("#scrim").classList.add("open"),L("#"+e).classList.add("open")}closeSheets(){L("#scrim").classList.remove("open"),document.querySelectorAll(".sheet.open").forEach(e=>e.classList.remove("open"))}syncControls(){document.querySelectorAll("[data-tool]").forEach(o=>o.setAttribute("aria-pressed",String(o.dataset.tool===this.tool))),document.querySelectorAll("[data-mat]").forEach(o=>o.setAttribute("aria-pressed",String(this.tool==="draw"&&Number(o.dataset.mat)===this.mat)));const e=L("#play-btn");e.innerHTML=this.playing?`${Be.pause}<span>Pause</span>`:`${Be.play}<span>Play</span>`,e.setAttribute("aria-label",this.playing?"Pause":"Play"),e.classList.toggle("paused",!this.playing),L("#speed-btn").textContent=`${pt[this.speedIdx]}x`;const s=L(".brush-dot"),i=4+this.brush*4;s.style.width=s.style.height=`${i}px`,L("#brush-btn").setAttribute("aria-label",`Brush size ${this.brush}`);const t=Ne(this.engine.experimentId);L("#exp-name").textContent=t.name,document.querySelectorAll("[data-exp]").forEach(o=>o.setAttribute("aria-current",String(o.dataset.exp===t.id)))}syncMenu(){const e=this.engine.world.params;document.querySelectorAll("#grav [data-g]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.g===`${e.gx},${e.gy}`))),L("#mut").value=String(e.mutation),L("#mut-val").textContent=`(${(e.mutation/10).toFixed(1)}%)`,L("#heat-view").setAttribute("aria-checked",String(this.renderer.heatView));const s=this.renderer.kind,i=L("#dyn-view");i.setAttribute("aria-checked",String(s==="engine"&&this.renderer.dynamics)),i.disabled=s!=="engine";for(const n of Pe){const c=s==="engine"?this.renderer:null,h=!!c&&(c.fx8&n.bit)!==0,f=L(`#fx8-${n.bit}`);f.setAttribute("aria-checked",String(h)),f.disabled=!c;const u=L(`#fx8s-${n.bit}`),d=c?Math.round(c.s8[n.idx]*100):n.def;u.value=String(d),u.disabled=!h,L(`#fx8v-${n.bit}`).textContent=h?`${d}%`:"off"}L("#bench-btn").disabled=s!=="engine",L("#bench8-btn").disabled=s!=="engine",L("#prof8-btn").disabled=s!=="engine";const t=s!=="classic",o=s==="engine"?"engine":s==="living"?"living":s==="gl"?"enhanced":"classic";document.querySelectorAll("#rend [data-r]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.r===o))),document.querySelectorAll("#qual [data-q]").forEach(n=>{n.setAttribute("aria-pressed",String(n.dataset.q===String(this.quality.mode))),n.disabled=!t}),L("#gfx-note").textContent=this.rendererNote||(t?`${s==="engine"?"MORPH Engine (3D)":s==="living"?"Living matter (v3)":"WebGL 2 (v2)"} · ${(s==="engine"?zt:s==="living"?es:it)[this.quality.level].name}${s==="engine"&&this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}${this.quality.mode==="auto"?" (auto)":""}${this.quality.thermal?" · sustained-load hold":""}`:"Canvas 2D (v1 look)");const r="serviceWorker"in navigator?navigator.serviceWorker.controller?"Available offline.":"Offline cache not active yet.":"Offline mode not supported here.";L("#about").textContent=`v8.2.3-exp.1 · seed ${this.engine.seed} · ${r}`}toast(e,s="",i=2600){const t=L("#toast");t.textContent=e,t.className=`toast show ${s}`,clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>t.classList.remove("show"),i)}loadExperiment(e,s){this.replay=null,L("#replay-banner").classList.remove("on"),this.engine.reset(e,s),this.renderer.snap?.(),this.acc=0,this.dirty=!0,this.syncControls(),this.toast(Ne(e).hint,"",3600)}currentSaveBytes(){const e=this.engine;return Xi(Yi(Ne(e.experimentId).name,e.experimentId,e.seed,e.world,e.base,e.log))}async autosave(){if(!(!this.dirty||this.replay||this.bench)){this.dirty=!1;try{const e=await this.currentSaveBytes();await Ys({id:"autosave",name:"Autosave",createdAt:new Date().toISOString(),experimentId:this.engine.experimentId,tick:this.engine.world.tick,bytes:e})}catch(e){this.dirty=!0,console.warn("autosave failed",e)}}}async saveSlot(){try{const e=await this.currentSaveBytes(),s=`slot-${Date.now()}`,i=Ne(this.engine.experimentId);await Ys({id:s,name:i.name,createdAt:new Date().toISOString(),experimentId:i.id,tick:this.engine.world.tick,bytes:e}),_o(),this.toast(`Saved ${i.name} at tick ${this.engine.world.tick}`,"ok"),await this.refreshSlots()}catch(e){this.toast(`Save failed: ${e.message}`,"err",4e3)}}async loadSlot(e,s=!1){try{const i=await yo(e);if(!i)throw new Error("Save not found");const t=await Wi(i.bytes);return Ne(t.experimentId),this.engine=xt.fromWorlds(t.experimentId,t.seed,t.current,t.base,t.log),this.renderer.snap?.(),this.replay=null,this.acc=0,this.syncControls(),s||(this.toast(`Loaded ${t.name} · tick ${t.current.tick}`,"ok"),this.closeSheets()),!0}catch(i){return s||this.toast(`Could not load: ${i.message}`,"err",4e3),!1}}async refreshSlots(){const e=L("#slots");let s=[];try{s=await Eo()}catch{e.innerHTML='<p class="muted">Storage is unavailable in this browser mode.</p>';return}e.innerHTML=s.length?"":'<p class="muted">No saves yet.</p>';for(const i of s){const t=new Date(i.createdAt).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),o=se(`<div class="slot" data-slot="${i.id}"><div class="meta"><div class="n"></div><div class="s"></div></div>
        <button class="btn" data-act="load">Load</button>${i.id==="autosave"?"":'<button class="btn del" data-act="del" aria-label="Delete save">✕</button>'}</div>`);L(".n",o).textContent=i.name,L(".s",o).textContent=`${t} · tick ${i.tick} · ${(i.size/1024).toFixed(0)} KB`,o.addEventListener("click",async r=>{const n=r.target.closest("[data-act]");n&&(n.dataset.act==="load"?await this.loadSlot(i.id):(await wo(i.id),await this.refreshSlots()))}),e.append(o)}}startReplay(){this.engine.flush();const e=this.engine;if(e.world.tick===e.base.tick){this.toast("Nothing to replay yet.");return}const s=It(e.base);for(ti(s,e.base),this.replay={world:s,log:e.log.slice(),li:0,target:e.world.tick,expectHash:e.hash()};this.replay.li<this.replay.log.length&&this.replay.log[this.replay.li].t<s.tick;)this.replay.li++;L("#replay-banner").classList.add("on")}advanceReplay(e){const s=this.replay;if(s){for(let i=0;i<e&&s.world.tick<s.target;i++){for(;s.li<s.log.length&&s.log[s.li].t===s.world.tick;)wt(s.world,s.log[s.li++]);as(s.world)}if(L("#replay-banner").textContent=`Replaying ${s.world.tick} / ${s.target}`,s.world.tick>=s.target){for(;s.li<s.log.length&&s.log[s.li].t===s.world.tick;)wt(s.world,s.log[s.li++]);const i=_t(s.world),t=i===s.expectHash;this.replay=null,L("#replay-banner").classList.remove("on"),window.__morphLastReplay={ok:t,got:i,expected:s.expectHash,tick:s.target},this.toast(t?`Replay matched exactly (hash ${i})`:`Replay mismatch: ${i} ≠ ${s.expectHash}`,t?"ok":"err",4200)}}}bindCanvas(e){const s=r=>{const n=e.getBoundingClientRect();return{x:r.clientX-n.left,y:r.clientY-n.top}},i=()=>{const r=[...this.touches.values()],n=r[0],c=r[1];return{cx:(n.x+c.x)/2,cy:(n.y+c.y)/2,d:Math.max(8,Math.hypot(n.x-c.x,n.y-c.y))}},t=r=>{const n=this.pendingStroke;!n||n.id!==r||(clearTimeout(n.timer),this.pendingStroke=null,!(this.replay||this.gestureLock)&&(this.strokeCount++,this.pointers.set(r,n.c),this.brushAt(n.c.x,n.c.y,0,0)))};e.addEventListener("pointerdown",r=>{if(r.preventDefault(),e.setPointerCapture(r.pointerId),this.touches.set(r.pointerId,s(r)),this.touches.size>=2){this.pendingStroke&&clearTimeout(this.pendingStroke.timer),this.pendingStroke=null,this.pointers.clear(),this.gestureLock=!0,this.renderer.setTouch(0,0,!1),this.gesture=i();return}if(this.replay||this.gestureLock)return;const n=s(r),c=this.renderer.view.toCell(n.x,n.y);if(!c)return;const h=this.renderer.view.toGrid(n.x,n.y);if(this.renderer.setTouch(h.x,h.y,!0),this.noteInput(r),r.pointerType!=="touch"){this.strokeCount++,this.pointers.set(r.pointerId,c),this.brushAt(c.x,c.y,0,0);return}const f=r.pointerId;this.pendingStroke={id:f,c,timer:window.setTimeout(()=>t(f),Ao)}}),e.addEventListener("pointermove",r=>{if(this.touches.has(r.pointerId)&&this.touches.set(r.pointerId,s(r)),this.gesture&&this.touches.size>=2){r.preventDefault();const p=i(),y=this.renderer.view.camera,w=this.renderer.view.toGrid(this.gesture.cx,this.gesture.cy);y.zoomAt(p.d/this.gesture.d,w.x,w.y,!0);const T=this.renderer.view.rect.scale;y.pan((p.cx-this.gesture.cx)/T,(p.cy-this.gesture.cy)/T,!0),this.gesture=p;return}if(this.pendingStroke?.id===r.pointerId){const p=s(r),y=this.renderer.view.toCell(p.x,p.y),w=this.pendingStroke.c;y&&(y.x!==w.x||y.y!==w.y)&&t(r.pointerId)}const n=this.pointers.get(r.pointerId);if(!n||this.replay)return;r.preventDefault();const c=s(r),h=this.renderer.view.toGrid(c.x,c.y);this.renderer.setTouch(h.x,h.y,!0),this.noteInput(r);const f=this.renderer.view.toCell(c.x,c.y);if(!f)return;const u=f.x-n.x,d=f.y-n.y,v=Math.max(Math.abs(u),Math.abs(d));if(v===0)return;const b=Math.max(1,Math.floor(this.brush/2)),x=Math.ceil(v/b);for(let p=1;p<=x;p++)this.brushAt(Math.round(n.x+u*p/x),Math.round(n.y+d*p/x),u,d);this.pointers.set(r.pointerId,f)});const o=r=>{r.type==="pointerup"?t(r.pointerId):this.pendingStroke?.id===r.pointerId&&(clearTimeout(this.pendingStroke.timer),this.pendingStroke=null),this.pointers.delete(r.pointerId),this.touches.delete(r.pointerId),this.touches.size<2&&(this.gesture=null),this.touches.size===0&&(this.gestureLock=!1),this.pointers.size===0&&this.renderer.setTouch(0,0,!1)};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("wheel",r=>{r.preventDefault();const n=e.getBoundingClientRect(),c=this.renderer.view.toGrid(r.clientX-n.left,r.clientY-n.top);this.renderer.view.camera.zoomAt(Math.exp(-r.deltaY*.0015),c.x,c.y)},{passive:!1}),document.addEventListener("gesturestart",r=>r.preventDefault())}brushAt(e,s,i,t){if(this.tool==="push"&&i===0&&t===0)return;const o=this.mat===m.CRYSTAL?this.strokeCount&3:this.mat===m.REPLICATOR?2:0;this.engine.queue({k:"brush",tool:this.tool,mat:this.tool==="draw"?this.mat:void 0,gene:o,x:e,y:s,r:this.brush-1,dx:Math.sign(i),dy:Math.sign(t)}),this.dirty=!0}onResize(){const e=window.visualViewport,s=Math.round(e?.width??window.innerWidth),i=Math.round(e?.height??window.innerHeight),t=L(".hud-top").getBoundingClientRect().bottom-4,o=L("#dock").getBoundingClientRect(),r=Math.min(window.devicePixelRatio||1,3);if(this.immersive)this.renderer.resize(s,i,r,0,0);else if(o.top<i/2){const n=L("#safe-probe").getBoundingClientRect();this.renderer.resize(s,i,r,Math.max(0,t),n.height+4,Math.max(0,s-o.left+2),n.width)}else this.renderer.resize(s,i,r,Math.max(0,t),Math.max(0,i-o.top+2))}start(){const e=s=>s.addEventListener("scroll",()=>{(s.scrollTop||s.scrollLeft)&&s.scrollTo(0,0)},{passive:!0});e(document.documentElement),e(document.body),e(this.root),window.addEventListener("scroll",()=>{(window.scrollX||window.scrollY)&&window.scrollTo(0,0)},{passive:!0}),requestAnimationFrame(this.frame)}async runBenchmark(e={}){if(this.bench||this.renderer.kind!=="engine"||this.replay)return"";const s=e.settle??1500,i=e.measure??6e3,t=Nt.filter(E=>!e.scenes||e.scenes.includes(E.id));await this.autosave(),this.closeSheets();const o=this.renderer,r={engine:this.engine,playing:this.playing,speedIdx:this.speedIdx,mode:this.quality.mode,v7:o.v7,fx8:o.fx8},n=o.fx8||ss,c=this.bench={rec:null,work:null,stop:!1},h=L("#bench-ov");h.classList.add("on"),L("#bench-stop").onclick=()=>{c.stop=!0};const f=E=>new Promise(F=>setTimeout(F,E)),u=e.profile?[{label:"full frame",v7:!0,fx:n,auto:!1},{label:"cache held",v7:!0,fx:n,auto:!1,skip:["cache"]},{label:"no surface",v7:!0,fx:n,auto:!1,skip:["surface"]},{label:"no micro+shell",v7:!0,fx:n,auto:!1,skip:["micro","shell"]},{label:"no bloom",v7:!0,fx:n,auto:!1,skip:["bloom"]}]:e.effects?[{label:"v7",v7:!0,fx:0,auto:!1},{label:"v8 all",v7:!0,fx:n,auto:!1},{label:"no materials",v7:!0,fx:n&-513,auto:!1},{label:"no bounce",v7:!0,fx:n&-1025,auto:!1},{label:"v8 all 50% res",v7:!0,fx:n,auto:!1,scale:.5}]:[{label:"v7 High",v7:!0,fx:0,auto:!1},{label:"v8 High",v7:!0,fx:n,auto:!1},{label:"v8 Auto",v7:!0,fx:n,auto:!0}],d=[],v=e.effects||e.profile?["ebr","shed8"].filter(E=>!o.off7.has(E)):[];for(const E of v)o.off7.add(E);const b=e.effects||e.profile?2:1;let x=[];const p=t.length*u.length*b;let y=0;try{for(const[E,F]of t.entries()){const R={id:F.id,name:F.name,fps:[],p95:[],work:[],settled:"",reps:u.map(()=>[]),phases:[]};d.push(R);const A=u.map((M,S)=>S),g=e.effects||e.profile?[...A,...A.slice().reverse()]:E%2===0?[0,1,2]:[1,0,2];for(const M of g){const S=u[M];if(c.stop)break;y++,L("#bench-msg").textContent=`${y}/${p} · ${F.name} · ${S.label}`,o.v7=S.v7,o.fx8=S.fx,this.engine=new xt(F.id,1);for(let ee=0;ee<300;ee++)this.engine.tick();o.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.playing=!0,this.speedIdx=pt.indexOf(1),this.quality.setMode(S.auto?"auto":2,performance.now()),this.quality.forceScale=S.scale,x=(S.skip??[]).filter(ee=>!o.skip.has(ee));for(const ee of x)o.skip.add(ee);S.auto&&(this.quality.level=2),await f(S.auto?s*2:s),c.rec=[],c.work=[],await f(i);for(const ee of x)o.skip.delete(ee);x=[];const D=c.rec.slice(1),B=c.work.slice(1);c.rec=c.work=null;const G=D.reduce((ee,he)=>ee+he,0),we=D.slice().sort((ee,he)=>ee-he);R.fps[M]=D.length?D.length*1e3/G:0,R.p95[M]=we[Math.floor(we.length*.95)]??0,R.work[M]=B.length?B.reduce((ee,he)=>ee+he,0)/B.length:0,R.reps[M].push({fps:R.fps[M],p95:R.p95[M],work:R.work[M]}),this.quality.forceScale=void 0,S.auto&&(R.settled=`${zt[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`)}}}finally{this.engine=r.engine,o.v7=r.v7,o.fx8=r.fx8,o.profile=!1,o.phaseSum=null;for(const E of x)o.skip.delete(E);for(const E of v)o.off7.delete(E);this.quality.forceScale=void 0,this.quality.setMode(r.mode,performance.now()),this.playing=r.playing,this.speedIdx=r.speedIdx,o.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.bench=null,h.classList.remove("on"),this.syncControls(),this.syncMenu()}const w=E=>E===void 0||E<=0?"  n/a":E.toFixed(1).padStart(5),T=[`MORPH v8.2.3-exp.1 benchmark ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC${c.stop?" (stopped early)":""}`,`Device: ${navigator.userAgent.replace(/^Mozilla\/5\.0 /,"").slice(0,110)}`,`Screen ${screen.width}x${screen.height} @${devicePixelRatio}x, sim 1x, ${i/1e3} s per run`,`v8 effects ${n} (${Pe.map(E=>`${E.name} ${Math.round(o.s8[E.idx]*100)}%`).join(", ")})`],_=d.filter(E=>u.every((F,R)=>E.fps[R]!==void 0));if(e.profile){T[0]=T[0].replace(" benchmark "," frame profile ");const E=(g,M)=>g.length?g.reduce((S,D)=>S+D[M],0)/g.length:-1,F=g=>g.length>1?Math.abs(g[0].fps-g[g.length-1].fps)/2:0;for(const g of d)u.forEach((M,S)=>{g.reps[S].length&&(g.fps[S]=E(g.reps[S],"fps"),g.p95[S]=E(g.reps[S],"p95"),g.work[S]=E(g.reps[S],"work"))});T.push("All eight effects, fixed High, busy-frame resolution drop and effect shedding held off; each run twice (mirrored)."),T.push("Each column takes one part of the frame away. Per cell: fps ± half the difference of the two runs (CPU ms per frame);"),T.push("below each scene, the ms per frame that taking the part away saved (its cost):"),T.push(`Scene               ${u.map(g=>g.label.padEnd(17)).join("| ")}`);const R=g=>g>0?g.toFixed(1):"n/a";for(const g of d){T.push(`${g.name.padEnd(19)} ${u.map((S,D)=>(g.reps[D].length?`${R(g.fps[D])}±${F(g.reps[D]).toFixed(1)} (${R(g.work[D])})`:"n/a").padEnd(17)).join("| ")}`);const M=g.fps[0]>0?1e3/g.fps[0]:NaN;T.push(`${"  saves ms".padEnd(19)} ${u.map((S,D)=>(D===0?`${R(M)} ms frame`:g.fps[D]>0?(M-1e3/g.fps[D]).toFixed(1):"n/a").padEnd(17)).join("| ")}`)}const A=T.join(`
`);return L("#bench-out").textContent=A,this.openSheet("bench-sheet"),A}if(e.effects){T[0]=T[0].replace(" benchmark "," v8 effects benchmark ");const E=(g,M)=>g.length?g.reduce((S,D)=>S+D[M],0)/g.length:-1,F=g=>g.length>1?Math.abs(g[0].fps-g[g.length-1].fps)/2:0;for(const g of d)u.forEach((M,S)=>{g.reps[S].length&&(g.fps[S]=E(g.reps[S],"fps"),g.p95[S]=E(g.reps[S],"p95"),g.work[S]=E(g.reps[S],"work"))});T.push("All runs fixed High, each twice (A..E then E..A); busy-frame resolution drop and effect shedding held off."),T.push("Per cell: fps ± half the difference of the two runs (p95 frame ms, CPU ms per frame):"),T.push(`Scene               ${u.map(g=>g.label.padEnd(21)).join("| ")}`);const R=g=>g>0?g.toFixed(1):"n/a";for(const g of d)T.push(`${g.name.padEnd(19)} ${u.map((M,S)=>(g.reps[S].length?`${R(g.fps[S])}±${F(g.reps[S]).toFixed(1)} (${Math.round(g.p95[S])}, ${R(g.work[S])})`:"n/a").padEnd(21)).join("| ")}`);if(_.length){const g=M=>_.reduce((S,D)=>S+D.fps[M],0)/_.length;T.push(`Average fps: ${u.map((M,S)=>`${M.label} ${g(S).toFixed(1)}`).join(", ")}`)}const A=T.join(`
`);return L("#bench-out").textContent=A,this.openSheet("bench-sheet"),A}T.push("Scene               v7 High fps (p95 ms) | v8 High fps (p95 ms) | v8 Auto fps, settles at");for(const E of d)T.push(`${E.name.padEnd(19)} ${w(E.fps[0])} (${w(E.p95[0])})       | ${w(E.fps[1])} (${w(E.p95[1])})       | ${w(E.fps[2])}  ${E.settled}`);if(_.length){const E=F=>_.reduce((R,A)=>R+A.fps[F],0)/_.length;T.push(`Average fps: v7 High ${E(0).toFixed(1)}, v8 High ${E(1).toFixed(1)}, v8 Auto ${E(2).toFixed(1)}`)}const k=T.join(`
`);return L("#bench-out").textContent=k,this.openSheet("bench-sheet"),k}debug(){const e=this.engine.world,s=this.frameTimes.slice().sort((i,t)=>i-t);return{experiment:this.engine.experimentId,tick:e.tick,hash:this.engine.hash(),playing:this.playing,tool:this.tool,mat:this.mat,logLength:this.engine.log.length,counts:Object.fromEntries([1,2,3,4,5,6].map(i=>[hs[i],qi(e,i)])),fps:this.fps,stepMs:this.stepMs,drawMs:this.drawMs,frameP50:s[Math.floor(s.length*.5)]??0,frameP95:s[Math.floor(s.length*.95)]??0,rect:this.renderer.view.rect,zoom:this.renderer.view.camera.zoom,render:this.renderer.stats(),replaying:!!this.replay,swControlled:!!navigator.serviceWorker?.controller}}}async function Co(){const a=new Lo(document.getElementById("app"));window.__morph=a,await a.loadSlot("autosave",!0)?a.toast(`Resumed ${Ne(a.engine.experimentId).name} at tick ${a.engine.world.tick}`):a.toast(Ne(a.engine.experimentId).hint,"",3600),a.start(),new URLSearchParams(location.search).has("debug")&&Ai(()=>import("./debug-BbTJkd0m.js"),[],import.meta.url).then(s=>s.installDebug(a));try{sessionStorage.removeItem("morph.v7.bridge")}catch{}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(s=>console.warn("SW registration failed",s))}Co();window.__morphReplayLog=si;window.__morphHash=_t;function Ks(a){return a==="engine"||a==="v4"||a==="v5"||a==="v6"||a==="v7"?"engine":a==="living"||a==="v3"?"living":a==="enhanced"||a==="gl"||a==="v2"?"enhanced":a==="classic"?"classic":null}export{Nt as E,vi as G,zt as a};
