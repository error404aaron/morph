var lr=Object.defineProperty;var cr=(s,e,t)=>e in s?lr(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var m=(s,e,t)=>cr(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=t(i);fetch(i.href,o)}})();const hr="modulepreload",fr=function(s,e){return new URL(s,e).href},In={},ur=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let a=function(h){return Promise.all(h.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const r=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");i=a(t.map(h=>{if(h=fr(h,n),h in In)return;In[h]=!0;const f=h.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(!!n)for(let g=r.length-1;g>=0;g--){const p=r[g];if(p.href===h&&(!f||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const v=document.createElement("link");if(v.rel=f?"stylesheet":hr,f||(v.as="script"),v.crossOrigin="",v.href=h,l&&v.setAttribute("nonce",l),document.head.appendChild(v),f)return new Promise((g,p)=>{v.addEventListener("load",g),v.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${h}`)))})}))}function o(a){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=a,window.dispatchEvent(r),!r.defaultPrevented)throw a}return i.then(a=>{for(const r of a||[])r.status==="rejected"&&o(r.reason);return e().catch(o)})},y={EMPTY:0,WALL:1,FEED:2,CRYSTAL:3,MESH:4,REPLICATOR:5,HEATER:6},qn={0:"Empty",1:"Wall",2:"Feed",3:"Crystal",4:"Mesh",5:"Replicator",6:"Heater"},Jt={CRYSTAL_MELT:.72,CRYSTAL_GROW_MAX:.55,MESH_BURN:.8,MESH_REPAIR_MAX:.6,REPL_KILL_BASE:.45,REPL_KILL_STEP:.12},zs=s=>s&7,Ws=s=>s>>3&3,ws=s=>s>>5&7,dr=s=>50+ws(s)*25,mr=s=>500+ws(s)*60,vr=s=>Jt.REPL_KILL_BASE+Ws(s)*Jt.REPL_KILL_STEP,yt=[1,1,0,-1,-1,-1,0,1],_t=[0,1,1,1,0,-1,-1,-1],ma=[[0,2,4,6],[1,3,5,7],[0,1,3,4,5,7],[0,1,2,3,4,5,6,7]];function wn(s){const e=new Uint32Array(4);let t=s>>>0;for(let n=0;n<4;n++){t=t+2654435769>>>0;let i=t;i=Math.imul(i^i>>>16,2246822507)>>>0,i=Math.imul(i^i>>>13,3266489909)>>>0,e[n]=(i^i>>>16)>>>0}return(e[0]|e[1]|e[2]|e[3])===0&&(e[0]=1),e}function ss(s){const e=Math.imul(On(Math.imul(s[1],5),7),9)>>>0,t=s[1]<<9;return s[2]^=s[0],s[3]^=s[1],s[1]^=s[2],s[0]^=s[3],s[2]^=t,s[3]=On(s[3],11),e}function On(s,e){return(s<<e|s>>>32-e)>>>0}function ye(s,e){return(ss(s)>>>16)*e>>>16}function wt(s,e){return ss(s)>>>16<e}const En=s=>({...s,shape:s.shape.slice(),at:s.at.slice()}),zn=[0,1608,3216,4821,6424,8022,9616,11204,12785,14359,15924,17479,19024,20557,22078,23586,25080,26558,28020,29466,30893,32303,33692,35062,36410,37736,39040,40320,41576,42806,44011,45190,46341,47464,48559,49624,50660,51665,52639,53581,54491,55368,56212,57022,57798,58538,59244,59914,60547,61145,61705,62228,62714,63162,63572,63944,64277,64571,64827,65043,65220,65358,65457,65516,65536],pr=[0,804,1609,2414,3220,4026,4834,5644,6455,7268,8083,8901,9721,10545,11372,12202,13036,13874,14717,15564,16416,17273,18136,19005,19880,20762,21650,22546,23449,24360,25280,26208,27146,28093,29050,30018,30996,31986,32988,34002,35030,36071,37126,38196,39281,40382,41500,42636,43790,44963,46156,47369,48605,49863,51145,52451,53784,55144,56532,57950,59398,60880,62395,63947,65536],Vn=1024,gr=896,xr=1024,va=6,br=3,Gi=(s,e)=>{const t=e>>4,n=e&15;return t>=64?s[64]:s[t]+((s[t+1]-s[t])*n>>4)},Wi=(s,e)=>Math.floor((s*e+32768)/65536);function Hn(s,e,t,n,i,o,a){const{gx:r,gy:c}=s.params;if(r!==0&&c!==0)return;const l=s.w,h=c*l+r,f=o[t[n]],u=N=>c!==0?N%l:N/l|0,d=N=>c!==0?-c*(N/l|0):-r*(N%l);let v=1<<30,g=-1073741824,p=1<<30,x=-1073741824,b=0,A=0,_=0,R=0;for(let N=n;N<i;N++){const P=t[N],q=u(P),M=d(P),C=P+h;b+=q,A+=M,_+=q*q,R+=M*M,M<v&&(v=M),M>g&&(g=M),C>=0&&C<s.n&&o[C]!==f&&(s.type[C]!==y.EMPTY||e.ice[C]>=Gt&&o[C]===1)&&(q<p&&(p=q),q>x&&(x=q))}const w=i-n,S=g-v+1;if(S<va)return;let k,E,T;if(a){if(R*w-A*A<=2*(_*w-b*b))return;k=0,E=Math.floor(b/w),T=Math.floor(A/w)}else{if(x<p||!(b<p*w||b>x*w)&&S<=(x-p+1)*3)return;k=Math.sign(b*2-(p+x)*w),E=k<0?p:x,T=0}if(k===0&&(k=wt(e.rng,32768)?1:-1,!a&&k<0&&(E=p)),!a){T=1<<30;for(let N=n;N<i;N++)u(t[N])===E&&d(t[N])<T&&(T=d(t[N]))}const L=[],U=[];for(let N=n;N<i;N++)L.push((u(t[N])-E)*k,d(t[N])-T),U.push(t[N]);e.tips.push({p:c!==0?-c*T*l+E:E*l-r*T,dir:k,g:h,a:0,v:0,shape:L,at:U})}function yr(s,e){const t=s.params.gy*s.w+s.params.gx;e.tips=e.tips.filter(n=>n.g===t&&_r(s,e,n))}function _r(s,e,t){const{ice:n}=e,{type:i}=s,o=s.w,a=s.h,r=e.out;let c=0,l=1;for(let b=0;b<t.at.length;b++)n[t.at[b]]!==0&&(t.at[c]=t.at[b],t.shape[c*2]=t.shape[b*2],t.shape[c*2+1]=t.shape[b*2+1],l=Math.max(l,Math.abs(t.shape[b*2+1])),c++);if(t.at.length=c,t.shape.length=c*2,c<va)return!1;const h=Gi(zn,t.a);t.v=Math.min(xr,t.v+Math.max(1,Math.floor(gr*(h+8192)/65536/l))),t.a=Math.min(Vn,t.a+(t.v>>4));const f=Gi(zn,t.a),u=Gi(pr,t.a),d=s.params.gy!==0,v=t.p%o,g=t.p/o|0;r.fill(0);for(const b of t.at)r[b]=1;const p=new Array(c),x=b=>{let A=0;for(let _=0;_<c;_++){let R=t.shape[_*2],w=t.shape[_*2+1];R+=Wi(w,u),w-=Wi(R,f),R+=Wi(w,u),w+=b;const S=d?v+R*t.dir:v-s.params.gx*w,k=d?g-s.params.gy*w:g+R*t.dir;if(S<0||k<0||S>=o||k>=a)return!1;const E=k*o+S;if(i[E]!==y.EMPTY||n[E]>=Gt&&r[E]===0&&++A>br)return!1;p[_]=E}return!0};return!x(0)&&!x(1)&&!x(2)?($n(s,e,t),!1):(pa(s,e,t.at,p,r),t.at=p,t.a<Vn?!0:($n(s,e,t),!1))}function $n(s,e,t){const n=e.out;n.fill(0);for(const o of t.at)n[o]=1;const i=t.at.map(o=>o-t.g);for(const o of i)if(o<0||o>=s.n||s.type[o]!==y.EMPTY||n[o]===0&&(e.liq[o]<=I>>1||e.ice[o]>=Gt))return;pa(s,e,t.at,i,n),t.at=i}function pa(s,e,t,n,i){const o=[e.liq,e.ice,e.vap,e.kind,e.sed,e.cls,s.temp],a=[];for(const c of n)i[c]===0&&a.push(c),i[c]=2;const r=t.filter(c=>i[c]===1);for(const c of o){const l=t.map(f=>c[f]),h=a.map(f=>c[f]);for(let f=0;f<n.length;f++)c[n[f]]=l[f];for(let f=0;f<r.length;f++)c[r[f]]=h[f]}}const I=1<<20,gi=I>>8,$e=I>>2,Es=($e>>3)*3,Qs=I>>6,wr=I>>4,Gn=I>>3,on=I>>2,Wn=I*8,fs=I>>7,gt=3,Ge={FREEZE:.1,MELT:.12,BOIL:.62,DAMP:.3,L_ICE:.6,L_STEAM:1.2},Xi=Ge.L_STEAM+gt*Ge.BOIL,Vs=4096,Er=Vs*2,Xn=(I>>4)*3,Tr=I>>3,Ar=I>>4,pe={tension:1,seep:2,heat:4,phase:8,erode:16,react:32,drag:64,floats:128,pour:256,topple:512},ga=895,xe={WATER:0,OIL:1},Ie=0,Je=1,Le=2,kt=3,Tn=new Uint8Array([Le,Ie,Je,Ie,Ie,Je,Ie,Ie]);function An(s,e,t,n=ga){return{rules:n,liq:new Int32Array(s),ice:new Int32Array(s),vap:new Int32Array(s),kind:new Uint8Array(s),sed:new Int32Array(s),fr:new Int32Array(s),fd:new Int32Array(s),rng:wn((t^1597463007)>>>0),taps:[],tips:[],added:0,cls:new Uint8Array(s),p:new Int32Array(s),qr:new Int32Array(s),qd:new Int32Array(s),out:new Int32Array(s),s:new Int32Array(s),tr:new Int32Array(s),td:new Int32Array(s),hin:new Float64Array(s),sin:new Int32Array(s),two:!1,oil:!1,carries:!1,anyIce:!1,anyVap:!1,hold:0,x0:new Int16Array(e),x1:new Int16Array(e)}}const Ci=["liq","ice","vap","kind","sed","fr","fd"];function xa(s,e){s.rules=e.rules;for(const t of Ci)s[t].set(e[t]);s.rng.set(e.rng),s.taps=e.taps.map(t=>({...t})),s.tips=e.tips.map(En),s.added=e.added}function Rr(s){const e=An(s.liq.length,s.x0.length,0,s.rules);return xa(e,s),e}function Mr(s){let e=0;for(let t=0;t<s.liq.length;t++)e+=s.liq[t]+s.ice[t]+s.vap[t];return e}const kr=4;function Sr(s,e){const t=e.rules,n=s.ext.plants;e.hold=n&&n.given>0?Es:0,t&pe.phase&&Zr(s,e),Pr(e),Cr(s,e),e.taps.length&&Ur(s,e);const i=s.params.gx!==0||s.params.gy!==0;if(t&pe.phase){if(e.anyVap)for(let o=0;o<2;o++)Jr(s,e);(!i||!e.anyIce)&&(e.tips.length=0),e.anyIce&&i&&(e.tips.length&&yr(s,e),t0(s,e),s0(s,e))}if(e.two&&i&&e0(s,e),e.tr.fill(0),e.td.fill(0),e.qr.fill(0),e.qd.fill(0),Lr(s,e)){(s.tick&1)===0&&(Dr(s,e),e.hold!==0&&Bs(s,e));for(let o=i?0:2;o<kr;o++)o>0&&Bs(s,e),!i&&t&pe.tension&&Br(s,e),Or(s,e,i),i&&o&1&&(Bs(s,e),Hr(s,e));e.oil&&i&&t&pe.pour&&$r(s,e),t&(pe.drag|pe.erode)&&Yr(s,e)}e.carries&&jr(s,e)}function Lr(s,e){return e.hold!==0?Fr(s,e):ba(s,e,e.liq)}function Fr(s,e){const{liq:t,cls:n,x0:i,x1:o,hold:a}=e,r=s.w,c=s.h;let l=!1;for(let h=0;h<c;h++){const f=h*r;let u=0,d=r-1;for(;u<r&&(t[f+u]===0||n[f+u]===Je&&t[f+u]<=a);)u++;if(u===r){i[h]=r,o[h]=-1;continue}for(;t[f+d]===0||n[f+d]===Je&&t[f+d]<=a;)d--;i[h]=u,o[h]=d,l=!0}return l&&Bs(s,e),l}function ba(s,e,t){const{liq:n,x0:i,x1:o}=e,a=s.w,r=s.h;let c=!1;for(let l=0;l<r;l++){const h=l*a;let f=0,u=a-1;for(;f<a&&(n[h+f]|t[h+f])===0;)f++;if(f===a){i[l]=a,o[l]=-1;continue}for(;(n[h+u]|t[h+u])===0;)u--;i[l]=f,o[l]=u,c=!0}return c&&Bs(s,e),c}function Bs(s,e){const{x0:t,x1:n}=e,i=s.w,o=s.h;let a=i,r=-1;for(let c=0;c<o;c++){const l=t[c],h=n[c],f=c<o-1?t[c+1]:i,u=c<o-1?n[c+1]:-1;let d=l<a?l:a,v=h>r?h:r;f<d&&(d=f),u>v&&(v=u),a=l,r=h,t[c]=v<d?i:d>0?d-1:0,n[c]=v<d?-1:v<i-1?v+1:i-1}}function Dr(s,e){const{liq:t,kind:n,cls:i,p:o,x0:a,x1:r}=e,c=s.w,l=s.h;o.set(t);for(let h=0;h<l;h++){const f=h*c;for(let u=a[h];u<=r[h];u++){const d=f+u,v=o[d];if(v===0||v>=fs||i[d]===Ie||v<=e.hold&&i[d]===Je)continue;let g=v,p=-1;for(let x=0;x<4;x++){if(x===0&&u===0||x===1&&u===c-1||x===2&&h===0||x===3&&h===l-1)continue;const b=x===0?d-1:x===1?d+1:x===2?d-c:d+c,A=o[b];if(!(A<g||i[b]<Je||i[b]===kt||n[b]!==n[d])){if(A===g){p=-1;continue}g=A,p=b}}p<0||(e.rules&pe.heat&&(s.temp[p]=Xs(s.temp[p],t[p]+e.ice[p],s.temp[d],v)),e.sed[p]+=e.sed[d],e.sed[d]=0,t[d]-=v,t[p]+=v)}}}function Cr(s,e){const{type:t}=s,{cls:n,ice:i}=e,o=n.length;for(let a=0;a<o;a++)n[a]=Tn[t[a]];if(e.anyIce)for(let a=0;a<o;a++){const r=i[a];if(r===0)continue;const c=n[a];c!==Ie&&r>=(c===Le?(I>>2)*3:($e>>2)*3)&&(n[a]=kt)}}function Pr(s){const{liq:e,ice:t,vap:n,sed:i,kind:o}=s;let a=0,r=0,c=0,l=0;for(let h=0;h<e.length;h++)a|=t[h],r|=n[h],c|=i[h],e[h]!==0&&(l|=1<<o[h]);for(const h of s.taps)h.rate>0&&(l|=1<<h.kind);s.anyIce=a!==0,s.anyVap=r!==0,s.carries=c!==0,s.two=l===3,s.oil=(l&2)!==0}const Nr=(s,e)=>s===Le?I-e:s===Je?$e-e:0;function Ur(s,e){const{liq:t,kind:n,cls:i,ice:o}=e;for(const a of e.taps)for(let r=Math.max(0,a.y-a.r);r<=Math.min(s.h-1,a.y+a.r);r++)for(let c=Math.max(0,a.x-a.r);c<=Math.min(s.w-1,a.x+a.r);c++){const l=r*s.w+c;if(a.rate<0){const h=Math.min(t[l],-a.rate);t[l]-=h,e.added-=h,e.rules&pe.erode&&a.kind===xe.WATER&&(e.sed[l]=0,s.type[l]===y.FEED&&(s.type[l]=y.EMPTY,s.energy[l]=0,s.gene[l]=0,s.age[l]=0,i[l]=Le))}else if(i[l]===Le&&(t[l]===0||n[l]===a.kind)){const h=Math.max(0,Math.min(a.rate,I-o[l]-t[l]));if(h===0)continue;t[l]+=h,n[l]=a.kind,e.added+=h}}}function Br(s,e){const{liq:t,s:n,cls:i,x0:o,x1:a}=e,r=s.w,c=s.h;for(let l=0;l<c;l++){const h=l*r,f=a[l];for(let u=o[l];u<=f;u++){const d=h+u,v=t[d]>I?I:t[d];let g=0;u>0&&i[d-1]!==Ie&&(g+=(t[d-1]>I?I:t[d-1])-v),u<r-1&&i[d+1]!==Ie&&(g+=(t[d+1]>I?I:t[d+1])-v),l>0&&i[d-r]!==Ie&&(g+=(t[d-r]>I?I:t[d-r])-v),l<c-1&&i[d+r]!==Ie&&(g+=(t[d+r]>I?I:t[d+r])-v);let p=0;l>0&&(u>0&&i[d-r-1]!==Ie&&(p+=(t[d-r-1]>I?I:t[d-r-1])-v),u<r-1&&i[d-r+1]!==Ie&&(p+=(t[d-r+1]>I?I:t[d-r+1])-v)),l<c-1&&(u>0&&i[d+r-1]!==Ie&&(p+=(t[d+r-1]>I?I:t[d+r-1])-v),u<r-1&&i[d+r+1]!==Ie&&(p+=(t[d+r+1]>I?I:t[d+r+1])-v)),n[d]=(-v/Ir|0)-((4*g+p)/qr|0)}}}const Ir=48,qr=128;function Or(s,e,t){const{liq:n,kind:i,cls:o,ice:a,p:r,qr:c,qd:l,out:h,s:f,x0:u,x1:d,fr:v,fd:g}=e,p=s.w,x=s.h,b=s.n,{gx:A,gy:_}=s.params,R=!t&&(e.rules&pe.tension)!==0,{fx:w,fy:S}=s,k=(e.rules&pe.seep)!==0,E=e.hold,T=(e.rules&pe.pour)!==0?14:4,L=_*p+A,U=t?gi:0;for(let P=0;P<x;P++){const q=P*p;for(let M=q+u[P],C=q+d[P];M<=C;M++){const B=n[M];h[M]=0;let Z=0;if(B!==0){const F=o[M],K=a[M];F===Le?Z=B+K<=I?t?B+K>>8:0:U+B+K-I:F===Je?Z=B+K<=$e?t?B+K>>6:0:U+B+K-$e:Z=gi+B}r[M]=R?Z+f[M]:Z}}let N=!1;for(let P=0;P<x;P++){const q=P*p,M=P===x-1;for(let C=q+u[P],B=q+d[P],Z=q+p-1;C<=B;C++){const F=n[C],K=C<Z?n[C+1]:0,Y=M?0:n[C+p];if((F|K|Y)===0){c[C]=0,l[C]=0,v[C]=0,g[C]=0;continue}const Q=o[C];for(let ne=0;ne<2;ne++){const te=ne===0?K:Y,ie=ne===0?c:l,Ce=ne===0?v:g,ke=ne===0?C+1:C+p,Fe=(ne===0?C<Z:!M)?o[ke]:kt;if((F|te)===0||Fe===kt||Q===kt||F!==0&&te!==0&&i[C]!==i[ke]){ie[C]=0,Ce[C]=0;continue}if(E!==0&&(F===0||Q===Je&&F<=E)&&(te===0||Fe===Je&&te<=E)){ie[C]=0,Ce[C]=0;continue}const Oe=ne===0?A:_,Pe=r[C]+Oe*gi-r[ke];let ce=0,O=0;if(Q===Le&&Fe===Le){const z=i[F!==0?C:ke]===xe.OIL;if(ce=Ce[C]+(Pe*3/8|0),z)ce-=ce/T|0;else{const V=ce<0?-ce:ce,j=(V>>(t?8:5))+((V>>10)*(V>>10)>>4)+1;ce=V<=j?0:ce<0?ce+j:ce-j}const ae=ne===0?w[C]+w[ke]:S[C]+S[ke];ae!==0&&(ce+=ae*(I>>8)),ce>I>>1?ce=I>>1:ce<-524288&&(ce=-524288),O=ce;const H=ce>0?F:te;if(H<I){const V=((ce<0?-ce:ce)>>6)*(H>>6)>>8;O=ce<0?-V:V}if(t&&Oe===0&&!z&&(F<I||te<I)){const V=C+L,j=ke+L;if(V>=0&&V<b&&j>=0&&j<b&&(o[V]!==Le||n[V]>=I-a[V]-Qs||F===0)&&(o[j]!==Le||n[j]>=I-a[j]-Qs||te===0)){const $=F+a[C]>I?I:F+a[C],G=te+a[ke]>I?I:te+a[ke];O+=($-G)/8|0}}}else Q===Ie||Fe===Ie?O=Q===Fe?0:Q===Ie?F>>2:-(te>>2):k&&(ce=Ce[C]+(Pe*3/8|0),ce=ce/2|0,O=ce,E!==0&&(O>0&&Q===Je?O=F<=E?0:Math.min(O,F-E):O<0&&Fe===Je&&(O=te<=E?0:Math.max(O,E-te))));O>0?((F===0||te>Wn||te===0&&t&&Oe===0&&O<Qs&&Q===Le)&&(O=0),F===0&&(ce=0),te===0&&Oe>0&&F<on&&Q===Le&&(O=0),O>F&&(O=F),(h[C]+=O)>F&&(N=!0)):O<0&&((te===0||F>Wn||F===0&&t&&Oe===0&&-O<Qs&&Fe===Le)&&(O=0),te===0&&(ce=0),F===0&&Oe<0&&te<on&&Fe===Le&&(O=0),-O>te&&(O=-te),(h[ke]-=O)>te&&(N=!0)),Ce[C]=ce,ie[C]=O}}}if(N)for(let P=0;P<x;P++){const q=P*p;for(let M=q+u[P],C=q+d[P];M<=C;M++){const B=c[M],Z=l[M];if(B!==0){const F=B>0?M:M+1,K=n[F],Y=h[F];Y>K&&(c[M]=B>0?Math.floor(B*K/Y):-Math.floor(-B*K/Y))}if(Z!==0){const F=Z>0?M:M+p,K=n[F],Y=h[F];Y>K&&(l[M]=Z>0?Math.floor(Z*K/Y):-Math.floor(-Z*K/Y))}}}e.two&&zr(s,e),Vr(s,e)}function zr(s,e){const{liq:t,kind:n,qr:i,qd:o,x0:a,x1:r}=e,c=s.w;for(let l=0;l<s.h;l++){const h=l*c;for(let f=a[l];f<=r[l];f++){const u=h+f;if(t[u]!==0)continue;let d=0;const v=f>0&&i[u-1]>0,g=i[u]<0,p=l>0&&o[u-c]>0,x=o[u]<0;v&&(d|=1<<n[u-1]),g&&(d|=1<<n[u+1]),p&&(d|=1<<n[u-c]),x&&(d|=1<<n[u+c]),d===3&&(v&&n[u-1]===0&&(i[u-1]=0),g&&n[u+1]===0&&(i[u]=0),p&&n[u-c]===0&&(o[u-c]=0),x&&n[u+c]===0&&(o[u]=0))}}}function Xs(s,e,t,n){const i=1+gt*e/I,o=gt*n/I;return(s*i+t*o)/(i+o)}function Vr(s,e){const{liq:t,kind:n,qr:i,qd:o,out:a,x0:r,x1:c,tr:l,td:h,sed:f,hin:u,sin:d,ice:v}=e,g=s.w,p=s.h,x=(e.rules&pe.heat)!==0,b=e.carries,A=s.temp;for(let _=0;_<p;_++){const R=_*g;for(let w=R+r[_],S=R+c[_];w<=S;w++){const k=i[w],E=o[w],T=w>R?i[w-1]:0,L=_>0?o[w-g]:0,U=t[w];if((k|E|T|L)===0){a[w]=-1;continue}l[w]+=k,h[w]+=E;const N=U+T+L-k-E;if(a[w]=N,x){const P=(T>0?T:0)+(k<0?-k:0)+(L>0?L:0)+(E<0?-E:0);if(P===0)u[w]=A[w];else{const q=(T>0?T*A[w-1]:0)+(k<0?-k*A[w+1]:0)+(L>0?L*A[w-g]:0)+(E<0?-E*A[w+g]:0),M=I+gt*(N-P+v[w]);u[w]=(A[w]*M+gt*q)/(M+gt*P)}}if(b){let P=f[w];k>0?P-=Dt(f[w],k,U):k<0&&(P+=Dt(f[w+1],-k,t[w+1])),E>0?P-=Dt(f[w],E,U):E<0&&(P+=Dt(f[w+g],-E,t[w+g])),T>0?P+=Dt(f[w-1],T,t[w-1]):T<0&&(P-=Dt(f[w],-T,U)),L>0?P+=Dt(f[w-g],L,t[w-g]):L<0&&(P-=Dt(f[w],-L,U)),d[w]=P}}}for(let _=0;_<p;_++){const R=_*g;for(let w=R+r[_],S=R+c[_];w<=S;w++){const k=a[w];k<0||(t[w]===0&&k>0&&(n[w]=w>R&&i[w-1]>0?n[w-1]:i[w]<0?n[w+1]:_>0&&o[w-g]>0?n[w-g]:n[w+g]),x&&(A[w]=u[w]),b&&(f[w]=d[w]))}}for(let _=0;_<p;_++){const R=_*g;for(let w=R+r[_],S=R+c[_];w<=S;w++)a[w]>=0&&(t[w]=a[w])}}const Dt=(s,e,t)=>s===0?0:Math.floor(s*e/t);function Hr(s,e){const{gx:t,gy:n}=s.params;n!==0&&Yn(s,e,n>0?s.h-2:1,-n,s.h-1,s.w,1,s.w,n*s.w),t!==0&&Yn(s,e,t>0?s.w-2:1,-t,s.w-1,1,s.w,s.h,t)}function Yn(s,e,t,n,i,o,a,r,c){const{liq:l,kind:h,cls:f,ice:u,x0:d,x1:v}=e,g=a===1,p=(e.rules&pe.seep)!==0,x=(e.rules&pe.heat)!==0,b=(e.rules&pe.pour)===0,A=g?e.td:e.tr,_=s.temp,R=e.sed;for(let w=0,S=t;w<i;w++,S+=n){const k=S*o,E=g?v[S]:r-1;for(let T=g?d[S]:0;T<=E;T++){const L=k+T*a,U=l[L];if(U===0)continue;const N=f[L];if(N===kt||N===Ie)continue;const P=L+c,q=f[P];if(q===kt||q===Ie)continue;const M=l[P];if(M>0&&h[P]!==h[L]||U<on&&M===0&&N===Le&&q===Le&&L-c>=0&&L-c<f.length&&f[L-c]!==Le)continue;const C=Nr(q,u[P])-M;if(C<=0)continue;let B=U<C?U:C;if(N===Je||q===Je){if(!p)continue;if(B>$e>>4&&(B=$e>>4),e.hold!==0&&N===Je){if(U<=e.hold)continue;B>U-e.hold&&(B=U-e.hold)}}else b&&h[L]===xe.OIL&&B>I>>3&&M>0&&(B=I>>3);if(M===0&&(h[P]=h[L]),x&&_[L]!==_[P]&&(_[P]=Xs(_[P],M+u[P],_[L],B)),R[L]>0){const Z=B===U?R[L]:Math.floor(R[L]*B/U);R[L]-=Z,R[P]+=Z}l[L]=U-B,l[P]=M+B,A[c>0?L:P]+=c>0?B:-B}}}function $r(s,e){const{liq:t,kind:n,cls:i,tr:o,td:a,sed:r,x0:c,x1:l}=e,{gx:h,gy:f}=s.params;if(h!==0&&f!==0)return;const u=s.w,d=s.h,v=f*u+h,g=f!==0?a:o,p=f!==0?1:u,x=(e.rules&pe.heat)!==0;for(let b=1;b<d-1;b++){const A=b*u;for(let _=Math.max(1,c[b]);_<=Math.min(u-2,l[b]);_++){const R=A+_;if(t[R]<I>>1||n[R]!==xe.OIL||i[R]!==Le)continue;const S=v>0?g[R]:g[R+v];if(!(S>Gn||S<-Gn))for(let k=-1;k<=1;k+=2){const E=R+k*p,T=E+v;if(i[E]!==Le||i[T]!==Le||t[E]>I>>2||t[T]>I>>1||t[E]>0&&n[E]!==xe.OIL||t[T]>0&&n[T]!==xe.OIL)continue;const L=wr;x&&(s.temp[E]=Xs(s.temp[E],t[E]+e.ice[E],s.temp[R],L));const U=Dt(r[R],L,t[R]);r[R]-=U,r[E]+=U,t[E]===0&&(n[E]=xe.OIL),t[R]-=L,t[E]+=L}}}}function Gr(s,e){return s.ext.fluid.ice[e]>I>>1}function Wr(s,e){const t=s.ext?.fluid;if(!t)return!1;if(t.ice[e]>$e>>1)return!0;if(s.fx[e]!==0||s.fy[e]!==0)return!1;const n=t.liq[e];if(n===0)return!1;const i=s.w,{gx:o,gy:a}=s.params,r=e%i,c=e/i|0;if(o===0&&a===0)return(s.tick+r*5+c&3)!==0;const l=r-o,h=c-a,f=l>=0&&h>=0&&l<i&&h<s.h?h*i+l:-1,u=f>=0&&t.liq[f]>I>>2&&s.type[f]===y.EMPTY;if(u&&t.rules&pe.floats)return s.fx[e]=-o,s.fy[e]=-a,(s.tick+r&1)!==0;if(u||n>=$e-($e>>3))return(s.tick+r*5+c&3)!==0;if(t.rules&pe.react&&n>$e>>2){const d=r+o,v=c+a;if(d>=0&&v>=0&&d<i&&v<s.h&&s.type[v*i+d]!==y.EMPTY)return!0}return!1}function Xr(s,e,t){const n=s.ext?.fluid;if(!n)return;const i=Tn[s.type[t]]===Je?$e:0,o=n.liq[t]-i;o<=0||n.liq[e]>0&&n.kind[e]!==n.kind[t]||(n.rules&pe.heat&&(s.temp[e]=Xs(s.temp[e],n.liq[e]+n.ice[e],s.temp[t],o)),n.kind[e]=n.kind[t],n.liq[e]+=o,n.liq[t]-=o)}function jn(s,e,t,n){const i=s.w,{cls:o,liq:a,tr:r,td:c}=e,l=t%i,h=t/i|0;let f=0;if(n===0)for(const u of[h>0?t-i:-1,h<s.h-1?t+i:-1]){if(u<0||o[u]!==Le||a[u]<I>>3)continue;const d=(l>0?r[u-1]:0)+r[u]>>1;Math.abs(d)>Math.abs(f)&&(f=d)}else for(const u of[l>0?t-1:-1,l<i-1?t+1:-1]){if(u<0||o[u]!==Le||a[u]<I>>3)continue;const d=(h>0?c[u-i]:0)+c[u]>>1;Math.abs(d)>Math.abs(f)&&(f=d)}return f}function Yr(s,e){const{type:t}=s,{x0:n,x1:i,sed:o,rng:a}=e,r=s.w,c=s.ext.plants&&s.ext.plants.rules&64?s.ext.plants.roots:null,l=(e.rules&pe.drag)!==0,h=(e.rules&pe.erode)!==0;for(let f=0;f<s.h;f++){const u=f*r;for(let d=n[f];d<=i[f];d++){const v=u+d;if(t[v]!==y.FEED||c&&(c[v]|c[v-1]|c[v+1])!==0)continue;const g=jn(s,e,v,0),p=jn(s,e,v,1),x=Math.abs(g),b=Math.abs(p),A=x>b?x:b;if(!(A<Tr)){if(h&&A>Xn&&o[v]<Er&&wt(a,Math.min(16384,A-Xn>>8))){t[v]=y.EMPTY,s.energy[v]=0,s.gene[v]=0,s.age[v]=0,o[v]+=Vs;continue}l&&s.fx[v]===0&&s.fy[v]===0&&(x>=b?s.fx[v]=g>0?1:-1:s.fy[v]=p>0?1:-1)}}}}function jr(s,e){const{sed:t,liq:n,cls:i,tr:o,td:a}=e,{type:r}=s,{gx:c,gy:l}=s.params,h=s.w,f=s.h,u=l*h+c;for(let d=0;d<s.n;d++){const v=u>0?s.n-1-d:d,g=t[v];if(g===0)continue;const p=v%h,x=v/h|0,b=Math.max(Math.abs(o[v]),Math.abs(a[v]),p>0?Math.abs(o[v-1]):0,x>0?Math.abs(a[v-h]):0),A=n[v]>0,_=p+c,R=x+l,w=u!==0&&_>=0&&R>=0&&_<h&&R<f?R*h+_:-1,S=w>=0&&i[w]===Le&&r[w]===y.EMPTY;if(!(A&&b>Ar))if(S){const k=A?g+15>>4:g;t[v]=g-k,t[w]+=k}else g>=Vs&&r[v]===y.EMPTY&&i[v]===Le&&(r[v]=y.FEED,s.energy[v]=0,s.gene[v]=0,s.age[v]=0,t[v]=g-Vs)}}const Kn=.05,Kr=.0015;function Qr(s,e){if(!(e.rules&pe.heat))return;const{temp:t,tempB:n,type:i}=s,{liq:o,ice:a}=e,r=s.w,c=s.h,l=s.params.ambient,h=(e.rules&pe.react)!==0,f=v=>(o[v]|a[v])!==0;if(!ba(s,e,a))return;const{x0:u,x1:d}=e;for(let v=0;v<c;v++){const g=v*r;for(let p=u[v];p<=d[v];p++){const x=g+p;if(i[x]===y.HEATER)continue;const b=o[x]+a[x],A=p>0?x-1:-1,_=p<r-1?x+1:-1,R=v>0?x-r:-1,w=v<c-1?x+r:-1;if(b===0&&!(A>=0&&f(A)||_>=0&&f(_)||R>=0&&f(R)||w>=0&&f(w)))continue;const S=t[x];let k=0;for(let L=0;L<4;L++){const U=L===0?A:L===1?_:L===2?R:w;if(U<0)continue;const N=h&&(o[x]>0&&t[U]>Ge.BOIL&&i[U]!==y.EMPTY&&i[U]!==y.HEATER||o[U]>0&&S>Ge.BOIL&&i[x]!==y.EMPTY);k+=(N?Kn*4:Kn)*(t[U]-S)}const E=1+gt*b/I;let T=S+k/E;T+=Kr*(l-T)/E,n[x]=T<0?0:T>1?1:T}}}function Zr(s,e){const{liq:t,ice:n,vap:i,kind:o}=e,{temp:a,type:r}=s,c=s.w;for(let l=0;l<s.n;l++){let h=t[l],f=n[l],u=i[l];if((h|f|u)===0||Tn[r[l]]===Ie)continue;const v=h===0||o[l]===xe.WATER;let g=a[l],p=1+gt*(h+f)/I;if(v&&h>0&&g<Ge.FREEZE){const x=Math.min(h,Math.floor((Ge.FREEZE-g)*p*I/Ge.L_ICE));h-=x,f+=x,g+=x*Ge.L_ICE/I/p}else if(f>0&&g>Ge.MELT){const x=Math.min(f,Math.floor((g-Ge.MELT)*p*I/Ge.L_ICE));x>0&&v&&(h===0&&(o[l]=xe.WATER),h+=x,f-=x,g-=x*Ge.L_ICE/I/p)}else if(v&&h>0&&g>Ge.BOIL){const x=Math.min(h,Math.floor((g-Ge.BOIL)*p*I/Ge.L_STEAM));h-=x,u+=x,g=(g*p-x*Xi/I)/(p-gt*x/I),p-=gt*x/I}if(u>0||h>0&&g>Ge.DAMP){const x=g>Ge.DAMP?Math.floor((g-Ge.DAMP)*1.5*I):0;if(u>x&&v&&h+f<I&&f<(I>>2)*3){let b=u-x;b>fs?b=Qn(s,e,l)?b+15>>4:b>I>>4?b+63>>6:0:Qn(s,e,l)||(b=0),b=Math.min(b,Math.max(0,Math.floor((Ge.BOIL-g)*p*I/Ge.L_STEAM))),b>0&&(h===0&&(o[l]=xe.WATER),h+=b,u-=b,g=(g*p+b*Xi/I)/(p+gt*b/I))}else if(v&&u<x&&h>0){const b=l%c;if(l>=c&&r[l-c]===y.EMPTY&&t[l-c]<fs||l<s.n-c&&r[l+c]===y.EMPTY&&t[l+c]<fs||b>0&&r[l-1]===y.EMPTY&&t[l-1]<fs||b<c-1&&r[l+1]===y.EMPTY&&t[l+1]<fs){const A=Math.min(h,x-u>>9);h-=A,u+=A,g=(g*p-A*Xi/I)/(p-gt*A/I)}}}a[l]=g,t[l]=h,n[l]=f,i[l]=u}}function Qn(s,e,t){if(e.liq[t]>=I>>3||e.ice[t]>0||s.type[t]!==y.EMPTY)return!0;const n=s.w,i=t%n,o=a=>s.type[a]!==y.EMPTY||e.ice[a]>0||e.liq[a]>=I>>1;return i>0&&o(t-1)||i<n-1&&o(t+1)||t>=n&&o(t-n)||t<s.n-n&&o(t+n)}function Jr(s,e){const{vap:t,cls:n,qr:i,qd:o}=e,a=s.w,r=s.h,c=s.n;let l=0,h=c-1;for(;l<c&&t[l]===0;)l++;if(l===c)return;for(;t[h]===0;)h--;const f=Math.max(0,(l/a|0)-1),u=Math.min(r,(h/a|0)+2),{gx:d,gy:v}=s.params,g=d!==0&&v!==0?4:3;for(let p=0;p<2;p++){const x=p===0?1:a,b=p===0?i:o,A=p===0?d:v;for(let _=f;_<(p===0||u<r?u:r-1);_++)for(let R=0;R<(p===0?a-1:a);R++){const w=_*a+R,S=w+x,k=t[w],E=t[S];if((k|E)===0||n[w]===Ie||n[S]===Ie||n[w]===kt||n[S]===kt){b[w]=0;continue}let T=(k-E)*7/32|0;A>0?T-=E>>g:A<0&&(T+=k>>g),b[w]=T}}for(let p=f;p<u;p++)for(let x=0;x<a;x++){const b=p*a+x;x<a-1&&i[b]!==0&&(t[b]-=i[b],t[b+1]+=i[b]),p<r-1&&o[b]!==0&&(t[b]-=o[b],t[b+a]+=o[b])}}function ya(s,e,t,n){const{liq:i,ice:o,vap:a,kind:r,sed:c,cls:l}=e;let h=i[t];i[t]=i[n],i[n]=h,h=o[t],o[t]=o[n],o[n]=h,h=a[t],a[t]=a[n],a[n]=h,h=r[t],r[t]=r[n],r[n]=h,h=c[t],c[t]=c[n],c[n]=h,h=l[t],l[t]=l[n],l[n]=h,e.rules&pe.heat&&(h=s.temp[t],s.temp[t]=s.temp[n],s.temp[n]=h)}function e0(s,e){const{liq:t,ice:n,kind:i}=e,{gx:o,gy:a}=s.params,r=s.w,c=s.h;for(let l=0;l<c;l++)for(let h=0;h<r;h++){if(h+l+s.tick&1)continue;const f=l*r+h,u=h+o,d=l+a;if(t[f]===0||i[f]!==xe.WATER||u<0||d<0||u>=r||d>=c)continue;const v=d*r+u;t[v]===0||i[v]!==xe.OIL||(n[f]|n[v])!==0||s.type[f]!==y.EMPTY||s.type[v]!==y.EMPTY||ya(s,e,f,v)}}const Gt=I>>2;function t0(s,e){const{ice:t,liq:n,sin:i,out:o}=e,{type:a}=s,{gx:r,gy:c}=s.params,l=s.w,h=s.h,f=s.n,u=c*l+r;i.fill(0);let d=0;for(const _ of e.tips)for(const R of _.at)i[R]=-1;const v=(_,R)=>{const w=_%l;return R===0?w>0?_-1:-1:R===1?w<l-1?_+1:-1:R===2?_>=l?_-l:-1:_<f-l?_+l:-1};let g=0;for(let _=0;_<f;_++){if(t[_]<Gt||i[_]!==0)continue;let R=a[_]!==y.EMPTY;for(let w=0;w<4&&!R;w++){const S=v(_,w);R=S<0||a[S]!==y.EMPTY}R?(i[_]=1,o[d++]=_):g++}if(g===0)return;const p=(_,R)=>{for(let w=_;w<d;w++)for(let S=0;S<4;S++){const k=v(o[w],S);k>=0&&i[k]===0&&t[k]>=Gt&&(i[k]=R,o[d++]=k)}};p(0,1);const x=_=>c*(_/l|0)+r*(_%l),b=(e.rules&pe.topple)!==0;let A=1;for(let _=0;_<f;_++){const R=u>0?f-1-_:_;if(t[R]<Gt||i[R]!==0)continue;const w=d;i[R]=++A,o[d++]=R,p(w,A);let S=1<<30,k=1<<30,E=-1073741824,T=0,L=0,U=!0,N=!0;for(let M=w;M<d;M++){const C=o[M],B=C%l,Z=C/l|0;k=Math.min(k,x(C)),E=Math.max(E,x(C));for(let Y=0;Y<4;Y++){const Q=v(C,Y);Q<0||Q===C-u||i[Q]===A||(T++,n[Q]+(b?t[Q]:0)>I>>1&&(S=Math.min(S,x(Q)),L++))}const F=(Y,Q)=>{const ne=B+Y,te=Z+Q;if(ne<0||te<0||ne>=l||te>=h)return-1;const ie=te*l+ne;return i[ie]===A||a[ie]===y.EMPTY&&t[ie]<Gt?ie:-1};F(r,c)<0&&(U=!1);const K=F(-r,-c);(K<0||i[K]!==A&&n[K]<=I>>1)&&(N=!1)}if(b&&E-k>4&&L*2<=T&&(S=1<<30),U&&S<1<<30){let M=0;for(let C=w;C<d;C++)x(o[C])>=S-1&&M++;M*10>(d-w)*9&&(U=!1)}if(S>k&&(N=!1),N&&(U=!1),!N&&!U){S<1<<30&&e.rules&pe.topple&&Hn(s,e,o,w,d,i,!0);continue}const P=U?u:-u,q=U?-1:1;o.subarray(w,d).sort((M,C)=>q*(x(M)-x(C))||M-C);for(let M=w;M<d;M++){const C=o[M];ya(s,e,C,C+P),i[C+P]=A,o[M]=C+P}U&&e.rules&pe.topple&&Hn(s,e,o,w,d,i,!1)}}function s0(s,e){const{ice:t,liq:n,cls:i}=e,{gx:o,gy:a}=s.params,r=s.w,c=s.h,l=a*r+o,h=(e.rules&pe.heat)!==0;for(let f=0;f<s.n;f++){const u=l>0?s.n-1-f:f,d=t[u];if(d===0||d>=Gt||i[u]===Je||i[u]===Ie)continue;const v=u%r,g=u/r|0,p=v+o,x=g+a;if(p<0||x<0||p>=r||x>=c)continue;const b=x*r+p;i[b]!==Le||t[b]+d>I||n[b]>I>>2||n[b]>0&&e.kind[b]!==xe.WATER||(h&&(s.temp[b]=Xs(s.temp[b],n[b]+t[b],s.temp[u],d)),t[b]+=d,t[u]=0,i[u]=Le,i[b]=t[b]>=(I>>2)*3?kt:Le)}}function i0(s,e,t,n){if(s.type[n]!==y.EMPTY)return;const i=e.liq[n]+e.ice[n];if(t==="steam"){const a=Math.max(0,I-e.vap[n]);e.vap[n]+=a,e.added+=a;return}const o=Math.max(0,I-i);if(o!==0){if(t==="ice"){if(e.liq[n]>0&&e.kind[n]!==xe.WATER)return;e.ice[n]+=o}else{const a=t==="oil"?xe.OIL:xe.WATER;if(e.liq[n]>0&&e.kind[n]!==a||a!==xe.WATER&&e.ice[n]>0)return;e.liq[n]+=o,e.kind[n]=a}e.added+=o}}function n0(s,e){s.added-=s.liq[e]+s.ice[e]+s.vap[e],s.liq[e]=0,s.ice[e]=0,s.vap[e]=0,s.sed[e]=0,s.fr[e]=0,s.fd[e]=0}const Pi=4096,xt=160,qe=64,o0=4,re={STEM:1,ROOT:2,FLOWER:3},ve={TIP:1,BUD:2,SIDE:4,BARE:8,TILLER:16,FLOAT:32},et={NONE:0,SEED:1,GROWING:2},Ne={grow:1,root:2,carry:4,adapt:8,seed:16,compete:32,cycle:64},_a=127,ft=16,de={HUE:0,LEAF:1,SHAPE:2,STEP:3,ANGLE:4,APEX:5,WOOD:6,LEAN:7,ROOT:8,WARM:9,THIRST:10,SEED:11,TUFT:12,FLOAT:13,PETAL:14,PALE:15},Rn=[{name:"Grass",genes:[90,190,20,30,28,250,8,70,60,110,120,200,200,0,20,120]},{name:"Fern",genes:[110,70,200,60,120,250,34,150,70,90,150,90,150,0,0,60]},{name:"Flower",genes:[100,110,120,105,110,40,44,60,110,130,130,120,60,0,220,90]},{name:"Tree",genes:[80,100,110,130,130,20,160,40,170,120,140,60,0,0,130,40]},{name:"Vine",genes:[120,90,150,120,130,70,110,235,90,140,120,90,90,0,170,70]},{name:"Lily",genes:[100,170,150,150,90,255,60,30,80,130,160,40,130,220,250,80]}],Zn=[0,25,50,75,100,125,150,175,200,224,249,273,297,321,345,369,392,415,438,460,483,505,526,548,569,590,610,630,650,669,688,706,724,742,759,775,792,807,822,837,851,865,878,891,903,915,926,936,946,955,964,972,980,987,993,999,1004,1009,1013,1016,1019,1021,1023,1024,1024],st=new Int16Array(256),rt=new Int16Array(256);for(let s=0;s<256;s++){const e=s&63,t=s>>6,n=Zn[e],i=Zn[64-e];rt[s]=t===0?n:t===1?i:t===2?-n:-i,st[s]=t===0?i:t===1?-n:t===2?-i:n}const Ys=["x","y","par","who","kind","dir","len","form","ord","idx","rnd","ill","leaf","big","age","gir","wat","sug","nut"],Ni=["st","gene","kin","gen","hard","made","kids","wait","old","sx","sy","sw","ss","sn"],Ui=["soil","lit"];function Mn(s,e,t=_a){const n=Pi,i=xt;return{rules:t,sun:0,roof:0,n:0,x:new Int16Array(n),y:new Int16Array(n),par:new Int16Array(n),who:new Uint8Array(n),kind:new Uint8Array(n),dir:new Uint8Array(n),len:new Uint8Array(n),form:new Uint8Array(n),ord:new Uint8Array(n),idx:new Uint8Array(n),rnd:new Uint8Array(n),ill:new Uint8Array(n),leaf:new Uint8Array(n),big:new Uint8Array(n),age:new Uint16Array(n),gir:new Uint16Array(n),wat:new Int32Array(n),sug:new Int32Array(n),nut:new Int32Array(n),st:new Uint8Array(i),gene:new Uint8Array(i*ft),kin:new Uint8Array(i),gen:new Uint8Array(i),hard:new Uint8Array(i),made:new Uint8Array(i),kids:new Uint8Array(i),wait:new Uint16Array(i),old:new Int32Array(i),sx:new Int16Array(i),sy:new Int16Array(i),sw:new Int32Array(i),ss:new Int32Array(i),sn:new Int32Array(i),soil:new Int32Array(s),lit:new Int32Array(s),air:0,given:0,rng:wn((e^739982445)>>>0),light:new Uint16Array(s),cov:new Uint16Array(s),roots:new Uint8Array(s),beam:new Uint16Array(1024),area:new Int32Array(n),near:new Uint8Array(n),green:new Int32Array(n),aim:new Uint16Array(n),rU:new Int32Array(n),rV:new Int32Array(n),rS:new Int32Array(n),rW:new Int32Array(n),rN:new Int32Array(n),cU:new Float64Array(n),cV:new Float64Array(n),cS:new Float64Array(n),cW:new Float64Array(n),cN:new Float64Array(n),aS:new Int32Array(n),own:new Int32Array(n),aW:new Int32Array(n),aN:new Int32Array(n),dead:new Uint8Array(n),map:new Int16Array(n),col:new Int16Array(i),share:new Uint8Array(i),needy:new Uint8Array(i),many:new Uint16Array(i),under:new Uint16Array(i),tips:new Uint16Array(i),dips:new Uint16Array(i)}}function wa(s,e){s.rules=e.rules,s.sun=e.sun,s.roof=e.roof,s.n=e.n;for(const t of Ys)s[t].set(e[t]);for(const t of Ni)s[t].set(e[t]);for(const t of Ui)s[t].set(e[t]);s.air=e.air,s.given=e.given,s.rng.set(e.rng),s.roots.set(e.roots)}function a0(s){const e=Mn(s.soil.length,0,s.rules);return wa(e,s),e}function r0(s){let e=s.air;for(let t=0;t<s.n;t++)e+=s.wat[t];for(let t=0;t<xt;t++)e+=s.sw[t];return e}function l0(s){let e=0;for(let t=0;t<s.soil.length;t++)e+=s.soil[t]+s.lit[t];for(let t=0;t<s.n;t++)e+=s.nut[t];for(let t=0;t<xt;t++)e+=s.sn[t];return e}function Jn(s){const e=s.ext;return(e?.fluid?Mr(e.fluid):0)+(e?.plants?r0(e.plants):0)}const Me=(s,e,t)=>s.gene[e*ft+t],c0=s=>24+(s*11>>4),Ea=s=>40+(s*5>>3),h0=s=>12+(s>>2),Ta=s=>4+(s*3>>4),f0=s=>s<40?0:s<120?1:2,u0=s=>900+(s*s>>2),d0=700,Nt=s=>s*s/48|0,an=420,Ei=40,Ti=7,rn=3,gs=I>>7,Aa=I>>11,eo=I>>7,Zs=3,to=260,so=2,Ai=I>>4,m0=7200,Ri=900,kn=(s,e)=>1+(Me(s,e,de.SEED)>>6),Ra=(s,e)=>3e3+Me(s,e,de.WOOD)*16,v0=(s,e)=>Me(s,e,de.FLOAT)>128&&s.old[e]<400&&s.under[e]>2&&s.made[e]<2,Ds=(s,e)=>gs+s.gir[e]*64+(s.kind[e]===re.STEM&&!(s.form[e]&ve.TIP)?Nt(s.big[e]>s.leaf[e]?s.leaf[e]+8:s.leaf[e])*Aa:s.kind[e]===re.FLOWER&&s.len[e]===255?Ai*kn(s,s.who[e]):0),ze=(s,e,t)=>{const n=e>>6,i=t>>6;return n<0||i<0||n>=s.w||i>=s.h?-1:i*s.w+n};function p0(s,e){const t=s.ext.fluid,n=s.tick&o0-1;if(n===2){e.given>0&&S0(s,t,e);return}if(n!==0)return;let i=!1;for(let o=0;o<xt;o++)if(e.st[o]!==et.NONE){i=!0;break}if(i){g0(s,t,e);for(let o=0;o<xt;o++)e.st[o]===et.SEED&&M0(s,t,e,o);e.rules&Ne.grow&&(x0(s,t,e),_0(e),E0(s,t,e)),Sn(s,e)}e.air>0&&e.rules&Ne.cycle&&L0(s,t,e)}function g0(s,e,t){const{light:n,cov:i,beam:o}=t,{type:a}=s,r=s.w,c=s.h;if(i.fill(0),t.rules&Ne.compete)for(let v=0;v<t.n;v++){const g=t.leaf[v];if(g<8||t.kind[v]!==re.STEM)continue;const p=Bi(t,v),x=g<<2,b=Nt(g)/3|0;for(let A=1;A<4;A++){const _=ze(s,t.x[v]+(st[p]*x*A>>12),t.y[v]+(rt[p]*x*A>>12));_>=0&&(i[_]+=b)}}const l=t.sun,h=2+(l>0?l:0),f=2+(l<0?-l:0),u=16-h-f,d=65280;for(let v=0;v<r;v++)n[v]=d,o[v]=d;for(let v=1;v<c;v++){let g=d;for(let p=0,x=v*r;p<r;p++,x++){const b=o[p],A=p<r-1?o[p+1]:d;let _=h*g+u*b+f*A>>4;if(g=b,n[x]=_,p===0||p===r-1){o[p]=d;continue}const R=a[x];if(v<=t.roof){o[p]=_;continue}R!==y.EMPTY?_=R===y.MESH||R===y.REPLICATOR?_>>1:R===y.CRYSTAL?_-(_>>3):0:(e.liq[x]|e.ice[x])!==0&&(_-=e.liq[x]+e.ice[x]>I>>1?_>>6:_>>8),i[x]!==0&&(_=Math.floor(_*160/(160+i[x]))),o[p]=_}}}function Bi(s,e){if(s.form[e]&ve.FLOAT)return s.form[e]&ve.SIDE?0:128;const n=14+(s.gene[s.who[e]*ft+de.ANGLE]>>2);return s.dir[e]+(s.form[e]&ve.SIDE?n:-n)&255}function x0(s,e,t){const{rules:n}=t,i=(n&Ne.carry)!==0;t.many.fill(0),t.under.fill(0),t.tips.fill(0),t.dips.fill(0);for(let o=0;o<t.n;o++)t.many[t.who[o]]++,t.kind[o]===re.ROOT&&t.under[t.who[o]]++,t.form[o]&ve.TIP&&(t.kind[o]===re.ROOT?t.dips:t.tips)[t.who[o]]++,t.par[o]<0&&(t.col[t.who[o]]=o);for(let o=0;o<xt;o++)if(t.st[o]===et.GROWING&&(t.old[o]++,n&Ne.adapt&&(t.old[o]&7)===0)){const a=t.col[o],r=ze(s,t.x[a],t.y[a]),c=r<0?200:s.temp[r]*1e3|0;c<150?t.hard[o]<90&&t.hard[o]++:t.hard[o]>0&&c>180&&t.hard[o]--}for(let o=0;o<t.n;o++){const a=t.who[o],r=ze(s,t.x[o],t.y[o]);t.age[o]<65535&&t.age[o]++;let c=0;if(r<0){t.ill[o]=255;continue}const l=s.temp[r]*1e3|0,h=Me(t,a,de.WARM),f=110+(h*3>>2),u=20+(h>>2)-(t.hard[a]*2/3|0);l<u&&(c+=3+(u-l>>4)),l>460&&(c+=4+(l-460>>4)),t.old[a]>u0(Me(t,a,de.WOOD))*(176+t.rnd[t.col[a]])>>8&&(c+=3);const d=l>f?l-f:(f-l)*2,v=d<40?256:d>296?0:296-d;if(t.kind[o]===re.ROOT||Me(t,a,de.FLOAT)>128&&e.liq[r]>I>>1){const b=t.col[a];y0(s,e,t,o,r,t.wat[b]<I+t.many[a]*gs,i&&t.nut[b]<6e3)}const g=t.leaf[o];let p=1+(t.gir[o]>>5);if(g>0&&t.kind[o]===re.STEM){const b=Bi(t,o),A=g<<1,_=ze(s,t.x[o]+(st[b]*A>>10),t.y[o]+(rt[b]*A>>10)),R=_<0||s.type[_]!==y.EMPTY&&s.type[_]!==y.MESH?0:t.light[_]>>8,w=Nt(g),S=96+Me(t,a,de.THIRST);let k=w*R*S>>12;const E=t.wat[o],T=Aa*w;let L=256;E<T&&n&Ne.adapt&&(L=Math.floor(E*256/T)),k=k*L>>8;const U=k<E?k:E;if(t.wat[o]=E-U,t.air+=U,k>0){let N=(w*R>>8)*(160+(Me(t,a,de.THIRST)>>1))/680|0;N=Math.floor((N*L>>8)*U/k),e.liq[_]>I>>1&&!(t.form[o]&ve.FLOAT)&&(N>>=2),t.sug[o]+=N*v>>8}p+=w>>5,t.wat[o]<T>>3&&(c+=1)}const x=t.sug[o]-p;if(t.sug[o]=x<0?0:x,x<0&&(c+=1),c>0){const b=t.ill[o]+c;t.ill[o]=b>255?255:b}else t.ill[o]>0&&(t.ill[o]-=t.ill[o]>2?2:1)}}const b0=260;function y0(s,e,t,n,i,o,a){const r=(s.tick>>2)+t.rnd[n],c=s.w,l=t.age[n]>b0,h=l?eo>>3:eo,f=(r&3)===0?1:(r&3)===1?-1:(r&3)===2?c:-c;for(let u=0;u<2;u++){const d=u===0?i:i+f;if(d<0||d>=s.n)continue;const v=e.liq[d];if(o&&v>0&&e.kind[d]===xe.WATER){const g=Math.min(v>>2,h,Math.max(0,Ds(t,n)*3-t.wat[n]));g>0&&(e.liq[d]-=g,t.wat[n]+=g)}if(a){const g=t.soil[d];if(g>0){const p=Math.min((g>>6)+1,l?2:12,Math.max(0,200-t.nut[n]));t.soil[d]-=p,t.nut[n]+=p}}}}function _0(s){const{n:e,par:t,kind:n,form:i,ord:o,leaf:a,big:r,gir:c,wat:l,sug:h,nut:f,area:u,near:d,green:v,aim:g,own:p,rU:x,rV:b,rS:A,rW:_,rN:R,cU:w,cV:S,cS:k,cW:E,cN:T,aS:L,aW:U,aN:N,who:P}=s,q=(s.rules&Ne.carry)!==0;w.fill(0,0,e),S.fill(0,0,e),k.fill(0,0,e),E.fill(0,0,e),T.fill(0,0,e),u.fill(1,0,e),d.fill(255,0,e),v.fill(0,0,e);for(let M=0;M<e;M++){if(t[M]>=0)continue;const C=P[M];s.needy[C]=l[M]<Ds(s,M)*2||q&&f[M]<400?1:0;let B=96+(s.gene[C*ft+de.ROOT]>>2);s.rules&Ne.adapt&&(l[M]<Ds(s,M)||q&&f[M]<Ei*2?B+=64:h[M]<an&&(B-=32)),s.share[C]=B}for(let M=e-1;M>=0;M--){const C=t[M],B=n[M]===re.ROOT,Z=(i[M]&ve.TIP)!==0,F=c[M]*c[M]+60,K=Nt(a[M]);v[M]+=K,u[M]+=K>>5,(Z||n[M]===re.FLOWER)&&(d[M]=0);const Y=12+(c[M]>>2)+(Z&&B&&s.needy[P[M]]?90:0);let Q=Y,ne=Y,te=0;if(Z&&!(B&&v0(s,P[M]))&&(ne+=120,te+=Ei*2,B?Q+=40:o[M]===0&&(Q+=30)),n[M]===re.FLOWER){const z=s.len[M]<255?0:kn(s,P[M]);ne+=300+z*Ra(s,P[M]),te+=z*Ri}if(!Z&&n[M]===re.STEM&&r[M]>a[M]){const z=Nt(Math.min(r[M],a[M]+6))-K;ne+=z*Ti,Q+=z*Ti,te+=z*rn}n[M]===re.FLOWER&&(Q=ne),p[M]=Q;const ie=s.gene[P[M]*ft+de.WOOD],Ce=n[M]===re.FLOWER?0:Math.min(250,Math.floor(Math.sqrt(u[M]*64)*(B||ie<90?4:6+(ie>>6)))>>3);g[M]=Ce,c[M]<Ce&&(ne+=8+(c[M]>>3));const ke=Ds(s,M);if(C>=0){let z=Math.min(h[M]-Q,F*Zs);z>0&&(h[M]-=z,h[C]+=z),B&&(z=Math.min(l[M]-ke,q?F*to:I),z>0&&(l[M]-=z,l[C]+=z),z=Math.min(f[M]-te,F*so),z>0&&(f[M]-=z,f[C]+=z))}const Fe=Math.max(0,Y-h[M]),Oe=Math.max(0,Q-h[M])-Fe,Pe=Math.max(0,ne-h[M])-Fe-Oe,ce=Math.max(0,ke-l[M]),O=Math.max(0,te-f[M]);if(x[M]=Math.min(Fe+w[M],F*Zs),b[M]=Math.min(Oe+S[M],F*Zs-x[M]),A[M]=Math.min(Pe+k[M],F*Zs-x[M]-b[M]),_[M]=Math.min(ce+E[M],q?F*to:1<<30),R[M]=Math.min(O+T[M],F*so),C>=0){if(B!==(n[C]===re.ROOT)){const z=s.share[P[M]];b[M]=b[M]*(B?z:256-z)>>7,A[M]=A[M]*(B?z:256-z)>>7}w[C]+=x[M],S[C]+=b[M],k[C]+=A[M],E[C]+=_[M],T[C]+=R[M],u[C]+=u[M],v[C]+=v[M],d[M]<254&&d[M]+1<d[C]&&!B&&(d[C]=d[M]+1)}}for(let M=0;M<e;M++){const C=t[M];if(C>=0){let B;const Z=L[C]-w[C],F=Z-S[C];Z<0?B=Math.floor(L[C]*x[M]/w[C]):F<0?B=x[M]+Math.floor(Z*b[M]/S[C]):B=x[M]+b[M]+(k[C]>F?Math.floor(F*A[M]/k[C]):A[M]),B>0&&(h[C]-=B,h[M]+=B),B=E[C]>U[C]?Math.floor(U[C]*_[M]/E[C]):_[M],B>0&&(l[C]-=B,l[M]+=B),B=T[C]>N[C]?Math.floor(N[C]*R[M]/T[C]):R[M],B>0&&(f[C]-=B,f[M]+=B)}L[M]=Math.max(0,h[M]-p[M]),U[M]=Math.max(0,l[M]-(C<0?0:Ds(s,M)>>1)),N[M]=f[M]}}function Mt(s,e,t,n,i,o,a,r,c){const l=s.n++;return s.par[l]=t,s.who[l]=e,s.kind[l]=n,s.dir[l]=i&255,s.ord[l]=o,s.idx[l]=a>255?255:a,s.form[l]=r,s.big[l]=c>255?255:c,s.rnd[l]=ss(s.rng)>>>24,s.len[l]=0,s.ill[l]=0,s.leaf[l]=0,s.age[l]=0,s.gir[l]=n===re.ROOT?5:7,s.wat[l]=0,s.sug[l]=0,s.nut[l]=0,s.x[l]=t<0?s.sx[e]:s.x[t],s.y[l]=t<0?s.sy[e]:s.y[t],s.many[e]++,n===re.ROOT&&s.under[e]++,r&ve.TIP&&(n===re.ROOT?s.dips:s.tips)[e]++,l}const Ma=s=>90+(s*s/50|0),Hs=(s,e)=>s.n<Pi-8&&s.many[e]<Ma(Me(s,e,de.WOOD)),ln=(s,e)=>Hs(s,e)&&s.under[e]*5<Ma(Me(s,e,de.WOOD))*2&&s.under[e]<14+s.many[e]-s.under[e],cn=(s,e,t)=>s.green[s.col[e]]>(t+1)*260;function hn(s,e,t,n){if(t<0)return!1;const i=s.type[t];return(i===y.EMPTY||i===y.MESH||i===y.FEED&&n)&&e.ice[t]<=I>>1}const $s=s=>s.params.gy>0?192:s.params.gy<0?64:s.params.gx>0?128:s.params.gx<0?0:192,io=(s,e,t)=>{const n=(e-s+128&255)-128;return s+(n>t?t:n<-t?-t:n)};function fn(s,e,t,n,i,o,a,r,c){const l=Me(t,n,de.LEAN),h=t.x[i],f=t.y[i],u=$s(s),d=ze(s,h,f);let v=o;const g=d>=0?t.light[d]:0;(s.params.gx!==0||s.params.gy!==0)&&(l>160&&r>2?v=io(v,u+128,l-150>>4):v=io(v,g>4096?u-(t.sun*19>>3):u,Math.max(1,176-l>>(a>0?6:4))));const p=ze(s,h+(st[v-30&255]*5>>4),f+(rt[v-30&255]*5>>4)),x=ze(s,h+(st[v+30&255]*5>>4),f+(rt[v+30&255]*5>>4)),b=(x<0?0:t.light[x])-(p<0?0:t.light[p])>>11;v+=b>8?8:b<-8?-8:b,v+=ye(t.rng,9)-4;const A=ss(t.rng)&1?1:-1;for(const _ of[0,14,-14,28,-28,44,-44,64,-64]){const R=v+_*A&255,w=ze(s,h+(st[R]*c>>11),f+(rt[R]*c>>11)),S=ze(s,h+(st[R]*c>>10),f+(rt[R]*c>>10));if(hn(s,e,w,r<3&&a===0)&&hn(s,e,S,r<3&&a===0))return R}return-1}function un(s,e,t,n,i,o,a,r){const c=t.x[i],l=t.y[i],h=$s(s)+128&255,f=Me(t,n,de.ROOT);let u=-1e9,d=-1;for(const v of[0,-22,22,-44,44]){const g=o+v&255;let p=ye(t.rng,24)-(v<0?-v:v)/4,x=!1;for(let A=1;A<5;A++){const _=A===1?r:r+(A-1)*2*qe,R=ze(s,c+(st[g]*_>>10),l+(rt[g]*_>>10)),w=R<0?y.WALL:s.type[R];if(w!==y.FEED&&w!==y.EMPTY){A===1?x=!0:p-=30/A;break}const S=e.liq[R];if(w===y.EMPTY&&S===0){p-=A===1?90:30;continue}p+=Math.min(24,Math.floor(S*24/$e))/A+Math.min(16,t.soil[R]>>7)/A,A===1&&(p-=Math.min(60,t.roots[R]*14))}if(x)continue;const b=(h-g+128&255)-128;p+=(64-(b<0?-b:b))*f>>(a===0?9:11),p>u&&(u=p,d=g)}return d}function dn(s,e,t){const n=Ea(Me(s,e,de.STEP));return s.rules&Ne.adapt&&t<3e4?n+(n*(3e4-t)>>16):n}function w0(s,e,t,n){const i=t.who[n],o=t.col[i];t.form[n]&=-2,(t.kind[n]===re.ROOT?t.dips:t.tips)[i]--;const a=ze(s,t.x[n],t.y[n]),r=t.ord[n],c=t.idx[n];if(t.kind[n]===re.ROOT){const b=14+(Me(t,i,de.ROOT)>>3)>>r,A=t.big[n];if(c<b&&ln(t,i)){const _=un(s,e,t,i,n,t.dir[n],r,A);_>=0?Mt(t,i,n,re.ROOT,_,r,c+1,ve.TIP,A):t.form[n]|=ve.BUD}if(r<2&&c%2===1&&ln(t,i)&&(cn(t,i,t.dips[i])||r===0&&c===1)){const _=ss(t.rng)&1?1:-1,R=un(s,e,t,i,n,t.dir[n]+_*(40+ye(t.rng,24)),r+1,A);R>=0&&Mt(t,i,n,re.ROOT,R,r+1,0,ve.TIP,A)}return}const l=Me(t,i,de.WOOD),h=Me(t,i,de.FLOAT)>128,f=a<0?0:t.light[a];let u=Ta(l)>>r;r>0&&(u=Math.min(u,3+u*(200+t.rnd[n])>>9));let d=c>=u,v=c0(Me(t,i,de.LEAF));if(h){const b=a-s.w;d=!(a>=0&&e.liq[a]>I>>1)||b<0||e.liq[b]<I>>1,d?t.form[n]|=ve.FLOAT:v=0}else v=v*(256-r*48)>>8,r===0&&c<4&&(v=v*(150+c*30)>>8),t.rules&Ne.adapt&&(f<3e4&&(v=v*300>>8),t.wat[o]<gs&&(v=v*170>>8));t.form[n]^=(c&1)!==0?ve.SIDE:0,t.big[n]=v>255?255:v,r<f0(l)&&c>=2&&!h&&(t.form[n]|=ve.BUD);const g=t.old[i]>150+l*3;if(d){const b=h?t.made[i]%3===2:r>0||l<120;t.rules&Ne.seed&&g&&b&&Hs(t,i)&&(l<120||wt(t.rng,24e3))&&(h&&(t.big[n]=0),Mt(t,i,n,re.FLOWER,h?192:t.dir[n],r,c,0,60));return}if(!Hs(t,i))return;const p=dn(t,i,f),x=fn(s,e,t,i,n,t.dir[n],r,c,p);x>=0?Mt(t,i,n,re.STEM,x,r,c+1,ve.TIP|t.form[n]&ve.SIDE,p):t.form[n]|=ve.BUD}function E0(s,e,t){const{rules:n,rng:i,dead:o}=t,a=t.n,r=(n&Ne.carry)!==0;o.fill(0,0,a);let c=!1;for(let l=0;l<a;l++){const h=t.par[l],f=t.who[l],u=t.kind[l];if(h>=0&&o[h]){o[l]=1;continue}const d=ze(s,t.x[l],t.y[l]),v=d<0?0:t.light[d],g=Me(t,f,de.WOOD);if(u===re.ROOT&&d>=0&&s.type[d]!==y.FEED&&e.liq[d]===0&&t.age[l]>40&&(t.ill[l]=Math.min(255,t.ill[l]+5)),u===re.STEM&&h>=0&&t.near[l]===255&&t.green[l]===0&&t.age[l]>150&&t.big[l]<=t.leaf[l]&&(t.ill[l]=Math.min(255,t.ill[l]+5)),t.ill[l]>=240){o[l]=1,c=!0;continue}const p=t.ill[l]<24;if(u===re.STEM&&t.leaf[l]>0){const x=t.age[l]>d0+t.rnd[l]*2&&g>60||t.gir[l]>72&&g>90,b=(t.age[l]&31)===0&&t.age[l]>90&&v<5e3&&!(t.form[l]&ve.FLOAT)&&e.liq[d]===0;if(t.ill[l]>150||x||b){const A=x&&!b&&t.ill[l]<24&&t.gir[l]<48,_=Math.min(t.nut[l],Nt(t.leaf[l])*rn);t.nut[l]-=_>>1,d>=0?t.lit[d]+=_>>1:t.nut[l]+=_>>1,t.leaf[l]=0,A?t.age[l]=0:(t.big[l]=0,t.form[l]|=ve.BARE)}}if(u===re.STEM&&!(t.form[l]&(ve.TIP|ve.BARE))&&t.leaf[l]<t.big[l]&&p){const x=Math.min(t.big[l],t.leaf[l]+(t.big[l]>90?2:1)),b=Nt(x)-Nt(t.leaf[l]);t.sug[l]>=b*Ti&&(!r||t.nut[l]>=b*rn)&&t.wat[l]>gs>>1&&(t.sug[l]-=b*Ti,t.leaf[l]=x)}if(p&&t.gir[l]<t.aim[l]&&(h<0||t.par[h]<0||t.gir[l]<t.gir[h])){const x=1+(t.gir[l]>>4);t.sug[l]>x+12&&(t.gir[l]++,t.sug[l]-=x)}if(t.form[l]&ve.TIP){if(!p)continue;const x=u===re.ROOT,b=t.big[l],A=!x&&Me(t,f,de.FLOAT)>128;let _=x?30-t.ord[l]*4:A?48:32-t.ord[l]*6;!x&&n&Ne.adapt&&v<3e4&&(_+=8);const R=1+Math.floor(an*_*b/(A?255*900:32640)),w=r?1+Math.floor(Ei*_*b/32640):0;if(t.sug[l]<R||t.nut[l]<(r?Math.floor(Ei*t.len[l]/255)+w:0)||t.wat[l]<gs>>2)continue;const S=Math.min(255,t.len[l]+_),k=t.x[h]+Math.trunc(st[t.dir[l]]*b*S/(1024*255)),E=t.y[h]+Math.trunc(rt[t.dir[l]]*b*S/(1024*255)),T=ze(s,k,E),L=x?T>=0&&(s.type[T]===y.FEED||s.type[T]===y.EMPTY):hn(s,e,T,t.idx[l]<3&&t.ord[l]===0);if(t.sug[l]-=R,!L){t.form[l]=t.form[l]&-2|(x?0:ve.BUD),t.big[l]=x?b:0;continue}t.len[l]=S,t.x[l]=k,t.y[l]=E,S===255&&w0(s,e,t,l);continue}if(u===re.FLOWER){T0(s,t,l);continue}if(u===re.STEM&&t.form[l]&ve.BUD&&p&&t.near[l]>1+(Me(t,f,de.APEX)>>4)&&v>12e3&&cn(t,f,t.tips[f])&&Hs(t,f)&&wt(i,6e3)){const x=t.near[l]===255&&t.ord[l]===0&&t.idx[l]+1<Ta(g)>>1?0:Math.min(3,t.ord[l]+1),b=h0(Me(t,f,de.ANGLE))>>(x===0?1:0),A=dn(t,f,v),_=fn(s,e,t,f,l,t.dir[l]+(t.form[l]&ve.SIDE?b:-b),x,1,A);t.form[l]&=-3,_>=0&&(Mt(t,f,l,re.STEM,_,x,x===0?t.idx[l]+1:0,ve.TIP|t.form[l]&ve.SIDE,A),t.near[l]=0)}if(h<0&&t.old[f]%20===10&&n&Ne.root&&t.dips[f]===0&&t.sug[l]>60&&ln(t,f)&&(t.under[f]<4||t.wat[l]<gs*2||r&&t.nut[l]<400)){const x=un(s,e,t,f,l,$s(s)+128+ye(i,101)-50,0,120);x>=0&&Mt(t,f,l,re.ROOT,x,0,0,ve.TIP,120)}if(h<0&&t.old[f]%10===0){const x=t.near[l]===255&&t.green[l]===0&&t.old[f]>60,b=Me(t,f,de.TUFT)>>4;if((t.made[f]<b&&cn(t,f,t.tips[f]*2)||x&&t.sug[l]>an)&&Hs(t,f)){const A=t.made[f]++,_=A&1?1:-1,R=Math.min(70,(A+1>>1)*(4+(Me(t,f,de.ANGLE)>>5))+ye(i,8)),w=dn(t,f,v),S=fn(s,e,t,f,l,$s(s)+(x?0:_*R),0,0,w);S>=0&&Mt(t,f,l,re.STEM,S,0,0,ve.TIP|ve.TILLER|(_>0?ve.SIDE:0),w)}}}c&&ka(s,e,t,!1)}function ka(s,e,t,n){const{dead:i,map:o}=t;let a=0;for(;a<t.n&&i[a]===0;)o[a]=a,a++;for(let r=a;r<t.n;r++){const c=t.par[r];if(c>=0&&i[c]&&(i[r]=1),i[r]){o[r]=-1,Sa(s,e,t,ze(s,t.x[r],t.y[r]),t.wat[r],t.nut[r],n),c<0&&(t.st[t.who[r]]=et.NONE,t.sw[t.who[r]]=t.ss[t.who[r]]=t.sn[t.who[r]]=0);continue}if(o[r]=a,a!==r){for(const l of Ys)t[l][a]=t[l][r];t.near[a]=t.near[r],t.green[a]=t.green[r]}t.par[a]=c<0?-1:o[c],c<0&&(t.col[t.who[r]]=a),a++}t.n=a}function Sa(s,e,t,n,i,o,a){if(a){e.added-=i,t.given-=o;return}const r=n<0?s.w*(s.h>>1)+(s.w>>1):n;(e.liq[r]>0?e.kind[r]!==xe.WATER:s.type[r]===y.EMPTY&&(t.rules&Ne.cycle)!==0)?t.air+=i:i>0&&(e.liq[r]===0&&(e.kind[r]=xe.WATER),e.liq[r]+=i),t.lit[r]+=o}function T0(s,e,t){const n=e.who[t];if(e.ill[t]>0)return;if(e.len[t]<255){if(e.sug[t]<8)return;e.sug[t]-=8,e.len[t]=Math.min(255,e.len[t]+4),e.age[t]=0;return}const i=Ra(e,n),o=kn(e,n);if(e.age[t]<90+(e.rnd[t]>>2)||e.age[t]<420&&e.sug[t]<i*o)return;let a=Math.min(o,Math.floor(e.sug[t]/i)),r=-1,c=52*qe*(52*qe);for(let l=0;l<e.n;l++){if(e.kind[l]!==re.FLOWER||e.len[l]<128||e.who[l]===n||e.kin[e.who[l]]!==e.kin[n])continue;const h=e.x[l]-e.x[t],f=e.y[l]-e.y[t],u=h*h+f*f;u<c&&(c=u,r=e.who[l])}for(let l=0;l<xt&&a>0;l++){if(e.st[l]!==et.NONE)continue;const h=Math.min(Ai,e.wat[t]),f=Math.min(Ri,e.nut[t]);e.sug[t]-=i,e.wat[t]-=h,e.nut[t]-=f,e.st[l]=et.SEED,e.sw[l]=h,e.ss[l]=i,e.sn[l]=f,e.sx[l]=e.x[t],e.sy[l]=e.y[t],e.kin[l]=e.kin[n],e.gen[l]=Math.min(255,e.gen[n]+1),e.hard[l]=0,e.made[l]=0,e.kids[l]=0,e.wait[l]=0,e.old[l]=0;for(let u=0;u<ft;u++){let d=Me(e,r>=0&&ss(e.rng)&1?r:n,u);s.params.mutation>0&&ye(e.rng,1e3)<s.params.mutation&&(d+=ye(e.rng,65)-32,d=d<0?0:d>255?255:d),e.gene[l*ft+u]=d}e.kids[n]<255&&e.kids[n]++,a--}e.sug[e.col[n]]+=e.sug[t],e.sug[t]=0,e.ill[t]=255}const A0=24,R0=700;function M0(s,e,t,n){const i=s.w,o=Me(t,n,de.SEED),a=Me(t,n,de.FLOAT)>128;let r=t.sx[n],c=t.sy[n];const l=ze(s,r,c);if(l<0){Yi(s,e,t,n);return}t.wait[n]=Math.min(65535,t.wait[n]+1);const h=s.params.gx,f=s.params.gy,u=T=>T>=0&&s.type[T]===y.EMPTY&&e.ice[T]<=I>>1;let d=0,v=0;const g=e.liq[l]>I>>1,p=ze(s,r+h*qe,c+f*qe);if(g){const T=e.tr[l]>>14,L=e.td[l]>>14;if(d=(T>60?60:T<-60?-60:T)+ye(t.rng,9)-4,v=(L>60?60:L<-60?-60:L)+(o>96&&!a?-f*20:f*14),o>96&&!a){const U=l-f*i;U>=0&&U<s.n&&e.liq[U]<I>>1&&v*f<0&&(v=0)}}else if(u(p)){const T=60-(o>>3)-(o>150?14:0);v=f*T,d=h*T;const L=o>>2;if(L>0){const U=(t.wait[n]>>4)*37+n*91&255;d+=(st[U]*L>>10)+ye(t.rng,7)-3}}if(d!==0&&u(ze(s,r+d,c))&&(r+=d),v!==0&&u(ze(s,r,c+v))&&(c+=v),t.sx[n]=r,t.sy[n]=c,s.type[l]!==y.EMPTY&&s.type[l]!==y.FEED){Yi(s,e,t,n);return}if(t.wait[n]>R0){Yi(s,e,t,n);return}const x=ze(s,r,c),b=ze(s,r+h*qe,c+f*qe),A=b>=0&&(s.type[b]===y.FEED||s.type[x]===y.FEED),_=e.liq[x]>I>>1,R=_||s.type[x]===y.FEED&&e.liq[x]>=$e;if(!A||(a?!R:_)){t.old[n]=0;return}let w=!1;for(let T=0,L=b;T<7&&L>=0&&L<s.n&&s.type[L]===y.FEED;T++,L+=f*i+h)if(e.liq[L]>$e>>3){w=!0;break}const S=s.temp[x]*1e3|0,k=Me(t,n,de.WARM);if(!w||S<60+(k>>2)||S>420){t.old[n]=0;return}if(++t.old[n]<A0)return;let E=0;for(let T=0;T<t.n;T++)t.par[T]<0&&Math.abs(t.x[T]-r)<2*qe&&Math.abs(t.y[T]-c)<3*qe&&E++;if(E>0||t.n>Pi-64){t.old[n]=0;return}k0(t,n,$s(s))}function Yi(s,e,t,n){Sa(s,e,t,ze(s,t.sx[n],t.sy[n]),t.sw[n],t.sn[n],!1),t.sw[n]=t.ss[n]=t.sn[n]=0,t.st[n]=et.NONE}function k0(s,e,t){s.st[e]=et.GROWING,s.old[e]=0,s.made[e]=1,s.hard[e]=0,s.sy[e]=(s.sy[e]&-64)+58;const n=Mt(s,e,-1,re.STEM,t,0,0,ve.BARE,0);s.len[n]=255,s.wat[n]=s.sw[e],s.sug[n]=s.ss[e],s.nut[n]=s.sn[e],s.sw[e]=s.ss[e]=s.sn[e]=0,s.col[e]=n,s.rules&Ne.root&&Mt(s,e,n,re.ROOT,t+128,0,0,ve.TIP,120),Mt(s,e,n,re.STEM,t+ye(s.rng,13)-6,0,0,ve.TIP|ve.TILLER,Ea(Me(s,e,de.STEP)))}function S0(s,e,t){const{soil:n,lit:i}=t,{type:o}=s,{liq:a,tr:r,td:c}=e,l=s.w,h=s.n,f=s.params.gy*l+s.params.gx,u=(t.rules&Ne.cycle)!==0,d=$e>>4;for(let v=1,g=s.tick>>2&1;v<s.h-1;v++)for(let p=1+(v+g&1);p<l-1;p+=2){const x=v*l+p;if(o[x]===y.FEED)for(let b=0;b<4;b++){const A=b===0?x+1:b===1?x-1:b===2?x+l:x-l;if(o[A]!==y.FEED||a[x]===a[A])continue;const _=a[x]>a[A]?x:A,R=_===x?A:x;if(a[R]>=Es||e.kind[_]!==xe.WATER||a[R]>0&&e.kind[R]!==xe.WATER||e.ice[_]+e.ice[R]>0)continue;const w=Math.min(a[_]-a[R]>>3,Es-a[R]);w<64||(a[R]===0&&(e.kind[R]=xe.WATER),a[_]-=w,a[R]+=w)}}for(let v=0;v<h;v++){const g=f>0?h-1-v:v,p=i[g],x=n[g];if((p|x)===0)continue;const b=g+f,A=f!==0&&b>=0&&b<h,_=a[g];if(o[g]===y.EMPTY&&A&&o[b]===y.EMPTY){if(p>0&&(_===0||(s.tick&12)===0)&&(i[b]+=p,i[g]=0),x>0&&_===0){n[b]+=x,n[g]=0;continue}}else if(p>0&&u){const R=A&&o[b]===y.FEED?b:g;if(_>0||a[R]>0){const w=Math.min(p,(p>>7)+1);i[g]-=w,n[R]+=w}}if(x!==0){if(o[g]===y.EMPTY&&_===0&&A&&o[b]===y.FEED){n[b]+=x,n[g]=0;continue}if(!(_<d))for(let R=0;R<4;R++){const w=R===0?g+1:R===1?g-1:R===2?g+l:g-l;if(w<0||w>=h||a[w]<d||o[w]===y.WALL)continue;const S=R===0?r[g]:R===1?-r[w]:R===2?c[g]:-c[w];let k=n[g]-n[w]>>4;k<0&&(k=0),S>0&&(k+=Math.floor(n[g]*Math.min(S,_)/(_*4))),k>n[g]&&(k=n[g]),n[g]-=k,n[w]+=k}}}}function L0(s,e,t){const n=s.w,i=(t.air>>7)+256;for(let o=0;o<8&&t.air>0;o++){const a=1+ye(t.rng,n-2);if(t.roof>0){const r=(t.roof+1)*n+a;if(t.air<I||o>1+t.air/(I*4)||s.type[r]!==y.EMPTY||e.liq[r]>=I>>1||e.liq[r]>0&&e.kind[r]!==xe.WATER)continue;e.kind[r]=xe.WATER,e.liq[r]+=I>>2,t.air-=I>>2;continue}for(let r=1;r<s.h-1;r++){const c=r*n+a;if(s.type[c]===y.EMPTY&&e.liq[c]<I>>1&&e.ice[c]===0)continue;const l=s.type[c]===y.FEED?$e-e.liq[c]:s.type[c]===y.EMPTY&&e.liq[c]>=I>>1&&e.liq[c]<I?I-e.liq[c]:0;if(l<=0||e.liq[c]>0&&e.kind[c]!==xe.WATER)break;const h=Math.min(l,i,t.air);e.liq[c]===0&&(e.kind[c]=xe.WATER),e.liq[c]+=h,t.air-=h;break}}}function Sn(s,e){e.roots.fill(0);for(let t=0;t<e.n;t++){if(e.kind[t]!==re.ROOT)continue;const n=ze(s,e.x[t],e.y[t]);n>=0&&e.roots[n]<255&&e.roots[n]++}}function F0(s,e){const t=s.ext?.plants;return!t||!(t.rules&Ne.cycle)||(t.roots[e]|t.roots[e-1]|t.roots[e+1])===0?!1:s.fx[e]<3&&s.fx[e]>-3&&s.fy[e]<3&&s.fy[e]>-3}function D0(s,e,t){const n=s.ext?.plants;if(!n)return;const i=n.soil[e];n.soil[e]=n.soil[t],n.soil[t]=i}function La(s,e,t,n,i,o=Rn[t]?.genes){const a=i*s.w+n;if(!o||n<1||i<1||n>=s.w-1||i>=s.h-1||s.type[a]!==y.EMPTY&&s.type[a]!==y.FEED)return!1;let r=0;for(;r<xt&&e.st[r]!==et.NONE;)r++;if(r===xt)return!1;e.st[r]=et.SEED,e.kin[r]=t,e.gen[r]=0,e.hard[r]=0,e.made[r]=0,e.kids[r]=0,e.wait[r]=0,e.old[r]=0;for(let c=0;c<ft;c++)e.gene[r*ft+c]=o[c];return e.sx[r]=n*qe+32,e.sy[r]=i*qe+32,e.sw[r]=Ai,e.ss[r]=m0,e.sn[r]=Ri,s.ext.fluid.added+=Ai,e.given+=Ri,!0}function C0(s,e,t,n,i,o){const a=s.ext.fluid,r=t*qe+32,c=n*qe+32,l=i*qe+40;e.dead.fill(0,0,e.n);let h=!1;for(let f=0;f<e.n;f++){const u=e.x[f]-r,d=e.y[f]-c;u*u+d*d<=l*l&&(e.dead[f]=1,h=!0)}if(h&&ka(s,a,e,o),o){for(let f=0;f<xt;f++){if(e.st[f]!==et.SEED)continue;const u=e.sx[f]-r,d=e.sy[f]-c;u*u+d*d>l*l||(a.added-=e.sw[f],e.given-=e.sn[f],e.sw[f]=e.ss[f]=e.sn[f]=0,e.st[f]=et.NONE)}for(let f=Math.max(0,n-i);f<=Math.min(s.h-1,n+i);f++)for(let u=Math.max(0,t-i);u<=Math.min(s.w-1,t+i);u++){const d=f*s.w+u;e.given-=e.soil[d]+e.lit[d],e.soil[d]=e.lit[d]=0}}Sn(s,e)}function P0(s,e,t,n,i,o,a){for(let r=n;r<=o;r++)for(let c=t;c<=i;c++){const l=r*s.w+c;s.type[l]===y.FEED&&(e.soil[l]+=a,e.given+=a)}}function N0(s){const e={plants:0,seeds:0,nodes:s.n,leaf:0,oldest:0,kinds:Rn.map(()=>0)};for(let t=0;t<xt;t++)s.st[t]===et.SEED&&e.seeds++,s.st[t]===et.GROWING&&(e.plants++,e.kinds[s.kin[t]]++,e.oldest=Math.max(e.oldest,s.gen[t]));for(let t=0;t<s.n;t++)s.kind[t]===re.STEM&&(e.leaf+=Nt(s.leaf[t])/16);return e}function Gs(s,e){if(e.k==="param"){U0(s,e.key,e.value);return}if(e.k==="sow"){s.ext?.plants&&La(s,s.ext.plants,e.kin|0,e.x|0,e.y|0);return}if(e.k==="pour"&&!s.ext?.fluid)return;const t=Math.max(0,Math.min(8,e.r|0)),n=t*t+t,i=e.x|0,o=e.y|0;for(let a=-t;a<=t;a++)for(let r=-t;r<=t;r++){if(r*r+a*a>n)continue;const c=i+r,l=o+a;if(c<0||l<0||c>=s.w||l>=s.h)continue;const h=l*s.w+c;e.k==="pour"?i0(s,s.ext.fluid,e.what,h):(B0(s,e,h),e.tool==="erase"&&s.ext?.fluid&&n0(s.ext.fluid,h))}e.k==="brush"&&s.ext?.plants&&(e.tool==="cut"||e.tool==="erase")&&C0(s,s.ext.plants,i,o,t,e.tool==="erase")}function U0(s,e,t){const n=s.params;e==="gx"||e==="gy"?n[e]=t>0?1:t<0?-1:0:e==="mutation"?n.mutation=Math.max(0,Math.min(1e3,Math.round(t))):e==="ambient"&&(n.ambient=Math.max(0,Math.min(1,Math.fround(t))))}function no(s,e){s.type[e]=y.EMPTY,s.energy[e]=0,s.gene[e]=0,s.age[e]=0}function He(s,e,t,n=0){s.type[e]=t,s.gene[e]=n&255,s.age[e]=0,s.energy[e]=t===y.MESH?60:t===y.REPLICATOR?40:0,s.blue[e]=t===y.MESH?y.MESH:0}function B0(s,e,t){switch(e.tool){case"draw":{const n=e.mat??y.FEED,i=s.type[t];n===y.FEED?i===y.EMPTY&&wt(s.rng,32768)&&He(s,t,n):(i===y.EMPTY||i===y.FEED||n===y.WALL||n===y.HEATER)&&He(s,t,n,e.gene??0);break}case"erase":no(s,t),s.blue[t]=0;break;case"cut":s.type[t]!==y.WALL&&s.type[t]!==y.HEATER&&no(s,t);break;case"heat":s.temp[t]=Math.min(1,s.temp[t]+.35);break;case"cool":s.temp[t]=Math.max(0,s.temp[t]-.35);break;case"push":{const n=Math.sign(e.dx??0),i=Math.sign(e.dy??0);s.fx[t]=n*6,s.fy[t]=i*6;break}}}const I0=.2,q0=.0015,O0=40,z0=220,oo=30;function Ln(s){V0(s),$0(s),H0(s),s.ext?.fluid&&Sr(s,s.ext.fluid),s.ext?.plants&&p0(s,s.ext.plants),s.tick++}function V0(s){const{w:e,h:t,temp:n,tempB:i,type:o}=s,a=s.params.ambient;for(let r=0;r<t;r++){const c=r*e;for(let l=0;l<e;l++){const h=c+l;if(o[h]===y.HEATER){i[h]=1;continue}const f=n[h],u=l>0?n[h-1]:f,d=l<e-1?n[h+1]:f,v=r>0?n[h-e]:f,g=r<t-1?n[h+e]:f;let p=f+I0*((u+d+v+g)*.25-f);p+=q0*(a-p),i[h]=p<0?0:p>1?1:p}}s.ext?.fluid&&Qr(s,s.ext.fluid),s.temp.set(i)}function H0(s){const{fx:e,fy:t,n}=s;for(let i=0;i<n;i++){const o=e[i];o!==0&&(e[i]=o>0?o-1:o+1);const a=t[i];a!==0&&(t[i]=a>0?a-1:a+1)}}function $0(s){const e=s.w,t=s.h,n=s.type,i=s.stamp,o=s.tick+1>>>0,a=s.params.gy,r=(s.tick&1)===0,c=a>0||a===0&&(s.tick&2)===0;for(let l=0;l<t;l++){const h=c?t-1-l:l;for(let f=0;f<e;f++){const u=r?f:e-1-f,d=h*e+u;if(i[d]===o)continue;switch(n[d]){case y.FEED:if(s.ext&&(Wr(s,d)||F0(s,d)))break;Fn(s,u,h,d,o);break;case y.CRYSTAL:G0(s,u,h,d,o);break;case y.MESH:W0(s,u,h,d,o);break;case y.REPLICATOR:X0(s,u,h,d,o);break}}}}function Cs(s,e,t,n){s.type[t]=s.type[e],s.energy[t]=s.energy[e],s.gene[t]=s.gene[e],s.age[t]=s.age[e],s.type[e]=y.EMPTY,s.energy[e]=0,s.gene[e]=0,s.age[e]=0,s.stamp[t]=n,s.ext&&(Xr(s,e,t),D0(s,e,t))}function Ps(s,e,t){return e>=0&&t>=0&&e<s.w&&t<s.h&&s.type[t*s.w+e]===y.EMPTY&&!(s.ext?.fluid&&Gr(s,t*s.w+e))}function Fn(s,e,t,n,i){let o=s.fx[n],a=s.fy[n];if(o=o>0?1:o<0?-1:0,a=a>0?1:a<0?-1:0,o===0&&a===0&&(o=s.params.gx,a=s.params.gy),o===0&&a===0){if(!wt(s.rng,16384))return!1;const f=ye(s.rng,4)*2;return o=yt[f],a=_t[f],Ps(s,e+o,t+a)?(Cs(s,n,(t+a)*s.w+e+o,i),!0):!1}if(Ps(s,e+o,t+a))return Cs(s,n,(t+a)*s.w+e+o,i),!0;let r,c,l,h;if(o===0||a===0?(r=o===0?-1:o,c=a===0?-1:a,l=o===0?1:o,h=a===0?1:a):(r=o,c=0,l=0,h=a),ss(s.rng)&1){const f=r,u=c;r=l,c=h,l=f,h=u}return Ps(s,e+r,t+c)?(Cs(s,n,(t+c)*s.w+e+r,i),!0):Ps(s,e+l,t+h)?(Cs(s,n,(t+h)*s.w+e+l,i),!0):!1}function G0(s,e,t,n,i){const o=s.temp[n];if(o>Jt.CRYSTAL_MELT){s.type[n]=y.FEED,s.energy[n]=0,s.stamp[n]=i;return}if(o>Jt.CRYSTAL_GROW_MAX)return;const a=Math.floor((Jt.CRYSTAL_GROW_MAX-o)*4e4);if(!wt(s.rng,a))return;const r=ma[s.gene[n]&3],c=r[ye(s.rng,r.length)],l=e+yt[c],h=t+_t[c];if(l<0||h<0||l>=s.w||h>=s.h)return;const f=h*s.w+l;s.type[f]===y.FEED&&(s.type[f]=y.CRYSTAL,s.gene[f]=s.gene[n],s.energy[f]=0,s.age[f]=0,s.stamp[f]=i)}function W0(s,e,t,n,i){const o=s.w;if(s.temp[n]>Jt.MESH_BURN){s.type[n]=y.FEED,s.energy[n]=0,s.stamp[n]=i;return}let a=0;for(let u=0;u<8;u+=2){const d=e+yt[u],v=t+_t[u];if(d<0||v<0||d>=o||v>=s.h)continue;const g=s.type[v*o+d];(g===y.MESH||g===y.WALL)&&a++}if(a===0){s.blue[n]=0,Fn(s,e,t,n,i);return}const r=ye(s.rng,4)*2,c=e+yt[r],l=t+_t[r];if(c<0||l<0||c>=o||l>=s.h)return;const h=l*o+c,f=s.type[h];if(f===y.FEED&&s.energy[n]<z0)s.type[h]=y.EMPTY,s.energy[n]=Math.min(255,s.energy[n]+O0),s.stamp[h]=i;else if(f===y.MESH){const u=s.energy[n]+s.energy[h],d=u>>1;s.energy[n]=d,s.energy[h]=u-d}else f===y.EMPTY&&s.blue[h]===y.MESH&&s.energy[n]>=oo&&s.temp[h]<Jt.MESH_REPAIR_MAX&&(s.type[h]=y.MESH,s.energy[n]-=oo,s.energy[h]=0,s.gene[h]=0,s.age[h]=0,s.stamp[h]=i)}function X0(s,e,t,n,i){const o=s.w,a=s.gene[n],r=s.age[n]+1;if(s.age[n]=r>65535?65535:r,s.temp[n]>vr(a)||r>mr(a)){s.type[n]=y.FEED,s.energy[n]=0,s.gene[n]=0,s.age[n]=0,s.stamp[n]=i;return}if((r&1)===0){const f=3-Ws(a),u=s.energy[n]+f;s.energy[n]=u>255?255:u}if(s.energy[n]>=dr(a)){const f=zs(a),u=wt(s.rng,32768)?f:ye(s.rng,8);for(let d=0;d<8;d++){const v=u+d&7,g=e+yt[v],p=t+_t[v];if(g<0||p<0||g>=o||p>=s.h)continue;const x=p*o+g;if(s.type[x]!==y.FEED)continue;let b=a;s.params.mutation>0&&ye(s.rng,1e3)<s.params.mutation&&(b=a^1<<ye(s.rng,8));const A=s.energy[n]>>1;s.type[x]=y.REPLICATOR,s.gene[x]=b,s.energy[x]=A,s.age[x]=0,s.energy[n]-=A,s.stamp[x]=i,s.stamp[n]=i;return}}if(s.fx[n]!==0||s.fy[n]!==0){Fn(s,e,t,n,i);return}if(!wt(s.rng,16384))return;const c=wt(s.rng,32768)?zs(a):ye(s.rng,8),l=e+yt[c],h=t+_t[c];Ps(s,l,h)&&Cs(s,n,h*o+l,i)}const Y0=128,Fa=176;function Da(){return{gx:0,gy:1,mutation:10,ambient:.2}}function Ca(s,e=Y0,t=Fa,n=Da()){const i=e*t,o={w:e,h:t,n:i,tick:0,type:new Uint8Array(i),energy:new Uint8Array(i),gene:new Uint8Array(i),age:new Uint16Array(i),blue:new Uint8Array(i),temp:new Float32Array(i),fx:new Int8Array(i),fy:new Int8Array(i),rng:wn(s),params:{...n},tempB:new Float32Array(i),stamp:new Uint32Array(i)};return o.temp.fill(n.ambient),o}function xs(s){const e={w:s.w,h:s.h,n:s.n,tick:s.tick,type:s.type.slice(),energy:s.energy.slice(),gene:s.gene.slice(),age:s.age.slice(),blue:s.blue.slice(),temp:s.temp.slice(),fx:s.fx.slice(),fy:s.fy.slice(),rng:s.rng.slice(),params:{...s.params},tempB:new Float32Array(s.n),stamp:new Uint32Array(s.n)};return s.ext&&(e.ext=Pa(s.ext)),e}function Pa(s){const e=s.fluid?{fluid:Rr(s.fluid)}:{};return s.plants&&(e.plants=a0(s.plants)),e}function Na(s,e){s.tick=e.tick,s.type.set(e.type),s.energy.set(e.energy),s.gene.set(e.gene),s.age.set(e.age),s.blue.set(e.blue),s.temp.set(e.temp),s.fx.set(e.fx),s.fy.set(e.fy),s.rng.set(e.rng),s.params={...e.params},s.stamp.fill(0),e.ext?s.ext?.fluid&&e.ext.fluid&&!s.ext.plants==!e.ext.plants?(xa(s.ext.fluid,e.ext.fluid),s.ext.plants&&e.ext.plants&&wa(s.ext.plants,e.ext.plants)):s.ext=Pa(e.ext):delete s.ext}function j0(s,e){let t=0;const n=s.type;for(let i=0;i<s.n;i++)n[i]===e&&t++;return t}const Dn=10,K0=[[pe.tension,3],[pe.seep,4],[pe.drag,4],[pe.heat,5],[pe.phase,6],[pe.erode,7],[pe.react,8],[pe.pour,10],[pe.topple,10]],Q0=s=>K0.reduce((e,[t,n])=>s>=n?e|t:e,0)&ga,Ua=9,Z0=[[Ne.grow,2],[Ne.root,3],[Ne.carry,4],[Ne.adapt,5],[Ne.seed,6],[Ne.compete,7],[Ne.cycle,8]],J0=s=>Z0.reduce((e,[t,n])=>s>=n?e|t:e,0)&_a,le={GRASS:0,FERN:1,FLOWER:2,TREE:3,VINE:4,LILY:5};function Xt(s,e){const t=Mn(s.n,e,J0(Ua));return s.ext.plants=t,t}function It(s,e,t,n,i,o,a,r=1,c=s.w-2,l=Es){for(let h=r;h<=c;h++)for(let f=Math.round(n(h));f<=i;f++){const u=f*s.w+h;if(s.type[u]!==y.EMPTY||e.liq[u]>0)continue;He(s,u,y.FEED);const d=f>=o?$e:l;e.liq[u]=d,e.kind[u]=xe.WATER,e.added+=d}P0(s,t,r,1,c,i,a)}function tt(s,e,t,n){let i=e.roof+2;for(;i<s.h-2&&s.type[(i+1)*s.w+n]===y.EMPTY;)i++;La(s,e,t,n,i)}function el(s,e,t,n,i){for(let o=t-i;o<=t+i;o++)for(let a=e-n;a<=e+n;a++){const r=(a-e)/(n+.5),c=(o-t)/(i+.5);r*r+c*c<=1&&He(s,o*s.w+a,y.WALL)}}const ut=(s,e,t)=>{const n=Math.max(0,1-Math.abs(s-e)/t);return n*n*(3-2*n)},tl=[{id:"sprout",name:"First Sprout",blurb:"One seed on a damp hill grows into a tree.",hint:"Cut a branch and see where it grows again.",green:2,build(s){const e=We(s,{gx:0,gy:1,ambient:.2}),t=ht(e,s),n=Xt(e,s);return It(e,t,n,o=>142-12*ut(o,64,60),e.h-2,150,1600),tt(e,n,le.TREE,64),e}},{id:"cellar",name:"Root Cellar",blurb:"Deep ground with stones in it. Roots feel their way round them.",hint:"Pour water into the ground and watch the roots turn.",green:3,build(s){const e=We(s,{gx:0,gy:1,ambient:.2}),t=ht(e,s),n=Xt(e,s);for(const[o,a,r,c]of[[28,116,11,5],[66,108,8,4],[100,122,12,6],[50,134,9,4],[84,142,7,4],[18,144,8,5]])el(e,o,a,r,c);const i=o=>92+3*ut(o,20,30)-4*ut(o,90,50);It(e,t,n,i,e.h-2,132,1200,1,e.w-2,0);for(let o=1;o<e.w-1;o++)for(let a=Math.round(i(o));a<i(o)+7;a++){const r=a*e.w+o;e.type[r]===y.FEED&&t.liq[r]===0&&(t.liq[r]=$e,t.added+=$e)}return[[le.TREE,38],[le.FLOWER,14],[le.GRASS,60],[le.FLOWER,76],[le.TREE,98],[le.GRASS,116]].forEach(([o,a])=>tt(e,n,o,a)),e}},{id:"frost",name:"Frost Line",blurb:"A warm pipe on the right, ice on the left. Plants creep toward the cold.",hint:"Heat the cold side, or raise mutation in the menu.",green:5,build(s){const e=We(s,{gx:0,gy:1,ambient:.095,mutation:90}),t=ht(e,s),n=Xt(e,s);he(e,62,136,e.w-2,138,y.WALL);for(let o=64;o<e.w-1;o+=7)he(e,o,137,Math.min(e.w-2,o+2),137,y.HEATER);const i=o=>130+18*ut(o,26,22)-8*ut(o,104,50);for(let o=2;o<50;o++){const a=Math.max(133,Math.round(i(o)));he(e,o,a,o,a+2,y.WALL)}It(e,t,n,i,e.h-2,133,1500,1,52),It(e,t,n,i,e.h-2,150,1500,53),Qe(e,t,1,134,50,148);for(let o=0;o<e.h;o++)for(let a=0;a<e.w;a++){const r=a/e.w;e.temp[o*e.w+a]=Math.fround(.085+.17*r*r)}return[[le.GRASS,44],[le.FERN,52],[le.FLOWER,62],[le.GRASS,71],[le.TREE,82],[le.FERN,92],[le.FLOWER,101],[le.GRASS,109],[le.FLOWER,118]].forEach(([o,a])=>tt(e,n,o,a)),e}},{id:"meadow",name:"Meadow",blurb:"Many seeds, one field. They race for light, water and room.",hint:"Clear a gap with Erase and see who moves in.",green:7,build(s){const e=We(s,{gx:0,gy:1,ambient:.2,mutation:25}),t=ht(e,s),n=Xt(e,s);It(e,t,n,o=>140-9*ut(o,24,34)+3*ut(o,66,26)-13*ut(o,106,40),e.h-2,148,1500),tt(e,n,le.TREE,106),tt(e,n,le.TREE,20);for(let o=7;o<e.w-6;o+=5+ye(e.rng,3))tt(e,n,[le.GRASS,le.FLOWER,le.FERN,le.FLOWER,le.GRASS][ye(e.rng,5)],o);return e}},{id:"pond",name:"Lily Pond",blurb:"Lilies rise from the mud and lie on the water. Reeds line the bank.",hint:"Drop seeds on the water, or pour more in.",green:6,build(s){const e=We(s,{gx:0,gy:1,ambient:.2}),t=ht(e,s),n=Xt(e,s);It(e,t,n,o=>156-40*ut(Math.max(0,o-18),0,30)-36*ut(Math.max(0,109-o),0,26),e.h-2,128,1600),Qe(e,t,1,126,e.w-2,e.h-2);for(const o of[50,62,76])tt(e,n,le.LILY,o);for(const o of[18,21,24,105,108])tt(e,n,le.GRASS,o);return tt(e,n,le.TREE,9),tt(e,n,le.FERN,120),tt(e,n,le.FLOWER,116),e}},{id:"terrarium",name:"Terrarium",blurb:"A closed case under lamps. What the leaves give off drips from the lid.",hint:"Nothing comes in or goes out. See how long it lasts.",green:8,build(s){const e=We(s,{gx:0,gy:1,ambient:.2,mutation:25}),t=ht(e,s),n=Xt(e,s);he(e,1,20,e.w-2,23,y.WALL),n.roof=23;const i=o=>150-24*ut(o,116,62)-15*ut(o,12,30);for(let o=1;o<27;o++)for(let a=74;a<80;a++)o<27-(a-74)*3&&He(e,a*e.w+o,y.WALL);for(let o=1;o<23;o++)for(let a=67;a<74;a++)if(o<23-(73-a)*2){const r=a*e.w+o;He(e,r,y.FEED),t.liq[r]=Es,t.added+=Es}It(e,t,n,i,e.h-2,146,1500),Qe(e,t,1,143,e.w-2,e.h-2),tt(e,n,le.TREE,106),tt(e,n,le.VINE,17),tt(e,n,le.LILY,54);for(const[o,a]of[[le.FERN,78],[le.FERN,92],[le.GRASS,84],[le.FLOWER,98],[le.FLOWER,117],[le.GRASS,122],[le.GRASS,6],[le.FERN,11],[le.FLOWER,31],[le.GRASS,36]])tt(e,n,o,a);return e}},{id:"bed",name:"Garden Bed",blurb:"One of each kind in rich ground, with room for more.",hint:"Pick a seed and tap the ground.",green:1,build(s){const e=We(s,{gx:0,gy:1,ambient:.2}),t=ht(e,s),n=Xt(e,s);return It(e,t,n,o=>138+14*ut(o,92,22),e.h-2,146,1800),Qe(e,t,72,144,112,156),[[le.TREE,16],[le.FERN,34],[le.FLOWER,50],[le.GRASS,64],[le.LILY,92],[le.VINE,120]].forEach(([o,a])=>tt(e,n,o,a)),e}}],xi=tl.filter(s=>(s.green??0)<=Ua),ds=s=>Math.round(Fa*s),Js={bridgeDeckY:ds(.6),fireLatticeTop:ds(.2),fireLatticeBottom:ds(.76),fireFloorY:ds(.9)};function sl(s){for(let e=0;e<s.w;e++)He(s,e,y.WALL),He(s,(s.h-1)*s.w+e,y.WALL);for(let e=0;e<s.h;e++)He(s,e*s.w,y.WALL),He(s,e*s.w+s.w-1,y.WALL)}function he(s,e,t,n,i,o,a=0){for(let r=t;r<=i;r++)for(let c=e;c<=n;c++)c>=0&&r>=0&&c<s.w&&r<s.h&&He(s,r*s.w+c,o,a)}function Yt(s,e,t,n,i,o,a){for(let r=t;r<=i;r++)for(let c=e;c<=n;c++){const l=r*s.w+c;s.type[l]===y.EMPTY&&wt(s.rng,a)&&He(s,l,o)}}function We(s,e){const t=Ca(s,void 0,void 0,{...Da(),...e});return sl(t),t}const Vt=[{id:"crystal-garden",name:"Crystal Garden",blurb:"Seeds capture drifting feed and grow lattices.",hint:"Draw crystal seeds or heat a branch to melt it.",build(s){const e=We(s,{gx:0,gy:0,ambient:.15});Yt(e,1,1,e.w-2,e.h-2,y.FEED,Math.floor(65536*.28));for(let t=0;t<6;t++){const n=12+ye(e.rng,e.w-24),i=20+ye(e.rng,e.h-40);He(e,i*e.w+n,y.CRYSTAL,t&3)}return e}},{id:"healing-bridge",name:"Self-Healing Bridge",blurb:"Bonded mesh stores feed and rebuilds missing cells.",hint:"Use Cut on the bridge and watch it regrow.",build(s){const e=We(s,{gx:0,gy:1,ambient:.2}),t=Js.bridgeDeckY;he(e,1,t,14,e.h-2,y.WALL),he(e,e.w-15,t,e.w-2,e.h-2,y.WALL),he(e,15,t-4,e.w-16,t+1,y.MESH);for(let n=20;n<e.w-20;n+=12)he(e,n,t-14,n+1,t-5,y.MESH);return he(e,15,t-16,e.w-16,t-15,y.MESH),Yt(e,16,12,e.w-17,t-40,y.FEED,Math.floor(65536*.4)),e}},{id:"fire-lattice",name:"Fire Lattice",blurb:"Heat burns mesh to debris; it rebuilds once it cools.",hint:"Heat the lattice, or erase the heater to let it heal.",build(s){const e=We(s,{gx:0,gy:1,ambient:.2}),t=Js.fireLatticeTop,n=Js.fireLatticeBottom,i=Js.fireFloorY;for(let o=t;o<=n;o+=10)he(e,10,o,e.w-11,o+1,y.MESH);for(let o=10;o<=e.w-11;o+=12)he(e,o,t,o+1,n+1,y.MESH);return he(e,1,i,e.w-2,e.h-2,y.WALL),Yt(e,2,n+8,e.w-3,i-1,y.FEED,Math.floor(65536*.6)),Yt(e,2,3,e.w-3,t-6,y.FEED,Math.floor(65536*.3)),he(e,58,i-4,69,i-1,y.HEATER),e}},{id:"replicator-soup",name:"Replicator Soup",blurb:"Replicators copy their genome into feed, with mutation.",hint:"Colours are lineages. Raise mutation in the menu.",build(s){const e=We(s,{gx:0,gy:0,ambient:.2,mutation:25});Yt(e,1,1,e.w-2,e.h-2,y.FEED,Math.floor(65536*.33));for(let t=0;t<8;t++){const n=8+ye(e.rng,e.w-16),i=8+ye(e.rng,e.h-16);He(e,i*e.w+n,y.REPLICATOR,t*37&231)}return e}},{id:"avalanche",name:"Avalanche",blurb:"Loose matter under gravity, deflected by shelves.",hint:"Push matter around or change gravity in the menu.",build(s){const e=We(s,{gx:0,gy:1,ambient:.2});Yt(e,20,3,e.w-21,ds(.3),y.FEED,Math.floor(65536*.7));for(let t=0;t<6;t++){const n=ds(.36)+t*16,i=t%2===0;for(let o=0;o<50;o++){const a=i?8+o:e.w-9-o;he(e,a,n+(o>>2),a,n+(o>>2),y.WALL)}}return he(e,40,e.h-12,87,e.h-10,y.MESH),e}},{id:"selection-pressure",name:"Selection Pressure",blurb:"A hot zone lets only heat-tolerant lineages survive.",hint:"Watch new colours take the warm side over time.",build(s){const e=We(s,{gx:0,gy:0,ambient:.2,mutation:60});he(e,1,1,2,e.h-2,y.HEATER);for(const t of[18,34,50])for(let n=3;n<e.h-3;n+=5)He(e,n*e.w+t,y.HEATER);Yt(e,3,1,e.w-2,e.h-2,y.FEED,Math.floor(65536*.35));for(let t=0;t<10;t++){const n=70+ye(e.rng,50),i=10+ye(e.rng,e.h-20);He(e,i*e.w+n,y.REPLICATOR,2|(t&1)<<6)}for(let t=0;t<e.h;t++)for(let n=0;n<e.w;n++){const i=.2+.75*Math.max(0,1-n/64);e.temp[t*e.w+n]=Math.fround(i)}return e}}];function ht(s,e,t=Q0(Dn)){const n=An(s.n,s.h,e,t);return s.ext={fluid:n},n}function Qe(s,e,t,n,i,o,a="liq",r=xe.WATER){for(let c=n;c<=o;c++)for(let l=t;l<=i;l++){const h=c*s.w+l;if(s.type[h]!==y.EMPTY||e.liq[h]+e.ice[h]>0)continue;const f=h-s.w,u=a==="liq"&&s.params.gy>0&&e.liq[f]>=I?e.liq[f]+gi:I;e[a][h]=u,e.kind[h]=r,e.added+=u}}function ao(s,e,t,n,i,o=xe.WATER,a=i){for(let r=n-i;r<=n+i;r++){const c=Math.floor(a*Math.sqrt(Math.max(0,1-(r-n)*(r-n)/(i*i+i))));Qe(s,e,t-c,r,t+c,r,"liq",o)}}function bt(s,e,t,n,i,o,a=y.WALL){const r=Math.abs(n-e);for(let c=0;c<=r;c++){const l=e+(n>e?c:-c),h=Math.round(t+(i-t)*c/r);he(s,l,h,l,h+o-1,a)}}const il=[{id:"dam",name:"The Dam",blurb:"A mesh dam holds back a lake above a dry valley.",hint:"Pick Cut and open the dam.",wet:2,build(s){const e=We(s,{gx:0,gy:1,ambient:.2}),t=ht(e,s);he(e,1,104,57,e.h-2,y.WALL),bt(e,58,104,84,140,e.h-141),he(e,85,140,e.w-2,e.h-2,y.WALL);for(let n=58;n<85;n++)for(let i=139;i<e.h-1;i++)He(e,i*e.w+n,y.WALL);for(let n=141;n<164;n++)for(let i=90;i<121;i++)He(e,n*e.w+i,y.EMPTY);for(let n=90;n<121;n++)He(e,140*e.w+n,y.EMPTY);he(e,50,52,55,103,y.MESH),Qe(e,t,1,58,49,103);for(let n=0;n<12;n++)he(e,94+n,163-n,116-n,163-n,y.FEED);return e}},{id:"drops",name:"Drops",blurb:"Water and oil without weight pull themselves round.",hint:"Push the drops together, or pour a new one.",wet:3,build(s){const e=We(s,{gx:0,gy:0,ambient:.2}),t=ht(e,s);Qe(e,t,16,22,46,52),Qe(e,t,76,30,112,42),Qe(e,t,20,80,30,120),ao(e,t,82,84,18,xe.OIL),Qe(e,t,40,134,60,154),ao(e,t,96,132,6,xe.OIL,17);for(let n=0;n<14;n++){const i=6+ye(e.rng,e.w-16),o=6+ye(e.rng,e.h-16),a=2+ye(e.rng,3);Qe(e,t,i,o,i+a,o+a)}return e}},{id:"filter",name:"Sand Filter",blurb:"Water seeps through grains and drips out below.",hint:"Drop feed into the water, or cut the mesh floor.",wet:4,build(s){const e=We(s,{gx:0,gy:1,ambient:.2}),t=ht(e,s);bt(e,1,40,44,82,4),bt(e,e.w-2,40,e.w-45,82,4),he(e,41,82,44,112,y.WALL),he(e,e.w-45,82,e.w-42,112,y.WALL);for(let n=45;n<e.w-45;n++)n%9!==4&&He(e,112*e.w+n,y.WALL);for(let n=49;n<e.w-45;n+=9)he(e,n-2,114,n+2,114,y.WALL);he(e,45,84,e.w-46,111,y.FEED);for(let n=14;n<84;n++)for(let i=1;i<e.w-1;i++){const o=Math.min(i,e.w-1-i);n>=30&&(n<40||o>n-40)&&Qe(e,t,i,n,i,n)}return bt(e,20,128,70,140,3),bt(e,108,146,58,158,3),he(e,88,118,104,122,y.FEED),e}},{id:"thaw",name:"Thaw",blurb:"Ice hangs in the cold. Heaters melt it, and drips freeze again.",hint:"Heat the ice or cool the pool.",wet:6,build(s){const e=We(s,{gx:0,gy:1,ambient:.08}),t=ht(e,s);he(e,1,14,e.w-2,18,y.WALL),he(e,27,44,33,47,y.HEATER),he(e,64,34,70,37,y.HEATER),he(e,99,50,105,53,y.HEATER);for(let n=0;n<9;n++){const i=9+n*13+ye(e.rng,5),o=22+ye(e.rng,34),a=3+ye(e.rng,3);for(let r=19;r<19+o;r++){const c=Math.max(0,Math.round(a*(1-(r-19)/o)));Qe(e,t,Math.max(1,i-c),r,Math.min(e.w-2,i+c),r,"ice")}}bt(e,8,112,58,122,3),bt(e,119,128,70,138,3),Qe(e,t,1,150,e.w-2,162),Qe(e,t,1,163,e.w-2,e.h-2),e.temp.fill(Math.fround(.08));for(let n=140;n<e.h;n++)for(let i=0;i<e.w;i++)e.temp[n*e.w+i]=Math.fround(.14);return e}},{id:"still",name:"The Still",blurb:"A heater boils the pool; steam cools on the roof and runs down the far side.",hint:"Watch the right tank fill. Cool the roof to speed it up.",wet:6,build(s){const e=We(s,{gx:0,gy:1,ambient:.2}),t=ht(e,s);he(e,72,112,76,e.h-2,y.WALL),bt(e,1,100,98,78,4),bt(e,99,78,e.w-2,90,4),he(e,1,e.h-6,71,e.h-2,y.WALL),he(e,18,e.h-7,54,e.h-5,y.HEATER),Qe(e,t,1,124,71,e.h-7),he(e,77,e.h-6,e.w-2,e.h-2,y.WALL);for(let n=124;n<e.h-6;n++)for(let i=1;i<72;i++)e.temp[n*e.w+i]=Math.fround(.56);return e}},{id:"river",name:"River",blurb:"A spring cuts its bed and lays the grains down where it slows.",hint:"Put a wall in the stream and see where it goes.",wet:7,build(s){const e=We(s,{gx:0,gy:1,ambient:.2}),t=ht(e,s);for(let n=1;n<e.w-1;n++){const i=58+Math.round(n*.52+5*Math.max(0,1-Math.abs(n-52)/12));he(e,n,i,n,e.h-2,y.FEED)}return he(e,1,150,e.w-2,e.h-2,y.WALL),he(e,1,70,5,149,y.WALL),he(e,108,60,e.w-2,149,y.EMPTY),he(e,106,118,108,149,y.WALL),he(e,78,112,88,118,y.WALL),he(e,1,24,14,26,y.WALL),t.taps.push({x:13,y:21,r:2,rate:I>>3,kind:xe.WATER,temp:.2},...[112,118,124].map(n=>({x:n,y:146,r:3,rate:-524288,kind:xe.WATER,temp:.2}))),e}},{id:"basin",name:"Open Basin",blurb:"An empty tank, a little water and some grains. Yours to fill.",hint:"Pour water and build around it.",wet:1,build(s){const e=We(s,{gx:0,gy:1,ambient:.2}),t=ht(e,s);bt(e,1,130,40,e.h-6,5),bt(e,e.w-2,130,e.w-41,e.h-6,5);for(let n=131;n<e.h-1;n++)for(let i=1;i<e.w-1;i++){const o=Math.min(i,e.w-1-i);e.type[n*e.w+i]===y.EMPTY&&o<40&&n>130+o&&He(e,n*e.w+i,y.WALL)}return Qe(e,t,1,150,e.w-2,e.h-2),he(e,6,122,26,129,y.FEED),e}}],bi=il.filter(s=>(s.wet??0)<=Dn);function At(s){const e=Vt.find(t=>t.id===s)??bi.find(t=>t.id===s)??xi.find(t=>t.id===s);if(!e)throw new Error(`Unknown experiment: ${s}`);return e}function Ye(s,e){for(let t=0;t<e.length;t++)s^=e[t],s=Math.imul(s,16777619);return s>>>0}const je=s=>new Uint8Array(s.buffer,s.byteOffset,s.byteLength);function nl(s,e){const t=e.ext.fluid;for(const i of Ci)s=Ye(s,je(t[i]));s=Ye(s,je(t.rng));const n=[t.rules,t.added,t.taps.length];for(const i of t.taps)n.push(i.x,i.y,i.r,i.rate,i.kind,i.temp);for(const i of t.tips)n.push(i.p,i.dir,i.g,i.a,i.v,...i.shape,...i.at);return Ye(s,je(new Float64Array(n)))}function ol(s,e){const t=e.ext.plants;for(const n of Ys)s=Ye(s,je(t[n].subarray(0,t.n)));for(const n of Ni)s=Ye(s,je(t[n]));for(const n of Ui)s=Ye(s,je(t[n]));return s=Ye(s,je(t.rng)),Ye(s,je(new Float64Array([t.rules,t.sun,t.roof,t.n,t.air,t.given])))}function js(s){let e=2166136261;e=Ye(e,je(s.type)),e=Ye(e,je(s.energy)),e=Ye(e,je(s.gene)),e=Ye(e,je(s.age)),e=Ye(e,je(s.blue)),e=Ye(e,je(s.temp)),e=Ye(e,je(s.fx)),e=Ye(e,je(s.fy)),e=Ye(e,je(s.rng));const t=s.params,n=new Float64Array([s.tick,s.w,s.h,t.gx,t.gy,t.mutation,t.ambient]);return e=Ye(e,je(n)),s.ext?.fluid&&(e=nl(e,s)),s.ext?.plants&&(e=ol(e,s)),e.toString(16).padStart(8,"0")}class ms{constructor(e,t){m(this,"world");m(this,"base");m(this,"log",[]);m(this,"experimentId");m(this,"seed");m(this,"pending",[]);this.experimentId=e,this.seed=t,this.world=At(e).build(t),this.base=xs(this.world)}static fromWorlds(e,t,n,i,o){const a=Object.create(ms.prototype);return a.experimentId=e,a.seed=t,a.world=n,a.base=i,a.log=o.slice(),a.pending=[],a}reset(e=this.experimentId,t=this.seed){this.experimentId=e,this.seed=t,this.world=At(e).build(t),this.base=xs(this.world),this.log=[],this.pending=[]}queue(e){this.pending.push({...e,t:this.world.tick})}flush(){if(this.pending.length!==0){for(const e of this.pending)e.t=this.world.tick,Gs(this.world,e),this.log.push(e);this.pending.length=0}}tick(){this.flush(),Ln(this.world)}hash(){return js(this.world)}replay(e=this.world.tick){return Ba(this.base,this.log,e)}}function Ba(s,e,t){const n=xs(s);Na(n,s);let i=0;for(;i<e.length&&e[i].t<n.tick;)i++;for(;n.tick<t;){for(;i<e.length&&e[i].t===n.tick;)Gs(n,e[i++]);Ln(n)}for(;i<e.length&&e[i].t===n.tick;)Gs(n,e[i++]);return n}const Ia="morph-save",al=3;function it(s){const e=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);let t="";const n=32768;for(let i=0;i<e.length;i+=n)t+=String.fromCharCode.apply(null,e.subarray(i,i+n));return btoa(t)}function rl(s){const e=atob(s),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function nt(s,e,t){const n=rl(e);if(n.byteLength!==s.byteLength)throw new Error(`Save is corrupt: ${t} has wrong size`);new Uint8Array(s.buffer,s.byteOffset,s.byteLength).set(n)}function ro(s){const e={w:s.w,h:s.h,tick:s.tick,params:{...s.params},rng:it(s.rng),type:it(s.type),energy:it(s.energy),gene:it(s.gene),age:it(s.age),blue:it(s.blue),temp:it(s.temp),fx:it(s.fx),fy:it(s.fy)},t=s.ext?.fluid;if(t){const i=Object.fromEntries(Ci.map(o=>[o,it(t[o])]));e.fluid={rules:t.rules,rng:it(t.rng),taps:t.taps.map(o=>({...o})),...t.tips.length?{tips:t.tips.map(En)}:{},added:t.added,...i}}const n=s.ext?.plants;if(n){const i={};for(const o of Ys)i[o]=it(n[o].subarray(0,n.n));for(const o of Ni)i[o]=it(n[o]);for(const o of Ui)i[o]=it(n[o]);e.plants={rules:n.rules,sun:n.sun,roof:n.roof,n:n.n,air:n.air,given:n.given,rng:it(n.rng),a:i}}return e}function lo(s){if(!(s.w>0&&s.h>0&&s.w*s.h<=1<<20))throw new Error("Save is corrupt: bad grid size");const e=Ca(0,s.w,s.h,s.params);if(e.tick=s.tick,nt(e.rng,s.rng,"rng"),nt(e.type,s.type,"type"),nt(e.energy,s.energy,"energy"),nt(e.gene,s.gene,"gene"),nt(e.age,s.age,"age"),nt(e.blue,s.blue,"blue"),nt(e.temp,s.temp,"temp"),nt(e.fx,s.fx,"fx"),nt(e.fy,s.fy,"fy"),s.fluid){if(s.fluid.rules&-1024)throw new Error("This save was made by a newer MORPH; update to open it");const t=An(e.n,e.h,0,s.fluid.rules);for(const i of Ci)nt(t[i],s.fluid[i],i);if(nt(t.rng,s.fluid.rng,"liquid rng"),t.taps=s.fluid.taps.map(i=>({...i})),t.tips=(s.fluid.tips??[]).map(En),t.tips.some(i=>i.shape.length!==i.at.length*2||i.at.some(o=>!(o>=0&&o<e.n))))throw new Error("Save is corrupt: bad ice");t.added=s.fluid.added,e.ext={fluid:t};const n=s.plants;if(n){if(!(n.n>=0&&n.n<=Pi))throw new Error("Save is corrupt: bad plant count");const i=Mn(e.n,0,n.rules);i.sun=n.sun,i.roof=n.roof,i.n=n.n,i.air=n.air,i.given=n.given,nt(i.rng,n.rng,"plant rng");for(const o of Ys)nt(i[o].subarray(0,i.n),n.a[o],o);for(const o of Ni)nt(i[o],n.a[o],o);for(const o of Ui)nt(i[o],n.a[o],o);for(let o=0;o<i.n;o++)if(i.par[o]>=o||i.who[o]>=i.st.length)throw new Error("Save is corrupt: bad plant");Sn(e,i),e.ext.plants=i}}return e}function ll(s,e,t,n,i,o){return{format:Ia,version:n.ext?.plants||i.ext?.plants?3:n.ext||i.ext?2:1,name:s,createdAt:new Date().toISOString(),experimentId:e,seed:t,hash:js(n),current:ro(n),base:ro(i),log:o.slice()}}function cl(s){if(!s||typeof s!="object")throw new Error("Not a MORPH save");const e=s;if(e.format!==Ia)throw new Error("Not a MORPH save");if(e.version!==1&&e.version!==2&&e.version!==3)throw new Error(`Unsupported save version ${String(e.version)} (this build reads versions 1 to ${al})`);const t=e,n=lo(t.current),i=lo(t.base),o=js(n);if(o!==t.hash)throw new Error("Save is corrupt: state hash mismatch");return{name:t.name,createdAt:t.createdAt,experimentId:t.experimentId,seed:t.seed,hash:o,current:n,base:i,log:t.log}}async function qa(s,e){const t=new Response(new Blob([s]).stream().pipeThrough(e));return new Uint8Array(await t.arrayBuffer())}async function hl(s){const e=new TextEncoder().encode(JSON.stringify(s));return qa(e,new CompressionStream("gzip"))}async function fl(s){let e;try{e=new TextDecoder().decode(await qa(s,new DecompressionStream("gzip")))}catch{throw new Error("Save is corrupt: cannot decompress")}let t;try{t=JSON.parse(e)}catch{throw new Error("Save is corrupt: bad JSON")}return cl(t)}const co=1,ho=8,ei=(s,e,t)=>s<e?e:s>t?t:s;class ul{constructor(e,t){m(this,"zoom",1);m(this,"cx");m(this,"cy");m(this,"tz",1);m(this,"tcx");m(this,"tcy");this.gw=e,this.gh=t,this.cx=this.tcx=e/2,this.cy=this.tcy=t/2}get isZoomed(){return this.tz>1.001||this.zoom>1.001}clampTarget(){this.tz=ei(this.tz,co,ho);const e=this.gw/(2*this.tz),t=this.gh/(2*this.tz);this.tcx=ei(this.tcx,e,this.gw-e),this.tcy=ei(this.tcy,t,this.gh-t)}zoomAt(e,t,n,i=!1){const o=ei(this.tz*e,co,ho),a=o/this.tz;this.tcx=t-(t-this.tcx)/a,this.tcy=n-(n-this.tcy)/a,this.tz=o,this.clampTarget(),i&&this.snap()}pan(e,t,n=!1){this.tcx-=e,this.tcy-=t,this.clampTarget(),n&&this.snap()}reset(e=!1){this.tz=1,this.tcx=this.gw/2,this.tcy=this.gh/2,e&&this.snap()}copyFrom(e){this.tz=e.tz,this.tcx=e.tcx,this.tcy=e.tcy,this.snap()}snap(){this.zoom=this.tz,this.cx=this.tcx,this.cy=this.tcy}update(e){const t=1-Math.exp(-e*.016),n=this.tz-this.zoom,i=this.tcx-this.cx,o=this.tcy-this.cy;return Math.abs(n)<1e-4&&Math.abs(i)<.001&&Math.abs(o)<.001?(this.snap(),!1):(this.zoom+=n*t,this.cx+=i*t,this.cy+=o*t,!0)}view(e){const t=e.scale*this.zoom;return{x:e.x+e.w/2-this.cx*t,y:e.y+e.h/2-this.cy*t,w:this.gw*t,h:this.gh*t,scale:t}}}function dl(s,e,t,n,i=0,o=0,a=0,r=0){const c=Math.max(s/2,t-a-r),l=Math.max(e/2,n-i-o),h=Math.min(c/s,l/e),f=s*h,u=e*h;return{x:r+(c-f)/2,y:i+(l-u)/2,w:f,h:u,scale:h}}function ml(s,e,t,n,i){const o=Math.floor((n-s.x)/s.scale),a=Math.floor((i-s.y)/s.scale);return o<0||a<0||o>=e||a>=t?null:{x:o,y:a}}class Ii{constructor(e,t){m(this,"camera");m(this,"fit",{x:0,y:0,w:1,h:1,scale:1});m(this,"cssW",1);m(this,"cssH",1);m(this,"dpr",1);this.gw=e,this.gh=t,this.camera=new ul(e,t)}layout(e,t,n,i=0,o=0,a=0,r=0){this.cssW=e,this.cssH=t,this.dpr=n,this.fit=dl(this.gw,this.gh,e,t,i,o,a,r)}get rect(){return this.camera.view(this.fit)}toCell(e,t){return ml(this.rect,this.gw,this.gh,e,t)}toGrid(e,t){const n=this.rect;return{x:(e-n.x)/n.scale,y:(t-n.y)/n.scale}}}const Be=(s,e,t)=>(255<<24|t<<16|e<<8|s)>>>0,at=s=>s<0?0:s>255?255:s|0;function vl(s,e,t){const n=e*Math.min(t,1-t),i=o=>{const a=(o+s/30)%12;return t-n*Math.max(-1,Math.min(a-3,9-a,1))};return[i(0)*255,i(8)*255,i(4)*255]}const is=[6,8,15];function Oa(s){const e=Ws(s),t=[190,140,40,0][e]+zs(s)*6-ws(s)*4;return vl((t+360)%360,.85,.52+ws(s)*.02)}class ti{constructor(e,t,n){m(this,"kind","classic");m(this,"canvas");m(this,"view");m(this,"ctx");m(this,"off");m(this,"offCtx");m(this,"img");m(this,"px");m(this,"replPal",new Uint32Array(256));m(this,"crystalPal");m(this,"thermal",new Uint32Array(256));m(this,"heatView",!1);m(this,"dpr",1);this.canvas=e,this.view=new Ii(t,n);const i=e.getContext("2d",{alpha:!1});if(!i)throw new Error("Canvas 2D unavailable");this.ctx=i,this.off=document.createElement("canvas"),this.off.width=t,this.off.height=n;const o=this.off.getContext("2d");if(!o)throw new Error("Canvas 2D unavailable");this.offCtx=o,this.img=o.createImageData(t,n),this.px=new Uint32Array(this.img.data.buffer);for(let a=0;a<256;a++){const[r,c,l]=Oa(a);this.replPal[a]=Be(r,c,l)}this.crystalPal=new Uint32Array([Be(120,220,255),Be(140,255,210),Be(190,170,255),Be(235,245,255)]);for(let a=0;a<256;a++){const r=a/255,c=r<.35?0:r<.7?(r-.35)/.35*255:255,l=r<.7?0:r<.9?(r-.7)/.2*230:230+(r-.9)/.1*25,h=r<.35?(.35-r)/.35*200:r>.9?(r-.9)/.1*255:0;this.thermal[a]=Be(at(c),at(l),at(h))}}resize(e,t,n,i=0,o=0,a=0,r=0){this.dpr=n,this.canvas.width=Math.max(1,Math.round(e*n)),this.canvas.height=Math.max(1,Math.round(t*n)),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.view.layout(e,t,n,i,o,a,r)}get rect(){return this.view.rect}setTouch(){}stats(){return{renderer:"classic"}}dispose(){}draw(e,t=0,n=0){const{px:i,replPal:o,crystalPal:a,thermal:r}=this,{type:c,temp:l,energy:h,gene:f,blue:u}=e,d=e.w,v=this.heatView,g=e.ext?.fluid,p=is[0],x=is[1],b=is[2];for(let w=0;w<e.n;w++){const S=c[w],k=l[w];let E;switch(S){case y.EMPTY:{if(u[w]===y.MESH)E=Be(34,24,60);else{let T=p,L=x,U=b;if(k>.3){const N=(k-.3)*1.4;T+=120*N,L+=30*N*N}else k<.12&&(U+=(.12-k)*260);E=Be(at(T),at(L),at(U))}break}case y.WALL:{const T=64+(w%d*7+(w/d|0)*13&7)*2;E=Be(T,T+6,T+22);break}case y.FEED:{const T=(w*2654435761>>>28)*3;E=Be(150+T,118+T,78+(T>>1));break}case y.CRYSTAL:E=a[f[w]&3];break;case y.MESH:{const T=.55+h[w]/255*.45;E=Be(at(150*T),at(96*T),at(255*T));break}case y.REPLICATOR:E=o[f[w]];break;case y.HEATER:E=Be(255,96+(w*31&31),40);break;default:E=Be(255,0,255)}if(g&&(g.liq[w]|g.ice[w]|g.vap[w])!==0){const T=(L,U,N,P,q)=>{const M=Math.min(1,L/I)*q;M>0&&(E=Be(at((E&255)*(1-M)+U*M),at((E>>8&255)*(1-M)+N*M),at((E>>16&255)*(1-M)+P*M)))};g.kind[w]===xe.OIL?T(g.liq[w],205,140,34,.85):T(g.liq[w],40,116,214,.8),T(g.ice[w],196,226,244,.9),T(g.vap[w],210,218,230,.6)}if(v){const T=r[k*255|0],L=(T&255)*.6+(E&255)*.4|0,U=(T>>8&255)*.6+(E>>8&255)*.4|0,N=(T>>16&255)*.6+(E>>16&255)*.4|0;E=Be(L,U,N)}i[w]=E}e.ext?.plants&&!v&&pl(i,d,e.h,e.ext.plants),this.offCtx.putImageData(this.img,0,0);const A=this.ctx,_=this.dpr;A.fillStyle=`rgb(${is[0]},${is[1]},${is[2]})`,A.fillRect(0,0,this.canvas.width,this.canvas.height),A.imageSmoothingEnabled=!1;const R=this.rect;A.drawImage(this.off,Math.round(R.x*_),Math.round(R.y*_),Math.round(R.w*_),Math.round(R.h*_))}}function pl(s,e,t,n){const i=(a,r,c)=>{const l=Math.floor(a),h=Math.floor(r);l>=0&&h>=0&&l<e&&h<t&&(s[h*e+l]=c)},o=(a,r,c,l,h,f)=>{const u=Math.max(1,Math.ceil(Math.max(Math.abs(c-a),Math.abs(l-r))*1.5)),d=Math.abs(l-r)>=Math.abs(c-a)?1:0,v=Math.max(1,Math.round(h*2));for(let g=0;g<=u;g++)for(let p=0;p<v;p++){const x=p-(v-1)/2;i(a+(c-a)*g/u+x*d,r+(l-r)*g/u+x*(1-d),f)}};for(const a of[re.ROOT,re.STEM,0,re.FLOWER])for(let r=0;r<n.n;r++){const c=n.kind[r],l=n.who[r],h=l*ft,f=n.x[r]/64,u=n.y[r]/64,d=n.ill[r]/255;if(a===0){if(c!==re.STEM||n.leaf[r]===0)continue;const x=Bi(n,r),b=n.leaf[r]/16,A=Math.min(1,Math.max(0,(n.gene[h+de.HUE]-50)/130)),_=Be(at(112-62*A+90*d),at(176-22*A-40*d),at(52+34*A-20*d)),R=f+st[x]*b/1024,w=u+rt[x]*b/1024;o(f,u,R,w,b>3&&!(n.form[r]&ve.FLOAT)?1:.5,_);continue}if(c!==a)continue;if(c===re.FLOWER){const x=n.kin[l]===2?Be(240,84,128):n.kin[l]===4?Be(160,120,240):Be(250,226,232),b=n.len[r]>100?1:0;for(let A=-b;A<=b;A++)for(let _=-b;_<=b;_++)Math.abs(_)+Math.abs(A)<=1&&i(f+_,u+A,_===0&&A===0&&b?Be(255,214,96):x);continue}const v=n.par[r];if(v<0)continue;const g=n.gene[h+de.WOOD],p=c===re.ROOT?Be(222,200,160):g>90&&n.gir[r]>30?Be(128,92,62):Be(92,150,62);o(n.x[v]/64,n.y[v]/64,f,u,n.gir[r]/64,p)}for(let a=0;a<n.st.length;a++)n.st[a]===et.SEED&&i(n.sx[a]/64,n.sy[a]/64,Be(226,190,120))}const bs=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:150,detail:0},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:350,detail:.6},{name:"High",pixelRatio:2,bloomLevels:2,particles:600,detail:1},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:900,detail:1}],ns=2,gl=90,xl=1500,bl=500,ji=20,fo=17.6,Ki=2e3,yl=100,Qi=8e3,Zi=3e4,os=[1,.9,.8],_l=4e3,uo=6e4,mo=12e4,si=3e5,wl=150,vo=1e3,po=[!1,!0,!1,!1],El=2,as=[1,.9,.8,.7,.6,.5],Tl=2,Al=8e3,go=15e3;class Rl{constructor(e=ns){m(this,"steady",!1);m(this,"pace","60");m(this,"noCap",!1);m(this,"step10",Tl);m(this,"rays10",!1);m(this,"scene10","");m(this,"sceneAt",0);m(this,"bad10",0);m(this,"goodMs10",0);m(this,"climbAt10",-1e9);m(this,"climbWait10",go);m(this,"climbs10",0);m(this,"failed10",new Set);m(this,"mem10",new Map);m(this,"level");m(this,"mode","auto");m(this,"changes",[]);m(this,"fine",!1);m(this,"scaleIdx",0);m(this,"thermal",!1);m(this,"holdUntil",0);m(this,"fails",new Map);m(this,"buf",[]);m(this,"lastChange",0);m(this,"failedAt",new Map);m(this,"bufMs",0);m(this,"settleUntil",0);m(this,"v8",!1);m(this,"changeCount",0);m(this,"v10",!1);m(this,"shed",0);m(this,"held",0);m(this,"forceScale");this.level=e}get capped(){return this.steady&&!this.noCap&&this.pace==="30"}newScene(e,t){e&&(this.scene10=e),this.sceneAt=t,this.bad10=0,this.goodMs10=0,this.climbAt10=-1e9,this.climbWait10=go,this.climbs10=0,this.failed10.clear(),this.buf=[],this.bufMs=0,this.held=0,this.steady&&(this.shed=0),this.settleUntil=t+900;const n=this.mem10.get(this.memKey10());n&&(this.step10=Math.min(as.length-1,Math.max(0,n.step)))}memKey10(){return`${this.scene10}|${this.mode}|${this.pace}`}setPace(e,t){this.pace=e,this.newScene("",t)}steadyStep(e){const t=this.buf.length;if(t<45&&!(this.bufMs>=1200&&t>=8))return!1;const n=this.capped?100/3:50/3;let i=0,o=0;for(const d of this.buf)d>n*1.3&&i++,o+=d;const a=o/t,r=this.bufMs,c=this.mode==="auto";this.buf=[],this.bufMs=0;const l=e-this.sceneAt<Al;if(i/t<=.1)return this.bad10=0,this.goodMs10+=r,this.held++,c&&this.step10>0&&this.goodMs10>=this.climbWait10&&!this.failed10.has(this.step10-1)?(this.climbAt10=e,this.climbWait10*=2,this.climbs10++,this.goodMs10=0,this.move10(this.step10-1,e,a)):(this.mem10.set(this.memKey10(),{step:this.step10}),!1);this.goodMs10=0,this.bad10++;const h=e-this.climbAt10<6e3;if(this.bad10<(l||h?1:4))return!1;if(this.bad10=0,c&&this.rays10&&this.shed===0)return this.shed=1,this.move10(this.step10,e,a);const f=as.length-1;if(!c||this.step10>=f)return this.held++,!1;this.failed10.add(this.step10);let u=this.step10+1;if(l&&!h){const d=as[this.step10]*Math.sqrt(n/Math.max(n,a-8.333333333333334));for(;u<f&&u<this.step10+3&&as[u]>d;)u++}return this.move10(u,e,a)}move10(e,t,n){return this.changes.push({at:Math.round(t),from:this.level,to:this.level,p90:Math.round(n*10)/10,scale:as[e],shed:this.shed}),this.changes.length>20&&this.changes.shift(),this.changeCount++,this.held=0,this.step10=e,this.settleUntil=t+700,this.mem10.set(this.memKey10(),{step:e}),!0}setMode(e,t=0){this.mode=e,this.buf=[],this.bufMs=0,this.lastChange=t,this.scaleIdx=0,this.shed=0,this.thermal=!1,this.holdUntil=0,this.held=0,e!=="auto"?this.level=e:this.level=Math.min(this.level,ns),this.newScene("",t)}get scale(){return this.steady?this.forceScale??(this.mode==="auto"?as[this.step10]:1):this.fine?this.forceScale??os[this.scaleIdx]:1}sample(e,t){if(this.steady)return this.mode==="auto"&&(this.level=ns),e>400?(this.buf=[],this.bufMs=0,!1):t<this.settleUntil?!1:(this.buf.push(e),this.bufMs+=e,this.steadyStep(t));if(this.mode!=="auto")return!1;if(e>1e3)return this.buf=[],this.bufMs=0,!1;if(t<this.settleUntil)return!1;const n=Math.min(e,250);this.buf.push(n),this.bufMs+=n;const i=this.buf.length>=3&&Math.min(...this.buf.slice(-3))>=yl;if(this.buf.length<gl&&!(this.bufMs>=xl&&this.buf.length>=10)&&!i)return!1;const o=this.buf.slice().sort((l,h)=>l-h);this.buf=[],this.bufMs=0;const a=o[Math.floor(o.length*.9)],r=t-this.lastChange,c=this.decide(a,t,r);return!c&&r>Ki&&this.held++,c}decide(e,t,n){if(this.fine)return this.fineStep(e,t,n);if(e>ji&&this.level>0&&n>Ki)return this.failedAt.set(this.level,t),this.change(this.level-1,t,e);if(e<fo&&this.level<ns&&n>Qi){const i=this.failedAt.get(this.level+1);if(i===void 0||t-i>Zi)return this.change(this.level+1,t,e)}return!1}fineStep(e,t,n){if(this.v10||(this.shed=0),this.v10&&this.shed<El&&e>ji&&n>vo){n>uo&&(this.thermal=!0,this.holdUntil=t+mo),this.failedAt.set(1e3+this.shed,t);const o=(this.fails.get(1e3+this.shed)??[]).filter(a=>t-a<si);return o.push(t),this.fails.set(1e3+this.shed,o),this.shed++,this.change(this.level,t,e,this.scaleIdx)}const i=this.v8&&this.scaleIdx<os.length-1?vo:Ki;if(e>ji&&n>i&&(this.level>0||this.scaleIdx<os.length-1)){const o=n>uo,a=this.level*10+this.scaleIdx,r=(this.fails.get(a)??[]).filter(c=>t-c<si);return r.push(t),this.fails.set(a,r),this.failedAt.set(a,t),o&&(this.thermal=!0,this.holdUntil=t+mo),this.scaleIdx<os.length-1?this.change(this.level,t,e,this.scaleIdx+1):this.change(this.level-1,t,e,this.v8&&po[this.level-1]?1:0)}if(e<fo&&n>_l&&t>=this.holdUntil){this.thermal=!1;let o=this.level,a=this.scaleIdx-1;if(this.v8&&a===0&&po[o]&&(a=-1),a<0){if(this.level>=ns&&this.shed>0&&n>Qi){const h=1e3+this.shed-1,f=this.failedAt.get(h);return(this.fails.get(h)??[]).filter(d=>t-d<si).length>=2||f!==void 0&&t-f<Zi?!1:(this.shed--,this.change(this.level,t,e,0))}if(this.level>=ns||n<=Qi)return!1;o=this.level+1,a=os.length-1}const r=o*10+a,c=(this.fails.get(r)??[]).filter(h=>t-h<si),l=this.failedAt.get(r);return c.length>=2||l!==void 0&&t-l<Zi?!1:this.change(o,t,e,a)}return!1}change(e,t,n,i=0){const o={at:Math.round(t),from:this.level,to:e,p90:Math.round(n*10)/10};return this.fine&&(o.scale=os[i],this.thermal&&(o.thermal=!0),this.v10&&(o.shed=this.shed)),this.changeCount++,this.held=0,this.changes.push(o),this.scaleIdx=this.fine?i:0,this.changes.length>20&&this.changes.shift(),this.level=e,this.lastChange=t,this.settleUntil=t+(this.v8&&e===o.from?wl:bl),!0}get current(){return bs[this.level]}}const Ts=7;class za{constructor(e=1200){m(this,"data");m(this,"vx");m(this,"vy");m(this,"life");m(this,"maxLife");m(this,"drag");m(this,"grav");m(this,"col");m(this,"size");m(this,"x");m(this,"y");m(this,"count",0);m(this,"cap",600);this.max=e,this.data=new Float32Array(e*Ts),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.x=new Float32Array(e),this.y=new Float32Array(e)}spawn(e,t,n,i,o,a,r,c,l,h=0,f=1.5){if(this.count>=this.cap||this.count>=this.max)return;const u=this.count++;this.x[u]=e,this.y[u]=t,this.vx[u]=n,this.vy[u]=i,this.life[u]=this.maxLife[u]=o,this.col[u*3]=a,this.col[u*3+1]=r,this.col[u*3+2]=c,this.size[u]=l,this.grav[u]=h,this.drag[u]=f}burst(e,t,n,i,o,a,r,c,l,h=0){for(let f=0;f<n;f++){const u=Math.random()*Math.PI*2,d=i*(.4+Math.random()*.6);this.spawn(e,t,Math.cos(u)*d,Math.sin(u)*d,o*(.6+Math.random()*.4),a,r,c,l,h)}}update(e,t,n){let i=0;const o=this.data;for(let a=0;a<this.count;a++){const r=this.life[a]-e;if(r<=0)continue;const c=Math.exp(-this.drag[a]*e);let l=this.vx[a]*c+t*this.grav[a]*e,h=this.vy[a]*c+n*this.grav[a]*e;const f=this.x[a]+l*e,u=this.y[a]+h*e;this.x[i]=f,this.y[i]=u,this.vx[i]=l,this.vy[i]=h,this.life[i]=r,this.maxLife[i]=this.maxLife[a],this.drag[i]=this.drag[a],this.grav[i]=this.grav[a],this.size[i]=this.size[a],this.col[i*3]=this.col[a*3],this.col[i*3+1]=this.col[a*3+1],this.col[i*3+2]=this.col[a*3+2];const d=i*Ts,v=r/this.maxLife[i];o[d]=f,o[d+1]=u,o[d+2]=this.col[i*3],o[d+3]=this.col[i*3+1],o[d+4]=this.col[i*3+2],o[d+5]=v*v*(3-2*v),o[d+6]=this.size[i],i++,l=h=0}this.count=i}clear(){this.count=0}}function xo(s,e,t,n){const i=s.createShader(e);if(!i)throw new Error("createShader failed");if(s.shaderSource(i,t),s.compileShader(i),!s.getShaderParameter(i,s.COMPILE_STATUS)&&!s.isContextLost()){const o=s.getShaderInfoLog(i);throw s.deleteShader(i),new Error(`${n} shader: ${o}`)}return i}function Re(s,e,t,n,i=[]){const o=s.createProgram();if(!o)throw new Error("createProgram failed");const a=xo(s,s.VERTEX_SHADER,e,n+".vs"),r=xo(s,s.FRAGMENT_SHADER,t,n+".fs");if(s.attachShader(o,a),s.attachShader(o,r),i.forEach((h,f)=>s.bindAttribLocation(o,f,h)),s.linkProgram(o),!s.getProgramParameter(o,s.LINK_STATUS)&&!s.isContextLost())throw new Error(`${n} link: ${s.getProgramInfoLog(o)}`);s.deleteShader(a),s.deleteShader(r);const c={},l=s.getProgramParameter(o,s.ACTIVE_UNIFORMS);for(let h=0;h<l;h++){const f=s.getActiveUniform(o,h);f&&(c[f.name.replace(/\[0\]$/,"")]=s.getUniformLocation(o,f.name))}return{prog:o,u:c}}function Ml(s,e){const t=s.getExtension("KHR_parallel_shader_compile"),n=Object.entries(e).map(([i,[o,a,r]])=>{const c=s.createProgram(),l=(u,d)=>{const v=s.createShader(u);return s.shaderSource(v,d),s.compileShader(v),s.attachShader(c,v),v},h=l(s.VERTEX_SHADER,o),f=l(s.FRAGMENT_SHADER,a);return s.linkProgram(c),{k:i,p:c,v:h,f,name:r}});return{ready:()=>!t||n.every(i=>s.getProgramParameter(i.p,t.COMPLETION_STATUS_KHR)===!0||s.isContextLost()),drop:()=>{for(const i of n)s.deleteShader(i.v),s.deleteShader(i.f),s.deleteProgram(i.p)},finish:()=>{const i={};for(const o of n){if(!s.getProgramParameter(o.p,s.LINK_STATUS)&&!s.isContextLost())throw new Error(`${o.name}: ${s.getShaderInfoLog(o.v)||s.getShaderInfoLog(o.f)||s.getProgramInfoLog(o.p)}`);s.deleteShader(o.v),s.deleteShader(o.f);const a={},r=s.getProgramParameter(o.p,s.ACTIVE_UNIFORMS);for(let c=0;c<r;c++){const l=s.getActiveUniform(o.p,c);l&&(a[l.name.replace(/\[0\]$/,"")]=s.getUniformLocation(o.p,l.name))}i[o.k]={prog:o.p,u:a}}return i}}}function Qt(s,e,t,n,i=null,o=s.RGBA8,a=s.RGBA){const r=s.createTexture();if(!r)throw new Error("createTexture failed");return s.bindTexture(s.TEXTURE_2D,r),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,n?s.LINEAR:s.NEAREST),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,n?s.LINEAR:s.NEAREST),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texImage2D(s.TEXTURE_2D,0,o,e,t,0,a,s.UNSIGNED_BYTE,i),r}function dt(s,e,t,n,i=1){const o=s.createFramebuffer();if(!o)throw new Error("createFramebuffer failed");s.bindFramebuffer(s.FRAMEBUFFER,o);const a=[],r=[];for(let l=0;l<i;l++){const h=Qt(s,e,t,n);s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+l,s.TEXTURE_2D,h,0),a.push(h),r.push(s.COLOR_ATTACHMENT0+l)}s.drawBuffers(r);const c=s.checkFramebufferStatus(s.FRAMEBUFFER);if(c!==s.FRAMEBUFFER_COMPLETE&&!s.isContextLost())throw new Error("framebuffer incomplete: 0x"+c.toString(16));return s.bindFramebuffer(s.FRAMEBUFFER,null),{fb:o,tex:a,w:e,h:t}}function Zt(s,e){e&&(s.deleteFramebuffer(e.fb),e.tex.forEach(t=>s.deleteTexture(t)))}const Ls=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Va=`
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
`,kl=`#version 300 es
precision highp float;
precision highp int;
${Va}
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
}`,Sl=`#version 300 es
precision highp float;
precision highp int;
${Va}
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
}`,Ll=`#version 300 es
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
}`,Fl=`#version 300 es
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
}`,Dl=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel; // 1 / source size
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,Cl=`#version 300 es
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
}`,Pl=`#version 300 es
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
}`,Nl=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function Ul(s,e,t){const n=e*Math.min(t,1-t),i=o=>{const a=(o+s/30)%12;return t-n*Math.max(-1,Math.min(a-3,9-a,1))};return[i(0),i(8),i(4)]}function Bl(s){const e=[190,140,40,0][Ws(s)]+zs(s)*6-ws(s)*4;return Ul((e+360)%360,.85,.55)}class Il{constructor(e,t,n,i){m(this,"kind","gl");m(this,"canvas");m(this,"view");m(this,"heatView",!1);m(this,"onLost",null);m(this,"lost",!1);m(this,"gl");m(this,"quad");m(this,"pAnim");m(this,"pScene");m(this,"pPart");m(this,"pDown");m(this,"pBlur");m(this,"pComp");m(this,"stateCur");m(this,"statePrev");m(this,"blueTex");m(this,"black");m(this,"anim");m(this,"animIdx",0);m(this,"scene",null);m(this,"b1",[]);m(this,"b2",[]);m(this,"glow");m(this,"partVao");m(this,"partBuf");m(this,"pack");m(this,"lastType");m(this,"lastWorld",null);m(this,"lastTick",-1);m(this,"needReset",!0);m(this,"particles",new za);m(this,"touch",{x:0,y:0,s:0,on:!1});m(this,"time",0);m(this,"gw");m(this,"gh");m(this,"fboScale",1);m(this,"levelApplied",-1);m(this,"packMs",0);this.quality=i,this.canvas=e,this.gw=t,this.gh=n,this.view=new Ii(t,n);const o=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!o)throw new Error("WebGL 2 unavailable");this.gl=o,e.addEventListener("webglcontextlost",f=>{f.preventDefault(),this.lost=!0,this.onLost?.()}),this.pAnim=Re(o,Ls,kl,"anim",["aPos"]),this.pScene=Re(o,Ls,Sl,"scene",["aPos"]),this.pPart=Re(o,Ll,Fl,"particles",["aPos","aCol","aSize"]),this.pDown=Re(o,Ls,Dl,"down",["aPos"]),this.pBlur=Re(o,Ls,Cl,"blur",["aPos"]),this.pComp=Re(o,Ls,Pl,"composite",["aPos"]);const a=o.createVertexArray(),r=o.createBuffer();if(!a||!r)throw new Error("buffer alloc failed");this.quad=a,o.bindVertexArray(a),o.bindBuffer(o.ARRAY_BUFFER,r),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);const c=o.createVertexArray(),l=o.createBuffer();if(!c||!l)throw new Error("buffer alloc failed");this.partVao=c,this.partBuf=l,o.bindVertexArray(c),o.bindBuffer(o.ARRAY_BUFFER,l),o.bufferData(o.ARRAY_BUFFER,this.particles.data.byteLength,o.DYNAMIC_DRAW);const h=Ts*4;o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,h,0),o.enableVertexAttribArray(1),o.vertexAttribPointer(1,4,o.FLOAT,!1,h,8),o.enableVertexAttribArray(2),o.vertexAttribPointer(2,1,o.FLOAT,!1,h,24),o.bindVertexArray(null),o.pixelStorei(o.UNPACK_ALIGNMENT,1),this.pack=new Uint8Array(t*n*4),this.lastType=new Uint8Array(t*n),this.stateCur=Qt(o,t,n,!1,this.pack),this.statePrev=Qt(o,t,n,!1,this.pack),this.blueTex=Qt(o,t,n,!1,new Uint8Array(t*n),o.R8,o.RED),this.black=Qt(o,1,1,!0,new Uint8Array([0,0,0,255])),this.glow=this.black,this.anim=[dt(o,t,n,!1,2),dt(o,t,n,!1,2)]}resize(e,t,n,i=0,o=0,a=0,r=0){this.view.layout(e,t,n,i,o,a,r),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.gl,t=this.quality.level;if(t===this.levelApplied)return;this.levelApplied=t;const n=bs[t],i=this.view,o=i.dpr,a=n.pixelRatio===0?o:Math.min(o,n.pixelRatio),r=Math.max(1,Math.round(i.cssW*a)),c=Math.max(1,Math.round(i.cssH*a));(this.canvas.width!==r||this.canvas.height!==c)&&(this.canvas.width=r,this.canvas.height=c),this.fboScale=a,Zt(e,this.scene),this.b1.forEach(f=>Zt(e,f)),this.b2.forEach(f=>Zt(e,f)),this.scene=dt(e,r,c,!0,2);const l=Math.max(1,Math.round(r/4)),h=Math.max(1,Math.round(c/4));this.b1=[dt(e,l,h,!0),dt(e,l,h,!0)],this.b2=n.bloomLevels>1?[dt(e,Math.max(1,l>>1),Math.max(1,h>>1),!0),dt(e,Math.max(1,l>>1),Math.max(1,h>>1),!0)]:[],this.glow=this.black,this.particles.cap=n.particles}setTouch(e,t,n){this.touch.x=e,this.touch.y=t,this.touch.on=n}upload(e,t){const n=performance.now(),{type:i,energy:o,gene:a,temp:r,blue:c}=e,l=this.pack,h=this.lastType,f=this.particles,u=e.w,d=!t&&f.count<f.cap;for(let p=0;p<e.n;p++){const x=i[p],b=p<<2;l[b]=x,l[b+1]=o[p],l[b+2]=a[p];const A=r[p];l[b+3]=A<=0?0:A>=1?255:A*255|0;const _=h[p];if(d&&x!==_)this.events(p%u,p/u|0,_,x,a[p],A,c[p]);else if(d&&x===y.HEATER&&Math.random()<.004){const R=p%u,w=p/u|0;f.spawn(R+Math.random(),w+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.6,1,.45,.15,.55,-6,.8)}h[p]=x}const v=this.gl,g=this.statePrev;this.statePrev=this.stateCur,this.stateCur=g,v.bindTexture(v.TEXTURE_2D,this.stateCur),v.texSubImage2D(v.TEXTURE_2D,0,0,0,this.gw,this.gh,v.RGBA,v.UNSIGNED_BYTE,l),t&&(v.bindTexture(v.TEXTURE_2D,this.statePrev),v.texSubImage2D(v.TEXTURE_2D,0,0,0,this.gw,this.gh,v.RGBA,v.UNSIGNED_BYTE,l)),v.bindTexture(v.TEXTURE_2D,this.blueTex),v.texSubImage2D(v.TEXTURE_2D,0,0,0,this.gw,this.gh,v.RED,v.UNSIGNED_BYTE,c),this.packMs=this.packMs*.9+(performance.now()-n)*.1}events(e,t,n,i,o,a,r){const c=this.particles,l=e+.5,h=t+.5,f=Math.random();if(i===y.CRYSTAL&&n===y.FEED){if(f<.3){const u=Nl[o&3];c.burst(l,h,1,3,.7,u[0]*1.2,u[1]*1.2,u[2]*1.2,.35)}}else if(i===y.MESH&&r===y.MESH&&n!==y.MESH)f<.6&&c.burst(l,h,2,5,.6,.75,.6,1.4,.4);else if(i===y.REPLICATOR&&n===y.FEED){if(f<.35){const u=Bl(o);c.burst(l,h,1,2.5,.9,u[0]*1.3,u[1]*1.3,u[2]*1.3,.45)}}else n===y.MESH&&i===y.FEED&&a>.7?f<.7&&c.burst(l,h,2,7,1,1.2,.5,.12,.45,-5):n===y.CRYSTAL&&i===y.FEED?f<.3&&c.burst(l,h,1,2,.8,.5,.75,1,.4,-3):i===y.EMPTY&&(n===y.MESH||n===y.CRYSTAL||n===y.WALL)&&f<.25&&c.burst(l,h,1,6,.5,.6,.65,.9,.3,4)}fullscreen(){const e=this.gl;e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,n){const i=this.gl;i.activeTexture(i.TEXTURE0+e),i.bindTexture(i.TEXTURE_2D,t),n&&i.uniform1i(n,e)}draw(e,t,n){const i=this.gl;if(this.lost||i.isContextLost())return;this.applyQuality();const o=this.scene,a=Math.min(Math.max(n,0),100)/1e3;this.time=(this.time+a)%3600;const r=this.needReset||e!==this.lastWorld||e.tick<this.lastTick||e.tick-this.lastTick>16;this.needReset=!1,r&&this.particles.clear(),this.lastWorld=e,this.lastTick=e.tick,this.upload(e,r);const c=this.anim[this.animIdx],l=this.anim[this.animIdx^1];this.animIdx^=1,i.disable(i.BLEND),i.bindFramebuffer(i.FRAMEBUFFER,l.fb),i.viewport(0,0,this.gw,this.gh);let h=this.pAnim;i.useProgram(h.prog),this.bindTex(0,this.stateCur,h.u.uCur),this.bindTex(1,this.statePrev,h.u.uPrev),this.bindTex(2,this.blueTex,h.u.uBlue),this.bindTex(3,c.tex[0],h.u.uAnimA),this.bindTex(4,c.tex[1],h.u.uAnimB),i.uniform1f(h.u.uDt,a),i.uniform1f(h.u.uReset,r?1:0),i.uniform2i(h.u.uGrid,this.gw,this.gh),this.fullscreen();const f=this.fboScale,u=this.view.rect;i.bindFramebuffer(i.FRAMEBUFFER,o.fb),i.viewport(0,0,o.w,o.h),h=this.pScene,i.useProgram(h.prog),this.bindTex(0,l.tex[0],h.u.uAnimA),this.bindTex(1,l.tex[1],h.u.uAnimB),this.bindTex(2,this.glow,h.u.uGlow),i.uniform2i(h.u.uGrid,this.gw,this.gh),i.uniform2f(h.u.uRes,o.w,o.h),i.uniform3f(h.u.uView,u.x*f,u.y*f,u.scale*f),i.uniform1f(h.u.uTime,this.time);const d=this.touch;d.s+=((d.on?1:0)-d.s)*(1-Math.exp(-a*(d.on?14:4))),i.uniform4f(h.u.uTouch,d.x,d.y,d.s,0),i.uniform1f(h.u.uHeatView,this.heatView?1:0),i.uniform1f(h.u.uDetail,bs[this.quality.level].detail),this.fullscreen();const v=this.particles;v.update(a,e.params.gx*20,e.params.gy*20),v.count>0&&(i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE),h=this.pPart,i.useProgram(h.prog),i.uniform2f(h.u.uRes,o.w,o.h),i.uniform3f(h.u.uView,u.x*f,u.y*f,u.scale*f),i.bindVertexArray(this.partVao),i.bindBuffer(i.ARRAY_BUFFER,this.partBuf),i.bufferSubData(i.ARRAY_BUFFER,0,v.data,0,v.count*Ts),i.drawArrays(i.POINTS,0,v.count),i.disable(i.BLEND));const g=(b,A,_,R)=>{i.bindFramebuffer(i.FRAMEBUFFER,R.fb),i.viewport(0,0,R.w,R.h);const w=this.pDown;i.useProgram(w.prog),this.bindTex(0,b,w.u.uSrc),i.uniform2f(w.u.uTexel,1/A,1/_),this.fullscreen()},p=b=>{const A=this.pBlur;i.useProgram(A.prog),i.bindFramebuffer(i.FRAMEBUFFER,b[1].fb),i.viewport(0,0,b[1].w,b[1].h),this.bindTex(0,b[0].tex[0],A.u.uSrc),i.uniform2f(A.u.uDir,1/b[0].w,0),this.fullscreen(),i.bindFramebuffer(i.FRAMEBUFFER,b[0].fb),this.bindTex(0,b[1].tex[0],A.u.uSrc),i.uniform2f(A.u.uDir,0,1/b[0].h),this.fullscreen()};g(o.tex[1],o.w,o.h,this.b1[0]),p(this.b1);const x=this.b2.length===2;x&&(g(this.b1[0].tex[0],this.b1[0].w,this.b1[0].h,this.b2[0]),p(this.b2)),i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,this.canvas.width,this.canvas.height),h=this.pComp,i.useProgram(h.prog),this.bindTex(0,o.tex[0],h.u.uScene),this.bindTex(1,this.b1[0].tex[0],h.u.uBloom1),this.bindTex(2,x?this.b2[0].tex[0]:this.black,h.u.uBloom2),i.uniform1f(h.u.uBloom2On,x?1:0),i.uniform1f(h.u.uBloomGain,1),i.uniform2f(h.u.uRes,this.canvas.width,this.canvas.height),this.fullscreen(),this.glow=x?this.b2[0].tex[0]:this.b1[0].tex[0]}snap(){this.needReset=!0}stats(){return{renderer:"gl",quality:bs[this.quality.level].name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],particles:this.particles.count,packMs:Math.round(this.packMs*1e3)/1e3,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const Ha=1,$a=2,mn=5,bo=6e3,ql=7,Ol=3,zl=3.2,Ji=(()=>{const s=[];for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++){if(t===0&&e===0)continue;const n=t*t+e*e;n<=10&&s.push([t,e,n])}return s.sort((e,t)=>e[2]-t[2]||Math.abs(e[0]*e[1])-Math.abs(t[0]*t[1])||e[1]-t[1]||e[0]-t[0]),s.map(([e,t])=>[e,t])})();function yo(s){let e=s+2654435769|0;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)&255}class Vl{constructor(e,t){m(this,"ox");m(this,"oy");m(this,"grow");m(this,"seed");m(this,"prevType");m(this,"events",new Int32Array(bo*mn));m(this,"eventCount",0);m(this,"moves",0);m(this,"births",0);m(this,"deaths",0);m(this,"pOx");m(this,"pOy");m(this,"pGrow");m(this,"pSeed");m(this,"dep");m(this,"frame",0);m(this,"started",!1);this.w=e,this.h=t;const n=e*t;this.ox=new Float32Array(n),this.oy=new Float32Array(n),this.grow=new Float32Array(n),this.seed=new Uint8Array(n),this.prevType=new Uint8Array(n),this.pOx=new Float32Array(n),this.pOy=new Float32Array(n),this.pGrow=new Float32Array(n),this.pSeed=new Uint8Array(n),this.dep=new Int32Array(n)}reset(e){const t=e.n;this.prevType.set(e.type),this.ox.fill(0),this.oy.fill(0),this.grow.fill(1);for(let n=0;n<t;n++)this.seed[n]=yo(n);this.dep.fill(0),this.eventCount=0,this.started=!0}emit(e,t,n,i){if(this.eventCount>=bo)return;const o=this.eventCount++*mn,a=this.events;a[o]=e,a[o+1]=t%this.w,a[o+2]=t/this.w|0,a[o+3]=n,a[o+4]=i}update(e,t,n=!1){if(n||!this.started){this.reset(e);return}const i=this.w,o=this.h,a=e.n,r=e.type,c=this.prevType,l=this.dep,h=++this.frame;this.eventCount=0,this.moves=this.births=this.deaths=0,this.pOx.set(this.ox),this.pOy.set(this.oy),this.pGrow.set(this.grow),this.pSeed.set(this.seed);for(let p=0;p<a;p++){const x=c[p];x!==y.EMPTY&&r[p]!==x&&(l[p]=h)}for(let p=0;p<a;p++){const x=r[p],b=c[p];if(x===b||x===y.EMPTY)continue;const A=p%i,_=p/i|0;let R=-1;for(let w=0;w<Ji.length;w++){const S=A+Ji[w][0],k=_+Ji[w][1];if(S<0||k<0||S>=i||k>=o)continue;const E=k*i+S;if(l[E]===h&&c[E]===x){R=E;break}}if(R>=0){l[R]=-h;let w=this.pOx[R]+(R%i-A),S=this.pOy[R]+((R/i|0)-_);Math.hypot(w,S)>Ol&&(w=S=0),this.ox[p]=w,this.oy[p]=S,this.grow[p]=this.pGrow[R],this.seed[p]=this.pSeed[R],this.moves++}else this.ox[p]=0,this.oy[p]=0,this.grow[p]=0,this.seed[p]=yo(p+e.tick*7919),this.births++,this.emit(Ha,p,x,b)}for(let p=0;p<a;p++)l[p]===h&&r[p]===y.EMPTY&&(this.deaths++,this.emit($a,p,c[p],y.EMPTY),this.ox[p]=this.oy[p]=0);const f=Math.exp(-22*Math.max(0,Math.min(t,.1))),u=zl*Math.max(0,Math.min(t,.1)),d=this.ox,v=this.oy,g=this.grow;for(let p=0;p<a;p++){if(r[p]===y.EMPTY){(d[p]!==0||v[p]!==0)&&(d[p]=v[p]=0);continue}let x=d[p],b=v[p];(x!==0||b!==0)&&(x*=f,b*=f,x*x+b*b<1e-5&&(x=b=0),d[p]=x,v[p]=b),g[p]<1&&(g[p]=Math.min(1,g[p]+u))}c.set(r)}}function Hl(s,e,t){const n=s.w,i=s.h,o=t*n+e,a=s.type[o];let r=0;if(a===y.WALL)for(let c=0;c<8;c++){const l=e+yt[c],h=t+_t[c];l>=0&&h>=0&&l<n&&h<i&&s.type[h*n+l]===y.WALL&&(r|=1<<c)}else if(a===y.MESH)for(let c=0;c<8;c+=2){const l=e+yt[c],h=t+_t[c];if(l<0||h<0||l>=n||h>=i)continue;const f=s.type[h*n+l];(f===y.MESH||f===y.WALL)&&(r|=1<<c)}else if(a===y.CRYSTAL){const c=s.gene[o]&3,l=ma[c];for(let h=0;h<l.length;h++){const f=l[h],u=e+yt[f],d=t+_t[f];if(u<0||d<0||u>=n||d>=i)continue;const v=d*n+u;s.type[v]===y.CRYSTAL&&(s.gene[v]&3)===c&&(r|=1<<f)}}else if(a===y.REPLICATOR||a===y.HEATER){const c=s.gene[o];for(let l=0;l<8;l++){const h=e+yt[l],f=t+_t[l];if(h<0||f<0||h>=n||f>=i)continue;const u=f*n+h;s.type[u]===a&&(a===y.HEATER||s.gene[u]===c)&&(r|=1<<l)}}else if(a===y.EMPTY&&s.blue[o]===y.MESH)for(let c=0;c<8;c+=2){const l=e+yt[c],h=t+_t[c];if(l<0||h<0||l>=n||h>=i)continue;const f=h*n+l;(s.blue[f]===y.MESH||s.type[f]===y.MESH)&&(r|=1<<c)}return r}const Cn=`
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
`,Fs=`#version 300 es
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,$l=`#version 300 es
precision highp float;
${Cn}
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
}`,Gl=`#version 300 es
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
}`,Wl=`#version 300 es
precision highp float;
${Cn}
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
}`,_o=`#version 300 es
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
}`,Xl=`#version 300 es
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
}`,Yl=`#version 300 es
precision mediump float;
in vec4 vCol;
out vec4 o;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  o = vec4(vCol.rgb * exp(-r2 * 4.0) * vCol.a * 0.55, 0.0);
}`,jl=`#version 300 es
precision mediump float;
uniform vec4 uColor;
out vec4 o;
void main() { o = uColor; }`,Kl=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel;
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,Ql=`#version 300 es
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
}`,Zl=`#version 300 es
precision highp float;
${Cn}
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
}`,vn=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:300,detail:0,trails:!1,distort:!1,shadows:!1},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:900,detail:.6,trails:!0,distort:!1,shadows:!0},{name:"High",pixelRatio:2,bloomLevels:2,particles:1800,detail:1,trails:!0,distort:!0,shadows:!0},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:2600,detail:1,trails:!0,distort:!0,shadows:!0}],jt=20,Jl=3e3,wo=260,ec=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function tc(s,e,t){const n=e*Math.min(t,1-t),i=o=>{const a=(o+s/30)%12;return t-n*Math.max(-1,Math.min(a-3,9-a,1))};return[i(0),i(8),i(4)]}function Eo(s){const e=[190,140,40,0][Ws(s)]+zs(s)*6-ws(s)*4;return tc((e+360)%360,.85,.55)}const sc=[0,255,170,235,235,210,220,0];class ic{constructor(e,t,n,i){m(this,"kind","living");m(this,"canvas");m(this,"view");m(this,"heatView",!1);m(this,"onLost",null);m(this,"onRestored",null);m(this,"lost",!1);m(this,"restores",0);m(this,"s");m(this,"gw");m(this,"gh");m(this,"tracker");m(this,"inst");m(this,"f32");m(this,"u8");m(this,"i8");m(this,"fieldData");m(this,"count",0);m(this,"particles",new za(Jl));m(this,"touch",{x:0,y:0,s:0,on:!1});m(this,"time",0);m(this,"lastWorld",null);m(this,"lastTick",-1);m(this,"needReset",!0);m(this,"levelApplied",-1);m(this,"fboScale",1);m(this,"trailClear",!0);m(this,"ticksPerFrame",1);m(this,"totals",{moves:0,births:0,deaths:0,resets:0,frames:0});m(this,"packMs",0);m(this,"skip",0);m(this,"trackMs",0);this.quality=i,this.canvas=e,this.gw=t,this.gh=n,this.view=new Ii(t,n);const o=t*n;this.tracker=new Vl(t,n),this.inst=new ArrayBuffer(o*jt),this.f32=new Float32Array(this.inst),this.u8=new Uint8Array(this.inst),this.i8=new Int8Array(this.inst),this.fieldData=new Uint8Array(o*2);const a=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!a)throw new Error("WebGL 2 unavailable");this.initGL(a),e.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(a),this.lost=!1,this.restores++,this.levelApplied=-1,this.needReset=!0,this.onRestored?.()}catch(r){console.warn("v3 renderer could not rebuild after context restore",r)}})}initGL(e){const t=(u,d)=>{if(!u)throw new Error(d+" alloc failed");return u},n=t(e.createVertexArray(),"vao");e.bindVertexArray(n);const i=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const o=t(e.createVertexArray(),"vao");e.bindVertexArray(o);const a=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const r=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,this.inst.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,jt,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!1,jt,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!1,jt,12),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,2,e.BYTE,!0,jt,16),e.vertexAttribDivisor(4,1);const c=t(e.createVertexArray(),"vao");e.bindVertexArray(c);const l=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,this.particles.data.byteLength,e.DYNAMIC_DRAW);const h=Ts*4;e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,h,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,h,8),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,h,24),e.bindVertexArray(null),e.pixelStorei(e.UNPACK_ALIGNMENT,1);const f=Qt(e,1,1,!0,new Uint8Array([0,0,0,255]));this.s={gl:e,quad:n,bodyVao:o,bodyBuf:r,partVao:c,partBuf:l,pBg:Re(e,Fs,$l,"v3.background"),pBody:Re(e,Gl,Wl,"v3.body"),pPart:Re(e,_o,Xl,"v3.particles"),pTrail:Re(e,_o,Yl,"v3.trail"),pSolid:Re(e,Fs,jl,"v3.solid"),pDown:Re(e,Fs,Kl,"v3.down"),pBlur:Re(e,Fs,Ql,"v3.blur"),pComp:Re(e,Fs,Zl,"v3.composite"),field:Qt(e,this.gw,this.gh,!0,this.fieldData,e.RG8,e.RG),black:f,scene:null,b1:[],b2:[],trail:null,glow:f}}get level(){return vn[this.quality.level]}resize(e,t,n,i=0,o=0,a=0,r=0){this.view.layout(e,t,n,i,o,a,r),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.quality.level;if(e===this.levelApplied)return;this.levelApplied=e;const t=this.s,n=t.gl,i=vn[e],o=this.view,a=i.pixelRatio===0?o.dpr:Math.min(o.dpr,i.pixelRatio),r=Math.max(1,Math.round(o.cssW*a)),c=Math.max(1,Math.round(o.cssH*a));(this.canvas.width!==r||this.canvas.height!==c)&&(this.canvas.width=r,this.canvas.height=c),this.fboScale=a,Zt(n,t.scene),t.b1.forEach(f=>Zt(n,f)),t.b2.forEach(f=>Zt(n,f)),Zt(n,t.trail),t.scene=dt(n,r,c,!0,2);const l=Math.max(1,Math.round(r/4)),h=Math.max(1,Math.round(c/4));t.b1=[dt(n,l,h,!0),dt(n,l,h,!0)],t.b2=i.bloomLevels>1?[dt(n,Math.max(1,l>>1),Math.max(1,h>>1),!0),dt(n,Math.max(1,l>>1),Math.max(1,h>>1),!0)]:[],t.trail=i.trails?dt(n,Math.max(1,r>>1),Math.max(1,c>>1),!0):null,this.trailClear=!0,t.glow=t.black,this.particles.cap=i.particles}setTouch(e,t,n){this.touch.x=e,this.touch.y=t,this.touch.on=n}pack(e){const t=performance.now(),{type:n,energy:i,gene:o,temp:a,blue:r}=e,c=e.w,l=this.tracker,h=this.f32,f=this.u8,u=this.i8,d=this.fieldData,v=this.particles,g=v.count<v.cap;let p=0;for(let x=0;x<e.n;x++){const b=n[x],A=a[x],_=A<=0?0:A>=1?255:A*255|0;d[x*2+1]=_;const R=b===y.EMPTY&&r[x]===y.MESH;if(b===y.EMPTY&&!R){d[x*2]=0;continue}const w=R?ql:b;d[x*2]=sc[w];const S=x%c,k=x/c|0,E=l.ox[x],T=l.oy[x],L=p*5;h[L]=S+.5+E,h[L+1]=k+.5+T;const U=p*jt;f[U+8]=w,f[U+9]=i[x],f[U+10]=o[x],f[U+11]=_,f[U+12]=Hl(e,S,k),f[U+13]=l.seed[x],f[U+14]=R?255:l.grow[x]*255|0,f[U+15]=0;const N=E*42,P=T*42;u[U+16]=N>127?127:N<-127?-127:N|0,u[U+17]=P>127?127:P<-127?-127:P|0,p++,g&&b===y.HEATER&&Math.random()<.006&&v.spawn(S+Math.random(),k+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.7,1.3,.5,.15,.5,-6,.8)}this.count=p,this.packMs=this.packMs*.9+(performance.now()-t)*.1}events(e){const t=this.tracker,n=this.particles,i=t.eventCount;if(i===0||n.count>=n.cap)return;const o=i>wo?wo/i:1,a=t.events,r=e.w;for(let c=0;c<i;c++){if(o<1&&Math.random()>o)continue;const l=c*mn,h=a[l],f=a[l+1],u=a[l+2],d=a[l+3],v=a[l+4],g=f+.5,p=u+.5,x=u*r+f;if(h===Ha)if(d===y.CRYSTAL&&v===y.FEED){const b=ec[e.gene[x]&3];n.burst(g,p,2,2.6,.55,b[0]*1.5,b[1]*1.5,b[2]*1.5,.32)}else if(d===y.MESH&&e.blue[x]===y.MESH&&v===y.EMPTY)for(let b=0;b<4;b++){const A=Math.random()*Math.PI*2,_=1.3+Math.random()*.6;n.spawn(g+Math.cos(A)*_,p+Math.sin(A)*_,-Math.cos(A)*_*3.2,-Math.sin(A)*_*3.2,.32,.9,.75,1.7,.36,0,.6)}else if(d===y.REPLICATOR&&v===y.FEED){const b=Eo(e.gene[x]);n.burst(g,p,2,2.2,.8,b[0]*1.4,b[1]*1.4,b[2]*1.4,.38)}else d===y.FEED&&v===y.MESH?(n.burst(g,p,3,6,1,1.4,.55,.14,.42,-5),n.burst(g,p,1,4,.7,.6,.45,1,.3,6)):d===y.FEED&&v===y.CRYSTAL?n.burst(g,p,2,2.5,.8,.55,.85,1.2,.3,4):v===y.EMPTY&&this.ticksPerFrame<=2&&Math.random()<.35&&n.burst(g,p,1,1.2,.35,.7,.75,.95,.3);else if(h===$a)if(d===y.FEED)for(let b=0;b<8;b+=2){const A=f+(b===0?1:b===4?-1:0),_=u+(b===2?1:b===6?-1:0);if(A<0||_<0||A>=r||_>=e.h)continue;if(e.type[_*r+A]===y.MESH){n.spawn(g,p,(A-f)*5,(_-u)*5,.28,.95,.75,1.3,.32,0,.5);break}}else if(d===y.MESH||d===y.CRYSTAL||d===y.WALL){const b=d===y.MESH?[.6,.48,1.1]:d===y.CRYSTAL?[.5,.9,1.2]:[.45,.5,.62];n.burst(g,p,3,5,.9,b[0],b[1],b[2],.34,7)}else if(d===y.REPLICATOR){const b=Eo(e.gene[x]);n.burst(g,p,1,1.5,1.1,b[0]*.6,b[1]*.6,b[2]*.6,.4,-1)}else d===y.HEATER&&n.burst(g,p,3,4,.8,1.4,.5,.15,.4,-4);if(n.count>=n.cap)break}}fullscreen(){const e=this.s.gl;e.bindVertexArray(this.s.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,n){const i=this.s.gl;i.activeTexture(i.TEXTURE0+e),i.bindTexture(i.TEXTURE_2D,t),n&&i.uniform1i(n,e)}draw(e,t,n){const i=this.s,o=i.gl;if(this.lost||o.isContextLost())return;this.applyQuality();const a=i.scene,r=this.level,c=Math.min(Math.max(n,0),100)/1e3;this.time=(this.time+c)%3600;const l=e.tick-this.lastTick,h=this.needReset||e!==this.lastWorld||l<0||l>48;this.ticksPerFrame=l>0&&!h?l:this.ticksPerFrame,this.needReset=!1,h&&(this.particles.clear(),this.trailClear=!0),this.lastWorld=e,this.lastTick=e.tick;const f=performance.now();this.tracker.update(e,c,h);const u=this.totals;u.frames++,h?u.resets++:(u.moves+=this.tracker.moves,u.births+=this.tracker.births,u.deaths+=this.tracker.deaths),h||this.events(e),this.trackMs=this.trackMs*.9+(performance.now()-f)*.1,this.pack(e),this.particles.update(c,e.params.gx*20,e.params.gy*20),o.bindTexture(o.TEXTURE_2D,i.field),o.texSubImage2D(o.TEXTURE_2D,0,0,0,this.gw,this.gh,o.RG,o.UNSIGNED_BYTE,this.fieldData),o.bindBuffer(o.ARRAY_BUFFER,i.bodyBuf),o.bufferSubData(o.ARRAY_BUFFER,0,this.u8,0,this.count*jt);const d=this.particles;d.count>0&&(o.bindBuffer(o.ARRAY_BUFFER,i.partBuf),o.bufferSubData(o.ARRAY_BUFFER,0,d.data,0,d.count*Ts));const v=this.fboScale,g=this.view.rect,p=g.x*v,x=g.y*v,b=g.scale*v,A=this.touch;A.s+=((A.on?1:0)-A.s)*(1-Math.exp(-c*(A.on?14:4))),o.disable(o.BLEND),o.bindFramebuffer(o.FRAMEBUFFER,a.fb),o.viewport(0,0,a.w,a.h);let _=i.pBg;o.useProgram(_.prog),o.uniform2f(_.u.uRes,a.w,a.h),o.uniform3f(_.u.uView,p,x,b),o.uniform2f(_.u.uGrid,this.gw,this.gh),this.bindTex(0,i.field,_.u.uField),this.bindTex(1,i.glow,_.u.uGlow),o.uniform1f(_.u.uTime,this.time),o.uniform4f(_.u.uTouch,A.x,A.y,A.s,0),o.uniform1f(_.u.uShadows,r.shadows?1:0),o.uniform1f(_.u.uDetail,r.detail),this.fullscreen(),this.count>0&&!(this.skip&1)&&(o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),_=i.pBody,o.useProgram(_.prog),o.uniform2f(_.u.uRes,a.w,a.h),o.uniform3f(_.u.uView,p,x,b),o.uniform1f(_.u.uScale,b),o.uniform1f(_.u.uTime,this.time),this.bindTex(0,i.glow,_.u.uGlow),o.uniform4f(_.u.uTouch,A.x,A.y,A.s,0),o.uniform1f(_.u.uDetail,r.detail),o.uniform1f(_.u.uHeatView,this.heatView?1:0),o.bindVertexArray(i.bodyVao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,this.count)),d.count>0&&!(this.skip&2)&&(o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),_=i.pPart,o.useProgram(_.prog),o.uniform2f(_.u.uRes,a.w,a.h),o.uniform3f(_.u.uView,p,x,b),o.uniform1f(_.u.uSizeK,2.4),o.bindVertexArray(i.partVao),o.drawArrays(o.POINTS,0,d.count));const R=i.trail;if(R){o.bindFramebuffer(o.FRAMEBUFFER,R.fb),o.viewport(0,0,R.w,R.h),this.trailClear&&(o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),this.trailClear=!1),o.enable(o.BLEND),_=i.pSolid,o.useProgram(_.prog);const L=1-Math.pow(1-.16,c*60);if(o.blendFunc(o.ZERO,o.ONE_MINUS_SRC_ALPHA),o.uniform4f(_.u.uColor,0,0,0,Math.min(1,Math.max(.02,L))),this.fullscreen(),o.blendEquation(o.FUNC_REVERSE_SUBTRACT),o.blendFunc(o.ONE,o.ONE),o.uniform4f(_.u.uColor,1.5/255,1.5/255,1.5/255,0),this.fullscreen(),o.blendEquation(o.FUNC_ADD),d.count>0){_=i.pTrail,o.useProgram(_.prog),o.uniform2f(_.u.uRes,R.w,R.h);const U=R.w/a.w;o.uniform3f(_.u.uView,p*U,x*U,b*U),o.uniform1f(_.u.uSizeK,2),o.bindVertexArray(i.partVao),o.drawArrays(o.POINTS,0,d.count)}}o.disable(o.BLEND);const w=(T,L,U,N)=>{o.bindFramebuffer(o.FRAMEBUFFER,N.fb),o.viewport(0,0,N.w,N.h);const P=i.pDown;o.useProgram(P.prog),this.bindTex(0,T,P.u.uSrc),o.uniform2f(P.u.uTexel,1/L,1/U),this.fullscreen()},S=T=>{const L=i.pBlur;o.useProgram(L.prog),o.bindFramebuffer(o.FRAMEBUFFER,T[1].fb),o.viewport(0,0,T[1].w,T[1].h),this.bindTex(0,T[0].tex[0],L.u.uSrc),o.uniform2f(L.u.uDir,1/T[0].w,0),this.fullscreen(),o.bindFramebuffer(o.FRAMEBUFFER,T[0].fb),this.bindTex(0,T[1].tex[0],L.u.uSrc),o.uniform2f(L.u.uDir,0,1/T[0].h),this.fullscreen()};w(a.tex[1],a.w,a.h,i.b1[0]),S(i.b1);const k=i.b2.length===2;k&&(w(i.b1[0].tex[0],i.b1[0].w,i.b1[0].h,i.b2[0]),S(i.b2)),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,this.canvas.width,this.canvas.height),_=i.pComp,o.useProgram(_.prog),this.bindTex(0,a.tex[0],_.u.uScene),this.bindTex(1,i.b1[0].tex[0],_.u.uBloom1),this.bindTex(2,k?i.b2[0].tex[0]:i.black,_.u.uBloom2),this.bindTex(3,R?R.tex[0]:i.black,_.u.uTrail),this.bindTex(4,i.field,_.u.uField),o.uniform1f(_.u.uBloom2On,k?1:0),o.uniform1f(_.u.uTrailOn,R?1:0),o.uniform1f(_.u.uDistort,r.distort?1:0),o.uniform2f(_.u.uRes,this.canvas.width,this.canvas.height);const E=this.canvas.width/a.w;o.uniform3f(_.u.uView,p*E,x*E,b*E),o.uniform2f(_.u.uGrid,this.gw,this.gh),o.uniform1f(_.u.uTime,this.time),this.fullscreen(),i.glow=k?i.b2[0].tex[0]:i.b1[0].tex[0]}snap(){this.needReset=!0}stats(){const e=this.level;return{renderer:"living",engine:"v3",quality:e.name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],bodies:this.count,particles:this.particles.count,moves:this.tracker.moves,births:this.tracker.births,deaths:this.tracker.deaths,ticksPerFrame:this.ticksPerFrame,totals:{...this.totals},packMs:Math.round(this.packMs*1e3)/1e3,trackMs:Math.round(this.trackMs*1e3)/1e3,trails:e.trails,distort:e.distort,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.s.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const ii=()=>{const s=new Float32Array(16);return s[0]=s[5]=s[10]=s[15]=1,s};function nc(s,e,t){for(let n=0;n<4;n++){const i=t[n*4],o=t[n*4+1],a=t[n*4+2],r=t[n*4+3];s[n*4]=e[0]*i+e[4]*o+e[8]*a+e[12]*r,s[n*4+1]=e[1]*i+e[5]*o+e[9]*a+e[13]*r,s[n*4+2]=e[2]*i+e[6]*o+e[10]*a+e[14]*r,s[n*4+3]=e[3]*i+e[7]*o+e[11]*a+e[15]*r}return s}function oc(s,e,t,n,i,o=0,a=0){const r=1/Math.tan(e/2);return s.fill(0),s[0]=r/t,s[5]=r,s[8]=-o,s[9]=-a,s[10]=(i+n)/(n-i),s[11]=-1,s[14]=2*i*n/(n-i),s}function ac(s,e,t,n,i,o,a,r=0,c=1,l=0){let h=e-i,f=t-o,u=n-a,d=Math.hypot(h,f,u)||1;h/=d,f/=d,u/=d;let v=c*u-l*f,g=l*h-r*u,p=r*f-c*h;d=Math.hypot(v,g,p)||1,v/=d,g/=d,p/=d;const x=f*p-u*g,b=u*v-h*p,A=h*g-f*v;return s[0]=v,s[1]=x,s[2]=h,s[3]=0,s[4]=g,s[5]=b,s[6]=f,s[7]=0,s[8]=p,s[9]=A,s[10]=u,s[11]=0,s[12]=-(v*e+g*t+p*n),s[13]=-(x*e+b*t+A*n),s[14]=-(h*e+f*t+u*n),s[15]=1,s}function rc(s,e){const t=e[0],n=e[1],i=e[2],o=e[3],a=e[4],r=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],v=e[12],g=e[13],p=e[14],x=e[15],b=t*r-n*a,A=t*c-i*a,_=t*l-o*a,R=n*c-i*r,w=n*l-o*r,S=i*l-o*c,k=h*g-f*v,E=h*p-u*v,T=h*x-d*v,L=f*p-u*g,U=f*x-d*g,N=u*x-d*p;let P=b*N-A*U+_*L+R*T-w*E+S*k;return P?(P=1/P,s[0]=(r*N-c*U+l*L)*P,s[1]=(i*U-n*N-o*L)*P,s[2]=(g*S-p*w+x*R)*P,s[3]=(u*w-f*S-d*R)*P,s[4]=(c*T-a*N-l*E)*P,s[5]=(t*N-i*T+o*E)*P,s[6]=(p*_-v*S-x*A)*P,s[7]=(h*S-u*_+d*A)*P,s[8]=(a*U-r*T+l*k)*P,s[9]=(n*T-t*U-o*k)*P,s[10]=(v*w-g*_+x*b)*P,s[11]=(f*_-h*w-d*b)*P,s[12]=(r*E-a*L-c*k)*P,s[13]=(t*L-n*E+i*k)*P,s[14]=(g*A-v*R-p*b)*P,s[15]=(h*R-f*A+u*b)*P,s):null}const pn=(s,e,t)=>s<e?e:s>t?t:s,lc=(s,e,t)=>{const n=pn((t-s)/(e-s),0,1);return n*n*(3-2*n)},Is=1.2;class cc extends Ii{constructor(){super(...arguments);m(this,"proj",ii());m(this,"viewM",ii());m(this,"viewProj",ii());m(this,"inv",ii());m(this,"eye",[0,0,1]);m(this,"fovy",34*Math.PI/180);m(this,"basePitch",.2);m(this,"macroPitch",.58);m(this,"orbit",{yaw:0,pitch:0});m(this,"vista",0);m(this,"near",1);m(this,"far",2e3)}update(){const t=this.fit,n=this.camera,i=t.scale*n.zoom*(1-.28*this.vista),o=Math.tan(this.fovy/2),a=this.cssH/(i*2*o),r=pn(this.basePitch+this.macroPitch*lc(1,6,n.zoom)+this.orbit.pitch,-.2,1.2),c=pn(this.orbit.yaw,-.9,.9),l=n.cx,h=-n.cy,f=Is,u=l+a*Math.sin(c)*Math.cos(r),d=h+a*Math.sin(r),v=f+a*Math.cos(r)*Math.cos(c);this.eye=[u,d,v];const g=t.x+t.w/2,p=t.y+t.h/2,x=g/this.cssW*2-1,b=1-p/this.cssH*2-.18*this.vista;this.near=Math.max(.5,a*.05),this.far=a*4+400,oc(this.proj,this.fovy,this.cssW/this.cssH,this.near,this.far,x,b),ac(this.viewM,u,d,v,l,h,f),nc(this.viewProj,this.proj,this.viewM),rc(this.inv,this.viewProj)}toGrid(t,n){this.update();const i=t/this.cssW*2-1,o=1-n/this.cssH*2,a=To(this.inv,i,o,-1),r=To(this.inv,i,o,1),c=r[2]-a[2],l=Math.abs(c)<1e-9?0:(Is-a[2])/c,h=a[0]+(r[0]-a[0])*l,f=a[1]+(r[1]-a[1])*l;return{x:h,y:-f}}toCell(t,n){const i=this.toGrid(t,n),o=Math.floor(i.x),a=Math.floor(i.y);return o<0||a<0||o>=this.gw||a>=this.gh?null:{x:o,y:a}}project(t,n,i){const o=this.viewProj,a=o[0]*t+o[4]*n+o[8]*i+o[12],r=o[1]*t+o[5]*n+o[9]*i+o[13],c=o[3]*t+o[7]*n+o[11]*i+o[15];return{x:(a/c+1)/2*this.cssW,y:(1-r/c)/2*this.cssH}}}function To(s,e,t,n){const i=s[0]*e+s[4]*t+s[8]*n+s[12],o=s[1]*e+s[5]*t+s[9]*n+s[13],a=s[2]*e+s[6]*t+s[10]*n+s[14],r=s[3]*e+s[7]*t+s[11]*n+s[15];return[i/r,o/r,a/r]}const Mi=1,Pn=2,As=new Uint8Array(8);As[y.MESH]=1;As[y.CRYSTAL]=1;As[y.REPLICATOR]=1;As[y.WALL]=1;class hc{constructor(e,t,n=600){m(this,"n");m(this,"presence");m(this,"visMat");m(this,"prevType");m(this,"field");m(this,"attr");m(this,"cls");m(this,"dyn");m(this,"wv");m(this,"waveAcc",0);m(this,"waveGain",0);m(this,"touch",{x:0,y:0,on:!1});m(this,"events");m(this,"lastTick",-1);m(this,"frames",0);m(this,"maxDepth",4);m(this,"shapes",[]);this.w=e,this.h=t,this.eventCap=n,this.n=e*t,this.presence=new Float32Array(this.n),this.visMat=new Uint8Array(this.n),this.prevType=new Uint8Array(this.n),this.field=new Uint8Array(this.n*4),this.attr=new Uint8Array(this.n*4),this.cls=new Uint8Array(this.n*4),this.dyn=new Float32Array(this.n*2),this.wv=new Float32Array(this.n),this.events={count:0,x:new Int16Array(n),y:new Int16Array(n),mat:new Uint8Array(n),kind:new Uint8Array(n)}}update(e,t){const n=this.n,i=e.type,o=this.presence,a=this.visMat,r=this.prevType,c=this.events;c.count=0;const l=this.lastTick<0||e.tick<this.lastTick||e.tick-this.lastTick>48,h=l?1:1-Math.exp(-t/65),f=l?1:1-Math.exp(-t/50),u=this.w;if(!l&&e.tick!==this.lastTick)for(let w=0;w<n;w++){const S=r[w],k=i[w];if(S!==k){if(c.count>=this.eventCap)break;if(As[S]&&S!==y.WALL){const E=c.count++;c.x[E]=w%u,c.y[E]=w/u|0,c.mat[E]=S,c.kind[E]=Mi}else if(As[k]&&k!==y.WALL){const E=c.count++;c.x[E]=w%u,c.y[E]=w/u|0,c.mat[E]=k,c.kind[E]=Pn}}}const d=this.shapes,v=this.maxDepth,g=this.field,p=this.attr,x=this.cls,b=e.temp,A=e.energy,_=e.gene,R=e.params.ambient;for(let w=0;w<n;w++){const S=i[w];let k=o[w];S!==0?(a[w]!==S&&(a[w]===0&&(k=l?1:k),a[w]=S),k+=(1-k)*h):(k-=k*f,k<.004&&(k=0,a[w]=0)),o[w]=k,r[w]=S;const E=a[w],T=d[E],L=w*4;if(E===0||!T)g[L]=0,g[L+1]=0,g[L+3]=0;else{const P=k*T.cover;g[L]=P*255+.5|0,g[L+1]=P*T.depth/v*255+.5|0,g[L+3]=k*T.grain*255+.5|0}let U=(b[w]-Math.max(R,.3))*1.6;S===y.HEATER&&(U=1),g[L+2]=U<=0?0:U>=1?255:U*255|0;const N=k*255+.5|0;x[L]=E===y.REPLICATOR?N:0,x[L+1]=E===y.CRYSTAL?N:0,x[L+2]=E===y.MESH?N:0,x[L+3]=E===y.WALL||E===y.FEED||E===y.HEATER?N:0,p[L]=E,p[L+1]=A[w],p[L+2]=_[w],p[L+3]=Math.min(255,Math.max(0,b[w]*255))|0}return this.closeGaps(),this.deform(l?0:t),this.lastTick=e.tick,this.frames++,l}deform(e){const t=this.n,n=this.w,i=this.h,o=this.dyn,a=this.wv,r=this.events,c=this.presence;if(e<=0){o.fill(0),a.fill(0),this.waveAcc=0;return}const l=Math.exp(-e/280);for(let f=0;f<t;f++)o[f*2+1]*=l;const h=this.waveGain;for(let f=0;f<r.count;f++){const u=r.y[f]*n+r.x[f],d=r.kind[f]===Mi;o[u*2+1]=Math.max(o[u*2+1],d?.8:1),h>0&&(a[u]+=d?-40:30)}if(!(h<=0)){if(this.touch.on){const f=this.touch.x|0,u=this.touch.y|0;for(let d=-2;d<=2;d++)for(let v=-2;v<=2;v++){const g=f+v,p=u+d;g>0&&p>0&&g<n-1&&p<i-1&&(a[p*n+g]-=3*e/16.7)}}for(this.waveAcc=Math.min(this.waveAcc+e,67);this.waveAcc>=16.7;){this.waveAcc-=16.7;for(let f=1;f<i-1;f++){let u=f*n+1;for(let d=1;d<n-1;d++,u++){const v=o[u*2],g=o[(u-1)*2]+o[(u+1)*2]+o[(u-n)*2]+o[(u+n)*2]-4*v,p=c[u]>.3?.9:.55;a[u]=(a[u]+g*.2*60)*p-v*1.5}}for(let f=0;f<t;f++){const u=o[f*2]+a[f]/60;o[f*2]=u>1.5?1.5:u<-1.5?-1.5:u}}}}closeGaps(){const e=this.w,t=this.h,n=this.field,i=this.visMat,o=this.presence,a=this.maxDepth;for(let r=1;r<t-1;r++)for(let c=1;c<e-1;c++){const l=r*e+c,h=i[l];if(h===y.CRYSTAL||h===y.MESH||h===y.WALL)continue;const f=i[l-1],u=i[l+1],d=i[l-e],v=i[l+e],g=f===y.WALL||f===y.MESH||f===y.CRYSTAL?f:u===y.WALL||u===y.MESH||u===y.CRYSTAL?u:0;if(g&&(d===g||v===g?g:0)&&h!==y.FEED){const k=this.shapes[g];if(k&&k.cover>0){const E=.42*k.cover,T=l*4,L=E*255+.5|0;L>n[T]&&(n[T]=L,n[T+1]=Math.max(n[T+1],E*k.depth/a*255+.5|0))}}let x=0,b=0,A=0;for(let k=-1;k<=1;k++)for(let E=-1;E<=1;E++){if(!E&&!k)continue;const T=l+k*e+E,L=i[T];(L===y.CRYSTAL||L===y.MESH)&&(b===0||L===b)&&(b=L,x++,A+=o[T])}if(x<5)continue;const _=this.shapes[b];if(!_)continue;const R=A/x*.9*_.cover,w=l*4,S=R*255+.5|0;S>n[w]&&(n[w]=S,n[w+1]=Math.max(n[w+1],R*_.depth/a*255+.5|0),n[w+3]=0)}}}const ge={pbr:1,micro:2,ao:4,ssr:8,refr:16,taa:32,vol:64,edge:128,p3:256,lean:512},ni=ge.edge|ge.p3|ge.vol,Ao=ge.micro|ge.ao,Ro=ge.ssr|ge.refr|ge.taa,oi=[[2,3],[4,5]],fc=ge.ssr|ge.refr|ge.taa|ge.vol,Ke=ge.ssr|ge.refr|ge.taa,rs={micro:0,ao:1,ssr:2,refr:3,vol:5,p3:7},gn=[1,1,1,1,1,1,1,1];function Mo(s){if(!s)return"";let e=`#define V10 1
uniform vec4 u_fx10a;
uniform vec4 u_fx10b;
`;for(const[t,n]of Object.entries(ge))s&n&&(e+=`#define V10_${t.toUpperCase()} 1
`);return e}const ko={1:[.56,.57,.58],2:[.93,.71,.38],6:[.955,.638,.538]};function uc(s,e){const t=new Float64Array(27);for(let a=0;a<6;a++)for(let r=0;r<e;r++)for(let c=0;c<e;c++){const l=(c+.5)/e*2-1,h=(r+.5)/e*2-1,f=a===0?[1,-h,-l]:a===1?[-1,-h,l]:a===2?[l,1,h]:a===3?[l,-1,-h]:a===4?[l,-h,1]:[-l,-h,-1],u=1+l*l+h*h,d=Math.sqrt(u),v=4/(e*e*u*d),g=f[0]/d,p=f[1]/d,x=f[2]/d,b=[.282095,.488603*p,.488603*x,.488603*g,1.092548*g*p,1.092548*p*x,.315392*(3*x*x-1),1.092548*g*x,.546274*(g*g-p*p)],A=(r*e+c)*4,_=s[a],R=_[A+3]/255*8;for(let w=0;w<9;w++)for(let S=0;S<3;S++)t[w*3+S]+=_[A+S]/255*R*b[w]*v}const n=[1,2/3,2/3,2/3,.25,.25,.25,.25,.25],i=[.282095,.488603,.488603,.488603,1.092548,1.092548,.315392,1.092548,.546274],o=new Float32Array(27);for(let a=0;a<9;a++)for(let r=0;r<3;r++)o[a*3+r]=t[a*3+r]*n[a]*i[a];return o}const dc=`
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
`,mc=9,vs=[{bit:ge.pbr,rel:1,name:"Physical materials",note:"measured metals, light from the sky and land"},{bit:ge.micro,rel:2,name:"Fine shadows",idx:rs.micro},{bit:ge.ssr,rel:3,name:"Reflections of matter",note:"costly",idx:rs.ssr},{bit:ge.ao,rel:4,name:"Ambient occlusion",idx:rs.ao},{bit:ge.vol,rel:5,name:"Light in the air",idx:rs.vol,max:200},{bit:ge.refr,rel:6,name:"Crystal refraction",note:"costly",idx:rs.refr},{bit:ge.taa,rel:7,name:"Steady reflections",note:"costly, with the two above"},{bit:ge.edge,rel:7,name:"Smooth edges"},{bit:ge.p3,rel:8,name:"Wide colour",idx:rs.p3}].filter(s=>s.rel<=mc),qs=vs.reduce((s,e)=>s|e.bit,0),ki=qs&~Ke,vc=`
uniform vec3 u_eye;
uniform vec3 u_lightDir;
uniform vec3 u_lightCol;
uniform vec4 u_plate;
uniform samplerCube u_env8;
uniform vec3 u_sh10[9];
out vec3 v_pD; out vec3 v_pS; out vec3 v_pA;
vec2 dfgAB(float rough, float NoV) {
  vec4 r = rough * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04);
  float a004 = min(r.x * r.x, exp2(-9.28 * NoV)) * r.x + r.y;
  return vec2(-1.04, 1.04) * a004 + r.zw;
}
void plate10(vec2 g) {
  vec3 V = normalize(u_eye - vec3(g.x, -g.y, 0.0)), L = u_lightDir, H = normalize(L + V);
  float rough = u_plate.z, metal = u_plate.y, a = rough * rough, a2 = a * a, alb = u_plate.x;
  float NoV = max(V.z, 1e-3), NoL = max(L.z, 0.0), NoH = max(H.z, 0.0), VoH = max(dot(V, H), 0.0);
  float F0 = mix(0.04, alb, metal), tint = mix(1.0, 0.72, metal);
  vec2 ab = dfgAB(rough, NoV);
  float ess = F0 * ab.x + ab.y, gz = 1.0 - NoV; gz *= gz; gz *= gz;
  ess *= 1.0 - (1.0 - tint) * 0.7 * gz;
  float comp = 1.0 + F0 * (1.0 / max(ab.x + ab.y, 0.2) - 1.0);
  float d = NoH * NoH * (a2 - 1.0) + 1.0, D = a2 / (3.14159265 * d * d);
  float vis = 0.5 / max(NoL * sqrt(NoV * NoV * (1.0 - a2) + a2) + NoV * sqrt(NoL * NoL * (1.0 - a2) + a2), 1e-4);
  float m1 = 1.0 - VoH, m5 = m1 * m1 * m1 * m1 * m1, fb = F0 + (1.0 - F0) * 0.462664;
  float F = clamp(F0 + (1.0 - F0) * m5 - fb * (1.0 - tint) * 17.6513 * VoH * m5 * m1, 0.0, 1.0);
  float kd = (1.0 - ess * comp) * (1.0 - metal);
  v_pD = (kd * alb / 3.14159265 + D * vis * F * comp * 0.5) * u_lightCol * 3.2 * NoL;
  vec4 e = textureLod(u_env8, vec3(-V.x, -V.y, V.z), sqrt(clamp(rough, 0.0, 1.0)) * 5.0);
  v_pS = e.rgb * (e.a * 8.0) * ess * comp;
  v_pA = max(u_sh10[0] + u_sh10[2] + 2.0 * u_sh10[6], vec3(0.0)) * alb * kd;
}
`,So={metal:0,organic:1,nano:2,materials:3},Ns={shape:{depth:0,cover:0,grain:0},albedo:[0,0,0],metal:0,rough:1,emit:0,emitColor:[0,0,0],special:0,sss:0},Ue=s=>({...Ns,...s});function ai(s){const e=Math.hypot(s[0],s[1],s[2]);return[s[0]/e,s[1]/e,s[2]/e]}const Lo={metal:{id:"metal",name:"A · Programmable metal",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:ai([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const s=[];return s[y.EMPTY]=Ns,s[y.WALL]=Ue({shape:{depth:3.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),s[y.FEED]=Ue({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.46,special:3}),s[y.CRYSTAL]=Ue({shape:{depth:2.9,cover:1,grain:0},albedo:[.14,.62,.58],metal:.15,rough:.05,special:1,emit:.1,emitColor:[.3,1,.85]}),s[y.MESH]=Ue({shape:{depth:2.3,cover:1,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),s[y.REPLICATOR]=Ue({shape:{depth:2.1,cover:1,grain:.15},albedo:[.92,.94,.97],metal:1,rough:.16,special:2}),s[y.HEATER]=Ue({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:.55,emitColor:[1,.42,.12]}),s})()},organic:{id:"organic",name:"B · Artificial biology",maxDepth:4,iso:[.08,.66,.5,1],plate:[.02,0,.6,1],light:{dir:ai([-.45,.7,.6]),color:[1,.95,.9]},exposure:1.15,bloom:.7,mats:(()=>{const s=[];return s[y.EMPTY]=Ns,s[y.WALL]=Ue({shape:{depth:3.2,cover:1,grain:0},albedo:[.62,.52,.42],rough:.5,sss:.9}),s[y.FEED]=Ue({shape:{depth:1.9,cover:.95,grain:.85},albedo:[.92,.85,.42],rough:.3,special:3,sss:.6}),s[y.CRYSTAL]=Ue({shape:{depth:2.8,cover:1,grain:0},albedo:[.5,.95,.95],rough:.15,special:1,sss:.75,emit:.2,emitColor:[.3,1,.9]}),s[y.MESH]=Ue({shape:{depth:2.4,cover:1,grain:0},albedo:[.85,.38,.82],rough:.35,special:4,sss:.55}),s[y.REPLICATOR]=Ue({shape:{depth:2.5,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.5}),s[y.HEATER]=Ue({shape:{depth:2.6,cover:1,grain:0},albedo:[1,.32,.22],rough:.4,special:5,emit:1.4,emitColor:[1,.3,.12],sss:.8}),s})()},nano:{id:"nano",name:"C · Nanostructures",maxDepth:4,iso:[.16,.6,0,.35],plate:[.085,.35,.48,1],light:{dir:ai([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const s=[];return s[y.EMPTY]=Ns,s[y.WALL]=Ue({shape:{depth:2.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),s[y.FEED]=Ue({shape:{depth:0,cover:0,grain:0},albedo:[.95,.72,.38],metal:1,rough:.28,special:3}),s[y.CRYSTAL]=Ue({shape:{depth:0,cover:0,grain:0},albedo:[.3,.95,.82],metal:.2,rough:.06,special:1}),s[y.MESH]=Ue({shape:{depth:0,cover:0,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),s[y.REPLICATOR]=Ue({shape:{depth:0,cover:0,grain:0},albedo:[.92,.94,.97],metal:1,rough:.12,special:2}),s[y.HEATER]=Ue({shape:{depth:0,cover:0,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:1.6,emitColor:[1,.42,.12]}),s})()},materials:{id:"materials",name:"v5 · Advanced materials",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:ai([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.6,wave:.45,shell:3.3,phys:1,mats:(()=>{const s=[];return s[y.EMPTY]=Ns,s[y.WALL]=Ue({shape:{depth:3.4,cover:1,grain:0},albedo:[.46,.48,.52],metal:1,rough:.3}),s[y.FEED]=Ue({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.42,special:3}),s[y.CRYSTAL]=Ue({shape:{depth:3.2,cover:1,grain:0},albedo:[.14,.62,.58],metal:0,rough:.03,special:1,emit:.12,emitColor:[.3,1,.85]}),s[y.MESH]=Ue({shape:{depth:.9,cover:1,grain:0},albedo:[.56,.46,1],metal:.7,rough:.32,special:4}),s[y.REPLICATOR]=Ue({shape:{depth:2.6,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.55}),s[y.HEATER]=Ue({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.56,.36],metal:1,rough:.36,special:5,emit:.6,emitColor:[1,.42,.12]}),s})()}};function ri(s,e=!1){const t=new Float32Array(32),n=new Float32Array(32),i=new Float32Array(24);return s.mats.forEach((o,a)=>{o&&(t.set([...e&&s.id==="materials"&&ko[a]?ko[a]:o.albedo,o.metal],a*4),n.set([o.rough,o.emit,o.special,o.sss],a*4),i.set(o.emitColor,a*3))}),{A:t,B:n,E:i}}function pc(s,e,t,n,i){const o=Math.round((t-s)*i)+1,a=Math.round((n-e)*i)+1,r=new Float32Array(o*a*2);for(let h=0;h<a;h++)for(let f=0;f<o;f++){const u=(h*o+f)*2;r[u]=s+f/(o-1)*(t-s),r[u+1]=e+h/(a-1)*(n-e)}const c=new Uint32Array((o-1)*(a-1)*6);let l=0;for(let h=0;h<a-1;h++)for(let f=0;f<o-1;f++){const u=h*o+f,d=u+1,v=u+o,g=v+1;f+h&1?(c[l++]=u,c[l++]=v,c[l++]=d,c[l++]=d,c[l++]=v,c[l++]=g):(c[l++]=u,c[l++]=v,c[l++]=g,c[l++]=u,c[l++]=g,c[l++]=d)}return{pos:r,idx:c}}class qt{constructor(){m(this,"p",[]);m(this,"n",[]);m(this,"i",[])}tri(e,t,n,i=!1,o){const a=this.p.length/3;let r,c,l;const h=t[0]-e[0],f=t[1]-e[1],u=t[2]-e[2],d=n[0]-e[0],v=n[1]-e[1],g=n[2]-e[2];r=f*g-u*v,c=u*d-h*g,l=h*v-f*d;const p=Math.hypot(r,c,l)||1;r/=p,c/=p,l/=p;for(const x of[e,t,n])if(this.p.push(x[0],x[1],x[2]),i&&o){const b=x[0]-o[0],A=x[1]-o[1],_=x[2]-o[2],R=Math.hypot(b,A,_)||1;this.n.push(b/R,A/R,_/R)}else this.n.push(r,c,l);this.i.push(a,a+1,a+2)}build(){return{pos:new Float32Array(this.p),nrm:new Float32Array(this.n),idx:new Uint16Array(this.i)}}}function gc(s){const e=(1+Math.sqrt(5))/2;let t=[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]].map(i=>{const o=Math.hypot(i[0],i[1],i[2]);return[i[0]/o,i[1]/o,i[2]/o]}),n=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let i=0;i<s;i++){const o=new Map,a=(c,l)=>{const h=c<l?`${c}_${l}`:`${l}_${c}`,f=o.get(h);if(f!==void 0)return f;const u=[(t[c][0]+t[l][0])/2,(t[c][1]+t[l][1])/2,(t[c][2]+t[l][2])/2],d=Math.hypot(u[0],u[1],u[2]);return t.push([u[0]/d,u[1]/d,u[2]/d]),o.set(h,t.length-1),t.length-1},r=[];for(const[c,l,h]of n){const f=a(c,l),u=a(l,h),d=a(h,c);r.push([c,f,d],[l,u,f],[h,d,u],[f,u,d])}n=r,t=t.slice()}return{v:t,f:n}}function en(s,e,t,n){const{v:i,f:o}=gc(n);for(const[a,r,c]of o){const l=[a,r,c].map(f=>[e[0]+i[f][0]*t[0],e[1]+i[f][1]*t[1],e[2]+i[f][2]*t[2]]),h=s.p.length/3;for(let f=0;f<3;f++){const u=[a,r,c][f];s.p.push(l[f][0],l[f][1],l[f][2]);const d=i[u][0]/t[0],v=i[u][1]/t[1],g=i[u][2]/t[2],p=Math.hypot(d,v,g);s.n.push(d/p,v/p,g/p)}s.i.push(h,h+1,h+2)}}function tn(s,e,t,n,i,o,a,r){const c=i/2,l=o/2,h=[];for(const f of[-1,1])for(const u of[-1,1])for(const d of[0,1]){const v=e+f*c,g=t+u*l,p=n+d*a;h.push([v-f*r,g,p],[v,g-u*r,p],[v,g,p-(d?1:-1)*r])}yi(s,h)}function Fo(s,e,t,n,i,o){const a=[];for(const r of[-1,1])for(const c of[-1,1])for(const l of[0,1])a.push([s+r*n/2,e+c*i/2,t+l*o]);return a}let Os=!1;function yi(s,e){const t=e.length,n=[0,0,0];for(const r of e)n[0]+=r[0]/t,n[1]+=r[1]/t,n[2]+=r[2]/t;const i=[];for(let r=0;r<t;r++)for(let c=r+1;c<t;c++)for(let l=c+1;l<t;l++){const h=e[r],f=e[c],u=e[l],d=f[0]-h[0],v=f[1]-h[1],g=f[2]-h[2],p=u[0]-h[0],x=u[1]-h[1],b=u[2]-h[2];let A=v*b-g*x,_=g*p-d*b,R=d*x-v*p;const w=Math.hypot(A,_,R);if(w<1e-9)continue;A/=w,_/=w,R/=w;let S=0,k=0;for(let U=0;U<t;U++){const N=(e[U][0]-h[0])*A+(e[U][1]-h[1])*_+(e[U][2]-h[2])*R;if(N>1e-6?S++:N<-1e-6&&k++,S&&k)break}if(S&&k)continue;const E=(n[0]-h[0])*A+(n[1]-h[1])*_+(n[2]-h[2])*R,T=Os&&E>0?-1:1,L=`${Math.round(A*T*1e4)},${Math.round(_*T*1e4)},${Math.round(R*T*1e4)}`;i.push([r,c,l,Os?0:E>0?1:0,0]),i[i.length-1].key=L}const o=new Map,a=new Map;for(const r of i){const c=r.key,l=o.get(c)??new Set;l.add(r[0]),l.add(r[1]),l.add(r[2]),o.set(c,l),a.set(c,r[3])}for(const[r,c]of o){const[l,h,f]=r.split(",").map(S=>Number(S)/1e4);let u=[l,h,f];a.get(r)&&(u=[-l,-h,-f]);const d=[...c],v=[0,0,0];for(const S of d)v[0]+=e[S][0]/d.length,v[1]+=e[S][1]/d.length,v[2]+=e[S][2]/d.length;const g=Math.abs(u[0])<.9?[1,0,0]:[0,1,0];let p=u[1]*g[2]-u[2]*g[1],x=u[2]*g[0]-u[0]*g[2],b=u[0]*g[1]-u[1]*g[0];const A=Math.hypot(p,x,b);p/=A,x/=A,b/=A;const _=u[1]*b-u[2]*x,R=u[2]*p-u[0]*b,w=u[0]*x-u[1]*p;d.sort((S,k)=>{const E=e[S],T=e[k],L=Math.atan2((E[0]-v[0])*_+(E[1]-v[1])*R+(E[2]-v[2])*w,(E[0]-v[0])*p+(E[1]-v[1])*x+(E[2]-v[2])*b),U=Math.atan2((T[0]-v[0])*_+(T[1]-v[1])*R+(T[2]-v[2])*w,(T[0]-v[0])*p+(T[1]-v[1])*x+(T[2]-v[2])*b);return L-U});for(let S=1;S+1<d.length;S++){const k=e[d[0]],E=e[d[S]],T=e[d[S+1]],L=s.p.length/3;s.p.push(...k,...E,...T),s.n.push(...u,...u,...u);const U=(E[1]-k[1])*(T[2]-k[2])-(E[2]-k[2])*(T[1]-k[1]),N=(E[2]-k[2])*(T[0]-k[0])-(E[0]-k[0])*(T[2]-k[2]),P=(E[0]-k[0])*(T[1]-k[1])-(E[1]-k[1])*(T[0]-k[0]);U*u[0]+N*u[1]+P*u[2]>=0?s.i.push(L,L+1,L+2):s.i.push(L,L+2,L+1)}}}function xc(s){const e=Array.from(s.pos),t=Array.from(s.nrm),n=Array.from(s.idx),i=s.pos.length/3;let o=0,a=0,r=0;for(let c=0;c<i;c++)o+=s.pos[c*3]/i,a+=s.pos[c*3+1]/i,r+=s.pos[c*3+2]/i;for(let c=0;c<n.length;c+=3){const l=n[c],h=n[c+1],f=n[c+2],u=l*3,d=h*3,v=f*3,g=s.pos,p=g[d]-g[u],x=g[d+1]-g[u+1],b=g[d+2]-g[u+2],A=g[v]-g[u],_=g[v+1]-g[u+1],R=g[v+2]-g[u+2],w=x*R-b*_,S=b*A-p*R,k=p*_-x*A,E=(g[u]+g[d]+g[v])/3-o,T=(g[u+1]+g[d+1]+g[v+1])/3-a,L=(g[u+2]+g[d+2]+g[v+2])/3-r;if(w*E+S*T+k*L>=0)continue;const U=[l,f,h];for(let N=0;N<3;N++){const P=U[N]*3;n[c+N]=e.length/3,e.push(s.pos[P],s.pos[P+1],s.pos[P+2]),t.push(-s.nrm[P],-s.nrm[P+1],-s.nrm[P+2])}}if(e.length/3>65535)throw new Error("orientOutward: too many vertices");return{pos:new Float32Array(e),nrm:new Float32Array(t),idx:new Uint16Array(n)}}const Do=[!0,!0,!1,!1,!1,!1,!1,!1],bc=[!0,!0,!0,!1,!0,!0,!0,!0];function Co(s=!1){const e=Os;Os=s;try{return yc()}finally{Os=e}}function yc(){const s=[];{const e=new qt;en(e,[0,0,.4],[.42,.42,.36],1),s.push(e.build())}{const e=new qt,t=[];for(let n=0;n<6;n++){const i=n/6*Math.PI*2;t.push([Math.cos(i)*.48,Math.sin(i)*.48,.62])}yi(e,[...t,[0,0,1.55],[0,0,.05]]),s.push(e.build())}{const e=new qt;tn(e,0,0,.35,.5,.5,.5,.1),s.push(e.build())}{const e=new qt;en(e,[0,0,.42],[.46,.34,.32],1),en(e,[.22,0,.62],[.15,.15,.12],1),s.push(e.build())}{const e=new qt;tn(e,0,0,0,.94,.94,.9,.16),s.push(e.build())}{const e=new qt;tn(e,.5,0,.5,1,.16,.16,.04),s.push(e.build())}{const e=new qt;yi(e,Fo(0,0,.35,.5,.5,.5)),s.push(e.build())}{const e=new qt;yi(e,Fo(.5,0,.5,1,.16,.16)),s.push(e.build())}return s}const ps=8;class Po{constructor(e){m(this,"x");m(this,"y");m(this,"z");m(this,"vx");m(this,"vy");m(this,"vz");m(this,"life");m(this,"max");m(this,"size");m(this,"r");m(this,"g");m(this,"b");m(this,"tx");m(this,"ty");m(this,"kind");m(this,"gs");m(this,"out");m(this,"count",0);m(this,"cap");this.capacity=e;const t=()=>new Float32Array(e);this.x=t(),this.y=t(),this.z=t(),this.vx=t(),this.vy=t(),this.vz=t(),this.life=t(),this.max=t(),this.size=t(),this.r=t(),this.g=t(),this.b=t(),this.tx=t(),this.ty=t(),this.kind=new Uint8Array(e),this.gs=t(),this.out=new Float32Array(e*ps),this.cap=e}spawn(e,t,n,i,o,a,r,c,l,h,f,u=NaN,d=NaN,v=0,g=1){if(this.count>=this.cap)return;const p=this.count++;this.kind[p]=v,this.gs[p]=g,this.x[p]=e,this.y[p]=t,this.z[p]=n,this.vx[p]=i,this.vy[p]=o,this.vz[p]=a,this.life[p]=this.max[p]=r,this.size[p]=c,this.r[p]=l,this.g[p]=h,this.b[p]=f,this.tx[p]=u,this.ty[p]=d}step(e,t,n,i,o){let a=0;const r=Math.exp(-o*e);for(;a<this.count;){if(this.life[a]-=e,this.life[a]<=0){this.kill(a);continue}if(this.tx[a]===this.tx[a]){const c=1-Math.exp(-e*9);this.x[a]+=(this.tx[a]-this.x[a])*c,this.y[a]+=(this.ty[a]-this.y[a])*c,this.z[a]+=(.9-this.z[a])*c}else{const c=i*this.gs[a];this.vx[a]=this.vx[a]*r+t*c*e,this.vy[a]=this.vy[a]*r+n*c*e,this.vz[a]=this.vz[a]*r-c*.6*e,this.x[a]+=this.vx[a]*e,this.y[a]+=this.vy[a]*e,this.z[a]+=this.vz[a]*e,this.z[a]<.15&&(this.z[a]=.15,this.vz[a]=Math.abs(this.vz[a])*.35,this.vx[a]*=.6,this.vy[a]*=.6)}a++}return this.count}kill(e){const t=--this.count;e!==t&&(this.x[e]=this.x[t],this.y[e]=this.y[t],this.z[e]=this.z[t],this.vx[e]=this.vx[t],this.vy[e]=this.vy[t],this.vz[e]=this.vz[t],this.life[e]=this.life[t],this.max[e]=this.max[t],this.size[e]=this.size[t],this.r[e]=this.r[t],this.g[e]=this.g[t],this.b[e]=this.b[t],this.tx[e]=this.tx[t],this.ty[e]=this.ty[t],this.kind[e]=this.kind[t],this.gs[e]=this.gs[t])}pack(e){const t=this.out;for(let n=0;n<this.count;n++){const i=this.life[n]/this.max[n],o=n*ps;t[o]=this.x[n],t[o+1]=this.y[n],t[o+2]=this.z[n],t[o+3]=this.size[n]*(e?.4+.6*i:1),t[o+4]=this.r[n],t[o+5]=this.g[n],t[o+6]=this.b[n],t[o+7]=this.kind[n]+Math.min(.999,i*2.5)}return this.count}clear(){this.count=0}}const Nn={k:0,c:0,damp:.5,sag:0,burst:0,pull:0,crack:0},St=[];St[y.EMPTY]=Nn;St[y.WALL]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};St[y.HEATER]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};St[y.FEED]={k:70,c:50,damp:.86,sag:2,burst:10,pull:4,crack:0};St[y.CRYSTAL]={k:420,c:260,damp:.9,sag:0,burst:16,pull:8,crack:18};St[y.MESH]={k:170,c:190,damp:.93,sag:1,burst:12,pull:10,crack:7};St[y.REPLICATOR]={k:42,c:120,damp:.965,sag:7,burst:9,pull:7,crack:0};const Ga=new Float32Array(8),Wa=new Float32Array(8),Xa=new Float32Array(8),Ya=new Float32Array(8),ja=new Float32Array(8);for(let s=0;s<8;s++){const e=St[s]??Nn;Ga[s]=e.k,Wa[s]=e.c,Xa[s]=e.damp,Ya[s]=e.sag,ja[s]=s===y.CRYSTAL?1.6:s===y.MESH?1.2:s===y.REPLICATOR?.7:1}const No=32896,Ot=1.3,zt=1/60,sn=160,li=64;class _c{constructor(e,t){m(this,"n");m(this,"phys");m(this,"phys32");m(this,"flow");m(this,"ux");m(this,"uy");m(this,"vx");m(this,"vy");m(this,"dmg");m(this,"energy");m(this,"tFast");m(this,"tSlow");m(this,"front");m(this,"heal");m(this,"melt");m(this,"scratch");m(this,"walkers",[]);m(this,"acc",0);m(this,"lastTouch",{x:0,y:0,on:!1});m(this,"settled",!1);m(this,"parity",0);m(this,"debris",{count:0,x:new Float32Array(li),y:new Float32Array(li),mat:new Uint8Array(li)});m(this,"gain",1);m(this,"idle",!1);m(this,"rnd",2654435769);this.w=e,this.h=t;const n=this.n=e*t;this.phys=new Uint8Array(n*4),this.phys32=new Uint32Array(this.phys.buffer);for(let i=0;i<n;i++)this.phys32[i]=No;this.flow=new Uint8Array(n*4),this.ux=new Float32Array(n),this.uy=new Float32Array(n),this.vx=new Float32Array(n),this.vy=new Float32Array(n),this.dmg=new Float32Array(n),this.energy=new Float32Array(n),this.tFast=new Float32Array(n),this.tSlow=new Float32Array(n),this.front=new Float32Array(n),this.heal=new Float32Array(n),this.melt=new Float32Array(n),this.scratch=new Float32Array(n)}rand(){let e=this.rnd;return e^=e<<13,e^=e>>>17,e^=e<<5,this.rnd=e>>>0,this.rnd/4294967296}reset(e){this.ux.fill(0),this.uy.fill(0),this.vx.fill(0),this.vy.fill(0),this.dmg.fill(0),this.front.fill(0),this.heal.fill(0),this.melt.fill(0),this.walkers.length=0,this.acc=0;const t=e.temp,n=e.energy,i=e.type;for(let o=0;o<this.n;o++)this.tFast[o]=this.tSlow[o]=t[o],this.energy[o]=i[o]===y.MESH||i[o]===y.REPLICATOR?n[o]/255:0;this.settled=!1}update(e,t,n,i,o){i&&this.reset(e);const a=this.n,r=this.w,c=this.h,l=t.presence,h=t.visMat,f=this.ux,u=this.uy,d=this.vx,v=this.vy,g=Math.min(Math.max(n,0),100)/1e3,p=this.gain;this.debris.count=0;const x=t.events;if(!i){const V=Math.min(x.count,220);for(let j=0;j<V;j++){const $=x.count<=V?j:Math.floor(j*x.count/V),G=x.x[$],ee=x.y[$],W=x.mat[$],se=St[W]??Nn,J=x.kind[$]===Mi,oe=(J?se.burst:-se.pull)*p;if(oe!==0)for(let me=-2;me<=2;me++)for(let Ee=-2;Ee<=2;Ee++){if(!Ee&&!me)continue;const De=G+Ee,Se=ee+me;if(De<1||Se<1||De>=r-1||Se>=c-1)continue;const we=Math.hypot(Ee,me);if(we>2.3)continue;const Te=Se*r+De,Ae=oe/we*(1-we/3);d[Te]+=Ee/we*Ae,v[Te]+=me/we*Ae}const fe=ee*r+G;J?(se.crack>0&&this.walkers.length<sn&&this.rand()<(W===y.CRYSTAL?.35:.2)&&this.startCrack(G,ee,W),this.dmg[fe]=Math.max(this.dmg[fe],.8)):x.kind[$]===Pn&&(this.heal[fe]=1)}}this.stepCracks(t);const b=e.temp,A=e.energy,_=e.type,R=g*2,w=1-Math.exp(-R/.12),S=1-Math.exp(-R/.9),k=1-Math.exp(-R/.25),E=1-Math.exp(-R/.35),T=Math.exp(-R/2.4),L=Math.exp(-R/1.6),U=Math.exp(-R/.8),N=Math.exp(-R/.7),P=R*1.6,q=this.energy,M=this.scratch,C=this.tFast,B=this.tSlow,Z=this.front,F=this.melt,K=this.dmg,Y=this.heal;let Q=0;this.parity^=1;for(let V=this.parity;V<c;V+=2){const j=(V+1)*r;for(let $=V*r;$<j;$++){const G=b[$],ee=C[$]+=(G-C[$])*w,W=B[$]+=(G-B[$])*S,se=(ee-W)*6;Z[$]=se>0?se>1?1:se:0;const J=_[$],oe=J===y.MESH||J===y.REPLICATOR?A[$]*(1/255):0;q[$]+=(oe-q[$])*k;const fe=h[$];let me=0;if(G>.5&&(fe===y.CRYSTAL||fe===y.MESH||fe===y.REPLICATOR||fe===y.FEED)){const we=G>=.8?1:(G-.5)*3.3333333333333335;me=we*we*(3-2*we)*l[$]}const Ee=F[$];if(me!==0||Ee!==0){const we=Ee+(me-Ee)*E;F[$]=we<.004?0:we}let De=K[$];De>0&&(De*=fe===y.CRYSTAL?T:fe===y.MESH?L:U,De-=Y[$]*P,K[$]=De<.01?0:De,Q++);const Se=Y[$];Se!==0&&(Y[$]=Se<.01?0:Se*N)}}for(let V=1;V<c-1;V++){let j=V*r+1;for(let $=1;$<r-1;$++,j++){if(l[j]<.3){M[j]=q[j]*.9;continue}const G=q[j-1]+q[j+1]+q[j-r]+q[j+r]-4*q[j];M[j]=q[j]+G*.12}}for(let V=1;V<c-1;V++)for(let j=1,$=V*r+1;j<r-1;j++,$++)q[$]=M[$];const ne=e.params.gx,te=e.params.gy;this.acc=Math.min(this.acc+g,zt*2);let ie=0,Ce=0;o.on&&this.lastTouch.on&&(ie=o.x-this.lastTouch.x,Ce=o.y-this.lastTouch.y),this.lastTouch.on=o.on,this.lastTouch.x=o.x,this.lastTouch.y=o.y;let ke=0;for(;this.acc>=zt;){if(this.acc-=zt,o.on){const ee=o.x,W=o.y,se=4.5,J=Math.max(1,Math.floor(ee-se)),oe=Math.min(r-2,Math.ceil(ee+se)),fe=Math.max(1,Math.floor(W-se)),me=Math.min(c-2,Math.ceil(W+se));for(let Ee=fe;Ee<=me;Ee++)for(let De=J;De<=oe;De++){const Se=De+.5-ee,we=Ee+.5-W,Te=Math.hypot(Se,we);if(Te>se)continue;const Ae=Ee*r+De;if(l[Ae]<.1)continue;const be=1-Te/se,Xe=150*be*p*zt;Te>.3&&(d[Ae]+=Se/Te*Xe,v[Ae]+=we/Te*Xe),d[Ae]+=ie*7*be*p,v[Ae]+=Ce*7*be*p}ie=Ce=0}const V=30*p,j=this.melt,$=this.dmg,G=te*r+ne;for(let ee=1;ee<c-1;ee++){let W=ee*r+1;for(let se=1;se<r-1;se++,W++){const J=l[W],oe=h[W];if(J<.05||oe===0){if(f[W]!==0||u[W]!==0){const mt=f[W]*.7,Tt=u[W]*.7;f[W]=mt<.002&&mt>-.002?0:mt,u[W]=Tt<.002&&Tt>-.002?0:Tt,d[W]=0,v[W]=0}continue}const fe=j[W],me=Ga[oe]*(1-.8*fe),Ee=f[W],De=u[W];let Se=0,we=0,Te=0;l[W-1]>.05&&(Se+=f[W-1],we+=u[W-1],Te++),l[W+1]>.05&&(Se+=f[W+1],we+=u[W+1],Te++),l[W-r]>.05&&(Se+=f[W-r],we+=u[W-r],Te++),l[W+r]>.05&&(Se+=f[W+r],we+=u[W+r],Te++);const Ae=Wa[oe]*(1-.5*fe)*(1-.7*$[W]);let be=-me*Ee+Ae*(Se-Te*Ee)-(b[W+1]-b[W-1])*V,Xe=-me*De+Ae*(we-Te*De)-(b[W+r]-b[W-r])*V;const lt=(Ya[oe]+40*fe)*J*p;if(lt>0){const mt=l[W+G]>.3?lt*.35:lt;be+=ne*mt,Xe+=te*mt}const ct=Xa[oe],Et=(d[W]+be*zt)*ct,Wt=(v[W]+Xe*zt)*ct;d[W]=Et,v[W]=Wt}}for(let ee=0;ee<a;ee++){const W=d[ee],se=v[ee];if(W===0&&se===0){(f[ee]!==0||u[ee]!==0)&&ke++;continue}let J=f[ee]+W*zt,oe=u[ee]+se*zt;J=J>Ot?Ot:J<-Ot?-Ot:J,oe=oe>Ot?Ot:oe<-Ot?-Ot:oe,J<.002&&J>-.002&&W<.05&&W>-.05&&(J=0,d[ee]=0),oe<.002&&oe>-.002&&se<.05&&se>-.05&&(oe=0,v[ee]=0),f[ee]=J,u[ee]=oe,(J!==0||oe!==0)&&ke++}}const Fe=this.phys32,Oe=this.flow,Pe=this.dmg,ce=this.front,O=this.heal,z=this.melt,ae=Q>0||this.walkers.length>0;let H=Q+this.walkers.length+ke;for(let V=0;V<c;V++){const j=V===0||V===c-1;for(let $=0,G=V*r;$<r;$++,G++){const ee=f[G],W=u[G];let se=0;if(!j&&$>0&&$<r-1&&l[G]>.05){const Se=(f[G+1]-f[G-1])*.5,we=(u[G+r]-u[G-r])*.5,Te=(f[G+r]-f[G-r]+u[G+1]-u[G-1])*.25,Ae=Se*Se+we*we+2*Te*Te;if(Ae>1e-6&&(se=Math.sqrt(Ae)*4*ja[h[G]]),ae){let be=Pe[G-1];const Xe=Pe[G+1],lt=Pe[G-r],ct=Pe[G+r];Xe>be&&(be=Xe),lt>be&&(be=lt),ct>be&&(be=ct),se+=be*.45}se>1&&(se=1)}const J=Pe[G];ee===0&&W===0&&se===0&&J===0?Fe[G]=No:Fe[G]=128.5+ee*98&255|(128.5+W*98&255)<<8|(se*255+.5&255)<<16|(J*255+.5&255)<<24;const oe=G*4,fe=q[G];Oe[oe]=fe<=0?0:fe>=1?255:fe*255|0;const me=ce[G],Ee=O[G],De=z[G];Oe[oe+1]=me*255|0,Oe[oe+2]=Ee*255|0,Oe[oe+3]=De*255|0,(me>.02||Ee>0||De>.02)&&H++}}this.idle=this.settled&&H===0,this.settled=H===0}startCrack(e,t,n){const i=St[n];let o;n===y.CRYSTAL?o=Math.floor(this.rand()*6)*(Math.PI/3)+(this.rand()-.5)*.25:o=Math.floor(this.rand()*4)*(Math.PI/2);const a=i.crack*(.5+this.rand());this.walkers.push({x:e+.5,y:t+.5,dx:Math.cos(o),dy:Math.sin(o),mat:n,life:a,branch:n===y.CRYSTAL?2:0,grace:4}),this.walkers.length<sn&&this.walkers.push({x:e+.5,y:t+.5,dx:-Math.cos(o),dy:-Math.sin(o),mat:n,life:a*.7,branch:0,grace:4})}stepCracks(e){const t=this.w,n=this.h,i=e.presence,o=e.visMat,a=this.walkers,r=2;for(let c=a.length-1;c>=0;c--){const l=a[c];let h=!0;for(let f=0;f<r&&h;f++){l.x+=l.dx,l.y+=l.dy;const u=(this.rand()-.5)*(l.mat===y.CRYSTAL?.12:.05),d=l.dx-l.dy*u,v=l.dy+l.dx*u,g=Math.hypot(d,v);l.dx=d/g,l.dy=v/g;const p=l.x|0,x=l.y|0;if(p<1||x<1||p>=t-1||x>=n-1){h=!1;break}const b=x*t+p;if(o[b]!==l.mat||i[b]<.3){if(l.grace>0){l.grace--,this.dmg[b]=Math.max(this.dmg[b],.9);continue}h=!1;break}l.grace=2,this.dmg[b]=1;const A=-l.dy,_=l.dx,R=(l.mat===y.CRYSTAL?14:9)*this.gain;for(let S=-1;S<=1;S+=2)for(let k=1;k<=2;k++){const E=Math.round(l.x+A*S*k-.5),T=Math.round(l.y+_*S*k-.5);if(E<1||T<1||E>=t-1||T>=n-1)continue;const L=T*t+E;this.vx[L]+=A*S*R/k,this.vy[L]+=_*S*R/k}const w=this.debris;if(w.count<li&&this.rand()<.22){const S=w.count++;w.x[S]=l.x,w.y[S]=l.y,w.mat[S]=l.mat}if(--l.life<=0){h=!1;break}if(l.branch>0&&this.rand()<.12&&a.length<sn){l.branch--;const S=(this.rand()<.5?1:-1)*(Math.PI/3),k=Math.cos(S),E=Math.sin(S);a.push({x:l.x,y:l.y,dx:l.dx*k-l.dy*E,dy:l.dx*E+l.dy*k,mat:l.mat,life:l.life*.6,branch:0,grace:0})}}h||(a[c]=a[a.length-1],a.pop())}}}const wc=()=>`${Ve}
uniform sampler2D u_cacheA;
uniform sampler2D u_occ;
uniform vec4 u_cacheRect;
uniform vec4 u_rectC; // this target's own rectangle on the grid (it can be coarser than the heights it reads)
uniform vec2 u_grid;
uniform vec3 u_lightDir;
uniform float u_maxDepth;
in vec2 v_uv;
out vec4 o;
vec2 g2uv(vec2 g) { return (g - u_cacheRect.xy) / (u_cacheRect.zw - u_cacheRect.xy); }
float hAt(vec2 g) { return textureLod(u_cacheA, g2uv(g), 0.0).r; }
void main() {
  vec2 g = mix(u_rectC.xy, u_rectC.zw, v_uv);
  vec4 A = textureLod(u_cacheA, g2uv(g), 0.0);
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
}`,Ec=`
#if defined(V10_MICRO) || defined(V10_AO)
uniform sampler2D u_cacheC;
uniform vec4 u_uvC10; // from the heights' texture coordinates to this target's (scale, offset)
#endif
#ifdef V10_AO
vec3 g_bent10 = vec3(0.0); // open direction at the shaded point (zero: not set)
// light that bounces between the walls of a bright crevice (Jimenez and others 2016), so pale matter does not go grey
vec3 aoTint10(float ao, vec3 alb) {
  vec3 a = 2.0404 * alb - 0.3324, b = -4.7951 * alb + 0.6417, c = 2.7552 * alb + 0.6903;
  return max(vec3(ao), ((ao * a + b) * ao + c) * ao);
}
#endif
`,X={sky:1,skyEnv:2,skyGlow:4,terrain:8,ground:16,rain:32,snow:64,veg:128,clouds:256,shadows:512,detail:1024},Ct=[{id:"clear",name:"Clear afternoon",zenith:[.09,.2,.5],horizon:[.55,.63,.72],ground:[.075,.08,.055],falloff:9,mieG:.78,mie:.9,haze:.2,sun:40},{id:"deep",name:"Deep atmosphere",zenith:[.012,.035,.11],horizon:[.3,.22,.17],ground:[.028,.026,.026],falloff:22,mieG:.86,mie:1.4,haze:.1,sun:30}],Un=`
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
`,qi=`
uniform vec3 u_sun9;   // direction toward the sun (the key light)
uniform vec4 u_skyA9;  // zenith rgb, horizon falloff
uniform vec4 u_skyB9;  // horizon rgb, aureole strength
uniform vec4 u_skyC9;  // ground rgb, haze
uniform vec4 u_sunA9;  // sun colour rgb, aureole asymmetry
uniform vec4 u_fx9;    // sky strength, sun disc, terrain detail on, sky skip where land covers (v9.9; 0 only in tests)
uniform vec4 u_cl9;    // v9.5 clouds: time (s), coverage 0..1, storm darkening 0..1, wind 0..1
`;function Uo(s){if(!s)return"";let e=`#define V9 1
`;for(const[t,n]of Object.entries(X))s&n&&(e+=`#define V9_${t.toUpperCase()} 1
`);return e}function Tc(s,e,t,n=0,i=0){const o=Math.min(1,Math.max(0,n)),a=u=>u[0]*.3+u[1]*.6+u[2]*.1,r=(u,d)=>{const v=a(u)*d;return[u[0]+(v-u[0])*o*.85,u[1]+(v-u[1])*o*.85,u[2]+(v-u[2])*o*.85]},c=r(s.zenith,1.6-.9*o),l=r(s.horizon,.75),h=r(s.ground,.8),f=1-.6*o;if(i>0){const u=a(l)*.025;for(let d=0;d<3;d++)c[d]+=(a(s.zenith)*(d===2?.09:.05)-c[d])*i,l[d]+=(u-l[d])*i}return{sun:new Float32Array(e),A:new Float32Array([...c,s.falloff*(1-.5*o)]),B:new Float32Array([...l,s.mie*(1-.7*o)*(1-i)]),C:new Float32Array([...h,Math.min(1,s.haze+.6*o)*(1-i)]),S:new Float32Array([t[0]*f,t[1]*f,t[2]*f,s.mieG])}}const Ac=`#version 300 es
precision highp float;
${qi}
uniform int u_face;
uniform float u_size;
out vec4 o;
${Un}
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
}`,Oi=`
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
`,Ka=`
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
`,Bn=`
const float TAU9 = 6.2831853;
const float RIDGE9_REPEAT = 8.0;
float hash9(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn9(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash9(i), hash9(i + vec2(1, 0)), u.x), mix(hash9(i + vec2(0, 1)), hash9(i + vec2(1, 1)), u.x), u.y);
}
#ifdef V9_SHADOWS
${Ka}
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
`,Rc=s=>Mc.replace("__KIND__",String(s)),Mc=`#version 300 es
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
}`,Qa=960,Bo=Ac.replace("__TERRAIN__",Oi+`const float TERRAIN9_EYE = ${Qa.toFixed(1)};
`+Bn),ci={groundY:-1e3,tile:2400,haze:5200},$t=[{id:"highlands",name:"Highlands",low:[.1,.085,.06],mid:[.13,.125,.12],high:[.07,.09,.05],slope:3,snowLine:9,strata:0,height:1,snowCap:0,fracture:.35,haze:1.1,air:[.62,.68,.75],airAmt:.55,strataK:0,erosion:.5},{id:"alpine",name:"Alpine",low:[.085,.1,.125],mid:[.14,.155,.18],high:[.12,.15,.2],slope:3.6,snowLine:.7,strata:3,height:1.13,snowCap:.51,fracture:.6,haze:.6,air:[.6,.72,.92],airAmt:.65,strataK:.3,erosion:.8},{id:"dunes",name:"Dunes",low:[.3,.2,.09],mid:[.36,.25,.11],high:[.4,.3,.14],slope:2.4,snowLine:9,strata:0,height:.7,snowCap:0,fracture:.05,haze:1.3,air:[.95,.76,.45],airAmt:.6,strataK:0,erosion:0},{id:"mesas",name:"Mesas",low:[.26,.11,.055],mid:[.2,.085,.045],high:[.32,.16,.07],slope:3,snowLine:9,strata:6,height:1,snowCap:0,fracture:.3,haze:1,air:[.95,.6,.4],airAmt:.5,strataK:1,erosion:.6},{id:"volcanic",name:"Volcanic",low:[.025,.023,.022],mid:[.05,.046,.043],high:[.09,.05,.035],slope:3.4,snowLine:9,strata:4,height:1,snowCap:0,fracture:.55,haze:1.2,air:[.72,.6,.54],airAmt:.28,lava:1,vacuum:0,strataK:.35,erosion:.4},{id:"tundra",name:"Tundra",low:[.07,.062,.05],mid:[.095,.092,.088],high:[.075,.085,.06],slope:2,snowLine:.53,strata:0,height:.6,near:.9,snowCap:.35,fracture:.3,haze:1,air:[.7,.78,.92],airAmt:.55,lava:0,vacuum:0,strataK:0,erosion:.3},{id:"grasslands",name:"Grasslands",low:[.06,.08,.03],mid:[.1,.105,.05],high:[.09,.11,.04],slope:2.2,snowLine:9,strata:0,height:.75,near:.8,snowCap:0,fracture:.15,haze:.9,air:[.65,.72,.85],airAmt:.45,lava:0,vacuum:0,strataK:0,erosion:.2},{id:"canyons",name:"Canyons",low:[.15,.115,.075],mid:[.34,.2,.125],high:[.42,.31,.205],slope:3.2,snowLine:9,strata:8,height:1,snowCap:0,fracture:.3,haze:1,air:[.9,.72,.58],airAmt:.45,lava:0,vacuum:0,strataK:1,erosion:.8},{id:"lunar",name:"Lunar",low:[.2,.195,.19],mid:[.26,.255,.25],high:[.3,.3,.3],slope:3,snowLine:9,strata:0,height:.7,near:.9,snowCap:0,fracture:.2,haze:.08,air:[.5,.5,.5],airAmt:0,lava:0,vacuum:1,strataK:0,erosion:0}],Ve=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,Rs=`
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
#ifdef V10_LEAN
float fhash(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
#else
float fhash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
#endif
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
#ifdef V10_LEAN
// v10.10: the pebbles come from a baked, repeating table (grain10Table in renderer.ts: dome, slope, radius; 8 texels a pebble, 64
// pebbles across) in one filtered read. Worked out here they took 18 sines of large numbers per pixel of feed, here and again in
// the surface cache: the pattern that cost living matter at least 11.8 ms a frame on the owner's phone (v8 finding 42). Its
// smaller copies also keep small pebbles from turning into noise when there are few pixels.
uniform sampler2D u_grain10;
float g_lod10 = 0.6; // set per pixel by the surface shader; this is the surface cache's own
vec3 grainDetail(vec2 g, float k) {
  vec4 T = textureLod(u_grain10, (g * 1.27 + vec2(0.0, 0.37)) / 64.0, g_lod10);
  float amp = k * (0.55 + T.a) * u_iso.z;
  return vec3(amp * T.r - k * 0.45 * u_iso.z, T.gb * amp);
}
#else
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
#endif

#if defined(V10_LEAN) && defined(CELL8) && defined(CACHE_PASS)
uniform highp sampler2D u_cell8;
#endif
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
#if defined(V10_LEAN) && defined(CELL8) && defined(CACHE_PASS)
        vec2 pt = o2 + 0.25 + 0.5 * texelFetch(u_cell8, clamp(ivec2(ci + o2) + 16, ivec2(0), textureSize(u_cell8, 0) - 1), 0).rg; // the same numbers, from v8's table
#else
        vec2 pt = o2 + 0.25 + 0.5 * vec2(fract(sin(dot(ci + o2, vec2(41.3, 289.1))) * 43758.5), fract(sin(dot(ci + o2, vec2(17.7, 93.9))) * 24634.6));
#endif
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
`,zi=`
const float PI = 3.14159265;
uniform vec3 u_eye;
uniform vec3 u_lightDir;   // world, toward the light
uniform vec3 u_lightCol;
uniform float u_detail;
uniform int u_shadowSteps;

float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
#ifdef V10_LEAN
// v10.10: the same noise with its lattice in a small table: one read in place of four hashes (each period shifts sideways, so
// the repeat is not seen)
uniform sampler2D u_noise10;
float vnoise(vec2 p) {
  vec2 i = floor(p), f = p - i;
  vec2 u = f * f * (3.0 - 2.0 * f);
  i.x += 37.0 * floor(i.y / 256.0);
  return textureLod(u_noise10, (i + u + 0.5) / 256.0, 0.0).r;
}
#else
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
}
#endif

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
${Ec}
#endif
#ifdef V10_PBR
${dc}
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
`,ts=`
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
`,kc=`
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
`,Io=`${Ve}
uniform vec3 u_lightCol;
uniform mat3 u_key8;
uniform mat3 u_rim8;
uniform vec4 u_fx8;
uniform int u_face;
uniform float u_rough;
uniform float u_size;
out vec4 o;
#ifdef V9_SKYENV
${qi}
${Un}
#ifdef V9_TERRAIN
${Oi}
const float TERRAIN9_EYE = ${Qa.toFixed(1)};
${Bn}
#endif
#endif
${kc}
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
}`,Za=`${Ve}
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
}`,Sc=Za.replace("out vec4 o;",`uniform sampler2D u_attr;
uniform vec2 u_cells;
out vec4 o;`).replace("  o = vec4((cc * cw)",`  if (cw.a > 0.01) {
    float st = 0.0, sm = 1e-3;
    for (int k = 0; k < 8; k++) {
      float an = (float(k) + 0.3) * 0.785398, R = (k & 1) == 0 ? 3.0 : 6.5;
      int m = int(texelFetch(u_attr, clamp(ivec2(uv * u_cells + R * vec2(cos(an), sin(an))), ivec2(0), ivec2(u_cells) - 1), 0).r * 255.0 + 0.5);
      if (m == 1) { st += 1.0; sm += 1.0; } else if (m == 2 || m == 6) sm += 1.0;
    }
    cc[3] = mix(cc[3], vec4(0.3, 0.32, 0.35, 0.0), st / sm);
  }
  o = vec4((cc * cw)`),Lc=`${Ve}
out vec4 o;
void main() {
  vec2 c = vec2(ivec2(gl_FragCoord.xy) - 16);
  o = vec4(fract(sin(dot(c, vec2(41.3, 289.1))) * 43758.5), fract(sin(dot(c, vec2(17.7, 93.9))) * 24634.6), 0.0, 1.0);
}`,qo=`${Ve}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,Ja=`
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
`,Fc=`
float shellAt(vec2 g) {
  g = wp(g);
  float c = textureLod(u_cls, g / u_grid, 1.1).r;
  float s = smoothstep(0.18, 0.62, c);
  float breathe = 1.0 + 0.05 * sin(u_time * 1.6 + g.x * 0.37 + g.y * 0.23);
  return u_shell * s * (0.55 + 0.45 * s) * breathe * inside(g);
}
`;function Dc(s){return`${Ve}#define STYLE ${s}
#define CACHE_PASS 1
${Rs}
${Ja}
#define heightLin shadowH
${zi}
#undef heightLin
${Fc}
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
#if defined(V10_LEAN) && defined(V10_AO) && defined(V10_MICRO)
  // v10.10: the light pass finds shadow and occlusion from the finished heights; these older ones are only needed as far as its
  // strengths are turned down
  float ao = u_fx10a.y < 1.0 ? fieldAO(g, h) : 1.0;
  float sh = u_fx10a.x < 1.0 && u_shadowSteps > 0 ? softShadow(vec3(g, h + 0.06)) : 1.0;
#else
  float ao = fieldAO(g, h);
  float sh = u_shadowSteps > 0 ? softShadow(vec3(g, h + 0.06)) : 1.0;
#endif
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
}`}const Cc=`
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
`,Si="defined(V10_LEAN) && defined(V10_PBR) && defined(CACHE) && STYLE != 1",Vi=`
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
`;function Pc(s,e){return`${Ve}#define STYLE ${s}
${e?"#define CACHE 1":""}
${Rs}
${Vi}
uniform mat4 u_viewProj;
layout(location = 0) in vec2 a_g;
out vec2 v_g;
#if ${Si}
${vc}
#endif
void main() {
  v_g = a_g;
#if ${Si}
  plate10(a_g);
#endif
#ifdef CACHE
  float h = textureLod(u_cacheA, cacheUV(a_g), 0.0).r;
#else
  float h = heightAt(a_g);
#endif
  gl_Position = u_viewProj * vec4(a_g.x, -a_g.y, h, 1.0);
}`}function Nc(s,e,t){return`${Ve}#define STYLE ${s}
${e?"#define DIRECT 1":""}
${t?"#define CACHE 1":""}
${Rs}
${Vi}
${Ja}
#define heightLin shadowH
${zi}
#undef heightLin
${ts}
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
#if ${Si}
in vec3 v_pD; in vec3 v_pS; in vec3 v_pA;
#endif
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
#ifdef V10_LEAN
// v10.10: the glow of hot matter fades beside the board, for the same reason as the bounce light in plateColor
#define GLOW10(q) exp(-0.55 * length(max(max(-(q), (q) - u_grid), 0.0)))
#else
#define GLOW10(q) 1.0
#endif
#if defined(V10) && defined(CACHE)
${Cc}
#endif
#if defined(CACHE) && (defined(V10_MICRO) || defined(V10_AO))
float g_crease10 = 0.0;
void readLight10(vec2 uv, inout float sh, inout float ao) {
  vec4 C = cacheB(u_cacheC, uv * u_uvC10.xy + u_uvC10.zw);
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
#if ${Si}
  float a10 = u_plate.z * u_plate.z;
#ifdef V10_AO
  vec3 Nb10 = dot(g_bent10, g_bent10) > 0.0 ? normalize(mix(vec3(0.0, 0.0, 1.0), g_bent10, u_fx10a.y * 0.8)) : vec3(0.0, 0.0, 1.0);
  float cone10 = sqrt(max(1.0 - ao, 0.0));
  float so10 = mix(1.0, smoothstep(cone10 - 0.25 - a10, cone10 + 0.25 + a10, dot(vec3(-V.x, -V.y, V.z), Nb10)), smoothstep(0.98, 0.7, ao)) * mix(1.0, ao, sqrt(a10));
  vec3 col = v_pD * sh + v_pS * mix(0.6, 1.0, sh) * so10 + v_pA * aoTint10(ao, vec3(u_plate.x));
#else
  float so10 = clamp(pow(max(V.z, 1e-3) + ao, exp2(-16.0 * a10 - 1.0)) - 1.0 + ao, 0.0, 1.0);
  vec3 col = v_pD * sh + v_pS * mix(0.6, 1.0, sh) * so10 + v_pA * ao;
#endif
  col *= (0.92 + br * 0.16) * u_plate.w;
#else
  float rough = clamp(u_plate.z + (br - 0.5) * 0.1, 0.05, 1.0);

  vec3 alb = vec3(u_plate.x) * (0.92 + br * 0.16);
  vec3 col = pbr(vec3(0.0, 0.0, 1.0), V, alb, u_plate.y, rough, sh, ao) * u_plate.w;
#endif
#ifdef V8_BOUNCE
  if (u_fx8b.w > 0.0) { // uniform branch: skipped as a whole at strength 0 or while shedding
    // v8 bounce light: the key light falling on nearby matter reflects onto the plate in that matter's colour.
    // v8.2: the view-independent part (class colour x nearby coverage x falloff under the matter's own footprint)
    // is baked once per field change into u_bounce8 (BOUNCE8_BAKE_FS), so a plate sample costs one fetch.
    // textureLod, not texture: plateColor is also called inside per-pixel branches (no implicit derivatives there).
#ifdef V10_LEAN
    // v10.10: beside the board the light fades within a few cells (the baked texture ends there; reading past its edge drew
    // straight bands of its last colour across the frame)
    col += textureLod(u_bounce8, g / u_grid, 0.0).rgb * u_lightCol * 0.45 * u_fx8b.w * mix(0.7, 1.0, sh) * exp(-far * 0.9);
#else
    col += textureLod(u_bounce8, g / u_grid, 0.0).rgb * u_lightCol * 0.45 * u_fx8b.w * mix(0.7, 1.0, sh);
#endif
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
#if defined(V10_PBR) && defined(V10_LEAN)
  // v10.10: steel walls as one material. Each panel mirrored a different patch of the studio, so panels ended up blown white or
  // navy, worse the fewer the pixels; their contrast is drawn in around mid grey and most of the borrowed blue taken out
  if (wWall > 0.0) {
    float lw = max(dot(m, vec3(0.3, 0.59, 0.11)), 1e-4), l2 = 0.2 * pow(lw / 0.2, 0.55);
    m = mix(m, mix(m * (l2 / lw), vec3(0.97, 1.0, 1.04) * l2, 0.75), wWall);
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
#ifdef V10_LEAN
  { vec2 gx = dFdx(gp), gy = dFdy(gp); g_lod10 = 0.5 * log2(max(dot(gx, gx), dot(gy, gy)) * 103.2 + 1e-6) - 0.7; } // pebble table: texels per pixel, kept a little crisp
#endif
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
#if defined(V10_LEAN) && defined(V10_AO)
    // only the height is needed here (flat ground: no curvature to smooth); occlusion comes from the light target below
    vec4 CA0 = textureLod(u_cacheA, cuv0, 0.0);
    float h0 = CA0.r, sh0 = CA0.a, ao0 = u_fx10a.y < 1.0 ? textureLod(u_cacheB, cuv0, 0.0).r : 1.0;
#else
    vec4 CA0 = cacheB(u_cacheA, cuv0);
    float h0 = CA0.r, sh0 = CA0.a, ao0 = texture(u_cacheB, cuv0).r;
#endif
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
    pc += vec3(1.0, 0.38, 0.1) * fieldLin(g, 3.2).b * 0.3 * GLOW10(gp);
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
#ifdef V10_LEAN
  // under solid matter the plate is not seen, so it is not shaded (v7 kept it to stay bit-exact)
  vec3 plate = mw < 0.999 ? plateColor(gp, V, sh, ao) : vec3(0.0);
#else
  vec3 plate = plateColor(gp, V, sh, ao);
#endif
  plate += vec3(1.0, 0.38, 0.1) * glowL * 0.3 * GLOW10(gp);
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
}`}const Uc=`${Ve}#define STYLE 3
${Rs}
${Vi}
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
}`,Bc=`${Ve}#define STYLE 3
${Rs}
${Vi}
${zi}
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
}`,Ic=`
uniform sampler2D u_occ;
float shadowH(vec2 g, float lod) {
  float o = textureLod(u_occ, g / u_grid, lod).r;
  return max(heightLin(g, lod), smoothstep(0.15, 0.7, o) * 1.15 * inside(g));
}
#define heightLin shadowH
${zi}
#undef heightLin
`,qc=`${Ve}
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
}`,Oc=`${Ve}
${Rs}
${Ic}
${ts}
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
}`,Oo=`${Ve}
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
}`,zc=`${Ve}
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
}`,Vc=`${Ve}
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
${ts}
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
}`,Hc=`${Ve}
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
}`,vt=`${Ve}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,zo=`${Ve}
uniform int u_style;
uniform int u_direct;
in vec2 v_uv;
#ifdef V9_SKY
${qi}
uniform samplerCube u_sky9;
uniform vec3 u_eye9;
in vec4 v_far9;
#endif
#if (defined(V9_TERRAIN) || defined(V9_CLOUDS)) && defined(V9_SKY)
${Un}
#endif
#if defined(V9_TERRAIN) && defined(V9_SKY)
${Oi}
${Bn}
#endif
out vec4 o;
${ts}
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
}`,$c=`${Ve}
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
}`,Gc=`${Ve}
uniform sampler2D u_src;
uniform vec2 u_dir;
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = texture(u_src, v_uv).rgb * 0.227;
  c += (texture(u_src, v_uv + u_dir * 1.385).rgb + texture(u_src, v_uv - u_dir * 1.385).rgb) * 0.316;
  c += (texture(u_src, v_uv + u_dir * 3.231).rgb + texture(u_src, v_uv - u_dir * 3.231).rgb) * 0.07;
  o = vec4(c, 1.0);
}`,Vo=`${Ve}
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
${ts}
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
}`,Wc=`#version 300 es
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
}`,Xc=`#version 300 es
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
}`,Ho=[{grass:[.06,.075,.03],tip:[.13,.14,.06],alt:[.085,.055,.065],rock:[.08,.078,.075],density:1,rocks:.06,alt_:.3,height:24,maxH:.9,maxSlope:.75},{grass:[.05,.07,.045],tip:[.1,.12,.08],alt:[.12,.12,.1],rock:[.13,.14,.155],density:.55,rocks:.35,alt_:.2,height:12,maxH:.66,maxSlope:.8},{grass:[.2,.15,.07],tip:[.32,.26,.14],alt:[.16,.12,.07],rock:[.12,.08,.05],density:.2,rocks:.25,alt_:.4,height:18,maxH:.55,maxSlope:.7},{grass:[.07,.08,.05],tip:[.13,.14,.09],alt:[.14,.07,.04],rock:[.22,.09,.05],density:.45,rocks:.3,alt_:.35,height:20,maxH:.95,maxSlope:.8},{grass:[.04,.06,.03],tip:[.07,.1,.05],alt:[.05,.05,.045],rock:[.035,.033,.032],density:.35,rocks:.85,alt_:.2,height:10,maxH:.6,maxSlope:.7},{grass:[.06,.07,.045],tip:[.1,.1,.07],alt:[.1,.08,.05],rock:[.1,.1,.1],density:.6,rocks:.3,alt_:.35,height:7,maxH:.6,maxSlope:.75},{grass:[.07,.1,.035],tip:[.22,.24,.09],alt:[.24,.19,.03],rock:[.09,.088,.085],density:1,rocks:.02,alt_:.12,height:32,maxH:1,maxSlope:.7},{grass:[.07,.08,.05],tip:[.12,.13,.08],alt:[.13,.08,.05],rock:[.2,.09,.05],density:.3,rocks:.45,alt_:.3,height:16,maxH:.95,maxSlope:.8},{grass:[.1,.1,.1],tip:[.12,.12,.12],alt:[.1,.1,.1],rock:[.2,.2,.2],density:.4,rocks:1,alt_:0,height:10,maxH:1,maxSlope:.6}],$o=`#version 300 es
precision highp float;
${qi}
${Oi}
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
${Ka}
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
}`,er=`#version 300 es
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
}`,Yc=er.replace("float h1(float n) { return fract(sin(n * 12.9898) * 43758.5453); }",`float h1(float n) { n = fract(n * 0.1031); n *= n + 33.33; n *= n + n; return fract(n); }
vec4 h4(float n) { vec4 p = fract(vec4(n) * vec4(0.1031, 0.1030, 0.0973, 0.1099)); p += dot(p, p.wzxy + 33.33); return fract((p.xxyz + p.yzzw) * p.zywx); }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }`).replace("float hgt = 0.55 + 0.45 * h1(s);","vec4 r = h4(s); float hgt = 0.55 + 0.45 * r.x;").replace("h1(s + 1.0)","r.y").replace("h1(s + 2.0)","r.z").replace("h1(s + 3.0)","r.w").replaceAll("h1(v_seed * 3.7 + floor(gl_FragCoord.x) * 0.13 + floor(gl_FragCoord.y) * 0.71)","ign(gl_FragCoord.xy)"),xn=4096,jc=s=>{const e=Math.imul(s,747796405)+2891336453>>>0,t=Math.imul(e>>>(e>>>28)+4^e,277803737)>>>0;return(t>>>22^t)>>>0},Ht=s=>(jc(Math.trunc(s)+65536>>>0)>>>8)/16777216,ys=(s,e)=>s-e*Math.floor(s/e),Go=s=>s-Math.floor(s),_s=(s,e,t)=>s<e?e:s>t?t:s,ot=(s,e,t)=>{const n=_s((t-s)/(e-s),0,1);return n*n*(3-2*n)},us=(s,e)=>{const t=Math.floor(s),n=s-t,i=n*n*(3-2*n),o=Ht(ys(t,e));return o+(Ht(ys(t+1,e))-o)*i},Kc=[.52,.16,.22,.8,.01,.29,.66,.64,.73,.58,.24,.69,.74,.12,.14,.44,.16,.62,.76,.62,.79,.93,.98,.94,.76,.96,.01,.24,.83,.24,.96,.08,.62,.18,0,.23];function ls(s,e,t,n,i,o){let a=0,r=1;for(let c=0;c<n;c++)a+=i*us(s*r*e+t,e*r),i*=o,r*=2;return a}function Qc(s,e,t){const n=t*23+3;switch(e=Go(e+Kc[s*4+t]),s){case 0:{const i=ot(.18,.9,ls(e,10-t-(t>1?1:0),n,5,.56,.42));return .12+.88*i*i*(3-2*i)*.9+.1*i}case 1:{const i=t<3?7-t:4;let o=0,a=.62,r=1;for(let h=0;h<2;h++)o+=a*(1-Math.abs(us(e*r*i+n,i*r)*2-1)),a*=.45,r*=2;let c=0;a=.5,r=4;for(let h=0;h<4;h++)c+=a*(1-Math.abs(us(e*r*i+n+7,i*r)*2-1)),a*=.5,r*=2;const l=_s(o/.9,0,1);return Math.max(0,.05+Math.pow(l,1.8)*1+(c-.45)*.26*(.35+l))*.82}case 2:{const i=10-t-(t>1?1:0),o=e*i+(us(e*3+n,3)-.5)*.8,a=Go(o),r=Math.pow(ot(0,.8,a),1.4)*(1-ot(.8,1,a));return .08+(.4+.6*Ht(ys(Math.floor(o),i)+n))*r*.85}case 3:{const i=ls(e,6-(t>0?1:0)-(t>1?1:0),n,4,.6,.45),o=.62+.3*ot(.66,.68,i);return .05+ot(.42,.52,i)*.18+ot(.52,.535,i)*(o-.18)}case 4:{const i=t<2?5:t===2?4:3;let o=.04+.08*us(e*8+n,8);const a=e*i,r=Math.floor(a);for(let c=-1;c<=1;c++){const l=r+c,h=ys(l,i),f=l+.3+.4*Ht(h+n),u=.45+.55*Ht(h+n+11),d=.35+.3*Ht(h+n+5),v=Math.abs(a-f)/d;o=Math.max(o,u*Math.pow(Math.max(1-Math.max(v,.11),0),1.7)-u*.16*(1-ot(.02,.11,v)))}return o}case 5:return .1+.6*ot(.18,.88,ls(e,6-(t>1?1:0),n,4,.62,.42));case 6:return .1+.6*ot(.18,.88,ls(e,4-(t>2?1:0),n,4,.62,.32));case 7:{const i=ls(e,5-(t>1?1:0),n,4,.6,.45),o=.74+.05*us(e*40+n,40);return _s(o-(1-ot(.41,.43,i))*.18-(1-ot(.33,.37,i))*.5,.05,1)}default:{const i=5-(t>1?1:0);let o=.1+.45*ot(.2,.85,ls(e,i,n,3,.6,.4));const a=e*i*2,r=Math.floor(a),c=ys(r,i*2);if(Ht(c+n+3)>.45){const l=Math.abs(a-r-.5)/(.3+.15*Ht(c+n));o+=.14*(1-ot(.75,1,l))*ot(.35,.7,l)-.08*(1-ot(.2,.7,l))}return _s(o,.02,1)}}}function Zc(s){const e=xn,t=new Float32Array(e*2*4),n=[.42,.6,.8,1],i=new Float64Array(e),o=new Float64Array(e),a=s!==2&&s!==3,r=c=>{const l=ys(c*e-.5,e),h=Math.floor(l),f=l-h;return i[h%e]*(1-f)+i[(h+1)%e]*f};for(let c=0;c<4;c++){for(let l=0;l<e;l++)i[l]=Qc(s,(l+.5)/e,c);if(a)for(let l=0;l<e;l++){const h=(l+.5)/e;o[l]=Math.max(i[l],(r(h+.012)+r(h-.012)+r(h+.03)+r(h-.03))*.225)}else o.set(i);for(let l=0;l<e;l++)t[l*4+c]=_s(o[l]*n[c],0,1),t[(e+l)*4+c]=_s(.5+(o[(l+48)%e]-o[(l-48+e)%e])*n[c]/(96/e)/64,0,1)}return t}const Jc=()=>`${Ve}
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
}`,eh=2.15,th=4.2,sh=`#version 300 es
precision highp float;
uniform mat4 u_viewProj;
uniform vec4 u_rect; // grid x0, y0, x1, y1
uniform float u_z;
out vec2 v_g;
out vec3 v_wp;
void main() {
  vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  v_g = mix(u_rect.xy, u_rect.zw, q);
  v_wp = vec3(v_g.x, -v_g.y, u_z);
  gl_Position = u_viewProj * vec4(v_wp, 1.0);
}`,ih=(s,e)=>`#version 300 es
precision highp float;
precision highp sampler2D;
${s?"uniform samplerCube u_env8;":""}
uniform sampler2D u_wa; // liquid, ice, steam, dome (how far inside the body, rounded)
uniform sampler2D u_wc; // thick liquid
uniform sampler2D u_wb; // flow x, flow y, damp grains, carried grains
uniform sampler2D u_rip; // slope x, slope y, height, caustic
uniform vec2 u_size;
uniform vec3 u_eye;
uniform vec3 u_lightDir;
uniform vec3 u_lightCol;
uniform float u_time;
uniform int u_steam;
uniform int u_direct;
in vec2 v_g;
in vec3 v_wp;
out vec4 o;
${e}
// quadratic-smooth lookup from four bilinear reads (cubic B-spline weights)
vec4 smoothTex(sampler2D t, vec2 g) {
  vec2 p = g - 0.5, i = floor(p), f = p - i;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0, w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0;
  vec2 w3 = f * f * f / 6.0, w2 = 1.0 - w0 - w1 - w3;
  vec2 a = w0 + w1, b = w2 + w3;
  vec2 pa = (i - 0.5 + w1 / a) / u_size, pb = (i + 1.5 + w3 / b) / u_size;
  return (texture(t, vec2(pa.x, pa.y)) * a.x + texture(t, vec2(pb.x, pa.y)) * b.x) * a.y
       + (texture(t, vec2(pa.x, pb.y)) * a.x + texture(t, vec2(pb.x, pb.y)) * b.x) * b.y;
}
vec3 env(vec3 r, float rough) {
${s?"  vec4 e = textureLod(u_env8, r, sqrt(rough) * 5.0); return e.rgb * (e.a * 8.0);":"  return mix(vec3(0.06, 0.07, 0.09), vec3(0.5, 0.56, 0.66), smoothstep(-0.2, 0.9, r.y)) * (1.0 - 0.4 * rough);"}
}
void main() {
  vec4 a = smoothTex(u_wa, v_g);
  vec3 V = normalize(u_eye - v_wp), L = u_lightDir, H = normalize(L + V);
  if (u_steam == 1) {
    if (a.b < 0.004) discard;
    vec2 q = v_g * 0.045;
    float n = texture(u_rip, q + vec2(0.0, u_time * 0.05)).z * 0.6 + texture(u_rip, q * 2.3 + vec2(0.03, u_time * 0.11)).z * 0.4;
    float k = 1.0 - exp(-a.b * 2.6 * smoothstep(0.1, 0.95, n + a.b * 0.2));
    k *= 1.0 - 0.75 * smoothstep(0.2, 0.7, a.r); // bubbles inside the water stay faint
    vec3 c = mix(vec3(0.34, 0.37, 0.42), vec3(0.95, 0.93, 0.9) * u_lightCol, 0.35 + 0.4 * n);
    k *= 0.5;
    if (u_direct == 1) c = DISPLAY(c);
    o = vec4(c * k, k);
    return;
  }
  vec4 b = smoothTex(u_wb, v_g);
  float damp = b.b * 0.5;
  float f = a.r, z = a.g, all = f + z;
  if (all < 0.12) { // only damp grains here
    if (damp < 0.01) discard;
    o = vec4(0.0, 0.0, 0.0, damp);
    return;
  }
  const float ISO = 0.33;
  float w = clamp(fwidth(all), 0.02, 0.25);
  float m = smoothstep(ISO - w, ISO + w, all);
  float ice = smoothstep(0.3, 0.55, z / max(all, 1e-3));
  // slope of the outline: the sheet curves down to the plate at its edge
  float e = 0.75;
  vec4 ax = smoothTex(u_wa, v_g + vec2(e, 0.0)), ay = smoothTex(u_wa, v_g + vec2(0.0, e));
  vec2 gr = (vec2(ax.r + ax.g, ay.r + ay.g) - all) / e;
  vec2 gd = (vec2(ax.a, ay.a) - a.a) / e;
  float rim = 1.0 - smoothstep(ISO, 0.92, all), dome = a.a;
  vec2 flow = (b.rg - 0.50196) * 4.0; // cells a tick
  float speed = length(flow);
  // ripples carried by the flow, in two overlapping phases so they never stretch
  float t0 = fract(u_time * 0.7), t1 = fract(u_time * 0.7 + 0.5), mixT = abs(t0 * 2.0 - 1.0);
  vec2 base = v_g * 0.031 + vec2(u_time * 0.006, u_time * 0.004), adv = flow * 1.9;
  vec4 r0 = texture(u_rip, base - adv * t0), r1 = texture(u_rip, base + 0.37 - adv * t1);
  vec4 rp = mix(r0, r1, mixT);
  vec4 r2 = texture(u_rip, v_g * 0.083 - vec2(u_time * 0.013, -u_time * 0.009) - adv * 0.5);
  float thick = f > 0.05 ? texture(u_wc, v_g / u_size).r : 0.0;
  float amp = (0.045 + min(speed, 1.2) * 0.5) * (1.0 - 0.85 * thick) * (1.0 - ice);
  vec2 sl = (rp.xy - 0.5) * 2.0 * amp + (r2.xy - 0.5) * amp;
  vec2 tilt = -gr * (0.7 + 1.2 * rim) * rim - gd * 3.6 + sl;
  if (ice > 0.0) {
    // ice: flat facets and a rough skin
    vec2 c = floor(v_g * 0.23 + (rp.xy * 0.0) + texture(u_rip, v_g * 0.02).xy * 2.0);
    vec2 fc = texture(u_rip, c * 0.137).xy - 0.5;
    tilt = mix(tilt, -gr * rim * 1.0 - gd * 2.2 + fc * 0.55 + (texture(u_rip, v_g * 0.12).xy - 0.5) * 0.25, ice);
  }
  vec3 N = normalize(vec3(tilt.x, -tilt.y, 1.0));
  float NoV = max(dot(N, V), 0.0), NoH = max(dot(N, H), 0.0), NoL = max(dot(N, L), 0.0);
  float F = 0.03 + 0.97 * pow(1.0 - NoV, 5.0);
  vec3 refl = env(reflect(-V, N), mix(0.02, 0.2, ice));
  float body = smoothstep(ISO, 1.0, all);
  // water: light that enters is tinted by depth; still water shows faint light patterns on what lies behind it
  float ca = rp.w * r2.w;
  vec3 deep = vec3(0.008, 0.075, 0.15), shallow = vec3(0.04, 0.27, 0.34);
  float in_ = smoothstep(0.0, 1.0, dome);
  vec3 col = mix(shallow, deep, in_) * (0.45 + 0.8 * NoL * u_lightCol) + vec3(0.08, 0.3, 0.36) * u_lightCol * ca * 0.4 * (1.0 - 0.6 * in_);
  float al = mix(0.3, 0.68, in_) * (0.6 + 0.4 * body);
  float mud = clamp(b.a * 1.6, 0.0, 0.85);
  col = mix(col, vec3(0.2, 0.125, 0.06) * (0.5 + 0.7 * NoL), mud); al = mix(al, 0.86, mud);
  col = mix(col, mix(vec3(0.72, 0.36, 0.05), vec3(0.4, 0.13, 0.008), in_) * (0.3 + 0.95 * NoL * u_lightCol), thick); al = mix(al, 0.86, thick);
  // broken water where it runs fast
  float foam = smoothstep(0.55, 1.5, speed) * smoothstep(0.42, 0.72, rp.z + 0.25 * rim) * (1.0 - thick);
  col = mix(col, vec3(0.62, 0.7, 0.74) * (0.35 + 0.75 * NoL), foam * 0.7); al = mix(al, 0.88, foam * 0.7);
  float gloss = pow(NoH, 240.0) * 6.0 * (1.0 - foam);
  if (ice > 0.0) {
    float frost = texture(u_rip, v_g * 0.06).z * 0.6 + texture(u_rip, v_g * 0.21).z * 0.4;
    vec3 ic = mix(vec3(0.2, 0.36, 0.45), vec3(0.66, 0.78, 0.84), 0.25 + 0.6 * smoothstep(0.35, 0.8, frost) + 0.35 * rim) * (0.35 + 0.8 * NoL * u_lightCol);
    col = mix(col, ic, ice); al = mix(al, 0.7 + 0.2 * frost, ice);
    gloss = mix(gloss, pow(NoH, 60.0) * 1.3, ice);
  }
  vec3 c = col * al + refl * (F + 0.02 * ice) + u_lightCol * gloss;
  al = 1.0 - (1.0 - al) * (1.0 - F);
  if (u_direct == 1) c = DISPLAY(c / max(al, 1e-3)) * al;
  o = vec4(c * m, max(al * m, damp * (1.0 - m)));
}`,nh=14,Wo=new Uint8Array(256),oh=I>>3;class ah{constructor(e,t,n,i){m(this,"a");m(this,"b");m(this,"fx");m(this,"fy");m(this,"ta",null);m(this,"tb",null);m(this,"tc",null);m(this,"c");m(this,"dist");m(this,"rip",null);m(this,"progs",new Map);m(this,"rows",[0,-1]);m(this,"hasSteam",!1);m(this,"drawn",0);m(this,"packMs",0);this.gl=e,this.gw=t,this.gh=n,this.tonemap=i;const o=t*n;this.a=new Uint8Array(o*4),this.b=new Uint8Array(o*4),this.c=new Uint8Array(o),this.dist=new Uint8Array(o);for(let a=0;a<256;a++){const r=Math.min(1,a/nh);Wo[a]=Math.round(Math.sqrt(1-(1-r)*(1-r))*255)}this.fx=new Float32Array(o),this.fy=new Float32Array(o)}tex(e){const t=this.gl,n=t.createTexture();t.bindTexture(t.TEXTURE_2D,n),t.texStorage2D(t.TEXTURE_2D,1,e,this.gw,this.gh);for(const i of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,i,t.LINEAR);for(const i of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,i,t.CLAMP_TO_EDGE);return n}makeRipples(){const e=this.gl,t=128,n=new Float32Array(t*t),i=new Float32Array(t*t);let o=12345;const a=()=>(o=Math.imul(o,1103515245)+12345>>>0,(o>>>8)/16777216),r=(h,f,u)=>{const d=Float32Array.from({length:f*f},a),v=f/t,g=p=>p*p*(3-2*p);for(let p=0;p<t;p++)for(let x=0;x<t;x++){const b=x*v,A=p*v,_=Math.floor(b),R=Math.floor(A),w=g(b-_),S=g(A-R),k=(E,T)=>d[(R+T)%f*f+(_+E)%f];h[p*t+x]+=u*((k(0,0)*(1-w)+k(1,0)*w)*(1-S)+(k(0,1)*(1-w)+k(1,1)*w)*S)}};for(const[h,f]of[[8,.5],[16,.3],[32,.2]])r(n,h,f),r(i,h,f);const c=new Uint8Array(t*t*4),l=(h,f)=>n[(f+t)%t*t+(h+t)%t];for(let h=0;h<t;h++)for(let f=0;f<t;f++){const u=(h*t+f)*4,d=(l(f+1,h)-l(f-1,h))*7,v=(l(f,h+1)-l(f,h-1))*7;c[u]=Math.max(0,Math.min(255,127.5+d*127)),c[u+1]=Math.max(0,Math.min(255,127.5+v*127)),c[u+2]=Math.max(0,Math.min(255,n[h*t+f]*255)),c[u+3]=Math.pow(Math.max(0,1-Math.abs(n[h*t+f]-i[h*t+f])*5),3)*255}this.rip=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.rip),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,t,t,0,e.RGBA,e.UNSIGNED_BYTE,c),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR);for(const h of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,h,e.REPEAT)}pack(e,t){const{liq:n,ice:i,vap:o,kind:a,sed:r,tr:c,td:l}=t,{type:h}=e,f=this.gw,u=this.gh,d=this.a,v=this.b;let g=u,p=-1;this.hasSteam=!1;const x=e.params.gy*f+e.params.gx;for(let k=0;k<u;k++){let E=!1;for(let T=k*f,L=T+f;T<L;T++)if((n[T]|i[T]|o[T])!==0){E=!0;break}E&&(k<g&&(g=k),p=k)}const[b,A]=this.rows;if(this.rows=[Math.max(0,g-2),Math.min(u-1,p+2)],p<0)return this.rows=[0,-1],!1;const _=Math.min(this.rows[0],A>=b?b:u),R=Math.max(this.rows[1],A);for(let k=_;k<=R;k++)for(let E=0;E<f;E++){const T=k*f+E,L=T*4,U=h[T];let N=n[T],P=i[T],q=a[T],M=0;const C=o[T];if(U===y.EMPTY){if(N<I&&x!==0){const K=T+x,Y=K+x;K>=0&&K<e.n&&h[K]===y.EMPTY&&n[K]+i[K]<I>>1&&(N>0&&(N=Math.min(I,N*5)),N<I>>1&&n[K]>=oh&&Y>=0&&Y<e.n&&h[Y]===y.EMPTY&&n[Y]<I>>1&&(N=(I>>3)*7,q=a[K]))}}else{let K=0,Y=0;U===y.FEED&&(M=Math.min(1,(N+P)/$e));for(let Q=0;Q<8;Q++){const ne=E+(Q===0||Q===4||Q===6?-1:Q===1||Q===5||Q===7?1:0),te=k+(Q===2||Q===4||Q===5?-1:Q===3||Q>5?1:0);if(ne<0||te<0||ne>=f||te>=u)continue;const ie=te*f+ne;h[ie]===y.EMPTY&&(n[ie]>K&&(K=n[ie],q=a[ie]),i[ie]>Y&&(Y=i[ie]))}N=K,P=Y}const B=N>=I?255:N/I*255;d[L]=B,d[L+1]=P>=I?255:P/I*255,C>0&&(this.hasSteam=!0),d[L+2]=C>0?Math.min(255,Math.sqrt(C/I)*255):0,this.c[T]=q?255:0,this.dist[T]=U===y.EMPTY&&N+P<I>>1?0:255;const Z=N>0?(c[T]+(E>0?c[T-1]:0))/(2*I):0,F=N>0?(l[T]+(k>0?l[T-f]:0))/(2*I):0;this.fx[T]+=(Z-this.fx[T])*.2,this.fy[T]+=(F-this.fy[T])*.2,v[L]=Math.max(0,Math.min(255,128+this.fx[T]*64)),v[L+1]=Math.max(0,Math.min(255,128+this.fy[T]*64)),v[L+2]=M*255,v[L+3]=Math.min(255,r[T]/(Vs*2)*255)}const w=this.dist;for(let k=_;k<=R;k++)for(let E=0;E<f;E++){const T=k*f+E;let L=w[T];L!==0&&(E>0&&w[T-1]+2<L&&(L=w[T-1]+2),k>_&&(w[T-f]+2<L&&(L=w[T-f]+2),E>0&&w[T-f-1]+3<L&&(L=w[T-f-1]+3),E<f-1&&w[T-f+1]+3<L&&(L=w[T-f+1]+3)),w[T]=L)}for(let k=R;k>=_;k--)for(let E=f-1;E>=0;E--){const T=k*f+E;let L=w[T];L!==0&&(E<f-1&&w[T+1]+2<L&&(L=w[T+1]+2),k<R&&(w[T+f]+2<L&&(L=w[T+f]+2),E<f-1&&w[T+f+1]+3<L&&(L=w[T+f+1]+3),E>0&&w[T+f-1]+3<L&&(L=w[T+f-1]+3)),w[T]=L),d[T*4+3]=Wo[L]}const S=this.gl;this.ta||(S.activeTexture(S.TEXTURE0),this.ta=this.tex(S.RGBA8),this.tb=this.tex(S.RGBA8),this.tc=this.tex(S.R8),this.makeRipples()),S.activeTexture(S.TEXTURE0),S.pixelStorei(S.UNPACK_ALIGNMENT,1);for(const[k,E]of[[this.ta,d],[this.tb,v]])S.bindTexture(S.TEXTURE_2D,k),S.texSubImage2D(S.TEXTURE_2D,0,0,_,f,R-_+1,S.RGBA,S.UNSIGNED_BYTE,E,_*f*4);return S.bindTexture(S.TEXTURE_2D,this.tc),S.pixelStorei(S.UNPACK_ALIGNMENT,1),S.texSubImage2D(S.TEXTURE_2D,0,0,_,f,R-_+1,S.RED,S.UNSIGNED_BYTE,this.c,_*f),S.pixelStorei(S.UNPACK_ALIGNMENT,1),!0}get state(){return this.drawn?this.ta:null}prepare(e){const t=e.ext?.fluid,n=performance.now();this.drawn=0;const i=!!t&&this.pack(e,t);return this.packMs=this.packMs*.9+(performance.now()-n)*.1,i}draw(e){const t=this.gl,n=e.env?"env":"plain";let i=this.progs.get(n);i||(i=Re(t,sh,ih(!!e.env,this.tonemap),"water11-"+n),this.progs.set(n,i));const o=i.u;t.useProgram(i.prog),t.uniformMatrix4fv(o.u_viewProj,!1,e.viewProj),t.uniform4f(o.u_rect,0,this.rows[0],this.gw,this.rows[1]+1),t.uniform2f(o.u_size,this.gw,this.gh),t.uniform3f(o.u_eye,e.eye[0],e.eye[1],e.eye[2]),t.uniform3f(o.u_lightDir,e.lightDir[0],e.lightDir[1],e.lightDir[2]),t.uniform3f(o.u_lightCol,e.lightCol[0],e.lightCol[1],e.lightCol[2]),t.uniform1f(o.u_time,e.time),t.uniform1i(o.u_direct,e.direct?1:0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.ta),t.uniform1i(o.u_wa,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.tb),t.uniform1i(o.u_wb,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.rip),t.uniform1i(o.u_rip,2),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.tc),t.uniform1i(o.u_wc,3),e.env&&(t.activeTexture(t.TEXTURE9),t.bindTexture(t.TEXTURE_CUBE_MAP,e.env),t.uniform1i(o.u_env8,9)),t.bindVertexArray(e.quad),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!1),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.uniform1i(o.u_steam,0),t.uniform1f(o.u_z,eh),t.drawArrays(t.TRIANGLE_STRIP,0,4);let a=1;return this.hasSteam&&(t.uniform1i(o.u_steam,1),t.uniform1f(o.u_z,th),t.drawArrays(t.TRIANGLE_STRIP,0,4),a++),t.depthMask(!0),t.disable(t.BLEND),this.drawn=a,a}dispose(){const e=this.gl;for(const t of[this.ta,this.tb,this.tc,this.rip])t&&e.deleteTexture(t);for(const t of this.progs.values())e.deleteProgram(t.prog);this.progs.clear(),this.ta=this.tb=this.tc=this.rip=null}}const Xo=4600,Yo=9e3,hi=12,fi=11,bn=4,_i=6,Li=512,Fi=640,tr=`
uniform mat4 u_viewProj;
uniform vec4 u_wind; // two slow swings and their quarter turns
uniform vec3 u_eye;
uniform vec3 u_lightDir;
uniform vec4 u_sm; // light plane: offset x, y, scale x, y
uniform float u_pix; // size of a drawn pixel, for each unit of distance
// the swing at a place: sin(time + place) from sines taken once a frame, so no large angles here
vec2 sway(vec2 p, float w) {
  float a = p.x * 0.055 + p.y * 0.021, b = p.x * 0.13 - p.y * 0.047;
  return vec2(u_wind.x * cos(a) + u_wind.y * sin(a) + 0.45 * (u_wind.z * cos(b) + u_wind.w * sin(b)), 0.0) * w;
}
#ifdef SHADOW
void emit(vec3 p) {
  vec2 q = p.xy - u_lightDir.xy / u_lightDir.z * p.z;
  gl_Position = vec4((q - u_sm.xy) * u_sm.zw * 2.0 - 1.0, 1.0 - p.z / 12.0 * 2.0, 1.0); // nearest the light wins
}
#endif
`,jo=`#version 300 es
precision highp float;
layout(location=0) in vec4 a_p0; // start, radius
layout(location=1) in vec4 a_p1; // end, radius
layout(location=2) in vec4 a_t; // direction at the start, direction at the end
layout(location=3) in vec2 a_sw; // sway at either end
layout(location=4) in vec4 a_col; // colour, woodiness
${tr}
out vec3 v_p;
out vec3 v_side;
out vec3 v_out;
out float v_x;
out float v_l;
flat out vec4 v_col;
void main() {
  float t = float(gl_VertexID >> 1) / ${bn.toFixed(1)}, s = float(gl_VertexID & 1) * 2.0 - 1.0;
  vec3 a = a_p0.xyz, b = a_p1.xyz;
  a.xy += sway(a.xy, a_sw.x); b.xy += sway(b.xy, a_sw.y);
  float L = length(b - a);
  vec3 ta = vec3(a_t.xy, 0.0) * L * 0.8, tb = vec3(a_t.zw, 0.0) * L * 0.8;
  float t2 = t * t, t3 = t2 * t;
  vec3 c = a * (2.0 * t3 - 3.0 * t2 + 1.0) + ta * (t3 - 2.0 * t2 + t) + b * (3.0 * t2 - 2.0 * t3) + tb * (t3 - t2);
  vec3 d = a * (6.0 * t2 - 6.0 * t) + ta * (3.0 * t2 - 4.0 * t + 1.0) + b * (6.0 * t - 6.0 * t2) + tb * (3.0 * t2 - 2.0 * t);
  d = normalize(d + vec3(0.0, 1e-5, 0.0));
  float r = mix(a_p0.w, a_p1.w, t);
#ifndef SHADOW
  r = max(r, 0.75 * u_pix * (u_viewProj * vec4(c, 1.0)).w); // never thinner than a pixel, so fine roots stay whole lines
#endif
#ifdef SHADOW
  vec3 side = normalize(cross(d, u_lightDir));
  emit(c + side * s * r);
#else
  vec3 V = normalize(u_eye - c);
  vec3 side = normalize(cross(d, V));
  vec3 up = cross(side, d);
  vec3 p = c + side * s * r + V * r * 0.6;
  v_p = p; v_side = side; v_out = up; v_x = s; v_l = t * L; v_col = a_col;
  gl_Position = u_viewProj * vec4(p, 1.0);
#endif
}`,Ko=`#version 300 es
precision highp float;
layout(location=0) in vec4 a_p; // foot, length
layout(location=1) in vec4 a_d; // direction, half width as a share of the length
layout(location=2) in float a_sw;
layout(location=3) in vec4 a_col; // colour, shine
layout(location=4) in vec4 a_s; // shape: where it is widest, how pointed, roll, droop
${tr}
out vec3 v_p;
out vec3 v_n;
out vec2 v_q;
flat out vec4 v_col;
void main() {
  float t = float(gl_VertexID / 3) / ${_i.toFixed(1)}, s = float(gl_VertexID % 3) - 1.0;
  float L = a_p.w;
  vec3 D = a_d.xyz;
  // the blade's own cross direction, rolled toward or away from the viewer
  vec3 Z = vec3(0.0, 0.0, 1.0);
  vec3 B0 = normalize(cross(Z, D) + vec3(1e-5, 0.0, 0.0)), N0 = cross(D, B0);
  float ro = (a_s.z - 0.5) * 3.1;
  float cr = cos(ro), sr = sin(ro);
  vec3 B = B0 * cr + N0 * sr, N = N0 * cr - B0 * sr;
  float k = mix(0.45, 1.7, a_s.x), e = mix(0.35, 1.5, a_s.y);
  float tm = k / (k + e);
  float w = pow(t + 1e-4, k) * pow(1.0 - t + 1e-4, e) / (pow(tm, k) * pow(1.0 - tm, e));
  float half_ = a_d.w * L * w;
  float droop = a_s.w * 1.3;
  vec3 c = a_p.xyz + D * L * t * (1.0 - 0.25 * droop * t) + vec3(0.0, -1.0, 0.0) * L * droop * t * t * 0.55 + N * L * (a_s.z > 0.85 ? 0.03 : 0.16) * sin(3.14159 * t);
  float fold = a_s.z > 0.85 ? -0.08 : 0.35; // a floating leaf lies flat
  vec3 p = c + B * s * half_ + N * abs(s) * half_ * fold;
  vec2 w2 = sway(a_p.xy, a_sw);
  w2 += vec2(u_wind.z * cos(a_p.x * 0.7) + u_wind.w * sin(a_p.y * 0.9), u_wind.x * sin(a_p.x * 0.5)) * 0.05 * L * t * min(a_sw * 2.0, 1.0); // leaves flutter a little more than what they hang on
  p.xy += w2;
#ifdef SHADOW
  emit(p);
#else
  vec3 n = normalize(N - B * s * fold * 1.4 - D * 0.5 * cos(3.14159 * t) * 0.4);
  v_p = p; v_n = n; v_q = vec2(s * w, t); v_col = a_col;
  gl_Position = u_viewProj * vec4(p, 1.0);
#endif
}`,rh=`#version 300 es
precision mediump float;
void main() {}`,sr=(s,e)=>`#version 300 es
precision highp float;
precision highp sampler2D;
precision highp sampler2DShadow;
${s?"uniform samplerCube u_env8;":""}
uniform sampler2DShadow u_smap;
uniform sampler2D u_wa; // v11's liquid, ice, steam
uniform vec2 u_size;
uniform vec3 u_eye;
uniform vec3 u_lightDir;
uniform vec3 u_lightCol;
uniform vec4 u_sm;
uniform int u_direct;
uniform int u_shadow;
out vec4 o;
${e}
vec3 env(vec3 r, float rough) {
${s?"  vec4 e = textureLod(u_env8, r, sqrt(rough) * 5.0); return e.rgb * (e.a * 8.0);":"  return mix(vec3(0.06, 0.07, 0.09), vec3(0.5, 0.56, 0.66), smoothstep(-0.2, 0.9, r.y)) * (1.0 - 0.4 * rough);"}
}
float shade(vec3 p) {
  if (u_shadow == 0) return 1.0;
  vec2 q = (p.xy - u_lightDir.xy / u_lightDir.z * p.z - u_sm.xy) * u_sm.zw;
  float z = 1.0 - p.z / 12.0 - 0.035;
  const vec2 e = vec2(1.0 / ${Li.toFixed(1)}, 1.0 / ${Fi.toFixed(1)});
  return 0.25 * (texture(u_smap, vec3(q + e * vec2(-0.75, -0.25), z)) + texture(u_smap, vec3(q + e * vec2(0.25, -0.75), z)) + texture(u_smap, vec3(q + e * vec2(0.75, 0.25), z)) + texture(u_smap, vec3(q + e * vec2(-0.25, 0.75), z)));
}
// what stands in water is seen through it
vec3 wade(vec3 c, vec3 p) {
  float f = texture(u_wa, vec2(p.x, -p.y) / u_size).r;
  return mix(c, c * vec3(0.22, 0.42, 0.5) + vec3(0.004, 0.04, 0.075), smoothstep(0.35, 0.65, f));
}
void done(vec3 c, vec3 p) {
  c = wade(c, p);
  if (u_direct == 1) c = DISPLAY(c);
  o = vec4(c, 1.0);
}`,lh=(s,e)=>`${sr(s,e)}
in vec3 v_p;
in vec3 v_side;
in vec3 v_out;
in float v_x;
in float v_l;
flat in vec4 v_col;
void main() {
  float x = clamp(v_x, -1.0, 1.0);
  vec3 N = normalize(v_side * x + v_out * sqrt(1.0 - x * x));
  vec3 V = normalize(u_eye - v_p), H = normalize(V + u_lightDir);
  float wood = v_col.a;
  // bark: long uneven ridges round the stem, from a few multiplications
  vec2 q = vec2((x + 2.0) * 3.0, v_p.y * 0.55 + v_p.x * 0.2);
  vec2 i = floor(q); vec2 f = fract(q);
  float h0 = fract(i.x * 0.3183 + i.y * 0.7071), h1 = fract(i.x * 0.3183 + (i.y + 1.0) * 0.7071);
  float ridge = abs(f.x - 0.5) * 2.0, m = mix(h0, h1, f.y * f.y * (3.0 - 2.0 * f.y));
  float bark = wood * (0.45 * smoothstep(0.55, 1.0, ridge) + 0.3 * m);
  vec3 c = v_col.rgb * (1.0 - bark);
  float s = shade(v_p);
  float d = dot(N, u_lightDir);
  vec3 amb = env(N, 0.9) * 0.55 + 0.05;
  vec3 k = c * (u_lightCol * (max(d, 0.0) * 0.95 * s + mix(0.10, 0.0, wood) * max(0.0, 0.4 - d) * s) * 1.5 + amb);
  float g = mix(0.22, 0.05, wood);
  k += u_lightCol * s * g * pow(max(dot(N, H), 0.0), mix(28.0, 10.0, wood)) + env(reflect(-V, N), 0.5) * 0.05 * (1.0 - wood);
  done(k, v_p);
}`,ch=(s,e)=>`${sr(s,e)}
in vec3 v_p;
in vec3 v_n;
in vec2 v_q;
flat in vec4 v_col;
void main() {
  vec3 V = normalize(u_eye - v_p);
  vec3 N = normalize(v_n);
  if (dot(N, V) < 0.0) N = -N;
  vec3 H = normalize(V + u_lightDir);
  float s = shade(v_p);
  float d = dot(N, u_lightDir);
  float ax = abs(v_q.x);
  // midrib and side veins
  float rib = 1.0 - smoothstep(0.02, 0.10, ax);
  float vein = abs(fract((v_q.y - ax * 0.35) * 7.0) - 0.5) * 2.0;
  float pale = rib * 0.35 + (1.0 - smoothstep(0.0, 0.22, vein)) * 0.10 * v_col.a;
  vec3 c = mix(v_col.rgb, v_col.rgb * 1.5 + 0.03, pale);
  c *= 0.86 + 0.2 * v_q.y;
  vec3 amb = env(N, 0.9) * 0.55 + 0.05;
  // light from behind shines through, warmer than the leaf itself
  float through = max(-d, 0.0) * 0.8 + 0.06;
  vec3 k = c * (u_lightCol * max(d, 0.0) * 1.45 * s + amb) + c * vec3(1.3, 1.1, 0.4) * u_lightCol * through * 0.75 * s;
  k += u_lightCol * s * 0.16 * v_col.a * pow(max(dot(N, H), 0.0), 22.0) + env(reflect(-V, N), 0.35) * 0.06 * v_col.a;
  done(k, v_p);
}`,hh=`#version 300 es
precision highp float;
uniform mat4 u_viewProj;
uniform vec2 u_size;
out vec3 v_p;
void main() {
  vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * u_size;
  v_p = vec3(q.x, -q.y, 0.9);
  gl_Position = u_viewProj * vec4(q.x, -q.y, 2.12, 1.0);
}`,fh=`#version 300 es
precision highp float;
precision highp sampler2DShadow;
uniform sampler2DShadow u_smap;
uniform vec3 u_lightDir;
uniform vec4 u_sm;
in vec3 v_p;
out vec4 o;
void main() {
  vec2 q = (v_p.xy - u_lightDir.xy / u_lightDir.z * v_p.z - u_sm.xy) * u_sm.zw;
  float z = 1.0 - v_p.z / 12.0 - 0.03, s = 0.0;
  const vec2 e = vec2(1.6 / ${Li.toFixed(1)}, 1.6 / ${Fi.toFixed(1)});
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) s += texture(u_smap, vec3(q + e * vec2(float(i) + 0.3 * float(j), float(j) - 0.3 * float(i)), z));
  o = vec4(0.0, 0.0, 0.0, 0.62 * (1.0 - s / 9.0));
}`,ui=[[0,.2,.11,.03],[30,.5,.36,.12],[85,.9,.58,.04],[130,.92,.66,.7],[175,.3,.16,.72],[220,.85,.07,.26],[255,.95,.62,.72]];function uh(s){let e=1;for(;e<ui.length-1&&ui[e][0]<s;)e++;const t=ui[e-1],n=ui[e],i=(s-t[0])/(n[0]-t[0]);return[t[1]+(n[1]-t[1])*i,t[2]+(n[2]-t[2])*i,t[3]+(n[3]-t[3])*i]}function dh(s,e){const t=Math.max(0,Math.min(1,(s-50)/130)),n=.62+e/260;return[(.15-.115*t)*n,(.215-.05*t)*n,(.03+.055*t)*n]}class mh{constructor(e,t,n,i){m(this,"tf",new Float32Array(Xo*hi));m(this,"tu",new Uint8Array(this.tf.buffer));m(this,"lf",new Float32Array(Yo*fi));m(this,"lu",new Uint8Array(this.lf.buffer));m(this,"nt",0);m(this,"nl",0);m(this,"z");m(this,"dz");m(this,"sway");m(this,"tubeBuf",null);m(this,"leafBuf",null);m(this,"idx",null);m(this,"tubeVao",null);m(this,"leafVao",null);m(this,"blank",null);m(this,"smap",null);m(this,"sfb",null);m(this,"progs",new Map);m(this,"lastTick",-1);m(this,"lastN",-1);m(this,"lastGiven",-1);m(this,"from",null);m(this,"stale",!0);m(this,"drawn",{tubes:0,leaves:0});m(this,"packMs",0);this.gl=e,this.gw=t,this.gh=n,this.tonemap=i,this.z=new Float32Array(4096),this.dz=new Float32Array(4096),this.sway=new Float32Array(4096)}tube(e,t,n,i,o,a,r,c,l,h,f,u,d,v,g,p,x,b){if(this.nt>=Xo)return;const A=this.tf,_=this.nt++*hi;A[_]=e,A[_+1]=-t,A[_+2]=n,A[_+3]=i,A[_+4]=o,A[_+5]=-a,A[_+6]=r,A[_+7]=c;const R=this.tu,w=(_+8)*4;A[_+8]=0,R[w]=l*127&255,R[w+1]=-h*127&255,R[w+2]=f*127&255,R[w+3]=-u*127&255,A[_+9]=d,A[_+10]=v;const S=(_+11)*4;R[S]=cs(g),R[S+1]=cs(p),R[S+2]=cs(x),R[S+3]=b*255}leaf(e,t,n,i,o,a,r,c,l,h,f,u,d,v,g,p,x){if(this.nl>=Yo||i<=.05)return;const b=this.lf,A=this.nl++*fi,_=1/Math.sqrt(o*o+a*a+r*r);b[A]=e,b[A+1]=-t,b[A+2]=n,b[A+3]=i,b[A+4]=o*_,b[A+5]=-a*_,b[A+6]=r*_,b[A+7]=c,b[A+8]=l;const R=this.lu,w=(A+9)*4;R[w]=cs(h),R[w+1]=cs(f),R[w+2]=cs(u),R[w+3]=d*255,R[w+4]=di(v)*255,R[w+5]=di(g)*255,R[w+6]=di(p)*255,R[w+7]=di(x)*255}pack(e,t){this.nt=this.nl=0;const{z:n,dz:i,sway:o}=this,a=e.ext.fluid,r=t.n>2600;for(let c=0;c<t.n;c++){const l=t.who[c],h=t.par[c],f=t.kind[c],u=l*ft,d=t.rnd[c]/255,v=t.x[c]/qe,g=t.y[c]/qe,p=t.gene,x=p[u+de.WOOD],b=f===re.ROOT,A=Math.min(e.n-1,Math.max(0,(g|0)*e.w+(v|0))),_=a.liq[A]>1<<19;if(h<0){n[c]=2.5+l%5*.28,i[c]=0,o[c]=0;continue}const R=t.x[h]/qe,w=t.y[h]/qe,S=t.par[h]<0||t.ord[c]!==t.ord[h];i[c]=b?0:S?(d-.42)*(t.ord[c]===0?.5:1.5):i[h]*.8+(d-.5)*.12,n[c]=b?1.72+d*.25:Math.max(2.1,Math.min(7.5,n[h]+i[c]*(t.len[c]/255))),o[c]=b||_?0:Math.min(3,o[h]+.012+.05/(1+t.gir[c]/14));const k=Math.min(1,Math.max(0,(t.ill[c]-24)/150)),E=dh(p[u+de.HUE],p[u+de.PALE]),T=Math.max(.1,t.gir[c]/qe)*(t.form[c]&ve.TIP?.75:1),L=t.par[h]<0||S?T*1.12:Math.max(T,Math.min(t.gir[h]/qe,T*1.5)),U=st[t.dir[c]]/1024,N=rt[t.dir[c]]/1024,P=S?t.dir[c]:t.dir[h],q=st[P]/1024,M=rt[P]/1024,C=t.len[c]/255;if(f!==re.FLOWER){let ee,W,se,J=0;if(b){const oe=Math.min(1,t.gir[c]/40);ee=.5-.28*oe,W=.4-.26*oe,se=.26-.18*oe,J=oe*.8}else J=x>90?Math.min(1,Math.max(0,(t.gir[c]-14)/26)):0,ee=E[0]*1.25+(.21-E[0]*1.25)*J,W=E[1]*.95+(.145-E[1]*.95)*J,se=E[2]*1.1+(.095-E[2]*1.1)*J;ee+=(.24-ee)*k,W+=(.15-W)*k,se+=(.06-se)*k,this.tube(R,w,n[h]>0&&!b?n[h]:n[c],L,v,g,n[c],T,q,M,U,N,b?0:o[h],o[c],ee,W,se,J)}const B=o[c];if(f===re.FLOWER){this.bloom(t,c,l,R,w,n[h],o[h],C,k);continue}if(b||t.leaf[c]<4)continue;const Z=t.leaf[c]/16,F=p[u+de.SHAPE],K=t.wat[c]<400*(t.leaf[c]*t.leaf[c]/48)?.35:0,Y=Math.min(1,k*1.6),Q=.86+.3*d;let ne=E[0]*Q,te=E[1]*Q,ie=E[2]*Q;const Ce=Math.min(1,Y*2),ke=Math.max(0,Y*2-1);if(ne+=(.42-ne)*Ce,te+=(.28-te)*Ce,ie+=(.03-ie)*Ce,ne+=(.16-ne)*ke,te+=(.085-te)*ke,ie+=(.03-ie)*ke,t.form[c]&ve.FLOAT){const ee=t.form[c]&ve.SIDE?1:-1;this.leaf(v-ee*Z*.3,g-.1,2.6+d*1.6,Z,ee,0,0,.36,0,ne,te,ie,.9,.12,.05,.93,0);continue}const Fe=Bi(t,c),Oe=st[Fe]/1024,Pe=rt[Fe]/1024,ce=(d-.35)*.9,O=F<64,z=O?.055+F/1800:.15+Math.min(F,170)/900,ae=O?.12:.3,H=O?.35:.55,V=Math.min(1,(O?.3:.16)+K+Y*.5+(F>160?.15:0)),j=.5+(d-.5)*.55,$=t.gir[c]/qe*.7,G=(ee,W,se)=>{const J=Math.cos(ee),oe=Math.sin(ee),fe=Oe*J-Pe*oe,me=Oe*oe+Pe*J;this.leaf(v+fe*$,g+me*$,n[c]+(se>0?.12:0),Z*W,fe,me,ce+se,z,B,ne,te,ie,.75,ae,H,j+se*.3,V)};if(x>100&&F<160&&!r?(G(-.55,.78,.35),G(.5,.82,-.3),G(0,1,.1)):G(0,1,0),F>160){const ee=((Fe-t.dir[c]+128&255)-128)*(Math.PI/128);G(-2*ee,1,.15)}}for(let c=0;c<t.st.length;c++){if(t.st[c]!==et.SEED)continue;const l=t.sx[c]/qe,h=t.sy[c]/qe,f=c*37+t.wait[c]*2&255,u=st[f]/1024*.75,d=rt[f]/1024*.75,v=t.gene[c*ft+de.HUE]/255,g=.42-.12*v,p=.27,x=.1+.05*v;if(this.tube(l-u,h-d,2.5,.18,l,h,2.6,.46,u*2,d*2,u*2,d*2,0,0,g,p,x,.15),this.tube(l,h,2.6,.46,l+u,h+d,2.5,.12,u*2,d*2,u*2,d*2,0,0,g,p,x,.15),t.gene[c*ft+de.SEED]>100&&t.old[c]===0&&a.liq[Math.min(e.n-1,(h|0)*e.w+(l|0))]===0)for(let b=-1;b<=1;b++)this.leaf(l,h-.3,2.4,1.5,b*.55,-1,.2,.05,0,.62,.6,.55,.2,.9,.3,.5,0)}}bloom(e,t,n,i,o,a,r,c,l){const h=n*ft,f=e.gene[h+de.PETAL],u=e.rnd[t]/255,d=uh(f),v=e.dir[t],g=st[v]/1024,p=rt[v]/1024,x=(B,Z)=>B+(Z-B)*l,b=.35+.65*c;if(f<60){for(let B=0;B<9;B++){const Z=B/9*3.4*b,F=B&1?1:-1;this.leaf(i+g*Z,o+p*Z,a+.1,1.15*b,g+-p*F*.5,p+g*F*.5,.25,.16,r,x(d[0],.2),x(d[1],.12),x(d[2],.04),.2,.4,.6,.5,.1)}return}const A=e.gene[h+de.FLOAT]>128,_=A?11:5+f%4,R=(A?3.4:1.7+f/255*1.2)*b;let w=g*.62,S=p*.62-.1,k=.78;const E=1/Math.hypot(w,S,k);w*=E,S*=E,k*=E;let T=-S,L=w,U=0;const N=1/Math.max(1e-4,Math.hypot(T,L));T*=N,L*=N;const P=S*U-k*L,q=k*T-w*U,M=w*L-S*T;for(let B=A?1:0;B>=0;B--){const Z=(1-c)*1.6+(A?.35+B*0+(1-B)*.5:.25);for(let F=0;F<_;F++){const K=(F+B*.5)/_*Math.PI*2+u*6,Y=Math.cos(K),Q=Math.sin(K),ne=.85+.25*((F*7+t)%5)/5;this.leaf(i+w*.15,o+S*.15,a+.35+(1-B)*.1,R*(B?1:A?.8:1),T*Y+P*Q+w*Z,L*Y+q*Q+S*Z,U*Y+M*Q+k*Z,A?.19:.3,r,x(d[0]*ne,.25),x(d[1]*ne,.15),x(d[2]*ne,.06),.25,.75,A?.5:.12,.5,.05)}}const C=R*.16;this.tube(i+w*.1,o+S*.1,a+.45,C*.9,i+w*C*1.6,o+S*C*1.6,a+.5+k*C*1.4,C*1.15,w,S,w,S,r,r,x(.85,.2),x(.5,.12),x(.05,.03),0)}setup(){const e=this.gl;this.tubeBuf=e.createBuffer(),this.leafBuf=e.createBuffer(),this.idx=e.createBuffer(),this.tubeVao=e.createVertexArray(),this.leafVao=e.createVertexArray(),e.bindVertexArray(this.tubeVao),e.bindBuffer(e.ARRAY_BUFFER,this.tubeBuf),e.bufferData(e.ARRAY_BUFFER,this.tf.byteLength,e.DYNAMIC_DRAW);const t=hi*4,n=(r,c,l,h,f,u)=>{e.enableVertexAttribArray(r),e.vertexAttribPointer(r,c,l,h,f,u),e.vertexAttribDivisor(r,1)};n(0,4,e.FLOAT,!1,t,0),n(1,4,e.FLOAT,!1,t,16),n(2,4,e.BYTE,!0,t,32),n(3,2,e.FLOAT,!1,t,36),n(4,4,e.UNSIGNED_BYTE,!0,t,44),e.bindVertexArray(this.leafVao),e.bindBuffer(e.ARRAY_BUFFER,this.leafBuf),e.bufferData(e.ARRAY_BUFFER,this.lf.byteLength,e.DYNAMIC_DRAW);const i=fi*4;n(0,4,e.FLOAT,!1,i,0),n(1,4,e.FLOAT,!1,i,16),n(2,1,e.FLOAT,!1,i,32),n(3,4,e.UNSIGNED_BYTE,!0,i,36),n(4,4,e.UNSIGNED_BYTE,!0,i,40);const o=[];for(let r=0;r<_i;r++)for(let c=0;c<2;c++){const l=r*3+c;o.push(l,l+1,l+3,l+1,l+4,l+3)}e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.idx),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint16Array(o),e.STATIC_DRAW),e.bindVertexArray(null),e.activeTexture(e.TEXTURE0),this.smap=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.smap),e.texStorage2D(e.TEXTURE_2D,1,e.DEPTH_COMPONENT16,Li,Fi),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);for(const[r,c]of[[e.TEXTURE_MIN_FILTER,e.LINEAR],[e.TEXTURE_MAG_FILTER,e.LINEAR],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]])e.texParameteri(e.TEXTURE_2D,r,c);this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST);const a=e.getParameter(e.FRAMEBUFFER_BINDING);this.sfb=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.sfb),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,this.smap,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),e.bindFramebuffer(e.FRAMEBUFFER,a)}prog(e,t,n){let i=this.progs.get(e);return i||(i=Re(this.gl,t,n,"plants12-"+e),this.progs.set(e,i)),i}plane(e){const t=e[0]/e[2],n=e[1]/e[2],i=9,o=Math.min(0,-t*i)-2,a=this.gw+Math.max(0,-t*i)+2,r=-this.gh+Math.min(0,-n*i)-2,c=Math.max(0,-n*i)+2;return[o,r,1/(a-o),1/(c-r)]}prepare(e,t,n){const i=e.ext?.plants;if(!i)return!1;const o=this.gl;if(this.tubeBuf||(this.setup(),this.stale=!0),this.stale||this.from!==i||e.tick>>2!==this.lastTick||i.n!==this.lastN||i.given!==this.lastGiven){const a=performance.now();this.pack(e,i),this.from=i,this.lastTick=e.tick>>2,this.lastN=i.n,this.lastGiven=i.given,this.stale=!1,o.bindBuffer(o.ARRAY_BUFFER,this.tubeBuf),this.nt&&o.bufferSubData(o.ARRAY_BUFFER,0,this.tf,0,this.nt*hi),o.bindBuffer(o.ARRAY_BUFFER,this.leafBuf),this.nl&&o.bufferSubData(o.ARRAY_BUFFER,0,this.lf,0,this.nl*fi),this.packMs=this.packMs*.9+(performance.now()-a)*.1,n.shadow&&this.drawShadow(t)}return this.drawn={tubes:this.nt,leaves:this.nl},this.nt+this.nl>0}touch(){this.stale=!0}drawShadow(e){const t=this.gl,n=this.plane(e);t.bindFramebuffer(t.FRAMEBUFFER,this.sfb),t.viewport(0,0,Li,Fi),t.enable(t.DEPTH_TEST),t.depthFunc(t.LESS),t.depthMask(!0),t.disable(t.BLEND),t.disable(t.CULL_FACE),t.clear(t.DEPTH_BUFFER_BIT);const i=o=>o.replace("precision highp float;",`precision highp float;
#define SHADOW`);for(const o of[!1,!0]){const a=o?this.nl:this.nt;if(!a)continue;const r=this.prog(o?"sl":"st",i(o?Ko:jo),rh),c=r.u;t.useProgram(r.prog),t.uniform3f(c.u_lightDir,e[0],e[1],e[2]),t.uniform4f(c.u_sm,n[0],n[1],n[2],n[3]),t.uniform4f(c.u_wind,0,0,0,0),t.bindVertexArray(o?this.leafVao:this.tubeVao),o?t.drawElementsInstanced(t.TRIANGLES,_i*12,t.UNSIGNED_SHORT,0,a):t.drawArraysInstanced(t.TRIANGLE_STRIP,0,(bn+1)*2,a)}t.bindVertexArray(null)}drawGround(e){const t=this.gl,n=this.prog("ground",hh,fh),i=n.u,o=this.plane(e.lightDir);return t.useProgram(n.prog),t.uniformMatrix4fv(i.u_viewProj,!1,e.viewProj),t.uniform2f(i.u_size,this.gw,this.gh),t.uniform3f(i.u_lightDir,e.lightDir[0],e.lightDir[1],e.lightDir[2]),t.uniform4f(i.u_sm,o[0],o[1],o[2],o[3]),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.smap),t.uniform1i(i.u_smap,0),t.bindVertexArray(e.quad),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!1),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.depthMask(!0),t.disable(t.BLEND),1}draw(e){const t=this.gl,n=this.plane(e.lightDir),i=e.env?"e":"p";t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.disable(t.BLEND),t.disable(t.CULL_FACE);const o=.35+.65*Math.abs(e.wind),a=e.time*1.15,r=e.time*2.3+1;let c=0;for(const l of[!0,!1]){const h=l?e.leaves?this.nl:0:this.nt;if(!h)continue;const f=l?this.prog("l"+i,Ko,ch(!!e.env,this.tonemap)):this.prog("t"+i,jo,lh(!!e.env,this.tonemap)),u=f.u;t.useProgram(f.prog),t.uniformMatrix4fv(u.u_viewProj,!1,e.viewProj),t.uniform4f(u.u_wind,Math.sin(a)*o+e.wind*.8,Math.cos(a)*o,Math.sin(r)*o,Math.cos(r)*o),t.uniform1f(u.u_pix,2/(e.height*Math.hypot(e.viewProj[1],e.viewProj[5],e.viewProj[9]))),t.uniform3f(u.u_eye,e.eye[0],e.eye[1],e.eye[2]),t.uniform3f(u.u_lightDir,e.lightDir[0],e.lightDir[1],e.lightDir[2]),t.uniform3f(u.u_lightCol,e.lightCol[0],e.lightCol[1],e.lightCol[2]),t.uniform4f(u.u_sm,n[0],n[1],n[2],n[3]),t.uniform2f(u.u_size,this.gw,this.gh),t.uniform1i(u.u_direct,e.direct?1:0),t.uniform1i(u.u_shadow,e.shadow?1:0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.smap),t.uniform1i(u.u_smap,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,e.water??this.blank),t.uniform1i(u.u_wa,1),e.env&&(t.activeTexture(t.TEXTURE9),t.bindTexture(t.TEXTURE_CUBE_MAP,e.env),t.uniform1i(u.u_env8,9)),t.bindVertexArray(l?this.leafVao:this.tubeVao),l?t.drawElementsInstanced(t.TRIANGLES,_i*12,t.UNSIGNED_SHORT,0,h):t.drawArraysInstanced(t.TRIANGLE_STRIP,0,(bn+1)*2,h),c++}return t.bindVertexArray(null),c}dispose(){const e=this.gl;for(const t of[this.smap,this.blank])t&&e.deleteTexture(t);for(const t of[this.tubeBuf,this.leafBuf,this.idx])t&&e.deleteBuffer(t);for(const t of[this.tubeVao,this.leafVao])t&&e.deleteVertexArray(t);this.sfb&&e.deleteFramebuffer(this.sfb);for(const t of this.progs.values())e.deleteProgram(t.prog);this.progs.clear(),this.tubeBuf=this.leafBuf=this.idx=null,this.tubeVao=this.leafVao=null,this.smap=this.blank=null,this.sfb=null}}const di=s=>s<0?0:s>1?1:s,cs=s=>s<=0?0:s>=1?255:s*255,Us=[{name:"Low",pixelRatio:1,density:1,shadowSteps:5,bloom:!1,detail:0,shards:250,sparks:300,cache:2},{name:"Medium",pixelRatio:1.6,density:2,shadowSteps:7,bloom:!0,detail:.6,shards:600,sparks:700,cache:3},{name:"High",pixelRatio:2,density:2,shadowSteps:9,bloom:!0,detail:1,shards:1e3,sparks:1200,cache:4},{name:"Ultra",pixelRatio:0,density:3,shadowSteps:11,bloom:!0,detail:1,shards:1600,sparks:2e3,cache:5}],vh=[{name:"Low",pixelRatio:1.1,density:1,shadowSteps:6,bloom:!0,detail:1,shards:500,sparks:600,cache:3},{name:"Medium",pixelRatio:1.5,density:1,shadowSteps:7,bloom:!0,detail:1,shards:700,sparks:800,cache:3},{name:"High",pixelRatio:2,density:2,shadowSteps:9,bloom:!0,detail:1,shards:1e3,sparks:1200,cache:3},{name:"Ultra",pixelRatio:0,density:3,shadowSteps:11,bloom:!0,detail:1,shards:1600,sparks:2e3,cache:5}],Ze={env:1,tone:2,bloom:4,plate:8,coat:16,fire:32,haze:64,agx:128,gem:256,mat:512,bounce:1024};function Qo(s){if(!s)return"";let e=`#define V8 1
#define FX8_U 1
uniform vec4 u_fx8;
uniform vec4 u_fx8b;
uniform int u_dbg8;
`;for(const[t,n]of Object.entries(Ze))s&n&&(e+=`#define V8_${t.toUpperCase()} 1
`);return e}function Zo(s){const e=o=>{const a=Math.hypot(o[0],o[1],o[2]);return o.map(r=>r/a)},t=(o,a)=>[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]],n=o=>{const a=e(t(o,[0,0,1]));return new Float32Array([...o,...a,...t(a,o)])},i=e([s[0],s[1],s[2]+.18]);return{key:n(i),rim:n(e([-i[0],-i[1],.35]))}}const ue=8,Kt=16,Jo=.6,mi=36,ea=[-1,-1,0,1,2,3,4];function ph(s){let e=s*2654435761>>>0;return e^=e>>>15,e=Math.imul(e,2246822519)>>>0,e^=e>>>13,(e>>>8)/16777216}class gh{constructor(e,t,n,i,o="materials"){m(this,"kind","engine");m(this,"view");m(this,"heatView",!1);m(this,"fieldF");m(this,"fieldHalf",!0);m(this,"lost",!1);m(this,"onLost",null);m(this,"onRestored",null);m(this,"style");m(this,"gl");m(this,"hdr",!1);m(this,"direct",!1);m(this,"vs");m(this,"occ");m(this,"levelApplied",-1);m(this,"cachePer",-1);m(this,"b2aCarry");m(this,"b2aParity",0);m(this,"time",0);m(this,"touch",{x:0,y:0,s:0,on:!1});m(this,"shards");m(this,"sparks");m(this,"frameMs",0);m(this,"uploadMs",0);m(this,"drawCalls",0);m(this,"tris",0);m(this,"instCount",0);m(this,"restores",0);m(this,"profile",!1);m(this,"phases",{});m(this,"phaseSum",null);m(this,"phaseFrames",0);m(this,"syncPx",new Uint8Array(4));m(this,"dbgUpBytes",0);m(this,"dbgPhysUp",!1);m(this,"gpuT",null);m(this,"skip",new Set);m(this,"syncFb",null);m(this,"P",{});m(this,"built",!1);m(this,"texField");m(this,"texAttr");m(this,"texOcc");m(this,"texCls");m(this,"texDyn");m(this,"texPhys");m(this,"texFlow");m(this,"dyn6");m(this,"dynamics",!0);m(this,"dynBuilt",!1);m(this,"physZero",!0);m(this,"physMs",0);m(this,"cache",null);m(this,"useCache",!1);m(this,"cacheEnabled",!0);m(this,"v7",!0);m(this,"v7Built",!1);m(this,"v7Shader",!1);m(this,"progSets",new Map);m(this,"cacheValid",!1);m(this,"texValid",!1);m(this,"tilesX");m(this,"tilesY");m(this,"tileChg");m(this,"tileDirty");m(this,"prev7");m(this,"prevTouch",{x:0,y:0,s:0});m(this,"cacheShare",1);m(this,"uploadsSkipped",0);m(this,"off7",new Set);m(this,"fx8",0);m(this,"fx8Built",0);m(this,"s8",new Float32Array([1,1,1,.7,1,1,1,1]));m(this,"s8shed",new Float32Array(4));m(this,"dbg8",0);m(this,"env8Tex",null);m(this,"env8Fb",null);m(this,"env8Prog",null);m(this,"bnc8Tex",null);m(this,"cell8Tex",null);m(this,"bnc8Fb",null);m(this,"bnc8Prog",null);m(this,"bnc10Prog",null);m(this,"bncLean",!1);m(this,"bnc8Dirty",!0);m(this,"bake8Always",!1);m(this,"bnc8Bakes",0);m(this,"bnc8Res",4);m(this,"forceDensity");m(this,"meshPer8",0);m(this,"env8Key","");m(this,"env8Progs",new Map);m(this,"fx10",0);m(this,"fx10Built",0);m(this,"s10",new Float32Array(gn));m(this,"scale10",1);m(this,"dockTop",0);m(this,"dockEnd",0);m(this,"forceP3",!1);m(this,"move10",0);m(this,"airT",null);m(this,"air10Prog",null);m(this,"comp10",new Map);m(this,"eff10",new Float32Array(gn));m(this,"shedF10",[1,1]);m(this,"light10",null);m(this,"light10Valid",!1);m(this,"p3Now",!1);m(this,"light10Prog",null);m(this,"light10Share",0);m(this,"sh10",new Float32Array(27));m(this,"sh10Key","");m(this,"sh10Bakes",0);m(this,"fx9",0);m(this,"fx9Built",0);m(this,"s9",new Float32Array([1,1,0,0,1,.35]));m(this,"ridge9Tex",null);m(this,"ground9Tex",null);m(this,"sky9Progs",new Map);m(this,"ter9Detail",!0);m(this,"ter9Bakes",0);m(this,"wx9Prog",null);m(this,"wx9Count",0);m(this,"water11",null);m(this,"plants12",null);m(this,"soil12",!1);m(this,"veg9Prog",null);m(this,"veg10Prog",null);m(this,"veg9Count",0);m(this,"landscape",0);m(this,"ter9Kind",-1);m(this,"ter9u",new Float32Array(4));m(this,"skyLook",0);m(this,"sky9Tex",null);m(this,"sky9Fb",null);m(this,"sky9Prog",null);m(this,"sky9Key","");m(this,"sky9Bakes",0);m(this,"fx9u",new Float32Array(4));m(this,"amb9",new Float32Array(6));m(this,"why7",{field:0,cls:0,dyn:0,phys:0,occ:0,shell:0,touch:0,full:0,tiles:0,b2a:0,ebr:0});m(this,"ebrScale",.8);m(this,"ebrIn",2);m(this,"ebrOut",45);m(this,"ebrArmed",!1);m(this,"ebrBusyN",0);m(this,"ebrMisses",[]);m(this,"ebrBusyRun",0);m(this,"ebrCalmRun",0);m(this,"ebrOn",!1);m(this,"sceneFrac",1);m(this,"quad");m(this,"relief",new Map);m(this,"micro",[]);m(this,"micro8",[]);m(this,"instBuf");m(this,"instF32");m(this,"instU8");m(this,"instAB");m(this,"kindCount",new Int32Array(6));m(this,"kindOff",new Int32Array(6));m(this,"partVao");m(this,"partBuf");m(this,"scene",null);m(this,"sceneB",null);m(this,"histVP",new Float32Array(16));m(this,"histSub",new Float32Array(4));m(this,"histOn",!1);m(this,"bloomA",[]);m(this,"bloomB",[]);m(this,"mats");m(this,"pend",null);m(this,"syncBuild",!1);m(this,"noise10Tex",null);m(this,"grain10Tex",null);m(this,"cell8Bakes",0);this.canvas=e,this.gw=t,this.gh=n,this.quality=i,this.view=new cc(t,n),this.style=Lo[o],this.mats=ri(this.style),this.vs=new hc(t,n),this.dyn6=new _c(t,n),this.fieldF=new Float32Array(t*n*4),this.applyStyleShapes(),this.occ=new Uint8Array(t*n),this.tilesX=Math.ceil((t+ue*2)/Kt),this.tilesY=Math.ceil((n+ue*2)/Kt),this.tileChg=new Uint8Array(this.tilesX*this.tilesY),this.tileDirty=new Uint8Array(this.tilesX*this.tilesY),this.b2aCarry=new Uint8Array(this.tilesX*this.tilesY),this.prev7={field:new Uint8Array(t*n*4),attr:new Uint8Array(t*n*4),cls:new Uint8Array(t*n*4),dyn:new Float32Array(t*n*2),phys:new Uint8Array(t*n*4),flow:new Uint8Array(t*n*4),occ:new Uint8Array(t*n)};const a=t*n*3;this.instAB=new ArrayBuffer(a*20),this.instF32=new Float32Array(this.instAB),this.instU8=new Uint8Array(this.instAB),this.shards=new Po(1600),this.sparks=new Po(2e3);const r=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!r)throw new Error("WebGL 2 unavailable");this.initGL(r),e.addEventListener("webglcontextlost",c=>{c.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(r),this.lost=!1,this.restores++,this.levelApplied=-1,this.onRestored?.()}catch(c){console.warn("engine rebuild failed",c)}})}mark(e,t){if(this.gpuT&&this.gpuT.lap(e),!this.profile)return t;const n=this.gl;if(!this.syncFb){const a=n.createTexture();n.bindTexture(n.TEXTURE_2D,a),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,1,1,0,n.RGBA,n.UNSIGNED_BYTE,null),this.syncFb=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,this.syncFb),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,a,0)}const i=n.getParameter(n.FRAMEBUFFER_BINDING);n.bindFramebuffer(n.FRAMEBUFFER,this.syncFb),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,this.syncPx),n.bindFramebuffer(n.FRAMEBUFFER,i);const o=performance.now();return this.phases[e]=(this.phases[e]??0)*.8+(o-t)*.2,this.phaseSum&&(this.phaseSum[e]=(this.phaseSum[e]??0)+(o-t),e==="pre"&&this.phaseFrames++),o}setFx8(e){this.gl.uniform4fv(e.u_fx8,this.s8.subarray(0,4)),e.u_dbg8&&this.gl.uniform1i(e.u_dbg8,this.dbg8),this.shed8?(this.s8shed.set(this.s8.subarray(4,8)),this.s8shed[2]=0,this.s8shed[3]=0,this.gl.uniform4fv(e.u_fx8b,this.s8shed)):this.gl.uniform4fv(e.u_fx8b,this.s8.subarray(4,8))}get shed8(){return this.ebrOn&&!this.off7.has("shed8")&&(this.fx8&(Ze.mat|Ze.bounce))!==0}get fx10Can(){return(this.fx8&Ze.env)!==0&&this.hdr&&this.v7&&this.style.id==="materials"}get lean10(){return this.fx10!==0&&this.fx10Can&&!this.off7.has("lean10")}get fx10On(){const e=this.fx10On0;return e&&this.lean10?e|ge.lean:e}get fx10On0(){return this.fx10Can?this.fx10&~(this.quality.steady&&this.quality.mode!=="auto"&&this.quality.level<2?Ke:0)&~(this.p3Can?0:ge.p3)&~(this.useCache?0:ge.vol|Ao|Ro):0}get p3Can(){return"drawingBufferColorSpace"in this.gl&&(this.forceP3||typeof matchMedia=="function"&&matchMedia("(color-gamut: p3)").matches)}compFor(e){const t=e&ni;if(!t)return this.P.comp;const n=`${this.fx8Built}|${this.hdr}|${t}`;let i=this.comp10.get(n);if(!i){const o=Qo(this.fx8Built)+Mo(t);i=Re(this.gl,vt,Vo.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+o),"composite10"),this.comp10.set(n,i)}return i}drawAir10(e,t){const n=this.gl,i=this.cache;if(!i||this.eff10[5]<=0)return!1;const o=Math.max(1,Math.round(e/4)),a=Math.max(1,Math.round(t/4));if((!this.airT||this.airT.w!==o||this.airT.h!==a)&&(this.freeT(this.airT),this.airT=this.makeT(o,a,!1)),!this.airT)return!1;this.air10Prog||(this.air10Prog=Re(n,vt,Jc(),"air10"));const r=this.air10Prog,c=r.u;n.bindFramebuffer(n.FRAMEBUFFER,this.airT.fb),n.viewport(0,0,o,a),n.clear(n.COLOR_BUFFER_BIT),n.useProgram(r.prog),n.uniformMatrix4fv(c.u_inv,!1,this.view.inv),n.uniform3fv(c.u_eye,this.view.eye),n.activeTexture(n.TEXTURE5),n.bindTexture(n.TEXTURE_2D,i.a),n.uniform1i(c.u_cacheA,5),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.texField),n.uniform1i(c.u_field,0);const l=.5/this.level.cache;n.uniform4f(c.u_cacheRect,-ue-l,-ue-l,this.gw+ue+l,this.gh+ue+l),n.uniform2f(c.u_grid,this.gw,this.gh),n.uniform3fv(c.u_lightDir,this.style.light.dir),n.uniform3fv(c.u_lightCol,this.style.light.color);const h=Ct[this.skyLook]??Ct[0];return(this.fx9&X.sky)!==0?n.uniform3f(c.u_skyAmb,h.horizon[0]*.5,h.horizon[1]*.5,h.horizon[2]*.5):n.uniform3f(c.u_skyAmb,.05,.055,.065),n.uniform1f(c.u_time,this.time),n.uniform1f(c.u_amt,this.eff10[5]),n.drawArrays(n.TRIANGLE_STRIP,0,4),!0}get shed10(){return this.lean10?this.quality.shed:this.off7.has("shed10")?0:this.ebrOn?oi.length:this.quality.shed}easeShed10(e){const t=this.shed10;for(let n=0;n<oi.length;n++){const i=n<t?0:1,o=e*3;this.shedF10[n]=i>this.shedF10[n]?Math.min(i,this.shedF10[n]+o):Math.max(i,this.shedF10[n]-o)}this.eff10.set(this.s10);for(let n=0;n<oi.length;n++)for(const i of oi[n])this.eff10[i]*=this.shedF10[n]}setFx10(e){const t=this.gl;e.u_fx10a&&t.uniform4fv(e.u_fx10a,this.eff10.subarray(0,4)),e.u_fx10b&&t.uniform4f(e.u_fx10b,this.eff10[4]*this.move10,this.eff10[5],this.eff10[6],this.eff10[7]),e.u_sh10&&t.uniform3fv(e.u_sh10,this.sh10)}ensureLight10(){if(!this.cache)return;const t=this.lean10?2:this.level.cache,n=(this.gw+ue*2)*t+1,i=(this.gh+ue*2)*t+1;if(this.light10&&this.light10.w===n&&this.light10.h===i)return;this.freeLight10();const o=this.gl,a=o.createTexture();o.activeTexture(o.TEXTURE12),o.bindTexture(o.TEXTURE_2D,a),o.texStorage2D(o.TEXTURE_2D,1,o.RGBA8,n,i),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE);const r=o.createFramebuffer();o.bindFramebuffer(o.FRAMEBUFFER,r),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,a,0),o.bindFramebuffer(o.FRAMEBUFFER,null),this.light10={fb:r,c:a,w:n,h:i,per:t},this.light10Valid=!1}freeLight10(){this.light10&&(this.gl.deleteFramebuffer(this.light10.fb),this.gl.deleteTexture(this.light10.c),this.light10=null,this.light10Valid=!1)}drawLight10(e){const t=this.gl,n=this.light10,i=this.cache;this.light10Prog||(this.light10Prog=Re(t,qo,wc(),"light10"));const o=this.light10Prog,a=o.u;t.bindFramebuffer(t.FRAMEBUFFER,n.fb),t.viewport(0,0,n.w,n.h),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.activeTexture(t.TEXTURE12),t.bindTexture(t.TEXTURE_2D,null),t.useProgram(o.prog),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,i.a),t.uniform1i(a.u_cacheA,5),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.texOcc),t.uniform1i(a.u_occ,2);const r=.5/this.level.cache;t.uniform4f(a.u_cacheRect,-ue-r,-ue-r,this.gw+ue+r,this.gh+ue+r);const c=.5/n.per;t.uniform4f(a.u_rectC,-ue-c,-ue-c,this.gw+ue+c,this.gh+ue+c),t.uniform2f(a.u_grid,this.gw,this.gh),t.uniform3fv(a.u_lightDir,this.style.light.dir),t.uniform1f(a.u_maxDepth,this.style.maxDepth),t.bindVertexArray(this.quad);let l=0;if(!e||!this.light10Valid)t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_STRIP,0,4),l=1,this.light10Share=1;else{let h=0;const f=(n.w-1)/(i.w-1),u=(n.h-1)/(i.h-1);if(n.per!==this.level.cache)for(let d=0;d<e.length;d+=4){const v=e[d]+e[d+2],g=e[d+1]+e[d+3],p=Math.round(e[d]*f),x=Math.round(e[d+1]*u);e[d]=p,e[d+1]=x,e[d+2]=(v>=i.w?n.w:Math.round(v*f))-p,e[d+3]=(g>=i.h?n.h:Math.round(g*u))-x}t.enable(t.SCISSOR_TEST);for(let d=0;d<e.length;d+=4)t.scissor(e[d],e[d+1],e[d+2],e[d+3]),t.drawArrays(t.TRIANGLE_STRIP,0,4),l++,h+=e[d+2]*e[d+3];t.disable(t.SCISSOR_TEST),this.light10Share=h/(n.w*n.h)}return this.light10Valid=!0,l}earth12(e){e!==this.soil12&&(this.soil12=e,this.mats=ri(this.style,(this.fx10Built&ge.pbr)!==0),e&&(this.mats.A.set([.155,.098,.058,0],y.FEED*4),this.mats.B.set([.82],y.FEED*4)),this.cacheValid=!1,this.bnc8Dirty=!0)}storm9(){return!(this.fx9&X.sky)||!(this.fx9&(X.rain|X.snow))||this.skip.has("weather")?0:Math.min(1,this.s9[2])*(this.fx9&X.snow?.7:1)}setSky9(e){const t=this.gl,n=this.style,i=Ct[this.skyLook]??Ct[0],o=this.storm9(),a=$t[this.landscape]??$t[0],r=Tc(i,n.light.dir,n.light.color,o,this.fx9&X.terrain?a.vacuum??0:0);if(t.uniform3fv(e.u_sun9,r.sun),t.uniform4fv(e.u_skyA9,r.A),t.uniform4fv(e.u_skyB9,r.B),t.uniform4fv(e.u_skyC9,r.C),t.uniform4fv(e.u_sunA9,r.S),this.fx9u[0]=this.s9[0],this.fx9u[1]=i.sun,this.fx9u[2]=this.ter9Detail?1:0,this.fx9u[3]=this.off7.has("cov9")?0:1,t.uniform4f(e.u_cl9,this.time,this.fx9&X.clouds&&!(this.fx9&X.terrain&&a.vacuum)?Math.min(.95,this.s9[5]+.55*o):0,o,this.s9[3]),t.uniform4fv(e.u_fx9,this.fx9u),e.u_ter9){this.ter9u[0]=ci.groundY,this.ter9u[1]=ci.tile,this.ter9u[2]=ci.haze,this.ter9u[3]=this.s9[1],t.uniform4fv(e.u_ter9,this.ter9u);const c=$t[this.landscape]??$t[0];t.uniform4f(e.u_terA9,c.low[0],c.low[1],c.low[2],c.slope),t.uniform4f(e.u_terB9,c.mid[0],c.mid[1],c.mid[2],c.snowLine),t.uniform4f(e.u_terC9,c.high[0],c.high[1],c.high[2],c.strata),t.uniform4f(e.u_terD9,c.height*((c.near??.48)+(1-(c.near??.48))*this.view.vista),c.snowCap,c.fracture,c.haze),t.uniform4f(e.u_terE9,c.air[0],c.air[1],c.air[2],c.airAmt),t.uniform4f(e.u_terF9,c.lava??0,c.strataK??0,c.erosion??0,this.fx9&X.shadows?1:0),this.ridge9Tex&&this.ground9Tex&&(t.activeTexture(t.TEXTURE13),t.bindTexture(t.TEXTURE_2D,this.ridge9Tex),t.uniform1i(e.u_ridge9,13),t.activeTexture(t.TEXTURE14),t.bindTexture(t.TEXTURE_2D,this.ground9Tex),t.uniform1i(e.u_ground9,14))}if(e.u_amb9){const c=Math.max(n.light.dir[1],0);for(let l=0;l<3;l++)this.amb9[l]=i.zenith[l]*.45+i.horizon[l]*.55,this.amb9[3+l]=i.ground[l]*(.35+.65*c)*.6+i.horizon[l]*.85*.4;t.uniform3fv(e.u_amb9,this.amb9)}}get sub8(){return this.v7&&this.fx8!==0&&!this.off7.has("sub8")&&this.quality.mode==="auto"&&this.quality.forceScale===void 0}applyStyleShapes(){this.vs.shapes=this.style.mats.map(e=>e?e.shape:{depth:0,cover:0,grain:0}),this.vs.maxDepth=this.style.maxDepth,this.vs.waveGain=this.style.wave??0}setStyle(e){this.style.id!==e&&(this.style=Lo[e],this.mats=ri(this.style),this.applyStyleShapes(),this.vs.lastTick=-1,this.buildPrograms())}initGL(e){this.gl=e,this.relief.clear(),this.progSets.clear(),this.water11=null,this.plants12=null;const t=e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float");this.hdr=!!t,this.direct=!this.hdr,this.built=!1,this.P={},this.pend=null,this.useCache=this.hdr&&this.cacheEnabled;const n=(r,c,l,h,f,u,d=e.UNSIGNED_BYTE)=>{const v=e.createTexture();return e.bindTexture(e.TEXTURE_2D,v),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,f?u?e.LINEAR_MIPMAP_LINEAR:e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,f?e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,l,r,c,0,h,d,null),u&&e.generateMipmap(e.TEXTURE_2D),v};e.pixelStorei(e.UNPACK_ALIGNMENT,1),this.fieldHalf=this.hdr,this.texField=this.fieldHalf?n(this.gw,this.gh,e.RGBA16F,e.RGBA,!0,!0,e.FLOAT):n(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texAttr=n(this.gw,this.gh,e.RGBA8,e.RGBA,!1,!1),this.texOcc=n(this.gw,this.gh,e.R8,e.RED,!0,!0),this.texCls=n(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texDyn=n(this.gw,this.gh,e.RG16F,e.RG,!0,!1,e.FLOAT),this.texPhys=n(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.texFlow=n(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.physZero=!1,this.cache=null,this.texValid=!1,this.cacheValid=!1,this.quad=e.createVertexArray(),e.bindVertexArray(this.quad);const i=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.instBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.bufferData(e.ARRAY_BUFFER,this.instAB.byteLength,e.DYNAMIC_DRAW);const o=r=>{const c=e.createVertexArray();e.bindVertexArray(c);const l=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,r.pos,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);const h=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferData(e.ARRAY_BUFFER,r.nrm,e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,0,0);const f=e.createBuffer();return e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,f),e.bufferData(e.ELEMENT_ARRAY_BUFFER,r.idx,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.enableVertexAttribArray(2),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribDivisor(3,1),{vao:c,count:r.idx.length}};this.micro=Co().map((r,c)=>Do[c]?xc(r):r).map(o),this.micro8=Co(!0).map(o),this.partVao=e.createVertexArray(),e.bindVertexArray(this.partVao);const a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.partBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.partBuf),e.bufferData(e.ARRAY_BUFFER,2e3*ps*4,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,ps*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,ps*4,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null),this.scene=null,this.sceneB=null,this.histSub[0]=0,this.syncFb=null,this.env8Tex=null,this.env8Fb=null,this.env8Prog=null,this.env8Key="",this.sh10Key="",this.light10=null,this.light10Valid=!1,this.light10Prog=null,this.p3Now=!1,this.airT=null,this.air10Prog=null,this.comp10.clear(),this.env8Progs.clear(),this.sky9Tex=null,this.sky9Fb=null,this.sky9Prog=null,this.sky9Key="",this.sky9Progs.clear(),this.ridge9Tex=null,this.ground9Tex=null,this.ter9Kind=-1,this.wx9Prog=null,this.veg9Prog=null,this.bnc8Tex=null,this.bnc8Fb=null,this.bnc8Prog=null,this.noise10Tex=null,this.grain10Tex=null,this.bnc10Prog=null,this.veg10Prog=null,this.bnc8Dirty=!0,this.cell8Tex=null,this.bloomA=[],this.bloomB=[]}get physOn(){return this.dynamics&&(this.style.phys??0)>0}prime(){this.built||this.buildPrograms()}buildPrograms(e=!1){const t=this.gl,n=So[this.style.id],i=this.useCache,o=this.physOn,a=this.fx10On,r=this.v7&&!this.off7.has("shader"),c=(o?`#define DYN 1
`:"")+(r?`#define V7 1
`:"")+Qo(this.fx8)+(this.fx8&&this.hdr&&!this.off7.has("cell8")?`#define CELL8 1
`:""),l=c,h=c+Uo(this.fx9&-225)+Mo(a&~ni),f=x=>l?x.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+l):x,u=x=>h?x.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+h):x,d=`${n}|${i}|${this.direct}|${h}`,v=this.progSets.get(d);if(this.pend&&this.pend.key!==d&&(this.pend.p.drop(),this.pend=null),!v&&e&&this.pend&&!this.pend.p.ready())return!1;const g=v||this.pend?null:{surface:[u(Pc(n,i)),u(Nc(n,this.direct,i)),"surface"],cache:[qo,u(Dc(n)),"cache"],...i&&n===3?{shell:[u(Uc),u(Bc),"shell"]}:{},nano:[u(qc),u(Oc),"nano"],spark:[Oo,u(zc),"spark"],shard:[Oo,u(Vc),"shard"],bg:[vt,f(zo),"bg"],bgFar:[u(Hc),u(zo),"bg-far"],bright:[vt,u($c),"bright"],blur:[vt,u(Gc),"blur"],comp:[vt,u(Vo),"composite"]};if(g&&(this.pend={key:d,p:Ml(t,g)}),!v&&e&&!this.pend.p.ready())return!1;if(this.built=!0,this.dynBuilt=o,this.v7Built=this.v7,this.v7Shader=r,this.fx8Built=this.fx8,this.fx9Built=this.fx9&-225,this.fx10Built=a&~ni,this.mats=ri(this.style,(a&ge.pbr)!==0),this.soil12=!1,this.cacheValid=!1,this.texValid=!1,v)return this.P=v,!0;if(this.progSets.size>=4){const[x,b]=this.progSets.entries().next().value;if(this.progSets.delete(x),b!==this.P)for(const A of Object.values(b))t.deleteProgram(A.prog)}const p=this.pend;return this.pend=null,this.P=p.p.finish(),this.progSets.set(d,this.P),!0}reliefMesh(e){const t=this.relief.get(e);if(t)return t;const n=this.gl,i=pc(-ue,-ue,this.gw+ue,this.gh+ue,e),o=n.createVertexArray();n.bindVertexArray(o);const a=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,a),n.bufferData(n.ARRAY_BUFFER,i.pos,n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0);const r=n.createBuffer();n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,r),n.bufferData(n.ELEMENT_ARRAY_BUFFER,i.idx,n.STATIC_DRAW),n.bindVertexArray(null);const c={vao:o,count:i.idx.length,type:n.UNSIGNED_INT};return this.relief.set(e,c),c}get level(){return(this.lean10?vh:Us)[this.quality.level]}resize(e,t,n,i=0,o=0,a=0,r=0){this.view.layout(e,t,n,i,o,a,r),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}freeT(e){if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.tex),e.depth&&t.deleteRenderbuffer(e.depth)}makeT(e,t,n){const i=this.gl,o=i.createTexture();i.bindTexture(i.TEXTURE_2D,o),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texImage2D(i.TEXTURE_2D,0,i.RGBA16F,e,t,0,i.RGBA,i.HALF_FLOAT,null);const a=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,a),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,o,0);let r=null;n&&(r=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,r),i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_COMPONENT24,e,t),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,r));const c=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE;i.bindFramebuffer(i.FRAMEBUFFER,null);const l={fb:a,tex:o,depth:r,w:e,h:t};return c?l:(this.freeT(l),null)}applyQuality(){const e=this.quality.level,t=this.v7&&!this.sub8?this.quality.scale:1,n=e+t*16+(this.sub8?64:0)+(this.lean10?128:0);if(n===this.levelApplied)return;this.levelApplied=n;const i=this.level,o=this.view,a=(i.pixelRatio===0?o.dpr:Math.min(o.dpr,i.pixelRatio))*t,r=Math.max(1,Math.round(o.cssW*a)),c=Math.max(1,Math.round(o.cssH*a));if((this.canvas.width!==r||this.canvas.height!==c)&&(this.canvas.width=r,this.canvas.height=c),this.freeT(this.scene),this.freeT(this.sceneB),this.sceneB=null,this.histSub[0]=0,this.bloomA.forEach(h=>this.freeT(h)),this.bloomB.forEach(h=>this.freeT(h)),this.scene=null,this.bloomA=[],this.bloomB=[],this.hdr)if(this.scene=this.makeT(r,c,!0),!this.scene)this.hdr=!1,this.direct=!0,this.buildPrograms();else for(const h of[2,4,8]){const f=this.makeT(Math.max(1,Math.round(r/h)),Math.max(1,Math.round(c/h)),!1),u=this.makeT(Math.max(1,Math.round(r/h)),Math.max(1,Math.round(c/h)),!1);f&&u&&(this.bloomA.push(f),this.bloomB.push(u))}this.v7&&this.cache!==null&&this.cachePer===i.cache&&this.useCache===(this.hdr&&this.cacheEnabled)||this.buildCache(i.cache),this.cachePer=i.cache,this.shards.cap=Math.min(this.shards.capacity,i.shards),this.sparks.cap=Math.min(this.sparks.capacity,i.sparks)}freeCache(){const e=this.cache;if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.a),t.deleteTexture(e.b),this.freeLight10(),this.cache=null}buildCache(e){const t=this.gl;this.freeCache();let n=this.hdr&&this.cacheEnabled;if(n){const i=(this.gw+ue*2)*e+1,o=(this.gh+ue*2)*e+1,a=()=>{const h=t.createTexture();return t.bindTexture(t.TEXTURE_2D,h),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,i,o,0,t.RGBA,t.HALF_FLOAT,null),h},r=a(),c=a(),l=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,l),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,r,0),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT1,t.TEXTURE_2D,c,0),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),n=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),n?this.cache={fb:l,a:r,b:c,w:i,h:o}:(t.deleteFramebuffer(l),t.deleteTexture(r),t.deleteTexture(c))}this.cacheValid=!1,n!==this.useCache&&(this.useCache=n,this.built&&this.buildPrograms())}diff7(e,t){const n=this.vs,i=this.prev7,o=this.gw,a=this.gw*this.gh,r=n.field,c=n.attr,l=n.cls,h=n.dyn,f=this.dyn6.phys,u=this.dyn6.flow,d=this.occ,v=this.tilesX,g=this.tileChg,p=this.physOn,x=this.style.id==="nano",b=this.style.id==="materials"&&(this.style.shell??0)>0;g.fill(0);let A=!1;const _=this.why7;_.field=_.cls=_.dyn=_.phys=_.occ=_.shell=_.touch=0;for(let E=0;E<a;E++){const T=E*4;let L=!1;if(r[T]!==i.field[T]||r[T+1]!==i.field[T+1]||r[T+3]!==i.field[T+3]?(L=!0,e.field=!0,_.field++):r[T+2]!==i.field[T+2]&&(e.field=!0),(l[T]!==i.cls[T]||l[T+1]!==i.cls[T+1]||l[T+2]!==i.cls[T+2]||l[T+3]!==i.cls[T+3])&&(L=!0,e.cls=!0,_.cls++),h[E*2]!==i.dyn[E*2]?(L=!0,e.dyn=!0,_.dyn++):h[E*2+1]!==i.dyn[E*2+1]&&(e.dyn=!0),!e.attr&&(c[T]!==i.attr[T]||c[T+1]!==i.attr[T+1]||c[T+2]!==i.attr[T+2]||c[T+3]!==i.attr[T+3])&&(e.attr=!0),p&&(f[T]!==i.phys[T]||f[T+1]!==i.phys[T+1]||f[T+3]!==i.phys[T+3]||u[T+3]!==i.flow[T+3]?(L=!0,e.phys=!0,_.phys++):(f[T+2]!==i.phys[T+2]||u[T]!==i.flow[T]||u[T+1]!==i.flow[T+1]||u[T+2]!==i.flow[T+2])&&(e.phys=!0)),t&&d[E]!==i.occ[E]&&(e.occ=!0,x&&(L=!0,_.occ++)),b&&l[T]>0&&(L=!0,_.shell++),L){A=!0;const U=E%o,N=E/o|0;g[(N+ue>>4)*v+(U+ue>>4)]=1}}const R=this.touch,w=this.prevTouch;if((R.s>0||w.s>0)&&(R.s!==w.s||R.x!==w.x||R.y!==w.y)){A=!0,_.touch=1;for(const E of[R,w]){const T=Math.max(0,Math.floor((E.x-mi+ue)/Kt)),L=Math.min(v-1,Math.floor((E.x+mi+ue)/Kt)),U=Math.max(0,Math.floor((E.y-mi+ue)/Kt)),N=Math.min(this.tilesY-1,Math.floor((E.y+mi+ue)/Kt));for(let P=U;P<=N;P++)for(let q=T;q<=L;q++)g[P*v+q]=1}}if(!A)return this.tileDirty.fill(0),!1;const S=this.tilesY,k=this.tileDirty;for(let E=0;E<S;E++)for(let T=0;T<v;T++){let L=0;for(let U=-1;U<=1&&!L;U++){const N=E+U;if(!(N<0||N>=S))for(let P=-1;P<=1;P++){const q=T+P;if(q>=0&&q<v&&g[N*v+q]){L=1;break}}}k[E*v+T]=L}return!0}keep7(e){const t=this.vs,n=this.prev7;n.field.set(t.field),n.attr.set(t.attr),n.cls.set(t.cls),n.dyn.set(t.dyn),this.physOn&&(n.phys.set(this.dyn6.phys),n.flow.set(this.dyn6.flow)),e&&n.occ.set(this.occ),this.prevTouch.x=this.touch.x,this.prevTouch.y=this.touch.y,this.prevTouch.s=this.touch.s}snap(){this.vs.lastTick=-1}setTouch(e,t,n){this.touch.on=n,n&&(this.touch.x=e,this.touch.y=t),this.vs.touch.on=n,n&&(this.vs.touch.x=e,this.vs.touch.y=t)}spawnEvents(e){const t=this.vs.events,n=this.style,i=this.level,o=Math.min(t.count,i.shards>500?140:60);for(let r=0;r<o;r++){const c=t.count<=o?r:Math.floor(r*t.count/o),l=t.x[c]+.5,h=t.y[c]+.5,f=t.mat[c],u=n.mats[f]?.albedo??[1,1,1],d=n.id==="materials";if(t.kind[c]===Mi){const v=e.temp[t.y[c]*e.w+t.x[c]]>.6;if(d&&f===y.CRYSTAL){for(let g=0;g<3;g++){const p=Math.random()*Math.PI*2,x=4+Math.random()*6;this.shards.spawn(l,h,1.4,Math.cos(p)*x,Math.sin(p)*x-2,4+Math.random()*5,.7+Math.random()*.7,.22+Math.random()*.2,u[0]*.8+.2,u[1]*.8+.2,u[2]*.8+.2,NaN,NaN,1)}this.sparks.spawn(l,h,1.8,0,0,0,.45,1.1,u[0],u[1],u[2],NaN,NaN,3,0)}else if(d&&f===y.REPLICATOR){const g=Math.random()*Math.PI*2,p=1.5+Math.random()*2.5;this.shards.spawn(l,h,1.2,Math.cos(g)*p,Math.sin(g)*p,2+Math.random()*2,.9+Math.random()*.7,.26+Math.random()*.18,u[0],u[1],u[2],NaN,NaN,2,.6),Math.random()<.6&&this.sparks.spawn(l,h,1.6,(Math.random()-.5)*2,(Math.random()-.5)*2,1+Math.random(),1.4+Math.random()*1.2,.18,.5,.95,.75,NaN,NaN,1,-.15)}else if(d&&f===y.MESH){for(let g=0;g<2;g++){const p=Math.random()*Math.PI*2,x=2+Math.random()*4;this.shards.spawn(l,h,1,Math.cos(p)*x,Math.sin(p)*x-1,2+Math.random()*3,.6+Math.random()*.6,.2,.5,.52,.6,NaN,NaN,3)}this.sparks.spawn(l,h,1.3,(Math.random()-.5)*4,(Math.random()-.5)*4,1.5,.6,.2,.55,.7,1,NaN,NaN,2,.1)}else{const g=f===y.REPLICATOR?1:2;for(let p=0;p<g;p++){const x=Math.random()*Math.PI*2,b=2+Math.random()*5;this.shards.spawn(l,h,1.2,Math.cos(x)*b,Math.sin(x)*b-2,3+Math.random()*5,.7+Math.random()*.8,.16+Math.random()*.18,u[0],u[1],u[2])}}v&&this.sparks.spawn(l,h,1.5,(Math.random()-.5)*6,-3-Math.random()*4,2+Math.random()*3,.5+Math.random()*.5,.35,1,.45,.12)}else if(t.kind[c]===Pn){const v=Math.random()*Math.PI*2,g=2+Math.random()*2.5,p=d?f===y.CRYSTAL?3:f===y.REPLICATOR?1:f===y.MESH?2:0:0,x=p===2?g*1.8:g;this.sparks.spawn(l+Math.cos(v)*x,h+Math.sin(v)*x,2.5,0,0,0,.32,p===2?.25:.4,u[0]*.9+.2,u[1]*.9+.2,u[2]*.9+.2,l,h,p)}}const a=this.vs.field;for(let r=0;r<24;r++){const c=Math.random()*e.n|0;if(a[c*4+2]>170&&Math.random()<.5){const l=e.params.gx,h=e.params.gy;this.sparks.spawn(c%e.w+Math.random(),(c/e.w|0)+Math.random(),1+Math.random()*2,-l*3+(Math.random()-.5)*2,-h*3-Math.random()*3-(h===0?2:0),1+Math.random()*2,.8+Math.random()*.9,.22,1,.42+Math.random()*.2,.1)}}}spawnDebris(){const e=this.dyn6.debris,t=this.style;for(let n=0;n<e.count;n++){const i=e.mat[n],o=t.mats[i]?.albedo??[1,1,1],a=Math.random()*Math.PI*2,r=1.5+Math.random()*3;i===y.CRYSTAL?this.shards.spawn(e.x[n],e.y[n],1.6,Math.cos(a)*r,Math.sin(a)*r,3+Math.random()*4,.6+Math.random()*.6,.18+Math.random()*.14,o[0]*.8+.2,o[1]*.8+.2,o[2]*.8+.2,NaN,NaN,1):this.shards.spawn(e.x[n],e.y[n],1.4,Math.cos(a)*r,Math.sin(a)*r,2+Math.random()*3,.5+Math.random()*.5,.16,.5,.52,.6,NaN,NaN,3)}}packInstances(e){const t=this.vs,n=t.presence,i=t.visMat,o=this.gw,a=e.n,r=this.kindCount,c=this.style.id==="materials";r.fill(0);for(let v=0;v<a;v++){const g=i[v];if(g===0||n[v]<.02||c&&g!==y.MESH)continue;const p=ea[g];if(!(p<0)&&(r[p]++,g===y.MESH)){const b=v%o+1<o?e.type[v+1]:0,A=v+o<a?e.type[v+o]:0;(b===y.MESH||b===y.WALL)&&r[5]++,(A===y.MESH||A===y.WALL)&&r[5]++}}let l=0;for(let v=0;v<6;v++)this.kindOff[v]=l,l+=r[v];const h=this.kindOff.slice(),f=this.instF32,u=this.instU8,d=(v,g,p,x,b,A,_)=>{const R=h[v]++;f[R*5]=g,f[R*5+1]=p,f[R*5+2]=x,f[R*5+3]=b;const w=R*20+16;u[w]=_,u[w+1]=e.energy[A],u[w+2]=e.gene[A],u[w+3]=Math.min(255,e.temp[A]*255)|0};for(let v=0;v<a;v++){const g=i[v];if(g===0||n[v]<.02||c&&g!==y.MESH)continue;const p=ea[g];if(p<0)continue;const x=v%o,b=v/o|0;if(d(p,x,b,n[v],ph(v),v,g),g===y.MESH){const A=x+1<o?e.type[v+1]:0,_=v+o<a?e.type[v+o]:0;(A===y.MESH||A===y.WALL)&&d(5,x,b,n[v],0,v,g),(_===y.MESH||_===y.WALL)&&d(5,x,b,n[v],-Math.PI/2,v,g)}}return l}organicRows(){const e=this.vs.cls,t=this.gw;let n=!1,i=-1,o=-1;for(let a=0;a<e.length;a+=4){const r=e[a];if(r>0){const c=(a>>2)/t|0;i<0&&(i=c),o=c,r>40&&(n=!0)}}return n?[i,o]:null}bindCommon(e){const t=this.gl,n=e.u,i=this.style,o=this.level;if(t.useProgram(e.prog),t.uniformMatrix4fv(n.u_viewProj,!1,this.view.viewProj),t.uniform2f(n.u_grid,this.gw,this.gh),t.uniform1f(n.u_maxDepth,i.maxDepth),t.uniform4fv(n.u_iso,i.iso),t.uniform4f(n.u_touch,this.touch.x,this.touch.y,this.touch.s,3.5),t.uniform1f(n.u_time,this.time),t.uniform3fv(n.u_eye,this.view.eye),t.uniform3fv(n.u_lightDir,i.light.dir),t.uniform3fv(n.u_lightCol,i.light.color),this.fx8){if(this.setFx8(n),n.u_env8&&this.env8Tex){const r=Zo(i.light.dir);t.uniformMatrix3fv(n.u_key8,!1,r.key),t.uniformMatrix3fv(n.u_rim8,!1,r.rim),t.activeTexture(t.TEXTURE9),t.bindTexture(t.TEXTURE_CUBE_MAP,this.env8Tex),t.uniform1i(n.u_env8,9)}this.fx9&X.skyEnv&&this.setSky9(n),n.u_bounce8&&this.bnc8Tex&&(t.activeTexture(t.TEXTURE10),t.bindTexture(t.TEXTURE_2D,this.bnc8Tex),t.uniform1i(n.u_bounce8,10)),n.u_cell8&&(this.cell8Tex||this.bakeCell8(),t.activeTexture(t.TEXTURE11),t.bindTexture(t.TEXTURE_2D,this.cell8Tex),t.uniform1i(n.u_cell8,11))}if(this.fx10Built&&(this.setFx10(n),n.u_hist10&&(t.uniformMatrix4fv(n.u_prevVP10,!1,this.histVP),t.uniform4fv(n.u_histSub10,this.histSub),t.activeTexture(t.TEXTURE13),t.bindTexture(t.TEXTURE_2D,this.sceneB?this.sceneB.tex:this.texField),t.uniform1i(n.u_hist10,13)),n.u_cacheC&&this.light10)){t.activeTexture(t.TEXTURE12),t.bindTexture(t.TEXTURE_2D,this.light10.c),t.uniform1i(n.u_cacheC,12);const r=.5/o.cache,c=.5/this.light10.per,l=this.gw+ue*2,h=this.gh+ue*2;t.uniform4f(n.u_uvC10,(l+2*r)/(l+2*c),(h+2*r)/(h+2*c),(c-r)/(l+2*c),(c-r)/(h+2*c))}t.uniform1f(n.u_detail,o.detail),t.uniform1i(n.u_shadowSteps,o.shadowSteps),t.uniform4fv(n.u_mA,this.mats.A),t.uniform4fv(n.u_mB,this.mats.B),t.uniform3fv(n.u_mE,this.mats.E),t.uniform4fv(n.u_plate,i.plate),t.uniform1i(n.u_direct,this.direct?1:0),t.uniform1f(n.u_heatView,this.heatView?1:0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texField),t.uniform1i(n.u_field,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.texAttr),t.uniform1i(n.u_attr,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.texOcc),t.uniform1i(n.u_occ,2),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.texCls),t.uniform1i(n.u_cls,3),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,this.texDyn),t.uniform1i(n.u_dyn,4),n.u_phys&&(t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,this.texPhys),t.uniform1i(n.u_phys,7)),n.u_flow&&(t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,this.texFlow),t.uniform1i(n.u_flow,8)),n.u_grain10&&(this.grain10Tex||this.makeGrain10(),t.activeTexture(t.TEXTURE15),t.bindTexture(t.TEXTURE_2D,this.grain10Tex),t.uniform1i(n.u_grain10,15)),n.u_noise10&&(this.noise10Tex||this.makeNoise10(),t.activeTexture(t.TEXTURE14),t.bindTexture(t.TEXTURE_2D,this.noise10Tex),t.uniform1i(n.u_noise10,14)),t.uniform1f(n.u_wave,i.wave??0),t.uniform1f(n.u_shell,i.shell??0);const a=.5/o.cache;t.uniform4f(n.u_cacheRect,-ue-a,-ue-a,this.gw+ue+a,this.gh+ue+a),this.cache&&n.u_cacheA&&(t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,this.cache.a),t.uniform1i(n.u_cacheA,5),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,this.cache.b),t.uniform1i(n.u_cacheB,6))}draw(e,t,n){const i=this.gl;if(this.lost||i.isContextLost())return;const o=performance.now();this.gpuT?.frameStart(),this.dbgUpBytes=0,this.dbgPhysUp=!1;let a=this.mark("pre",o);this.applyQuality();const r=this.level,c=Math.min(Math.max(n,0),100)/1e3;this.time=(this.time+c)%3600,this.touch.s+=((this.touch.on?1:0)-this.touch.s)*(1-Math.exp(-c*14));const l=this.vs.update(e,Math.min(n,100));l?(this.shards.clear(),this.sparks.clear()):this.spawnEvents(e),this.quality.fine!==this.v7&&(this.quality.fine=this.v7,this.quality.scaleIdx=0),this.quality.v8=this.v7&&this.fx8!==0&&!this.off7.has("ng8"),this.quality.steady!==this.lean10&&(this.quality.steady=this.lean10,this.quality.scaleIdx=0,this.quality.shed=0,this.quality.newScene("",performance.now()),this.scale10=this.quality.scale,this.lean10&&(this.ebrOn=!1)),this.quality.rays10=(this.fx10On&Ke)!==0;{const O=this.quality.scale,z=c*.25;this.scale10=l||this.quality.forceScale!==void 0||this.syncBuild?O:this.scale10<O?Math.min(O,this.scale10+z):Math.max(O,this.scale10-z)}this.quality.v10=!this.lean10&&this.v7&&(this.fx10On&fc)!==0&&!this.off7.has("shed10"),this.fx10On&&this.easeShed10(c);const h=this.built&&!this.syncBuild;if(!this.built||this.physOn!==this.dynBuilt||this.v7!==this.v7Built||(this.v7&&!this.off7.has("shader"))!==this.v7Shader||this.fx8!==this.fx8Built||(this.fx9&-225)!==this.fx9Built?this.buildPrograms():(this.fx10On&~ni)!==this.fx10Built?this.buildPrograms(h):this.pend&&(this.pend.p.drop(),this.pend=null),this.earth12(!!e.ext?.plants&&this.style.id==="materials"),(this.fx9&(X.sky|X.terrain))===(X.sky|X.terrain)&&this.bakeTerrain9(),this.fx8&Ze.env&&this.bakeEnv8(),this.fx10On&ge.pbr&&this.bakeSh10(),this.fx9&X.sky&&this.bakeSky9(),this.physOn){const O=performance.now();this.dyn6.update(e,this.vs,Math.min(n,100),l,this.vs.touch),this.spawnDebris(),this.dyn6.idle&&this.physZero||(i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.texPhys),i.texSubImage2D(i.TEXTURE_2D,0,0,0,this.gw,this.gh,i.RGBA,i.UNSIGNED_BYTE,this.dyn6.phys),i.bindTexture(i.TEXTURE_2D,this.texFlow),i.texSubImage2D(i.TEXTURE_2D,0,0,0,this.gw,this.gh,i.RGBA,i.UNSIGNED_BYTE,this.dyn6.flow),this.physZero=this.dyn6.idle,this.dbgPhysUp=!0),this.physMs=this.physMs*.9+(performance.now()-O)*.1}const f=this.vs.presence,u=this.style.id==="nano"||this.style.id==="materials";if(this.style.id==="nano")for(let O=0;O<this.occ.length;O++)this.occ[O]=f[O]*255|0;else if(u){const O=this.vs.visMat;for(let z=0;z<this.occ.length;z++)this.occ[z]=O[z]===y.MESH?f[z]*255|0:0}const d=u,v={field:!0,attr:!0,cls:!0,dyn:!0,phys:!0,occ:!0};let g=!0,p=!0;this.v7&&(this.texValid&&this.cacheValid&&!l&&(v.field=v.attr=v.cls=v.dyn=v.phys=v.occ=!1,p=this.diff7(v,d),g=!1,this.ebrPlan(n),p=this.b2aPlan(p)||p),(!this.cacheValid||l)&&(g=!0,p=!0),l&&(this.ebrOn=!1,this.ebrBusyRun=0,this.ebrCalmRun=0),(!this.texValid||l)&&(v.field=v.attr=v.cls=v.dyn=v.occ=!0),this.off7.has("tiles")&&(g=!0,p=!0),this.skip.has("cache")&&this.cacheValid&&!l&&(g=!1,p=!1),this.off7.has("uploads")&&(v.field=v.attr=v.cls=v.dyn=v.phys=v.occ=!0)),i.activeTexture(i.TEXTURE0);let x=0;if(v.field){if(i.bindTexture(i.TEXTURE_2D,this.texField),this.fieldHalf){const O=this.vs.field,z=this.fieldF;for(let ae=0;ae<O.length;ae++)z[ae]=O[ae]*(1/255);i.texSubImage2D(i.TEXTURE_2D,0,0,0,this.gw,this.gh,i.RGBA,i.FLOAT,this.fieldF)}else i.texSubImage2D(i.TEXTURE_2D,0,0,0,this.gw,this.gh,i.RGBA,i.UNSIGNED_BYTE,this.vs.field);i.generateMipmap(i.TEXTURE_2D)}else x++;v.attr?(i.bindTexture(i.TEXTURE_2D,this.texAttr),i.texSubImage2D(i.TEXTURE_2D,0,0,0,this.gw,this.gh,i.RGBA,i.UNSIGNED_BYTE,this.vs.attr)):x++,v.cls?(i.bindTexture(i.TEXTURE_2D,this.texCls),i.texSubImage2D(i.TEXTURE_2D,0,0,0,this.gw,this.gh,i.RGBA,i.UNSIGNED_BYTE,this.vs.cls),i.generateMipmap(i.TEXTURE_2D)):x++,v.dyn?(i.bindTexture(i.TEXTURE_2D,this.texDyn),i.texSubImage2D(i.TEXTURE_2D,0,0,0,this.gw,this.gh,i.RG,i.FLOAT,this.vs.dyn)):x++,d&&(v.occ?(i.bindTexture(i.TEXTURE_2D,this.texOcc),i.texSubImage2D(i.TEXTURE_2D,0,0,0,this.gw,this.gh,i.RED,i.UNSIGNED_BYTE,this.occ),i.generateMipmap(i.TEXTURE_2D)):x++),this.uploadsSkipped=x,(v.field||v.cls)&&(this.bnc8Dirty=!0);{const O=this.gw*this.gh;let z=0;v.field&&(z+=O*(this.fieldHalf?16:4)),v.attr&&(z+=O*4),v.cls&&(z+=O*4),v.dyn&&(z+=O*8),d&&v.occ&&(z+=O),this.dbgPhysUp&&(z+=O*8),this.dbgUpBytes=z}this.v7&&(this.keep7(d),this.texValid=!0);let b=0;d&&(b=this.packInstances(e),i.bindBuffer(i.ARRAY_BUFFER,this.instBuf),i.bufferSubData(i.ARRAY_BUFFER,0,this.instU8,0,b*20),this.dbgUpBytes+=b*20),this.instCount=b,this.shards.step(c,e.params.gx,e.params.gy,14,1.2),this.sparks.step(c,e.params.gx,e.params.gy,2,1.8),e.ext?.fluid&&!this.water11&&(this.water11=new ah(i,this.gw,this.gh,ts));const A=!!e.ext?.fluid&&this.water11.prepare(e);e.ext?.plants&&!this.plants12&&(this.plants12=new mh(i,this.gw,this.gh,ts));const _=!this.skip.has("plantshadow"),R=!!e.ext?.plants&&!this.skip.has("plants")&&this.plants12.prepare(e,this.style.light.dir,{shadow:_}),w=this.shards.pack(!1),S=this.sparks.pack(!0);this.uploadMs=performance.now()-o,a=this.mark("upload",a);let k=0;const E=this.view;E.update();const T=E.viewM,L=[T[0],T[4],T[8]],U=[T[1],T[5],T[9]],N=this.v7&&!this.off7.has("b1");if(this.cache&&this.useCache){const O=this.cache,z=(this.fx10On&Ao)!==0;z?this.ensureLight10():this.light10Valid=!1,i.bindFramebuffer(i.FRAMEBUFFER,O.fb),i.viewport(0,0,O.w,O.h),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),i.activeTexture(i.TEXTURE5),i.bindTexture(i.TEXTURE_2D,null),i.activeTexture(i.TEXTURE6),i.bindTexture(i.TEXTURE_2D,null);const ae=this.P.cache;this.why7.full=!this.v7||g?1:0,this.why7.tiles=0;const H=[];if(this.light10Share=0,!this.v7||g)this.b2aCarry.fill(0),this.why7.b2a=0,N&&i.clear(i.COLOR_BUFFER_BIT),i.useProgram(ae.prog),this.bindCommon(ae),i.bindVertexArray(this.quad),i.drawArrays(i.TRIANGLE_STRIP,0,4),k++,this.cacheShare=this.cacheShare*.9+.1;else if(p){i.useProgram(ae.prog),this.bindCommon(ae),i.bindVertexArray(this.quad),i.enable(i.SCISSOR_TEST);const V=r.cache,j=this.tilesX,$=this.tilesY,G=this.tileDirty,ee=(se,J,oe)=>se>=oe?J:se*Kt*V;let W=0;for(let se=0;se<$;se++){let J=0;for(;J<j;){if(!G[se*j+J]){J++;continue}let oe=J;for(;oe+1<j&&G[se*j+oe+1];)oe++;let fe=se;const me=Te=>{for(let Ae=J;Ae<=oe;Ae++)if(!G[Te*j+Ae])return!1;return(J===0||!G[Te*j+J-1])&&(oe===j-1||!G[Te*j+oe+1])};for(;fe+1<$&&me(fe+1);)fe++;const Ee=ee(J,O.w,j),De=ee(oe+1,O.w,j),Se=ee(se,O.h,$),we=ee(fe+1,O.h,$);i.scissor(Ee,Se,De-Ee,we-Se),z&&H.push(Ee,Se,De-Ee,we-Se),i.drawArrays(i.TRIANGLE_STRIP,0,4),k++;for(let Te=se;Te<=fe;Te++)for(let Ae=J;Ae<=oe;Ae++)G[Te*j+Ae]=0,W++;J=oe+1}}i.disable(i.SCISSOR_TEST),this.cacheShare=this.cacheShare*.9+W/(j*$)*.1,this.why7.tiles=W}else this.cacheShare*=.9;if(z&&this.light10){const V=!this.v7||g;(V||!this.light10Valid||H.length)&&(k+=this.drawLight10(V?null:H))}this.cacheValid=!0,a=this.mark("cache",a)}this.fx8&Ze.bounce&&!this.shed8&&(this.bnc8Dirty||this.bake8Always||!this.bnc8Tex||this.bncLean!==this.lean10)&&(this.bakeBounce8(),k++,a=this.mark("bake8",a));const P=(this.fx10On&Ro)!==0&&this.scene!==null;if(P){if(this.sceneB||(this.sceneB=this.makeT(this.scene.w,this.scene.h,!0),this.histSub[0]=0),this.sceneB){const O=this.scene;this.scene=this.sceneB,this.sceneB=O}}else this.sceneB&&(this.freeT(this.sceneB),this.sceneB=null,this.histSub[0]=0);if(this.histOn=P&&this.sceneB!==null,this.fx10On&ge.taa){let O=0;const z=this.histVP,ae=this.view.viewProj;for(let H=0;H<16;H++)O=Math.max(O,Math.abs(z[H]-ae[H]));this.move10=O>1e-5?1:this.move10>.1?this.move10*.6:0}else this.move10=0;l&&(this.histSub[0]=0);const q=this.scene;i.bindFramebuffer(i.FRAMEBUFFER,q?q.fb:null);const M=this.v7?this.quality.scale:1,C=q&&this.lean10&&this.sub8?this.scale10:q&&this.sub8?this.ebrOn?Math.min(M,this.ebrScale):M:q&&this.ebrOn?Math.min(1,this.ebrScale/M):1,B=q?Math.max(1,Math.round(q.w*C)):this.canvas.width,Z=q?Math.max(1,Math.round(q.h*C)):this.canvas.height;this.sceneFrac=C,this.why7.ebr=C<1?1:0,i.viewport(0,0,B,Z),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),i.depthMask(!0),i.clear(N?i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT:i.DEPTH_BUFFER_BIT);let F=k,K=0;const Y=this.v7,Q=this.forceDensity!==void 0&&this.fx8!==0?this.forceDensity:r.density;this.meshPer8=Q;const ne=this.reliefMesh(Q),te=this.lean10&&this.dockTop>0&&!this.off7.has("dock10")?Math.max(0,Math.floor((E.cssH-this.dockTop-14)/E.cssH*Z)):0,ie=te>0?Math.max(0,Math.ceil((E.cssH-this.dockEnd+8)/E.cssH*Z)):0,Ce=O=>{const z=O?this.P.bgFar:this.P.bg;i.useProgram(z.prog),i.uniform1i(z.u.u_style,So[this.style.id]),i.uniform1i(z.u.u_direct,this.direct?1:0),this.fx8&&this.setFx8(z.u),O&&this.fx9&X.sky&&this.sky9Tex&&(this.ter9Detail=!(this.ebrOn&&!this.off7.has("shed9")),this.setSky9(z.u),i.uniformMatrix4fv(z.u.u_inv9,!1,E.inv),i.uniform3fv(z.u.u_eye9,E.eye),i.activeTexture(i.TEXTURE12),i.bindTexture(i.TEXTURE_CUBE_MAP,this.sky9Tex),i.uniform1i(z.u.u_sky9,12)),i.bindVertexArray(this.quad),O&&te>0&&this.fx9&X.sky&&this.sky9Tex?(i.enable(i.SCISSOR_TEST),i.scissor(0,te,B,Z-te),i.drawArrays(i.TRIANGLE_STRIP,0,4),ie>0&&(i.scissor(0,0,B,ie),i.drawArrays(i.TRIANGLE_STRIP,0,4),F++),this.ter9Detail=!1,this.setSky9(z.u),i.scissor(0,ie,B,Math.max(0,te-ie)),i.drawArrays(i.TRIANGLE_STRIP,0,4),i.disable(i.SCISSOR_TEST),this.ter9Detail=!0,F++):i.drawArrays(i.TRIANGLE_STRIP,0,4),F++},ke=()=>{if(!(d&&b>0)||this.skip.has("micro"))return;const O=this.P.nano;this.bindCommon(O);for(let z=0;z<6;z++){const ae=this.kindCount[z];if(!ae)continue;const V=this.style.id==="materials"&&(z===2||z===5)&&(r.detail<1||ae>2500)?z===2?6:7:z,j=this.fx8!==0&&!this.off7.has("hull8"),$=(j?this.micro8:this.micro)[V];Y&&(j?bc:Do)[V]&&!this.off7.has("cull")&&!this.off7.has("cull"+V)?i.enable(i.CULL_FACE):i.disable(i.CULL_FACE),i.bindVertexArray($.vao),i.bindBuffer(i.ARRAY_BUFFER,this.instBuf);const G=this.kindOff[z]*20;i.vertexAttribPointer(2,4,i.FLOAT,!1,20,G),i.vertexAttribPointer(3,4,i.UNSIGNED_BYTE,!0,20,G+16),i.uniform1i(O.u.u_kind,z),i.uniform1f(O.u.u_zBase,this.style.id==="materials"?.55:0),i.uniform1i(O.u.u_v5,this.style.id==="materials"?1:0),i.drawElementsInstanced(i.TRIANGLES,$.count,i.UNSIGNED_SHORT,0,ae),F++,K+=$.count/3*ae}i.disable(i.CULL_FACE)},Fe=()=>{this.bindCommon(this.P.surface),i.bindVertexArray(ne.vao),this.skip.has("surface")||i.drawElements(i.TRIANGLES,ne.count,ne.type,0),F++,K+=ne.count/3},Oe=()=>{if(this.veg9Count=0,this.fx9&X.veg&&this.fx9&X.terrain&&this.fx9&X.sky&&this.ground9Tex&&this.s9[4]>0&&!this.skip.has("veg")){const O=this.lean10;(O?!this.veg10Prog:!this.veg9Prog)&&(O?this.veg10Prog=Re(i,$o,Yc,"veg10"):this.veg9Prog=Re(i,$o,er,"veg9"));const z=O?this.veg10Prog:this.veg9Prog,ae=z.u,H=Ho[this.landscape]??Ho[0],V=7e3,j=ci.groundY,$=E.inv,G=E.eye;let ee=1/0,W=-1/0,se=1/0,J=-1/0;for(const[be,Xe]of[[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]]){const lt=Ks=>{const $i=$[3]*be+$[7]*Xe+$[11]*Ks+$[15];return[($[0]*be+$[4]*Xe+$[8]*Ks+$[12])/$i,($[1]*be+$[5]*Xe+$[9]*Ks+$[13])/$i,($[2]*be+$[6]*Xe+$[10]*Ks+$[14])/$i]},ct=lt(-1),Et=lt(1),Wt=Et[0]-ct[0],mt=Et[1]-ct[1],Tt=Et[2]-ct[2];let Bt=mt<-1e-6?(j-G[1])/mt:1/0;const Ms=Math.hypot(Wt,Tt)||1;Bt*Ms<V||(Bt=V/Ms);const ks=G[0]+Wt*Bt,Ss=G[2]+Tt*Bt;ee=Math.min(ee,ks),W=Math.max(W,ks),se=Math.min(se,Ss),J=Math.max(J,Ss)}J+=H.height*2.5;const oe=this.ebrOn&&!this.off7.has("shed9"),fe=oe?3e3:6e3;let me=22;const Ee=Math.max(1,(W-ee)*(J-se));Ee/(me*me)>fe&&(me=Math.sqrt(Ee/fe)),O&&me>22&&(me=22*Math.pow(1.25,Math.ceil(Math.log(me/22)/Math.log(1.25))));const De=Math.floor(ee/me)*me,Se=Math.floor(se/me)*me,we=Math.max(1,Math.ceil((W-De)/me)),Te=Math.max(1,Math.ceil((J-Se)/me)),Ae=we*Te;this.veg9Count=Ae,i.useProgram(z.prog),this.setSky9(ae),i.uniformMatrix4fv(ae.u_viewProj,!1,E.viewProj),i.uniform3fv(ae.u_eye,E.eye),i.uniform3fv(ae.u_camR,L),i.uniform4f(ae.u_grid9,De,Se,me,we),i.uniform4f(ae.u_veg9,this.time,this.s9[3],Math.min(1,this.s9[4]),V),i.uniform4f(ae.u_vegA9,H.grass[0],H.grass[1],H.grass[2],H.rocks),i.uniform4f(ae.u_vegB9,H.tip[0],H.tip[1],H.tip[2],H.alt_),i.uniform4f(ae.u_vegC9,H.alt[0],H.alt[1],H.alt[2],H.height),i.uniform4f(ae.u_vegD9,H.rock[0],H.rock[1],H.rock[2],H.density),i.uniform2f(ae.u_vegE9,H.maxH,H.maxSlope),i.uniform2f(ae.u_vegF9,this.fx9&X.shadows&&!oe?1:0,this.fx9&X.detail?1:0);{const be=E.viewProj;let Xe=1/0,lt=1/0,ct=-1/0,Et=-1/0;for(const[Tt,Bt]of[[0,0],[this.gw,0],[0,-this.gh],[this.gw,-this.gh]]){const Ms=be[3]*Tt+be[7]*Bt+be[11]*Is+be[15],ks=(be[0]*Tt+be[4]*Bt+be[8]*Is+be[12])/Ms,Ss=(be[1]*Tt+be[5]*Bt+be[9]*Is+be[13])/Ms;Xe=Math.min(Xe,ks),ct=Math.max(ct,ks),lt=Math.min(lt,Ss),Et=Math.max(Et,Ss)}const Wt=(ct-Xe)*.02,mt=(Et-lt)*.02;i.uniform4f(ae.u_occ9,Xe+Wt,lt+mt,ct-Wt,Et-mt)}i.enable(i.DEPTH_TEST),i.depthFunc(i.LEQUAL),i.depthMask(!0),i.disable(i.BLEND),i.bindVertexArray(this.quad),te>0&&(i.enable(i.SCISSOR_TEST),ie>0&&(i.scissor(0,0,B,ie),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,Ae),F++,K+=Ae*2),i.scissor(0,te,B,Z-te)),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,Ae),te>0&&i.disable(i.SCISSOR_TEST),F++,K+=Ae*2}};!Y||this.off7.has("order")?(Ce(!1),i.enable(i.DEPTH_TEST),i.depthFunc(i.LEQUAL),Fe(),a=this.mark("surface",a),ke()):(i.enable(i.DEPTH_TEST),i.depthFunc(i.LEQUAL),ke(),a=this.mark("micro",a),i.depthFunc(i.LESS),Fe(),this.off7.has("veg9late")||Oe(),i.depthFunc(i.LEQUAL),i.depthMask(!1),Ce(!0),i.depthMask(!0),a=this.mark("surface",a));const Pe=this.P.shell,ce=Pe&&r.detail>0&&(this.style.shell??0)>0?this.organicRows():null;if(Pe&&ce&&!this.skip.has("shell")){if(this.bindCommon(Pe),i.bindVertexArray(ne.vao),i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA),i.depthMask(!1),!Y||this.off7.has("shellrows"))i.drawElements(i.TRIANGLES,ne.count,ne.type,0);else{const O=Q,z=(this.gw+ue*2)*O,ae=(this.gh+ue*2)*O,H=Math.max(0,Math.floor((ce[0]-10+ue)*O)),V=Math.min(ae,Math.ceil((ce[1]+11+ue)*O));V>H&&i.drawElements(i.TRIANGLES,(V-H)*z*6,ne.type,H*z*6*4)}i.depthMask(!0),i.disable(i.BLEND),F++,K+=ne.count/3}if(Y?a=this.mark("shell",a):a=this.mark("micro",a),R&&_&&(F+=this.plants12.drawGround({viewProj:E.viewProj,lightDir:this.style.light.dir,quad:this.quad})),A&&!this.skip.has("water")&&(F+=this.water11.draw({viewProj:E.viewProj,eye:E.eye,lightDir:this.style.light.dir,lightCol:this.style.light.color,time:this.time,direct:this.direct,env:this.fx8&Ze.env?this.env8Tex:null,quad:this.quad}),a=this.mark("water",a)),R&&(F+=this.plants12.draw({viewProj:E.viewProj,eye:E.eye,lightDir:this.style.light.dir,lightCol:this.style.light.color,time:this.time,height:Z,wind:this.fx9&(X.rain|X.snow)?this.s9[3]:0,direct:this.direct,env:this.fx8&Ze.env?this.env8Tex:null,water:A?this.water11.state:null,shadow:_,leaves:!this.skip.has("leaves")}),a=this.mark("plants",a)),w+S>0&&!this.skip.has("particles")){i.bindVertexArray(this.partVao),i.bindBuffer(i.ARRAY_BUFFER,this.partBuf);const O=(z,ae,H)=>{i.bufferSubData(i.ARRAY_BUFFER,0,z.out,0,ae*ps),i.useProgram(H.prog),i.uniformMatrix4fv(H.u.u_viewProj,!1,E.viewProj),i.uniform3fv(H.u.u_camR,L),i.uniform3fv(H.u.u_camU,U),i.uniform3fv(H.u.u_eye,E.eye),i.uniform3fv(H.u.u_lightDir,this.style.light.dir),i.uniform3fv(H.u.u_lightCol,this.style.light.color),i.uniform1i(H.u.u_direct,this.direct?1:0),this.fx8&&this.setFx8(H.u),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,ae),F++,K+=ae*2};w&&(i.enable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),O(this.shards,w,this.P.shard)),S&&(i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE),i.depthMask(!1),O(this.sparks,S,this.P.spark),i.depthMask(!0)),i.disable(i.BLEND)}if((!Y||this.off7.has("order")||this.off7.has("veg9late"))&&Oe(),this.fx9&(X.rain|X.snow)&&this.s9[2]>0&&!this.skip.has("weather")){this.wx9Prog||(this.wx9Prog=Re(i,Wc,Xc,"weather9"));const O=this.wx9Prog,z=O.u,ae=(this.fx9&X.snow)!==0,H=this.ebrOn&&!this.off7.has("shed9"),V=Math.round((ae?900:1400)*Math.min(1,this.s9[2])*(H?.5:1));if(this.wx9Count=V,V>0){i.useProgram(O.prog),i.uniformMatrix4fv(z.u_viewProj,!1,E.viewProj),i.uniform3fv(z.u_eye,E.eye),i.uniform3fv(z.u_camR,L),i.uniform3fv(z.u_camU,U),i.uniform3f(z.u_camF,-T[2],-T[6],-T[10]);const j=Math.tan(E.fovy/2),$=Math.hypot(E.eye[0]-E.camera.cx,E.eye[1]+E.camera.cy,E.eye[2]-1.2);i.uniform4f(z.u_frus,j*(E.cssW/E.cssH),j,$*.15,$*3),i.uniform4f(z.u_wx9,this.time,ae?1:0,this.s9[3],2*j/E.cssH);const G=Ct[this.skyLook]??Ct[0],ee=this.style.light.color,W=ae?[.9,.2,.05]:[.5,.06,0];i.uniform3f(z.u_wxCol9,G.horizon[0]*W[0]+ee[0]*W[1]+W[2],G.horizon[1]*W[0]+ee[1]*W[1]+W[2],G.horizon[2]*W[0]+ee[2]*W[1]+W[2]),i.uniform1f(z.u_wxAmt9,Math.min(1,this.s9[2])),i.enable(i.DEPTH_TEST),i.depthFunc(i.LEQUAL),i.depthMask(!1),i.enable(i.BLEND),ae?i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA):i.blendFunc(i.ONE,i.ONE),i.bindVertexArray(this.quad),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,V),i.depthMask(!0),i.disable(i.BLEND),F++,K+=V*2}}else this.wx9Count=0;if(i.disable(i.DEPTH_TEST),a=this.mark("particles",a),q&&N&&q.depth&&i.invalidateFramebuffer(i.FRAMEBUFFER,[i.DEPTH_ATTACHMENT]),q){const O=r.bloom&&this.bloomA.length===3&&!this.skip.has("bloom");if(i.bindVertexArray(this.quad),O){const j=(J,oe,fe,me)=>{i.bindFramebuffer(i.FRAMEBUFFER,fe.fb),i.viewport(0,0,fe.w,fe.h),N&&i.clear(i.COLOR_BUFFER_BIT),i.useProgram(J.prog),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,oe),i.uniform1i(J.u.u_src,0),me(J.u),i.drawArrays(i.TRIANGLE_STRIP,0,4),F++},[$,G,ee]=this.bloomA,[,W,se]=this.bloomB;j(this.P.bright,q.tex,$,J=>{i.uniform2f(J.u_texel,.5/q.w,.5/q.h),i.uniform4f(J.u_sub,B/q.w,Z/q.h,(B-.5)/q.w,(Z-.5)/q.h)}),j(this.P.blur,$.tex,G,J=>i.uniform2f(J.u_dir,1/$.w,0)),j(this.P.blur,G.tex,W,J=>i.uniform2f(J.u_dir,1/G.w,0)),j(this.P.blur,W.tex,G,J=>i.uniform2f(J.u_dir,0,1/G.h)),j(this.P.blur,G.tex,ee,J=>i.uniform2f(J.u_dir,1/G.w,0)),j(this.P.blur,ee.tex,se,J=>i.uniform2f(J.u_dir,0,1/ee.h)),j(this.P.blur,se.tex,ee,J=>i.uniform2f(J.u_dir,2/ee.w,0)),j(this.P.blur,ee.tex,se,J=>i.uniform2f(J.u_dir,0,2/ee.h))}const z=this.fx10On,ae=(z&ge.vol)!==0&&this.drawAir10(q.w,q.h);ae?F++:this.airT&&!(z&ge.vol)&&(this.freeT(this.airT),this.airT=null);const H=(z&ge.p3)!==0;this.p3Now!==H&&(this.p3Now=H,i.drawingBufferColorSpace=H?"display-p3":"srgb"),i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,this.canvas.width,this.canvas.height),N&&(i.depthMask(!0),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT));const V=this.compFor(ae?z:z&-65);if(i.useProgram(V.prog),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,q.tex),i.uniform1i(V.u.u_scene,0),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,O?this.bloomA[1].tex:q.tex),i.uniform1i(V.u.u_bloom1,1),i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,O?this.bloomB[2].tex:q.tex),i.uniform1i(V.u.u_bloom2,2),i.uniform1f(V.u.u_bloom,O?this.style.bloom:0),i.uniform1f(V.u.u_exposure,this.style.exposure),i.uniform4f(V.u.u_sub,B/q.w,Z/q.h,(B-.5)/q.w,(Z-.5)/q.h),this.fx8&&this.setFx8(V.u),V!==this.P.comp&&(this.setFx10(V.u),V.u.u_texel10&&i.uniform2f(V.u.u_texel10,1/q.w,1/q.h),V.u.u_air10&&this.airT&&(i.activeTexture(i.TEXTURE3),i.bindTexture(i.TEXTURE_2D,this.airT.tex),i.uniform1i(V.u.u_air10,3),V.u.u_airPx10&&i.uniform2f(V.u.u_airPx10,1/this.airT.w,1/this.airT.h))),this.fx8&Ze.haze){const j=this.style.light.dir,$=400,G=E.viewProj,ee=this.gw/2+j[0]*$,W=-this.gh/2+j[1]*$,se=j[2]*$,J=G[0]*ee+G[4]*W+G[8]*se+G[12],oe=G[1]*ee+G[5]*W+G[9]*se+G[13],fe=G[3]*ee+G[7]*W+G[11]*se+G[15];fe>.001?i.uniform3f(V.u.u_sun,J/fe*.5+.5,oe/fe*.5+.5,1):i.uniform3f(V.u.u_sun,.5,1.5,.5)}i.drawArrays(i.TRIANGLE_STRIP,0,4),N&&i.invalidateFramebuffer(i.FRAMEBUFFER,[i.DEPTH]),F++}this.histOn&&q&&(this.histVP.set(E.viewProj),this.histSub[0]=B/q.w,this.histSub[1]=Z/q.h,this.histSub[2]=1/q.w,this.histSub[3]=1/q.h),i.bindVertexArray(null),a=this.mark("post",a),this.gpuT?.frameEnd(),this.drawCalls=F,this.tris=Math.round(K),this.frameMs=performance.now()-o}ebrPlan(e){const t=this.tileDirty,n=t.length;let i=0;for(let c=0;c<n;c++)i+=t[c];const o=this.v7&&!this.off7.has("ebr")&&!this.lean10,a=o&&!this.why7.touch&&i>=n*Jo;a&&(this.ebrBusyN++,e>=25&&e<=250&&(this.ebrMisses.push(this.ebrBusyN),this.ebrMisses.length>3&&this.ebrMisses.shift(),this.ebrMisses.length===3&&this.ebrBusyN-this.ebrMisses[0]<120&&(this.ebrArmed=!0)));const r=this.ebrArmed||this.off7.has("ebrarm");a&&r?(this.ebrBusyRun++,this.ebrCalmRun=0):a||(this.ebrCalmRun++,this.ebrBusyRun=0),!this.ebrOn&&r&&this.ebrBusyRun>=this.ebrIn?this.ebrOn=!0:this.ebrOn&&this.ebrCalmRun>=this.ebrOut&&(this.ebrOn=!1),o||(this.ebrOn=!1)}get ebrMissCount(){return this.ebrMisses.length}b2aPlan(e){const t=this.tileDirty,n=this.b2aCarry,i=t.length;let o=!1;for(let l=0;l<i;l++)n[l]&&(t[l]=1,o=!0);if(!e&&!o)return!1;this.b2aParity^=1;let a=0;for(let l=0;l<i;l++)a+=t[l];const r=this.v7&&!this.off7.has("b2a")&&!this.why7.touch&&a>=i*Jo;this.why7.b2a=r?1:0;const c=this.tilesX;for(let l=0;l<i;l++){const h=r&&t[l]===1&&((l/c|0)&1)===this.b2aParity;n[l]=h?1:0,h&&(t[l]=0)}return!0}invalidate7(){this.cacheValid=!1,this.texValid=!1}bakeEnv8(){const e=this.gl,t=this.style,n=(this.fx9&X.skyEnv)!==0,i=n&&(this.fx9&X.terrain)!==0,o=`${t.light.dir.join()}|${t.light.color.join()}|${this.s8[0]}`+(n?`|sky${this.skyLook}|${this.s9[0]}|st${this.storm9().toFixed(2)}|cl${this.fx9&X.clouds?this.s9[5].toFixed(2):0}`:"")+(i?`|ter${this.s9[1]}|${this.fx9&X.ground}|L${this.landscape}|V${this.view.vista}`:"");if(o===this.env8Key&&this.env8Tex)return;const a=n?Uo(X.sky|X.skyEnv|(i?X.terrain|this.fx9&X.ground:0)):"";let r=this.env8Progs.get(a);r||(r=Re(e,vt,a?Io.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+a):Io,"env8-bake"),this.env8Progs.set(a,r)),this.env8Prog=r,this.env8Tex||(this.env8Tex=e.createTexture(),e.bindTexture(e.TEXTURE_CUBE_MAP,this.env8Tex),e.texStorage2D(e.TEXTURE_CUBE_MAP,6,e.RGBA8,128,128),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.env8Fb=e.createFramebuffer()),this.env8Key=o;const c=this.env8Prog,l=c.u,h=Zo(t.light.dir);e.useProgram(c.prog),e.uniform3fv(l.u_lightCol,t.light.color),e.uniformMatrix3fv(l.u_key8,!1,h.key),e.uniformMatrix3fv(l.u_rim8,!1,h.rim),this.setFx8(l),n&&this.setSky9(l),e.bindFramebuffer(e.FRAMEBUFFER,this.env8Fb),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.bindVertexArray(this.quad);for(let f=0;f<6;f++){const u=128>>f;e.viewport(0,0,u,u),e.uniform1f(l.u_size,u),e.uniform1f(l.u_rough,f/5*(f/5));for(let d=0;d<6;d++)e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+d,this.env8Tex,f),e.uniform1i(l.u_face,d),e.drawArrays(e.TRIANGLE_STRIP,0,4)}e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null)}bakeSh10(){if(this.sh10Key===this.env8Key&&this.sh10Key)return;this.sh10Key=this.env8Key;const e=this.gl,t=16,n=this.env8Prog,i=n.u,o=e.createTexture(),a=e.createFramebuffer();e.activeTexture(e.TEXTURE15),e.bindTexture(e.TEXTURE_2D,o),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,t,t),e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o,0),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.useProgram(n.prog),e.uniform3f(i.u_lightCol,0,0,0),e.viewport(0,0,t,t),e.uniform1f(i.u_size,t),e.uniform1f(i.u_rough,.5),e.bindVertexArray(this.quad);const r=[];for(let c=0;c<6;c++){e.uniform1i(i.u_face,c),e.drawArrays(e.TRIANGLE_STRIP,0,4);const l=new Uint8Array(t*t*4);e.readPixels(0,0,t,t,e.RGBA,e.UNSIGNED_BYTE,l),r.push(l)}e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,null),e.deleteFramebuffer(a),e.deleteTexture(o),this.sh10.set(uc(r,t)),this.sh10Bakes++}bakeSky9(){const e=this.gl,t=this.style,n=(this.fx9&X.terrain)!==0,i=`${t.light.dir.join()}|${t.light.color.join()}|${this.skyLook}|st${this.storm9().toFixed(2)}|cl${this.fx9&X.clouds?this.s9[5].toFixed(2):0}`+(n?`|ter${this.s9[1]}|${this.fx9&X.ground}|L${this.landscape}|V${this.view.vista}`:"");if(i===this.sky9Key&&this.sky9Tex)return;const o=n?`#define V9_TERRAIN 1
`+(this.fx9&X.ground?`#define V9_GROUND 1
`:""):"";let a=this.sky9Progs.get(o);a||(a=Re(e,vt,o?Bo.replace(`precision highp float;
`,`precision highp float;
`+o):Bo,"sky9-bake"),this.sky9Progs.set(o,a)),this.sky9Prog=a,this.sky9Tex||(this.sky9Tex=e.createTexture(),e.bindTexture(e.TEXTURE_CUBE_MAP,this.sky9Tex),e.texStorage2D(e.TEXTURE_CUBE_MAP,1,e.RGBA8,128,128),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.sky9Fb=e.createFramebuffer()),this.sky9Key=i;const r=this.sky9Prog,c=r.u;e.useProgram(r.prog),this.setSky9(c),e.bindFramebuffer(e.FRAMEBUFFER,this.sky9Fb),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.bindVertexArray(this.quad),e.viewport(0,0,128,128),e.uniform1f(c.u_size,128);for(let l=0;l<6;l++)e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+l,this.sky9Tex,0),e.uniform1i(c.u_face,l),e.drawArrays(e.TRIANGLE_STRIP,0,4);e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),this.sky9Bakes++}bakeTerrain9(){const e=$t[this.landscape]?this.landscape:0;if(this.ridge9Tex&&this.ground9Tex&&this.ter9Kind===e)return;const t=this.gl;this.ridge9Tex&&t.deleteTexture(this.ridge9Tex),this.ground9Tex&&t.deleteTexture(this.ground9Tex),this.ter9Kind=e;const n=Re(t,vt,Rc(e),"terrain9-bake"),i=t.createFramebuffer(),o=(a,r,c,l,h,f)=>{const u=t.createTexture();return t.bindTexture(t.TEXTURE_2D,u),t.texStorage2D(t.TEXTURE_2D,c,f,a,r),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,c>1?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,l),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,h),u};this.ridge9Tex=o(xn,2,1,t.REPEAT,t.CLAMP_TO_EDGE,t.RGBA16F),t.texSubImage2D(t.TEXTURE_2D,0,0,0,xn,2,t.RGBA,t.FLOAT,Zc(e)),this.ground9Tex=o(512,512,10,t.REPEAT,t.REPEAT,t.RGBA8),t.useProgram(n.prog),t.bindFramebuffer(t.FRAMEBUFFER,i),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.bindVertexArray(this.quad),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.ground9Tex,0),t.viewport(0,0,512,512),t.uniform2f(n.u.u_size,512,512),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.bindVertexArray(null),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,this.ground9Tex),t.generateMipmap(t.TEXTURE_2D),t.deleteFramebuffer(i),t.deleteProgram(n.prog),this.ter9Bakes++}makeGrain10(){const e=this.gl,t=64,n=8,i=t*n,o=new Float32Array(i*i*4),a=l=>l-Math.floor(l),r=new Float32Array(t*t),c=new Float32Array(t*t);for(let l=0;l<t;l++)for(let h=0;h<t;h++)r[l*t+h]=a(Math.sin(h*127.1+l*311.7)*43758.5453),c[l*t+h]=a(Math.sin(h*269.5+l*183.3)*43758.5453);for(let l=0;l<i;l++)for(let h=0;h<i;h++){const f=(h+.5)/n,u=(l+.5)/n,d=Math.floor(f),v=Math.floor(u),g=f-d,p=u-v;let x=9,b=1,A=0,_=0;for(let k=-1;k<=1;k++)for(let E=-1;E<=1;E++){const T=(v+k+t)%t*t+(d+E+t)%t,L=r[T],U=E+L*.72+.14-g,N=k+c[T]*.72+.14-p,P=.42+.16*L,q=(U*U+N*N)/(P*P);q<x&&(x=q,b=P,A=U,_=N)}const R=Math.sqrt(Math.max(0,1-x)),w=x<1?1.27/(b*b*Math.max(R,.18)):0,S=(l*i+h)*4;o[S]=R,o[S+1]=A*w,o[S+2]=_*w,o[S+3]=b}this.grain10Tex=e.createTexture(),e.activeTexture(e.TEXTURE15),e.bindTexture(e.TEXTURE_2D,this.grain10Tex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,i,i,0,e.RGBA,e.FLOAT,o),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.REPEAT)}makeNoise10(){const e=this.gl,t=256,n=new Uint8Array(t*t),i=o=>o-Math.floor(o);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let r=i(a*.1031),c=i(o*.1031),l=r;const h=r*(c+33.33)+c*(l+33.33)+l*(r+33.33);r+=h,c+=h,l+=h,n[o*t+a]=Math.round(i((r+c)*l)*255)}this.noise10Tex=e.createTexture(),e.activeTexture(e.TEXTURE14),e.bindTexture(e.TEXTURE_2D,this.noise10Tex),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texStorage2D(e.TEXTURE_2D,1,e.R8,t,t),e.texSubImage2D(e.TEXTURE_2D,0,0,0,t,t,e.RED,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.REPEAT)}bakeBounce8(){const e=this.gl,t=this.lean10,n=t?2:this.bnc8Res;t!==this.bncLean&&(this.bnc8Tex&&(e.deleteTexture(this.bnc8Tex),e.deleteFramebuffer(this.bnc8Fb),this.bnc8Tex=null,this.bnc8Fb=null),this.bncLean=t),(t?!this.bnc10Prog:!this.bnc8Prog)&&(t?this.bnc10Prog=Re(e,vt,Sc,"bounce10-bake"):this.bnc8Prog=Re(e,vt,Za,"bounce8-bake")),this.bnc8Tex||(this.bnc8Tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.bnc8Tex),e.texStorage2D(e.TEXTURE_2D,1,this.hdr?e.RGBA16F:e.RGBA8,this.gw*n,this.gh*n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.bnc8Fb=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.bnc8Fb),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.bnc8Tex,0));const i=t?this.bnc10Prog:this.bnc8Prog,o=i.u;e.useProgram(i.prog),e.bindFramebuffer(e.FRAMEBUFFER,this.bnc8Fb),e.viewport(0,0,this.gw*n,this.gh*n),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.uniform2f(o.u_grid,this.gw*n,this.gh*n),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.texField),e.uniform1i(o.u_field,0),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,this.texCls),e.uniform1i(o.u_cls,3),t&&(e.uniform2f(o.u_cells,this.gw,this.gh),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.texAttr),e.uniform1i(o.u_attr,1)),e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),this.bnc8Dirty=!1,this.bnc8Bakes++}bakeCell8(){const e=this.gl,t=Math.ceil((this.gw+ue*2)*.62)+34,n=Math.ceil((this.gh+ue*2)*.62)+34,i=Re(e,vt,Lc,"cell8-bake"),o=!!e.getExtension("EXT_color_buffer_float");this.cell8Tex=e.createTexture(),e.activeTexture(e.TEXTURE11),e.bindTexture(e.TEXTURE_2D,this.cell8Tex),e.texStorage2D(e.TEXTURE_2D,1,o?e.RG32F:e.RG16F,t,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST);const a=e.createFramebuffer(),r=e.getParameter(e.FRAMEBUFFER_BINDING),c=e.getParameter(e.VIEWPORT),l=e.getParameter(e.CURRENT_PROGRAM);e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.cell8Tex,0),e.useProgram(i.prog),e.viewport(0,0,t,n);const h=e.isEnabled(e.BLEND),f=e.isEnabled(e.DEPTH_TEST),u=e.isEnabled(e.SCISSOR_TEST);e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST);const d=e.getParameter(e.VERTEX_ARRAY_BINDING);e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindVertexArray(d),h&&e.enable(e.BLEND),f&&e.enable(e.DEPTH_TEST),u&&e.enable(e.SCISSOR_TEST),e.bindFramebuffer(e.FRAMEBUFFER,r),e.viewport(c[0],c[1],c[2],c[3]),e.useProgram(l),e.deleteFramebuffer(a),e.deleteProgram(i.prog),this.cell8Bakes++}readCache(){const e=this.cache;if(!e||!this.useCache)return null;const t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,e.fb);const n=[];for(const i of[t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]){t.readBuffer(i);const o=new Float32Array(e.w*e.h*4);t.readPixels(0,0,e.w,e.h,t.RGBA,t.FLOAT,o),n.push(o)}return t.readBuffer(t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.FRAMEBUFFER,null),n}readFrame(){const e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null);const t=new Uint8Array(this.canvas.width*this.canvas.height*4);return e.readPixels(0,0,this.canvas.width,this.canvas.height,e.RGBA,e.UNSIGNED_BYTE,t),t}stats(){return{renderer:"engine",engine:this.v7?"v7":"v6",fx8:this.fx8,shed8:this.shed8,v7:this.v7,cacheShare:+this.cacheShare.toFixed(3),uploadsSkipped:this.uploadsSkipped,dynamics:this.physOn,physMs:+this.physMs.toFixed(2),style:this.style.id,quality:this.level.name,qualityMode:this.quality.mode,qualityScale:this.v7?this.quality.scale:1,thermalHold:this.quality.thermal,buffer:[this.canvas.width,this.canvas.height],hdr:this.hdr,draws:this.drawCalls,triangles:this.tris,instances:this.instCount,shards:this.shards.count,sparks:this.sparks.count,cpuMs:Math.round(this.frameMs*100)/100,uploadMs:Math.round(this.uploadMs*100)/100,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}class ir{constructor(e,t){m(this,"ext");m(this,"open",null);m(this,"frame",[]);m(this,"pending",[]);m(this,"free",[]);m(this,"ms",{});m(this,"total",0);m(this,"frames",0);m(this,"disjoint",0);m(this,"winSum",0);m(this,"winN",0);this.gl=e,this.ext=t}resetWindow(){this.winSum=0,this.winN=0}static create(e){const t=e.getExtension("EXT_disjoint_timer_query_webgl2");return t?new ir(e,t):null}q(){return this.free.pop()??this.gl.createQuery()}frameStart(){this.poll(),this.frame=[],this.begin("pre")}begin(e){if(this.pending.length>6){this.open=null;return}const t=this.q();this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT,t),this.open={name:e,q:t}}lap(e){this.open&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.frame.push({name:e,q:this.open.q}),this.begin("next"))}frameEnd(){this.open&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.frame.push({name:"tail",q:this.open.q}),this.open=null),this.frame.length&&this.pending.push(this.frame),this.frame=[]}poll(){const e=this.gl;for(;this.pending.length;){const t=this.pending[0];if(!e.getQueryParameter(t[t.length-1].q,e.QUERY_RESULT_AVAILABLE))break;this.pending.shift();const n=e.getParameter(this.ext.GPU_DISJOINT_EXT);n&&this.disjoint++;const i={};let o=0;for(const{name:a,q:r}of t){const c=e.getQueryParameter(r,e.QUERY_RESULT);this.free.push(r),!n&&(i[a]=(i[a]??0)+c/1e6,o+=c/1e6)}if(!n){for(const a of Object.keys(i))this.ms[a]=(this.ms[a]??i[a])*.9+i[a]*.1;this.total=this.frames?this.total*.9+o*.1:o,this.frames++,this.winSum+=o,this.winN++}}}}function xh(s,e){if(!s.length)return NaN;const t=[...s].sort((i,o)=>i-o),n=Math.min(t.length-1,Math.max(0,Math.ceil(e*t.length)-1));return t[n]}const bh="morph-v12",yh=["morph","morph-v11"],es="saves";function _h(){return new Promise((s,e)=>{const t=indexedDB.open(bh,1);t.onupgradeneeded=()=>{t.result.objectStoreNames.contains(es)||t.result.createObjectStore(es,{keyPath:"id"})},t.onsuccess=()=>s(t.result),t.onerror=()=>e(t.error??new Error("IndexedDB unavailable"))})}async function Hi(s,e){const t=await _h();try{return await new Promise((n,i)=>{const o=t.transaction(es,s),a=e(o.objectStore(es));o.oncomplete=()=>n(a.result),o.onerror=()=>i(o.error??new Error("Storage error")),o.onabort=()=>i(o.error??new Error("Storage aborted (quota?)"))})}finally{t.close()}}const yn=s=>Hi("readwrite",e=>e.put(s)).then(()=>{}),wh=s=>Hi("readonly",e=>e.get(s)),Eh=s=>Hi("readwrite",e=>e.delete(s)).then(()=>{});async function nr(){return(await Hi("readonly",e=>e.getAll())??[]).map(({bytes:e,...t})=>({...t,size:e.byteLength})).sort((e,t)=>t.createdAt.localeCompare(e.createdAt))}async function Th(){let s=0;for(const e of yh)s+=await Ah(e);return s}async function Ah(s){const e=await new Promise(t=>{const n=indexedDB.open(s);n.onupgradeneeded=()=>n.transaction?.abort(),n.onsuccess=()=>t(n.result),n.onerror=()=>t(null)});if(!e)return 0;try{if(!e.objectStoreNames.contains(es))return 0;const t=await new Promise((o,a)=>{const r=e.transaction(es,"readonly").objectStore(es).getAll();r.onsuccess=()=>o(r.result),r.onerror=()=>a(r.error??new Error("Storage error"))}),n=new Set((await nr()).map(o=>o.id));let i=0;for(const o of t){const a=o.id==="autosave",r=s!=="morph",c=a?r?"v11-autosave":"older-autosave":o.id;n.has(c)||(await yn({...o,id:c,name:a?r?"v11 autosave":"Older autosave":o.name}),i++)}return i}finally{e.close()}}async function Rh(){try{return await navigator.storage?.persist?.()??!1}catch{return!1}}const pt=s=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,Lt={zoomOut:pt('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6"/>'),expand:pt('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),collapse:pt('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),draw:pt('<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16l-1 4z"/>'),erase:pt('<path d="M7 21h10M5 15l7-7 6 6-5 5H9z"/><path d="M12 8l3-3 6 6-3 3"/>'),cut:pt('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>'),heat:pt('<path d="M12 22a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-3-2 2-3 4-3 7a6 6 0 0 0 6 6z"/>'),cool:pt('<path d="M12 2v20M4.9 6l14.2 12M19.1 6L4.9 18M9 4l3 2 3-2M9 20l3-2 3 2"/>'),push:pt('<path d="M5 12h14M13 6l6 6-6 6"/>'),play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l13-7.5z"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',step:pt('<path d="M6 5v14l9-7zM18 5v14"/>'),reset:pt('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),menu:pt('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>')},nn=1e3/60,ta=16,Mh=3e3,kh=2e4,Ut=typeof location<"u"&&/^\/morph\/(index\.html)?$/.test(location.pathname)?"morph.main.":typeof location<"u"&&/^\/morph\/v9\//.test(location.pathname)?"morph.v9p.":typeof location<"u"&&/^\/morph\/v10\//.test(location.pathname)?"morph.v10p.":typeof location<"u"&&/^\/morph\/v11\//.test(location.pathname)?"morph.v11p.":typeof location<"u"&&/^\/morph\/v12\//.test(location.pathname)?"morph.v12p.":"morph.",sa=Ut+"v8.sustain",ia=Ut+"v8.touch",na=20;function oa(s,e){const t=c=>c>0?c.toFixed(1):"n/a",n=[...new Set(s.cells.map(c=>c.name))],i=s.cells.reduce((c,l)=>Math.max(c,l.round),0),o=s.done?"completed":s.stopped?`stopped early by the Stop button after ${s.cells.length} scene-minutes`:`did not finish: the page stopped after ${s.cells.length} of ${s.rounds*Math.max(n.length,6)} scene-minutes (last saved ${s.saved.slice(11,16)} UTC)`,a=[`MORPH v${s.v} sustained run ${s.started.slice(0,16).replace("T"," ")} UTC: ${o}`,`Device: ${s.ua.replace(/^Mozilla\/5\.0 /,"").slice(0,110)}`,`v8 effects ${s.fx}${s.fx9!==void 0?`, v9 environment ${s.fx9}`:""}, surface mesh ${s.mesh}; Auto quality as in normal use, running the whole time; sim 1x; each scene ${Math.round(s.perSceneMs/1e3)} s per round, ${s.rounds} rounds${e!==void 0?` (${e.toFixed(1)} min in all)`:""}`,`Screen kept awake: ${s.wake}; graphics context lost: ${s.lost} time(s)${s.cells.some(c=>c.hidden)?"; the page was hidden during at least one scene (marked *)":""}`,"Per cell: fps (p95 frame ms, CPU ms per frame) and the quality Auto held at the end of that minute; + marks a sustained-load hold:",`Scene               ${Array.from({length:i},(c,l)=>`round ${l+1}`.padEnd(28)).join("| ")}`];for(const c of n)a.push(`${c.padEnd(19)} ${Array.from({length:i},(l,h)=>{const f=s.cells.find(u=>u.name===c&&u.round===h+1);return(f?`${t(f.fps)} (${Math.round(f.p95)}, ${t(f.work)}) ${f.level}${f.hold?"+":""}${f.hidden?"*":""}`:"-").padEnd(28)}).join("| ")}`);const r=c=>{const l=s.cells.filter(h=>h.round===c&&!h.hidden);return l.length?l.reduce((h,f)=>h+f.fps,0)/l.length:0};if(a.push(`Average fps by round: ${Array.from({length:i},(c,l)=>`${l+1}: ${t(r(l+1))}`).join(", ")}`),i>=2){const c=r(1),l=r(i);c>0&&l>0&&a.push(`Last round against the first: ${l>=c?"+":""}${((l-c)/c*100).toFixed(1)}% fps; Auto steps in all: ${s.cells.reduce((h,f)=>h+f.steps,0)}`)}return a.join(`
`)}const aa=30,hs=[.25,.5,1,2,4],Sh=[y.FEED,y.CRYSTAL,y.MESH,y.REPLICATOR,y.WALL,y.HEATER],Lh={[y.FEED]:"radial-gradient(circle at 35% 30%, #d9b27a, #8a6438)",[y.CRYSTAL]:"linear-gradient(135deg, #e8fbff 0%, #6fdcff 45%, #2a6f9c 100%)",[y.MESH]:"linear-gradient(160deg, #f2eeff 0%, #a497d8 40%, #4b3f82 100%)",[y.REPLICATOR]:`radial-gradient(circle at 40% 40%, #fff 0 12%, rgb(${Oa(2).map(s=>s|0).join(",")}) 30%, #12331f 100%)`,[y.WALL]:"linear-gradient(160deg, #5c6478, #2a3040)",[y.HEATER]:"radial-gradient(circle at 50% 50%, #fff3c0 0 10%, #ff9a30 35%, #ff2d55 100%)"},Fh=[{id:"water",name:"Water",rel:1,sw:"radial-gradient(circle at 35% 30%, #d8f1ff 0 12%, #4aa3e8 40%, #174a86 100%)"},{id:"oil",name:"Oil",rel:3,sw:"radial-gradient(circle at 35% 30%, #ffe9b0 0 12%, #dc9a2c 45%, #7a430c 100%)"},{id:"ice",name:"Ice",rel:6,sw:"linear-gradient(135deg, #ffffff 0%, #cfe9f7 45%, #86b4d2 100%)"},{id:"steam",name:"Steam",rel:6,sw:"radial-gradient(circle at 50% 55%, #eef2f7 0 20%, #98a4b5 70%, #5a6473 100%)"}].filter(s=>s.rel<=Dn),vi=(s,e="")=>`<svg class="sw seed" viewBox="0 0 16 16" aria-hidden="true"><path d="${s}" fill="none" stroke="#5f9a3c" stroke-width="1.5" stroke-linecap="round"/>${e}</svg>`,Dh=[vi("M8 15C8 10 6 6 3 3M8 15C8 9 8.5 5 9 1.500M8 15C8.500 11 10 7 13.500 5",""),vi("M8 15C8 9 8 5 12 2M8 12L4 10M8 12L12 11M8 9L4.500 7M8 9L12 8M8.500 6L6 4",""),vi("M8 15V7M8 12L5 10",'<g fill="#f0507c"><circle cx="8" cy="2.700" r="2"/><circle cx="5.700" cy="4.600" r="2"/><circle cx="10.300" cy="4.600" r="2"/><circle cx="6.700" cy="7" r="2"/><circle cx="9.300" cy="7" r="2"/></g><circle cx="8" cy="5" r="1.300" fill="#ffd75e"/>'),'<svg class="sw seed" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 15V7" stroke="#8a5f3c" stroke-width="2" stroke-linecap="round"/><g fill="#5f9a3c"><circle cx="8" cy="4" r="3.300"/><circle cx="4.600" cy="6.500" r="2.600"/><circle cx="11.400" cy="6.500" r="2.600"/></g></svg>',vi("M3 15C3 9 12 12 12 7C12 3 7 3 7 6",'<g fill="#8f6bea"><circle cx="12.500" cy="6" r="2"/></g><g fill="#5f9a3c"><circle cx="4" cy="10.500" r="1.700"/><circle cx="9.500" cy="11.500" r="1.700"/></g>'),'<svg class="sw seed" viewBox="0 0 16 16" aria-hidden="true"><path d="M1 11H15" stroke="#4aa3e8" stroke-width="1.500"/><ellipse cx="8" cy="10.500" rx="6" ry="2" fill="#5f9a3c"/><path d="M8 9L4.500 5.500L7 6.500L8 3L9 6.500L11.500 5.500Z" fill="#f6e6f0"/></svg>'],Ch=7,Ph=2500,Nh=2,ra="morph.v7.renderer",la="morph.quality",ca="morph.v7.dynamics",or=Ut+"v8.fx",ha=Ut+"v8.mesh",Pt=[{bit:Ze.env,idx:0,name:"Studio lighting",max:150,def:100},{bit:Ze.tone,idx:1,name:"Tone and colour",max:100,def:100},{bit:Ze.bloom,idx:2,name:"Soft bloom",max:200,def:100},{bit:Ze.plate,idx:3,name:"Mirror plate",max:100,def:70},{bit:Ze.fire,idx:4,name:"Crystal flashes",max:200,def:100},{bit:Ze.gem,idx:5,name:"Crystal optics",max:150,def:100},{bit:Ze.mat,idx:6,name:"Material models",max:150,def:100},{bit:Ze.bounce,idx:7,name:"Bounce light",max:200,def:100}],_n=Pt.reduce((s,e)=>s|e.bit,0),ar=Ut+"v9.fx",Di=X.sky|X.skyEnv|X.terrain|X.ground|X.veg|X.clouds|X.shadows|X.detail,wi=X.rain|X.snow,pi={fx:Di,s:1,t:1,look:1,land:0,wi:.6,ww:.3,vw:0,g:1,c:.35,sh:1};function Uh(){try{const s=JSON.parse(Rt(ar)??"null");if(s&&typeof s.fx=="number"){const e=(s.t===void 0?X.terrain|X.ground:0)|(s.g===void 0?X.veg:0)|(s.c===void 0?X.clouds:0)|(s.sh===void 0?X.shadows|X.detail:0),t=(n,i)=>typeof n=="number"&&isFinite(n)?Math.min(1,Math.max(0,n)):i;return{fx:(s.fx|e)&(Di|wi),s:Math.min(1.5,Math.max(0,Number(s.s)||0)),t:s.t===void 0?1:Math.min(1,Math.max(0,Number(s.t)||0)),look:Ct[s.look]?s.look:0,land:$t[s.land]?s.land:0,wi:t(s.wi,pi.wi),ww:t(s.ww,pi.ww),vw:s.vw===1?1:0,g:t(s.g,1),c:t(s.c,pi.c),sh:1}}}catch{}return{...pi}}const rr=Ut+"v10.fx2",fa=Ut+"v10.pace",ua=Ut+"v10.auto";function Bh(){const s={fx:ki,s:gn.slice()};try{const e=JSON.parse(Rt(Ut+"v10.fx")??"null");e&&Array.isArray(e.s)&&(s.s=s.s.map((t,n)=>Number.isFinite(Number(e.s[n]))?Math.min(2,Math.max(0,Number(e.s[n]))):t)),e&&e.fx===0&&(s.fx=0)}catch{}try{const e=JSON.parse(Rt(rr)??"null");if(e&&typeof e.fx=="number"&&Array.isArray(e.s)){const t=Number(e.k)||0;for(const n of vs)n.idx!==void 0&&t&n.bit&&(s.s[n.idx]=Math.min((n.max??100)/100,Math.max(0,Number(e.s[n.idx])||0)));return{fx:e.fx===0&&t?0:(e.fx|ki&~t)&qs,s:s.s}}}catch{}return s}function Ih(){const s={fx:_n,s:Pt.map(e=>e.def/100)};try{const e=JSON.parse(Rt(or)??"null");if(e&&typeof e.fx=="number"&&Array.isArray(e.s)&&e.s.length>=4){const t=Pt.map((i,o)=>o<e.s.length?Math.min(i.max/100,Math.max(0,Number(e.s[o])||0)):i.def/100),n=Pt.reduce((i,o,a)=>a>=e.s.length?i|o.bit:i,0);return{fx:(e.fx|n)&_n,s:t}}}catch{}return s}function Rt(s){try{return localStorage.getItem(s)}catch{return null}}function Ft(s,e){try{localStorage.setItem(s,e)}catch{}}const qh=[{id:"draw",label:"Draw"},{id:"erase",label:"Erase"},{id:"cut",label:"Cut"},{id:"heat",label:"Heat"},{id:"cool",label:"Cool"},{id:"push",label:"Push"}],D=(s,e=document)=>e.querySelector(s),_e=s=>{const e=document.createElement("template");return e.innerHTML=s.trim(),e.content.firstElementChild};class Oh{constructor(e){m(this,"engine");m(this,"renderer");m(this,"quality",new Rl);m(this,"rendererPref","engine");m(this,"rebuilds",0);m(this,"restoreTimer",0);m(this,"rendererNote","");m(this,"immersive",!1);m(this,"tool","draw");m(this,"mat",y.FEED);m(this,"pour",null);m(this,"seed",null);m(this,"sown",null);m(this,"brush",2);m(this,"playing",!0);m(this,"speedIdx",2);m(this,"strokeCount",0);m(this,"replay",null);m(this,"dirty",!1);m(this,"fps",0);m(this,"stepMs",0);m(this,"drawMs",0);m(this,"touchLat",[]);m(this,"inputTs",0);m(this,"drawnInputTs",0);m(this,"frameTimes",[]);m(this,"dbgIdle",!1);m(this,"dbgFrame",null);m(this,"bench",null);m(this,"acc",0);m(this,"last",0);m(this,"pointers",new Map);m(this,"touches",new Map);m(this,"gesture",null);m(this,"gestureLock",!1);m(this,"pendingStroke",null);m(this,"tt",null);m(this,"root");m(this,"toastTimer",0);m(this,"autoSaved","");m(this,"qKey","");m(this,"qTick",0);m(this,"frame",e=>{if(this.quality.capped&&this.last&&e-this.last<26){requestAnimationFrame(this.frame);return}{const h=this.engine,f=h.experimentId;(f!==this.qKey||h.world.tick<this.qTick)&&(this.qKey=f,this.quality.newScene(f,e)),this.qTick=h.world.tick}const t=this.last?Math.min(e-this.last,250):nn;if(this.last=e,this.drawnInputTs&&(this.touchLat.push(e-this.drawnInputTs),this.touchLat.length>300&&this.touchLat.shift(),this.drawnInputTs=0),this.tt&&this.touchFrame(e),this.frameTimes.push(t),this.bench?.rec&&this.bench.rec.push(t),this.frameTimes.length>240&&this.frameTimes.shift(),this.dbgIdle){this.dbgFrame?.(t,0),requestAnimationFrame(this.frame);return}const n=performance.now();let i=0;if(this.replay)this.advanceReplay(Math.max(1,hs[this.speedIdx]*4));else if(this.playing){for(this.acc+=t*hs[this.speedIdx];this.acc>=nn&&i<ta;)this.engine.tick(),this.acc-=nn,i++;i===ta&&(this.acc=0),i>0&&(this.dirty=!0)}else this.engine.flush();const o=performance.now(),a=this.renderer.view.camera;a.update(t);const r=D("#zoom-reset");r.hidden===a.isZoomed&&(r.hidden=!a.isZoomed),this.quality.sample(t,e)&&this.syncMenu(),this.renderer.draw(this.replay?this.replay.world:this.engine.world,e,t),this.inputTs&&(this.drawnInputTs=this.inputTs,this.inputTs=0);const c=this.tt?.cur;c&&(c.visArmed=!0,c.matQueued&&this.engine.pending.length===0&&(c.matArmed=!0));const l=performance.now();if(this.stepMs=this.stepMs*.9+(o-n)*.1,this.drawMs=this.drawMs*.9+(l-o)*.1,this.bench?.work&&this.bench.work.push(l-n),this.dbgFrame?.(t,l-n,e,n,i),this.fps=this.fps*.95+1e3/Math.max(t,1)*.05,(this.engine.world.tick&15)===0||!this.playing){const h=this.renderer.kind==="engine"&&this.renderer.lean10,f=this.renderer.kind!=="classic";document.body.classList.contains("lean")!==h&&document.body.classList.toggle("lean",h);const u=`${this.quality.current.name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`;D("#st-a").textContent=h?u:`tick ${this.engine.world.tick}`,D("#st-b").textContent=f&&!h?`${this.fps.toFixed(0)} fps · ${u}`:`${this.fps.toFixed(0)} fps`}requestAnimationFrame(this.frame)});e.innerHTML="",this.root=e,this.engine=new ms(Vt[0].id,1);const t=new URLSearchParams(location.search),n=t.get("renderer");this.rendererPref=da(n)??da(Rt(ra))??"engine";const i=t.get("quality")??Rt(la)??"auto";this.quality.setMode(i==="auto"||!/^[0-3]$/.test(i)?"auto":Number(i)),this.quality.pace=Rt(fa)==="30"?"30":"60";try{const o=JSON.parse(Rt(ua)??"null");if(o&&o.v==="12.9.0-exp.3")for(const[a,r]of Object.entries(o.m??{}))Number.isInteger(r)&&this.quality.mem10.set(a,{step:r})}catch{}this.renderer=this.makeRenderer(this.rendererPref),this.buildUI(e),this.onResize(),window.addEventListener("resize",()=>this.onResize()),window.visualViewport?.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&this.autosave()}),window.addEventListener("pagehide",()=>void this.autosave()),setInterval(()=>void this.autosave(),15e3)}noteInput(e){this.inputTs||(this.inputTs=e.timeStamp||performance.now())}makeRenderer(e){const t=_e('<canvas id="world" aria-label="Simulation canvas"></canvas>'),n=document.getElementById("world");n?n.replaceWith(t):this.root.prepend(t);const{w:i,h:o}=this.engine.world;let a;if(this.rendererNote="",e==="engine")try{const r=new gh(t,i,o,this.quality,"materials");r.dynamics=Rt(ca)!=="0";const c=Ih();r.fx8=c.fx,r.s8.set(c.s);const l=Uh();r.fx9=l.fx,r.s9[0]=l.s,r.s9[1]=l.t,r.skyLook=l.look,r.landscape=l.land,r.s9[2]=l.wi,r.s9[3]=l.ww,r.view.vista=l.vw,r.s9[4]=l.g,r.s9[5]=l.c;const h=Bh();r.fx10=h.fx,r.s10.set(h.s),r.forceDensity=Rt(ha)==="fine"?void 0:1,r.prime(),r.onLost=()=>this.onGpuLost(r,"engine"),r.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},a=r}catch(r){console.warn("MORPH Engine unavailable, using Classic",r),this.rendererNote="The MORPH Engine needs WebGL 2; using Classic.";const c=_e('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),a=new ti(c,i,o)}else if(e==="living")try{const r=new ic(t,i,o,this.quality);r.onLost=()=>this.onGpuLost(r,"living"),r.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},a=r}catch(r){console.warn("v3 renderer unavailable, using Classic",r),this.rendererNote="Living graphics need WebGL 2; using Classic.";const c=_e('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),a=new ti(c,i,o)}else if(e==="enhanced")try{const r=new Il(t,i,o,this.quality);r.onLost=()=>{this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)},a=r}catch(r){console.warn("WebGL 2 renderer unavailable, using Classic",r),this.rendererNote="Enhanced graphics need WebGL 2; using Classic.";const c=_e('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),a=new ti(c,i,o)}else a=new ti(t,i,o);return this.renderer&&(a.view.camera.copyFrom(this.renderer.view.camera),a.heatView=this.renderer.heatView,this.renderer.dispose()),this.bindCanvas(a.canvas),a}onGpuLost(e,t){window.clearTimeout(this.restoreTimer),this.restoreTimer=window.setTimeout(()=>{this.renderer!==e||!e.lost||(this.rebuilds<Nh?(this.rebuilds++,this.rendererNote="",this.switchRenderer(t,!1)):(this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)))},Ph)}switchRenderer(e,t=!0){this.rendererPref=e,t&&Ft(ra,e),this.renderer=this.makeRenderer(e),this.onResize(),this.syncMenu()}setQuality(e){this.quality.setMode(e,performance.now()),Ft(la,String(e)),this.syncMenu()}setImmersive(e){this.immersive=e,document.body.classList.toggle("immersive",e),this.onResize()}buildUI(e){e.append(_e(`<div class="hud-top">
        <button class="pill" id="exp-btn" aria-haspopup="dialog"><span id="exp-name"></span><span class="caret">▼</span></button>
        <div class="stats" id="stats" aria-live="off"><div id="st-a">tick 0</div><div id="st-b">-- fps</div></div>
        <button class="icon-btn" id="zoom-reset" aria-label="Reset zoom" hidden>${Lt.zoomOut}</button>
        <button class="icon-btn" id="immersive-btn" aria-label="Immersive view">${Lt.expand}</button>
        <button class="icon-btn" id="menu-btn" aria-label="Menu">${Lt.menu}</button>
      </div>`),_e(`<button class="icon-btn exit-immersive" id="exit-immersive" aria-label="Show controls">${Lt.collapse}</button>`),_e('<div class="replay-banner" id="replay-banner">Replaying…</div>'),_e('<div class="toast" id="toast" role="status"></div>'),_e('<div class="bench-ov" id="bench-ov" role="status"><div><p>Benchmark running</p><p class="muted small" id="bench-msg"></p><p class="muted small">Keep the phone still and the screen on.</p><button class="btn" id="bench-stop">Stop</button></div></div>'),_e('<div id="safe-probe" aria-hidden="true"></div>'),_e('<div id="sat-probe" aria-hidden="true"></div>'));const t=_e('<div class="dock" id="dock"></div>'),n=_e('<div class="row mats" id="mats" role="toolbar" aria-label="Material"></div>');Rn.forEach((a,r)=>n.append(_e(`<button class="chip" data-seed="${r}" aria-pressed="false" hidden>${Dh[r]}${a.name}</button>`)));for(const a of Fh)n.append(_e(`<button class="chip" data-pour="${a.id}" aria-pressed="false" hidden><span class="sw" style="background:${a.sw}"></span>${a.name}</button>`));for(const a of Sh)n.append(_e(`<button class="chip" data-mat="${a}" aria-pressed="false"><span class="sw" style="background:${Lh[a]}"></span>${qn[a]}</button>`));const i=_e('<div class="row tools" id="tools" role="toolbar" aria-label="Tools"></div>');for(const a of qh)i.append(_e(`<button class="tool" data-tool="${a.id}" aria-pressed="false">${Lt[a.id]}<span>${a.label}</span></button>`));const o=_e(`<div class="row transport">
      <button class="tbtn" id="reset-btn" aria-label="Reset experiment">${Lt.reset}</button>
      <button class="tbtn" id="step-btn" aria-label="Single step">${Lt.step}</button>
      <button class="tbtn primary" id="play-btn" aria-label="Pause"></button>
      <button class="tbtn" id="speed-btn" aria-label="Speed">1x</button>
      <button class="tbtn" id="brush-btn" aria-label="Brush size"><span class="brush-dot"></span></button>
    </div>`);t.append(n,i,o),e.append(t),e.append(_e('<div class="scrim" id="scrim"></div>')),e.append(this.buildExperimentSheet(),this.buildMenuSheet(),this.buildBenchSheet()),D("#exp-btn").addEventListener("click",()=>this.openSheet("exp-sheet")),D("#menu-btn").addEventListener("click",()=>{this.refreshSlots(),this.syncMenu(),this.openSheet("menu-sheet")}),D("#scrim").addEventListener("click",()=>this.closeSheets()),D("#zoom-reset").addEventListener("click",()=>this.renderer.view.camera.reset()),D("#immersive-btn").addEventListener("click",()=>this.setImmersive(!0)),D("#exit-immersive").addEventListener("click",()=>this.setImmersive(!1)),n.addEventListener("click",a=>{const r=a.target.closest("[data-mat], [data-pour], [data-seed]");r&&(this.pour=r.dataset.pour??null,this.seed=r.dataset.seed!==void 0?Number(r.dataset.seed):null,r.dataset.mat!==void 0&&(this.mat=Number(r.dataset.mat)),this.tool="draw",this.syncControls())}),i.addEventListener("click",a=>{const r=a.target.closest("[data-tool]");r&&(this.tool=r.dataset.tool,this.syncControls())}),D("#play-btn").addEventListener("click",()=>{this.playing=!this.playing,this.syncControls()}),D("#step-btn").addEventListener("click",()=>{this.replay||(this.playing=!1,this.engine.tick(),this.dirty=!0,this.syncControls())}),D("#speed-btn").addEventListener("click",()=>{this.speedIdx=(this.speedIdx+1)%hs.length,this.syncControls()}),D("#brush-btn").addEventListener("click",()=>{this.brush=this.brush%4+1,this.syncControls()}),D("#reset-btn").addEventListener("click",()=>this.loadExperiment(this.engine.experimentId,this.engine.seed)),this.syncControls()}buildExperimentSheet(){const e=_e('<div class="sheet" id="exp-sheet" role="dialog" aria-label="Experiments"><div class="grab"></div><h2>Experiments</h2><div class="cards" id="exp-cards"></div></div>'),t=D("#exp-cards",e);if(Vt.forEach((n,i)=>{const o=_e(`<button class="card" data-exp="${n.id}"><span class="t">${i+1}. ${n.name}</span><span class="d">${n.blurb}</span></button>`);o.addEventListener("click",()=>{this.loadExperiment(n.id,1),this.closeSheets()}),t.append(o)}),bi.length){e.append(_e("<h3>Water</h3>"));const n=_e('<div class="cards" id="wet-cards"></div>');for(const i of bi){const o=_e(`<button class="card" data-exp="${i.id}"><span class="t">${i.name}</span><span class="d">${i.blurb}</span></button>`);o.addEventListener("click",()=>{this.pour="water",this.seed=null,this.tool="draw",this.loadExperiment(i.id,1),this.closeSheets()}),n.append(o)}e.append(n)}if(xi.length){e.append(_e("<h3>Plants</h3>"));const n=_e('<div class="cards" id="green-cards"></div>');for(const i of xi){const o=_e(`<button class="card" data-exp="${i.id}"><span class="t">${i.name}</span><span class="d">${i.blurb}</span></button>`);o.addEventListener("click",()=>{this.pour=null,this.seed=i.id==="pond"?5:2,this.tool="draw",this.loadExperiment(i.id,1),this.closeSheets()}),n.append(o)}e.append(n)}return e}buildBenchSheet(){const e=_e(`<div class="sheet" id="bench-sheet" role="dialog" aria-label="Benchmark results"><div class="grab"></div>
      <h2>Benchmark</h2>
      <pre class="bench-out" id="bench-out"></pre>
      <div class="btn-row"><button class="btn accent" id="bench-copy">Copy results</button><button class="btn" id="bench-close">Close</button></div>
    </div>`);return D("#bench-copy",e).addEventListener("click",()=>{const t=D("#bench-out").textContent??"",n=()=>this.toast("Results copied","ok"),i=()=>{const o=document.createRange();o.selectNodeContents(D("#bench-out"));const a=window.getSelection();a?.removeAllRanges(),a?.addRange(o),this.toast(document.execCommand?.("copy")?"Results copied":"Select the text to copy it","")};navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(n,i):i()}),D("#bench-close",e).addEventListener("click",()=>this.closeSheets()),e}buildMenuSheet(){const e=_e(`<div class="sheet" id="menu-sheet" role="dialog" aria-label="Menu"><div class="grab"></div>
      <h2>MORPH</h2>
      <h3>Saves</h3>
      <div class="btn-row"><button class="btn accent" id="save-btn">Save now</button><button class="btn" id="replay-btn">Replay &amp; verify</button></div>
      <div id="slots"></div>
      <div class="btn-row" style="margin-top:10px"><button class="btn" id="older-btn">Copy saves from older versions</button></div>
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
        <button data-q="auto">Auto</button>${bs.map((a,r)=>`<button data-q="${r}">${a.name}</button>`).join("")}
      </div>
      <p class="muted small" id="gfx-note"></p>
      <div class="row-between"><span>Frame pace <span class="muted small">for Auto and every level</span></span><div class="seg" id="pace10" style="min-width:150px"><button data-p="60">60</button><button data-p="30">Even 30</button></div></div>
      <div class="row-between"><span>Matter dynamics</span><button class="switch" id="dyn-view" role="switch" aria-checked="true" aria-label="Matter dynamics"></button></div>
      <h3>v8 rendering</h3>
      ${Pt.map(a=>`<div class="row-between"><span>${a.name} <span class="muted small" id="fx8v-${a.bit}"></span></span><button class="switch" id="fx8-${a.bit}" role="switch" aria-checked="true" aria-label="${a.name}"></button></div>
      <input class="range" id="fx8s-${a.bit}" type="range" min="0" max="${a.max}" step="5" aria-label="${a.name} strength" />`).join("")}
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
      <div class="seg" id="land9" style="flex-wrap:wrap">${$t.map((a,r)=>`<button data-n="${r}">${a.name}</button>`).join("")}</div>
      <div class="row-between"><span>Weather <span class="muted small" id="wx9v"></span></span><div class="seg" id="wx9" style="min-width:180px"><button data-w="0">Off</button><button data-w="1">Rain</button><button data-w="2">Snow</button></div></div>
      <input class="range" id="wx9-amt" type="range" min="5" max="100" step="5" aria-label="Weather intensity" />
      <div class="row-between"><span>Wind <span class="muted small" id="wind9v"></span></span></div>
      <input class="range" id="wx9-wind" type="range" min="0" max="100" step="5" aria-label="Wind strength" />
      <div class="seg" id="look9">${Ct.map((a,r)=>`<button data-l="${r}">${a.name}</button>`).join("")}</div>
      <h3>v10 graphics</h3>
      <div class="row-between"><span>All v10 parts <span class="muted small">off: the v9 picture</span></span><button class="switch" id="fx10-all" role="switch" aria-checked="true" aria-label="All v10 parts"></button></div>
      ${vs.map(a=>`<div class="row-between"><span>${a.name} <span class="muted small" id="fx10v-${a.bit}">${a.note??""}</span></span><button class="switch" id="fx10-${a.bit}" role="switch" aria-checked="true" aria-label="${a.name}"></button></div>
      ${a.idx!==void 0?`<input class="range" id="fx10s-${a.bit}" type="range" min="0" max="${a.max??100}" step="5" aria-label="${a.name} strength" />`:""}`).join("")}
      <p class="muted small" id="fx10-note"></p>
      <div class="row-between"><span>Surface mesh</span><div class="seg" id="mesh8" style="min-width:150px"><button data-m="fine">Fine</button><button data-m="light">Light</button></div></div>
      <div class="row-between"><span>Heat overlay</span><button class="switch" id="heat-view" role="switch" aria-checked="false" aria-label="Heat overlay"></button></div>
      <h3>Run</h3>
      <div class="btn-row"><button class="btn" id="reseed-btn">New random seed</button><button class="btn" id="bench-btn">Benchmark</button></div>
      <div class="btn-row"><button class="btn" id="bench8-btn">Benchmark v8 effects</button></div>
      <div class="btn-row"><button class="btn" id="bench9-btn">Benchmark v9 environment</button></div>
      <div class="btn-row"><button class="btn" id="bench10-btn">Benchmark v10 rendering</button></div>
      <div class="btn-row"><button class="btn" id="bench11-btn">Benchmark water</button></div>
      <div class="btn-row"><button class="btn" id="bench12-btn">Benchmark plants</button></div>
      <p class="muted small" id="bench-note" hidden>Benchmarks and profiles measure the 3D picture. Set Graphics to Engine to run them.</p>
      <div class="btn-row"><button class="btn" id="prof8-btn">Profile v8 frame</button></div>
      <div class="btn-row"><button class="btn" id="soup8-btn">Profile Replicator Soup</button></div>
      <div class="btn-row"><button class="btn" id="sus8-btn">Sustained run (30 min)</button><button class="btn" id="sus8-last">Last sustained run</button></div>
      <div class="btn-row"><button class="btn" id="touch8-btn">Touch test</button><button class="btn" id="touch8-last">Last touch test</button></div>
      <p class="muted" id="about"></p>
      <div class="btn-row"><button class="btn" id="upd-btn">Update to latest build</button></div>
    </div>`);D("#save-btn",e).addEventListener("click",()=>void this.saveSlot()),D("#older-btn",e).addEventListener("click",()=>void Th().then(a=>{this.toast(a?`Copied ${a} save${a===1?"":"s"}`:"No older saves to copy on this device",a?"ok":""),this.refreshSlots()},a=>this.toast(`Could not copy: ${a.message}`,"err",4e3))),D("#replay-btn",e).addEventListener("click",()=>{this.closeSheets(),this.startReplay()}),D("#grav",e).addEventListener("click",a=>{const r=a.target.closest("[data-g]");if(!r)return;const[c,l]=(r.dataset.g??"0,1").split(",").map(Number);this.engine.queue({k:"param",key:"gx",value:c}),this.engine.queue({k:"param",key:"gy",value:l}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),D("#mut",e).addEventListener("change",a=>{this.engine.queue({k:"param",key:"mutation",value:Number(a.target.value)}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),D("#rend",e).addEventListener("click",a=>{const r=a.target.closest("[data-r]");r&&this.switchRenderer(r.dataset.r)}),D("#qual",e).addEventListener("click",a=>{const r=a.target.closest("[data-q]");r&&this.setQuality(r.dataset.q==="auto"?"auto":Number(r.dataset.q))}),D("#pace10",e).addEventListener("click",a=>{const r=a.target.closest("[data-p]");r&&(this.quality.setPace(r.dataset.p,performance.now()),Ft(fa,this.quality.pace),this.syncMenu())}),D("#heat-view",e).addEventListener("click",()=>{this.renderer.heatView=!this.renderer.heatView,this.syncMenu()}),D("#dyn-view",e).addEventListener("click",()=>{const a=this.renderer;this.renderer.kind!=="engine"||a.dynamics===void 0||(a.dynamics=!a.dynamics,Ft(ca,a.dynamics?"1":"0"),this.syncMenu())}),e.querySelectorAll("#mesh8 [data-m]").forEach(a=>a.addEventListener("click",()=>{if(this.renderer.kind!=="engine")return;const r=a.dataset.m==="light";this.renderer.forceDensity=r?1:void 0,Ft(ha,r?"light":"fine"),this.syncMenu()}));const t=a=>Ft(or,JSON.stringify({fx:a.fx8,s:Pt.map(r=>+a.s8[r.idx].toFixed(2))})),n=a=>Ft(ar,JSON.stringify({fx:a.fx9,s:+a.s9[0].toFixed(2),t:+a.s9[1].toFixed(2),look:a.skyLook,land:a.landscape,wi:+a.s9[2].toFixed(2),ww:+a.s9[3].toFixed(2),vw:a.view.vista?1:0,g:+a.s9[4].toFixed(2),c:+a.s9[5].toFixed(2),sh:1})),i=()=>this.renderer.kind==="engine"?this.renderer:null,o=a=>Ft(rr,JSON.stringify({fx:a.fx10,s:Array.from(a.s10,r=>+r.toFixed(2)),k:qs}));D("#fx10-all",e).addEventListener("click",()=>{const a=i();a&&(a.fx10=a.fx10?0:ki,o(a),this.syncMenu())});for(const a of vs)D(`#fx10-${a.bit}`,e).addEventListener("click",()=>{const r=i();r&&(r.fx10^=a.bit,o(r),this.syncMenu())}),a.idx!==void 0&&D(`#fx10s-${a.bit}`,e).addEventListener("input",r=>{const c=i();c&&(c.s10[a.idx]=Number(r.target.value)/100,o(c),this.syncMenu())});D("#fx9-sky",e).addEventListener("click",()=>{const a=i();a&&(a.fx9=a.fx9&X.sky?a.fx9&wi:Di|a.fx9&wi,n(a),this.syncMenu())}),D("#v9-cl",e).addEventListener("click",()=>{const a=i();!a||!(a.fx9&X.sky)||(a.fx9^=X.clouds,n(a),this.syncMenu())}),D("#v9-cl-amt",e).addEventListener("input",a=>{const r=i();r&&(r.s9[5]=Number(a.target.value)/100,n(r),this.syncMenu())}),D("#v9-sh",e).addEventListener("click",()=>{const a=i();!a||!(a.fx9&X.terrain)||(a.fx9^=X.shadows,n(a),this.syncMenu())}),D("#v9-lod",e).addEventListener("click",()=>{const a=i();!a||!(a.fx9&X.terrain)||(a.fx9^=X.detail,n(a),this.syncMenu())}),D("#v9-veg",e).addEventListener("click",()=>{const a=i();!a||!(a.fx9&X.terrain)||(a.fx9^=X.veg,n(a),this.syncMenu())}),D("#v9-veg-amt",e).addEventListener("input",a=>{const r=i();r&&(r.s9[4]=Number(a.target.value)/100,n(r),this.syncMenu())}),D("#v9-vista",e).addEventListener("click",()=>{const a=i();a&&(a.view.vista=a.view.vista?0:1,n(a),this.syncMenu())}),e.querySelectorAll("#land9 [data-n]").forEach(a=>a.addEventListener("click",()=>{const r=i();r&&(r.landscape=Number(a.dataset.n),n(r),this.syncMenu())})),e.querySelectorAll("#wx9 [data-w]").forEach(a=>a.addEventListener("click",()=>{const r=i();if(!r)return;const c=Number(a.dataset.w);r.fx9=r.fx9&~wi|(c===1?X.rain:c===2?X.snow:0),n(r),this.syncMenu()})),D("#wx9-amt",e).addEventListener("input",a=>{const r=i();r&&(r.s9[2]=Number(a.target.value)/100,n(r),this.syncMenu())}),D("#wx9-wind",e).addEventListener("input",a=>{const r=i();r&&(r.s9[3]=Number(a.target.value)/100,n(r),this.syncMenu())}),D("#fx9-ter",e).addEventListener("click",()=>{const a=i();!a||!(a.fx9&X.sky)||(a.fx9=a.fx9&X.terrain?a.fx9&-25:a.fx9|X.terrain|X.ground,n(a),this.syncMenu())}),D("#fx9-gnd",e).addEventListener("click",()=>{const a=i();!a||!(a.fx9&X.terrain)||(a.fx9^=X.ground,n(a),this.syncMenu())}),D("#fx9s-ter",e).addEventListener("input",a=>{const r=i();r&&(r.s9[1]=Number(a.target.value)/100,n(r),this.syncMenu())}),D("#fx9-env",e).addEventListener("click",()=>{const a=i();!a||!(a.fx9&X.sky)||(a.fx9^=X.skyEnv,n(a),this.syncMenu())}),D("#fx9s-sky",e).addEventListener("input",a=>{const r=i();r&&(r.s9[0]=Number(a.target.value)/100,n(r),this.syncMenu())}),e.querySelectorAll("#look9 [data-l]").forEach(a=>a.addEventListener("click",()=>{const r=i();r&&(r.skyLook=Number(a.dataset.l),n(r),this.syncMenu())}));for(const a of Pt)D(`#fx8-${a.bit}`,e).addEventListener("click",()=>{if(this.renderer.kind!=="engine")return;const r=this.renderer;r.fx8^=a.bit,t(r),this.syncMenu()}),D(`#fx8s-${a.bit}`,e).addEventListener("input",r=>{if(this.renderer.kind!=="engine")return;const c=this.renderer;c.s8[a.idx]=Number(r.target.value)/100,t(c),this.syncMenu()});return D("#bench-btn",e).addEventListener("click",()=>void this.runBenchmark()),D("#bench8-btn",e).addEventListener("click",()=>void this.runBenchmark({effects:!0})),D("#bench9-btn",e).addEventListener("click",()=>void this.runBenchmark({env9:!0})),D("#bench10-btn",e).addEventListener("click",()=>void this.runBenchmark({v10:!0})),D("#bench11-btn",e).addEventListener("click",()=>void this.runBenchmark({profile:!0,wet11:!0,settle:1e3,measure:5e3})),D("#bench12-btn",e).addEventListener("click",()=>void this.runBenchmark({profile:!0,green12:!0,settle:1e3,measure:5e3})),D("#upd-btn",e).addEventListener("click",()=>void this.updateBuild()),D("#prof8-btn",e).addEventListener("click",()=>void this.runBenchmark({profile:!0,settle:1e3,measure:4e3})),D("#soup8-btn",e).addEventListener("click",()=>void this.runBenchmark({profile:!0,soup:!0,scenes:["replicator-soup"],settle:1e3,measure:6e3})),D("#sus8-btn",e).addEventListener("click",()=>void this.runSustained()),D("#sus8-last",e).addEventListener("click",()=>this.showLastSustained()),D("#touch8-btn",e).addEventListener("click",()=>this.startTouchTest()),D("#touch8-last",e).addEventListener("click",()=>this.showLastTouch()),D("#reseed-btn",e).addEventListener("click",()=>{this.loadExperiment(this.engine.experimentId,Date.now()%1e6+2),this.closeSheets()}),e}openSheet(e){this.closeSheets(),D("#scrim").classList.add("open"),D("#"+e).classList.add("open")}closeSheets(){D("#scrim").classList.remove("open"),document.querySelectorAll(".sheet.open").forEach(e=>e.classList.remove("open"))}get wet(){return!!this.engine.world.ext?.fluid}get green(){return!!this.engine.world.ext?.plants}syncControls(){document.querySelectorAll("[data-tool]").forEach(c=>c.setAttribute("aria-pressed",String(c.dataset.tool===this.tool)));const e=this.wet,t=this.green,n=t&&this.seed!==null;document.querySelectorAll("[data-mat]").forEach(c=>c.setAttribute("aria-pressed",String(this.tool==="draw"&&!(e&&this.pour)&&!n&&Number(c.dataset.mat)===this.mat))),document.querySelectorAll("[data-pour]").forEach(c=>{c.hidden===e&&(c.hidden=!e,D("#mats").scrollLeft=0),c.setAttribute("aria-pressed",String(this.tool==="draw"&&e&&c.dataset.pour===this.pour))}),document.querySelectorAll("[data-seed]").forEach(c=>{c.hidden===t&&(c.hidden=!t,D("#mats").scrollLeft=0),c.setAttribute("aria-pressed",String(this.tool==="draw"&&n&&Number(c.dataset.seed)===this.seed))});const i=D("#play-btn");i.innerHTML=this.playing?`${Lt.pause}<span>Pause</span>`:`${Lt.play}<span>Play</span>`,i.setAttribute("aria-label",this.playing?"Pause":"Play"),i.classList.toggle("paused",!this.playing),D("#speed-btn").textContent=`${hs[this.speedIdx]}x`;const o=D(".brush-dot"),a=4+this.brush*4;o.style.width=o.style.height=`${a}px`,D("#brush-btn").setAttribute("aria-label",`Brush size ${this.brush}`);const r=At(this.engine.experimentId);D("#exp-name").textContent=r.name,document.querySelectorAll("[data-exp]").forEach(c=>c.setAttribute("aria-current",String(c.dataset.exp===r.id)))}syncMenu(){const e=this.engine.world.params;document.querySelectorAll("#grav [data-g]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.g===`${e.gx},${e.gy}`))),D("#mut").value=String(e.mutation),D("#mut-val").textContent=`(${(e.mutation/10).toFixed(1)}%)`,D("#heat-view").setAttribute("aria-checked",String(this.renderer.heatView));const t=this.renderer.kind,n=D("#dyn-view");n.setAttribute("aria-checked",String(t==="engine"&&this.renderer.dynamics)),n.disabled=t!=="engine";{const r=t==="engine"&&this.renderer.forceDensity===1;document.querySelectorAll("#mesh8 [data-m]").forEach(c=>{c.setAttribute("aria-pressed",String(c.dataset.m==="light"===r)),c.disabled=t!=="engine"})}for(const r of Pt){const c=t==="engine"?this.renderer:null,l=!!c&&(c.fx8&r.bit)!==0,h=D(`#fx8-${r.bit}`);h.setAttribute("aria-checked",String(l)),h.disabled=!c;const f=D(`#fx8s-${r.bit}`),u=c?Math.round(c.s8[r.idx]*100):r.def;f.value=String(u),f.disabled=!l,D(`#fx8v-${r.bit}`).textContent=l?`${u}%`:"off"}{const r=t==="engine"?this.renderer:null,c=!!r&&(r.fx9&X.sky)!==0,l=D("#fx9-sky");l.setAttribute("aria-checked",String(c)),l.disabled=!r;const h=D("#fx9-env");h.setAttribute("aria-checked",String(c&&(r.fx9&X.skyEnv)!==0)),h.disabled=!c;const f=D("#fx9s-sky"),u=r?Math.round(r.s9[0]*100):100;f.value=String(u),f.disabled=!c,D("#fx9v-sky").textContent=c?`${u}%`:"off";const d=c&&(r.fx9&X.terrain)!==0,v=D("#fx9-ter");v.setAttribute("aria-checked",String(d)),v.disabled=!c;const g=D("#fx9-gnd");g.setAttribute("aria-checked",String(d&&(r.fx9&X.ground)!==0)),g.disabled=!d;const p=D("#fx9s-ter"),x=r?Math.round(r.s9[1]*100):100;p.value=String(x),p.disabled=!d,D("#fx9v-ter").textContent=d?`${x}%`:"off";const b=c&&(r.fx9&X.clouds)!==0,A=D("#v9-cl");A.setAttribute("aria-checked",String(b)),A.disabled=!c;const _=D("#v9-cl-amt"),R=r?Math.round(r.s9[5]*100):35;_.value=String(R),_.disabled=!b,D("#cl9v").textContent=b?`${R}%`:"off";const w=d&&(r.fx9&X.veg)!==0,S=D("#v9-veg");S.setAttribute("aria-checked",String(w)),S.disabled=!d;const k=D("#v9-veg-amt"),E=r?Math.round(r.s9[4]*100):100;k.value=String(E),k.disabled=!w,D("#veg9v").textContent=w?`${E}%`:"off";const T=D("#v9-sh");T.setAttribute("aria-checked",String(d&&(r.fx9&X.shadows)!==0)),T.disabled=!d;const L=D("#v9-lod");L.setAttribute("aria-checked",String(d&&(r.fx9&X.detail)!==0)),L.disabled=!d;const U=D("#v9-vista");U.setAttribute("aria-checked",String(!!r&&r.view.vista===1)),U.disabled=!r,document.querySelectorAll("#land9 [data-n]").forEach(M=>{M.setAttribute("aria-pressed",String(!!r&&Number(M.dataset.n)===r.landscape)),M.disabled=!d});const N=r?r.fx9&X.rain?1:r.fx9&X.snow?2:0:0;document.querySelectorAll("#wx9 [data-w]").forEach(M=>{M.setAttribute("aria-pressed",String(Number(M.dataset.w)===N)),M.disabled=!r});const P=D("#wx9-amt"),q=D("#wx9-wind");P.value=String(r?Math.round(r.s9[2]*100):60),P.disabled=!N,q.value=String(r?Math.round(r.s9[3]*100):30),q.disabled=!N,D("#wx9v").textContent=N?`${P.value}%`:"off",D("#wind9v").textContent=N?`${q.value}%`:"",document.querySelectorAll("#look9 [data-l]").forEach(M=>{M.setAttribute("aria-pressed",String(!!r&&Number(M.dataset.l)===r.skyLook)),M.disabled=!c})}{const r=t==="engine"?this.renderer:null,c=!!r&&r.fx10Can,l=D("#fx10-all");l.setAttribute("aria-checked",String(c&&r.fx10!==0)),l.disabled=!c;const h=!!r&&r.lean10;document.querySelectorAll("#pace10 [data-p]").forEach(f=>{f.setAttribute("aria-pressed",String(f.dataset.p===this.quality.pace)),f.disabled=!h}),D("#fx10-note").textContent=r&&!c?"v10 parts need Studio lighting (under v8 rendering) switched on.":"";for(const f of vs){const u=c&&(r.fx10&f.bit)!==0,d=D(`#fx10-${f.bit}`);if(d.setAttribute("aria-checked",String(u)),d.disabled=!c,f.bit===ge.p3&&r&&!r.p3Can){d.setAttribute("aria-checked","false"),d.disabled=!0,D(`#fx10s-${f.bit}`).disabled=!0,D(`#fx10v-${f.bit}`).textContent="needs a wide-colour screen";continue}if(f.bit&Ke&&r&&this.quality.mode!=="auto"&&this.quality.level<2&&u){f.idx!==void 0&&(D(`#fx10v-${f.bit}`).textContent="High and Ultra only");continue}if(f.idx===void 0)continue;const v=D(`#fx10s-${f.bit}`),g=r?Math.round(r.s10[f.idx]*100):f.def??100;v.value=String(g),v.disabled=!u,D(`#fx10v-${f.bit}`).textContent=u?`${g}%`:f.note?`off, ${f.note}`:"off"}}D("#bench-btn").disabled=t!=="engine",D("#bench8-btn").disabled=t!=="engine",D("#bench9-btn").disabled=t!=="engine",D("#bench10-btn").disabled=t!=="engine"||!this.renderer.fx10Can,D("#bench11-btn").disabled=t!=="engine",D("#bench12-btn").disabled=t!=="engine",D("#bench-note").hidden=t==="engine",D("#prof8-btn").disabled=t!=="engine",D("#soup8-btn").disabled=t!=="engine",D("#sus8-btn").disabled=t!=="engine";const i=t!=="classic",o=t==="engine"?"engine":t==="living"?"living":t==="gl"?"enhanced":"classic";document.querySelectorAll("#rend [data-r]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.r===o))),document.querySelectorAll("#qual [data-q]").forEach(r=>{r.setAttribute("aria-pressed",String(r.dataset.q===String(this.quality.mode))),r.disabled=!i}),D("#gfx-note").textContent=this.rendererNote||(this.wet&&(t==="living"||t==="gl")?`This graphics mode does not draw ${this.green?"plants or water":"water"}. Use Engine or Classic. `:"")+(i?`${t==="engine"?"MORPH Engine (3D)":t==="living"?"Living matter (v3)":"WebGL 2 (v2)"} · ${(t==="engine"?Us:t==="living"?vn:bs)[this.quality.level].name}${t==="engine"&&this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}${this.quality.mode==="auto"?" (auto)":""}${this.quality.thermal?" · sustained-load hold":""}`:"Canvas 2D (v1 look)");const a="serviceWorker"in navigator?navigator.serviceWorker.controller?"Available offline.":"Offline cache not active yet.":"Offline mode not supported here.";D("#about").textContent=`v12.9.0-exp.3 · seed ${this.engine.seed} · tick ${this.engine.world.tick} · ${a}`}async runSustained(e={}){if(this.bench||this.renderer.kind!=="engine"||this.replay)return"";const t=e.rounds??5,n=e.perSceneMs??6e4;await this.autosave(),this.closeSheets();const i=this.renderer,o={engine:this.engine,playing:this.playing,speedIdx:this.speedIdx,mode:this.quality.mode},a=this.bench={rec:null,work:null,stop:!1},r=D("#bench-ov"),c=r.querySelector("p"),l=c?.textContent??"";c&&(c.textContent="Sustained run"),r.classList.add("on"),D("#bench-stop").onclick=()=>{a.stop=!0};const h=k=>new Promise(E=>setTimeout(E,k));let f=null,u="not supported";const d=navigator.wakeLock,v=async()=>{if(d)try{f=await d.request("screen"),u="on"}catch{u="refused"}};await v();let g=0,p=0,x=0;const b=()=>{document.visibilityState==="hidden"?p=performance.now():(p&&(g+=performance.now()-p),p=0,v())},A=()=>{x++};document.addEventListener("visibilitychange",b),i.canvas.addEventListener("webglcontextlost",A);const _={v:"12.9.0-exp.3",started:new Date().toISOString(),done:!1,stopped:!1,rounds:t,perSceneMs:n,fx:i.fx8,fx9:i.fx9,vista:i.view.vista,mesh:i.forceDensity===1?"Light":"Fine",ua:navigator.userAgent,wake:u,lost:0,cells:[],saved:""},R=()=>{_.saved=new Date().toISOString(),_.wake=u,_.lost=x;try{localStorage.setItem(sa,JSON.stringify(_))}catch{}};R(),this.quality.setMode("auto",performance.now());const w=performance.now();try{e:for(let k=1;k<=t;k++)for(const E of Vt){if(a.stop)break e;const T=Math.ceil(((t-k)*Vt.length+Vt.length-Vt.indexOf(E))*n/6e4);D("#bench-msg").textContent=`Round ${k}/${t} · ${E.name} · about ${T} min left`,this.engine=new ms(E.id,1);for(let B=0;B<300;B++)this.engine.tick();i.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.playing=!0,this.speedIdx=hs.indexOf(1);const L=this.quality.changeCount,U=g;await h(1e3),a.rec=[],a.work=[];const N=performance.now()+n-1e3;for(;performance.now()<N&&!a.stop;)await h(250);const P=a.rec.slice(1),q=a.work.slice(1);a.rec=a.work=null;const M=P.reduce((B,Z)=>B+Z,0),C=P.slice().sort((B,Z)=>B-Z);_.cells.push({round:k,id:E.id,name:E.name,fps:P.length?P.length*1e3/M:0,p95:C[Math.floor(C.length*.95)]??0,work:q.length?q.reduce((B,Z)=>B+Z,0)/q.length:0,level:`${Us[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`,steps:this.quality.changeCount-L,hold:this.quality.thermal,hidden:g>U||!!p}),R()}_.done=!a.stop,_.stopped=a.stop,R()}finally{document.removeEventListener("visibilitychange",b),i.canvas.removeEventListener("webglcontextlost",A),f&&f.release().catch(()=>{}),this.engine=o.engine,this.quality.setMode(o.mode,performance.now()),this.playing=o.playing,this.speedIdx=o.speedIdx,i.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.bench=null,c&&(c.textContent=l),r.classList.remove("on"),this.syncControls(),this.syncMenu()}const S=oa(_,(performance.now()-w)/6e4);return D("#bench-out").textContent=S,this.openSheet("bench-sheet"),S}startTouchTest(){this.closeSheets(),this.tt={taps:[],cur:null,prevTool:this.tool,t0:performance.now(),frames:0},this.tool="draw",this.syncControls(),this.toast(`Touch test: tap the plate ${na} times with one finger, about a second apart`,"ok",5e3)}touchFrame(e){const t=this.tt;if(!t)return;t.frames++;const n=t.cur;n&&(n.visArmed&&Number.isNaN(n.vis)&&(n.vis=e-n.down),n.matArmed&&Number.isNaN(n.mat)&&(n.mat=e-n.down),!Number.isNaN(n.vis)&&!Number.isNaN(n.mat)?(t.taps.push(n),t.cur=null):e-n.down>1500&&(t.cur=null)),t.taps.length>=na&&this.finishTouchTest(e)}finishTouchTest(e){const t=this.tt;if(!t)return;this.tt=null,this.tool=t.prevTool,this.syncControls();const n=t.frames/Math.max(.001,(e-t.t0)/1e3),i={v:"12.9.0-exp.3",at:new Date().toISOString(),ua:navigator.userAgent,scene:At(this.engine.experimentId).name,quality:`${this.quality.mode==="auto"?"Auto":"fixed"} ${Us[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`,fx:this.renderer.kind==="engine"?this.renderer.fx8:0,fx9:this.renderer.kind==="engine"?this.renderer.fx9:0,mesh:this.renderer.kind==="engine"&&this.renderer.forceDensity===1?"Light":"Fine",fps:n,vis:t.taps.map(o=>o.vis),mat:t.taps.map(o=>o.mat)};try{localStorage.setItem(ia,JSON.stringify(i))}catch{}this.showTouch(i)}showTouch(e){const t=xh,n=o=>`p50 ${t(o,.5).toFixed(0)} ms, p95 ${t(o,.95).toFixed(0)} ms, max ${Math.max(...o).toFixed(0)} ms; ${o.filter(a=>a>=100).length} of ${o.length} at 100 ms or more`,i=[`MORPH v${e.v} touch test ${e.at.slice(0,16).replace("T"," ")} UTC`,`Device: ${e.ua.replace(/^Mozilla\/5\.0 /,"")}`,`${e.scene}, ${e.quality}, v8 effects ${e.fx}${e.fx9!==void 0?`, v9 environment ${e.fx9}`:""}, surface mesh ${e.mesh}; ${e.vis.length} taps; ${e.fps.toFixed(1)} fps during the test`,`First visual response (the dent under the finger): ${n(e.vis)}`,`Matter appears (placed by the simulation):        ${n(e.mat)}`,"Each time runs from the touch event to the start of the display refresh that shows it; the display may add up to one more refresh (about 17 ms) that the page cannot see.",`Matter waits up to ${aa} ms after a finger lands so that a two-finger pinch never leaves a dab; lifting the finger sooner places it at once.`,`Per tap, visual / matter ms: ${e.vis.map((o,a)=>`${o.toFixed(0)}/${e.mat[a].toFixed(0)}`).join(" ")}`].join(`
`);return D("#bench-out").textContent=i,this.openSheet("bench-sheet"),i}showLastTouch(){try{const t=localStorage.getItem(ia);if(t)return this.closeSheets(),this.showTouch(JSON.parse(t))}catch{}this.closeSheets();const e="No touch test has been saved on this device yet.";return D("#bench-out").textContent=e,this.openSheet("bench-sheet"),e}showLastSustained(){let e="No sustained run has been saved on this device yet.";try{const t=localStorage.getItem(sa);t&&(e=oa(JSON.parse(t)))}catch{e="The saved sustained run could not be read."}return this.closeSheets(),D("#bench-out").textContent=e,this.openSheet("bench-sheet"),e}async updateBuild(){const e=D("#upd-btn");if(e.disabled||this.bench)return;const t="serviceWorker"in navigator?navigator.serviceWorker:null,n=t?await t.getRegistration("./").catch(()=>{}):void 0,i=e.textContent;e.disabled=!0,e.textContent="Checking for a newer build…";try{if(await this.autosave(),!t||!n){location.reload();return}const o=await n.update().then(()=>!0,()=>!1);(n.installing||n.waiting)&&(e.textContent="Getting the newer build…",await new Promise(h=>{const f=setTimeout(h,3e4);t.addEventListener("controllerchange",()=>{clearTimeout(f),h()},{once:!0})}));const r=document.querySelector('script[type="module"][src*="assets/index-"]')?.src.split("/").pop()??"",c=await fetch("./index.html",{cache:"no-store"}).then(h=>h.ok?h.text():"").catch(()=>""),l=/assets\/(index-[^"']+\.js)/.exec(c)?.[1]??"";if(l&&r&&l!==r){e.textContent="Reloading…",location.reload();return}o?this.toast("Already on the latest build (v12.9.0-exp.3).","ok",3200):this.toast("Couldn't check for a newer build just now (offline?). Still on v12.9.0-exp.3.","err",3600)}finally{e.disabled=!1,e.textContent=i}}toast(e,t="",n=2600){const i=D("#toast");i.textContent=e,i.className=`toast show ${t}`,clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>i.classList.remove("show"),n)}loadExperiment(e,t){this.replay=null,D("#replay-banner").classList.remove("on"),this.engine.reset(e,t),this.renderer.snap?.(),this.acc=0,this.dirty=!0,this.syncControls(),this.toast(At(e).hint,"",3600)}currentSaveBytes(){const e=this.engine;return hl(ll(At(e.experimentId).name,e.experimentId,e.seed,e.world,e.base,e.log))}saveAuto10(){if(this.bench)return;const e=JSON.stringify({v:"12.9.0-exp.3",m:Object.fromEntries([...this.quality.mem10].map(([t,n])=>[t,n.step]))});e!==this.autoSaved&&this.quality.mem10.size&&(this.autoSaved=e,Ft(ua,e))}async autosave(){if(this.saveAuto10(),!(!this.dirty||this.replay||this.bench)){this.dirty=!1;try{const e=await this.currentSaveBytes();await yn({id:"autosave",name:"Autosave",createdAt:new Date().toISOString(),experimentId:this.engine.experimentId,tick:this.engine.world.tick,bytes:e})}catch(e){this.dirty=!0,console.warn("autosave failed",e)}}}async saveSlot(){try{const e=await this.currentSaveBytes(),t=`slot-${Date.now()}`,n=At(this.engine.experimentId);await yn({id:t,name:n.name,createdAt:new Date().toISOString(),experimentId:n.id,tick:this.engine.world.tick,bytes:e}),Rh(),this.toast(`Saved ${n.name} at tick ${this.engine.world.tick}`,"ok"),await this.refreshSlots()}catch(e){this.toast(`Save failed: ${e.message}`,"err",4e3)}}async loadSlot(e,t=!1){try{const n=await wh(e);if(!n)throw new Error("Save not found");const i=await fl(n.bytes);return At(i.experimentId),this.engine=ms.fromWorlds(i.experimentId,i.seed,i.current,i.base,i.log),this.renderer.snap?.(),this.replay=null,this.acc=0,this.syncControls(),t||(this.toast(`Loaded ${i.name} · tick ${i.current.tick}`,"ok"),this.closeSheets()),!0}catch(n){return t||this.toast(`Could not load: ${n.message}`,"err",4e3),!1}}async refreshSlots(){const e=D("#slots");let t=[];try{t=await nr()}catch{e.innerHTML='<p class="muted">Storage is unavailable in this browser mode.</p>';return}e.innerHTML=t.length?"":'<p class="muted">No saves yet.</p>';for(const n of t){const i=new Date(n.createdAt).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),o=_e(`<div class="slot" data-slot="${n.id}"><div class="meta"><div class="n"></div><div class="s"></div></div>
        <button class="btn" data-act="load">Load</button>${n.id==="autosave"?"":'<button class="btn del" data-act="del" aria-label="Delete save">✕</button>'}</div>`);D(".n",o).textContent=n.name,D(".s",o).textContent=`${i} · tick ${n.tick} · ${(n.size/1024).toFixed(0)} KB`,o.addEventListener("click",async a=>{const r=a.target.closest("[data-act]");r&&(r.dataset.act==="load"?await this.loadSlot(n.id):(await Eh(n.id),await this.refreshSlots()))}),e.append(o)}}startReplay(){this.engine.flush();const e=this.engine;if(e.world.tick===e.base.tick){this.toast("Nothing to replay yet.");return}const t=xs(e.base);for(Na(t,e.base),this.replay={world:t,log:e.log.slice(),li:0,target:e.world.tick,expectHash:e.hash()};this.replay.li<this.replay.log.length&&this.replay.log[this.replay.li].t<t.tick;)this.replay.li++;D("#replay-banner").classList.add("on")}advanceReplay(e){const t=this.replay;if(t){for(let n=0;n<e&&t.world.tick<t.target;n++){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)Gs(t.world,t.log[t.li++]);Ln(t.world)}if(D("#replay-banner").textContent=`Replaying ${t.world.tick} / ${t.target}`,t.world.tick>=t.target){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)Gs(t.world,t.log[t.li++]);const n=js(t.world),i=n===t.expectHash;this.replay=null,D("#replay-banner").classList.remove("on"),window.__morphLastReplay={ok:i,got:n,expected:t.expectHash,tick:t.target},this.toast(i?`Replay matched exactly (hash ${n})`:`Replay mismatch: ${n} ≠ ${t.expectHash}`,i?"ok":"err",4200)}}}bindCanvas(e){const t=a=>{const r=e.getBoundingClientRect();return{x:a.clientX-r.left,y:a.clientY-r.top}},n=()=>{const a=[...this.touches.values()],r=a[0],c=a[1];return{cx:(r.x+c.x)/2,cy:(r.y+c.y)/2,d:Math.max(8,Math.hypot(r.x-c.x,r.y-c.y))}},i=a=>{const r=this.pendingStroke;!r||r.id!==a||(clearTimeout(r.timer),this.pendingStroke=null,!(this.replay||this.gestureLock)&&(this.strokeCount++,this.pointers.set(a,r.c),this.brushAt(r.c.x,r.c.y,0,0)))};e.addEventListener("pointerdown",a=>{if(a.preventDefault(),e.setPointerCapture(a.pointerId),this.touches.set(a.pointerId,t(a)),this.touches.size>=2){this.pendingStroke&&clearTimeout(this.pendingStroke.timer),this.pendingStroke=null,this.pointers.clear(),this.gestureLock=!0,this.tt&&(this.tt.cur=null),this.renderer.setTouch(0,0,!1),this.gesture=n();return}if(this.replay||this.gestureLock)return;const r=t(a),c=this.renderer.view.toCell(r.x,r.y);if(!c)return;const l=this.renderer.view.toGrid(r.x,r.y);if(this.renderer.setTouch(l.x,l.y,!0),this.noteInput(a),this.tt&&(this.tt.cur={down:a.timeStamp||performance.now(),visArmed:!1,vis:NaN,matQueued:!1,matArmed:!1,mat:NaN}),a.pointerType!=="touch"){this.strokeCount++,this.pointers.set(a.pointerId,c),this.brushAt(c.x,c.y,0,0);return}const h=a.pointerId;this.pendingStroke={id:h,c,timer:window.setTimeout(()=>i(h),aa)}}),e.addEventListener("pointermove",a=>{if(this.touches.has(a.pointerId)&&this.touches.set(a.pointerId,t(a)),this.gesture&&this.touches.size>=2){a.preventDefault();const p=n(),x=this.renderer.view.camera,b=this.renderer.view.toGrid(this.gesture.cx,this.gesture.cy);x.zoomAt(p.d/this.gesture.d,b.x,b.y,!0);const A=this.renderer.view.rect.scale;x.pan((p.cx-this.gesture.cx)/A,(p.cy-this.gesture.cy)/A,!0),this.gesture=p;return}if(this.pendingStroke?.id===a.pointerId){const p=t(a),x=this.renderer.view.toCell(p.x,p.y),b=this.pendingStroke.c;x&&(x.x!==b.x||x.y!==b.y)&&i(a.pointerId)}const r=this.pointers.get(a.pointerId);if(!r||this.replay)return;a.preventDefault();const c=t(a),l=this.renderer.view.toGrid(c.x,c.y);this.renderer.setTouch(l.x,l.y,!0),this.noteInput(a);const h=this.renderer.view.toCell(c.x,c.y);if(!h)return;const f=h.x-r.x,u=h.y-r.y,d=Math.max(Math.abs(f),Math.abs(u));if(d===0)return;const v=Math.max(1,Math.floor(this.brush/2)),g=Math.ceil(d/v);for(let p=1;p<=g;p++)this.brushAt(Math.round(r.x+f*p/g),Math.round(r.y+u*p/g),f,u);this.pointers.set(a.pointerId,h)});const o=a=>{a.type==="pointerup"?i(a.pointerId):this.pendingStroke?.id===a.pointerId&&(clearTimeout(this.pendingStroke.timer),this.pendingStroke=null),this.pointers.delete(a.pointerId),this.touches.delete(a.pointerId),this.touches.size<2&&(this.gesture=null),this.touches.size===0&&(this.gestureLock=!1),this.pointers.size===0&&this.renderer.setTouch(0,0,!1)};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("contextmenu",a=>a.preventDefault()),e.addEventListener("wheel",a=>{a.preventDefault();const r=e.getBoundingClientRect(),c=this.renderer.view.toGrid(a.clientX-r.left,a.clientY-r.top);this.renderer.view.camera.zoomAt(Math.exp(-a.deltaY*.0015),c.x,c.y)},{passive:!1}),document.addEventListener("gesturestart",a=>a.preventDefault())}brushAt(e,t,n,i){if(this.tool==="push"&&n===0&&i===0)return;if(this.tool==="draw"&&this.seed!==null&&this.green){const a=this.sown;if(a&&(n!==0||i!==0)&&Math.max(Math.abs(e-a.x),Math.abs(t-a.y))<Ch)return;if(this.sown={x:e,y:t},this.engine.world.ext.plants.st.every(c=>c!==et.NONE)){this.toast(`No room for more: ${xt} plants and seeds is the most a scene holds`);return}this.engine.queue({k:"sow",kin:this.seed,x:e,y:t}),this.dirty=!0,this.tt?.cur&&(this.tt.cur.matQueued=!0);return}if(this.tool==="draw"&&this.pour&&this.wet){this.engine.queue({k:"pour",what:this.pour,x:e,y:t,r:this.brush-1}),this.dirty=!0,this.tt?.cur&&(this.tt.cur.matQueued=!0);return}const o=this.mat===y.CRYSTAL?this.strokeCount&3:this.mat===y.REPLICATOR?2:0;this.engine.queue({k:"brush",tool:this.tool,mat:this.tool==="draw"?this.mat:void 0,gene:o,x:e,y:t,r:this.brush-1,dx:Math.sign(n),dy:Math.sign(i)}),this.dirty=!0,this.tt?.cur&&(this.tt.cur.matQueued=!0)}fixInstalledHeight(){const e=document.documentElement.style,t=navigator.standalone===!0||typeof matchMedia=="function"&&matchMedia("(display-mode: standalone)").matches,n=D("#sat-probe").getBoundingClientRect().height,i=window.innerHeight>window.innerWidth,o=(i?Math.max(screen.width,screen.height):0)-window.innerHeight,a=t&&i&&n>0&&Math.abs(o-n)<=2?o:0;return a?e.setProperty("--add-h",`${a}px`):e.removeProperty("--add-h"),a}onResize(){const e=window.visualViewport,t=Math.round(e?.width??window.innerWidth),n=Math.round(e?.height??window.innerHeight)+this.fixInstalledHeight(),i=D(".hud-top").getBoundingClientRect().bottom-4,o=D("#dock").getBoundingClientRect(),a=Math.min(window.devicePixelRatio||1,3);if(this.renderer.kind==="engine"){const r=this.renderer,c=D("#mats").getBoundingClientRect(),l=D(".transport").getBoundingClientRect(),h=!this.immersive&&o.top>=n/2&&c.width>t*.9;r.dockTop=h?c.top:0,r.dockEnd=h?l.bottom:0}if(this.immersive)this.renderer.resize(t,n,a,0,0);else if(o.top<n/2){const r=D("#safe-probe").getBoundingClientRect();this.renderer.resize(t,n,a,Math.max(0,i),r.height+4,Math.max(0,t-o.left+2),r.width)}else this.renderer.resize(t,n,a,Math.max(0,i),Math.max(0,n-o.top+2))}start(){const e=t=>t.addEventListener("scroll",()=>{(t.scrollTop||t.scrollLeft)&&t.scrollTo(0,0)},{passive:!0});e(document.documentElement),e(document.body),e(this.root),window.addEventListener("scroll",()=>{(window.scrollX||window.scrollY)&&window.scrollTo(0,0)},{passive:!0}),requestAnimationFrame(this.frame)}async runBenchmark(e={}){var U,N,P,q;if(e.v10&&(e={...e,env9:!0}),e.env9&&(e={...e,effects:!0}),this.bench||this.renderer.kind!=="engine"||this.replay)return"";const t=e.settle??1500,n=e.measure??6e3;e.v10&&!e.scenes&&(e.scenes=["crystal-garden","healing-bridge","replicator-soup"]);const i=e.green12?xi.filter(M=>(e.scenes??["meadow","pond","terrarium"]).includes(M.id)):e.wet11?bi.filter(M=>(e.scenes??["dam","thaw","river"]).includes(M.id)):Vt.filter(M=>!e.scenes||e.scenes.includes(M.id));await this.autosave(),this.closeSheets();const o=this.renderer;this.quality.noCap=!0;const a=new Map(this.quality.mem10),r={engine:this.engine,playing:this.playing,speedIdx:this.speedIdx,mode:this.quality.mode,v7:o.v7,fx8:o.fx8,mesh:o.forceDensity,ebrArmed:o.ebrArmed,fx9:o.fx9,fx10:o.fx10,vista:o.view.vista};o.view.vista=0,o.fx10=0,o.fx9=0;const c=o.forceDensity===1?"Light":"Fine",l=o.fx8||_n,h=r.fx9||Di,f=r.fx10||ki,u=this.bench={rec:null,work:null,stop:!1},d=D("#bench-ov");d.classList.add("on"),D("#bench-stop").onclick=()=>{u.stop=!0};const v=M=>new Promise(C=>setTimeout(C,M)),g=e.v10?[{label:"v9 High",v7:!0,fx:l,fx9:h,auto:!1},{label:"v10 High",v7:!0,fx:l,fx9:h,fx10:f&~Ke,auto:!1},{label:"old v10 High",v7:!0,fx:l,fx9:h,fx10:qs,auto:!1,old:!0},{label:"old v10 Auto",v7:!0,fx:l,fx9:h,fx10:qs,auto:!0,live:!0,old:!0},{label:"v10 Auto",v7:!0,fx:l,fx9:h,fx10:f&~Ke,auto:!0,live:!0}]:e.env9?[{label:"v8 High",v7:!0,fx:l,fx9:0,auto:!1},{label:"v9 High",v7:!0,fx:l,fx9:h,auto:!1},{label:"v9 no terrain",v7:!0,fx:l,fx9:h&-25,auto:!1},{label:"v8 Auto",v7:!0,fx:l,fx9:0,auto:!0,live:!0},{label:"v9 Auto",v7:!0,fx:l,fx9:h,auto:!0,live:!0}]:e.green12?[{label:"full frame",v7:!0,fx:l,fx9:h,fx10:f&~Ke,auto:!1,mesh:"light"},{label:"plants not drawn",v7:!0,fx:l,fx9:h,fx10:f&~Ke,auto:!1,mesh:"light",skip:["plants"]},{label:"no plant shadow",v7:!0,fx:l,fx9:h,fx10:f&~Ke,auto:!1,mesh:"light",skip:["plantshadow"]},{label:"no simulation",v7:!0,fx:l,fx9:h,fx10:f&~Ke,auto:!1,mesh:"light",paused:!0},{label:"Auto",v7:!0,fx:l,fx9:h,fx10:f&~Ke,auto:!0,live:!0,mesh:"light"}]:e.wet11?[{label:"full frame",v7:!0,fx:l,fx9:h,fx10:f&~Ke,auto:!1,mesh:"light"},{label:"water not drawn",v7:!0,fx:l,fx9:h,fx10:f&~Ke,auto:!1,mesh:"light",skip:["water"]},{label:"no simulation",v7:!0,fx:l,fx9:h,fx10:f&~Ke,auto:!1,mesh:"light",paused:!0},{label:"Auto",v7:!0,fx:l,fx9:h,fx10:f&~Ke,auto:!0,live:!0,mesh:"light"}]:e.soup?[{label:"full frame",v7:!0,fx:l,auto:!1,mesh:"light"},{label:"no cache redraw",v7:!0,fx:l,auto:!1,mesh:"light",skip:["cache"]},{label:"no sim, no cache",v7:!0,fx:l,auto:!1,mesh:"light",paused:!0,skip:["cache"]},{label:"half res",v7:!0,fx:l,auto:!1,mesh:"light",scale:.5},{label:"no surface",v7:!0,fx:l,auto:!1,mesh:"light",skip:["surface"]},{label:"flat living",v7:!0,fx:l,auto:!1,mesh:"light",dbg:1},{label:"no cell pattern",v7:!0,fx:l,auto:!1,mesh:"light",dbg:4},{label:"no membrane",v7:!0,fx:l,auto:!1,mesh:"light",skip:["shell"]},{label:"flat plate",v7:!0,fx:l,auto:!1,mesh:"light",dbg:2}]:e.profile?[{label:"full frame",v7:!0,fx:l,auto:!1,mesh:"light"},{label:"flat living",v7:!0,fx:l,auto:!1,mesh:"light",dbg:1},{label:"no cell pattern",v7:!0,fx:l,auto:!1,mesh:"light",dbg:4},{label:"flat plate",v7:!0,fx:l,auto:!1,mesh:"light",dbg:2},{label:"half res",v7:!0,fx:l,auto:!1,mesh:"light",scale:.5},{label:"no surface",v7:!0,fx:l,auto:!1,skip:["surface"],mesh:"light"}]:e.effects?[{label:"v7 High",v7:!0,fx:0,auto:!1},{label:"v8 High",v7:!0,fx:l,auto:!1},{label:"v7 Auto",v7:!0,fx:0,auto:!0,live:!0},{label:"v8 Auto",v7:!0,fx:l,auto:!0,live:!0},{label:"v8 flat plate",v7:!0,fx:l,auto:!1,dbg:2}]:[{label:"v7 High",v7:!0,fx:0,auto:!1},{label:"v8 High",v7:!0,fx:l,auto:!1},{label:"v8 Auto",v7:!0,fx:l,auto:!0}],p=[],x=e.effects||e.profile?["ebr","shed8"].filter(M=>!o.off7.has(M)):[];for(const M of x)o.off7.add(M);const b=e.effects||e.profile?2:1;let A=[];const _=e.effects||e.profile,R=i.length*(g.length*b+(_?1:0));let w=0;const S=3e3;try{for(const[M,C]of i.entries()){const B={id:C.id,name:C.name,fps:[],p95:[],work:[],settled:"",reps:g.map(()=>[]),phases:[]};p.push(B);let Z=null;const F=g.map((Q,ne)=>ne),K=e.effects||e.profile?[...F,...F.slice().reverse()]:M%2===0?[0,1,2]:[1,0,2],Y=(_?[-1]:[]).concat(K);for(const Q of Y){const ne=Q===-1,te=ne?K[0]:Q,ie=g[te];if(u.stop)break;w++,D("#bench-msg").textContent=`${w}/${R} · ${C.name} · ${ne?"warm-up":ie.label}`,o.v7=ie.v7,o.fx8=ie.fx,o.fx9=ie.fx9??0,o.fx10=ie.fx10??0,ie.old?o.off7.add("lean10"):o.off7.delete("lean10"),this.quality.mem10.clear();const Ce=new ms(C.id,1);if(e.green12)if(Z)Ce.world=xs(Z);else{for(let H=0;H<S&&!u.stop;H++)Ce.tick(),H%100===99&&(D("#bench-msg").textContent=`${C.name} · growing ${Math.round((H+1)*100/S)}%`,await v(0));Z=xs(Ce.world),D("#bench-msg").textContent=`${w}/${R} · ${C.name} · ${ne?"warm-up":ie.label}`}else for(let H=0;H<300;H++)Ce.tick();if(this.engine=Ce,o.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.playing=!ie.paused,this.speedIdx=hs.indexOf(1),this.quality.setMode(ie.auto?"auto":2,performance.now()),this.quality.forceScale=ie.scale,o.forceDensity=ie.mesh?ie.mesh==="light"?1:void 0:r.mesh,o.dbg8=ie.dbg??0,ie.live){for(const H of x)o.off7.delete(H);o.ebrArmed=!1}else for(const H of x)o.off7.add(H);A=(ie.skip??[]).filter(H=>!o.skip.has(H));for(const H of A)o.skip.add(H);ie.auto&&(this.quality.level=2);let ke=0,Fe=!1;if(ie.auto&&!ne){const H=performance.now();let V=this.quality.changeCount,j=H;for(await v(t*2),this.quality.changeCount!==V&&(V=this.quality.changeCount,j=performance.now());!u.stop;){const $=performance.now();if(this.quality.changeCount!==V&&(V=this.quality.changeCount,j=$),$-j>=Mh&&this.quality.held>=2)break;if($-H>=kh){Fe=!0;break}await v(100)}ke=(Fe?performance.now():j)-H}else await v(ie.auto?t*2:t);u.rec=[],u.work=[];const Oe=this.quality.changeCount;await v(ne?Math.min(n,2e3):n);for(const H of A)o.skip.delete(H);if(A=[],ne){u.rec=u.work=null,this.quality.forceScale=void 0;continue}const Pe=u.rec.slice(1),ce=u.work.slice(1);u.rec=u.work=null;const O=Pe.reduce((H,V)=>H+V,0),z=Pe.slice().sort((H,V)=>H-V);B.fps[te]=Pe.length?Pe.length*1e3/O:0,B.p95[te]=z[Math.floor(z.length*.95)]??0,B.work[te]=ce.length?ce.reduce((H,V)=>H+V,0)/ce.length:0;const ae=z[z.length>>1]??0;if(B.reps[te].push({fps:B.fps[te],p95:B.p95[te],work:B.work[te],un:Pe.length?Pe.filter(H=>Math.abs(H-ae)>5).length/Pe.length:0}),this.quality.forceScale=void 0,ie.auto){B.settled=`${Us[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`;const H=this.quality.changeCount-Oe,V=(U=B.stepsBy??(B.stepsBy={}))[N=ie.label]??(U[N]=[]);V.push(H);const j=(P=B.settleBy??(B.settleBy={}))[q=ie.label]??(P[q]=[]);j.push(Fe?"not settled in 20 s":`${(ke/1e3).toFixed(1)} s`),(B.settledBy??(B.settledBy={}))[ie.label]=`${B.settled}, settled after ${j.join(" / ")} (steps while measuring ${V.join("+")}, a minute ${Math.round(V.reduce(($,G)=>$+G,0)/V.length*6e4/n)})`}}}}finally{this.engine=r.engine,o.off7.delete("lean10"),this.quality.noCap=!1,this.quality.mem10.clear();for(const[M,C]of a)this.quality.mem10.set(M,C);o.v7=r.v7,o.fx8=r.fx8,o.fx9=r.fx9,o.fx10=r.fx10,o.view.vista=r.vista,o.forceDensity=r.mesh,o.dbg8=0,o.profile=!1,o.phaseSum=null;for(const M of A)o.skip.delete(M);for(const M of x)o.off7.delete(M);o.ebrArmed=r.ebrArmed,this.quality.forceScale=void 0,this.quality.setMode(r.mode,performance.now()),this.playing=r.playing,this.speedIdx=r.speedIdx,o.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.bench=null,d.classList.remove("on"),this.syncControls(),this.syncMenu()}const k=M=>M===void 0||M<=0?"  n/a":M.toFixed(1).padStart(5),E=[`MORPH v12.9.0-exp.3 benchmark ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC${u.stop?" (stopped early)":""}`,`Device: ${navigator.userAgent.replace(/^Mozilla\/5\.0 /,"").slice(0,110)}`,`Screen ${screen.width}x${screen.height} @${devicePixelRatio}x, sim 1x, ${n/1e3} s per run`,`v8 effects ${l} (${Pt.map(M=>`${M.name} ${Math.round(o.s8[M.idx]*100)}%`).join(", ")}); surface mesh ${e.profile?"Light":c}`],T=p.filter(M=>g.every((C,B)=>M.fps[B]!==void 0));if(e.profile){E[0]=E[0].replace(" benchmark "," frame profile ");const M=(F,K)=>F.length?F.reduce((Y,Q)=>Y+Q[K],0)/F.length:-1,C=F=>F.length>1?Math.abs(F[0].fps-F[F.length-1].fps)/2:0;for(const F of p)g.forEach((K,Y)=>{F.reps[Y].length&&(F.fps[Y]=M(F.reps[Y],"fps"),F.p95[Y]=M(F.reps[Y],"p95"),F.work[Y]=M(F.reps[Y],"work"))});E.push("All eight effects, fixed High, busy-frame resolution drop and effect shedding held off; one uncounted warm-up per scene, then each run twice (mirrored)."),e.soup&&(E[0]=E[0].replace(" frame profile "," Replicator Soup profile ")),e.green12&&(E[0]=E[0].replace(" frame profile "," plant benchmark ")),e.wet11&&(E[0]=E[0].replace(" frame profile "," water benchmark ")),E.push(e.green12?`Plants grown for ${S} ticks first. High in the first four columns: the whole frame, without drawing the plants, without their shadow map, and without any simulation. Auto: as in normal use, once it has held one level. Per cell: fps ± half the difference of the two runs (CPU ms per frame);`:e.wet11?"High in the first three columns: the whole frame, without drawing the water, and without any simulation (nothing moves). Auto: as in normal use, once it has held one level. Per cell: fps ± half the difference of the two runs (CPU ms per frame);":e.soup?"Each column takes one part away (no cache redraw keeps the surface cache as it is; no sim, no cache also runs no simulation ticks, so nothing changes or uploads; half res draws a quarter of the pixels; no surface skips the matter surface; flat living, no cell pattern and flat plate are test-only shading; no membrane skips the membrane layer). Per cell: fps ± half the difference of the two runs (CPU ms per frame);":"Each column simplifies or removes one part of the frame (flat living, no cell pattern and flat plate are test-only shading; half res draws a quarter of the pixels). Per cell: fps ± half the difference of the two runs (CPU ms per frame);"),E.push("below each scene, the ms per frame that taking the part away saved (its cost):"),E.push(`Scene               ${g.map(F=>F.label.padEnd(17)).join("| ")}`);const B=F=>F>0?F.toFixed(1):"n/a";for(const F of p){E.push(`${F.name.padEnd(19)} ${g.map((Y,Q)=>(F.reps[Q].length?`${B(F.fps[Q])}±${C(F.reps[Q]).toFixed(1)} (${B(F.work[Q])})`:"n/a").padEnd(17)).join("| ")}`);const K=F.fps[0]>0?1e3/F.fps[0]:NaN;if(E.push(`${"  saves ms".padEnd(19)} ${g.map((Y,Q)=>(Q===0?`${B(K)} ms frame`:F.fps[Q]>0?(K-1e3/F.fps[Q]).toFixed(1):"n/a").padEnd(17)).join("| ")}`),F.settledBy)for(const[Y,Q]of Object.entries(F.settledBy))E.push(`  ${Y}: ${Q}`)}const Z=E.join(`
`);return D("#bench-out").textContent=Z,this.openSheet("bench-sheet"),Z}if(e.effects){E[0]=E[0].replace(" benchmark ",e.v10?" v10 rendering benchmark ":e.env9?" v9 environment benchmark ":" v8 effects benchmark "),e.env9&&E.push(`v9 environment ${h} (sky ${Math.round(o.s9[0]*100)}%, terrain ${Math.round(o.s9[1]*100)}%, ${Ct[o.skyLook]?.name??""}, ${$t[o.landscape]?.name??""}, vegetation ${h&X.veg?Math.round(o.s9[4]*100)+"%":"off"})`);const M=(F,K)=>F.length?F.reduce((Y,Q)=>Y+Q[K],0)/F.length:-1,C=F=>F.length>1?Math.abs(F[0].fps-F[F.length-1].fps)/2:0;for(const F of p)g.forEach((K,Y)=>{F.reps[Y].length&&(F.fps[Y]=M(F.reps[Y],"fps"),F.p95[Y]=M(F.reps[Y],"p95"),F.work[Y]=M(F.reps[Y],"work"))});e.v10?E.push(`v10 parts ${f&~Ke} (${vs.filter(F=>f&~Ke&F.bit).map(F=>F.name+(F.idx===void 0?"":` ${Math.round(o.s10[F.idx]*100)}%`)).join(", ")})${o.p3Can?"":"; wide colour not available on this screen"}`,"High columns: fixed High (cost). old = v10.9.0-exp.3 with every part on. Auto columns: as in normal use, measured once Auto has held one step for 3 s (at most 20 s). One uncounted warm-up per scene, then each run twice (A..E then E..A)."):e.env9?E.push("High columns: fixed High, busy-frame resolution drop and shedding held off (cost); v9 no terrain = sky only. Auto columns: as in normal use, measured once Auto has held one level for 3 s (at most 20 s). One uncounted warm-up per scene, then each run twice (A..E then E..A)."):E.push("High columns: fixed High, busy-frame resolution drop and effect shedding held off (cost). Auto columns: as in normal use (auto quality, resolution drop and shedding armed), measured once Auto has held one level for 3 s (at most 20 s). v8 flat plate is test-only shading. One uncounted warm-up per scene, then each run twice (A..E then E..A). v7 columns draw exactly the v7 frame."),E.push(`Per cell: fps ± half the difference of the two runs (p95 frame ms, CPU ms per frame${e.v10?", share of frames off the usual interval":""}):`),E.push(`Scene               ${g.map(F=>F.label.padEnd(21)).join("| ")}`);const B=F=>F>0?F.toFixed(1):"n/a";for(const F of p)E.push(`${F.name.padEnd(19)} ${g.map((K,Y)=>(F.reps[Y].length?`${B(F.fps[Y])}±${C(F.reps[Y]).toFixed(1)} (${Math.round(F.p95[Y])}, ${B(F.work[Y])}${e.v10?`, ${Math.round(M(F.reps[Y],"un")*100)}%`:""})`:"n/a").padEnd(21)).join("| ")}`);if(T.length){const F=K=>T.reduce((Y,Q)=>Y+Q.fps[K],0)/T.length;E.push(`Average fps: ${g.map((K,Y)=>`${K.label} ${F(Y).toFixed(1)}`).join(", ")}`)}g.some(F=>F.live)&&E.push(`Auto settled at: ${p.map(F=>`${F.name} ${g.filter(K=>K.live).map(K=>`${K.label.split(" ")[0]} ${F.settledBy?.[K.label]??"n/a"}`).join(" / ")}`).join("; ")}`);const Z=E.join(`
`);return D("#bench-out").textContent=Z,this.openSheet("bench-sheet"),Z}E.push("Scene               v7 High fps (p95 ms) | v8 High fps (p95 ms) | v8 Auto fps, settles at");for(const M of p)E.push(`${M.name.padEnd(19)} ${k(M.fps[0])} (${k(M.p95[0])})       | ${k(M.fps[1])} (${k(M.p95[1])})       | ${k(M.fps[2])}  ${M.settled}`);if(T.length){const M=C=>T.reduce((B,Z)=>B+Z.fps[C],0)/T.length;E.push(`Average fps: v7 High ${M(0).toFixed(1)}, v8 High ${M(1).toFixed(1)}, v8 Auto ${M(2).toFixed(1)}`)}const L=E.join(`
`);return D("#bench-out").textContent=L,this.openSheet("bench-sheet"),L}debug(){const e=this.engine.world,t=this.frameTimes.slice().sort((n,i)=>n-i);return{experiment:this.engine.experimentId,tick:e.tick,hash:this.engine.hash(),playing:this.playing,tool:this.tool,mat:this.mat,logLength:this.engine.log.length,counts:Object.fromEntries([1,2,3,4,5,6].map(n=>[qn[n],j0(e,n)])),fps:this.fps,stepMs:this.stepMs,drawMs:this.drawMs,frameP50:t[Math.floor(t.length*.5)]??0,frameP95:t[Math.floor(t.length*.95)]??0,rect:this.renderer.view.rect,zoom:this.renderer.view.camera.zoom,render:this.renderer.stats(),replaying:!!this.replay,water:e.ext?.fluid?{total:Jn(e)/I,exact:Jn(e)===e.ext.fluid.added,pour:this.pour}:null,plants:e.ext?.plants?{...N0(e.ext.plants),exact:l0(e.ext.plants)===e.ext.plants.given,seed:this.seed}:null,swControlled:!!navigator.serviceWorker?.controller}}}async function zh(){const s=new Oh(document.getElementById("app"));window.__morph=s,await s.loadSlot("autosave",!0)?s.toast(`Resumed ${At(s.engine.experimentId).name} at tick ${s.engine.world.tick}`):s.toast(At(s.engine.experimentId).hint,"",3600),s.start(),new URLSearchParams(location.search).has("debug")&&ur(()=>import("./debug-BrCeZXg6.js"),[],import.meta.url).then(t=>t.installDebug(s));try{sessionStorage.removeItem("morph.v7.bridge")}catch{}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(t=>console.warn("SW registration failed",t))}zh();window.__morphReplayLog=Ba;window.__morphHash=js;function da(s){return s==="engine"||s==="v4"||s==="v5"||s==="v6"||s==="v7"?"engine":s==="living"||s==="v3"?"living":s==="enhanced"||s==="gl"||s==="v2"?"enhanced":s==="classic"?"classic":null}export{Vt as E,ir as G,Us as a};
