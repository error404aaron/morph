var _i=Object.defineProperty;var Ai=(a,e,t)=>e in a?_i(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var l=(a,e,t)=>Ai(a,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();const Ti="modulepreload",Ri=function(a,e){return new URL(a,e).href},hs={},Mi=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let r=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const n=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),h=c?.nonce||c?.getAttribute("nonce");s=r(t.map(f=>{if(f=Ri(f,i),f in hs)return;hs[f]=!0;const d=f.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(!!i)for(let g=n.length-1;g>=0;g--){const p=n[g];if(p.href===f&&(!d||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${u}`))return;const b=document.createElement("link");if(b.rel=d?"stylesheet":Ti,d||(b.as="script"),b.crossOrigin="",b.href=f,h&&b.setAttribute("nonce",h),document.head.appendChild(b),d)return new Promise((g,p)=>{b.addEventListener("load",g),b.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${f}`)))})}))}function o(r){const n=new Event("vite:preloadError",{cancelable:!0});if(n.payload=r,window.dispatchEvent(n),!n.defaultPrevented)throw r}return s.then(r=>{for(const n of r||[])n.status==="rejected"&&o(n.reason);return e().catch(o)})},m={EMPTY:0,WALL:1,FEED:2,CRYSTAL:3,MESH:4,REPLICATOR:5,HEATER:6},fs={0:"Empty",1:"Wall",2:"Feed",3:"Crystal",4:"Mesh",5:"Replicator",6:"Heater"},Ze={CRYSTAL_MELT:.72,CRYSTAL_GROW_MAX:.55,MESH_BURN:.8,MESH_REPAIR_MAX:.6,REPL_KILL_BASE:.45,REPL_KILL_STEP:.12},At=a=>a&7,Rt=a=>a>>3&3,ct=a=>a>>5&7,Si=a=>50+ct(a)*25,ki=a=>500+ct(a)*60,Fi=a=>Ze.REPL_KILL_BASE+Rt(a)*Ze.REPL_KILL_STEP,ke=[1,1,0,-1,-1,-1,0,1],Fe=[0,1,1,1,0,-1,-1,-1],ei=[[0,2,4,6],[1,3,5,7],[0,1,3,4,5,7],[0,1,2,3,4,5,6,7]];function Li(a){const e=new Uint32Array(4);let t=a>>>0;for(let i=0;i<4;i++){t=t+2654435769>>>0;let s=t;s=Math.imul(s^s>>>16,2246822507)>>>0,s=Math.imul(s^s>>>13,3266489909)>>>0,e[i]=(s^s>>>16)>>>0}return(e[0]|e[1]|e[2]|e[3])===0&&(e[0]=1),e}function as(a){const e=Math.imul(us(Math.imul(a[1],5),7),9)>>>0,t=a[1]<<9;return a[2]^=a[0],a[3]^=a[1],a[1]^=a[2],a[0]^=a[3],a[2]^=t,a[3]=us(a[3],11),e}function us(a,e){return(a<<e|a>>>32-e)>>>0}function _e(a,e){return(as(a)>>>16)*e>>>16}function Je(a,e){return as(a)>>>16<e}function Tt(a,e){if(e.k==="param"){Ci(a,e.key,e.value);return}const t=Math.max(0,Math.min(8,e.r|0)),i=t*t+t,s=e.x|0,o=e.y|0;for(let r=-t;r<=t;r++)for(let n=-t;n<=t;n++){if(n*n+r*r>i)continue;const c=s+n,h=o+r;c<0||h<0||c>=a.w||h>=a.h||Di(a,e,h*a.w+c)}}function Ci(a,e,t){const i=a.params;e==="gx"||e==="gy"?i[e]=t>0?1:t<0?-1:0:e==="mutation"?i.mutation=Math.max(0,Math.min(1e3,Math.round(t))):e==="ambient"&&(i.ambient=Math.max(0,Math.min(1,Math.fround(t))))}function ds(a,e){a.type[e]=m.EMPTY,a.energy[e]=0,a.gene[e]=0,a.age[e]=0}function Re(a,e,t,i=0){a.type[e]=t,a.gene[e]=i&255,a.age[e]=0,a.energy[e]=t===m.MESH?60:t===m.REPLICATOR?40:0,a.blue[e]=t===m.MESH?m.MESH:0}function Di(a,e,t){switch(e.tool){case"draw":{const i=e.mat??m.FEED,s=a.type[t];i===m.FEED?s===m.EMPTY&&Je(a.rng,32768)&&Re(a,t,i):(s===m.EMPTY||s===m.FEED||i===m.WALL||i===m.HEATER)&&Re(a,t,i,e.gene??0);break}case"erase":ds(a,t),a.blue[t]=0;break;case"cut":a.type[t]!==m.WALL&&a.type[t]!==m.HEATER&&ds(a,t);break;case"heat":a.temp[t]=Math.min(1,a.temp[t]+.35);break;case"cool":a.temp[t]=Math.max(0,a.temp[t]-.35);break;case"push":{const i=Math.sign(e.dx??0),s=Math.sign(e.dy??0);a.fx[t]=i*6,a.fy[t]=s*6;break}}}const Bi=.2,Ni=.0015,Pi=40,Ui=220,ms=30;function os(a){Ii(a),Oi(a),Vi(a),a.tick++}function Ii(a){const{w:e,h:t,temp:i,tempB:s,type:o}=a,r=a.params.ambient;for(let n=0;n<t;n++){const c=n*e;for(let h=0;h<e;h++){const f=c+h;if(o[f]===m.HEATER){s[f]=1;continue}const d=i[f],u=h>0?i[f-1]:d,v=h<e-1?i[f+1]:d,b=n>0?i[f-e]:d,g=n<t-1?i[f+e]:d;let p=d+Bi*((u+v+b+g)*.25-d);p+=Ni*(r-p),s[f]=p<0?0:p>1?1:p}}a.temp.set(s)}function Vi(a){const{fx:e,fy:t,n:i}=a;for(let s=0;s<i;s++){const o=e[s];o!==0&&(e[s]=o>0?o-1:o+1);const r=t[s];r!==0&&(t[s]=r>0?r-1:r+1)}}function Oi(a){const e=a.w,t=a.h,i=a.type,s=a.stamp,o=a.tick+1>>>0,r=a.params.gy,n=(a.tick&1)===0,c=r>0||r===0&&(a.tick&2)===0;for(let h=0;h<t;h++){const f=c?t-1-h:h;for(let d=0;d<e;d++){const u=n?d:e-1-d,v=f*e+u;if(s[v]===o)continue;switch(i[v]){case m.FEED:rs(a,u,f,v,o);break;case m.CRYSTAL:zi(a,u,f,v,o);break;case m.MESH:qi(a,u,f,v,o);break;case m.REPLICATOR:Hi(a,u,f,v,o);break}}}}function gt(a,e,t,i){a.type[t]=a.type[e],a.energy[t]=a.energy[e],a.gene[t]=a.gene[e],a.age[t]=a.age[e],a.type[e]=m.EMPTY,a.energy[e]=0,a.gene[e]=0,a.age[e]=0,a.stamp[t]=i}function xt(a,e,t){return e>=0&&t>=0&&e<a.w&&t<a.h&&a.type[t*a.w+e]===m.EMPTY}function rs(a,e,t,i,s){let o=a.fx[i],r=a.fy[i];if(o=o>0?1:o<0?-1:0,r=r>0?1:r<0?-1:0,o===0&&r===0&&(o=a.params.gx,r=a.params.gy),o===0&&r===0){if(!Je(a.rng,16384))return!1;const d=_e(a.rng,4)*2;return o=ke[d],r=Fe[d],xt(a,e+o,t+r)?(gt(a,i,(t+r)*a.w+e+o,s),!0):!1}if(xt(a,e+o,t+r))return gt(a,i,(t+r)*a.w+e+o,s),!0;let n,c,h,f;if(o===0||r===0?(n=o===0?-1:o,c=r===0?-1:r,h=o===0?1:o,f=r===0?1:r):(n=o,c=0,h=0,f=r),as(a.rng)&1){const d=n,u=c;n=h,c=f,h=d,f=u}return xt(a,e+n,t+c)?(gt(a,i,(t+c)*a.w+e+n,s),!0):xt(a,e+h,t+f)?(gt(a,i,(t+f)*a.w+e+h,s),!0):!1}function zi(a,e,t,i,s){const o=a.temp[i];if(o>Ze.CRYSTAL_MELT){a.type[i]=m.FEED,a.energy[i]=0,a.stamp[i]=s;return}if(o>Ze.CRYSTAL_GROW_MAX)return;const r=Math.floor((Ze.CRYSTAL_GROW_MAX-o)*4e4);if(!Je(a.rng,r))return;const n=ei[a.gene[i]&3],c=n[_e(a.rng,n.length)],h=e+ke[c],f=t+Fe[c];if(h<0||f<0||h>=a.w||f>=a.h)return;const d=f*a.w+h;a.type[d]===m.FEED&&(a.type[d]=m.CRYSTAL,a.gene[d]=a.gene[i],a.energy[d]=0,a.age[d]=0,a.stamp[d]=s)}function qi(a,e,t,i,s){const o=a.w;if(a.temp[i]>Ze.MESH_BURN){a.type[i]=m.FEED,a.energy[i]=0,a.stamp[i]=s;return}let r=0;for(let u=0;u<8;u+=2){const v=e+ke[u],b=t+Fe[u];if(v<0||b<0||v>=o||b>=a.h)continue;const g=a.type[b*o+v];(g===m.MESH||g===m.WALL)&&r++}if(r===0){a.blue[i]=0,rs(a,e,t,i,s);return}const n=_e(a.rng,4)*2,c=e+ke[n],h=t+Fe[n];if(c<0||h<0||c>=o||h>=a.h)return;const f=h*o+c,d=a.type[f];if(d===m.FEED&&a.energy[i]<Ui)a.type[f]=m.EMPTY,a.energy[i]=Math.min(255,a.energy[i]+Pi),a.stamp[f]=s;else if(d===m.MESH){const u=a.energy[i]+a.energy[f],v=u>>1;a.energy[i]=v,a.energy[f]=u-v}else d===m.EMPTY&&a.blue[f]===m.MESH&&a.energy[i]>=ms&&a.temp[f]<Ze.MESH_REPAIR_MAX&&(a.type[f]=m.MESH,a.energy[i]-=ms,a.energy[f]=0,a.gene[f]=0,a.age[f]=0,a.stamp[f]=s)}function Hi(a,e,t,i,s){const o=a.w,r=a.gene[i],n=a.age[i]+1;if(a.age[i]=n>65535?65535:n,a.temp[i]>Fi(r)||n>ki(r)){a.type[i]=m.FEED,a.energy[i]=0,a.gene[i]=0,a.age[i]=0,a.stamp[i]=s;return}if((n&1)===0){const d=3-Rt(r),u=a.energy[i]+d;a.energy[i]=u>255?255:u}if(a.energy[i]>=Si(r)){const d=At(r),u=Je(a.rng,32768)?d:_e(a.rng,8);for(let v=0;v<8;v++){const b=u+v&7,g=e+ke[b],p=t+Fe[b];if(g<0||p<0||g>=o||p>=a.h)continue;const y=p*o+g;if(a.type[y]!==m.FEED)continue;let E=r;a.params.mutation>0&&_e(a.rng,1e3)<a.params.mutation&&(E=r^1<<_e(a.rng,8));const M=a.energy[i]>>1;a.type[y]=m.REPLICATOR,a.gene[y]=E,a.energy[y]=M,a.age[y]=0,a.energy[i]-=M,a.stamp[y]=s,a.stamp[i]=s;return}}if(a.fx[i]!==0||a.fy[i]!==0){rs(a,e,t,i,s);return}if(!Je(a.rng,16384))return;const c=Je(a.rng,32768)?At(r):_e(a.rng,8),h=e+ke[c],f=t+Fe[c];xt(a,h,f)&&gt(a,i,f*o+h,s)}const Gi=128,ti=176;function si(){return{gx:0,gy:1,mutation:10,ambient:.2}}function ii(a,e=Gi,t=ti,i=si()){const s=e*t,o={w:e,h:t,n:s,tick:0,type:new Uint8Array(s),energy:new Uint8Array(s),gene:new Uint8Array(s),age:new Uint16Array(s),blue:new Uint8Array(s),temp:new Float32Array(s),fx:new Int8Array(s),fy:new Int8Array(s),rng:Li(a),params:{...i},tempB:new Float32Array(s),stamp:new Uint32Array(s)};return o.temp.fill(i.ambient),o}function Vt(a){return{w:a.w,h:a.h,n:a.n,tick:a.tick,type:a.type.slice(),energy:a.energy.slice(),gene:a.gene.slice(),age:a.age.slice(),blue:a.blue.slice(),temp:a.temp.slice(),fx:a.fx.slice(),fy:a.fy.slice(),rng:a.rng.slice(),params:{...a.params},tempB:new Float32Array(a.n),stamp:new Uint32Array(a.n)}}function ai(a,e){a.tick=e.tick,a.type.set(e.type),a.energy.set(e.energy),a.gene.set(e.gene),a.age.set(e.age),a.blue.set(e.blue),a.temp.set(e.temp),a.fx.set(e.fx),a.fy.set(e.fy),a.rng.set(e.rng),a.params={...e.params},a.stamp.fill(0)}function Yi(a,e){let t=0;const i=a.type;for(let s=0;s<a.n;s++)i[s]===e&&t++;return t}const ot=a=>Math.round(ti*a),kt={bridgeDeckY:ot(.6),fireLatticeTop:ot(.2),fireLatticeBottom:ot(.76),fireFloorY:ot(.9)};function $i(a){for(let e=0;e<a.w;e++)Re(a,e,m.WALL),Re(a,(a.h-1)*a.w+e,m.WALL);for(let e=0;e<a.h;e++)Re(a,e*a.w,m.WALL),Re(a,e*a.w+a.w-1,m.WALL)}function Ae(a,e,t,i,s,o,r=0){for(let n=t;n<=s;n++)for(let c=e;c<=i;c++)c>=0&&n>=0&&c<a.w&&n<a.h&&Re(a,n*a.w+c,o,r)}function $e(a,e,t,i,s,o,r){for(let n=t;n<=s;n++)for(let c=e;c<=i;c++){const h=n*a.w+c;a.type[h]===m.EMPTY&&Je(a.rng,r)&&Re(a,h,o)}}function it(a,e){const t=ii(a,void 0,void 0,{...si(),...e});return $i(t),t}const Ut=[{id:"crystal-garden",name:"Crystal Garden",blurb:"Seeds capture drifting feed and grow lattices.",hint:"Draw crystal seeds or heat a branch to melt it.",build(a){const e=it(a,{gx:0,gy:0,ambient:.15});$e(e,1,1,e.w-2,e.h-2,m.FEED,Math.floor(65536*.28));for(let t=0;t<6;t++){const i=12+_e(e.rng,e.w-24),s=20+_e(e.rng,e.h-40);Re(e,s*e.w+i,m.CRYSTAL,t&3)}return e}},{id:"healing-bridge",name:"Self-Healing Bridge",blurb:"Bonded mesh stores feed and rebuilds missing cells.",hint:"Use Cut on the bridge and watch it regrow.",build(a){const e=it(a,{gx:0,gy:1,ambient:.2}),t=kt.bridgeDeckY;Ae(e,1,t,14,e.h-2,m.WALL),Ae(e,e.w-15,t,e.w-2,e.h-2,m.WALL),Ae(e,15,t-4,e.w-16,t+1,m.MESH);for(let i=20;i<e.w-20;i+=12)Ae(e,i,t-14,i+1,t-5,m.MESH);return Ae(e,15,t-16,e.w-16,t-15,m.MESH),$e(e,16,12,e.w-17,t-40,m.FEED,Math.floor(65536*.4)),e}},{id:"fire-lattice",name:"Fire Lattice",blurb:"Heat burns mesh to debris; it rebuilds once it cools.",hint:"Heat the lattice, or erase the heater to let it heal.",build(a){const e=it(a,{gx:0,gy:1,ambient:.2}),t=kt.fireLatticeTop,i=kt.fireLatticeBottom,s=kt.fireFloorY;for(let o=t;o<=i;o+=10)Ae(e,10,o,e.w-11,o+1,m.MESH);for(let o=10;o<=e.w-11;o+=12)Ae(e,o,t,o+1,i+1,m.MESH);return Ae(e,1,s,e.w-2,e.h-2,m.WALL),$e(e,2,i+8,e.w-3,s-1,m.FEED,Math.floor(65536*.6)),$e(e,2,3,e.w-3,t-6,m.FEED,Math.floor(65536*.3)),Ae(e,58,s-4,69,s-1,m.HEATER),e}},{id:"replicator-soup",name:"Replicator Soup",blurb:"Replicators copy their genome into feed, with mutation.",hint:"Colours are lineages. Raise mutation in the menu.",build(a){const e=it(a,{gx:0,gy:0,ambient:.2,mutation:25});$e(e,1,1,e.w-2,e.h-2,m.FEED,Math.floor(65536*.33));for(let t=0;t<8;t++){const i=8+_e(e.rng,e.w-16),s=8+_e(e.rng,e.h-16);Re(e,s*e.w+i,m.REPLICATOR,t*37&231)}return e}},{id:"avalanche",name:"Avalanche",blurb:"Loose matter under gravity, deflected by shelves.",hint:"Push matter around or change gravity in the menu.",build(a){const e=it(a,{gx:0,gy:1,ambient:.2});$e(e,20,3,e.w-21,ot(.3),m.FEED,Math.floor(65536*.7));for(let t=0;t<6;t++){const i=ot(.36)+t*16,s=t%2===0;for(let o=0;o<50;o++){const r=s?8+o:e.w-9-o;Ae(e,r,i+(o>>2),r,i+(o>>2),m.WALL)}}return Ae(e,40,e.h-12,87,e.h-10,m.MESH),e}},{id:"selection-pressure",name:"Selection Pressure",blurb:"A hot zone lets only heat-tolerant lineages survive.",hint:"Watch new colours take the warm side over time.",build(a){const e=it(a,{gx:0,gy:0,ambient:.2,mutation:60});Ae(e,1,1,2,e.h-2,m.HEATER);for(const t of[18,34,50])for(let i=3;i<e.h-3;i+=5)Re(e,i*e.w+t,m.HEATER);$e(e,3,1,e.w-2,e.h-2,m.FEED,Math.floor(65536*.35));for(let t=0;t<10;t++){const i=70+_e(e.rng,50),s=10+_e(e.rng,e.h-20);Re(e,s*e.w+i,m.REPLICATOR,2|(t&1)<<6)}for(let t=0;t<e.h;t++)for(let i=0;i<e.w;i++){const s=.2+.75*Math.max(0,1-i/64);e.temp[t*e.w+i]=Math.fround(s)}return e}}];function Ie(a){const e=Ut.find(t=>t.id===a);if(!e)throw new Error(`Unknown experiment: ${a}`);return e}function Le(a,e){for(let t=0;t<e.length;t++)a^=e[t],a=Math.imul(a,16777619);return a>>>0}const Ce=a=>new Uint8Array(a.buffer,a.byteOffset,a.byteLength);function Mt(a){let e=2166136261;e=Le(e,Ce(a.type)),e=Le(e,Ce(a.energy)),e=Le(e,Ce(a.gene)),e=Le(e,Ce(a.age)),e=Le(e,Ce(a.blue)),e=Le(e,Ce(a.temp)),e=Le(e,Ce(a.fx)),e=Le(e,Ce(a.fy)),e=Le(e,Ce(a.rng));const t=a.params,i=new Float64Array([a.tick,a.w,a.h,t.gx,t.gy,t.mutation,t.ambient]);return e=Le(e,Ce(i)),e.toString(16).padStart(8,"0")}class wt{constructor(e,t){l(this,"world");l(this,"base");l(this,"log",[]);l(this,"experimentId");l(this,"seed");l(this,"pending",[]);this.experimentId=e,this.seed=t,this.world=Ie(e).build(t),this.base=Vt(this.world)}static fromWorlds(e,t,i,s,o){const r=Object.create(wt.prototype);return r.experimentId=e,r.seed=t,r.world=i,r.base=s,r.log=o.slice(),r.pending=[],r}reset(e=this.experimentId,t=this.seed){this.experimentId=e,this.seed=t,this.world=Ie(e).build(t),this.base=Vt(this.world),this.log=[],this.pending=[]}queue(e){this.pending.push({...e,t:this.world.tick})}flush(){if(this.pending.length!==0){for(const e of this.pending)e.t=this.world.tick,Tt(this.world,e),this.log.push(e);this.pending.length=0}}tick(){this.flush(),os(this.world)}hash(){return Mt(this.world)}replay(e=this.world.tick){return oi(this.base,this.log,e)}}function oi(a,e,t){const i=Vt(a);ai(i,a);let s=0;for(;s<e.length&&e[s].t<i.tick;)s++;for(;i.tick<t;){for(;s<e.length&&e[s].t===i.tick;)Tt(i,e[s++]);os(i)}for(;s<e.length&&e[s].t===i.tick;)Tt(i,e[s++]);return i}const ri="morph-save",Wt=1;function Be(a){const e=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);let t="";const i=32768;for(let s=0;s<e.length;s+=i)t+=String.fromCharCode.apply(null,e.subarray(s,s+i));return btoa(t)}function Xi(a){const e=atob(a),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t}function Ne(a,e,t){const i=Xi(e);if(i.byteLength!==a.byteLength)throw new Error(`Save is corrupt: ${t} has wrong size`);new Uint8Array(a.buffer,a.byteOffset,a.byteLength).set(i)}function ps(a){return{w:a.w,h:a.h,tick:a.tick,params:{...a.params},rng:Be(a.rng),type:Be(a.type),energy:Be(a.energy),gene:Be(a.gene),age:Be(a.age),blue:Be(a.blue),temp:Be(a.temp),fx:Be(a.fx),fy:Be(a.fy)}}function vs(a){if(!(a.w>0&&a.h>0&&a.w*a.h<=1<<20))throw new Error("Save is corrupt: bad grid size");const e=ii(0,a.w,a.h,a.params);return e.tick=a.tick,Ne(e.rng,a.rng,"rng"),Ne(e.type,a.type,"type"),Ne(e.energy,a.energy,"energy"),Ne(e.gene,a.gene,"gene"),Ne(e.age,a.age,"age"),Ne(e.blue,a.blue,"blue"),Ne(e.temp,a.temp,"temp"),Ne(e.fx,a.fx,"fx"),Ne(e.fy,a.fy,"fy"),e}function Wi(a,e,t,i,s,o){return{format:ri,version:1,name:a,createdAt:new Date().toISOString(),experimentId:e,seed:t,hash:Mt(i),current:ps(i),base:ps(s),log:o.slice()}}const bs={};function ji(a){if(!a||typeof a!="object")throw new Error("Not a MORPH save");let e=a;if(e.format!==ri)throw new Error("Not a MORPH save");for(;typeof e.version=="number"&&e.version<Wt&&bs[e.version];)e=bs[e.version](e);if(e.version!==Wt)throw new Error(`Unsupported save version ${String(e.version)} (this build reads version ${Wt})`);const t=e,i=vs(t.current),s=vs(t.base),o=Mt(i);if(o!==t.hash)throw new Error("Save is corrupt: state hash mismatch");return{name:t.name,createdAt:t.createdAt,experimentId:t.experimentId,seed:t.seed,hash:o,current:i,base:s,log:t.log}}async function ni(a,e){const t=new Response(new Blob([a]).stream().pipeThrough(e));return new Uint8Array(await t.arrayBuffer())}async function Ki(a){const e=new TextEncoder().encode(JSON.stringify(a));return ni(e,new CompressionStream("gzip"))}async function Qi(a){let e;try{e=new TextDecoder().decode(await ni(a,new DecompressionStream("gzip")))}catch{throw new Error("Save is corrupt: cannot decompress")}let t;try{t=JSON.parse(e)}catch{throw new Error("Save is corrupt: bad JSON")}return ji(t)}const gs=1,xs=8,Ft=(a,e,t)=>a<e?e:a>t?t:a;class Zi{constructor(e,t){l(this,"zoom",1);l(this,"cx");l(this,"cy");l(this,"tz",1);l(this,"tcx");l(this,"tcy");this.gw=e,this.gh=t,this.cx=this.tcx=e/2,this.cy=this.tcy=t/2}get isZoomed(){return this.tz>1.001||this.zoom>1.001}clampTarget(){this.tz=Ft(this.tz,gs,xs);const e=this.gw/(2*this.tz),t=this.gh/(2*this.tz);this.tcx=Ft(this.tcx,e,this.gw-e),this.tcy=Ft(this.tcy,t,this.gh-t)}zoomAt(e,t,i,s=!1){const o=Ft(this.tz*e,gs,xs),r=o/this.tz;this.tcx=t-(t-this.tcx)/r,this.tcy=i-(i-this.tcy)/r,this.tz=o,this.clampTarget(),s&&this.snap()}pan(e,t,i=!1){this.tcx-=e,this.tcy-=t,this.clampTarget(),i&&this.snap()}reset(e=!1){this.tz=1,this.tcx=this.gw/2,this.tcy=this.gh/2,e&&this.snap()}copyFrom(e){this.tz=e.tz,this.tcx=e.tcx,this.tcy=e.tcy,this.snap()}snap(){this.zoom=this.tz,this.cx=this.tcx,this.cy=this.tcy}update(e){const t=1-Math.exp(-e*.016),i=this.tz-this.zoom,s=this.tcx-this.cx,o=this.tcy-this.cy;return Math.abs(i)<1e-4&&Math.abs(s)<.001&&Math.abs(o)<.001?(this.snap(),!1):(this.zoom+=i*t,this.cx+=s*t,this.cy+=o*t,!0)}view(e){const t=e.scale*this.zoom;return{x:e.x+e.w/2-this.cx*t,y:e.y+e.h/2-this.cy*t,w:this.gw*t,h:this.gh*t,scale:t}}}function Ji(a,e,t,i,s=0,o=0,r=0,n=0){const c=Math.max(a/2,t-r-n),h=Math.max(e/2,i-s-o),f=Math.min(c/a,h/e),d=a*f,u=e*f;return{x:n+(c-d)/2,y:s+(h-u)/2,w:d,h:u,scale:f}}function ea(a,e,t,i,s){const o=Math.floor((i-a.x)/a.scale),r=Math.floor((s-a.y)/a.scale);return o<0||r<0||o>=e||r>=t?null:{x:o,y:r}}class Ht{constructor(e,t){l(this,"camera");l(this,"fit",{x:0,y:0,w:1,h:1,scale:1});l(this,"cssW",1);l(this,"cssH",1);l(this,"dpr",1);this.gw=e,this.gh=t,this.camera=new Zi(e,t)}layout(e,t,i,s=0,o=0,r=0,n=0){this.cssW=e,this.cssH=t,this.dpr=i,this.fit=Ji(this.gw,this.gh,e,t,s,o,r,n)}get rect(){return this.camera.view(this.fit)}toCell(e,t){return ea(this.rect,this.gw,this.gh,e,t)}toGrid(e,t){const i=this.rect;return{x:(e-i.x)/i.scale,y:(t-i.y)/i.scale}}}const xe=(a,e,t)=>(255<<24|t<<16|e<<8|a)>>>0,Pe=a=>a<0?0:a>255?255:a|0;function ta(a,e,t){const i=e*Math.min(t,1-t),s=o=>{const r=(o+a/30)%12;return t-i*Math.max(-1,Math.min(r-3,9-r,1))};return[s(0)*255,s(8)*255,s(4)*255]}const at=[6,8,15];function ci(a){const e=Rt(a),t=[190,140,40,0][e]+At(a)*6-ct(a)*4;return ta((t+360)%360,.85,.52+ct(a)*.02)}class Lt{constructor(e,t,i){l(this,"kind","classic");l(this,"canvas");l(this,"view");l(this,"ctx");l(this,"off");l(this,"offCtx");l(this,"img");l(this,"px");l(this,"replPal",new Uint32Array(256));l(this,"crystalPal");l(this,"thermal",new Uint32Array(256));l(this,"heatView",!1);l(this,"dpr",1);this.canvas=e,this.view=new Ht(t,i);const s=e.getContext("2d",{alpha:!1});if(!s)throw new Error("Canvas 2D unavailable");this.ctx=s,this.off=document.createElement("canvas"),this.off.width=t,this.off.height=i;const o=this.off.getContext("2d");if(!o)throw new Error("Canvas 2D unavailable");this.offCtx=o,this.img=o.createImageData(t,i),this.px=new Uint32Array(this.img.data.buffer);for(let r=0;r<256;r++){const[n,c,h]=ci(r);this.replPal[r]=xe(n,c,h)}this.crystalPal=new Uint32Array([xe(120,220,255),xe(140,255,210),xe(190,170,255),xe(235,245,255)]);for(let r=0;r<256;r++){const n=r/255,c=n<.35?0:n<.7?(n-.35)/.35*255:255,h=n<.7?0:n<.9?(n-.7)/.2*230:230+(n-.9)/.1*25,f=n<.35?(.35-n)/.35*200:n>.9?(n-.9)/.1*255:0;this.thermal[r]=xe(Pe(c),Pe(h),Pe(f))}}resize(e,t,i,s=0,o=0,r=0,n=0){this.dpr=i,this.canvas.width=Math.max(1,Math.round(e*i)),this.canvas.height=Math.max(1,Math.round(t*i)),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.view.layout(e,t,i,s,o,r,n)}get rect(){return this.view.rect}setTouch(){}stats(){return{renderer:"classic"}}dispose(){}draw(e,t=0,i=0){const{px:s,replPal:o,crystalPal:r,thermal:n}=this,{type:c,temp:h,energy:f,gene:d,blue:u}=e,v=e.w,b=this.heatView,g=at[0],p=at[1],y=at[2];for(let R=0;R<e.n;R++){const S=c[R],L=h[R];let w;switch(S){case m.EMPTY:{if(u[R]===m.MESH)w=xe(34,24,60);else{let A=g,x=p,k=y;if(L>.3){const T=(L-.3)*1.4;A+=120*T,x+=30*T*T}else L<.12&&(k+=(.12-L)*260);w=xe(Pe(A),Pe(x),Pe(k))}break}case m.WALL:{const A=64+(R%v*7+(R/v|0)*13&7)*2;w=xe(A,A+6,A+22);break}case m.FEED:{const A=(R*2654435761>>>28)*3;w=xe(150+A,118+A,78+(A>>1));break}case m.CRYSTAL:w=r[d[R]&3];break;case m.MESH:{const A=.55+f[R]/255*.45;w=xe(Pe(150*A),Pe(96*A),Pe(255*A));break}case m.REPLICATOR:w=o[d[R]];break;case m.HEATER:w=xe(255,96+(R*31&31),40);break;default:w=xe(255,0,255)}if(b){const A=n[L*255|0],x=(A&255)*.6+(w&255)*.4|0,k=(A>>8&255)*.6+(w>>8&255)*.4|0,T=(A>>16&255)*.6+(w>>16&255)*.4|0;w=xe(x,k,T)}s[R]=w}this.offCtx.putImageData(this.img,0,0);const E=this.ctx,M=this.dpr;E.fillStyle=`rgb(${at[0]},${at[1]},${at[2]})`,E.fillRect(0,0,this.canvas.width,this.canvas.height),E.imageSmoothingEnabled=!1;const _=this.rect;E.drawImage(this.off,Math.round(_.x*M),Math.round(_.y*M),Math.round(_.w*M),Math.round(_.h*M))}}const nt=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:150,detail:0},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:350,detail:.6},{name:"High",pixelRatio:2,bloomLevels:2,particles:600,detail:1},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:900,detail:1}],Ct=2,sa=90,ia=1500,aa=500,ys=20,Es=17.6,ws=2e3,oa=100,_s=8e3,As=3e4,dt=[1,.9,.8],ra=4e3,na=6e4,ca=12e4,Ts=3e5;class la{constructor(e=Ct){l(this,"level");l(this,"mode","auto");l(this,"changes",[]);l(this,"fine",!1);l(this,"scaleIdx",0);l(this,"thermal",!1);l(this,"holdUntil",0);l(this,"fails",new Map);l(this,"buf",[]);l(this,"lastChange",0);l(this,"failedAt",new Map);l(this,"bufMs",0);l(this,"settleUntil",0);l(this,"forceScale");this.level=e}setMode(e,t=0){this.mode=e,this.buf=[],this.bufMs=0,this.lastChange=t,this.scaleIdx=0,this.thermal=!1,this.holdUntil=0,e!=="auto"?this.level=e:this.level=Math.min(this.level,Ct)}get scale(){return this.fine?this.forceScale??dt[this.scaleIdx]:1}sample(e,t){if(this.mode!=="auto")return!1;if(e>1e3)return this.buf=[],this.bufMs=0,!1;if(t<this.settleUntil)return!1;const i=Math.min(e,250);this.buf.push(i),this.bufMs+=i;const s=this.buf.length>=3&&Math.min(...this.buf.slice(-3))>=oa;if(this.buf.length<sa&&!(this.bufMs>=ia&&this.buf.length>=10)&&!s)return!1;const o=this.buf.slice().sort((c,h)=>c-h);this.buf=[],this.bufMs=0;const r=o[Math.floor(o.length*.9)],n=t-this.lastChange;if(this.fine)return this.fineStep(r,t,n);if(r>ys&&this.level>0&&n>ws)return this.failedAt.set(this.level,t),this.change(this.level-1,t,r);if(r<Es&&this.level<Ct&&n>_s){const c=this.failedAt.get(this.level+1);if(c===void 0||t-c>As)return this.change(this.level+1,t,r)}return!1}fineStep(e,t,i){if(e>ys&&i>ws&&(this.level>0||this.scaleIdx<dt.length-1)){const s=i>na,o=this.level*10+this.scaleIdx,r=(this.fails.get(o)??[]).filter(n=>t-n<Ts);return r.push(t),this.fails.set(o,r),this.failedAt.set(o,t),s&&(this.thermal=!0,this.holdUntil=t+ca),this.scaleIdx<dt.length-1?this.change(this.level,t,e,this.scaleIdx+1):this.change(this.level-1,t,e,0)}if(e<Es&&i>ra&&t>=this.holdUntil){this.thermal=!1;let s=this.level,o=this.scaleIdx-1;if(o<0){if(this.level>=Ct||i<=_s)return!1;s=this.level+1,o=dt.length-1}const r=s*10+o,n=(this.fails.get(r)??[]).filter(h=>t-h<Ts),c=this.failedAt.get(r);return n.length>=2||c!==void 0&&t-c<As?!1:this.change(s,t,e,o)}return!1}change(e,t,i,s=0){const o={at:Math.round(t),from:this.level,to:e,p90:Math.round(i*10)/10};return this.fine&&(o.scale=dt[s],this.thermal&&(o.thermal=!0)),this.changes.push(o),this.scaleIdx=this.fine?s:0,this.changes.length>20&&this.changes.shift(),this.level=e,this.lastChange=t,this.settleUntil=t+aa,!0}get current(){return nt[this.level]}}const lt=7;class li{constructor(e=1200){l(this,"data");l(this,"vx");l(this,"vy");l(this,"life");l(this,"maxLife");l(this,"drag");l(this,"grav");l(this,"col");l(this,"size");l(this,"x");l(this,"y");l(this,"count",0);l(this,"cap",600);this.max=e,this.data=new Float32Array(e*lt),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.x=new Float32Array(e),this.y=new Float32Array(e)}spawn(e,t,i,s,o,r,n,c,h,f=0,d=1.5){if(this.count>=this.cap||this.count>=this.max)return;const u=this.count++;this.x[u]=e,this.y[u]=t,this.vx[u]=i,this.vy[u]=s,this.life[u]=this.maxLife[u]=o,this.col[u*3]=r,this.col[u*3+1]=n,this.col[u*3+2]=c,this.size[u]=h,this.grav[u]=f,this.drag[u]=d}burst(e,t,i,s,o,r,n,c,h,f=0){for(let d=0;d<i;d++){const u=Math.random()*Math.PI*2,v=s*(.4+Math.random()*.6);this.spawn(e,t,Math.cos(u)*v,Math.sin(u)*v,o*(.6+Math.random()*.4),r,n,c,h,f)}}update(e,t,i){let s=0;const o=this.data;for(let r=0;r<this.count;r++){const n=this.life[r]-e;if(n<=0)continue;const c=Math.exp(-this.drag[r]*e);let h=this.vx[r]*c+t*this.grav[r]*e,f=this.vy[r]*c+i*this.grav[r]*e;const d=this.x[r]+h*e,u=this.y[r]+f*e;this.x[s]=d,this.y[s]=u,this.vx[s]=h,this.vy[s]=f,this.life[s]=n,this.maxLife[s]=this.maxLife[r],this.drag[s]=this.drag[r],this.grav[s]=this.grav[r],this.size[s]=this.size[r],this.col[s*3]=this.col[r*3],this.col[s*3+1]=this.col[r*3+1],this.col[s*3+2]=this.col[r*3+2];const v=s*lt,b=n/this.maxLife[s];o[v]=d,o[v+1]=u,o[v+2]=this.col[s*3],o[v+3]=this.col[s*3+1],o[v+4]=this.col[s*3+2],o[v+5]=b*b*(3-2*b),o[v+6]=this.size[s],s++,h=f=0}this.count=s}clear(){this.count=0}}function Rs(a,e,t,i){const s=a.createShader(e);if(!s)throw new Error("createShader failed");if(a.shaderSource(s,t),a.compileShader(s),!a.getShaderParameter(s,a.COMPILE_STATUS)&&!a.isContextLost()){const o=a.getShaderInfoLog(s);throw a.deleteShader(s),new Error(`${i} shader: ${o}`)}return s}function X(a,e,t,i,s=[]){const o=a.createProgram();if(!o)throw new Error("createProgram failed");const r=Rs(a,a.VERTEX_SHADER,e,i+".vs"),n=Rs(a,a.FRAGMENT_SHADER,t,i+".fs");if(a.attachShader(o,r),a.attachShader(o,n),s.forEach((f,d)=>a.bindAttribLocation(o,d,f)),a.linkProgram(o),!a.getProgramParameter(o,a.LINK_STATUS)&&!a.isContextLost())throw new Error(`${i} link: ${a.getProgramInfoLog(o)}`);a.deleteShader(r),a.deleteShader(n);const c={},h=a.getProgramParameter(o,a.ACTIVE_UNIFORMS);for(let f=0;f<h;f++){const d=a.getActiveUniform(o,f);d&&(c[d.name.replace(/\[0\]$/,"")]=a.getUniformLocation(o,d.name))}return{prog:o,u:c}}function Ke(a,e,t,i,s=null,o=a.RGBA8,r=a.RGBA){const n=a.createTexture();if(!n)throw new Error("createTexture failed");return a.bindTexture(a.TEXTURE_2D,n),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,i?a.LINEAR:a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,i?a.LINEAR:a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texImage2D(a.TEXTURE_2D,0,o,e,t,0,r,a.UNSIGNED_BYTE,s),n}function we(a,e,t,i,s=1){const o=a.createFramebuffer();if(!o)throw new Error("createFramebuffer failed");a.bindFramebuffer(a.FRAMEBUFFER,o);const r=[],n=[];for(let h=0;h<s;h++){const f=Ke(a,e,t,i);a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+h,a.TEXTURE_2D,f,0),r.push(f),n.push(a.COLOR_ATTACHMENT0+h)}a.drawBuffers(n);const c=a.checkFramebufferStatus(a.FRAMEBUFFER);if(c!==a.FRAMEBUFFER_COMPLETE&&!a.isContextLost())throw new Error("framebuffer incomplete: 0x"+c.toString(16));return a.bindFramebuffer(a.FRAMEBUFFER,null),{fb:o,tex:r,w:e,h:t}}function Qe(a,e){e&&(a.deleteFramebuffer(e.fb),e.tex.forEach(t=>a.deleteTexture(t)))}const mt=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,hi=`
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
`,ha=`#version 300 es
precision highp float;
precision highp int;
${hi}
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
}`,fa=`#version 300 es
precision highp float;
precision highp int;
${hi}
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
}`,ua=`#version 300 es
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
}`,da=`#version 300 es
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
}`,ma=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel; // 1 / source size
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,pa=`#version 300 es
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
}`,va=`#version 300 es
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
}`,ba=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function ga(a,e,t){const i=e*Math.min(t,1-t),s=o=>{const r=(o+a/30)%12;return t-i*Math.max(-1,Math.min(r-3,9-r,1))};return[s(0),s(8),s(4)]}function xa(a){const e=[190,140,40,0][Rt(a)]+At(a)*6-ct(a)*4;return ga((e+360)%360,.85,.55)}class ya{constructor(e,t,i,s){l(this,"kind","gl");l(this,"canvas");l(this,"view");l(this,"heatView",!1);l(this,"onLost",null);l(this,"lost",!1);l(this,"gl");l(this,"quad");l(this,"pAnim");l(this,"pScene");l(this,"pPart");l(this,"pDown");l(this,"pBlur");l(this,"pComp");l(this,"stateCur");l(this,"statePrev");l(this,"blueTex");l(this,"black");l(this,"anim");l(this,"animIdx",0);l(this,"scene",null);l(this,"b1",[]);l(this,"b2",[]);l(this,"glow");l(this,"partVao");l(this,"partBuf");l(this,"pack");l(this,"lastType");l(this,"lastWorld",null);l(this,"lastTick",-1);l(this,"needReset",!0);l(this,"particles",new li);l(this,"touch",{x:0,y:0,s:0,on:!1});l(this,"time",0);l(this,"gw");l(this,"gh");l(this,"fboScale",1);l(this,"levelApplied",-1);l(this,"packMs",0);this.quality=s,this.canvas=e,this.gw=t,this.gh=i,this.view=new Ht(t,i);const o=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!o)throw new Error("WebGL 2 unavailable");this.gl=o,e.addEventListener("webglcontextlost",d=>{d.preventDefault(),this.lost=!0,this.onLost?.()}),this.pAnim=X(o,mt,ha,"anim",["aPos"]),this.pScene=X(o,mt,fa,"scene",["aPos"]),this.pPart=X(o,ua,da,"particles",["aPos","aCol","aSize"]),this.pDown=X(o,mt,ma,"down",["aPos"]),this.pBlur=X(o,mt,pa,"blur",["aPos"]),this.pComp=X(o,mt,va,"composite",["aPos"]);const r=o.createVertexArray(),n=o.createBuffer();if(!r||!n)throw new Error("buffer alloc failed");this.quad=r,o.bindVertexArray(r),o.bindBuffer(o.ARRAY_BUFFER,n),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);const c=o.createVertexArray(),h=o.createBuffer();if(!c||!h)throw new Error("buffer alloc failed");this.partVao=c,this.partBuf=h,o.bindVertexArray(c),o.bindBuffer(o.ARRAY_BUFFER,h),o.bufferData(o.ARRAY_BUFFER,this.particles.data.byteLength,o.DYNAMIC_DRAW);const f=lt*4;o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,f,0),o.enableVertexAttribArray(1),o.vertexAttribPointer(1,4,o.FLOAT,!1,f,8),o.enableVertexAttribArray(2),o.vertexAttribPointer(2,1,o.FLOAT,!1,f,24),o.bindVertexArray(null),o.pixelStorei(o.UNPACK_ALIGNMENT,1),this.pack=new Uint8Array(t*i*4),this.lastType=new Uint8Array(t*i),this.stateCur=Ke(o,t,i,!1,this.pack),this.statePrev=Ke(o,t,i,!1,this.pack),this.blueTex=Ke(o,t,i,!1,new Uint8Array(t*i),o.R8,o.RED),this.black=Ke(o,1,1,!0,new Uint8Array([0,0,0,255])),this.glow=this.black,this.anim=[we(o,t,i,!1,2),we(o,t,i,!1,2)]}resize(e,t,i,s=0,o=0,r=0,n=0){this.view.layout(e,t,i,s,o,r,n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.gl,t=this.quality.level;if(t===this.levelApplied)return;this.levelApplied=t;const i=nt[t],s=this.view,o=s.dpr,r=i.pixelRatio===0?o:Math.min(o,i.pixelRatio),n=Math.max(1,Math.round(s.cssW*r)),c=Math.max(1,Math.round(s.cssH*r));(this.canvas.width!==n||this.canvas.height!==c)&&(this.canvas.width=n,this.canvas.height=c),this.fboScale=r,Qe(e,this.scene),this.b1.forEach(d=>Qe(e,d)),this.b2.forEach(d=>Qe(e,d)),this.scene=we(e,n,c,!0,2);const h=Math.max(1,Math.round(n/4)),f=Math.max(1,Math.round(c/4));this.b1=[we(e,h,f,!0),we(e,h,f,!0)],this.b2=i.bloomLevels>1?[we(e,Math.max(1,h>>1),Math.max(1,f>>1),!0),we(e,Math.max(1,h>>1),Math.max(1,f>>1),!0)]:[],this.glow=this.black,this.particles.cap=i.particles}setTouch(e,t,i){this.touch.x=e,this.touch.y=t,this.touch.on=i}upload(e,t){const i=performance.now(),{type:s,energy:o,gene:r,temp:n,blue:c}=e,h=this.pack,f=this.lastType,d=this.particles,u=e.w,v=!t&&d.count<d.cap;for(let p=0;p<e.n;p++){const y=s[p],E=p<<2;h[E]=y,h[E+1]=o[p],h[E+2]=r[p];const M=n[p];h[E+3]=M<=0?0:M>=1?255:M*255|0;const _=f[p];if(v&&y!==_)this.events(p%u,p/u|0,_,y,r[p],M,c[p]);else if(v&&y===m.HEATER&&Math.random()<.004){const R=p%u,S=p/u|0;d.spawn(R+Math.random(),S+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.6,1,.45,.15,.55,-6,.8)}f[p]=y}const b=this.gl,g=this.statePrev;this.statePrev=this.stateCur,this.stateCur=g,b.bindTexture(b.TEXTURE_2D,this.stateCur),b.texSubImage2D(b.TEXTURE_2D,0,0,0,this.gw,this.gh,b.RGBA,b.UNSIGNED_BYTE,h),t&&(b.bindTexture(b.TEXTURE_2D,this.statePrev),b.texSubImage2D(b.TEXTURE_2D,0,0,0,this.gw,this.gh,b.RGBA,b.UNSIGNED_BYTE,h)),b.bindTexture(b.TEXTURE_2D,this.blueTex),b.texSubImage2D(b.TEXTURE_2D,0,0,0,this.gw,this.gh,b.RED,b.UNSIGNED_BYTE,c),this.packMs=this.packMs*.9+(performance.now()-i)*.1}events(e,t,i,s,o,r,n){const c=this.particles,h=e+.5,f=t+.5,d=Math.random();if(s===m.CRYSTAL&&i===m.FEED){if(d<.3){const u=ba[o&3];c.burst(h,f,1,3,.7,u[0]*1.2,u[1]*1.2,u[2]*1.2,.35)}}else if(s===m.MESH&&n===m.MESH&&i!==m.MESH)d<.6&&c.burst(h,f,2,5,.6,.75,.6,1.4,.4);else if(s===m.REPLICATOR&&i===m.FEED){if(d<.35){const u=xa(o);c.burst(h,f,1,2.5,.9,u[0]*1.3,u[1]*1.3,u[2]*1.3,.45)}}else i===m.MESH&&s===m.FEED&&r>.7?d<.7&&c.burst(h,f,2,7,1,1.2,.5,.12,.45,-5):i===m.CRYSTAL&&s===m.FEED?d<.3&&c.burst(h,f,1,2,.8,.5,.75,1,.4,-3):s===m.EMPTY&&(i===m.MESH||i===m.CRYSTAL||i===m.WALL)&&d<.25&&c.burst(h,f,1,6,.5,.6,.65,.9,.3,4)}fullscreen(){const e=this.gl;e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,i){const s=this.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,t),i&&s.uniform1i(i,e)}draw(e,t,i){const s=this.gl;if(this.lost||s.isContextLost())return;this.applyQuality();const o=this.scene,r=Math.min(Math.max(i,0),100)/1e3;this.time=(this.time+r)%3600;const n=this.needReset||e!==this.lastWorld||e.tick<this.lastTick||e.tick-this.lastTick>16;this.needReset=!1,n&&this.particles.clear(),this.lastWorld=e,this.lastTick=e.tick,this.upload(e,n);const c=this.anim[this.animIdx],h=this.anim[this.animIdx^1];this.animIdx^=1,s.disable(s.BLEND),s.bindFramebuffer(s.FRAMEBUFFER,h.fb),s.viewport(0,0,this.gw,this.gh);let f=this.pAnim;s.useProgram(f.prog),this.bindTex(0,this.stateCur,f.u.uCur),this.bindTex(1,this.statePrev,f.u.uPrev),this.bindTex(2,this.blueTex,f.u.uBlue),this.bindTex(3,c.tex[0],f.u.uAnimA),this.bindTex(4,c.tex[1],f.u.uAnimB),s.uniform1f(f.u.uDt,r),s.uniform1f(f.u.uReset,n?1:0),s.uniform2i(f.u.uGrid,this.gw,this.gh),this.fullscreen();const d=this.fboScale,u=this.view.rect;s.bindFramebuffer(s.FRAMEBUFFER,o.fb),s.viewport(0,0,o.w,o.h),f=this.pScene,s.useProgram(f.prog),this.bindTex(0,h.tex[0],f.u.uAnimA),this.bindTex(1,h.tex[1],f.u.uAnimB),this.bindTex(2,this.glow,f.u.uGlow),s.uniform2i(f.u.uGrid,this.gw,this.gh),s.uniform2f(f.u.uRes,o.w,o.h),s.uniform3f(f.u.uView,u.x*d,u.y*d,u.scale*d),s.uniform1f(f.u.uTime,this.time);const v=this.touch;v.s+=((v.on?1:0)-v.s)*(1-Math.exp(-r*(v.on?14:4))),s.uniform4f(f.u.uTouch,v.x,v.y,v.s,0),s.uniform1f(f.u.uHeatView,this.heatView?1:0),s.uniform1f(f.u.uDetail,nt[this.quality.level].detail),this.fullscreen();const b=this.particles;b.update(r,e.params.gx*20,e.params.gy*20),b.count>0&&(s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE),f=this.pPart,s.useProgram(f.prog),s.uniform2f(f.u.uRes,o.w,o.h),s.uniform3f(f.u.uView,u.x*d,u.y*d,u.scale*d),s.bindVertexArray(this.partVao),s.bindBuffer(s.ARRAY_BUFFER,this.partBuf),s.bufferSubData(s.ARRAY_BUFFER,0,b.data,0,b.count*lt),s.drawArrays(s.POINTS,0,b.count),s.disable(s.BLEND));const g=(E,M,_,R)=>{s.bindFramebuffer(s.FRAMEBUFFER,R.fb),s.viewport(0,0,R.w,R.h);const S=this.pDown;s.useProgram(S.prog),this.bindTex(0,E,S.u.uSrc),s.uniform2f(S.u.uTexel,1/M,1/_),this.fullscreen()},p=E=>{const M=this.pBlur;s.useProgram(M.prog),s.bindFramebuffer(s.FRAMEBUFFER,E[1].fb),s.viewport(0,0,E[1].w,E[1].h),this.bindTex(0,E[0].tex[0],M.u.uSrc),s.uniform2f(M.u.uDir,1/E[0].w,0),this.fullscreen(),s.bindFramebuffer(s.FRAMEBUFFER,E[0].fb),this.bindTex(0,E[1].tex[0],M.u.uSrc),s.uniform2f(M.u.uDir,0,1/E[0].h),this.fullscreen()};g(o.tex[1],o.w,o.h,this.b1[0]),p(this.b1);const y=this.b2.length===2;y&&(g(this.b1[0].tex[0],this.b1[0].w,this.b1[0].h,this.b2[0]),p(this.b2)),s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,this.canvas.width,this.canvas.height),f=this.pComp,s.useProgram(f.prog),this.bindTex(0,o.tex[0],f.u.uScene),this.bindTex(1,this.b1[0].tex[0],f.u.uBloom1),this.bindTex(2,y?this.b2[0].tex[0]:this.black,f.u.uBloom2),s.uniform1f(f.u.uBloom2On,y?1:0),s.uniform1f(f.u.uBloomGain,1),s.uniform2f(f.u.uRes,this.canvas.width,this.canvas.height),this.fullscreen(),this.glow=y?this.b2[0].tex[0]:this.b1[0].tex[0]}snap(){this.needReset=!0}stats(){return{renderer:"gl",quality:nt[this.quality.level].name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],particles:this.particles.count,packMs:Math.round(this.packMs*1e3)/1e3,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const fi=1,ui=2,es=5,Ms=6e3,Ea=7,wa=3,_a=3.2,jt=(()=>{const a=[];for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++){if(t===0&&e===0)continue;const i=t*t+e*e;i<=10&&a.push([t,e,i])}return a.sort((e,t)=>e[2]-t[2]||Math.abs(e[0]*e[1])-Math.abs(t[0]*t[1])||e[1]-t[1]||e[0]-t[0]),a.map(([e,t])=>[e,t])})();function Ss(a){let e=a+2654435769|0;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)&255}class Aa{constructor(e,t){l(this,"ox");l(this,"oy");l(this,"grow");l(this,"seed");l(this,"prevType");l(this,"events",new Int32Array(Ms*es));l(this,"eventCount",0);l(this,"moves",0);l(this,"births",0);l(this,"deaths",0);l(this,"pOx");l(this,"pOy");l(this,"pGrow");l(this,"pSeed");l(this,"dep");l(this,"frame",0);l(this,"started",!1);this.w=e,this.h=t;const i=e*t;this.ox=new Float32Array(i),this.oy=new Float32Array(i),this.grow=new Float32Array(i),this.seed=new Uint8Array(i),this.prevType=new Uint8Array(i),this.pOx=new Float32Array(i),this.pOy=new Float32Array(i),this.pGrow=new Float32Array(i),this.pSeed=new Uint8Array(i),this.dep=new Int32Array(i)}reset(e){const t=e.n;this.prevType.set(e.type),this.ox.fill(0),this.oy.fill(0),this.grow.fill(1);for(let i=0;i<t;i++)this.seed[i]=Ss(i);this.dep.fill(0),this.eventCount=0,this.started=!0}emit(e,t,i,s){if(this.eventCount>=Ms)return;const o=this.eventCount++*es,r=this.events;r[o]=e,r[o+1]=t%this.w,r[o+2]=t/this.w|0,r[o+3]=i,r[o+4]=s}update(e,t,i=!1){if(i||!this.started){this.reset(e);return}const s=this.w,o=this.h,r=e.n,n=e.type,c=this.prevType,h=this.dep,f=++this.frame;this.eventCount=0,this.moves=this.births=this.deaths=0,this.pOx.set(this.ox),this.pOy.set(this.oy),this.pGrow.set(this.grow),this.pSeed.set(this.seed);for(let p=0;p<r;p++){const y=c[p];y!==m.EMPTY&&n[p]!==y&&(h[p]=f)}for(let p=0;p<r;p++){const y=n[p],E=c[p];if(y===E||y===m.EMPTY)continue;const M=p%s,_=p/s|0;let R=-1;for(let S=0;S<jt.length;S++){const L=M+jt[S][0],w=_+jt[S][1];if(L<0||w<0||L>=s||w>=o)continue;const A=w*s+L;if(h[A]===f&&c[A]===y){R=A;break}}if(R>=0){h[R]=-f;let S=this.pOx[R]+(R%s-M),L=this.pOy[R]+((R/s|0)-_);Math.hypot(S,L)>wa&&(S=L=0),this.ox[p]=S,this.oy[p]=L,this.grow[p]=this.pGrow[R],this.seed[p]=this.pSeed[R],this.moves++}else this.ox[p]=0,this.oy[p]=0,this.grow[p]=0,this.seed[p]=Ss(p+e.tick*7919),this.births++,this.emit(fi,p,y,E)}for(let p=0;p<r;p++)h[p]===f&&n[p]===m.EMPTY&&(this.deaths++,this.emit(ui,p,c[p],m.EMPTY),this.ox[p]=this.oy[p]=0);const d=Math.exp(-22*Math.max(0,Math.min(t,.1))),u=_a*Math.max(0,Math.min(t,.1)),v=this.ox,b=this.oy,g=this.grow;for(let p=0;p<r;p++){if(n[p]===m.EMPTY){(v[p]!==0||b[p]!==0)&&(v[p]=b[p]=0);continue}let y=v[p],E=b[p];(y!==0||E!==0)&&(y*=d,E*=d,y*y+E*E<1e-5&&(y=E=0),v[p]=y,b[p]=E),g[p]<1&&(g[p]=Math.min(1,g[p]+u))}c.set(n)}}function Ta(a,e,t){const i=a.w,s=a.h,o=t*i+e,r=a.type[o];let n=0;if(r===m.WALL)for(let c=0;c<8;c++){const h=e+ke[c],f=t+Fe[c];h>=0&&f>=0&&h<i&&f<s&&a.type[f*i+h]===m.WALL&&(n|=1<<c)}else if(r===m.MESH)for(let c=0;c<8;c+=2){const h=e+ke[c],f=t+Fe[c];if(h<0||f<0||h>=i||f>=s)continue;const d=a.type[f*i+h];(d===m.MESH||d===m.WALL)&&(n|=1<<c)}else if(r===m.CRYSTAL){const c=a.gene[o]&3,h=ei[c];for(let f=0;f<h.length;f++){const d=h[f],u=e+ke[d],v=t+Fe[d];if(u<0||v<0||u>=i||v>=s)continue;const b=v*i+u;a.type[b]===m.CRYSTAL&&(a.gene[b]&3)===c&&(n|=1<<d)}}else if(r===m.REPLICATOR||r===m.HEATER){const c=a.gene[o];for(let h=0;h<8;h++){const f=e+ke[h],d=t+Fe[h];if(f<0||d<0||f>=i||d>=s)continue;const u=d*i+f;a.type[u]===r&&(r===m.HEATER||a.gene[u]===c)&&(n|=1<<h)}}else if(r===m.EMPTY&&a.blue[o]===m.MESH)for(let c=0;c<8;c+=2){const h=e+ke[c],f=t+Fe[c];if(h<0||f<0||h>=i||f>=s)continue;const d=f*i+h;(a.blue[d]===m.MESH||a.type[d]===m.MESH)&&(n|=1<<c)}return n}const ns=`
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
}`,Ra=`#version 300 es
precision highp float;
${ns}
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
}`,Ma=`#version 300 es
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
}`,Sa=`#version 300 es
precision highp float;
${ns}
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
}`,ka=`#version 300 es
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
}`,Fa=`#version 300 es
precision mediump float;
in vec4 vCol;
out vec4 o;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  o = vec4(vCol.rgb * exp(-r2 * 4.0) * vCol.a * 0.55, 0.0);
}`,La=`#version 300 es
precision mediump float;
uniform vec4 uColor;
out vec4 o;
void main() { o = uColor; }`,Ca=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel;
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,Da=`#version 300 es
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
}`,Ba=`#version 300 es
precision highp float;
${ns}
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
}`,ts=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:300,detail:0,trails:!1,distort:!1,shadows:!1},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:900,detail:.6,trails:!0,distort:!1,shadows:!0},{name:"High",pixelRatio:2,bloomLevels:2,particles:1800,detail:1,trails:!0,distort:!0,shadows:!0},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:2600,detail:1,trails:!0,distort:!0,shadows:!0}],Xe=20,Na=3e3,Fs=260,Pa=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function Ua(a,e,t){const i=e*Math.min(t,1-t),s=o=>{const r=(o+a/30)%12;return t-i*Math.max(-1,Math.min(r-3,9-r,1))};return[s(0),s(8),s(4)]}function Ls(a){const e=[190,140,40,0][Rt(a)]+At(a)*6-ct(a)*4;return Ua((e+360)%360,.85,.55)}const Ia=[0,255,170,235,235,210,220,0];class Va{constructor(e,t,i,s){l(this,"kind","living");l(this,"canvas");l(this,"view");l(this,"heatView",!1);l(this,"onLost",null);l(this,"onRestored",null);l(this,"lost",!1);l(this,"restores",0);l(this,"s");l(this,"gw");l(this,"gh");l(this,"tracker");l(this,"inst");l(this,"f32");l(this,"u8");l(this,"i8");l(this,"fieldData");l(this,"count",0);l(this,"particles",new li(Na));l(this,"touch",{x:0,y:0,s:0,on:!1});l(this,"time",0);l(this,"lastWorld",null);l(this,"lastTick",-1);l(this,"needReset",!0);l(this,"levelApplied",-1);l(this,"fboScale",1);l(this,"trailClear",!0);l(this,"ticksPerFrame",1);l(this,"totals",{moves:0,births:0,deaths:0,resets:0,frames:0});l(this,"packMs",0);l(this,"skip",0);l(this,"trackMs",0);this.quality=s,this.canvas=e,this.gw=t,this.gh=i,this.view=new Ht(t,i);const o=t*i;this.tracker=new Aa(t,i),this.inst=new ArrayBuffer(o*Xe),this.f32=new Float32Array(this.inst),this.u8=new Uint8Array(this.inst),this.i8=new Int8Array(this.inst),this.fieldData=new Uint8Array(o*2);const r=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!r)throw new Error("WebGL 2 unavailable");this.initGL(r),e.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(r),this.lost=!1,this.restores++,this.levelApplied=-1,this.needReset=!0,this.onRestored?.()}catch(n){console.warn("v3 renderer could not rebuild after context restore",n)}})}initGL(e){const t=(u,v)=>{if(!u)throw new Error(v+" alloc failed");return u},i=t(e.createVertexArray(),"vao");e.bindVertexArray(i);const s=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const o=t(e.createVertexArray(),"vao");e.bindVertexArray(o);const r=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const n=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,this.inst.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,Xe,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!1,Xe,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!1,Xe,12),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,2,e.BYTE,!0,Xe,16),e.vertexAttribDivisor(4,1);const c=t(e.createVertexArray(),"vao");e.bindVertexArray(c);const h=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferData(e.ARRAY_BUFFER,this.particles.data.byteLength,e.DYNAMIC_DRAW);const f=lt*4;e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,f,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,f,8),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,f,24),e.bindVertexArray(null),e.pixelStorei(e.UNPACK_ALIGNMENT,1);const d=Ke(e,1,1,!0,new Uint8Array([0,0,0,255]));this.s={gl:e,quad:i,bodyVao:o,bodyBuf:n,partVao:c,partBuf:h,pBg:X(e,pt,Ra,"v3.background"),pBody:X(e,Ma,Sa,"v3.body"),pPart:X(e,ks,ka,"v3.particles"),pTrail:X(e,ks,Fa,"v3.trail"),pSolid:X(e,pt,La,"v3.solid"),pDown:X(e,pt,Ca,"v3.down"),pBlur:X(e,pt,Da,"v3.blur"),pComp:X(e,pt,Ba,"v3.composite"),field:Ke(e,this.gw,this.gh,!0,this.fieldData,e.RG8,e.RG),black:d,scene:null,b1:[],b2:[],trail:null,glow:d}}get level(){return ts[this.quality.level]}resize(e,t,i,s=0,o=0,r=0,n=0){this.view.layout(e,t,i,s,o,r,n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.quality.level;if(e===this.levelApplied)return;this.levelApplied=e;const t=this.s,i=t.gl,s=ts[e],o=this.view,r=s.pixelRatio===0?o.dpr:Math.min(o.dpr,s.pixelRatio),n=Math.max(1,Math.round(o.cssW*r)),c=Math.max(1,Math.round(o.cssH*r));(this.canvas.width!==n||this.canvas.height!==c)&&(this.canvas.width=n,this.canvas.height=c),this.fboScale=r,Qe(i,t.scene),t.b1.forEach(d=>Qe(i,d)),t.b2.forEach(d=>Qe(i,d)),Qe(i,t.trail),t.scene=we(i,n,c,!0,2);const h=Math.max(1,Math.round(n/4)),f=Math.max(1,Math.round(c/4));t.b1=[we(i,h,f,!0),we(i,h,f,!0)],t.b2=s.bloomLevels>1?[we(i,Math.max(1,h>>1),Math.max(1,f>>1),!0),we(i,Math.max(1,h>>1),Math.max(1,f>>1),!0)]:[],t.trail=s.trails?we(i,Math.max(1,n>>1),Math.max(1,c>>1),!0):null,this.trailClear=!0,t.glow=t.black,this.particles.cap=s.particles}setTouch(e,t,i){this.touch.x=e,this.touch.y=t,this.touch.on=i}pack(e){const t=performance.now(),{type:i,energy:s,gene:o,temp:r,blue:n}=e,c=e.w,h=this.tracker,f=this.f32,d=this.u8,u=this.i8,v=this.fieldData,b=this.particles,g=b.count<b.cap;let p=0;for(let y=0;y<e.n;y++){const E=i[y],M=r[y],_=M<=0?0:M>=1?255:M*255|0;v[y*2+1]=_;const R=E===m.EMPTY&&n[y]===m.MESH;if(E===m.EMPTY&&!R){v[y*2]=0;continue}const S=R?Ea:E;v[y*2]=Ia[S];const L=y%c,w=y/c|0,A=h.ox[y],x=h.oy[y],k=p*5;f[k]=L+.5+A,f[k+1]=w+.5+x;const T=p*Xe;d[T+8]=S,d[T+9]=s[y],d[T+10]=o[y],d[T+11]=_,d[T+12]=Ta(e,L,w),d[T+13]=h.seed[y],d[T+14]=R?255:h.grow[y]*255|0,d[T+15]=0;const D=A*42,F=x*42;u[T+16]=D>127?127:D<-127?-127:D|0,u[T+17]=F>127?127:F<-127?-127:F|0,p++,g&&E===m.HEATER&&Math.random()<.006&&b.spawn(L+Math.random(),w+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.7,1.3,.5,.15,.5,-6,.8)}this.count=p,this.packMs=this.packMs*.9+(performance.now()-t)*.1}events(e){const t=this.tracker,i=this.particles,s=t.eventCount;if(s===0||i.count>=i.cap)return;const o=s>Fs?Fs/s:1,r=t.events,n=e.w;for(let c=0;c<s;c++){if(o<1&&Math.random()>o)continue;const h=c*es,f=r[h],d=r[h+1],u=r[h+2],v=r[h+3],b=r[h+4],g=d+.5,p=u+.5,y=u*n+d;if(f===fi)if(v===m.CRYSTAL&&b===m.FEED){const E=Pa[e.gene[y]&3];i.burst(g,p,2,2.6,.55,E[0]*1.5,E[1]*1.5,E[2]*1.5,.32)}else if(v===m.MESH&&e.blue[y]===m.MESH&&b===m.EMPTY)for(let E=0;E<4;E++){const M=Math.random()*Math.PI*2,_=1.3+Math.random()*.6;i.spawn(g+Math.cos(M)*_,p+Math.sin(M)*_,-Math.cos(M)*_*3.2,-Math.sin(M)*_*3.2,.32,.9,.75,1.7,.36,0,.6)}else if(v===m.REPLICATOR&&b===m.FEED){const E=Ls(e.gene[y]);i.burst(g,p,2,2.2,.8,E[0]*1.4,E[1]*1.4,E[2]*1.4,.38)}else v===m.FEED&&b===m.MESH?(i.burst(g,p,3,6,1,1.4,.55,.14,.42,-5),i.burst(g,p,1,4,.7,.6,.45,1,.3,6)):v===m.FEED&&b===m.CRYSTAL?i.burst(g,p,2,2.5,.8,.55,.85,1.2,.3,4):b===m.EMPTY&&this.ticksPerFrame<=2&&Math.random()<.35&&i.burst(g,p,1,1.2,.35,.7,.75,.95,.3);else if(f===ui)if(v===m.FEED)for(let E=0;E<8;E+=2){const M=d+(E===0?1:E===4?-1:0),_=u+(E===2?1:E===6?-1:0);if(M<0||_<0||M>=n||_>=e.h)continue;if(e.type[_*n+M]===m.MESH){i.spawn(g,p,(M-d)*5,(_-u)*5,.28,.95,.75,1.3,.32,0,.5);break}}else if(v===m.MESH||v===m.CRYSTAL||v===m.WALL){const E=v===m.MESH?[.6,.48,1.1]:v===m.CRYSTAL?[.5,.9,1.2]:[.45,.5,.62];i.burst(g,p,3,5,.9,E[0],E[1],E[2],.34,7)}else if(v===m.REPLICATOR){const E=Ls(e.gene[y]);i.burst(g,p,1,1.5,1.1,E[0]*.6,E[1]*.6,E[2]*.6,.4,-1)}else v===m.HEATER&&i.burst(g,p,3,4,.8,1.4,.5,.15,.4,-4);if(i.count>=i.cap)break}}fullscreen(){const e=this.s.gl;e.bindVertexArray(this.s.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,i){const s=this.s.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,t),i&&s.uniform1i(i,e)}draw(e,t,i){const s=this.s,o=s.gl;if(this.lost||o.isContextLost())return;this.applyQuality();const r=s.scene,n=this.level,c=Math.min(Math.max(i,0),100)/1e3;this.time=(this.time+c)%3600;const h=e.tick-this.lastTick,f=this.needReset||e!==this.lastWorld||h<0||h>48;this.ticksPerFrame=h>0&&!f?h:this.ticksPerFrame,this.needReset=!1,f&&(this.particles.clear(),this.trailClear=!0),this.lastWorld=e,this.lastTick=e.tick;const d=performance.now();this.tracker.update(e,c,f);const u=this.totals;u.frames++,f?u.resets++:(u.moves+=this.tracker.moves,u.births+=this.tracker.births,u.deaths+=this.tracker.deaths),f||this.events(e),this.trackMs=this.trackMs*.9+(performance.now()-d)*.1,this.pack(e),this.particles.update(c,e.params.gx*20,e.params.gy*20),o.bindTexture(o.TEXTURE_2D,s.field),o.texSubImage2D(o.TEXTURE_2D,0,0,0,this.gw,this.gh,o.RG,o.UNSIGNED_BYTE,this.fieldData),o.bindBuffer(o.ARRAY_BUFFER,s.bodyBuf),o.bufferSubData(o.ARRAY_BUFFER,0,this.u8,0,this.count*Xe);const v=this.particles;v.count>0&&(o.bindBuffer(o.ARRAY_BUFFER,s.partBuf),o.bufferSubData(o.ARRAY_BUFFER,0,v.data,0,v.count*lt));const b=this.fboScale,g=this.view.rect,p=g.x*b,y=g.y*b,E=g.scale*b,M=this.touch;M.s+=((M.on?1:0)-M.s)*(1-Math.exp(-c*(M.on?14:4))),o.disable(o.BLEND),o.bindFramebuffer(o.FRAMEBUFFER,r.fb),o.viewport(0,0,r.w,r.h);let _=s.pBg;o.useProgram(_.prog),o.uniform2f(_.u.uRes,r.w,r.h),o.uniform3f(_.u.uView,p,y,E),o.uniform2f(_.u.uGrid,this.gw,this.gh),this.bindTex(0,s.field,_.u.uField),this.bindTex(1,s.glow,_.u.uGlow),o.uniform1f(_.u.uTime,this.time),o.uniform4f(_.u.uTouch,M.x,M.y,M.s,0),o.uniform1f(_.u.uShadows,n.shadows?1:0),o.uniform1f(_.u.uDetail,n.detail),this.fullscreen(),this.count>0&&!(this.skip&1)&&(o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),_=s.pBody,o.useProgram(_.prog),o.uniform2f(_.u.uRes,r.w,r.h),o.uniform3f(_.u.uView,p,y,E),o.uniform1f(_.u.uScale,E),o.uniform1f(_.u.uTime,this.time),this.bindTex(0,s.glow,_.u.uGlow),o.uniform4f(_.u.uTouch,M.x,M.y,M.s,0),o.uniform1f(_.u.uDetail,n.detail),o.uniform1f(_.u.uHeatView,this.heatView?1:0),o.bindVertexArray(s.bodyVao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,this.count)),v.count>0&&!(this.skip&2)&&(o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),_=s.pPart,o.useProgram(_.prog),o.uniform2f(_.u.uRes,r.w,r.h),o.uniform3f(_.u.uView,p,y,E),o.uniform1f(_.u.uSizeK,2.4),o.bindVertexArray(s.partVao),o.drawArrays(o.POINTS,0,v.count));const R=s.trail;if(R){o.bindFramebuffer(o.FRAMEBUFFER,R.fb),o.viewport(0,0,R.w,R.h),this.trailClear&&(o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),this.trailClear=!1),o.enable(o.BLEND),_=s.pSolid,o.useProgram(_.prog);const k=1-Math.pow(1-.16,c*60);if(o.blendFunc(o.ZERO,o.ONE_MINUS_SRC_ALPHA),o.uniform4f(_.u.uColor,0,0,0,Math.min(1,Math.max(.02,k))),this.fullscreen(),o.blendEquation(o.FUNC_REVERSE_SUBTRACT),o.blendFunc(o.ONE,o.ONE),o.uniform4f(_.u.uColor,1.5/255,1.5/255,1.5/255,0),this.fullscreen(),o.blendEquation(o.FUNC_ADD),v.count>0){_=s.pTrail,o.useProgram(_.prog),o.uniform2f(_.u.uRes,R.w,R.h);const T=R.w/r.w;o.uniform3f(_.u.uView,p*T,y*T,E*T),o.uniform1f(_.u.uSizeK,2),o.bindVertexArray(s.partVao),o.drawArrays(o.POINTS,0,v.count)}}o.disable(o.BLEND);const S=(x,k,T,D)=>{o.bindFramebuffer(o.FRAMEBUFFER,D.fb),o.viewport(0,0,D.w,D.h);const F=s.pDown;o.useProgram(F.prog),this.bindTex(0,x,F.u.uSrc),o.uniform2f(F.u.uTexel,1/k,1/T),this.fullscreen()},L=x=>{const k=s.pBlur;o.useProgram(k.prog),o.bindFramebuffer(o.FRAMEBUFFER,x[1].fb),o.viewport(0,0,x[1].w,x[1].h),this.bindTex(0,x[0].tex[0],k.u.uSrc),o.uniform2f(k.u.uDir,1/x[0].w,0),this.fullscreen(),o.bindFramebuffer(o.FRAMEBUFFER,x[0].fb),this.bindTex(0,x[1].tex[0],k.u.uSrc),o.uniform2f(k.u.uDir,0,1/x[0].h),this.fullscreen()};S(r.tex[1],r.w,r.h,s.b1[0]),L(s.b1);const w=s.b2.length===2;w&&(S(s.b1[0].tex[0],s.b1[0].w,s.b1[0].h,s.b2[0]),L(s.b2)),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,this.canvas.width,this.canvas.height),_=s.pComp,o.useProgram(_.prog),this.bindTex(0,r.tex[0],_.u.uScene),this.bindTex(1,s.b1[0].tex[0],_.u.uBloom1),this.bindTex(2,w?s.b2[0].tex[0]:s.black,_.u.uBloom2),this.bindTex(3,R?R.tex[0]:s.black,_.u.uTrail),this.bindTex(4,s.field,_.u.uField),o.uniform1f(_.u.uBloom2On,w?1:0),o.uniform1f(_.u.uTrailOn,R?1:0),o.uniform1f(_.u.uDistort,n.distort?1:0),o.uniform2f(_.u.uRes,this.canvas.width,this.canvas.height);const A=this.canvas.width/r.w;o.uniform3f(_.u.uView,p*A,y*A,E*A),o.uniform2f(_.u.uGrid,this.gw,this.gh),o.uniform1f(_.u.uTime,this.time),this.fullscreen(),s.glow=w?s.b2[0].tex[0]:s.b1[0].tex[0]}snap(){this.needReset=!0}stats(){const e=this.level;return{renderer:"living",engine:"v3",quality:e.name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],bodies:this.count,particles:this.particles.count,moves:this.tracker.moves,births:this.tracker.births,deaths:this.tracker.deaths,ticksPerFrame:this.ticksPerFrame,totals:{...this.totals},packMs:Math.round(this.packMs*1e3)/1e3,trackMs:Math.round(this.trackMs*1e3)/1e3,trails:e.trails,distort:e.distort,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.s.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const Dt=()=>{const a=new Float32Array(16);return a[0]=a[5]=a[10]=a[15]=1,a};function Oa(a,e,t){for(let i=0;i<4;i++){const s=t[i*4],o=t[i*4+1],r=t[i*4+2],n=t[i*4+3];a[i*4]=e[0]*s+e[4]*o+e[8]*r+e[12]*n,a[i*4+1]=e[1]*s+e[5]*o+e[9]*r+e[13]*n,a[i*4+2]=e[2]*s+e[6]*o+e[10]*r+e[14]*n,a[i*4+3]=e[3]*s+e[7]*o+e[11]*r+e[15]*n}return a}function za(a,e,t,i,s,o=0,r=0){const n=1/Math.tan(e/2);return a.fill(0),a[0]=n/t,a[5]=n,a[8]=-o,a[9]=-r,a[10]=(s+i)/(i-s),a[11]=-1,a[14]=2*s*i/(i-s),a}function qa(a,e,t,i,s,o,r,n=0,c=1,h=0){let f=e-s,d=t-o,u=i-r,v=Math.hypot(f,d,u)||1;f/=v,d/=v,u/=v;let b=c*u-h*d,g=h*f-n*u,p=n*d-c*f;v=Math.hypot(b,g,p)||1,b/=v,g/=v,p/=v;const y=d*p-u*g,E=u*b-f*p,M=f*g-d*b;return a[0]=b,a[1]=y,a[2]=f,a[3]=0,a[4]=g,a[5]=E,a[6]=d,a[7]=0,a[8]=p,a[9]=M,a[10]=u,a[11]=0,a[12]=-(b*e+g*t+p*i),a[13]=-(y*e+E*t+M*i),a[14]=-(f*e+d*t+u*i),a[15]=1,a}function Ha(a,e){const t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],n=e[5],c=e[6],h=e[7],f=e[8],d=e[9],u=e[10],v=e[11],b=e[12],g=e[13],p=e[14],y=e[15],E=t*n-i*r,M=t*c-s*r,_=t*h-o*r,R=i*c-s*n,S=i*h-o*n,L=s*h-o*c,w=f*g-d*b,A=f*p-u*b,x=f*y-v*b,k=d*p-u*g,T=d*y-v*g,D=u*y-v*p;let F=E*D-M*T+_*k+R*x-S*A+L*w;return F?(F=1/F,a[0]=(n*D-c*T+h*k)*F,a[1]=(s*T-i*D-o*k)*F,a[2]=(g*L-p*S+y*R)*F,a[3]=(u*S-d*L-v*R)*F,a[4]=(c*x-r*D-h*A)*F,a[5]=(t*D-s*x+o*A)*F,a[6]=(p*_-b*L-y*M)*F,a[7]=(f*L-u*_+v*M)*F,a[8]=(r*T-n*x+h*w)*F,a[9]=(i*x-t*T-o*w)*F,a[10]=(b*S-g*_+y*E)*F,a[11]=(d*_-f*S-v*E)*F,a[12]=(n*A-r*k-c*w)*F,a[13]=(t*k-i*A+s*w)*F,a[14]=(g*M-b*R-p*E)*F,a[15]=(f*R-d*M+u*E)*F,a):null}const ss=(a,e,t)=>a<e?e:a>t?t:a,Ga=(a,e,t)=>{const i=ss((t-a)/(e-a),0,1);return i*i*(3-2*i)},Cs=1.2;class Ya extends Ht{constructor(){super(...arguments);l(this,"proj",Dt());l(this,"viewM",Dt());l(this,"viewProj",Dt());l(this,"inv",Dt());l(this,"eye",[0,0,1]);l(this,"fovy",34*Math.PI/180);l(this,"basePitch",.2);l(this,"macroPitch",.58);l(this,"orbit",{yaw:0,pitch:0});l(this,"near",1);l(this,"far",2e3)}update(){const t=this.fit,i=this.camera,s=t.scale*i.zoom,o=Math.tan(this.fovy/2),r=this.cssH/(s*2*o),n=ss(this.basePitch+this.macroPitch*Ga(1,6,i.zoom)+this.orbit.pitch,-.2,1.2),c=ss(this.orbit.yaw,-.9,.9),h=i.cx,f=-i.cy,d=Cs,u=h+r*Math.sin(c)*Math.cos(n),v=f+r*Math.sin(n),b=d+r*Math.cos(n)*Math.cos(c);this.eye=[u,v,b];const g=t.x+t.w/2,p=t.y+t.h/2,y=g/this.cssW*2-1,E=1-p/this.cssH*2;this.near=Math.max(.5,r*.05),this.far=r*4+400,za(this.proj,this.fovy,this.cssW/this.cssH,this.near,this.far,y,E),qa(this.viewM,u,v,b,h,f,d),Oa(this.viewProj,this.proj,this.viewM),Ha(this.inv,this.viewProj)}toGrid(t,i){this.update();const s=t/this.cssW*2-1,o=1-i/this.cssH*2,r=Ds(this.inv,s,o,-1),n=Ds(this.inv,s,o,1),c=n[2]-r[2],h=Math.abs(c)<1e-9?0:(Cs-r[2])/c,f=r[0]+(n[0]-r[0])*h,d=r[1]+(n[1]-r[1])*h;return{x:f,y:-d}}toCell(t,i){const s=this.toGrid(t,i),o=Math.floor(s.x),r=Math.floor(s.y);return o<0||r<0||o>=this.gw||r>=this.gh?null:{x:o,y:r}}project(t,i,s){const o=this.viewProj,r=o[0]*t+o[4]*i+o[8]*s+o[12],n=o[1]*t+o[5]*i+o[9]*s+o[13],c=o[3]*t+o[7]*i+o[11]*s+o[15];return{x:(r/c+1)/2*this.cssW,y:(1-n/c)/2*this.cssH}}}function Ds(a,e,t,i){const s=a[0]*e+a[4]*t+a[8]*i+a[12],o=a[1]*e+a[5]*t+a[9]*i+a[13],r=a[2]*e+a[6]*t+a[10]*i+a[14],n=a[3]*e+a[7]*t+a[11]*i+a[15];return[s/n,o/n,r/n]}const Ot=1,cs=2,ht=new Uint8Array(8);ht[m.MESH]=1;ht[m.CRYSTAL]=1;ht[m.REPLICATOR]=1;ht[m.WALL]=1;class $a{constructor(e,t,i=600){l(this,"n");l(this,"presence");l(this,"visMat");l(this,"prevType");l(this,"field");l(this,"attr");l(this,"cls");l(this,"dyn");l(this,"wv");l(this,"waveAcc",0);l(this,"waveGain",0);l(this,"touch",{x:0,y:0,on:!1});l(this,"events");l(this,"lastTick",-1);l(this,"frames",0);l(this,"maxDepth",4);l(this,"shapes",[]);this.w=e,this.h=t,this.eventCap=i,this.n=e*t,this.presence=new Float32Array(this.n),this.visMat=new Uint8Array(this.n),this.prevType=new Uint8Array(this.n),this.field=new Uint8Array(this.n*4),this.attr=new Uint8Array(this.n*4),this.cls=new Uint8Array(this.n*4),this.dyn=new Float32Array(this.n*2),this.wv=new Float32Array(this.n),this.events={count:0,x:new Int16Array(i),y:new Int16Array(i),mat:new Uint8Array(i),kind:new Uint8Array(i)}}update(e,t){const i=this.n,s=e.type,o=this.presence,r=this.visMat,n=this.prevType,c=this.events;c.count=0;const h=this.lastTick<0||e.tick<this.lastTick||e.tick-this.lastTick>48,f=h?1:1-Math.exp(-t/65),d=h?1:1-Math.exp(-t/50),u=this.w;if(!h&&e.tick!==this.lastTick)for(let S=0;S<i;S++){const L=n[S],w=s[S];if(L!==w){if(c.count>=this.eventCap)break;if(ht[L]&&L!==m.WALL){const A=c.count++;c.x[A]=S%u,c.y[A]=S/u|0,c.mat[A]=L,c.kind[A]=Ot}else if(ht[w]&&w!==m.WALL){const A=c.count++;c.x[A]=S%u,c.y[A]=S/u|0,c.mat[A]=w,c.kind[A]=cs}}}const v=this.shapes,b=this.maxDepth,g=this.field,p=this.attr,y=this.cls,E=e.temp,M=e.energy,_=e.gene,R=e.params.ambient;for(let S=0;S<i;S++){const L=s[S];let w=o[S];L!==0?(r[S]!==L&&(r[S]===0&&(w=h?1:w),r[S]=L),w+=(1-w)*f):(w-=w*d,w<.004&&(w=0,r[S]=0)),o[S]=w,n[S]=L;const A=r[S],x=v[A],k=S*4;if(A===0||!x)g[k]=0,g[k+1]=0,g[k+3]=0;else{const F=w*x.cover;g[k]=F*255+.5|0,g[k+1]=F*x.depth/b*255+.5|0,g[k+3]=w*x.grain*255+.5|0}let T=(E[S]-Math.max(R,.3))*1.6;L===m.HEATER&&(T=1),g[k+2]=T<=0?0:T>=1?255:T*255|0;const D=w*255+.5|0;y[k]=A===m.REPLICATOR?D:0,y[k+1]=A===m.CRYSTAL?D:0,y[k+2]=A===m.MESH?D:0,y[k+3]=A===m.WALL||A===m.FEED||A===m.HEATER?D:0,p[k]=A,p[k+1]=M[S],p[k+2]=_[S],p[k+3]=Math.min(255,Math.max(0,E[S]*255))|0}return this.closeGaps(),this.deform(h?0:t),this.lastTick=e.tick,this.frames++,h}deform(e){const t=this.n,i=this.w,s=this.h,o=this.dyn,r=this.wv,n=this.events,c=this.presence;if(e<=0){o.fill(0),r.fill(0),this.waveAcc=0;return}const h=Math.exp(-e/280);for(let d=0;d<t;d++)o[d*2+1]*=h;const f=this.waveGain;for(let d=0;d<n.count;d++){const u=n.y[d]*i+n.x[d],v=n.kind[d]===Ot;o[u*2+1]=Math.max(o[u*2+1],v?.8:1),f>0&&(r[u]+=v?-40:30)}if(!(f<=0)){if(this.touch.on){const d=this.touch.x|0,u=this.touch.y|0;for(let v=-2;v<=2;v++)for(let b=-2;b<=2;b++){const g=d+b,p=u+v;g>0&&p>0&&g<i-1&&p<s-1&&(r[p*i+g]-=3*e/16.7)}}for(this.waveAcc=Math.min(this.waveAcc+e,67);this.waveAcc>=16.7;){this.waveAcc-=16.7;for(let d=1;d<s-1;d++){let u=d*i+1;for(let v=1;v<i-1;v++,u++){const b=o[u*2],g=o[(u-1)*2]+o[(u+1)*2]+o[(u-i)*2]+o[(u+i)*2]-4*b,p=c[u]>.3?.9:.55;r[u]=(r[u]+g*.2*60)*p-b*1.5}}for(let d=0;d<t;d++){const u=o[d*2]+r[d]/60;o[d*2]=u>1.5?1.5:u<-1.5?-1.5:u}}}}closeGaps(){const e=this.w,t=this.h,i=this.field,s=this.visMat,o=this.presence,r=this.maxDepth;for(let n=1;n<t-1;n++)for(let c=1;c<e-1;c++){const h=n*e+c,f=s[h];if(f===m.CRYSTAL||f===m.MESH||f===m.WALL)continue;const d=s[h-1],u=s[h+1],v=s[h-e],b=s[h+e],g=d===m.WALL||d===m.MESH||d===m.CRYSTAL?d:u===m.WALL||u===m.MESH||u===m.CRYSTAL?u:0;if(g&&(v===g||b===g?g:0)&&f!==m.FEED){const w=this.shapes[g];if(w&&w.cover>0){const A=.42*w.cover,x=h*4,k=A*255+.5|0;k>i[x]&&(i[x]=k,i[x+1]=Math.max(i[x+1],A*w.depth/r*255+.5|0))}}let y=0,E=0,M=0;for(let w=-1;w<=1;w++)for(let A=-1;A<=1;A++){if(!A&&!w)continue;const x=h+w*e+A,k=s[x];(k===m.CRYSTAL||k===m.MESH)&&(E===0||k===E)&&(E=k,y++,M+=o[x])}if(y<5)continue;const _=this.shapes[E];if(!_)continue;const R=M/y*.9*_.cover,S=h*4,L=R*255+.5|0;L>i[S]&&(i[S]=L,i[S+1]=Math.max(i[S+1],R*_.depth/r*255+.5|0),i[S+3]=0)}}}const Bs={metal:0,organic:1,nano:2,materials:3},yt={shape:{depth:0,cover:0,grain:0},albedo:[0,0,0],metal:0,rough:1,emit:0,emitColor:[0,0,0],special:0,sss:0},J=a=>({...yt,...a});function Bt(a){const e=Math.hypot(a[0],a[1],a[2]);return[a[0]/e,a[1]/e,a[2]/e]}const Ns={metal:{id:"metal",name:"A · Programmable metal",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:Bt([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const a=[];return a[m.EMPTY]=yt,a[m.WALL]=J({shape:{depth:3.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),a[m.FEED]=J({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.46,special:3}),a[m.CRYSTAL]=J({shape:{depth:2.9,cover:1,grain:0},albedo:[.14,.62,.58],metal:.15,rough:.05,special:1,emit:.1,emitColor:[.3,1,.85]}),a[m.MESH]=J({shape:{depth:2.3,cover:1,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),a[m.REPLICATOR]=J({shape:{depth:2.1,cover:1,grain:.15},albedo:[.92,.94,.97],metal:1,rough:.16,special:2}),a[m.HEATER]=J({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:.55,emitColor:[1,.42,.12]}),a})()},organic:{id:"organic",name:"B · Artificial biology",maxDepth:4,iso:[.08,.66,.5,1],plate:[.02,0,.6,1],light:{dir:Bt([-.45,.7,.6]),color:[1,.95,.9]},exposure:1.15,bloom:.7,mats:(()=>{const a=[];return a[m.EMPTY]=yt,a[m.WALL]=J({shape:{depth:3.2,cover:1,grain:0},albedo:[.62,.52,.42],rough:.5,sss:.9}),a[m.FEED]=J({shape:{depth:1.9,cover:.95,grain:.85},albedo:[.92,.85,.42],rough:.3,special:3,sss:.6}),a[m.CRYSTAL]=J({shape:{depth:2.8,cover:1,grain:0},albedo:[.5,.95,.95],rough:.15,special:1,sss:.75,emit:.2,emitColor:[.3,1,.9]}),a[m.MESH]=J({shape:{depth:2.4,cover:1,grain:0},albedo:[.85,.38,.82],rough:.35,special:4,sss:.55}),a[m.REPLICATOR]=J({shape:{depth:2.5,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.5}),a[m.HEATER]=J({shape:{depth:2.6,cover:1,grain:0},albedo:[1,.32,.22],rough:.4,special:5,emit:1.4,emitColor:[1,.3,.12],sss:.8}),a})()},nano:{id:"nano",name:"C · Nanostructures",maxDepth:4,iso:[.16,.6,0,.35],plate:[.085,.35,.48,1],light:{dir:Bt([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const a=[];return a[m.EMPTY]=yt,a[m.WALL]=J({shape:{depth:2.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),a[m.FEED]=J({shape:{depth:0,cover:0,grain:0},albedo:[.95,.72,.38],metal:1,rough:.28,special:3}),a[m.CRYSTAL]=J({shape:{depth:0,cover:0,grain:0},albedo:[.3,.95,.82],metal:.2,rough:.06,special:1}),a[m.MESH]=J({shape:{depth:0,cover:0,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),a[m.REPLICATOR]=J({shape:{depth:0,cover:0,grain:0},albedo:[.92,.94,.97],metal:1,rough:.12,special:2}),a[m.HEATER]=J({shape:{depth:0,cover:0,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:1.6,emitColor:[1,.42,.12]}),a})()},materials:{id:"materials",name:"v5 · Advanced materials",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:Bt([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.6,wave:.45,shell:3.3,phys:1,mats:(()=>{const a=[];return a[m.EMPTY]=yt,a[m.WALL]=J({shape:{depth:3.4,cover:1,grain:0},albedo:[.46,.48,.52],metal:1,rough:.3}),a[m.FEED]=J({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.42,special:3}),a[m.CRYSTAL]=J({shape:{depth:3.2,cover:1,grain:0},albedo:[.14,.62,.58],metal:0,rough:.03,special:1,emit:.12,emitColor:[.3,1,.85]}),a[m.MESH]=J({shape:{depth:.9,cover:1,grain:0},albedo:[.56,.46,1],metal:.7,rough:.32,special:4}),a[m.REPLICATOR]=J({shape:{depth:2.6,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.55}),a[m.HEATER]=J({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.56,.36],metal:1,rough:.36,special:5,emit:.6,emitColor:[1,.42,.12]}),a})()}};function Ps(a){const e=new Float32Array(32),t=new Float32Array(32),i=new Float32Array(24);return a.mats.forEach((s,o)=>{s&&(e.set([...s.albedo,s.metal],o*4),t.set([s.rough,s.emit,s.special,s.sss],o*4),i.set(s.emitColor,o*3))}),{A:e,B:t,E:i}}function Xa(a,e,t,i,s){const o=Math.round((t-a)*s)+1,r=Math.round((i-e)*s)+1,n=new Float32Array(o*r*2);for(let f=0;f<r;f++)for(let d=0;d<o;d++){const u=(f*o+d)*2;n[u]=a+d/(o-1)*(t-a),n[u+1]=e+f/(r-1)*(i-e)}const c=new Uint32Array((o-1)*(r-1)*6);let h=0;for(let f=0;f<r-1;f++)for(let d=0;d<o-1;d++){const u=f*o+d,v=u+1,b=u+o,g=b+1;d+f&1?(c[h++]=u,c[h++]=b,c[h++]=v,c[h++]=v,c[h++]=b,c[h++]=g):(c[h++]=u,c[h++]=b,c[h++]=g,c[h++]=u,c[h++]=g,c[h++]=v)}return{pos:n,idx:c}}class qe{constructor(){l(this,"p",[]);l(this,"n",[]);l(this,"i",[])}tri(e,t,i,s=!1,o){const r=this.p.length/3;let n,c,h;const f=t[0]-e[0],d=t[1]-e[1],u=t[2]-e[2],v=i[0]-e[0],b=i[1]-e[1],g=i[2]-e[2];n=d*g-u*b,c=u*v-f*g,h=f*b-d*v;const p=Math.hypot(n,c,h)||1;n/=p,c/=p,h/=p;for(const y of[e,t,i])if(this.p.push(y[0],y[1],y[2]),s&&o){const E=y[0]-o[0],M=y[1]-o[1],_=y[2]-o[2],R=Math.hypot(E,M,_)||1;this.n.push(E/R,M/R,_/R)}else this.n.push(n,c,h);this.i.push(r,r+1,r+2)}build(){return{pos:new Float32Array(this.p),nrm:new Float32Array(this.n),idx:new Uint16Array(this.i)}}}function Wa(a){const e=(1+Math.sqrt(5))/2;let t=[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]].map(s=>{const o=Math.hypot(s[0],s[1],s[2]);return[s[0]/o,s[1]/o,s[2]/o]}),i=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let s=0;s<a;s++){const o=new Map,r=(c,h)=>{const f=c<h?`${c}_${h}`:`${h}_${c}`,d=o.get(f);if(d!==void 0)return d;const u=[(t[c][0]+t[h][0])/2,(t[c][1]+t[h][1])/2,(t[c][2]+t[h][2])/2],v=Math.hypot(u[0],u[1],u[2]);return t.push([u[0]/v,u[1]/v,u[2]/v]),o.set(f,t.length-1),t.length-1},n=[];for(const[c,h,f]of i){const d=r(c,h),u=r(h,f),v=r(f,c);n.push([c,d,v],[h,u,d],[f,v,u],[d,u,v])}i=n,t=t.slice()}return{v:t,f:i}}function Kt(a,e,t,i){const{v:s,f:o}=Wa(i);for(const[r,n,c]of o){const h=[r,n,c].map(d=>[e[0]+s[d][0]*t[0],e[1]+s[d][1]*t[1],e[2]+s[d][2]*t[2]]),f=a.p.length/3;for(let d=0;d<3;d++){const u=[r,n,c][d];a.p.push(h[d][0],h[d][1],h[d][2]);const v=s[u][0]/t[0],b=s[u][1]/t[1],g=s[u][2]/t[2],p=Math.hypot(v,b,g);a.n.push(v/p,b/p,g/p)}a.i.push(f,f+1,f+2)}}function Qt(a,e,t,i,s,o,r,n){const c=s/2,h=o/2,f=[];for(const d of[-1,1])for(const u of[-1,1])for(const v of[0,1]){const b=e+d*c,g=t+u*h,p=i+v*r;f.push([b-d*n,g,p],[b,g-u*n,p],[b,g,p-(v?1:-1)*n])}It(a,f)}function Us(a,e,t,i,s,o){const r=[];for(const n of[-1,1])for(const c of[-1,1])for(const h of[0,1])r.push([a+n*i/2,e+c*s/2,t+h*o]);return r}let _t=!1;function It(a,e){const t=e.length,i=[0,0,0];for(const n of e)i[0]+=n[0]/t,i[1]+=n[1]/t,i[2]+=n[2]/t;const s=[];for(let n=0;n<t;n++)for(let c=n+1;c<t;c++)for(let h=c+1;h<t;h++){const f=e[n],d=e[c],u=e[h],v=d[0]-f[0],b=d[1]-f[1],g=d[2]-f[2],p=u[0]-f[0],y=u[1]-f[1],E=u[2]-f[2];let M=b*E-g*y,_=g*p-v*E,R=v*y-b*p;const S=Math.hypot(M,_,R);if(S<1e-9)continue;M/=S,_/=S,R/=S;let L=0,w=0;for(let T=0;T<t;T++){const D=(e[T][0]-f[0])*M+(e[T][1]-f[1])*_+(e[T][2]-f[2])*R;if(D>1e-6?L++:D<-1e-6&&w++,L&&w)break}if(L&&w)continue;const A=(i[0]-f[0])*M+(i[1]-f[1])*_+(i[2]-f[2])*R,x=_t&&A>0?-1:1,k=`${Math.round(M*x*1e4)},${Math.round(_*x*1e4)},${Math.round(R*x*1e4)}`;s.push([n,c,h,_t?0:A>0?1:0,0]),s[s.length-1].key=k}const o=new Map,r=new Map;for(const n of s){const c=n.key,h=o.get(c)??new Set;h.add(n[0]),h.add(n[1]),h.add(n[2]),o.set(c,h),r.set(c,n[3])}for(const[n,c]of o){const[h,f,d]=n.split(",").map(L=>Number(L)/1e4);let u=[h,f,d];r.get(n)&&(u=[-h,-f,-d]);const v=[...c],b=[0,0,0];for(const L of v)b[0]+=e[L][0]/v.length,b[1]+=e[L][1]/v.length,b[2]+=e[L][2]/v.length;const g=Math.abs(u[0])<.9?[1,0,0]:[0,1,0];let p=u[1]*g[2]-u[2]*g[1],y=u[2]*g[0]-u[0]*g[2],E=u[0]*g[1]-u[1]*g[0];const M=Math.hypot(p,y,E);p/=M,y/=M,E/=M;const _=u[1]*E-u[2]*y,R=u[2]*p-u[0]*E,S=u[0]*y-u[1]*p;v.sort((L,w)=>{const A=e[L],x=e[w],k=Math.atan2((A[0]-b[0])*_+(A[1]-b[1])*R+(A[2]-b[2])*S,(A[0]-b[0])*p+(A[1]-b[1])*y+(A[2]-b[2])*E),T=Math.atan2((x[0]-b[0])*_+(x[1]-b[1])*R+(x[2]-b[2])*S,(x[0]-b[0])*p+(x[1]-b[1])*y+(x[2]-b[2])*E);return k-T});for(let L=1;L+1<v.length;L++){const w=e[v[0]],A=e[v[L]],x=e[v[L+1]],k=a.p.length/3;a.p.push(...w,...A,...x),a.n.push(...u,...u,...u);const T=(A[1]-w[1])*(x[2]-w[2])-(A[2]-w[2])*(x[1]-w[1]),D=(A[2]-w[2])*(x[0]-w[0])-(A[0]-w[0])*(x[2]-w[2]),F=(A[0]-w[0])*(x[1]-w[1])-(A[1]-w[1])*(x[0]-w[0]);T*u[0]+D*u[1]+F*u[2]>=0?a.i.push(k,k+1,k+2):a.i.push(k,k+2,k+1)}}}function ja(a){const e=Array.from(a.pos),t=Array.from(a.nrm),i=Array.from(a.idx),s=a.pos.length/3;let o=0,r=0,n=0;for(let c=0;c<s;c++)o+=a.pos[c*3]/s,r+=a.pos[c*3+1]/s,n+=a.pos[c*3+2]/s;for(let c=0;c<i.length;c+=3){const h=i[c],f=i[c+1],d=i[c+2],u=h*3,v=f*3,b=d*3,g=a.pos,p=g[v]-g[u],y=g[v+1]-g[u+1],E=g[v+2]-g[u+2],M=g[b]-g[u],_=g[b+1]-g[u+1],R=g[b+2]-g[u+2],S=y*R-E*_,L=E*M-p*R,w=p*_-y*M,A=(g[u]+g[v]+g[b])/3-o,x=(g[u+1]+g[v+1]+g[b+1])/3-r,k=(g[u+2]+g[v+2]+g[b+2])/3-n;if(S*A+L*x+w*k>=0)continue;const T=[h,d,f];for(let D=0;D<3;D++){const F=T[D]*3;i[c+D]=e.length/3,e.push(a.pos[F],a.pos[F+1],a.pos[F+2]),t.push(-a.nrm[F],-a.nrm[F+1],-a.nrm[F+2])}}if(e.length/3>65535)throw new Error("orientOutward: too many vertices");return{pos:new Float32Array(e),nrm:new Float32Array(t),idx:new Uint16Array(i)}}const Is=[!0,!0,!1,!1,!1,!1,!1,!1],Ka=[!0,!0,!0,!1,!0,!0,!0,!0];function Vs(a=!1){const e=_t;_t=a;try{return Qa()}finally{_t=e}}function Qa(){const a=[];{const e=new qe;Kt(e,[0,0,.4],[.42,.42,.36],1),a.push(e.build())}{const e=new qe,t=[];for(let i=0;i<6;i++){const s=i/6*Math.PI*2;t.push([Math.cos(s)*.48,Math.sin(s)*.48,.62])}It(e,[...t,[0,0,1.55],[0,0,.05]]),a.push(e.build())}{const e=new qe;Qt(e,0,0,.35,.5,.5,.5,.1),a.push(e.build())}{const e=new qe;Kt(e,[0,0,.42],[.46,.34,.32],1),Kt(e,[.22,0,.62],[.15,.15,.12],1),a.push(e.build())}{const e=new qe;Qt(e,0,0,0,.94,.94,.9,.16),a.push(e.build())}{const e=new qe;Qt(e,.5,0,.5,1,.16,.16,.04),a.push(e.build())}{const e=new qe;It(e,Us(0,0,.35,.5,.5,.5)),a.push(e.build())}{const e=new qe;It(e,Us(.5,0,.5,1,.16,.16)),a.push(e.build())}return a}const rt=8;class Os{constructor(e){l(this,"x");l(this,"y");l(this,"z");l(this,"vx");l(this,"vy");l(this,"vz");l(this,"life");l(this,"max");l(this,"size");l(this,"r");l(this,"g");l(this,"b");l(this,"tx");l(this,"ty");l(this,"kind");l(this,"gs");l(this,"out");l(this,"count",0);l(this,"cap");this.capacity=e;const t=()=>new Float32Array(e);this.x=t(),this.y=t(),this.z=t(),this.vx=t(),this.vy=t(),this.vz=t(),this.life=t(),this.max=t(),this.size=t(),this.r=t(),this.g=t(),this.b=t(),this.tx=t(),this.ty=t(),this.kind=new Uint8Array(e),this.gs=t(),this.out=new Float32Array(e*rt),this.cap=e}spawn(e,t,i,s,o,r,n,c,h,f,d,u=NaN,v=NaN,b=0,g=1){if(this.count>=this.cap)return;const p=this.count++;this.kind[p]=b,this.gs[p]=g,this.x[p]=e,this.y[p]=t,this.z[p]=i,this.vx[p]=s,this.vy[p]=o,this.vz[p]=r,this.life[p]=this.max[p]=n,this.size[p]=c,this.r[p]=h,this.g[p]=f,this.b[p]=d,this.tx[p]=u,this.ty[p]=v}step(e,t,i,s,o){let r=0;const n=Math.exp(-o*e);for(;r<this.count;){if(this.life[r]-=e,this.life[r]<=0){this.kill(r);continue}if(this.tx[r]===this.tx[r]){const c=1-Math.exp(-e*9);this.x[r]+=(this.tx[r]-this.x[r])*c,this.y[r]+=(this.ty[r]-this.y[r])*c,this.z[r]+=(.9-this.z[r])*c}else{const c=s*this.gs[r];this.vx[r]=this.vx[r]*n+t*c*e,this.vy[r]=this.vy[r]*n+i*c*e,this.vz[r]=this.vz[r]*n-c*.6*e,this.x[r]+=this.vx[r]*e,this.y[r]+=this.vy[r]*e,this.z[r]+=this.vz[r]*e,this.z[r]<.15&&(this.z[r]=.15,this.vz[r]=Math.abs(this.vz[r])*.35,this.vx[r]*=.6,this.vy[r]*=.6)}r++}return this.count}kill(e){const t=--this.count;e!==t&&(this.x[e]=this.x[t],this.y[e]=this.y[t],this.z[e]=this.z[t],this.vx[e]=this.vx[t],this.vy[e]=this.vy[t],this.vz[e]=this.vz[t],this.life[e]=this.life[t],this.max[e]=this.max[t],this.size[e]=this.size[t],this.r[e]=this.r[t],this.g[e]=this.g[t],this.b[e]=this.b[t],this.tx[e]=this.tx[t],this.ty[e]=this.ty[t],this.kind[e]=this.kind[t],this.gs[e]=this.gs[t])}pack(e){const t=this.out;for(let i=0;i<this.count;i++){const s=this.life[i]/this.max[i],o=i*rt;t[o]=this.x[i],t[o+1]=this.y[i],t[o+2]=this.z[i],t[o+3]=this.size[i]*(e?.4+.6*s:1),t[o+4]=this.r[i],t[o+5]=this.g[i],t[o+6]=this.b[i],t[o+7]=this.kind[i]+Math.min(.999,s*2.5)}return this.count}clear(){this.count=0}}const ls={k:0,c:0,damp:.5,sag:0,burst:0,pull:0,crack:0},De=[];De[m.EMPTY]=ls;De[m.WALL]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};De[m.HEATER]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};De[m.FEED]={k:70,c:50,damp:.86,sag:2,burst:10,pull:4,crack:0};De[m.CRYSTAL]={k:420,c:260,damp:.9,sag:0,burst:16,pull:8,crack:18};De[m.MESH]={k:170,c:190,damp:.93,sag:1,burst:12,pull:10,crack:7};De[m.REPLICATOR]={k:42,c:120,damp:.965,sag:7,burst:9,pull:7,crack:0};const di=new Float32Array(8),mi=new Float32Array(8),pi=new Float32Array(8),vi=new Float32Array(8),bi=new Float32Array(8);for(let a=0;a<8;a++){const e=De[a]??ls;di[a]=e.k,mi[a]=e.c,pi[a]=e.damp,vi[a]=e.sag,bi[a]=a===m.CRYSTAL?1.6:a===m.MESH?1.2:a===m.REPLICATOR?.7:1}const zs=32896,He=1.3,Ge=1/60,Zt=160,Nt=64;class Za{constructor(e,t){l(this,"n");l(this,"phys");l(this,"phys32");l(this,"flow");l(this,"ux");l(this,"uy");l(this,"vx");l(this,"vy");l(this,"dmg");l(this,"energy");l(this,"tFast");l(this,"tSlow");l(this,"front");l(this,"heal");l(this,"melt");l(this,"scratch");l(this,"walkers",[]);l(this,"acc",0);l(this,"lastTouch",{x:0,y:0,on:!1});l(this,"settled",!1);l(this,"parity",0);l(this,"debris",{count:0,x:new Float32Array(Nt),y:new Float32Array(Nt),mat:new Uint8Array(Nt)});l(this,"gain",1);l(this,"idle",!1);l(this,"rnd",2654435769);this.w=e,this.h=t;const i=this.n=e*t;this.phys=new Uint8Array(i*4),this.phys32=new Uint32Array(this.phys.buffer);for(let s=0;s<i;s++)this.phys32[s]=zs;this.flow=new Uint8Array(i*4),this.ux=new Float32Array(i),this.uy=new Float32Array(i),this.vx=new Float32Array(i),this.vy=new Float32Array(i),this.dmg=new Float32Array(i),this.energy=new Float32Array(i),this.tFast=new Float32Array(i),this.tSlow=new Float32Array(i),this.front=new Float32Array(i),this.heal=new Float32Array(i),this.melt=new Float32Array(i),this.scratch=new Float32Array(i)}rand(){let e=this.rnd;return e^=e<<13,e^=e>>>17,e^=e<<5,this.rnd=e>>>0,this.rnd/4294967296}reset(e){this.ux.fill(0),this.uy.fill(0),this.vx.fill(0),this.vy.fill(0),this.dmg.fill(0),this.front.fill(0),this.heal.fill(0),this.melt.fill(0),this.walkers.length=0,this.acc=0;const t=e.temp,i=e.energy,s=e.type;for(let o=0;o<this.n;o++)this.tFast[o]=this.tSlow[o]=t[o],this.energy[o]=s[o]===m.MESH||s[o]===m.REPLICATOR?i[o]/255:0;this.settled=!1}update(e,t,i,s,o){s&&this.reset(e);const r=this.n,n=this.w,c=this.h,h=t.presence,f=t.visMat,d=this.ux,u=this.uy,v=this.vx,b=this.vy,g=Math.min(Math.max(i,0),100)/1e3,p=this.gain;this.debris.count=0;const y=t.events;if(!s){const W=Math.min(y.count,220);for(let $=0;$<W;$++){const I=y.count<=W?$:Math.floor($*y.count/W),V=y.x[I],Y=y.y[I],B=y.mat[I],z=De[B]??ls,te=y.kind[I]===Ot,j=(te?z.burst:-z.pull)*p;if(j!==0)for(let de=-2;de<=2;de++)for(let re=-2;re<=2;re++){if(!re&&!de)continue;const ce=V+re,he=Y+de;if(ce<1||he<1||ce>=n-1||he>=c-1)continue;const Z=Math.hypot(re,de);if(Z>2.3)continue;const me=he*n+ce,be=j/Z*(1-Z/3);v[me]+=re/Z*be,b[me]+=de/Z*be}const ne=Y*n+V;te?(z.crack>0&&this.walkers.length<Zt&&this.rand()<(B===m.CRYSTAL?.35:.2)&&this.startCrack(V,Y,B),this.dmg[ne]=Math.max(this.dmg[ne],.8)):y.kind[I]===cs&&(this.heal[ne]=1)}}this.stepCracks(t);const E=e.temp,M=e.energy,_=e.type,R=g*2,S=1-Math.exp(-R/.12),L=1-Math.exp(-R/.9),w=1-Math.exp(-R/.25),A=1-Math.exp(-R/.35),x=Math.exp(-R/2.4),k=Math.exp(-R/1.6),T=Math.exp(-R/.8),D=Math.exp(-R/.7),F=R*1.6,P=this.energy,fe=this.scratch,se=this.tFast,Me=this.tSlow,ve=this.front,Ye=this.melt,Oe=this.dmg,Q=this.heal;let Ee=0;this.parity^=1;for(let W=this.parity;W<c;W+=2){const $=(W+1)*n;for(let I=W*n;I<$;I++){const V=E[I],Y=se[I]+=(V-se[I])*S,B=Me[I]+=(V-Me[I])*L,z=(Y-B)*6;ve[I]=z>0?z>1?1:z:0;const te=_[I],j=te===m.MESH||te===m.REPLICATOR?M[I]*(1/255):0;P[I]+=(j-P[I])*w;const ne=f[I];let de=0;if(V>.5&&(ne===m.CRYSTAL||ne===m.MESH||ne===m.REPLICATOR||ne===m.FEED)){const Z=V>=.8?1:(V-.5)*3.3333333333333335;de=Z*Z*(3-2*Z)*h[I]}const re=Ye[I];if(de!==0||re!==0){const Z=re+(de-re)*A;Ye[I]=Z<.004?0:Z}let ce=Oe[I];ce>0&&(ce*=ne===m.CRYSTAL?x:ne===m.MESH?k:T,ce-=Q[I]*F,Oe[I]=ce<.01?0:ce,Ee++);const he=Q[I];he!==0&&(Q[I]=he<.01?0:he*D)}}for(let W=1;W<c-1;W++){let $=W*n+1;for(let I=1;I<n-1;I++,$++){if(h[$]<.3){fe[$]=P[$]*.9;continue}const V=P[$-1]+P[$+1]+P[$-n]+P[$+n]-4*P[$];fe[$]=P[$]+V*.12}}for(let W=1;W<c-1;W++)for(let $=1,I=W*n+1;$<n-1;$++,I++)P[I]=fe[I];const et=e.params.gx,U=e.params.gy;this.acc=Math.min(this.acc+g,Ge*2);let N=0,G=0;o.on&&this.lastTouch.on&&(N=o.x-this.lastTouch.x,G=o.y-this.lastTouch.y),this.lastTouch.on=o.on,this.lastTouch.x=o.x,this.lastTouch.y=o.y;let O=0;for(;this.acc>=Ge;){if(this.acc-=Ge,o.on){const Y=o.x,B=o.y,z=4.5,te=Math.max(1,Math.floor(Y-z)),j=Math.min(n-2,Math.ceil(Y+z)),ne=Math.max(1,Math.floor(B-z)),de=Math.min(c-2,Math.ceil(B+z));for(let re=ne;re<=de;re++)for(let ce=te;ce<=j;ce++){const he=ce+.5-Y,Z=re+.5-B,me=Math.hypot(he,Z);if(me>z)continue;const be=re*n+ce;if(h[be]<.1)continue;const ge=1-me/z,ze=150*ge*p*Ge;me>.3&&(v[be]+=he/me*ze,b[be]+=Z/me*ze),v[be]+=N*7*ge*p,b[be]+=G*7*ge*p}N=G=0}const W=30*p,$=this.melt,I=this.dmg,V=U*n+et;for(let Y=1;Y<c-1;Y++){let B=Y*n+1;for(let z=1;z<n-1;z++,B++){const te=h[B],j=f[B];if(te<.05||j===0){if(d[B]!==0||u[B]!==0){const st=d[B]*.7,Xt=u[B]*.7;d[B]=st<.002&&st>-.002?0:st,u[B]=Xt<.002&&Xt>-.002?0:Xt,v[B]=0,b[B]=0}continue}const ne=$[B],de=di[j]*(1-.8*ne),re=d[B],ce=u[B];let he=0,Z=0,me=0;h[B-1]>.05&&(he+=d[B-1],Z+=u[B-1],me++),h[B+1]>.05&&(he+=d[B+1],Z+=u[B+1],me++),h[B-n]>.05&&(he+=d[B-n],Z+=u[B-n],me++),h[B+n]>.05&&(he+=d[B+n],Z+=u[B+n],me++);const be=mi[j]*(1-.5*ne)*(1-.7*I[B]);let ge=-de*re+be*(he-me*re)-(E[B+1]-E[B-1])*W,ze=-de*ce+be*(Z-me*ce)-(E[B+n]-E[B-n])*W;const tt=(vi[j]+40*ne)*te*p;if(tt>0){const st=h[B+V]>.3?tt*.35:tt;ge+=et*st,ze+=U*st}const ut=pi[j],Ei=(v[B]+ge*Ge)*ut,wi=(b[B]+ze*Ge)*ut;v[B]=Ei,b[B]=wi}}for(let Y=0;Y<r;Y++){const B=v[Y],z=b[Y];if(B===0&&z===0){(d[Y]!==0||u[Y]!==0)&&O++;continue}let te=d[Y]+B*Ge,j=u[Y]+z*Ge;te=te>He?He:te<-He?-He:te,j=j>He?He:j<-He?-He:j,te<.002&&te>-.002&&B<.05&&B>-.05&&(te=0,v[Y]=0),j<.002&&j>-.002&&z<.05&&z>-.05&&(j=0,b[Y]=0),d[Y]=te,u[Y]=j,(te!==0||j!==0)&&O++}}const q=this.phys32,K=this.flow,ae=this.dmg,pe=this.front,H=this.heal,ue=this.melt,oe=Ee>0||this.walkers.length>0;let Se=Ee+this.walkers.length+O;for(let W=0;W<c;W++){const $=W===0||W===c-1;for(let I=0,V=W*n;I<n;I++,V++){const Y=d[V],B=u[V];let z=0;if(!$&&I>0&&I<n-1&&h[V]>.05){const he=(d[V+1]-d[V-1])*.5,Z=(u[V+n]-u[V-n])*.5,me=(d[V+n]-d[V-n]+u[V+1]-u[V-1])*.25,be=he*he+Z*Z+2*me*me;if(be>1e-6&&(z=Math.sqrt(be)*4*bi[f[V]]),oe){let ge=ae[V-1];const ze=ae[V+1],tt=ae[V-n],ut=ae[V+n];ze>ge&&(ge=ze),tt>ge&&(ge=tt),ut>ge&&(ge=ut),z+=ge*.45}z>1&&(z=1)}const te=ae[V];Y===0&&B===0&&z===0&&te===0?q[V]=zs:q[V]=128.5+Y*98&255|(128.5+B*98&255)<<8|(z*255+.5&255)<<16|(te*255+.5&255)<<24;const j=V*4,ne=P[V];K[j]=ne<=0?0:ne>=1?255:ne*255|0;const de=pe[V],re=H[V],ce=ue[V];K[j+1]=de*255|0,K[j+2]=re*255|0,K[j+3]=ce*255|0,(de>.02||re>0||ce>.02)&&Se++}}this.idle=this.settled&&Se===0,this.settled=Se===0}startCrack(e,t,i){const s=De[i];let o;i===m.CRYSTAL?o=Math.floor(this.rand()*6)*(Math.PI/3)+(this.rand()-.5)*.25:o=Math.floor(this.rand()*4)*(Math.PI/2);const r=s.crack*(.5+this.rand());this.walkers.push({x:e+.5,y:t+.5,dx:Math.cos(o),dy:Math.sin(o),mat:i,life:r,branch:i===m.CRYSTAL?2:0,grace:4}),this.walkers.length<Zt&&this.walkers.push({x:e+.5,y:t+.5,dx:-Math.cos(o),dy:-Math.sin(o),mat:i,life:r*.7,branch:0,grace:4})}stepCracks(e){const t=this.w,i=this.h,s=e.presence,o=e.visMat,r=this.walkers,n=2;for(let c=r.length-1;c>=0;c--){const h=r[c];let f=!0;for(let d=0;d<n&&f;d++){h.x+=h.dx,h.y+=h.dy;const u=(this.rand()-.5)*(h.mat===m.CRYSTAL?.12:.05),v=h.dx-h.dy*u,b=h.dy+h.dx*u,g=Math.hypot(v,b);h.dx=v/g,h.dy=b/g;const p=h.x|0,y=h.y|0;if(p<1||y<1||p>=t-1||y>=i-1){f=!1;break}const E=y*t+p;if(o[E]!==h.mat||s[E]<.3){if(h.grace>0){h.grace--,this.dmg[E]=Math.max(this.dmg[E],.9);continue}f=!1;break}h.grace=2,this.dmg[E]=1;const M=-h.dy,_=h.dx,R=(h.mat===m.CRYSTAL?14:9)*this.gain;for(let L=-1;L<=1;L+=2)for(let w=1;w<=2;w++){const A=Math.round(h.x+M*L*w-.5),x=Math.round(h.y+_*L*w-.5);if(A<1||x<1||A>=t-1||x>=i-1)continue;const k=x*t+A;this.vx[k]+=M*L*R/w,this.vy[k]+=_*L*R/w}const S=this.debris;if(S.count<Nt&&this.rand()<.22){const L=S.count++;S.x[L]=h.x,S.y[L]=h.y,S.mat[L]=h.mat}if(--h.life<=0){f=!1;break}if(h.branch>0&&this.rand()<.12&&r.length<Zt){h.branch--;const L=(this.rand()<.5?1:-1)*(Math.PI/3),w=Math.cos(L),A=Math.sin(L);r.push({x:h.x,y:h.y,dx:h.dx*w-h.dy*A,dy:h.dx*A+h.dy*w,mat:h.mat,life:h.life*.6,branch:0,grace:0})}}f||(r[c]=r[r.length-1],r.pop())}}}const le=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,ft=`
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
`,Gt=`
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
`,St=`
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
`,Ja=`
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
`,eo=`${le}
uniform vec3 u_lightCol;
uniform mat3 u_key8;
uniform mat3 u_rim8;
uniform vec4 u_fx8;
uniform int u_face;
uniform float u_rough;
uniform float u_size;
out vec4 o;
${Ja}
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
}`,to=`${le}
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
}`,so=`${le}
out vec4 o;
void main() {
  vec2 c = vec2(ivec2(gl_FragCoord.xy) - 16);
  o = vec4(fract(sin(dot(c, vec2(41.3, 289.1))) * 43758.5), fract(sin(dot(c, vec2(17.7, 93.9))) * 24634.6), 0.0, 1.0);
}`,io=`${le}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,gi=`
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
`,ao=`
float shellAt(vec2 g) {
  g = wp(g);
  float c = textureLod(u_cls, g / u_grid, 1.1).r;
  float s = smoothstep(0.18, 0.62, c);
  float breathe = 1.0 + 0.05 * sin(u_time * 1.6 + g.x * 0.37 + g.y * 0.23);
  return u_shell * s * (0.55 + 0.45 * s) * breathe * inside(g);
}
`;function oo(a){return`${le}#define STYLE ${a}
#define CACHE_PASS 1
${ft}
${gi}
#define heightLin shadowH
${Gt}
#undef heightLin
${ao}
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
}`}const Yt=`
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
`;function ro(a,e){return`${le}#define STYLE ${a}
${e?"#define CACHE 1":""}
${ft}
${Yt}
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
}`}function no(a,e,t){return`${le}#define STYLE ${a}
${e?"#define DIRECT 1":""}
${t?"#define CACHE 1":""}
${ft}
${Yt}
${gi}
#define heightLin shadowH
${Gt}
#undef heightLin
${St}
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
}`}const co=`${le}#define STYLE 3
${ft}
${Yt}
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
}`,lo=`${le}#define STYLE 3
${ft}
${Yt}
${Gt}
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
}`,ho=`
uniform sampler2D u_occ;
float shadowH(vec2 g, float lod) {
  float o = textureLod(u_occ, g / u_grid, lod).r;
  return max(heightLin(g, lod), smoothstep(0.15, 0.7, o) * 1.15 * inside(g));
}
#define heightLin shadowH
${Gt}
#undef heightLin
`,fo=`${le}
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
}`,uo=`${le}
${ft}
${ho}
${St}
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
}`,qs=`${le}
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
}`,mo=`${le}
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
}`,po=`${le}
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
${St}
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
}`,vo=`${le}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 1.0, 1.0); }`,We=`${le}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,Hs=`${le}
uniform int u_style;
uniform int u_direct;
in vec2 v_uv;
out vec4 o;
${St}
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
}`,bo=`${le}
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
}`,go=`${le}
uniform sampler2D u_src;
uniform vec2 u_dir;
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = texture(u_src, v_uv).rgb * 0.227;
  c += (texture(u_src, v_uv + u_dir * 1.385).rgb + texture(u_src, v_uv - u_dir * 1.385).rgb) * 0.316;
  c += (texture(u_src, v_uv + u_dir * 3.231).rgb + texture(u_src, v_uv - u_dir * 3.231).rgb) * 0.07;
  o = vec4(c, 1.0);
}`,xo=`${le}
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
${St}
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
}`,zt=[{name:"Low",pixelRatio:1,density:1,shadowSteps:5,bloom:!1,detail:0,shards:250,sparks:300,cache:2},{name:"Medium",pixelRatio:1.6,density:2,shadowSteps:7,bloom:!0,detail:.6,shards:600,sparks:700,cache:3},{name:"High",pixelRatio:2,density:2,shadowSteps:9,bloom:!0,detail:1,shards:1e3,sparks:1200,cache:4},{name:"Ultra",pixelRatio:0,density:3,shadowSteps:11,bloom:!0,detail:1,shards:1600,sparks:2e3,cache:5}],ye={env:1,tone:2,bloom:4,plate:8,coat:16,fire:32,haze:64,agx:128,gem:256,mat:512,bounce:1024};function yo(a){if(!a)return"";let e=`#define V8 1
#define FX8_U 1
uniform vec4 u_fx8;
uniform vec4 u_fx8b;
uniform int u_dbg8;
`;for(const[t,i]of Object.entries(ye))a&i&&(e+=`#define V8_${t.toUpperCase()} 1
`);return e}function Gs(a){const e=o=>{const r=Math.hypot(o[0],o[1],o[2]);return o.map(n=>n/r)},t=(o,r)=>[o[1]*r[2]-o[2]*r[1],o[2]*r[0]-o[0]*r[2],o[0]*r[1]-o[1]*r[0]],i=o=>{const r=e(t(o,[0,0,1]));return new Float32Array([...o,...r,...t(r,o)])},s=e([a[0],a[1],a[2]+.18]);return{key:i(s),rim:i(e([-s[0],-s[1],.35]))}}const ee=8,je=16,Ys=.6,Pt=36,$s=[-1,-1,0,1,2,3,4];function Eo(a){let e=a*2654435761>>>0;return e^=e>>>15,e=Math.imul(e,2246822519)>>>0,e^=e>>>13,(e>>>8)/16777216}class wo{constructor(e,t,i,s,o="materials"){l(this,"kind","engine");l(this,"view");l(this,"heatView",!1);l(this,"fieldF");l(this,"fieldHalf",!0);l(this,"lost",!1);l(this,"onLost",null);l(this,"onRestored",null);l(this,"style");l(this,"gl");l(this,"hdr",!1);l(this,"direct",!1);l(this,"vs");l(this,"occ");l(this,"levelApplied",-1);l(this,"cachePer",-1);l(this,"b2aCarry");l(this,"b2aParity",0);l(this,"time",0);l(this,"touch",{x:0,y:0,s:0,on:!1});l(this,"shards");l(this,"sparks");l(this,"frameMs",0);l(this,"uploadMs",0);l(this,"drawCalls",0);l(this,"tris",0);l(this,"instCount",0);l(this,"restores",0);l(this,"profile",!1);l(this,"phases",{});l(this,"phaseSum",null);l(this,"phaseFrames",0);l(this,"syncPx",new Uint8Array(4));l(this,"dbgUpBytes",0);l(this,"dbgPhysUp",!1);l(this,"gpuT",null);l(this,"skip",new Set);l(this,"syncFb",null);l(this,"P",{});l(this,"texField");l(this,"texAttr");l(this,"texOcc");l(this,"texCls");l(this,"texDyn");l(this,"texPhys");l(this,"texFlow");l(this,"dyn6");l(this,"dynamics",!0);l(this,"dynBuilt",!1);l(this,"physZero",!0);l(this,"physMs",0);l(this,"cache",null);l(this,"useCache",!1);l(this,"cacheEnabled",!0);l(this,"v7",!0);l(this,"v7Built",!1);l(this,"v7Shader",!1);l(this,"progSets",new Map);l(this,"cacheValid",!1);l(this,"texValid",!1);l(this,"tilesX");l(this,"tilesY");l(this,"tileChg");l(this,"tileDirty");l(this,"prev7");l(this,"prevTouch",{x:0,y:0,s:0});l(this,"cacheShare",1);l(this,"uploadsSkipped",0);l(this,"off7",new Set);l(this,"fx8",0);l(this,"fx8Built",0);l(this,"s8",new Float32Array([1,1,1,.7,1,1,1,1]));l(this,"s8shed",new Float32Array(4));l(this,"dbg8",0);l(this,"env8Tex",null);l(this,"env8Fb",null);l(this,"env8Prog",null);l(this,"bnc8Tex",null);l(this,"cell8Tex",null);l(this,"bnc8Fb",null);l(this,"bnc8Prog",null);l(this,"bnc8Dirty",!0);l(this,"bake8Always",!1);l(this,"bnc8Bakes",0);l(this,"bnc8Res",4);l(this,"forceDensity");l(this,"meshPer8",0);l(this,"env8Key","");l(this,"why7",{field:0,cls:0,dyn:0,phys:0,occ:0,shell:0,touch:0,full:0,tiles:0,b2a:0,ebr:0});l(this,"ebrScale",.8);l(this,"ebrIn",2);l(this,"ebrOut",45);l(this,"ebrArmed",!1);l(this,"ebrBusyN",0);l(this,"ebrMisses",[]);l(this,"ebrBusyRun",0);l(this,"ebrCalmRun",0);l(this,"ebrOn",!1);l(this,"sceneFrac",1);l(this,"quad");l(this,"relief",new Map);l(this,"micro",[]);l(this,"micro8",[]);l(this,"instBuf");l(this,"instF32");l(this,"instU8");l(this,"instAB");l(this,"kindCount",new Int32Array(6));l(this,"kindOff",new Int32Array(6));l(this,"partVao");l(this,"partBuf");l(this,"scene",null);l(this,"bloomA",[]);l(this,"bloomB",[]);l(this,"mats");l(this,"cell8Bakes",0);this.canvas=e,this.gw=t,this.gh=i,this.quality=s,this.view=new Ya(t,i),this.style=Ns[o],this.mats=Ps(this.style),this.vs=new $a(t,i),this.dyn6=new Za(t,i),this.fieldF=new Float32Array(t*i*4),this.applyStyleShapes(),this.occ=new Uint8Array(t*i),this.tilesX=Math.ceil((t+ee*2)/je),this.tilesY=Math.ceil((i+ee*2)/je),this.tileChg=new Uint8Array(this.tilesX*this.tilesY),this.tileDirty=new Uint8Array(this.tilesX*this.tilesY),this.b2aCarry=new Uint8Array(this.tilesX*this.tilesY),this.prev7={field:new Uint8Array(t*i*4),attr:new Uint8Array(t*i*4),cls:new Uint8Array(t*i*4),dyn:new Float32Array(t*i*2),phys:new Uint8Array(t*i*4),flow:new Uint8Array(t*i*4),occ:new Uint8Array(t*i)};const r=t*i*3;this.instAB=new ArrayBuffer(r*20),this.instF32=new Float32Array(this.instAB),this.instU8=new Uint8Array(this.instAB),this.shards=new Os(1600),this.sparks=new Os(2e3);const n=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!n)throw new Error("WebGL 2 unavailable");this.initGL(n),e.addEventListener("webglcontextlost",c=>{c.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(n),this.lost=!1,this.restores++,this.levelApplied=-1,this.onRestored?.()}catch(c){console.warn("engine rebuild failed",c)}})}mark(e,t){if(this.gpuT&&this.gpuT.lap(e),!this.profile)return t;const i=this.gl;if(!this.syncFb){const r=i.createTexture();i.bindTexture(i.TEXTURE_2D,r),i.texImage2D(i.TEXTURE_2D,0,i.RGBA8,1,1,0,i.RGBA,i.UNSIGNED_BYTE,null),this.syncFb=i.createFramebuffer(),i.bindFramebuffer(i.FRAMEBUFFER,this.syncFb),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,r,0)}const s=i.getParameter(i.FRAMEBUFFER_BINDING);i.bindFramebuffer(i.FRAMEBUFFER,this.syncFb),i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,this.syncPx),i.bindFramebuffer(i.FRAMEBUFFER,s);const o=performance.now();return this.phases[e]=(this.phases[e]??0)*.8+(o-t)*.2,this.phaseSum&&(this.phaseSum[e]=(this.phaseSum[e]??0)+(o-t),e==="pre"&&this.phaseFrames++),o}setFx8(e){this.gl.uniform4fv(e.u_fx8,this.s8.subarray(0,4)),e.u_dbg8&&this.gl.uniform1i(e.u_dbg8,this.dbg8),this.shed8?(this.s8shed.set(this.s8.subarray(4,8)),this.s8shed[2]=0,this.s8shed[3]=0,this.gl.uniform4fv(e.u_fx8b,this.s8shed)):this.gl.uniform4fv(e.u_fx8b,this.s8.subarray(4,8))}get shed8(){return this.ebrOn&&!this.off7.has("shed8")&&(this.fx8&(ye.mat|ye.bounce))!==0}applyStyleShapes(){this.vs.shapes=this.style.mats.map(e=>e?e.shape:{depth:0,cover:0,grain:0}),this.vs.maxDepth=this.style.maxDepth,this.vs.waveGain=this.style.wave??0}setStyle(e){this.style.id!==e&&(this.style=Ns[e],this.mats=Ps(this.style),this.applyStyleShapes(),this.vs.lastTick=-1,this.buildPrograms())}initGL(e){this.gl=e,this.relief.clear(),this.progSets.clear();const t=e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float");this.hdr=!!t,this.direct=!this.hdr,this.buildPrograms();const i=(n,c,h,f,d,u,v=e.UNSIGNED_BYTE)=>{const b=e.createTexture();return e.bindTexture(e.TEXTURE_2D,b),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,d?u?e.LINEAR_MIPMAP_LINEAR:e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,d?e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,h,n,c,0,f,v,null),u&&e.generateMipmap(e.TEXTURE_2D),b};e.pixelStorei(e.UNPACK_ALIGNMENT,1),this.fieldHalf=this.hdr,this.texField=this.fieldHalf?i(this.gw,this.gh,e.RGBA16F,e.RGBA,!0,!0,e.FLOAT):i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texAttr=i(this.gw,this.gh,e.RGBA8,e.RGBA,!1,!1),this.texOcc=i(this.gw,this.gh,e.R8,e.RED,!0,!0),this.texCls=i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texDyn=i(this.gw,this.gh,e.RG16F,e.RG,!0,!1,e.FLOAT),this.texPhys=i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.texFlow=i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.physZero=!1,this.cache=null,this.texValid=!1,this.cacheValid=!1,this.quad=e.createVertexArray(),e.bindVertexArray(this.quad);const s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.instBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.bufferData(e.ARRAY_BUFFER,this.instAB.byteLength,e.DYNAMIC_DRAW);const o=n=>{const c=e.createVertexArray();e.bindVertexArray(c);const h=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferData(e.ARRAY_BUFFER,n.pos,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);const f=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,n.nrm,e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,0,0);const d=e.createBuffer();return e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,d),e.bufferData(e.ELEMENT_ARRAY_BUFFER,n.idx,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.enableVertexAttribArray(2),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribDivisor(3,1),{vao:c,count:n.idx.length}};this.micro=Vs().map((n,c)=>Is[c]?ja(n):n).map(o),this.micro8=Vs(!0).map(o),this.partVao=e.createVertexArray(),e.bindVertexArray(this.partVao);const r=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.partBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.partBuf),e.bufferData(e.ARRAY_BUFFER,2e3*rt*4,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,rt*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,rt*4,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null),this.scene=null,this.syncFb=null,this.env8Tex=null,this.env8Fb=null,this.env8Prog=null,this.env8Key="",this.bnc8Tex=null,this.bnc8Fb=null,this.bnc8Prog=null,this.bnc8Dirty=!0,this.cell8Tex=null,this.bloomA=[],this.bloomB=[]}get physOn(){return this.dynamics&&(this.style.phys??0)>0}buildPrograms(){const e=this.gl,t=Bs[this.style.id],i=this.useCache,s=this.physOn;this.dynBuilt=s,this.v7Built=this.v7,this.v7Shader=this.v7&&!this.off7.has("shader"),this.fx8Built=this.fx8,this.cacheValid=!1,this.texValid=!1;const o=(s?`#define DYN 1
`:"")+(this.v7Shader?`#define V7 1
`:"")+yo(this.fx8)+(this.fx8&&this.hdr&&!this.off7.has("cell8")?`#define CELL8 1
`:""),r=h=>o?h.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+o):h,n=`${t}|${i}|${this.direct}|${o}`,c=this.progSets.get(n);if(c){this.P=c;return}if(this.progSets.size>=4){const[h,f]=this.progSets.entries().next().value;if(this.progSets.delete(h),f!==this.P)for(const d of Object.values(f))e.deleteProgram(d.prog)}this.P={surface:X(e,r(ro(t,i)),r(no(t,this.direct,i)),"surface"),cache:X(e,io,r(oo(t)),"cache"),...i&&t===3?{shell:X(e,r(co),r(lo),"shell")}:{},nano:X(e,r(fo),r(uo),"nano"),spark:X(e,qs,r(mo),"spark"),shard:X(e,qs,r(po),"shard"),bg:X(e,We,r(Hs),"bg"),bgFar:X(e,vo,r(Hs),"bg-far"),bright:X(e,We,r(bo),"bright"),blur:X(e,We,r(go),"blur"),comp:X(e,We,r(xo),"composite")},this.progSets.set(n,this.P)}reliefMesh(e){const t=this.relief.get(e);if(t)return t;const i=this.gl,s=Xa(-ee,-ee,this.gw+ee,this.gh+ee,e),o=i.createVertexArray();i.bindVertexArray(o);const r=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,r),i.bufferData(i.ARRAY_BUFFER,s.pos,i.STATIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,0,0);const n=i.createBuffer();i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,n),i.bufferData(i.ELEMENT_ARRAY_BUFFER,s.idx,i.STATIC_DRAW),i.bindVertexArray(null);const c={vao:o,count:s.idx.length,type:i.UNSIGNED_INT};return this.relief.set(e,c),c}get level(){return zt[this.quality.level]}resize(e,t,i,s=0,o=0,r=0,n=0){this.view.layout(e,t,i,s,o,r,n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}freeT(e){if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.tex),e.depth&&t.deleteRenderbuffer(e.depth)}makeT(e,t,i){const s=this.gl,o=s.createTexture();s.bindTexture(s.TEXTURE_2D,o),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texImage2D(s.TEXTURE_2D,0,s.RGBA16F,e,t,0,s.RGBA,s.HALF_FLOAT,null);const r=s.createFramebuffer();s.bindFramebuffer(s.FRAMEBUFFER,r),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,o,0);let n=null;i&&(n=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,n),s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_COMPONENT24,e,t),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,n));const c=s.checkFramebufferStatus(s.FRAMEBUFFER)===s.FRAMEBUFFER_COMPLETE;s.bindFramebuffer(s.FRAMEBUFFER,null);const h={fb:r,tex:o,depth:n,w:e,h:t};return c?h:(this.freeT(h),null)}applyQuality(){const e=this.quality.level,t=this.v7?this.quality.scale:1,i=e+t*16;if(i===this.levelApplied)return;this.levelApplied=i;const s=zt[e],o=this.view,r=(s.pixelRatio===0?o.dpr:Math.min(o.dpr,s.pixelRatio))*t,n=Math.max(1,Math.round(o.cssW*r)),c=Math.max(1,Math.round(o.cssH*r));if((this.canvas.width!==n||this.canvas.height!==c)&&(this.canvas.width=n,this.canvas.height=c),this.freeT(this.scene),this.bloomA.forEach(f=>this.freeT(f)),this.bloomB.forEach(f=>this.freeT(f)),this.scene=null,this.bloomA=[],this.bloomB=[],this.hdr)if(this.scene=this.makeT(n,c,!0),!this.scene)this.hdr=!1,this.direct=!0,this.buildPrograms();else for(const f of[2,4,8]){const d=this.makeT(Math.max(1,Math.round(n/f)),Math.max(1,Math.round(c/f)),!1),u=this.makeT(Math.max(1,Math.round(n/f)),Math.max(1,Math.round(c/f)),!1);d&&u&&(this.bloomA.push(d),this.bloomB.push(u))}this.v7&&this.cache!==null&&this.cachePer===s.cache&&this.useCache===(this.hdr&&this.cacheEnabled)||this.buildCache(s.cache),this.cachePer=s.cache,this.shards.cap=Math.min(this.shards.capacity,s.shards),this.sparks.cap=Math.min(this.sparks.capacity,s.sparks)}freeCache(){const e=this.cache;if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.a),t.deleteTexture(e.b),this.cache=null}buildCache(e){const t=this.gl;this.freeCache();let i=this.hdr&&this.cacheEnabled;if(i){const s=(this.gw+ee*2)*e+1,o=(this.gh+ee*2)*e+1,r=()=>{const f=t.createTexture();return t.bindTexture(t.TEXTURE_2D,f),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,s,o,0,t.RGBA,t.HALF_FLOAT,null),f},n=r(),c=r(),h=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,h),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT1,t.TEXTURE_2D,c,0),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),i=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),i?this.cache={fb:h,a:n,b:c,w:s,h:o}:(t.deleteFramebuffer(h),t.deleteTexture(n),t.deleteTexture(c))}this.cacheValid=!1,i!==this.useCache&&(this.useCache=i,this.buildPrograms())}diff7(e,t){const i=this.vs,s=this.prev7,o=this.gw,r=this.gw*this.gh,n=i.field,c=i.attr,h=i.cls,f=i.dyn,d=this.dyn6.phys,u=this.dyn6.flow,v=this.occ,b=this.tilesX,g=this.tileChg,p=this.physOn,y=this.style.id==="nano",E=this.style.id==="materials"&&(this.style.shell??0)>0;g.fill(0);let M=!1;const _=this.why7;_.field=_.cls=_.dyn=_.phys=_.occ=_.shell=_.touch=0;for(let A=0;A<r;A++){const x=A*4;let k=!1;if(n[x]!==s.field[x]||n[x+1]!==s.field[x+1]||n[x+3]!==s.field[x+3]?(k=!0,e.field=!0,_.field++):n[x+2]!==s.field[x+2]&&(e.field=!0),(h[x]!==s.cls[x]||h[x+1]!==s.cls[x+1]||h[x+2]!==s.cls[x+2]||h[x+3]!==s.cls[x+3])&&(k=!0,e.cls=!0,_.cls++),f[A*2]!==s.dyn[A*2]?(k=!0,e.dyn=!0,_.dyn++):f[A*2+1]!==s.dyn[A*2+1]&&(e.dyn=!0),!e.attr&&(c[x]!==s.attr[x]||c[x+1]!==s.attr[x+1]||c[x+2]!==s.attr[x+2]||c[x+3]!==s.attr[x+3])&&(e.attr=!0),p&&(d[x]!==s.phys[x]||d[x+1]!==s.phys[x+1]||d[x+3]!==s.phys[x+3]||u[x+3]!==s.flow[x+3]?(k=!0,e.phys=!0,_.phys++):(d[x+2]!==s.phys[x+2]||u[x]!==s.flow[x]||u[x+1]!==s.flow[x+1]||u[x+2]!==s.flow[x+2])&&(e.phys=!0)),t&&v[A]!==s.occ[A]&&(e.occ=!0,y&&(k=!0,_.occ++)),E&&h[x]>0&&(k=!0,_.shell++),k){M=!0;const T=A%o,D=A/o|0;g[(D+ee>>4)*b+(T+ee>>4)]=1}}const R=this.touch,S=this.prevTouch;if((R.s>0||S.s>0)&&(R.s!==S.s||R.x!==S.x||R.y!==S.y)){M=!0,_.touch=1;for(const A of[R,S]){const x=Math.max(0,Math.floor((A.x-Pt+ee)/je)),k=Math.min(b-1,Math.floor((A.x+Pt+ee)/je)),T=Math.max(0,Math.floor((A.y-Pt+ee)/je)),D=Math.min(this.tilesY-1,Math.floor((A.y+Pt+ee)/je));for(let F=T;F<=D;F++)for(let P=x;P<=k;P++)g[F*b+P]=1}}if(!M)return this.tileDirty.fill(0),!1;const L=this.tilesY,w=this.tileDirty;for(let A=0;A<L;A++)for(let x=0;x<b;x++){let k=0;for(let T=-1;T<=1&&!k;T++){const D=A+T;if(!(D<0||D>=L))for(let F=-1;F<=1;F++){const P=x+F;if(P>=0&&P<b&&g[D*b+P]){k=1;break}}}w[A*b+x]=k}return!0}keep7(e){const t=this.vs,i=this.prev7;i.field.set(t.field),i.attr.set(t.attr),i.cls.set(t.cls),i.dyn.set(t.dyn),this.physOn&&(i.phys.set(this.dyn6.phys),i.flow.set(this.dyn6.flow)),e&&i.occ.set(this.occ),this.prevTouch.x=this.touch.x,this.prevTouch.y=this.touch.y,this.prevTouch.s=this.touch.s}snap(){this.vs.lastTick=-1}setTouch(e,t,i){this.touch.on=i,i&&(this.touch.x=e,this.touch.y=t),this.vs.touch.on=i,i&&(this.vs.touch.x=e,this.vs.touch.y=t)}spawnEvents(e){const t=this.vs.events,i=this.style,s=this.level,o=Math.min(t.count,s.shards>500?140:60);for(let n=0;n<o;n++){const c=t.count<=o?n:Math.floor(n*t.count/o),h=t.x[c]+.5,f=t.y[c]+.5,d=t.mat[c],u=i.mats[d]?.albedo??[1,1,1],v=i.id==="materials";if(t.kind[c]===Ot){const b=e.temp[t.y[c]*e.w+t.x[c]]>.6;if(v&&d===m.CRYSTAL){for(let g=0;g<3;g++){const p=Math.random()*Math.PI*2,y=4+Math.random()*6;this.shards.spawn(h,f,1.4,Math.cos(p)*y,Math.sin(p)*y-2,4+Math.random()*5,.7+Math.random()*.7,.22+Math.random()*.2,u[0]*.8+.2,u[1]*.8+.2,u[2]*.8+.2,NaN,NaN,1)}this.sparks.spawn(h,f,1.8,0,0,0,.45,1.1,u[0],u[1],u[2],NaN,NaN,3,0)}else if(v&&d===m.REPLICATOR){const g=Math.random()*Math.PI*2,p=1.5+Math.random()*2.5;this.shards.spawn(h,f,1.2,Math.cos(g)*p,Math.sin(g)*p,2+Math.random()*2,.9+Math.random()*.7,.26+Math.random()*.18,u[0],u[1],u[2],NaN,NaN,2,.6),Math.random()<.6&&this.sparks.spawn(h,f,1.6,(Math.random()-.5)*2,(Math.random()-.5)*2,1+Math.random(),1.4+Math.random()*1.2,.18,.5,.95,.75,NaN,NaN,1,-.15)}else if(v&&d===m.MESH){for(let g=0;g<2;g++){const p=Math.random()*Math.PI*2,y=2+Math.random()*4;this.shards.spawn(h,f,1,Math.cos(p)*y,Math.sin(p)*y-1,2+Math.random()*3,.6+Math.random()*.6,.2,.5,.52,.6,NaN,NaN,3)}this.sparks.spawn(h,f,1.3,(Math.random()-.5)*4,(Math.random()-.5)*4,1.5,.6,.2,.55,.7,1,NaN,NaN,2,.1)}else{const g=d===m.REPLICATOR?1:2;for(let p=0;p<g;p++){const y=Math.random()*Math.PI*2,E=2+Math.random()*5;this.shards.spawn(h,f,1.2,Math.cos(y)*E,Math.sin(y)*E-2,3+Math.random()*5,.7+Math.random()*.8,.16+Math.random()*.18,u[0],u[1],u[2])}}b&&this.sparks.spawn(h,f,1.5,(Math.random()-.5)*6,-3-Math.random()*4,2+Math.random()*3,.5+Math.random()*.5,.35,1,.45,.12)}else if(t.kind[c]===cs){const b=Math.random()*Math.PI*2,g=2+Math.random()*2.5,p=v?d===m.CRYSTAL?3:d===m.REPLICATOR?1:d===m.MESH?2:0:0,y=p===2?g*1.8:g;this.sparks.spawn(h+Math.cos(b)*y,f+Math.sin(b)*y,2.5,0,0,0,.32,p===2?.25:.4,u[0]*.9+.2,u[1]*.9+.2,u[2]*.9+.2,h,f,p)}}const r=this.vs.field;for(let n=0;n<24;n++){const c=Math.random()*e.n|0;if(r[c*4+2]>170&&Math.random()<.5){const h=e.params.gx,f=e.params.gy;this.sparks.spawn(c%e.w+Math.random(),(c/e.w|0)+Math.random(),1+Math.random()*2,-h*3+(Math.random()-.5)*2,-f*3-Math.random()*3-(f===0?2:0),1+Math.random()*2,.8+Math.random()*.9,.22,1,.42+Math.random()*.2,.1)}}}spawnDebris(){const e=this.dyn6.debris,t=this.style;for(let i=0;i<e.count;i++){const s=e.mat[i],o=t.mats[s]?.albedo??[1,1,1],r=Math.random()*Math.PI*2,n=1.5+Math.random()*3;s===m.CRYSTAL?this.shards.spawn(e.x[i],e.y[i],1.6,Math.cos(r)*n,Math.sin(r)*n,3+Math.random()*4,.6+Math.random()*.6,.18+Math.random()*.14,o[0]*.8+.2,o[1]*.8+.2,o[2]*.8+.2,NaN,NaN,1):this.shards.spawn(e.x[i],e.y[i],1.4,Math.cos(r)*n,Math.sin(r)*n,2+Math.random()*3,.5+Math.random()*.5,.16,.5,.52,.6,NaN,NaN,3)}}packInstances(e){const t=this.vs,i=t.presence,s=t.visMat,o=this.gw,r=e.n,n=this.kindCount,c=this.style.id==="materials";n.fill(0);for(let b=0;b<r;b++){const g=s[b];if(g===0||i[b]<.02||c&&g!==m.MESH)continue;const p=$s[g];if(!(p<0)&&(n[p]++,g===m.MESH)){const E=b%o+1<o?e.type[b+1]:0,M=b+o<r?e.type[b+o]:0;(E===m.MESH||E===m.WALL)&&n[5]++,(M===m.MESH||M===m.WALL)&&n[5]++}}let h=0;for(let b=0;b<6;b++)this.kindOff[b]=h,h+=n[b];const f=this.kindOff.slice(),d=this.instF32,u=this.instU8,v=(b,g,p,y,E,M,_)=>{const R=f[b]++;d[R*5]=g,d[R*5+1]=p,d[R*5+2]=y,d[R*5+3]=E;const S=R*20+16;u[S]=_,u[S+1]=e.energy[M],u[S+2]=e.gene[M],u[S+3]=Math.min(255,e.temp[M]*255)|0};for(let b=0;b<r;b++){const g=s[b];if(g===0||i[b]<.02||c&&g!==m.MESH)continue;const p=$s[g];if(p<0)continue;const y=b%o,E=b/o|0;if(v(p,y,E,i[b],Eo(b),b,g),g===m.MESH){const M=y+1<o?e.type[b+1]:0,_=b+o<r?e.type[b+o]:0;(M===m.MESH||M===m.WALL)&&v(5,y,E,i[b],0,b,g),(_===m.MESH||_===m.WALL)&&v(5,y,E,i[b],-Math.PI/2,b,g)}}return h}organicRows(){const e=this.vs.cls,t=this.gw;let i=!1,s=-1,o=-1;for(let r=0;r<e.length;r+=4){const n=e[r];if(n>0){const c=(r>>2)/t|0;s<0&&(s=c),o=c,n>40&&(i=!0)}}return i?[s,o]:null}bindCommon(e){const t=this.gl,i=e.u,s=this.style,o=this.level;if(t.useProgram(e.prog),t.uniformMatrix4fv(i.u_viewProj,!1,this.view.viewProj),t.uniform2f(i.u_grid,this.gw,this.gh),t.uniform1f(i.u_maxDepth,s.maxDepth),t.uniform4fv(i.u_iso,s.iso),t.uniform4f(i.u_touch,this.touch.x,this.touch.y,this.touch.s,3.5),t.uniform1f(i.u_time,this.time),t.uniform3fv(i.u_eye,this.view.eye),t.uniform3fv(i.u_lightDir,s.light.dir),t.uniform3fv(i.u_lightCol,s.light.color),this.fx8){if(this.setFx8(i),i.u_env8&&this.env8Tex){const n=Gs(s.light.dir);t.uniformMatrix3fv(i.u_key8,!1,n.key),t.uniformMatrix3fv(i.u_rim8,!1,n.rim),t.activeTexture(t.TEXTURE9),t.bindTexture(t.TEXTURE_CUBE_MAP,this.env8Tex),t.uniform1i(i.u_env8,9)}i.u_bounce8&&this.bnc8Tex&&(t.activeTexture(t.TEXTURE10),t.bindTexture(t.TEXTURE_2D,this.bnc8Tex),t.uniform1i(i.u_bounce8,10)),i.u_cell8&&(this.cell8Tex||this.bakeCell8(),t.activeTexture(t.TEXTURE11),t.bindTexture(t.TEXTURE_2D,this.cell8Tex),t.uniform1i(i.u_cell8,11))}t.uniform1f(i.u_detail,o.detail),t.uniform1i(i.u_shadowSteps,o.shadowSteps),t.uniform4fv(i.u_mA,this.mats.A),t.uniform4fv(i.u_mB,this.mats.B),t.uniform3fv(i.u_mE,this.mats.E),t.uniform4fv(i.u_plate,s.plate),t.uniform1i(i.u_direct,this.direct?1:0),t.uniform1f(i.u_heatView,this.heatView?1:0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texField),t.uniform1i(i.u_field,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.texAttr),t.uniform1i(i.u_attr,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.texOcc),t.uniform1i(i.u_occ,2),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.texCls),t.uniform1i(i.u_cls,3),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,this.texDyn),t.uniform1i(i.u_dyn,4),i.u_phys&&(t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,this.texPhys),t.uniform1i(i.u_phys,7)),i.u_flow&&(t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,this.texFlow),t.uniform1i(i.u_flow,8)),t.uniform1f(i.u_wave,s.wave??0),t.uniform1f(i.u_shell,s.shell??0);const r=.5/o.cache;t.uniform4f(i.u_cacheRect,-ee-r,-ee-r,this.gw+ee+r,this.gh+ee+r),this.cache&&i.u_cacheA&&(t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,this.cache.a),t.uniform1i(i.u_cacheA,5),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,this.cache.b),t.uniform1i(i.u_cacheB,6))}draw(e,t,i){const s=this.gl;if(this.lost||s.isContextLost())return;const o=performance.now();this.gpuT?.frameStart(),this.dbgUpBytes=0,this.dbgPhysUp=!1;let r=this.mark("pre",o);this.applyQuality();const n=this.level,c=Math.min(Math.max(i,0),100)/1e3;this.time=(this.time+c)%3600,this.touch.s+=((this.touch.on?1:0)-this.touch.s)*(1-Math.exp(-c*14));const h=this.vs.update(e,Math.min(i,100));if(h?(this.shards.clear(),this.sparks.clear()):this.spawnEvents(e),this.quality.fine!==this.v7&&(this.quality.fine=this.v7,this.quality.scaleIdx=0),(this.physOn!==this.dynBuilt||this.v7!==this.v7Built||(this.v7&&!this.off7.has("shader"))!==this.v7Shader||this.fx8!==this.fx8Built)&&this.buildPrograms(),this.fx8&ye.env&&this.bakeEnv8(),this.physOn){const U=performance.now();this.dyn6.update(e,this.vs,Math.min(i,100),h,this.vs.touch),this.spawnDebris(),this.dyn6.idle&&this.physZero||(s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,this.texPhys),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.dyn6.phys),s.bindTexture(s.TEXTURE_2D,this.texFlow),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.dyn6.flow),this.physZero=this.dyn6.idle,this.dbgPhysUp=!0),this.physMs=this.physMs*.9+(performance.now()-U)*.1}const f=this.vs.presence,d=this.style.id==="nano"||this.style.id==="materials";if(this.style.id==="nano")for(let U=0;U<this.occ.length;U++)this.occ[U]=f[U]*255|0;else if(d){const U=this.vs.visMat;for(let N=0;N<this.occ.length;N++)this.occ[N]=U[N]===m.MESH?f[N]*255|0:0}const u=d,v={field:!0,attr:!0,cls:!0,dyn:!0,phys:!0,occ:!0};let b=!0,g=!0;this.v7&&(this.texValid&&this.cacheValid&&!h&&(v.field=v.attr=v.cls=v.dyn=v.phys=v.occ=!1,g=this.diff7(v,u),b=!1,this.ebrPlan(i),g=this.b2aPlan(g)||g),(!this.cacheValid||h)&&(b=!0,g=!0),h&&(this.ebrOn=!1,this.ebrBusyRun=0,this.ebrCalmRun=0),(!this.texValid||h)&&(v.field=v.attr=v.cls=v.dyn=v.occ=!0),this.off7.has("tiles")&&(b=!0,g=!0),this.skip.has("cache")&&this.cacheValid&&!h&&(b=!1,g=!1),this.off7.has("uploads")&&(v.field=v.attr=v.cls=v.dyn=v.phys=v.occ=!0)),s.activeTexture(s.TEXTURE0);let p=0;if(v.field){if(s.bindTexture(s.TEXTURE_2D,this.texField),this.fieldHalf){const U=this.vs.field,N=this.fieldF;for(let G=0;G<U.length;G++)N[G]=U[G]*(1/255);s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.FLOAT,this.fieldF)}else s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.field);s.generateMipmap(s.TEXTURE_2D)}else p++;v.attr?(s.bindTexture(s.TEXTURE_2D,this.texAttr),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.attr)):p++,v.cls?(s.bindTexture(s.TEXTURE_2D,this.texCls),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.cls),s.generateMipmap(s.TEXTURE_2D)):p++,v.dyn?(s.bindTexture(s.TEXTURE_2D,this.texDyn),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RG,s.FLOAT,this.vs.dyn)):p++,u&&(v.occ?(s.bindTexture(s.TEXTURE_2D,this.texOcc),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RED,s.UNSIGNED_BYTE,this.occ),s.generateMipmap(s.TEXTURE_2D)):p++),this.uploadsSkipped=p,(v.field||v.cls)&&(this.bnc8Dirty=!0);{const U=this.gw*this.gh;let N=0;v.field&&(N+=U*(this.fieldHalf?16:4)),v.attr&&(N+=U*4),v.cls&&(N+=U*4),v.dyn&&(N+=U*8),u&&v.occ&&(N+=U),this.dbgPhysUp&&(N+=U*8),this.dbgUpBytes=N}this.v7&&(this.keep7(u),this.texValid=!0);let y=0;u&&(y=this.packInstances(e),s.bindBuffer(s.ARRAY_BUFFER,this.instBuf),s.bufferSubData(s.ARRAY_BUFFER,0,this.instU8,0,y*20),this.dbgUpBytes+=y*20),this.instCount=y,this.shards.step(c,e.params.gx,e.params.gy,14,1.2),this.sparks.step(c,e.params.gx,e.params.gy,2,1.8);const E=this.shards.pack(!1),M=this.sparks.pack(!0);this.uploadMs=performance.now()-o,r=this.mark("upload",r);let _=0;const R=this.view;R.update();const S=R.viewM,L=[S[0],S[4],S[8]],w=[S[1],S[5],S[9]],A=this.v7&&!this.off7.has("b1");if(this.cache&&this.useCache){const U=this.cache;s.bindFramebuffer(s.FRAMEBUFFER,U.fb),s.viewport(0,0,U.w,U.h),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.activeTexture(s.TEXTURE5),s.bindTexture(s.TEXTURE_2D,null),s.activeTexture(s.TEXTURE6),s.bindTexture(s.TEXTURE_2D,null);const N=this.P.cache;if(this.why7.full=!this.v7||b?1:0,this.why7.tiles=0,!this.v7||b)this.b2aCarry.fill(0),this.why7.b2a=0,A&&s.clear(s.COLOR_BUFFER_BIT),s.useProgram(N.prog),this.bindCommon(N),s.bindVertexArray(this.quad),s.drawArrays(s.TRIANGLE_STRIP,0,4),_++,this.cacheShare=this.cacheShare*.9+.1;else if(g){s.useProgram(N.prog),this.bindCommon(N),s.bindVertexArray(this.quad),s.enable(s.SCISSOR_TEST);const G=n.cache,O=this.tilesX,q=this.tilesY,K=this.tileDirty,ae=(H,ue,oe)=>H>=oe?ue:H*je*G;let pe=0;for(let H=0;H<q;H++){let ue=0;for(;ue<O;){if(!K[H*O+ue]){ue++;continue}let oe=ue;for(;oe+1<O&&K[H*O+oe+1];)oe++;let Se=H;const W=B=>{for(let z=ue;z<=oe;z++)if(!K[B*O+z])return!1;return(ue===0||!K[B*O+ue-1])&&(oe===O-1||!K[B*O+oe+1])};for(;Se+1<q&&W(Se+1);)Se++;const $=ae(ue,U.w,O),I=ae(oe+1,U.w,O),V=ae(H,U.h,q),Y=ae(Se+1,U.h,q);s.scissor($,V,I-$,Y-V),s.drawArrays(s.TRIANGLE_STRIP,0,4),_++;for(let B=H;B<=Se;B++)for(let z=ue;z<=oe;z++)K[B*O+z]=0,pe++;ue=oe+1}}s.disable(s.SCISSOR_TEST),this.cacheShare=this.cacheShare*.9+pe/(O*q)*.1,this.why7.tiles=pe}else this.cacheShare*=.9;this.cacheValid=!0,r=this.mark("cache",r)}this.fx8&ye.bounce&&!this.shed8&&(this.bnc8Dirty||this.bake8Always||!this.bnc8Tex)&&(this.bakeBounce8(),_++,r=this.mark("bake8",r));const x=this.scene;s.bindFramebuffer(s.FRAMEBUFFER,x?x.fb:null);const k=this.v7?this.quality.scale:1,T=x&&this.ebrOn?Math.min(1,this.ebrScale/k):1,D=x?Math.max(1,Math.round(x.w*T)):this.canvas.width,F=x?Math.max(1,Math.round(x.h*T)):this.canvas.height;this.sceneFrac=T,this.why7.ebr=T<1?1:0,s.viewport(0,0,D,F),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.depthMask(!0),s.clear(A?s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT:s.DEPTH_BUFFER_BIT);let P=_,fe=0;const se=this.v7,Me=this.forceDensity!==void 0&&this.fx8!==0?this.forceDensity:n.density;this.meshPer8=Me;const ve=this.reliefMesh(Me),Ye=U=>{const N=U?this.P.bgFar:this.P.bg;s.useProgram(N.prog),s.uniform1i(N.u.u_style,Bs[this.style.id]),s.uniform1i(N.u.u_direct,this.direct?1:0),this.fx8&&this.setFx8(N.u),s.bindVertexArray(this.quad),s.drawArrays(s.TRIANGLE_STRIP,0,4),P++},Oe=()=>{if(!(u&&y>0)||this.skip.has("micro"))return;const U=this.P.nano;this.bindCommon(U);for(let N=0;N<6;N++){const G=this.kindCount[N];if(!G)continue;const q=this.style.id==="materials"&&(N===2||N===5)&&(n.detail<1||G>2500)?N===2?6:7:N,K=this.fx8!==0&&!this.off7.has("hull8"),ae=(K?this.micro8:this.micro)[q];se&&(K?Ka:Is)[q]&&!this.off7.has("cull")&&!this.off7.has("cull"+q)?s.enable(s.CULL_FACE):s.disable(s.CULL_FACE),s.bindVertexArray(ae.vao),s.bindBuffer(s.ARRAY_BUFFER,this.instBuf);const pe=this.kindOff[N]*20;s.vertexAttribPointer(2,4,s.FLOAT,!1,20,pe),s.vertexAttribPointer(3,4,s.UNSIGNED_BYTE,!0,20,pe+16),s.uniform1i(U.u.u_kind,N),s.uniform1f(U.u.u_zBase,this.style.id==="materials"?.55:0),s.uniform1i(U.u.u_v5,this.style.id==="materials"?1:0),s.drawElementsInstanced(s.TRIANGLES,ae.count,s.UNSIGNED_SHORT,0,G),P++,fe+=ae.count/3*G}s.disable(s.CULL_FACE)},Q=()=>{this.bindCommon(this.P.surface),s.bindVertexArray(ve.vao),this.skip.has("surface")||s.drawElements(s.TRIANGLES,ve.count,ve.type,0),P++,fe+=ve.count/3};!se||this.off7.has("order")?(Ye(!1),s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),Q(),r=this.mark("surface",r),Oe()):(s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),Oe(),r=this.mark("micro",r),s.depthFunc(s.LESS),Q(),s.depthFunc(s.LEQUAL),s.depthMask(!1),Ye(!0),s.depthMask(!0),r=this.mark("surface",r));const Ee=this.P.shell,et=Ee&&n.detail>0&&(this.style.shell??0)>0?this.organicRows():null;if(Ee&&et&&!this.skip.has("shell")){if(this.bindCommon(Ee),s.bindVertexArray(ve.vao),s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.depthMask(!1),!se||this.off7.has("shellrows"))s.drawElements(s.TRIANGLES,ve.count,ve.type,0);else{const U=Me,N=(this.gw+ee*2)*U,G=(this.gh+ee*2)*U,O=Math.max(0,Math.floor((et[0]-10+ee)*U)),q=Math.min(G,Math.ceil((et[1]+11+ee)*U));q>O&&s.drawElements(s.TRIANGLES,(q-O)*N*6,ve.type,O*N*6*4)}s.depthMask(!0),s.disable(s.BLEND),P++,fe+=ve.count/3}if(se?r=this.mark("shell",r):r=this.mark("micro",r),E+M>0&&!this.skip.has("particles")){s.bindVertexArray(this.partVao),s.bindBuffer(s.ARRAY_BUFFER,this.partBuf);const U=(N,G,O)=>{s.bufferSubData(s.ARRAY_BUFFER,0,N.out,0,G*rt),s.useProgram(O.prog),s.uniformMatrix4fv(O.u.u_viewProj,!1,R.viewProj),s.uniform3fv(O.u.u_camR,L),s.uniform3fv(O.u.u_camU,w),s.uniform3fv(O.u.u_eye,R.eye),s.uniform3fv(O.u.u_lightDir,this.style.light.dir),s.uniform3fv(O.u.u_lightCol,this.style.light.color),s.uniform1i(O.u.u_direct,this.direct?1:0),this.fx8&&this.setFx8(O.u),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,G),P++,fe+=G*2};E&&(s.enable(s.BLEND),s.blendFunc(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA),U(this.shards,E,this.P.shard)),M&&(s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE),s.depthMask(!1),U(this.sparks,M,this.P.spark),s.depthMask(!0)),s.disable(s.BLEND)}if(s.disable(s.DEPTH_TEST),r=this.mark("particles",r),x&&A&&x.depth&&s.invalidateFramebuffer(s.FRAMEBUFFER,[s.DEPTH_ATTACHMENT]),x){const U=n.bloom&&this.bloomA.length===3&&!this.skip.has("bloom");if(s.bindVertexArray(this.quad),U){const G=(H,ue,oe,Se)=>{s.bindFramebuffer(s.FRAMEBUFFER,oe.fb),s.viewport(0,0,oe.w,oe.h),A&&s.clear(s.COLOR_BUFFER_BIT),s.useProgram(H.prog),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,ue),s.uniform1i(H.u.u_src,0),Se(H.u),s.drawArrays(s.TRIANGLE_STRIP,0,4),P++},[O,q,K]=this.bloomA,[,ae,pe]=this.bloomB;G(this.P.bright,x.tex,O,H=>{s.uniform2f(H.u_texel,.5/x.w,.5/x.h),s.uniform4f(H.u_sub,D/x.w,F/x.h,(D-.5)/x.w,(F-.5)/x.h)}),G(this.P.blur,O.tex,q,H=>s.uniform2f(H.u_dir,1/O.w,0)),G(this.P.blur,q.tex,ae,H=>s.uniform2f(H.u_dir,1/q.w,0)),G(this.P.blur,ae.tex,q,H=>s.uniform2f(H.u_dir,0,1/q.h)),G(this.P.blur,q.tex,K,H=>s.uniform2f(H.u_dir,1/q.w,0)),G(this.P.blur,K.tex,pe,H=>s.uniform2f(H.u_dir,0,1/K.h)),G(this.P.blur,pe.tex,K,H=>s.uniform2f(H.u_dir,2/K.w,0)),G(this.P.blur,K.tex,pe,H=>s.uniform2f(H.u_dir,0,2/K.h))}s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,this.canvas.width,this.canvas.height),A&&(s.depthMask(!0),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT));const N=this.P.comp;if(s.useProgram(N.prog),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,x.tex),s.uniform1i(N.u.u_scene,0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,U?this.bloomA[1].tex:x.tex),s.uniform1i(N.u.u_bloom1,1),s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,U?this.bloomB[2].tex:x.tex),s.uniform1i(N.u.u_bloom2,2),s.uniform1f(N.u.u_bloom,U?this.style.bloom:0),s.uniform1f(N.u.u_exposure,this.style.exposure),s.uniform4f(N.u.u_sub,D/x.w,F/x.h,(D-.5)/x.w,(F-.5)/x.h),this.fx8&&this.setFx8(N.u),this.fx8&ye.haze){const G=this.style.light.dir,O=400,q=R.viewProj,K=this.gw/2+G[0]*O,ae=-this.gh/2+G[1]*O,pe=G[2]*O,H=q[0]*K+q[4]*ae+q[8]*pe+q[12],ue=q[1]*K+q[5]*ae+q[9]*pe+q[13],oe=q[3]*K+q[7]*ae+q[11]*pe+q[15];oe>.001?s.uniform3f(N.u.u_sun,H/oe*.5+.5,ue/oe*.5+.5,1):s.uniform3f(N.u.u_sun,.5,1.5,.5)}s.drawArrays(s.TRIANGLE_STRIP,0,4),A&&s.invalidateFramebuffer(s.FRAMEBUFFER,[s.DEPTH]),P++}s.bindVertexArray(null),r=this.mark("post",r),this.gpuT?.frameEnd(),this.drawCalls=P,this.tris=Math.round(fe),this.frameMs=performance.now()-o}ebrPlan(e){const t=this.tileDirty,i=t.length;let s=0;for(let c=0;c<i;c++)s+=t[c];const o=this.v7&&!this.off7.has("ebr"),r=o&&!this.why7.touch&&s>=i*Ys;r&&(this.ebrBusyN++,e>=25&&e<=250&&(this.ebrMisses.push(this.ebrBusyN),this.ebrMisses.length>3&&this.ebrMisses.shift(),this.ebrMisses.length===3&&this.ebrBusyN-this.ebrMisses[0]<120&&(this.ebrArmed=!0)));const n=this.ebrArmed||this.off7.has("ebrarm");r&&n?(this.ebrBusyRun++,this.ebrCalmRun=0):r||(this.ebrCalmRun++,this.ebrBusyRun=0),!this.ebrOn&&n&&this.ebrBusyRun>=this.ebrIn?this.ebrOn=!0:this.ebrOn&&this.ebrCalmRun>=this.ebrOut&&(this.ebrOn=!1),o||(this.ebrOn=!1)}get ebrMissCount(){return this.ebrMisses.length}b2aPlan(e){const t=this.tileDirty,i=this.b2aCarry,s=t.length;let o=!1;for(let h=0;h<s;h++)i[h]&&(t[h]=1,o=!0);if(!e&&!o)return!1;this.b2aParity^=1;let r=0;for(let h=0;h<s;h++)r+=t[h];const n=this.v7&&!this.off7.has("b2a")&&!this.why7.touch&&r>=s*Ys;this.why7.b2a=n?1:0;const c=this.tilesX;for(let h=0;h<s;h++){const f=n&&t[h]===1&&((h/c|0)&1)===this.b2aParity;i[h]=f?1:0,f&&(t[h]=0)}return!0}invalidate7(){this.cacheValid=!1,this.texValid=!1}bakeEnv8(){const e=this.gl,t=this.style,i=`${t.light.dir.join()}|${t.light.color.join()}|${this.s8[0]}`;if(i===this.env8Key&&this.env8Tex)return;this.env8Prog||(this.env8Prog=X(e,We,eo,"env8-bake")),this.env8Tex||(this.env8Tex=e.createTexture(),e.bindTexture(e.TEXTURE_CUBE_MAP,this.env8Tex),e.texStorage2D(e.TEXTURE_CUBE_MAP,6,e.RGBA8,128,128),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.env8Fb=e.createFramebuffer()),this.env8Key=i;const s=this.env8Prog,o=s.u,r=Gs(t.light.dir);e.useProgram(s.prog),e.uniform3fv(o.u_lightCol,t.light.color),e.uniformMatrix3fv(o.u_key8,!1,r.key),e.uniformMatrix3fv(o.u_rim8,!1,r.rim),this.setFx8(o),e.bindFramebuffer(e.FRAMEBUFFER,this.env8Fb),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.bindVertexArray(this.quad);for(let n=0;n<6;n++){const c=128>>n;e.viewport(0,0,c,c),e.uniform1f(o.u_size,c),e.uniform1f(o.u_rough,n/5*(n/5));for(let h=0;h<6;h++)e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+h,this.env8Tex,n),e.uniform1i(o.u_face,h),e.drawArrays(e.TRIANGLE_STRIP,0,4)}e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null)}bakeBounce8(){const e=this.gl;this.bnc8Prog||(this.bnc8Prog=X(e,We,to,"bounce8-bake")),this.bnc8Tex||(this.bnc8Tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.bnc8Tex),e.texStorage2D(e.TEXTURE_2D,1,this.hdr?e.RGBA16F:e.RGBA8,this.gw*this.bnc8Res,this.gh*this.bnc8Res),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.bnc8Fb=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.bnc8Fb),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.bnc8Tex,0));const t=this.bnc8Prog,i=t.u;e.useProgram(t.prog),e.bindFramebuffer(e.FRAMEBUFFER,this.bnc8Fb),e.viewport(0,0,this.gw*this.bnc8Res,this.gh*this.bnc8Res),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.uniform2f(i.u_grid,this.gw*this.bnc8Res,this.gh*this.bnc8Res),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.texField),e.uniform1i(i.u_field,0),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,this.texCls),e.uniform1i(i.u_cls,3),e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),this.bnc8Dirty=!1,this.bnc8Bakes++}bakeCell8(){const e=this.gl,t=Math.ceil((this.gw+ee*2)*.62)+34,i=Math.ceil((this.gh+ee*2)*.62)+34,s=X(e,We,so,"cell8-bake"),o=!!e.getExtension("EXT_color_buffer_float");this.cell8Tex=e.createTexture(),e.activeTexture(e.TEXTURE11),e.bindTexture(e.TEXTURE_2D,this.cell8Tex),e.texStorage2D(e.TEXTURE_2D,1,o?e.RG32F:e.RG16F,t,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST);const r=e.createFramebuffer(),n=e.getParameter(e.FRAMEBUFFER_BINDING),c=e.getParameter(e.VIEWPORT),h=e.getParameter(e.CURRENT_PROGRAM);e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.cell8Tex,0),e.useProgram(s.prog),e.viewport(0,0,t,i);const f=e.isEnabled(e.BLEND),d=e.isEnabled(e.DEPTH_TEST),u=e.isEnabled(e.SCISSOR_TEST);e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST);const v=e.getParameter(e.VERTEX_ARRAY_BINDING);e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindVertexArray(v),f&&e.enable(e.BLEND),d&&e.enable(e.DEPTH_TEST),u&&e.enable(e.SCISSOR_TEST),e.bindFramebuffer(e.FRAMEBUFFER,n),e.viewport(c[0],c[1],c[2],c[3]),e.useProgram(h),e.deleteFramebuffer(r),e.deleteProgram(s.prog),this.cell8Bakes++}readCache(){const e=this.cache;if(!e||!this.useCache)return null;const t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,e.fb);const i=[];for(const s of[t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]){t.readBuffer(s);const o=new Float32Array(e.w*e.h*4);t.readPixels(0,0,e.w,e.h,t.RGBA,t.FLOAT,o),i.push(o)}return t.readBuffer(t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.FRAMEBUFFER,null),i}readFrame(){const e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null);const t=new Uint8Array(this.canvas.width*this.canvas.height*4);return e.readPixels(0,0,this.canvas.width,this.canvas.height,e.RGBA,e.UNSIGNED_BYTE,t),t}stats(){return{renderer:"engine",engine:this.v7?"v7":"v6",fx8:this.fx8,shed8:this.shed8,v7:this.v7,cacheShare:+this.cacheShare.toFixed(3),uploadsSkipped:this.uploadsSkipped,dynamics:this.physOn,physMs:+this.physMs.toFixed(2),style:this.style.id,quality:this.level.name,qualityMode:this.quality.mode,qualityScale:this.v7?this.quality.scale:1,thermalHold:this.quality.thermal,buffer:[this.canvas.width,this.canvas.height],hdr:this.hdr,draws:this.drawCalls,triangles:this.tris,instances:this.instCount,shards:this.shards.count,sparks:this.sparks.count,cpuMs:Math.round(this.frameMs*100)/100,uploadMs:Math.round(this.uploadMs*100)/100,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}class xi{constructor(e,t){l(this,"ext");l(this,"open",null);l(this,"frame",[]);l(this,"pending",[]);l(this,"free",[]);l(this,"ms",{});l(this,"total",0);l(this,"frames",0);l(this,"disjoint",0);l(this,"winSum",0);l(this,"winN",0);this.gl=e,this.ext=t}resetWindow(){this.winSum=0,this.winN=0}static create(e){const t=e.getExtension("EXT_disjoint_timer_query_webgl2");return t?new xi(e,t):null}q(){return this.free.pop()??this.gl.createQuery()}frameStart(){this.poll(),this.frame=[],this.begin("pre")}begin(e){if(this.pending.length>6){this.open=null;return}const t=this.q();this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT,t),this.open={name:e,q:t}}lap(e){this.open&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.frame.push({name:e,q:this.open.q}),this.begin("next"))}frameEnd(){this.open&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.frame.push({name:"tail",q:this.open.q}),this.open=null),this.frame.length&&this.pending.push(this.frame),this.frame=[]}poll(){const e=this.gl;for(;this.pending.length;){const t=this.pending[0];if(!e.getQueryParameter(t[t.length-1].q,e.QUERY_RESULT_AVAILABLE))break;this.pending.shift();const i=e.getParameter(this.ext.GPU_DISJOINT_EXT);i&&this.disjoint++;const s={};let o=0;for(const{name:r,q:n}of t){const c=e.getQueryParameter(n,e.QUERY_RESULT);this.free.push(n),!i&&(s[r]=(s[r]??0)+c/1e6,o+=c/1e6)}if(!i){for(const r of Object.keys(s))this.ms[r]=(this.ms[r]??s[r])*.9+s[r]*.1;this.total=this.frames?this.total*.9+o*.1:o,this.frames++,this.winSum+=o,this.winN++}}}}const _o="morph",qt="saves";function Ao(){return new Promise((a,e)=>{const t=indexedDB.open(_o,1);t.onupgradeneeded=()=>{t.result.objectStoreNames.contains(qt)||t.result.createObjectStore(qt,{keyPath:"id"})},t.onsuccess=()=>a(t.result),t.onerror=()=>e(t.error??new Error("IndexedDB unavailable"))})}async function $t(a,e){const t=await Ao();try{return await new Promise((i,s)=>{const o=t.transaction(qt,a),r=e(o.objectStore(qt));o.oncomplete=()=>i(r.result),o.onerror=()=>s(o.error??new Error("Storage error")),o.onabort=()=>s(o.error??new Error("Storage aborted (quota?)"))})}finally{t.close()}}const Xs=a=>$t("readwrite",e=>e.put(a)).then(()=>{}),To=a=>$t("readonly",e=>e.get(a)),Ro=a=>$t("readwrite",e=>e.delete(a)).then(()=>{});async function Mo(){return(await $t("readonly",e=>e.getAll())??[]).map(({bytes:e,...t})=>({...t,size:e.byteLength})).sort((e,t)=>t.createdAt.localeCompare(e.createdAt))}async function So(){try{return await navigator.storage?.persist?.()??!1}catch{return!1}}const Te=a=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`,Ue={zoomOut:Te('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6"/>'),expand:Te('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),collapse:Te('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),draw:Te('<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16l-1 4z"/>'),erase:Te('<path d="M7 21h10M5 15l7-7 6 6-5 5H9z"/><path d="M12 8l3-3 6 6-3 3"/>'),cut:Te('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>'),heat:Te('<path d="M12 22a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-3-2 2-3 4-3 7a6 6 0 0 0 6 6z"/>'),cool:Te('<path d="M12 2v20M4.9 6l14.2 12M19.1 6L4.9 18M9 4l3 2 3-2M9 20l3-2 3 2"/>'),push:Te('<path d="M5 12h14M13 6l6 6-6 6"/>'),play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l13-7.5z"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',step:Te('<path d="M6 5v14l9-7zM18 5v14"/>'),reset:Te('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),menu:Te('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>')},Jt=1e3/60,Ws=16,ko=70,vt=[.25,.5,1,2,4],Fo=[m.FEED,m.CRYSTAL,m.MESH,m.REPLICATOR,m.WALL,m.HEATER],Lo={[m.FEED]:"radial-gradient(circle at 35% 30%, #d9b27a, #8a6438)",[m.CRYSTAL]:"linear-gradient(135deg, #e8fbff 0%, #6fdcff 45%, #2a6f9c 100%)",[m.MESH]:"linear-gradient(160deg, #f2eeff 0%, #a497d8 40%, #4b3f82 100%)",[m.REPLICATOR]:`radial-gradient(circle at 40% 40%, #fff 0 12%, rgb(${ci(2).map(a=>a|0).join(",")}) 30%, #12331f 100%)`,[m.WALL]:"linear-gradient(160deg, #5c6478, #2a3040)",[m.HEATER]:"radial-gradient(circle at 50% 50%, #fff3c0 0 10%, #ff9a30 35%, #ff2d55 100%)"},Co=2500,Do=2,js="morph.v7.renderer",Ks="morph.quality",Qs="morph.v7.dynamics",yi="morph.v8.fx",Zs="morph.v8.mesh",Ve=[{bit:ye.env,idx:0,name:"Studio lighting",max:150,def:100},{bit:ye.tone,idx:1,name:"Tone and colour",max:100,def:100},{bit:ye.bloom,idx:2,name:"Soft bloom",max:200,def:100},{bit:ye.plate,idx:3,name:"Mirror plate",max:100,def:70},{bit:ye.fire,idx:4,name:"Crystal flashes",max:200,def:100},{bit:ye.gem,idx:5,name:"Crystal optics",max:150,def:100},{bit:ye.mat,idx:6,name:"Material models",max:150,def:100},{bit:ye.bounce,idx:7,name:"Bounce light",max:200,def:100}],is=Ve.reduce((a,e)=>a|e.bit,0);function Bo(){const a={fx:is,s:Ve.map(e=>e.def/100)};try{const e=JSON.parse(Et(yi)??"null");if(e&&typeof e.fx=="number"&&Array.isArray(e.s)&&e.s.length>=4){const t=Ve.map((s,o)=>o<e.s.length?Math.min(s.max/100,Math.max(0,Number(e.s[o])||0)):s.def/100),i=Ve.reduce((s,o,r)=>r>=e.s.length?s|o.bit:s,0);return{fx:(e.fx|i)&is,s:t}}}catch{}return a}function Et(a){try{return localStorage.getItem(a)}catch{return null}}function bt(a,e){try{localStorage.setItem(a,e)}catch{}}const No=[{id:"draw",label:"Draw"},{id:"erase",label:"Erase"},{id:"cut",label:"Cut"},{id:"heat",label:"Heat"},{id:"cool",label:"Cool"},{id:"push",label:"Push"}],C=(a,e=document)=>e.querySelector(a),ie=a=>{const e=document.createElement("template");return e.innerHTML=a.trim(),e.content.firstElementChild};class Po{constructor(e){l(this,"engine");l(this,"renderer");l(this,"quality",new la);l(this,"rendererPref","engine");l(this,"rebuilds",0);l(this,"restoreTimer",0);l(this,"rendererNote","");l(this,"immersive",!1);l(this,"tool","draw");l(this,"mat",m.FEED);l(this,"brush",2);l(this,"playing",!0);l(this,"speedIdx",2);l(this,"strokeCount",0);l(this,"replay",null);l(this,"dirty",!1);l(this,"fps",0);l(this,"stepMs",0);l(this,"drawMs",0);l(this,"touchLat",[]);l(this,"inputTs",0);l(this,"drawnInputTs",0);l(this,"frameTimes",[]);l(this,"dbgIdle",!1);l(this,"dbgFrame",null);l(this,"bench",null);l(this,"acc",0);l(this,"last",0);l(this,"pointers",new Map);l(this,"touches",new Map);l(this,"gesture",null);l(this,"gestureLock",!1);l(this,"pendingStroke",null);l(this,"root");l(this,"toastTimer",0);l(this,"frame",e=>{const t=this.last?Math.min(e-this.last,250):Jt;if(this.last=e,this.drawnInputTs&&(this.touchLat.push(e-this.drawnInputTs),this.touchLat.length>300&&this.touchLat.shift(),this.drawnInputTs=0),this.frameTimes.push(t),this.bench?.rec&&this.bench.rec.push(t),this.frameTimes.length>240&&this.frameTimes.shift(),this.dbgIdle){this.dbgFrame?.(t,0),requestAnimationFrame(this.frame);return}const i=performance.now();let s=0;if(this.replay)this.advanceReplay(Math.max(1,vt[this.speedIdx]*4));else if(this.playing){for(this.acc+=t*vt[this.speedIdx];this.acc>=Jt&&s<Ws;)this.engine.tick(),this.acc-=Jt,s++;s===Ws&&(this.acc=0),s>0&&(this.dirty=!0)}else this.engine.flush();const o=performance.now(),r=this.renderer.view.camera;r.update(t);const n=C("#zoom-reset");n.hidden===r.isZoomed&&(n.hidden=!r.isZoomed),this.quality.sample(t,e)&&this.syncMenu(),this.renderer.draw(this.replay?this.replay.world:this.engine.world,e,t),this.inputTs&&(this.drawnInputTs=this.inputTs,this.inputTs=0);const c=performance.now();this.stepMs=this.stepMs*.9+(o-i)*.1,this.drawMs=this.drawMs*.9+(c-o)*.1,this.bench?.work&&this.bench.work.push(c-i),this.dbgFrame?.(t,c-i,e,i,s),this.fps=this.fps*.95+1e3/Math.max(t,1)*.05,((this.engine.world.tick&15)===0||!this.playing)&&(C("#st-a").textContent=`tick ${this.engine.world.tick}`,C("#st-b").textContent=this.renderer.kind!=="classic"?`${this.fps.toFixed(0)} fps · ${this.quality.current.name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`:`${this.fps.toFixed(0)} fps`),requestAnimationFrame(this.frame)});e.innerHTML="",this.root=e,this.engine=new wt(Ut[0].id,1);const t=new URLSearchParams(location.search),i=t.get("renderer");this.rendererPref=Js(i)??Js(Et(js))??"engine";const s=t.get("quality")??Et(Ks)??"auto";this.quality.setMode(s==="auto"||!/^[0-3]$/.test(s)?"auto":Number(s)),this.renderer=this.makeRenderer(this.rendererPref),this.buildUI(e),this.onResize(),window.addEventListener("resize",()=>this.onResize()),window.visualViewport?.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&this.autosave()}),window.addEventListener("pagehide",()=>void this.autosave()),setInterval(()=>void this.autosave(),15e3)}noteInput(e){this.inputTs||(this.inputTs=e.timeStamp||performance.now())}makeRenderer(e){const t=ie('<canvas id="world" aria-label="Simulation canvas"></canvas>'),i=document.getElementById("world");i?i.replaceWith(t):this.root.prepend(t);const{w:s,h:o}=this.engine.world;let r;if(this.rendererNote="",e==="engine")try{const n=new wo(t,s,o,this.quality,"materials");n.dynamics=Et(Qs)!=="0";const c=Bo();n.fx8=c.fx,n.s8.set(c.s),n.forceDensity=Et(Zs)==="fine"?void 0:1,n.onLost=()=>this.onGpuLost(n,"engine"),n.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},r=n}catch(n){console.warn("MORPH Engine unavailable, using Classic",n),this.rendererNote="The MORPH Engine needs WebGL 2; using Classic.";const c=ie('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),r=new Lt(c,s,o)}else if(e==="living")try{const n=new Va(t,s,o,this.quality);n.onLost=()=>this.onGpuLost(n,"living"),n.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},r=n}catch(n){console.warn("v3 renderer unavailable, using Classic",n),this.rendererNote="Living graphics need WebGL 2; using Classic.";const c=ie('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),r=new Lt(c,s,o)}else if(e==="enhanced")try{const n=new ya(t,s,o,this.quality);n.onLost=()=>{this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)},r=n}catch(n){console.warn("WebGL 2 renderer unavailable, using Classic",n),this.rendererNote="Enhanced graphics need WebGL 2; using Classic.";const c=ie('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),r=new Lt(c,s,o)}else r=new Lt(t,s,o);return this.renderer&&(r.view.camera.copyFrom(this.renderer.view.camera),r.heatView=this.renderer.heatView,this.renderer.dispose()),this.bindCanvas(r.canvas),r}onGpuLost(e,t){window.clearTimeout(this.restoreTimer),this.restoreTimer=window.setTimeout(()=>{this.renderer!==e||!e.lost||(this.rebuilds<Do?(this.rebuilds++,this.rendererNote="",this.switchRenderer(t,!1)):(this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)))},Co)}switchRenderer(e,t=!0){this.rendererPref=e,t&&bt(js,e),this.renderer=this.makeRenderer(e),this.onResize(),this.syncMenu()}setQuality(e){this.quality.setMode(e,performance.now()),bt(Ks,String(e)),this.syncMenu()}setImmersive(e){this.immersive=e,document.body.classList.toggle("immersive",e),this.onResize()}buildUI(e){e.append(ie(`<div class="hud-top">
        <button class="pill" id="exp-btn" aria-haspopup="dialog"><span id="exp-name"></span><span class="caret">▼</span></button>
        <div class="stats" id="stats" aria-live="off"><div id="st-a">tick 0</div><div id="st-b">-- fps</div></div>
        <button class="icon-btn" id="zoom-reset" aria-label="Reset zoom" hidden>${Ue.zoomOut}</button>
        <button class="icon-btn" id="immersive-btn" aria-label="Immersive view">${Ue.expand}</button>
        <button class="icon-btn" id="menu-btn" aria-label="Menu">${Ue.menu}</button>
      </div>`),ie(`<button class="icon-btn exit-immersive" id="exit-immersive" aria-label="Show controls">${Ue.collapse}</button>`),ie('<div class="replay-banner" id="replay-banner">Replaying…</div>'),ie('<div class="toast" id="toast" role="status"></div>'),ie('<div class="bench-ov" id="bench-ov" role="status"><div><p>Benchmark running</p><p class="muted small" id="bench-msg"></p><p class="muted small">Keep the phone still and the screen on.</p><button class="btn" id="bench-stop">Stop</button></div></div>'),ie('<div id="safe-probe" aria-hidden="true"></div>'));const t=ie('<div class="dock" id="dock"></div>'),i=ie('<div class="row mats" id="mats" role="toolbar" aria-label="Material"></div>');for(const r of Fo)i.append(ie(`<button class="chip" data-mat="${r}" aria-pressed="false"><span class="sw" style="background:${Lo[r]}"></span>${fs[r]}</button>`));const s=ie('<div class="row tools" id="tools" role="toolbar" aria-label="Tools"></div>');for(const r of No)s.append(ie(`<button class="tool" data-tool="${r.id}" aria-pressed="false">${Ue[r.id]}<span>${r.label}</span></button>`));const o=ie(`<div class="row transport">
      <button class="tbtn" id="reset-btn" aria-label="Reset experiment">${Ue.reset}</button>
      <button class="tbtn" id="step-btn" aria-label="Single step">${Ue.step}</button>
      <button class="tbtn primary" id="play-btn" aria-label="Pause"></button>
      <button class="tbtn" id="speed-btn" aria-label="Speed">1x</button>
      <button class="tbtn" id="brush-btn" aria-label="Brush size"><span class="brush-dot"></span></button>
    </div>`);t.append(i,s,o),e.append(t),e.append(ie('<div class="scrim" id="scrim"></div>')),e.append(this.buildExperimentSheet(),this.buildMenuSheet(),this.buildBenchSheet()),C("#exp-btn").addEventListener("click",()=>this.openSheet("exp-sheet")),C("#menu-btn").addEventListener("click",()=>{this.refreshSlots(),this.syncMenu(),this.openSheet("menu-sheet")}),C("#scrim").addEventListener("click",()=>this.closeSheets()),C("#zoom-reset").addEventListener("click",()=>this.renderer.view.camera.reset()),C("#immersive-btn").addEventListener("click",()=>this.setImmersive(!0)),C("#exit-immersive").addEventListener("click",()=>this.setImmersive(!1)),i.addEventListener("click",r=>{const n=r.target.closest("[data-mat]");n&&(this.mat=Number(n.dataset.mat),this.tool="draw",this.syncControls())}),s.addEventListener("click",r=>{const n=r.target.closest("[data-tool]");n&&(this.tool=n.dataset.tool,this.syncControls())}),C("#play-btn").addEventListener("click",()=>{this.playing=!this.playing,this.syncControls()}),C("#step-btn").addEventListener("click",()=>{this.replay||(this.playing=!1,this.engine.tick(),this.dirty=!0,this.syncControls())}),C("#speed-btn").addEventListener("click",()=>{this.speedIdx=(this.speedIdx+1)%vt.length,this.syncControls()}),C("#brush-btn").addEventListener("click",()=>{this.brush=this.brush%4+1,this.syncControls()}),C("#reset-btn").addEventListener("click",()=>this.loadExperiment(this.engine.experimentId,this.engine.seed)),this.syncControls()}buildExperimentSheet(){const e=ie('<div class="sheet" id="exp-sheet" role="dialog" aria-label="Experiments"><div class="grab"></div><h2>Experiments</h2><div class="cards" id="exp-cards"></div></div>'),t=C("#exp-cards",e);return Ut.forEach((i,s)=>{const o=ie(`<button class="card" data-exp="${i.id}"><span class="t">${s+1}. ${i.name}</span><span class="d">${i.blurb}</span></button>`);o.addEventListener("click",()=>{this.loadExperiment(i.id,1),this.closeSheets()}),t.append(o)}),e}buildBenchSheet(){const e=ie(`<div class="sheet" id="bench-sheet" role="dialog" aria-label="Benchmark results"><div class="grab"></div>
      <h2>Benchmark</h2>
      <pre class="bench-out" id="bench-out"></pre>
      <div class="btn-row"><button class="btn accent" id="bench-copy">Copy results</button><button class="btn" id="bench-close">Close</button></div>
    </div>`);return C("#bench-copy",e).addEventListener("click",()=>{const t=C("#bench-out").textContent??"",i=()=>this.toast("Results copied","ok"),s=()=>{const o=document.createRange();o.selectNodeContents(C("#bench-out"));const r=window.getSelection();r?.removeAllRanges(),r?.addRange(o),this.toast(document.execCommand?.("copy")?"Results copied":"Select the text to copy it","")};navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(i,s):s()}),C("#bench-close",e).addEventListener("click",()=>this.closeSheets()),e}buildMenuSheet(){const e=ie(`<div class="sheet" id="menu-sheet" role="dialog" aria-label="Menu"><div class="grab"></div>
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
        <button data-q="auto">Auto</button>${nt.map((i,s)=>`<button data-q="${s}">${i.name}</button>`).join("")}
      </div>
      <p class="muted small" id="gfx-note"></p>
      <div class="row-between"><span>Matter dynamics</span><button class="switch" id="dyn-view" role="switch" aria-checked="true" aria-label="Matter dynamics"></button></div>
      <h3>v8 rendering</h3>
      ${Ve.map(i=>`<div class="row-between"><span>${i.name} <span class="muted small" id="fx8v-${i.bit}"></span></span><button class="switch" id="fx8-${i.bit}" role="switch" aria-checked="true" aria-label="${i.name}"></button></div>
      <input class="range" id="fx8s-${i.bit}" type="range" min="0" max="${i.max}" step="5" aria-label="${i.name} strength" />`).join("")}
      <div class="row-between"><span>Surface mesh</span><div class="seg" id="mesh8" style="min-width:150px"><button data-m="fine">Fine</button><button data-m="light">Light</button></div></div>
      <div class="row-between"><span>Heat overlay</span><button class="switch" id="heat-view" role="switch" aria-checked="false" aria-label="Heat overlay"></button></div>
      <h3>Run</h3>
      <div class="btn-row"><button class="btn" id="reseed-btn">New random seed</button><button class="btn" id="bench-btn">Benchmark</button></div>
      <div class="btn-row"><button class="btn" id="bench8-btn">Benchmark v8 effects</button></div>
      <div class="btn-row"><button class="btn" id="prof8-btn">Profile v8 frame</button></div>
      <p class="muted" id="about"></p>
    </div>`);C("#save-btn",e).addEventListener("click",()=>void this.saveSlot()),C("#replay-btn",e).addEventListener("click",()=>{this.closeSheets(),this.startReplay()}),C("#grav",e).addEventListener("click",i=>{const s=i.target.closest("[data-g]");if(!s)return;const[o,r]=(s.dataset.g??"0,1").split(",").map(Number);this.engine.queue({k:"param",key:"gx",value:o}),this.engine.queue({k:"param",key:"gy",value:r}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),C("#mut",e).addEventListener("change",i=>{this.engine.queue({k:"param",key:"mutation",value:Number(i.target.value)}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),C("#rend",e).addEventListener("click",i=>{const s=i.target.closest("[data-r]");s&&this.switchRenderer(s.dataset.r)}),C("#qual",e).addEventListener("click",i=>{const s=i.target.closest("[data-q]");s&&this.setQuality(s.dataset.q==="auto"?"auto":Number(s.dataset.q))}),C("#heat-view",e).addEventListener("click",()=>{this.renderer.heatView=!this.renderer.heatView,this.syncMenu()}),C("#dyn-view",e).addEventListener("click",()=>{const i=this.renderer;this.renderer.kind!=="engine"||i.dynamics===void 0||(i.dynamics=!i.dynamics,bt(Qs,i.dynamics?"1":"0"),this.syncMenu())}),e.querySelectorAll("#mesh8 [data-m]").forEach(i=>i.addEventListener("click",()=>{if(this.renderer.kind!=="engine")return;const s=i.dataset.m==="light";this.renderer.forceDensity=s?1:void 0,bt(Zs,s?"light":"fine"),this.syncMenu()}));const t=i=>bt(yi,JSON.stringify({fx:i.fx8,s:Ve.map(s=>+i.s8[s.idx].toFixed(2))}));for(const i of Ve)C(`#fx8-${i.bit}`,e).addEventListener("click",()=>{if(this.renderer.kind!=="engine")return;const s=this.renderer;s.fx8^=i.bit,t(s),this.syncMenu()}),C(`#fx8s-${i.bit}`,e).addEventListener("input",s=>{if(this.renderer.kind!=="engine")return;const o=this.renderer;o.s8[i.idx]=Number(s.target.value)/100,t(o),this.syncMenu()});return C("#bench-btn",e).addEventListener("click",()=>void this.runBenchmark()),C("#bench8-btn",e).addEventListener("click",()=>void this.runBenchmark({effects:!0})),C("#prof8-btn",e).addEventListener("click",()=>void this.runBenchmark({profile:!0,settle:1e3,measure:4e3})),C("#reseed-btn",e).addEventListener("click",()=>{this.loadExperiment(this.engine.experimentId,Date.now()%1e6+2),this.closeSheets()}),e}openSheet(e){this.closeSheets(),C("#scrim").classList.add("open"),C("#"+e).classList.add("open")}closeSheets(){C("#scrim").classList.remove("open"),document.querySelectorAll(".sheet.open").forEach(e=>e.classList.remove("open"))}syncControls(){document.querySelectorAll("[data-tool]").forEach(o=>o.setAttribute("aria-pressed",String(o.dataset.tool===this.tool))),document.querySelectorAll("[data-mat]").forEach(o=>o.setAttribute("aria-pressed",String(this.tool==="draw"&&Number(o.dataset.mat)===this.mat)));const e=C("#play-btn");e.innerHTML=this.playing?`${Ue.pause}<span>Pause</span>`:`${Ue.play}<span>Play</span>`,e.setAttribute("aria-label",this.playing?"Pause":"Play"),e.classList.toggle("paused",!this.playing),C("#speed-btn").textContent=`${vt[this.speedIdx]}x`;const t=C(".brush-dot"),i=4+this.brush*4;t.style.width=t.style.height=`${i}px`,C("#brush-btn").setAttribute("aria-label",`Brush size ${this.brush}`);const s=Ie(this.engine.experimentId);C("#exp-name").textContent=s.name,document.querySelectorAll("[data-exp]").forEach(o=>o.setAttribute("aria-current",String(o.dataset.exp===s.id)))}syncMenu(){const e=this.engine.world.params;document.querySelectorAll("#grav [data-g]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.g===`${e.gx},${e.gy}`))),C("#mut").value=String(e.mutation),C("#mut-val").textContent=`(${(e.mutation/10).toFixed(1)}%)`,C("#heat-view").setAttribute("aria-checked",String(this.renderer.heatView));const t=this.renderer.kind,i=C("#dyn-view");i.setAttribute("aria-checked",String(t==="engine"&&this.renderer.dynamics)),i.disabled=t!=="engine";{const n=t==="engine"&&this.renderer.forceDensity===1;document.querySelectorAll("#mesh8 [data-m]").forEach(c=>{c.setAttribute("aria-pressed",String(c.dataset.m==="light"===n)),c.disabled=t!=="engine"})}for(const n of Ve){const c=t==="engine"?this.renderer:null,h=!!c&&(c.fx8&n.bit)!==0,f=C(`#fx8-${n.bit}`);f.setAttribute("aria-checked",String(h)),f.disabled=!c;const d=C(`#fx8s-${n.bit}`),u=c?Math.round(c.s8[n.idx]*100):n.def;d.value=String(u),d.disabled=!h,C(`#fx8v-${n.bit}`).textContent=h?`${u}%`:"off"}C("#bench-btn").disabled=t!=="engine",C("#bench8-btn").disabled=t!=="engine",C("#prof8-btn").disabled=t!=="engine";const s=t!=="classic",o=t==="engine"?"engine":t==="living"?"living":t==="gl"?"enhanced":"classic";document.querySelectorAll("#rend [data-r]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.r===o))),document.querySelectorAll("#qual [data-q]").forEach(n=>{n.setAttribute("aria-pressed",String(n.dataset.q===String(this.quality.mode))),n.disabled=!s}),C("#gfx-note").textContent=this.rendererNote||(s?`${t==="engine"?"MORPH Engine (3D)":t==="living"?"Living matter (v3)":"WebGL 2 (v2)"} · ${(t==="engine"?zt:t==="living"?ts:nt)[this.quality.level].name}${t==="engine"&&this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}${this.quality.mode==="auto"?" (auto)":""}${this.quality.thermal?" · sustained-load hold":""}`:"Canvas 2D (v1 look)");const r="serviceWorker"in navigator?navigator.serviceWorker.controller?"Available offline.":"Offline cache not active yet.":"Offline mode not supported here.";C("#about").textContent=`v8.2.10-exp.1 · seed ${this.engine.seed} · ${r}`}toast(e,t="",i=2600){const s=C("#toast");s.textContent=e,s.className=`toast show ${t}`,clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>s.classList.remove("show"),i)}loadExperiment(e,t){this.replay=null,C("#replay-banner").classList.remove("on"),this.engine.reset(e,t),this.renderer.snap?.(),this.acc=0,this.dirty=!0,this.syncControls(),this.toast(Ie(e).hint,"",3600)}currentSaveBytes(){const e=this.engine;return Ki(Wi(Ie(e.experimentId).name,e.experimentId,e.seed,e.world,e.base,e.log))}async autosave(){if(!(!this.dirty||this.replay||this.bench)){this.dirty=!1;try{const e=await this.currentSaveBytes();await Xs({id:"autosave",name:"Autosave",createdAt:new Date().toISOString(),experimentId:this.engine.experimentId,tick:this.engine.world.tick,bytes:e})}catch(e){this.dirty=!0,console.warn("autosave failed",e)}}}async saveSlot(){try{const e=await this.currentSaveBytes(),t=`slot-${Date.now()}`,i=Ie(this.engine.experimentId);await Xs({id:t,name:i.name,createdAt:new Date().toISOString(),experimentId:i.id,tick:this.engine.world.tick,bytes:e}),So(),this.toast(`Saved ${i.name} at tick ${this.engine.world.tick}`,"ok"),await this.refreshSlots()}catch(e){this.toast(`Save failed: ${e.message}`,"err",4e3)}}async loadSlot(e,t=!1){try{const i=await To(e);if(!i)throw new Error("Save not found");const s=await Qi(i.bytes);return Ie(s.experimentId),this.engine=wt.fromWorlds(s.experimentId,s.seed,s.current,s.base,s.log),this.renderer.snap?.(),this.replay=null,this.acc=0,this.syncControls(),t||(this.toast(`Loaded ${s.name} · tick ${s.current.tick}`,"ok"),this.closeSheets()),!0}catch(i){return t||this.toast(`Could not load: ${i.message}`,"err",4e3),!1}}async refreshSlots(){const e=C("#slots");let t=[];try{t=await Mo()}catch{e.innerHTML='<p class="muted">Storage is unavailable in this browser mode.</p>';return}e.innerHTML=t.length?"":'<p class="muted">No saves yet.</p>';for(const i of t){const s=new Date(i.createdAt).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),o=ie(`<div class="slot" data-slot="${i.id}"><div class="meta"><div class="n"></div><div class="s"></div></div>
        <button class="btn" data-act="load">Load</button>${i.id==="autosave"?"":'<button class="btn del" data-act="del" aria-label="Delete save">✕</button>'}</div>`);C(".n",o).textContent=i.name,C(".s",o).textContent=`${s} · tick ${i.tick} · ${(i.size/1024).toFixed(0)} KB`,o.addEventListener("click",async r=>{const n=r.target.closest("[data-act]");n&&(n.dataset.act==="load"?await this.loadSlot(i.id):(await Ro(i.id),await this.refreshSlots()))}),e.append(o)}}startReplay(){this.engine.flush();const e=this.engine;if(e.world.tick===e.base.tick){this.toast("Nothing to replay yet.");return}const t=Vt(e.base);for(ai(t,e.base),this.replay={world:t,log:e.log.slice(),li:0,target:e.world.tick,expectHash:e.hash()};this.replay.li<this.replay.log.length&&this.replay.log[this.replay.li].t<t.tick;)this.replay.li++;C("#replay-banner").classList.add("on")}advanceReplay(e){const t=this.replay;if(t){for(let i=0;i<e&&t.world.tick<t.target;i++){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)Tt(t.world,t.log[t.li++]);os(t.world)}if(C("#replay-banner").textContent=`Replaying ${t.world.tick} / ${t.target}`,t.world.tick>=t.target){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)Tt(t.world,t.log[t.li++]);const i=Mt(t.world),s=i===t.expectHash;this.replay=null,C("#replay-banner").classList.remove("on"),window.__morphLastReplay={ok:s,got:i,expected:t.expectHash,tick:t.target},this.toast(s?`Replay matched exactly (hash ${i})`:`Replay mismatch: ${i} ≠ ${t.expectHash}`,s?"ok":"err",4200)}}}bindCanvas(e){const t=r=>{const n=e.getBoundingClientRect();return{x:r.clientX-n.left,y:r.clientY-n.top}},i=()=>{const r=[...this.touches.values()],n=r[0],c=r[1];return{cx:(n.x+c.x)/2,cy:(n.y+c.y)/2,d:Math.max(8,Math.hypot(n.x-c.x,n.y-c.y))}},s=r=>{const n=this.pendingStroke;!n||n.id!==r||(clearTimeout(n.timer),this.pendingStroke=null,!(this.replay||this.gestureLock)&&(this.strokeCount++,this.pointers.set(r,n.c),this.brushAt(n.c.x,n.c.y,0,0)))};e.addEventListener("pointerdown",r=>{if(r.preventDefault(),e.setPointerCapture(r.pointerId),this.touches.set(r.pointerId,t(r)),this.touches.size>=2){this.pendingStroke&&clearTimeout(this.pendingStroke.timer),this.pendingStroke=null,this.pointers.clear(),this.gestureLock=!0,this.renderer.setTouch(0,0,!1),this.gesture=i();return}if(this.replay||this.gestureLock)return;const n=t(r),c=this.renderer.view.toCell(n.x,n.y);if(!c)return;const h=this.renderer.view.toGrid(n.x,n.y);if(this.renderer.setTouch(h.x,h.y,!0),this.noteInput(r),r.pointerType!=="touch"){this.strokeCount++,this.pointers.set(r.pointerId,c),this.brushAt(c.x,c.y,0,0);return}const f=r.pointerId;this.pendingStroke={id:f,c,timer:window.setTimeout(()=>s(f),ko)}}),e.addEventListener("pointermove",r=>{if(this.touches.has(r.pointerId)&&this.touches.set(r.pointerId,t(r)),this.gesture&&this.touches.size>=2){r.preventDefault();const p=i(),y=this.renderer.view.camera,E=this.renderer.view.toGrid(this.gesture.cx,this.gesture.cy);y.zoomAt(p.d/this.gesture.d,E.x,E.y,!0);const M=this.renderer.view.rect.scale;y.pan((p.cx-this.gesture.cx)/M,(p.cy-this.gesture.cy)/M,!0),this.gesture=p;return}if(this.pendingStroke?.id===r.pointerId){const p=t(r),y=this.renderer.view.toCell(p.x,p.y),E=this.pendingStroke.c;y&&(y.x!==E.x||y.y!==E.y)&&s(r.pointerId)}const n=this.pointers.get(r.pointerId);if(!n||this.replay)return;r.preventDefault();const c=t(r),h=this.renderer.view.toGrid(c.x,c.y);this.renderer.setTouch(h.x,h.y,!0),this.noteInput(r);const f=this.renderer.view.toCell(c.x,c.y);if(!f)return;const d=f.x-n.x,u=f.y-n.y,v=Math.max(Math.abs(d),Math.abs(u));if(v===0)return;const b=Math.max(1,Math.floor(this.brush/2)),g=Math.ceil(v/b);for(let p=1;p<=g;p++)this.brushAt(Math.round(n.x+d*p/g),Math.round(n.y+u*p/g),d,u);this.pointers.set(r.pointerId,f)});const o=r=>{r.type==="pointerup"?s(r.pointerId):this.pendingStroke?.id===r.pointerId&&(clearTimeout(this.pendingStroke.timer),this.pendingStroke=null),this.pointers.delete(r.pointerId),this.touches.delete(r.pointerId),this.touches.size<2&&(this.gesture=null),this.touches.size===0&&(this.gestureLock=!1),this.pointers.size===0&&this.renderer.setTouch(0,0,!1)};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("wheel",r=>{r.preventDefault();const n=e.getBoundingClientRect(),c=this.renderer.view.toGrid(r.clientX-n.left,r.clientY-n.top);this.renderer.view.camera.zoomAt(Math.exp(-r.deltaY*.0015),c.x,c.y)},{passive:!1}),document.addEventListener("gesturestart",r=>r.preventDefault())}brushAt(e,t,i,s){if(this.tool==="push"&&i===0&&s===0)return;const o=this.mat===m.CRYSTAL?this.strokeCount&3:this.mat===m.REPLICATOR?2:0;this.engine.queue({k:"brush",tool:this.tool,mat:this.tool==="draw"?this.mat:void 0,gene:o,x:e,y:t,r:this.brush-1,dx:Math.sign(i),dy:Math.sign(s)}),this.dirty=!0}onResize(){const e=window.visualViewport,t=Math.round(e?.width??window.innerWidth),i=Math.round(e?.height??window.innerHeight),s=C(".hud-top").getBoundingClientRect().bottom-4,o=C("#dock").getBoundingClientRect(),r=Math.min(window.devicePixelRatio||1,3);if(this.immersive)this.renderer.resize(t,i,r,0,0);else if(o.top<i/2){const n=C("#safe-probe").getBoundingClientRect();this.renderer.resize(t,i,r,Math.max(0,s),n.height+4,Math.max(0,t-o.left+2),n.width)}else this.renderer.resize(t,i,r,Math.max(0,s),Math.max(0,i-o.top+2))}start(){const e=t=>t.addEventListener("scroll",()=>{(t.scrollTop||t.scrollLeft)&&t.scrollTo(0,0)},{passive:!0});e(document.documentElement),e(document.body),e(this.root),window.addEventListener("scroll",()=>{(window.scrollX||window.scrollY)&&window.scrollTo(0,0)},{passive:!0}),requestAnimationFrame(this.frame)}async runBenchmark(e={}){if(this.bench||this.renderer.kind!=="engine"||this.replay)return"";const t=e.settle??1500,i=e.measure??6e3,s=Ut.filter(w=>!e.scenes||e.scenes.includes(w.id));await this.autosave(),this.closeSheets();const o=this.renderer,r={engine:this.engine,playing:this.playing,speedIdx:this.speedIdx,mode:this.quality.mode,v7:o.v7,fx8:o.fx8,mesh:o.forceDensity,ebrArmed:o.ebrArmed},n=o.forceDensity===1?"Light":"Fine",c=o.fx8||is,h=this.bench={rec:null,work:null,stop:!1},f=C("#bench-ov");f.classList.add("on"),C("#bench-stop").onclick=()=>{h.stop=!0};const d=w=>new Promise(A=>setTimeout(A,w)),u=e.profile?[{label:"full frame",v7:!0,fx:c,auto:!1,mesh:"light"},{label:"flat living",v7:!0,fx:c,auto:!1,mesh:"light",dbg:1},{label:"no cell pattern",v7:!0,fx:c,auto:!1,mesh:"light",dbg:4},{label:"flat plate",v7:!0,fx:c,auto:!1,mesh:"light",dbg:2},{label:"half res",v7:!0,fx:c,auto:!1,mesh:"light",scale:.5},{label:"no surface",v7:!0,fx:c,auto:!1,skip:["surface"],mesh:"light"}]:e.effects?[{label:"v7 High",v7:!0,fx:0,auto:!1},{label:"v8 High",v7:!0,fx:c,auto:!1},{label:"v7 Auto",v7:!0,fx:0,auto:!0,live:!0},{label:"v8 Auto",v7:!0,fx:c,auto:!0,live:!0},{label:"v8 flat plate",v7:!0,fx:c,auto:!1,dbg:2}]:[{label:"v7 High",v7:!0,fx:0,auto:!1},{label:"v8 High",v7:!0,fx:c,auto:!1},{label:"v8 Auto",v7:!0,fx:c,auto:!0}],v=[],b=e.effects||e.profile?["ebr","shed8"].filter(w=>!o.off7.has(w)):[];for(const w of b)o.off7.add(w);const g=e.effects||e.profile?2:1;let p=[];const y=e.effects||e.profile,E=s.length*(u.length*g+(y?1:0));let M=0;try{for(const[w,A]of s.entries()){const x={id:A.id,name:A.name,fps:[],p95:[],work:[],settled:"",reps:u.map(()=>[]),phases:[]};v.push(x);const k=u.map((F,P)=>P),T=e.effects||e.profile?[...k,...k.slice().reverse()]:w%2===0?[0,1,2]:[1,0,2],D=(y?[-1]:[]).concat(T);for(const F of D){const P=F===-1,fe=P?T[0]:F,se=u[fe];if(h.stop)break;M++,C("#bench-msg").textContent=`${M}/${E} · ${A.name} · ${P?"warm-up":se.label}`,o.v7=se.v7,o.fx8=se.fx,this.engine=new wt(A.id,1);for(let Q=0;Q<300;Q++)this.engine.tick();if(o.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.playing=!0,this.speedIdx=vt.indexOf(1),this.quality.setMode(se.auto?"auto":2,performance.now()),this.quality.forceScale=se.scale,o.forceDensity=se.mesh?se.mesh==="light"?1:void 0:r.mesh,o.dbg8=se.dbg??0,se.live){for(const Q of b)o.off7.delete(Q);o.ebrArmed=!1}else for(const Q of b)o.off7.add(Q);p=(se.skip??[]).filter(Q=>!o.skip.has(Q));for(const Q of p)o.skip.add(Q);se.auto&&(this.quality.level=2),await d(se.auto?t*2:t),h.rec=[],h.work=[],await d(P?Math.min(i,2e3):i);for(const Q of p)o.skip.delete(Q);if(p=[],P){h.rec=h.work=null,this.quality.forceScale=void 0;continue}const Me=h.rec.slice(1),ve=h.work.slice(1);h.rec=h.work=null;const Ye=Me.reduce((Q,Ee)=>Q+Ee,0),Oe=Me.slice().sort((Q,Ee)=>Q-Ee);x.fps[fe]=Me.length?Me.length*1e3/Ye:0,x.p95[fe]=Oe[Math.floor(Oe.length*.95)]??0,x.work[fe]=ve.length?ve.reduce((Q,Ee)=>Q+Ee,0)/ve.length:0,x.reps[fe].push({fps:x.fps[fe],p95:x.p95[fe],work:x.work[fe]}),this.quality.forceScale=void 0,se.auto&&(x.settled=`${zt[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`,(x.settledBy??(x.settledBy={}))[se.label]=x.settled)}}}finally{this.engine=r.engine,o.v7=r.v7,o.fx8=r.fx8,o.forceDensity=r.mesh,o.dbg8=0,o.profile=!1,o.phaseSum=null;for(const w of p)o.skip.delete(w);for(const w of b)o.off7.delete(w);o.ebrArmed=r.ebrArmed,this.quality.forceScale=void 0,this.quality.setMode(r.mode,performance.now()),this.playing=r.playing,this.speedIdx=r.speedIdx,o.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.bench=null,f.classList.remove("on"),this.syncControls(),this.syncMenu()}const _=w=>w===void 0||w<=0?"  n/a":w.toFixed(1).padStart(5),R=[`MORPH v8.2.10-exp.1 benchmark ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC${h.stop?" (stopped early)":""}`,`Device: ${navigator.userAgent.replace(/^Mozilla\/5\.0 /,"").slice(0,110)}`,`Screen ${screen.width}x${screen.height} @${devicePixelRatio}x, sim 1x, ${i/1e3} s per run`,`v8 effects ${c} (${Ve.map(w=>`${w.name} ${Math.round(o.s8[w.idx]*100)}%`).join(", ")}); surface mesh ${e.profile?"Light":n}`],S=v.filter(w=>u.every((A,x)=>w.fps[x]!==void 0));if(e.profile){R[0]=R[0].replace(" benchmark "," frame profile ");const w=(T,D)=>T.length?T.reduce((F,P)=>F+P[D],0)/T.length:-1,A=T=>T.length>1?Math.abs(T[0].fps-T[T.length-1].fps)/2:0;for(const T of v)u.forEach((D,F)=>{T.reps[F].length&&(T.fps[F]=w(T.reps[F],"fps"),T.p95[F]=w(T.reps[F],"p95"),T.work[F]=w(T.reps[F],"work"))});R.push("All eight effects, fixed High, busy-frame resolution drop and effect shedding held off; one uncounted warm-up per scene, then each run twice (mirrored)."),R.push("Each column simplifies or removes one part of the frame (flat living, no cell pattern and flat plate are test-only shading; half res draws a quarter of the pixels). Per cell: fps ± half the difference of the two runs (CPU ms per frame);"),R.push("below each scene, the ms per frame that taking the part away saved (its cost):"),R.push(`Scene               ${u.map(T=>T.label.padEnd(17)).join("| ")}`);const x=T=>T>0?T.toFixed(1):"n/a";for(const T of v){R.push(`${T.name.padEnd(19)} ${u.map((F,P)=>(T.reps[P].length?`${x(T.fps[P])}±${A(T.reps[P]).toFixed(1)} (${x(T.work[P])})`:"n/a").padEnd(17)).join("| ")}`);const D=T.fps[0]>0?1e3/T.fps[0]:NaN;R.push(`${"  saves ms".padEnd(19)} ${u.map((F,P)=>(P===0?`${x(D)} ms frame`:T.fps[P]>0?(D-1e3/T.fps[P]).toFixed(1):"n/a").padEnd(17)).join("| ")}`)}const k=R.join(`
`);return C("#bench-out").textContent=k,this.openSheet("bench-sheet"),k}if(e.effects){R[0]=R[0].replace(" benchmark "," v8 effects benchmark ");const w=(T,D)=>T.length?T.reduce((F,P)=>F+P[D],0)/T.length:-1,A=T=>T.length>1?Math.abs(T[0].fps-T[T.length-1].fps)/2:0;for(const T of v)u.forEach((D,F)=>{T.reps[F].length&&(T.fps[F]=w(T.reps[F],"fps"),T.p95[F]=w(T.reps[F],"p95"),T.work[F]=w(T.reps[F],"work"))});R.push("High columns: fixed High, busy-frame resolution drop and effect shedding held off (cost). Auto columns: as in normal use (auto quality, resolution drop and shedding armed). v8 flat plate is test-only shading. One uncounted warm-up per scene, then each run twice (A..E then E..A). v7 columns draw exactly the v7 frame."),R.push("Per cell: fps ± half the difference of the two runs (p95 frame ms, CPU ms per frame):"),R.push(`Scene               ${u.map(T=>T.label.padEnd(21)).join("| ")}`);const x=T=>T>0?T.toFixed(1):"n/a";for(const T of v)R.push(`${T.name.padEnd(19)} ${u.map((D,F)=>(T.reps[F].length?`${x(T.fps[F])}±${A(T.reps[F]).toFixed(1)} (${Math.round(T.p95[F])}, ${x(T.work[F])})`:"n/a").padEnd(21)).join("| ")}`);if(S.length){const T=D=>S.reduce((F,P)=>F+P.fps[D],0)/S.length;R.push(`Average fps: ${u.map((D,F)=>`${D.label} ${T(F).toFixed(1)}`).join(", ")}`)}u.some(T=>T.live)&&R.push(`Auto settled at: ${v.map(T=>`${T.name} ${u.filter(D=>D.live).map(D=>`${D.label.split(" ")[0]} ${T.settledBy?.[D.label]??"n/a"}`).join(" / ")}`).join("; ")}`);const k=R.join(`
`);return C("#bench-out").textContent=k,this.openSheet("bench-sheet"),k}R.push("Scene               v7 High fps (p95 ms) | v8 High fps (p95 ms) | v8 Auto fps, settles at");for(const w of v)R.push(`${w.name.padEnd(19)} ${_(w.fps[0])} (${_(w.p95[0])})       | ${_(w.fps[1])} (${_(w.p95[1])})       | ${_(w.fps[2])}  ${w.settled}`);if(S.length){const w=A=>S.reduce((x,k)=>x+k.fps[A],0)/S.length;R.push(`Average fps: v7 High ${w(0).toFixed(1)}, v8 High ${w(1).toFixed(1)}, v8 Auto ${w(2).toFixed(1)}`)}const L=R.join(`
`);return C("#bench-out").textContent=L,this.openSheet("bench-sheet"),L}debug(){const e=this.engine.world,t=this.frameTimes.slice().sort((i,s)=>i-s);return{experiment:this.engine.experimentId,tick:e.tick,hash:this.engine.hash(),playing:this.playing,tool:this.tool,mat:this.mat,logLength:this.engine.log.length,counts:Object.fromEntries([1,2,3,4,5,6].map(i=>[fs[i],Yi(e,i)])),fps:this.fps,stepMs:this.stepMs,drawMs:this.drawMs,frameP50:t[Math.floor(t.length*.5)]??0,frameP95:t[Math.floor(t.length*.95)]??0,rect:this.renderer.view.rect,zoom:this.renderer.view.camera.zoom,render:this.renderer.stats(),replaying:!!this.replay,swControlled:!!navigator.serviceWorker?.controller}}}async function Uo(){const a=new Po(document.getElementById("app"));window.__morph=a,await a.loadSlot("autosave",!0)?a.toast(`Resumed ${Ie(a.engine.experimentId).name} at tick ${a.engine.world.tick}`):a.toast(Ie(a.engine.experimentId).hint,"",3600),a.start(),new URLSearchParams(location.search).has("debug")&&Mi(()=>import("./debug-o7UEOvGL.js"),[],import.meta.url).then(t=>t.installDebug(a));try{sessionStorage.removeItem("morph.v7.bridge")}catch{}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(t=>console.warn("SW registration failed",t))}Uo();window.__morphReplayLog=oi;window.__morphHash=Mt;function Js(a){return a==="engine"||a==="v4"||a==="v5"||a==="v6"||a==="v7"?"engine":a==="living"||a==="v3"?"living":a==="enhanced"||a==="gl"||a==="v2"?"enhanced":a==="classic"?"classic":null}export{Ut as E,xi as G,zt as a};
