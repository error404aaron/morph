var Eo=Object.defineProperty;var To=(a,e,t)=>e in a?Eo(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var d=(a,e,t)=>To(a,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();const Ao="modulepreload",Ro=function(a,e){return new URL(a,e).href},ki={},ko=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let n=function(h){return Promise.all(h.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const r=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");s=n(t.map(h=>{if(h=Ro(h,i),h in ki)return;ki[h]=!0;const f=h.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(!!i)for(let b=r.length-1;b>=0;b--){const v=r[b];if(v.href===h&&(!f||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const p=document.createElement("link");if(p.rel=f?"stylesheet":Ao,f||(p.as="script"),p.crossOrigin="",p.href=h,l&&p.setAttribute("nonce",l),document.head.appendChild(p),f)return new Promise((b,v)=>{p.addEventListener("load",b),p.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function o(n){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=n,window.dispatchEvent(r),!r.defaultPrevented)throw n}return s.then(n=>{for(const r of n||[])r.status==="rejected"&&o(r.reason);return e().catch(o)})},g={EMPTY:0,WALL:1,FEED:2,CRYSTAL:3,MESH:4,REPLICATOR:5,HEATER:6},Mi={0:"Empty",1:"Wall",2:"Feed",3:"Crystal",4:"Mesh",5:"Replicator",6:"Heater"},Ct={CRYSTAL_MELT:.72,CRYSTAL_GROW_MAX:.55,MESH_BURN:.8,MESH_REPAIR_MAX:.6,REPL_KILL_BASE:.45,REPL_KILL_STEP:.12},ds=a=>a&7,vs=a=>a>>3&3,Kt=a=>a>>5&7,Mo=a=>50+Kt(a)*25,So=a=>500+Kt(a)*60,Lo=a=>Ct.REPL_KILL_BASE+vs(a)*Ct.REPL_KILL_STEP,it=[1,1,0,-1,-1,-1,0,1],at=[0,1,1,1,0,-1,-1,-1],Oa=[[0,2,4,6],[1,3,5,7],[0,1,3,4,5,7],[0,1,2,3,4,5,6,7]];function Ha(a){const e=new Uint32Array(4);let t=a>>>0;for(let i=0;i<4;i++){t=t+2654435769>>>0;let s=t;s=Math.imul(s^s>>>16,2246822507)>>>0,s=Math.imul(s^s>>>13,3266489909)>>>0,e[i]=(s^s>>>16)>>>0}return(e[0]|e[1]|e[2]|e[3])===0&&(e[0]=1),e}function vi(a){const e=Math.imul(Si(Math.imul(a[1],5),7),9)>>>0,t=a[1]<<9;return a[2]^=a[0],a[3]^=a[1],a[1]^=a[2],a[0]^=a[3],a[2]^=t,a[3]=Si(a[3],11),e}function Si(a,e){return(a<<e|a>>>32-e)>>>0}function Fe(a,e){return(vi(a)>>>16)*e>>>16}function Tt(a,e){return vi(a)>>>16<e}const U=1<<20,Cs=U>>8,Ze=U>>2,xs=U>>6,ri=U>>2,Li=U*8,Vt=U>>7,Qe=3,Se={FREEZE:.1,MELT:.12,BOIL:.62,DAMP:.3,L_ICE:.6,L_STEAM:1.2},Ks=Se.L_STEAM+Qe*Se.BOIL,ms=4096,Fo=ms*2,Fi=(U>>4)*3,Co=U>>3,Do=U>>4,ge={tension:1,seep:2,heat:4,phase:8,erode:16,react:32,drag:64,floats:128},$a=127,Le={WATER:0,OIL:1},Ae=0,mt=1,Te=2,rt=3,gi=new Uint8Array([Te,Ae,mt,Ae,Ae,mt,Ae,Ae]);function bi(a,e,t,i=$a){return{rules:i,liq:new Int32Array(a),ice:new Int32Array(a),vap:new Int32Array(a),kind:new Uint8Array(a),sed:new Int32Array(a),fr:new Int32Array(a),fd:new Int32Array(a),rng:Ha((t^1597463007)>>>0),taps:[],added:0,cls:new Uint8Array(a),p:new Int32Array(a),qr:new Int32Array(a),qd:new Int32Array(a),out:new Int32Array(a),s:new Int32Array(a),tr:new Int32Array(a),td:new Int32Array(a),hin:new Float64Array(a),sin:new Int32Array(a),two:!1,carries:!1,anyIce:!1,anyVap:!1,x0:new Int16Array(e),x1:new Int16Array(e)}}const Vs=["liq","ice","vap","kind","sed","fr","fd"];function Ga(a,e){a.rules=e.rules;for(const t of Vs)a[t].set(e[t]);a.rng.set(e.rng),a.taps=e.taps.map(t=>({...t})),a.added=e.added}function Po(a){const e=bi(a.liq.length,a.x0.length,0,a.rules);return Ga(e,a),e}function Ci(a){let e=0;for(let t=0;t<a.liq.length;t++)e+=a.liq[t]+a.ice[t]+a.vap[t];return e}const No=4;function Uo(a,e){const t=e.rules;t&ge.phase&&an(a,e),qo(e),zo(a,e),e.taps.length&&Oo(a,e);const i=a.params.gx!==0||a.params.gy!==0;if(t&ge.phase){if(e.anyVap)for(let s=0;s<2;s++)on(a,e);e.anyIce&&i&&(rn(a,e),ln(a,e))}if(e.two&&i&&nn(a,e),e.tr.fill(0),e.td.fill(0),e.qr.fill(0),e.qd.fill(0),Bo(a,e)){(a.tick&1)===0&&Io(a,e);for(let s=i?0:2;s<No;s++)s>0&&li(a,e),!i&&t&ge.tension&&Ho(a,e),Xo(a,e,i),i&&s&1&&(li(a,e),jo(a,e));t&(ge.drag|ge.erode)&&Jo(a,e)}e.carries&&en(a,e)}function Bo(a,e){return Xa(a,e,e.liq)}function Xa(a,e,t){const{liq:i,x0:s,x1:o}=e,n=a.w,r=a.h;let c=!1;for(let l=0;l<r;l++){const h=l*n;let f=0,u=n-1;for(;f<n&&(i[h+f]|t[h+f])===0;)f++;if(f===n){s[l]=n,o[l]=-1;continue}for(;(i[h+u]|t[h+u])===0;)u--;s[l]=f,o[l]=u,c=!0}return c&&li(a,e),c}function li(a,e){const{x0:t,x1:i}=e,s=a.w,o=a.h;let n=s,r=-1;for(let c=0;c<o;c++){const l=t[c],h=i[c],f=c<o-1?t[c+1]:s,u=c<o-1?i[c+1]:-1;let m=l<n?l:n,p=h>r?h:r;f<m&&(m=f),u>p&&(p=u),n=l,r=h,t[c]=p<m?s:m>0?m-1:0,i[c]=p<m?-1:p<s-1?p+1:s-1}}function Io(a,e){const{liq:t,kind:i,cls:s,p:o,x0:n,x1:r}=e,c=a.w,l=a.h;o.set(t);for(let h=0;h<l;h++){const f=h*c;for(let u=n[h];u<=r[h];u++){const m=f+u,p=o[m];if(p===0||p>=Vt||s[m]===Ae)continue;let b=p,v=-1;for(let x=0;x<4;x++){if(x===0&&u===0||x===1&&u===c-1||x===2&&h===0||x===3&&h===l-1)continue;const w=x===0?m-1:x===1?m+1:x===2?m-c:m+c,R=o[w];if(!(R<b||s[w]<mt||s[w]===rt||i[w]!==i[m])){if(R===b){v=-1;continue}b=R,v=w}}v<0||(e.rules&ge.heat&&(a.temp[v]=Os(a.temp[v],t[v]+e.ice[v],a.temp[m],p)),e.sed[v]+=e.sed[m],e.sed[m]=0,t[m]-=p,t[v]+=p)}}}function zo(a,e){const{type:t}=a,{cls:i,ice:s}=e,o=i.length;for(let n=0;n<o;n++)i[n]=gi[t[n]];if(e.anyIce)for(let n=0;n<o;n++){const r=s[n];if(r===0)continue;const c=i[n];c!==Ae&&r>=(c===Te?(U>>2)*3:(Ze>>2)*3)&&(i[n]=rt)}}function qo(a){const{liq:e,ice:t,vap:i,sed:s,kind:o}=a;let n=0,r=0,c=0,l=0;for(let h=0;h<e.length;h++)n|=t[h],r|=i[h],c|=s[h],e[h]!==0&&(l|=1<<o[h]);for(const h of a.taps)h.rate>0&&(l|=1<<h.kind);a.anyIce=n!==0,a.anyVap=r!==0,a.carries=c!==0,a.two=l===3}const Vo=(a,e)=>a===Te?U-e:a===mt?Ze-e:0;function Oo(a,e){const{liq:t,kind:i,cls:s,ice:o}=e;for(const n of e.taps)for(let r=Math.max(0,n.y-n.r);r<=Math.min(a.h-1,n.y+n.r);r++)for(let c=Math.max(0,n.x-n.r);c<=Math.min(a.w-1,n.x+n.r);c++){const l=r*a.w+c;if(n.rate<0){const h=Math.min(t[l],-n.rate);t[l]-=h,e.added-=h,e.rules&ge.erode&&n.kind===Le.WATER&&(e.sed[l]=0,a.type[l]===g.FEED&&(a.type[l]=g.EMPTY,a.energy[l]=0,a.gene[l]=0,a.age[l]=0,s[l]=Te))}else if(s[l]===Te&&(t[l]===0||i[l]===n.kind)){const h=Math.max(0,Math.min(n.rate,U-o[l]-t[l]));if(h===0)continue;t[l]+=h,i[l]=n.kind,e.added+=h}}}function Ho(a,e){const{liq:t,s:i,cls:s,x0:o,x1:n}=e,r=a.w,c=a.h;for(let l=0;l<c;l++){const h=l*r,f=n[l];for(let u=o[l];u<=f;u++){const m=h+u,p=t[m]>U?U:t[m];let b=0;u>0&&s[m-1]!==Ae&&(b+=(t[m-1]>U?U:t[m-1])-p),u<r-1&&s[m+1]!==Ae&&(b+=(t[m+1]>U?U:t[m+1])-p),l>0&&s[m-r]!==Ae&&(b+=(t[m-r]>U?U:t[m-r])-p),l<c-1&&s[m+r]!==Ae&&(b+=(t[m+r]>U?U:t[m+r])-p);let v=0;l>0&&(u>0&&s[m-r-1]!==Ae&&(v+=(t[m-r-1]>U?U:t[m-r-1])-p),u<r-1&&s[m-r+1]!==Ae&&(v+=(t[m-r+1]>U?U:t[m-r+1])-p)),l<c-1&&(u>0&&s[m+r-1]!==Ae&&(v+=(t[m+r-1]>U?U:t[m+r-1])-p),u<r-1&&s[m+r+1]!==Ae&&(v+=(t[m+r+1]>U?U:t[m+r+1])-p)),i[m]=(-p/$o|0)-((4*b+v)/Go|0)}}}const $o=48,Go=128;function Xo(a,e,t){const{liq:i,kind:s,cls:o,ice:n,p:r,qr:c,qd:l,out:h,s:f,x0:u,x1:m,fr:p,fd:b}=e,v=a.w,x=a.h,w=a.n,{gx:R,gy:E}=a.params,S=!t&&(e.rules&ge.tension)!==0,{fx:y,fy:k}=a,T=(e.rules&ge.seep)!==0,A=E*v+R,_=t?Cs:0;for(let D=0;D<x;D++){const L=D*v;for(let N=L+u[D],C=L+m[D];N<=C;N++){const q=i[N];h[N]=0;let V=0;if(q!==0){const O=o[N],P=n[N];O===Te?V=q+P<=U?t?q+P>>8:0:_+q+P-U:O===mt?V=q+P<=Ze?t?q+P>>6:0:_+q+P-Ze:V=Cs+q}r[N]=S?V+f[N]:V}}let M=!1;for(let D=0;D<x;D++){const L=D*v,N=D===x-1;for(let C=L+u[D],q=L+m[D],V=L+v-1;C<=q;C++){const O=i[C],P=C<V?i[C+1]:0,ie=N?0:i[C+v];if((O|P|ie)===0){c[C]=0,l[C]=0,p[C]=0,b[C]=0;continue}const G=o[C];for(let Z=0;Z<2;Z++){const J=Z===0?P:ie,le=Z===0?c:l,Ce=Z===0?p:b,pe=Z===0?C+1:C+v,Ue=(Z===0?C<V:!N)?o[pe]:rt;if((O|J)===0||Ue===rt||G===rt||O!==0&&J!==0&&s[C]!==s[pe]){le[C]=0,Ce[C]=0;continue}const Me=Z===0?R:E,Ve=r[C]+Me*Cs-r[pe];let re=0,B=0;if(G===Te&&Ue===Te){const $=s[O!==0?C:pe]===Le.OIL;if(re=Ce[C]+(Ve*3/8|0),$)re-=re/4|0;else{const Q=re<0?-re:re,ee=(Q>>(t?8:5))+((Q>>10)*(Q>>10)>>4)+1;re=Q<=ee?0:re<0?re+ee:re-ee}const H=Z===0?y[C]+y[pe]:k[C]+k[pe];H!==0&&(re+=H*(U>>8)),re>U>>1?re=U>>1:re<-524288&&(re=-524288),B=re;const X=re>0?O:J;if(X<U){const Q=((re<0?-re:re)>>6)*(X>>6)>>8;B=re<0?-Q:Q}if(t&&Me===0&&!$&&(O<U||J<U)){const Q=C+A,ee=pe+A;if(Q>=0&&Q<w&&ee>=0&&ee<w&&(o[Q]!==Te||i[Q]>=U-n[Q]-xs||O===0)&&(o[ee]!==Te||i[ee]>=U-n[ee]-xs||J===0)){const Y=O+n[C]>U?U:O+n[C],j=J+n[pe]>U?U:J+n[pe];B+=(Y-j)/8|0}}}else G===Ae||Ue===Ae?B=G===Ue?0:G===Ae?O>>2:-(J>>2):T&&(re=Ce[C]+(Ve*3/8|0),re=re/2|0,B=re);B>0?((O===0||J>Li||J===0&&t&&Me===0&&B<xs&&G===Te)&&(B=0),O===0&&(re=0),J===0&&Me>0&&O<ri&&G===Te&&(B=0),B>O&&(B=O),(h[C]+=B)>O&&(M=!0)):B<0&&((J===0||O>Li||O===0&&t&&Me===0&&-B<xs&&Ue===Te)&&(B=0),J===0&&(re=0),O===0&&Me<0&&J<ri&&Ue===Te&&(B=0),-B>J&&(B=-J),(h[pe]-=B)>J&&(M=!0)),Ce[C]=re,le[C]=B}}}if(M)for(let D=0;D<x;D++){const L=D*v;for(let N=L+u[D],C=L+m[D];N<=C;N++){const q=c[N],V=l[N];if(q!==0){const O=q>0?N:N+1,P=i[O],ie=h[O];ie>P&&(c[N]=q>0?Math.floor(q*P/ie):-Math.floor(-q*P/ie))}if(V!==0){const O=V>0?N:N+v,P=i[O],ie=h[O];ie>P&&(l[N]=V>0?Math.floor(V*P/ie):-Math.floor(-V*P/ie))}}}e.two&&Yo(a,e),Wo(a,e)}function Yo(a,e){const{liq:t,kind:i,qr:s,qd:o,x0:n,x1:r}=e,c=a.w;for(let l=0;l<a.h;l++){const h=l*c;for(let f=n[l];f<=r[l];f++){const u=h+f;if(t[u]!==0)continue;let m=0;const p=f>0&&s[u-1]>0,b=s[u]<0,v=l>0&&o[u-c]>0,x=o[u]<0;p&&(m|=1<<i[u-1]),b&&(m|=1<<i[u+1]),v&&(m|=1<<i[u-c]),x&&(m|=1<<i[u+c]),m===3&&(p&&i[u-1]===0&&(s[u-1]=0),b&&i[u+1]===0&&(s[u]=0),v&&i[u-c]===0&&(o[u-c]=0),x&&i[u+c]===0&&(o[u]=0))}}}function Os(a,e,t,i){const s=1+Qe*e/U,o=Qe*i/U;return(a*s+t*o)/(s+o)}function Wo(a,e){const{liq:t,kind:i,qr:s,qd:o,out:n,x0:r,x1:c,tr:l,td:h,sed:f,hin:u,sin:m,ice:p}=e,b=a.w,v=a.h,x=(e.rules&ge.heat)!==0,w=e.carries,R=a.temp;for(let E=0;E<v;E++){const S=E*b;for(let y=S+r[E],k=S+c[E];y<=k;y++){const T=s[y],A=o[y],_=y>S?s[y-1]:0,M=E>0?o[y-b]:0,D=t[y];if((T|A|_|M)===0){n[y]=-1;continue}l[y]+=T,h[y]+=A;const L=D+_+M-T-A;if(n[y]=L,x){const N=(_>0?_:0)+(T<0?-T:0)+(M>0?M:0)+(A<0?-A:0);if(N===0)u[y]=R[y];else{const C=(_>0?_*R[y-1]:0)+(T<0?-T*R[y+1]:0)+(M>0?M*R[y-b]:0)+(A<0?-A*R[y+b]:0),q=U+Qe*(L-N+p[y]);u[y]=(R[y]*q+Qe*C)/(q+Qe*N)}}if(w){let N=f[y];T>0?N-=gt(f[y],T,D):T<0&&(N+=gt(f[y+1],-T,t[y+1])),A>0?N-=gt(f[y],A,D):A<0&&(N+=gt(f[y+b],-A,t[y+b])),_>0?N+=gt(f[y-1],_,t[y-1]):_<0&&(N-=gt(f[y],-_,D)),M>0?N+=gt(f[y-b],M,t[y-b]):M<0&&(N-=gt(f[y],-M,D)),m[y]=N}}}for(let E=0;E<v;E++){const S=E*b;for(let y=S+r[E],k=S+c[E];y<=k;y++){const T=n[y];T<0||(t[y]===0&&T>0&&(i[y]=y>S&&s[y-1]>0?i[y-1]:s[y]<0?i[y+1]:E>0&&o[y-b]>0?i[y-b]:i[y+b]),x&&(R[y]=u[y]),w&&(f[y]=m[y]))}}for(let E=0;E<v;E++){const S=E*b;for(let y=S+r[E],k=S+c[E];y<=k;y++)n[y]>=0&&(t[y]=n[y])}}const gt=(a,e,t)=>a===0?0:Math.floor(a*e/t);function jo(a,e){const{gx:t,gy:i}=a.params;i!==0&&Di(a,e,i>0?a.h-2:1,-i,a.h-1,a.w,1,a.w,i*a.w),t!==0&&Di(a,e,t>0?a.w-2:1,-t,a.w-1,1,a.w,a.h,t)}function Di(a,e,t,i,s,o,n,r,c){const{liq:l,kind:h,cls:f,ice:u,x0:m,x1:p}=e,b=n===1,v=(e.rules&ge.seep)!==0,x=(e.rules&ge.heat)!==0,w=b?e.td:e.tr,R=a.temp,E=e.sed;for(let S=0,y=t;S<s;S++,y+=i){const k=y*o,T=b?p[y]:r-1;for(let A=b?m[y]:0;A<=T;A++){const _=k+A*n,M=l[_];if(M===0)continue;const D=f[_];if(D===rt||D===Ae)continue;const L=_+c,N=f[L];if(N===rt||N===Ae)continue;const C=l[L];if(C>0&&h[L]!==h[_]||M<ri&&C===0&&D===Te&&N===Te&&_-c>=0&&_-c<f.length&&f[_-c]!==Te)continue;const q=Vo(N,u[L])-C;if(q<=0)continue;let V=M<q?M:q;if(D===mt||N===mt){if(!v)continue;V>Ze>>4&&(V=Ze>>4)}else h[_]===Le.OIL&&V>U>>3&&C>0&&(V=U>>3);if(C===0&&(h[L]=h[_]),x&&R[_]!==R[L]&&(R[L]=Os(R[L],C+u[L],R[_],V)),E[_]>0){const O=V===M?E[_]:Math.floor(E[_]*V/M);E[_]-=O,E[L]+=O}l[_]=M-V,l[L]=C+V,w[c>0?_:L]+=c>0?V:-V}}}function Ko(a,e){return a.ext.fluid.ice[e]>U>>1}function Qo(a,e){const t=a.ext?.fluid;if(!t)return!1;if(t.ice[e]>Ze>>1)return!0;if(a.fx[e]!==0||a.fy[e]!==0)return!1;const i=t.liq[e];if(i===0)return!1;const s=a.w,{gx:o,gy:n}=a.params,r=e%s,c=e/s|0;if(o===0&&n===0)return(a.tick+r*5+c&3)!==0;const l=r-o,h=c-n,f=l>=0&&h>=0&&l<s&&h<a.h?h*s+l:-1,u=f>=0&&t.liq[f]>U>>2&&a.type[f]===g.EMPTY;if(u&&t.rules&ge.floats)return a.fx[e]=-o,a.fy[e]=-n,(a.tick+r&1)!==0;if(u||i>=Ze-(Ze>>3))return(a.tick+r*5+c&3)!==0;if(t.rules&ge.react&&i>Ze>>2){const m=r+o,p=c+n;if(m>=0&&p>=0&&m<s&&p<a.h&&a.type[p*s+m]!==g.EMPTY)return!0}return!1}function Zo(a,e,t){const i=a.ext?.fluid;if(!i)return;const s=gi[a.type[t]]===mt?Ze:0,o=i.liq[t]-s;o<=0||i.liq[e]>0&&i.kind[e]!==i.kind[t]||(i.rules&ge.heat&&(a.temp[e]=Os(a.temp[e],i.liq[e]+i.ice[e],a.temp[t],o)),i.kind[e]=i.kind[t],i.liq[e]+=o,i.liq[t]-=o)}function Pi(a,e,t,i){const s=a.w,{cls:o,liq:n,tr:r,td:c}=e,l=t%s,h=t/s|0;let f=0;if(i===0)for(const u of[h>0?t-s:-1,h<a.h-1?t+s:-1]){if(u<0||o[u]!==Te||n[u]<U>>3)continue;const m=(l>0?r[u-1]:0)+r[u]>>1;Math.abs(m)>Math.abs(f)&&(f=m)}else for(const u of[l>0?t-1:-1,l<s-1?t+1:-1]){if(u<0||o[u]!==Te||n[u]<U>>3)continue;const m=(h>0?c[u-s]:0)+c[u]>>1;Math.abs(m)>Math.abs(f)&&(f=m)}return f}function Jo(a,e){const{type:t}=a,{x0:i,x1:s,sed:o,rng:n}=e,r=a.w,c=(e.rules&ge.drag)!==0,l=(e.rules&ge.erode)!==0;for(let h=0;h<a.h;h++){const f=h*r;for(let u=i[h];u<=s[h];u++){const m=f+u;if(t[m]!==g.FEED)continue;const p=Pi(a,e,m,0),b=Pi(a,e,m,1),v=Math.abs(p),x=Math.abs(b),w=v>x?v:x;if(!(w<Co)){if(l&&w>Fi&&o[m]<Fo&&Tt(n,Math.min(16384,w-Fi>>8))){t[m]=g.EMPTY,a.energy[m]=0,a.gene[m]=0,a.age[m]=0,o[m]+=ms;continue}c&&a.fx[m]===0&&a.fy[m]===0&&(v>=x?a.fx[m]=p>0?1:-1:a.fy[m]=b>0?1:-1)}}}}function en(a,e){const{sed:t,liq:i,cls:s,tr:o,td:n}=e,{type:r}=a,{gx:c,gy:l}=a.params,h=a.w,f=a.h,u=l*h+c;for(let m=0;m<a.n;m++){const p=u>0?a.n-1-m:m,b=t[p];if(b===0)continue;const v=p%h,x=p/h|0,w=Math.max(Math.abs(o[p]),Math.abs(n[p]),v>0?Math.abs(o[p-1]):0,x>0?Math.abs(n[p-h]):0),R=i[p]>0,E=v+c,S=x+l,y=u!==0&&E>=0&&S>=0&&E<h&&S<f?S*h+E:-1,k=y>=0&&s[y]===Te&&r[y]===g.EMPTY;if(!(R&&w>Do))if(k){const T=R?b+15>>4:b;t[p]=b-T,t[y]+=T}else b>=ms&&r[p]===g.EMPTY&&s[p]===Te&&(r[p]=g.FEED,a.energy[p]=0,a.gene[p]=0,a.age[p]=0,t[p]=b-ms)}}const Ni=.05,tn=.0015;function sn(a,e){if(!(e.rules&ge.heat))return;const{temp:t,tempB:i,type:s}=a,{liq:o,ice:n}=e,r=a.w,c=a.h,l=a.params.ambient,h=(e.rules&ge.react)!==0,f=p=>(o[p]|n[p])!==0;if(!Xa(a,e,n))return;const{x0:u,x1:m}=e;for(let p=0;p<c;p++){const b=p*r;for(let v=u[p];v<=m[p];v++){const x=b+v;if(s[x]===g.HEATER)continue;const w=o[x]+n[x],R=v>0?x-1:-1,E=v<r-1?x+1:-1,S=p>0?x-r:-1,y=p<c-1?x+r:-1;if(w===0&&!(R>=0&&f(R)||E>=0&&f(E)||S>=0&&f(S)||y>=0&&f(y)))continue;const k=t[x];let T=0;for(let M=0;M<4;M++){const D=M===0?R:M===1?E:M===2?S:y;if(D<0)continue;const L=h&&(o[x]>0&&t[D]>Se.BOIL&&s[D]!==g.EMPTY&&s[D]!==g.HEATER||o[D]>0&&k>Se.BOIL&&s[x]!==g.EMPTY);T+=(L?Ni*4:Ni)*(t[D]-k)}const A=1+Qe*w/U;let _=k+T/A;_+=tn*(l-_)/A,i[x]=_<0?0:_>1?1:_}}}function an(a,e){const{liq:t,ice:i,vap:s,kind:o}=e,{temp:n,type:r}=a,c=a.w;for(let l=0;l<a.n;l++){let h=t[l],f=i[l],u=s[l];if((h|f|u)===0||gi[r[l]]===Ae)continue;const p=h===0||o[l]===Le.WATER;let b=n[l],v=1+Qe*(h+f)/U;if(p&&h>0&&b<Se.FREEZE){const x=Math.min(h,Math.floor((Se.FREEZE-b)*v*U/Se.L_ICE));h-=x,f+=x,b+=x*Se.L_ICE/U/v}else if(f>0&&b>Se.MELT){const x=Math.min(f,Math.floor((b-Se.MELT)*v*U/Se.L_ICE));x>0&&p&&(h===0&&(o[l]=Le.WATER),h+=x,f-=x,b-=x*Se.L_ICE/U/v)}else if(p&&h>0&&b>Se.BOIL){const x=Math.min(h,Math.floor((b-Se.BOIL)*v*U/Se.L_STEAM));h-=x,u+=x,b=(b*v-x*Ks/U)/(v-Qe*x/U),v-=Qe*x/U}if(u>0||h>0&&b>Se.DAMP){const x=b>Se.DAMP?Math.floor((b-Se.DAMP)*1.5*U):0;if(u>x&&p&&h+f<U&&f<(U>>2)*3){let w=u-x;w>Vt?w=Ui(a,e,l)?w+15>>4:w>U>>4?w+63>>6:0:Ui(a,e,l)||(w=0),w=Math.min(w,Math.max(0,Math.floor((Se.BOIL-b)*v*U/Se.L_STEAM))),w>0&&(h===0&&(o[l]=Le.WATER),h+=w,u-=w,b=(b*v+w*Ks/U)/(v+Qe*w/U))}else if(p&&u<x&&h>0){const w=l%c;if(l>=c&&r[l-c]===g.EMPTY&&t[l-c]<Vt||l<a.n-c&&r[l+c]===g.EMPTY&&t[l+c]<Vt||w>0&&r[l-1]===g.EMPTY&&t[l-1]<Vt||w<c-1&&r[l+1]===g.EMPTY&&t[l+1]<Vt){const R=Math.min(h,x-u>>9);h-=R,u+=R,b=(b*v-R*Ks/U)/(v-Qe*R/U)}}}n[l]=b,t[l]=h,i[l]=f,s[l]=u}}function Ui(a,e,t){if(e.liq[t]>=U>>3||e.ice[t]>0||a.type[t]!==g.EMPTY)return!0;const i=a.w,s=t%i,o=n=>a.type[n]!==g.EMPTY||e.ice[n]>0||e.liq[n]>=U>>1;return s>0&&o(t-1)||s<i-1&&o(t+1)||t>=i&&o(t-i)||t<a.n-i&&o(t+i)}function on(a,e){const{vap:t,cls:i,qr:s,qd:o}=e,n=a.w,r=a.h,c=a.n;let l=0,h=c-1;for(;l<c&&t[l]===0;)l++;if(l===c)return;for(;t[h]===0;)h--;const f=Math.max(0,(l/n|0)-1),u=Math.min(r,(h/n|0)+2),{gx:m,gy:p}=a.params,b=m!==0&&p!==0?4:3;for(let v=0;v<2;v++){const x=v===0?1:n,w=v===0?s:o,R=v===0?m:p;for(let E=f;E<(v===0||u<r?u:r-1);E++)for(let S=0;S<(v===0?n-1:n);S++){const y=E*n+S,k=y+x,T=t[y],A=t[k];if((T|A)===0||i[y]===Ae||i[k]===Ae||i[y]===rt||i[k]===rt){w[y]=0;continue}let _=(T-A)*7/32|0;R>0?_-=A>>b:R<0&&(_+=T>>b),w[y]=_}}for(let v=f;v<u;v++)for(let x=0;x<n;x++){const w=v*n+x;x<n-1&&s[w]!==0&&(t[w]-=s[w],t[w+1]+=s[w]),v<r-1&&o[w]!==0&&(t[w]-=o[w],t[w+n]+=o[w])}}function Ya(a,e,t,i){const{liq:s,ice:o,vap:n,kind:r,sed:c,cls:l}=e;let h=s[t];s[t]=s[i],s[i]=h,h=o[t],o[t]=o[i],o[i]=h,h=n[t],n[t]=n[i],n[i]=h,h=r[t],r[t]=r[i],r[i]=h,h=c[t],c[t]=c[i],c[i]=h,h=l[t],l[t]=l[i],l[i]=h,e.rules&ge.heat&&(h=a.temp[t],a.temp[t]=a.temp[i],a.temp[i]=h)}function nn(a,e){const{liq:t,ice:i,kind:s}=e,{gx:o,gy:n}=a.params,r=a.w,c=a.h;for(let l=0;l<c;l++)for(let h=0;h<r;h++){if(h+l+a.tick&1)continue;const f=l*r+h,u=h+o,m=l+n;if(t[f]===0||s[f]!==Le.WATER||u<0||m<0||u>=r||m>=c)continue;const p=m*r+u;t[p]===0||s[p]!==Le.OIL||(i[f]|i[p])!==0||a.type[f]!==g.EMPTY||a.type[p]!==g.EMPTY||Ya(a,e,f,p)}}const os=U>>2;function rn(a,e){const{ice:t,liq:i,sin:s,out:o}=e,{type:n}=a,{gx:r,gy:c}=a.params,l=a.w,h=a.h,f=a.n,u=c*l+r;s.fill(0);let m=0;const p=(R,E)=>{const S=R%l;return E===0?S>0?R-1:-1:E===1?S<l-1?R+1:-1:E===2?R>=l?R-l:-1:R<f-l?R+l:-1};let b=0;for(let R=0;R<f;R++){if(t[R]<os)continue;let E=n[R]!==g.EMPTY;for(let S=0;S<4&&!E;S++){const y=p(R,S);E=y<0||n[y]!==g.EMPTY}E?(s[R]=1,o[m++]=R):b++}if(b===0)return;const v=(R,E)=>{for(let S=R;S<m;S++)for(let y=0;y<4;y++){const k=p(o[S],y);k>=0&&s[k]===0&&t[k]>=os&&(s[k]=E,o[m++]=k)}};v(0,1);const x=R=>c*(R/l|0)+r*(R%l);let w=1;for(let R=0;R<f;R++){const E=u>0?f-1-R:R;if(t[E]<os||s[E]!==0)continue;const S=m;s[E]=++w,o[m++]=E,v(S,w);let y=1<<30,k=1<<30,T=!0,A=!0;for(let D=S;D<m;D++){const L=o[D],N=L%l,C=L/l|0;k=Math.min(k,x(L));for(let O=0;O<4;O++){const P=p(L,O);P>=0&&P!==L-u&&s[P]!==w&&i[P]>U>>1&&(y=Math.min(y,x(P)))}const q=(O,P)=>{const ie=N+O,G=C+P;if(ie<0||G<0||ie>=l||G>=h)return-1;const Z=G*l+ie;return s[Z]===w||n[Z]===g.EMPTY&&t[Z]<os?Z:-1};q(r,c)<0&&(T=!1);const V=q(-r,-c);(V<0||s[V]!==w&&i[V]<=U>>1)&&(A=!1)}if(T&&y<1<<30){let D=0;for(let L=S;L<m;L++)x(o[L])>=y-1&&D++;D*10>(m-S)*9&&(T=!1)}if(y>k&&(A=!1),A&&(T=!1),!A&&!T)continue;const _=T?u:-u,M=T?-1:1;o.subarray(S,m).sort((D,L)=>M*(x(D)-x(L))||D-L);for(let D=S;D<m;D++){const L=o[D];Ya(a,e,L,L+_),s[L+_]=w}}}function ln(a,e){const{ice:t,liq:i,cls:s}=e,{gx:o,gy:n}=a.params,r=a.w,c=a.h,l=n*r+o,h=(e.rules&ge.heat)!==0;for(let f=0;f<a.n;f++){const u=l>0?a.n-1-f:f,m=t[u];if(m===0||m>=os||s[u]===mt||s[u]===Ae)continue;const p=u%r,b=u/r|0,v=p+o,x=b+n;if(v<0||x<0||v>=r||x>=c)continue;const w=x*r+v;s[w]!==Te||t[w]+m>U||i[w]>U>>2||i[w]>0&&e.kind[w]!==Le.WATER||(h&&(a.temp[w]=Os(a.temp[w],i[w]+t[w],a.temp[u],m)),t[w]+=m,t[u]=0,s[u]=Te,s[w]=t[w]>=(U>>2)*3?rt:Te)}}function cn(a,e,t,i){if(a.type[i]!==g.EMPTY)return;const s=e.liq[i]+e.ice[i];if(t==="steam"){const n=Math.max(0,U-e.vap[i]);e.vap[i]+=n,e.added+=n;return}const o=Math.max(0,U-s);if(o!==0){if(t==="ice"){if(e.liq[i]>0&&e.kind[i]!==Le.WATER)return;e.ice[i]+=o}else{const n=t==="oil"?Le.OIL:Le.WATER;if(e.liq[i]>0&&e.kind[i]!==n||n!==Le.WATER&&e.ice[i]>0)return;e.liq[i]+=o,e.kind[i]=n}e.added+=o}}function hn(a,e){a.added-=a.liq[e]+a.ice[e]+a.vap[e],a.liq[e]=0,a.ice[e]=0,a.vap[e]=0,a.sed[e]=0,a.fr[e]=0,a.fd[e]=0}function ps(a,e){if(e.k==="param"){fn(a,e.key,e.value);return}if(e.k==="pour"&&!a.ext?.fluid)return;const t=Math.max(0,Math.min(8,e.r|0)),i=t*t+t,s=e.x|0,o=e.y|0;for(let n=-t;n<=t;n++)for(let r=-t;r<=t;r++){if(r*r+n*n>i)continue;const c=s+r,l=o+n;if(c<0||l<0||c>=a.w||l>=a.h)continue;const h=l*a.w+c;e.k==="pour"?cn(a,a.ext.fluid,e.what,h):(un(a,e,h),e.tool==="erase"&&a.ext?.fluid&&hn(a.ext.fluid,h))}}function fn(a,e,t){const i=a.params;e==="gx"||e==="gy"?i[e]=t>0?1:t<0?-1:0:e==="mutation"?i.mutation=Math.max(0,Math.min(1e3,Math.round(t))):e==="ambient"&&(i.ambient=Math.max(0,Math.min(1,Math.fround(t))))}function Bi(a,e){a.type[e]=g.EMPTY,a.energy[e]=0,a.gene[e]=0,a.age[e]=0}function Pe(a,e,t,i=0){a.type[e]=t,a.gene[e]=i&255,a.age[e]=0,a.energy[e]=t===g.MESH?60:t===g.REPLICATOR?40:0,a.blue[e]=t===g.MESH?g.MESH:0}function un(a,e,t){switch(e.tool){case"draw":{const i=e.mat??g.FEED,s=a.type[t];i===g.FEED?s===g.EMPTY&&Tt(a.rng,32768)&&Pe(a,t,i):(s===g.EMPTY||s===g.FEED||i===g.WALL||i===g.HEATER)&&Pe(a,t,i,e.gene??0);break}case"erase":Bi(a,t),a.blue[t]=0;break;case"cut":a.type[t]!==g.WALL&&a.type[t]!==g.HEATER&&Bi(a,t);break;case"heat":a.temp[t]=Math.min(1,a.temp[t]+.35);break;case"cool":a.temp[t]=Math.max(0,a.temp[t]-.35);break;case"push":{const i=Math.sign(e.dx??0),s=Math.sign(e.dy??0);a.fx[t]=i*6,a.fy[t]=s*6;break}}}const dn=.2,mn=.0015,pn=40,vn=220,Ii=30;function xi(a){gn(a),xn(a),bn(a),a.ext?.fluid&&Uo(a,a.ext.fluid),a.tick++}function gn(a){const{w:e,h:t,temp:i,tempB:s,type:o}=a,n=a.params.ambient;for(let r=0;r<t;r++){const c=r*e;for(let l=0;l<e;l++){const h=c+l;if(o[h]===g.HEATER){s[h]=1;continue}const f=i[h],u=l>0?i[h-1]:f,m=l<e-1?i[h+1]:f,p=r>0?i[h-e]:f,b=r<t-1?i[h+e]:f;let v=f+dn*((u+m+p+b)*.25-f);v+=mn*(n-v),s[h]=v<0?0:v>1?1:v}}a.ext?.fluid&&sn(a,a.ext.fluid),a.temp.set(s)}function bn(a){const{fx:e,fy:t,n:i}=a;for(let s=0;s<i;s++){const o=e[s];o!==0&&(e[s]=o>0?o-1:o+1);const n=t[s];n!==0&&(t[s]=n>0?n-1:n+1)}}function xn(a){const e=a.w,t=a.h,i=a.type,s=a.stamp,o=a.tick+1>>>0,n=a.params.gy,r=(a.tick&1)===0,c=n>0||n===0&&(a.tick&2)===0;for(let l=0;l<t;l++){const h=c?t-1-l:l;for(let f=0;f<e;f++){const u=r?f:e-1-f,m=h*e+u;if(s[m]===o)continue;switch(i[m]){case g.FEED:if(a.ext&&Qo(a,m))break;yi(a,u,h,m,o);break;case g.CRYSTAL:yn(a,u,h,m,o);break;case g.MESH:_n(a,u,h,m,o);break;case g.REPLICATOR:wn(a,u,h,m,o);break}}}}function ns(a,e,t,i){a.type[t]=a.type[e],a.energy[t]=a.energy[e],a.gene[t]=a.gene[e],a.age[t]=a.age[e],a.type[e]=g.EMPTY,a.energy[e]=0,a.gene[e]=0,a.age[e]=0,a.stamp[t]=i,a.ext&&Zo(a,e,t)}function rs(a,e,t){return e>=0&&t>=0&&e<a.w&&t<a.h&&a.type[t*a.w+e]===g.EMPTY&&!(a.ext?.fluid&&Ko(a,t*a.w+e))}function yi(a,e,t,i,s){let o=a.fx[i],n=a.fy[i];if(o=o>0?1:o<0?-1:0,n=n>0?1:n<0?-1:0,o===0&&n===0&&(o=a.params.gx,n=a.params.gy),o===0&&n===0){if(!Tt(a.rng,16384))return!1;const f=Fe(a.rng,4)*2;return o=it[f],n=at[f],rs(a,e+o,t+n)?(ns(a,i,(t+n)*a.w+e+o,s),!0):!1}if(rs(a,e+o,t+n))return ns(a,i,(t+n)*a.w+e+o,s),!0;let r,c,l,h;if(o===0||n===0?(r=o===0?-1:o,c=n===0?-1:n,l=o===0?1:o,h=n===0?1:n):(r=o,c=0,l=0,h=n),vi(a.rng)&1){const f=r,u=c;r=l,c=h,l=f,h=u}return rs(a,e+r,t+c)?(ns(a,i,(t+c)*a.w+e+r,s),!0):rs(a,e+l,t+h)?(ns(a,i,(t+h)*a.w+e+l,s),!0):!1}function yn(a,e,t,i,s){const o=a.temp[i];if(o>Ct.CRYSTAL_MELT){a.type[i]=g.FEED,a.energy[i]=0,a.stamp[i]=s;return}if(o>Ct.CRYSTAL_GROW_MAX)return;const n=Math.floor((Ct.CRYSTAL_GROW_MAX-o)*4e4);if(!Tt(a.rng,n))return;const r=Oa[a.gene[i]&3],c=r[Fe(a.rng,r.length)],l=e+it[c],h=t+at[c];if(l<0||h<0||l>=a.w||h>=a.h)return;const f=h*a.w+l;a.type[f]===g.FEED&&(a.type[f]=g.CRYSTAL,a.gene[f]=a.gene[i],a.energy[f]=0,a.age[f]=0,a.stamp[f]=s)}function _n(a,e,t,i,s){const o=a.w;if(a.temp[i]>Ct.MESH_BURN){a.type[i]=g.FEED,a.energy[i]=0,a.stamp[i]=s;return}let n=0;for(let u=0;u<8;u+=2){const m=e+it[u],p=t+at[u];if(m<0||p<0||m>=o||p>=a.h)continue;const b=a.type[p*o+m];(b===g.MESH||b===g.WALL)&&n++}if(n===0){a.blue[i]=0,yi(a,e,t,i,s);return}const r=Fe(a.rng,4)*2,c=e+it[r],l=t+at[r];if(c<0||l<0||c>=o||l>=a.h)return;const h=l*o+c,f=a.type[h];if(f===g.FEED&&a.energy[i]<vn)a.type[h]=g.EMPTY,a.energy[i]=Math.min(255,a.energy[i]+pn),a.stamp[h]=s;else if(f===g.MESH){const u=a.energy[i]+a.energy[h],m=u>>1;a.energy[i]=m,a.energy[h]=u-m}else f===g.EMPTY&&a.blue[h]===g.MESH&&a.energy[i]>=Ii&&a.temp[h]<Ct.MESH_REPAIR_MAX&&(a.type[h]=g.MESH,a.energy[i]-=Ii,a.energy[h]=0,a.gene[h]=0,a.age[h]=0,a.stamp[h]=s)}function wn(a,e,t,i,s){const o=a.w,n=a.gene[i],r=a.age[i]+1;if(a.age[i]=r>65535?65535:r,a.temp[i]>Lo(n)||r>So(n)){a.type[i]=g.FEED,a.energy[i]=0,a.gene[i]=0,a.age[i]=0,a.stamp[i]=s;return}if((r&1)===0){const f=3-vs(n),u=a.energy[i]+f;a.energy[i]=u>255?255:u}if(a.energy[i]>=Mo(n)){const f=ds(n),u=Tt(a.rng,32768)?f:Fe(a.rng,8);for(let m=0;m<8;m++){const p=u+m&7,b=e+it[p],v=t+at[p];if(b<0||v<0||b>=o||v>=a.h)continue;const x=v*o+b;if(a.type[x]!==g.FEED)continue;let w=n;a.params.mutation>0&&Fe(a.rng,1e3)<a.params.mutation&&(w=n^1<<Fe(a.rng,8));const R=a.energy[i]>>1;a.type[x]=g.REPLICATOR,a.gene[x]=w,a.energy[x]=R,a.age[x]=0,a.energy[i]-=R,a.stamp[x]=s,a.stamp[i]=s;return}}if(a.fx[i]!==0||a.fy[i]!==0){yi(a,e,t,i,s);return}if(!Tt(a.rng,16384))return;const c=Tt(a.rng,32768)?ds(n):Fe(a.rng,8),l=e+it[c],h=t+at[c];rs(a,l,h)&&ns(a,i,h*o+l,s)}const En=128,Wa=176;function ja(){return{gx:0,gy:1,mutation:10,ambient:.2}}function Ka(a,e=En,t=Wa,i=ja()){const s=e*t,o={w:e,h:t,n:s,tick:0,type:new Uint8Array(s),energy:new Uint8Array(s),gene:new Uint8Array(s),age:new Uint16Array(s),blue:new Uint8Array(s),temp:new Float32Array(s),fx:new Int8Array(s),fy:new Int8Array(s),rng:Ha(a),params:{...i},tempB:new Float32Array(s),stamp:new Uint32Array(s)};return o.temp.fill(i.ambient),o}function Us(a){const e={w:a.w,h:a.h,n:a.n,tick:a.tick,type:a.type.slice(),energy:a.energy.slice(),gene:a.gene.slice(),age:a.age.slice(),blue:a.blue.slice(),temp:a.temp.slice(),fx:a.fx.slice(),fy:a.fy.slice(),rng:a.rng.slice(),params:{...a.params},tempB:new Float32Array(a.n),stamp:new Uint32Array(a.n)};return a.ext&&(e.ext=Qa(a.ext)),e}function Qa(a){return a.fluid?{fluid:Po(a.fluid)}:{}}function Za(a,e){a.tick=e.tick,a.type.set(e.type),a.energy.set(e.energy),a.gene.set(e.gene),a.age.set(e.age),a.blue.set(e.blue),a.temp.set(e.temp),a.fx.set(e.fx),a.fy.set(e.fy),a.rng.set(e.rng),a.params={...e.params},a.stamp.fill(0),e.ext?a.ext?.fluid&&e.ext.fluid?Ga(a.ext.fluid,e.ext.fluid):a.ext=Qa(e.ext):delete a.ext}function Tn(a,e){let t=0;const i=a.type;for(let s=0;s<a.n;s++)i[s]===e&&t++;return t}const _i=9,An=[[ge.tension,3],[ge.seep,4],[ge.drag,4],[ge.heat,5],[ge.phase,6],[ge.erode,7],[ge.react,8]],Rn=a=>An.reduce((e,[t,i])=>a>=i?e|t:e,0)&$a,Ht=a=>Math.round(Wa*a),ys={bridgeDeckY:Ht(.6),fireLatticeTop:Ht(.2),fireLatticeBottom:Ht(.76),fireFloorY:Ht(.9)};function kn(a){for(let e=0;e<a.w;e++)Pe(a,e,g.WALL),Pe(a,(a.h-1)*a.w+e,g.WALL);for(let e=0;e<a.h;e++)Pe(a,e*a.w,g.WALL),Pe(a,e*a.w+a.w-1,g.WALL)}function he(a,e,t,i,s,o,n=0){for(let r=t;r<=s;r++)for(let c=e;c<=i;c++)c>=0&&r>=0&&c<a.w&&r<a.h&&Pe(a,r*a.w+c,o,n)}function Rt(a,e,t,i,s,o,n){for(let r=t;r<=s;r++)for(let c=e;c<=i;c++){const l=r*a.w+c;a.type[l]===g.EMPTY&&Tt(a.rng,n)&&Pe(a,l,o)}}function Ge(a,e){const t=Ka(a,void 0,void 0,{...ja(),...e});return kn(t),t}const _t=[{id:"crystal-garden",name:"Crystal Garden",blurb:"Seeds capture drifting feed and grow lattices.",hint:"Draw crystal seeds or heat a branch to melt it.",build(a){const e=Ge(a,{gx:0,gy:0,ambient:.15});Rt(e,1,1,e.w-2,e.h-2,g.FEED,Math.floor(65536*.28));for(let t=0;t<6;t++){const i=12+Fe(e.rng,e.w-24),s=20+Fe(e.rng,e.h-40);Pe(e,s*e.w+i,g.CRYSTAL,t&3)}return e}},{id:"healing-bridge",name:"Self-Healing Bridge",blurb:"Bonded mesh stores feed and rebuilds missing cells.",hint:"Use Cut on the bridge and watch it regrow.",build(a){const e=Ge(a,{gx:0,gy:1,ambient:.2}),t=ys.bridgeDeckY;he(e,1,t,14,e.h-2,g.WALL),he(e,e.w-15,t,e.w-2,e.h-2,g.WALL),he(e,15,t-4,e.w-16,t+1,g.MESH);for(let i=20;i<e.w-20;i+=12)he(e,i,t-14,i+1,t-5,g.MESH);return he(e,15,t-16,e.w-16,t-15,g.MESH),Rt(e,16,12,e.w-17,t-40,g.FEED,Math.floor(65536*.4)),e}},{id:"fire-lattice",name:"Fire Lattice",blurb:"Heat burns mesh to debris; it rebuilds once it cools.",hint:"Heat the lattice, or erase the heater to let it heal.",build(a){const e=Ge(a,{gx:0,gy:1,ambient:.2}),t=ys.fireLatticeTop,i=ys.fireLatticeBottom,s=ys.fireFloorY;for(let o=t;o<=i;o+=10)he(e,10,o,e.w-11,o+1,g.MESH);for(let o=10;o<=e.w-11;o+=12)he(e,o,t,o+1,i+1,g.MESH);return he(e,1,s,e.w-2,e.h-2,g.WALL),Rt(e,2,i+8,e.w-3,s-1,g.FEED,Math.floor(65536*.6)),Rt(e,2,3,e.w-3,t-6,g.FEED,Math.floor(65536*.3)),he(e,58,s-4,69,s-1,g.HEATER),e}},{id:"replicator-soup",name:"Replicator Soup",blurb:"Replicators copy their genome into feed, with mutation.",hint:"Colours are lineages. Raise mutation in the menu.",build(a){const e=Ge(a,{gx:0,gy:0,ambient:.2,mutation:25});Rt(e,1,1,e.w-2,e.h-2,g.FEED,Math.floor(65536*.33));for(let t=0;t<8;t++){const i=8+Fe(e.rng,e.w-16),s=8+Fe(e.rng,e.h-16);Pe(e,s*e.w+i,g.REPLICATOR,t*37&231)}return e}},{id:"avalanche",name:"Avalanche",blurb:"Loose matter under gravity, deflected by shelves.",hint:"Push matter around or change gravity in the menu.",build(a){const e=Ge(a,{gx:0,gy:1,ambient:.2});Rt(e,20,3,e.w-21,Ht(.3),g.FEED,Math.floor(65536*.7));for(let t=0;t<6;t++){const i=Ht(.36)+t*16,s=t%2===0;for(let o=0;o<50;o++){const n=s?8+o:e.w-9-o;he(e,n,i+(o>>2),n,i+(o>>2),g.WALL)}}return he(e,40,e.h-12,87,e.h-10,g.MESH),e}},{id:"selection-pressure",name:"Selection Pressure",blurb:"A hot zone lets only heat-tolerant lineages survive.",hint:"Watch new colours take the warm side over time.",build(a){const e=Ge(a,{gx:0,gy:0,ambient:.2,mutation:60});he(e,1,1,2,e.h-2,g.HEATER);for(const t of[18,34,50])for(let i=3;i<e.h-3;i+=5)Pe(e,i*e.w+t,g.HEATER);Rt(e,3,1,e.w-2,e.h-2,g.FEED,Math.floor(65536*.35));for(let t=0;t<10;t++){const i=70+Fe(e.rng,50),s=10+Fe(e.rng,e.h-20);Pe(e,s*e.w+i,g.REPLICATOR,2|(t&1)<<6)}for(let t=0;t<e.h;t++)for(let i=0;i<e.w;i++){const s=.2+.75*Math.max(0,1-i/64);e.temp[t*e.w+i]=Math.fround(s)}return e}}];function kt(a,e,t=Rn(_i)){const i=bi(a.n,a.h,e,t);return a.ext={fluid:i},i}function Oe(a,e,t,i,s,o,n="liq",r=Le.WATER){for(let c=i;c<=o;c++)for(let l=t;l<=s;l++){const h=c*a.w+l;if(a.type[h]!==g.EMPTY||e.liq[h]+e.ice[h]>0)continue;const f=h-a.w,u=n==="liq"&&a.params.gy>0&&e.liq[f]>=U?e.liq[f]+Cs:U;e[n][h]=u,e.kind[h]=r,e.added+=u}}function zi(a,e,t,i,s,o=Le.WATER,n=s){for(let r=i-s;r<=i+s;r++){const c=Math.floor(n*Math.sqrt(Math.max(0,1-(r-i)*(r-i)/(s*s+s))));Oe(a,e,t-c,r,t+c,r,"liq",o)}}function et(a,e,t,i,s,o,n=g.WALL){const r=Math.abs(i-e);for(let c=0;c<=r;c++){const l=e+(i>e?c:-c),h=Math.round(t+(s-t)*c/r);he(a,l,h,l,h+o-1,n)}}const Mn=[{id:"dam",name:"The Dam",blurb:"A mesh dam holds back a lake above a dry valley.",hint:"Pick Cut and open the dam.",wet:2,build(a){const e=Ge(a,{gx:0,gy:1,ambient:.2}),t=kt(e,a);he(e,1,104,57,e.h-2,g.WALL),et(e,58,104,84,140,e.h-141),he(e,85,140,e.w-2,e.h-2,g.WALL);for(let i=58;i<85;i++)for(let s=139;s<e.h-1;s++)Pe(e,s*e.w+i,g.WALL);for(let i=141;i<164;i++)for(let s=90;s<121;s++)Pe(e,i*e.w+s,g.EMPTY);for(let i=90;i<121;i++)Pe(e,140*e.w+i,g.EMPTY);he(e,50,52,55,103,g.MESH),Oe(e,t,1,58,49,103);for(let i=0;i<12;i++)he(e,94+i,163-i,116-i,163-i,g.FEED);return e}},{id:"drops",name:"Drops",blurb:"Water and oil without weight pull themselves round.",hint:"Push the drops together, or pour a new one.",wet:3,build(a){const e=Ge(a,{gx:0,gy:0,ambient:.2}),t=kt(e,a);Oe(e,t,16,22,46,52),Oe(e,t,76,30,112,42),Oe(e,t,20,80,30,120),zi(e,t,82,84,18,Le.OIL),Oe(e,t,40,134,60,154),zi(e,t,96,132,6,Le.OIL,17);for(let i=0;i<14;i++){const s=6+Fe(e.rng,e.w-16),o=6+Fe(e.rng,e.h-16),n=2+Fe(e.rng,3);Oe(e,t,s,o,s+n,o+n)}return e}},{id:"filter",name:"Sand Filter",blurb:"Water seeps through grains and drips out below.",hint:"Drop feed into the water, or cut the mesh floor.",wet:4,build(a){const e=Ge(a,{gx:0,gy:1,ambient:.2}),t=kt(e,a);et(e,1,40,44,82,4),et(e,e.w-2,40,e.w-45,82,4),he(e,41,82,44,112,g.WALL),he(e,e.w-45,82,e.w-42,112,g.WALL);for(let i=45;i<e.w-45;i++)i%9!==4&&Pe(e,112*e.w+i,g.WALL);for(let i=49;i<e.w-45;i+=9)he(e,i-2,114,i+2,114,g.WALL);he(e,45,84,e.w-46,111,g.FEED);for(let i=14;i<84;i++)for(let s=1;s<e.w-1;s++){const o=Math.min(s,e.w-1-s);i>=30&&(i<40||o>i-40)&&Oe(e,t,s,i,s,i)}return et(e,20,128,70,140,3),et(e,108,146,58,158,3),he(e,88,118,104,122,g.FEED),e}},{id:"thaw",name:"Thaw",blurb:"Ice hangs in the cold. Heaters melt it, and drips freeze again.",hint:"Heat the ice or cool the pool.",wet:6,build(a){const e=Ge(a,{gx:0,gy:1,ambient:.08}),t=kt(e,a);he(e,1,14,e.w-2,18,g.WALL),he(e,27,44,33,47,g.HEATER),he(e,64,34,70,37,g.HEATER),he(e,99,50,105,53,g.HEATER);for(let i=0;i<9;i++){const s=9+i*13+Fe(e.rng,5),o=22+Fe(e.rng,34),n=3+Fe(e.rng,3);for(let r=19;r<19+o;r++){const c=Math.max(0,Math.round(n*(1-(r-19)/o)));Oe(e,t,Math.max(1,s-c),r,Math.min(e.w-2,s+c),r,"ice")}}et(e,8,112,58,122,3),et(e,119,128,70,138,3),Oe(e,t,1,150,e.w-2,162),Oe(e,t,1,163,e.w-2,e.h-2),e.temp.fill(Math.fround(.08));for(let i=140;i<e.h;i++)for(let s=0;s<e.w;s++)e.temp[i*e.w+s]=Math.fround(.14);return e}},{id:"still",name:"The Still",blurb:"A heater boils the pool; steam cools on the roof and runs down the far side.",hint:"Watch the right tank fill. Cool the roof to speed it up.",wet:6,build(a){const e=Ge(a,{gx:0,gy:1,ambient:.2}),t=kt(e,a);he(e,72,112,76,e.h-2,g.WALL),et(e,1,100,98,78,4),et(e,99,78,e.w-2,90,4),he(e,1,e.h-6,71,e.h-2,g.WALL),he(e,18,e.h-7,54,e.h-5,g.HEATER),Oe(e,t,1,124,71,e.h-7),he(e,77,e.h-6,e.w-2,e.h-2,g.WALL);for(let i=124;i<e.h-6;i++)for(let s=1;s<72;s++)e.temp[i*e.w+s]=Math.fround(.56);return e}},{id:"river",name:"River",blurb:"A spring cuts its bed and lays the grains down where it slows.",hint:"Put a wall in the stream and see where it goes.",wet:7,build(a){const e=Ge(a,{gx:0,gy:1,ambient:.2}),t=kt(e,a);for(let i=1;i<e.w-1;i++){const s=58+Math.round(i*.52+5*Math.max(0,1-Math.abs(i-52)/12));he(e,i,s,i,e.h-2,g.FEED)}return he(e,1,150,e.w-2,e.h-2,g.WALL),he(e,1,70,5,149,g.WALL),he(e,108,60,e.w-2,149,g.EMPTY),he(e,106,118,108,149,g.WALL),he(e,78,112,88,118,g.WALL),he(e,1,24,14,26,g.WALL),t.taps.push({x:13,y:21,r:2,rate:U>>3,kind:Le.WATER,temp:.2},...[112,118,124].map(i=>({x:i,y:146,r:3,rate:-524288,kind:Le.WATER,temp:.2}))),e}},{id:"basin",name:"Open Basin",blurb:"An empty tank, a little water and some grains. Yours to fill.",hint:"Pour water and build around it.",wet:1,build(a){const e=Ge(a,{gx:0,gy:1,ambient:.2}),t=kt(e,a);et(e,1,130,40,e.h-6,5),et(e,e.w-2,130,e.w-41,e.h-6,5);for(let i=131;i<e.h-1;i++)for(let s=1;s<e.w-1;s++){const o=Math.min(s,e.w-1-s);e.type[i*e.w+s]===g.EMPTY&&o<40&&i>130+o&&Pe(e,i*e.w+s,g.WALL)}return Oe(e,t,1,150,e.w-2,e.h-2),he(e,6,122,26,129,g.FEED),e}}],Ds=Mn.filter(a=>(a.wet??0)<=_i);function ot(a){const e=_t.find(t=>t.id===a)??Ds.find(t=>t.id===a);if(!e)throw new Error(`Unknown experiment: ${a}`);return e}function He(a,e){for(let t=0;t<e.length;t++)a^=e[t],a=Math.imul(a,16777619);return a>>>0}const $e=a=>new Uint8Array(a.buffer,a.byteOffset,a.byteLength);function Sn(a,e){const t=e.ext.fluid;for(const s of Vs)a=He(a,$e(t[s]));a=He(a,$e(t.rng));const i=[t.rules,t.added,t.taps.length];for(const s of t.taps)i.push(s.x,s.y,s.r,s.rate,s.kind,s.temp);return He(a,$e(new Float64Array(i)))}function gs(a){let e=2166136261;e=He(e,$e(a.type)),e=He(e,$e(a.energy)),e=He(e,$e(a.gene)),e=He(e,$e(a.age)),e=He(e,$e(a.blue)),e=He(e,$e(a.temp)),e=He(e,$e(a.fx)),e=He(e,$e(a.fy)),e=He(e,$e(a.rng));const t=a.params,i=new Float64Array([a.tick,a.w,a.h,t.gx,t.gy,t.mutation,t.ambient]);return e=He(e,$e(i)),a.ext?.fluid&&(e=Sn(e,a)),e.toString(16).padStart(8,"0")}class $t{constructor(e,t){d(this,"world");d(this,"base");d(this,"log",[]);d(this,"experimentId");d(this,"seed");d(this,"pending",[]);this.experimentId=e,this.seed=t,this.world=ot(e).build(t),this.base=Us(this.world)}static fromWorlds(e,t,i,s,o){const n=Object.create($t.prototype);return n.experimentId=e,n.seed=t,n.world=i,n.base=s,n.log=o.slice(),n.pending=[],n}reset(e=this.experimentId,t=this.seed){this.experimentId=e,this.seed=t,this.world=ot(e).build(t),this.base=Us(this.world),this.log=[],this.pending=[]}queue(e){this.pending.push({...e,t:this.world.tick})}flush(){if(this.pending.length!==0){for(const e of this.pending)e.t=this.world.tick,ps(this.world,e),this.log.push(e);this.pending.length=0}}tick(){this.flush(),xi(this.world)}hash(){return gs(this.world)}replay(e=this.world.tick){return Ja(this.base,this.log,e)}}function Ja(a,e,t){const i=Us(a);Za(i,a);let s=0;for(;s<e.length&&e[s].t<i.tick;)s++;for(;i.tick<t;){for(;s<e.length&&e[s].t===i.tick;)ps(i,e[s++]);xi(i)}for(;s<e.length&&e[s].t===i.tick;)ps(i,e[s++]);return i}const eo="morph-save",Ln=2;function tt(a){const e=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);let t="";const i=32768;for(let s=0;s<e.length;s+=i)t+=String.fromCharCode.apply(null,e.subarray(s,s+i));return btoa(t)}function Fn(a){const e=atob(a),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t}function st(a,e,t){const i=Fn(e);if(i.byteLength!==a.byteLength)throw new Error(`Save is corrupt: ${t} has wrong size`);new Uint8Array(a.buffer,a.byteOffset,a.byteLength).set(i)}function qi(a){const e={w:a.w,h:a.h,tick:a.tick,params:{...a.params},rng:tt(a.rng),type:tt(a.type),energy:tt(a.energy),gene:tt(a.gene),age:tt(a.age),blue:tt(a.blue),temp:tt(a.temp),fx:tt(a.fx),fy:tt(a.fy)},t=a.ext?.fluid;if(t){const i=Object.fromEntries(Vs.map(s=>[s,tt(t[s])]));e.fluid={rules:t.rules,rng:tt(t.rng),taps:t.taps.map(s=>({...s})),added:t.added,...i}}return e}function Vi(a){if(!(a.w>0&&a.h>0&&a.w*a.h<=1<<20))throw new Error("Save is corrupt: bad grid size");const e=Ka(0,a.w,a.h,a.params);if(e.tick=a.tick,st(e.rng,a.rng,"rng"),st(e.type,a.type,"type"),st(e.energy,a.energy,"energy"),st(e.gene,a.gene,"gene"),st(e.age,a.age,"age"),st(e.blue,a.blue,"blue"),st(e.temp,a.temp,"temp"),st(e.fx,a.fx,"fx"),st(e.fy,a.fy,"fy"),a.fluid){const t=bi(e.n,e.h,0,a.fluid.rules);for(const i of Vs)st(t[i],a.fluid[i],i);st(t.rng,a.fluid.rng,"liquid rng"),t.taps=a.fluid.taps.map(i=>({...i})),t.added=a.fluid.added,e.ext={fluid:t}}return e}function Cn(a,e,t,i,s,o){return{format:eo,version:i.ext||s.ext?2:1,name:a,createdAt:new Date().toISOString(),experimentId:e,seed:t,hash:gs(i),current:qi(i),base:qi(s),log:o.slice()}}function Dn(a){if(!a||typeof a!="object")throw new Error("Not a MORPH save");const e=a;if(e.format!==eo)throw new Error("Not a MORPH save");if(e.version!==1&&e.version!==2)throw new Error(`Unsupported save version ${String(e.version)} (this build reads versions 1 to ${Ln})`);const t=e,i=Vi(t.current),s=Vi(t.base),o=gs(i);if(o!==t.hash)throw new Error("Save is corrupt: state hash mismatch");return{name:t.name,createdAt:t.createdAt,experimentId:t.experimentId,seed:t.seed,hash:o,current:i,base:s,log:t.log}}async function to(a,e){const t=new Response(new Blob([a]).stream().pipeThrough(e));return new Uint8Array(await t.arrayBuffer())}async function Pn(a){const e=new TextEncoder().encode(JSON.stringify(a));return to(e,new CompressionStream("gzip"))}async function Nn(a){let e;try{e=new TextDecoder().decode(await to(a,new DecompressionStream("gzip")))}catch{throw new Error("Save is corrupt: cannot decompress")}let t;try{t=JSON.parse(e)}catch{throw new Error("Save is corrupt: bad JSON")}return Dn(t)}const Oi=1,Hi=8,_s=(a,e,t)=>a<e?e:a>t?t:a;class Un{constructor(e,t){d(this,"zoom",1);d(this,"cx");d(this,"cy");d(this,"tz",1);d(this,"tcx");d(this,"tcy");this.gw=e,this.gh=t,this.cx=this.tcx=e/2,this.cy=this.tcy=t/2}get isZoomed(){return this.tz>1.001||this.zoom>1.001}clampTarget(){this.tz=_s(this.tz,Oi,Hi);const e=this.gw/(2*this.tz),t=this.gh/(2*this.tz);this.tcx=_s(this.tcx,e,this.gw-e),this.tcy=_s(this.tcy,t,this.gh-t)}zoomAt(e,t,i,s=!1){const o=_s(this.tz*e,Oi,Hi),n=o/this.tz;this.tcx=t-(t-this.tcx)/n,this.tcy=i-(i-this.tcy)/n,this.tz=o,this.clampTarget(),s&&this.snap()}pan(e,t,i=!1){this.tcx-=e,this.tcy-=t,this.clampTarget(),i&&this.snap()}reset(e=!1){this.tz=1,this.tcx=this.gw/2,this.tcy=this.gh/2,e&&this.snap()}copyFrom(e){this.tz=e.tz,this.tcx=e.tcx,this.tcy=e.tcy,this.snap()}snap(){this.zoom=this.tz,this.cx=this.tcx,this.cy=this.tcy}update(e){const t=1-Math.exp(-e*.016),i=this.tz-this.zoom,s=this.tcx-this.cx,o=this.tcy-this.cy;return Math.abs(i)<1e-4&&Math.abs(s)<.001&&Math.abs(o)<.001?(this.snap(),!1):(this.zoom+=i*t,this.cx+=s*t,this.cy+=o*t,!0)}view(e){const t=e.scale*this.zoom;return{x:e.x+e.w/2-this.cx*t,y:e.y+e.h/2-this.cy*t,w:this.gw*t,h:this.gh*t,scale:t}}}function Bn(a,e,t,i,s=0,o=0,n=0,r=0){const c=Math.max(a/2,t-n-r),l=Math.max(e/2,i-s-o),h=Math.min(c/a,l/e),f=a*h,u=e*h;return{x:r+(c-f)/2,y:s+(l-u)/2,w:f,h:u,scale:h}}function In(a,e,t,i,s){const o=Math.floor((i-a.x)/a.scale),n=Math.floor((s-a.y)/a.scale);return o<0||n<0||o>=e||n>=t?null:{x:o,y:n}}class Hs{constructor(e,t){d(this,"camera");d(this,"fit",{x:0,y:0,w:1,h:1,scale:1});d(this,"cssW",1);d(this,"cssH",1);d(this,"dpr",1);this.gw=e,this.gh=t,this.camera=new Un(e,t)}layout(e,t,i,s=0,o=0,n=0,r=0){this.cssW=e,this.cssH=t,this.dpr=i,this.fit=Bn(this.gw,this.gh,e,t,s,o,n,r)}get rect(){return this.camera.view(this.fit)}toCell(e,t){return In(this.rect,this.gw,this.gh,e,t)}toGrid(e,t){const i=this.rect;return{x:(e-i.x)/i.scale,y:(t-i.y)/i.scale}}}const ze=(a,e,t)=>(255<<24|t<<16|e<<8|a)>>>0,Ye=a=>a<0?0:a>255?255:a|0;function zn(a,e,t){const i=e*Math.min(t,1-t),s=o=>{const n=(o+a/30)%12;return t-i*Math.max(-1,Math.min(n-3,9-n,1))};return[s(0)*255,s(8)*255,s(4)*255]}const Pt=[6,8,15];function so(a){const e=vs(a),t=[190,140,40,0][e]+ds(a)*6-Kt(a)*4;return zn((t+360)%360,.85,.52+Kt(a)*.02)}class ws{constructor(e,t,i){d(this,"kind","classic");d(this,"canvas");d(this,"view");d(this,"ctx");d(this,"off");d(this,"offCtx");d(this,"img");d(this,"px");d(this,"replPal",new Uint32Array(256));d(this,"crystalPal");d(this,"thermal",new Uint32Array(256));d(this,"heatView",!1);d(this,"dpr",1);this.canvas=e,this.view=new Hs(t,i);const s=e.getContext("2d",{alpha:!1});if(!s)throw new Error("Canvas 2D unavailable");this.ctx=s,this.off=document.createElement("canvas"),this.off.width=t,this.off.height=i;const o=this.off.getContext("2d");if(!o)throw new Error("Canvas 2D unavailable");this.offCtx=o,this.img=o.createImageData(t,i),this.px=new Uint32Array(this.img.data.buffer);for(let n=0;n<256;n++){const[r,c,l]=so(n);this.replPal[n]=ze(r,c,l)}this.crystalPal=new Uint32Array([ze(120,220,255),ze(140,255,210),ze(190,170,255),ze(235,245,255)]);for(let n=0;n<256;n++){const r=n/255,c=r<.35?0:r<.7?(r-.35)/.35*255:255,l=r<.7?0:r<.9?(r-.7)/.2*230:230+(r-.9)/.1*25,h=r<.35?(.35-r)/.35*200:r>.9?(r-.9)/.1*255:0;this.thermal[n]=ze(Ye(c),Ye(l),Ye(h))}}resize(e,t,i,s=0,o=0,n=0,r=0){this.dpr=i,this.canvas.width=Math.max(1,Math.round(e*i)),this.canvas.height=Math.max(1,Math.round(t*i)),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.view.layout(e,t,i,s,o,n,r)}get rect(){return this.view.rect}setTouch(){}stats(){return{renderer:"classic"}}dispose(){}draw(e,t=0,i=0){const{px:s,replPal:o,crystalPal:n,thermal:r}=this,{type:c,temp:l,energy:h,gene:f,blue:u}=e,m=e.w,p=this.heatView,b=e.ext?.fluid,v=Pt[0],x=Pt[1],w=Pt[2];for(let y=0;y<e.n;y++){const k=c[y],T=l[y];let A;switch(k){case g.EMPTY:{if(u[y]===g.MESH)A=ze(34,24,60);else{let _=v,M=x,D=w;if(T>.3){const L=(T-.3)*1.4;_+=120*L,M+=30*L*L}else T<.12&&(D+=(.12-T)*260);A=ze(Ye(_),Ye(M),Ye(D))}break}case g.WALL:{const _=64+(y%m*7+(y/m|0)*13&7)*2;A=ze(_,_+6,_+22);break}case g.FEED:{const _=(y*2654435761>>>28)*3;A=ze(150+_,118+_,78+(_>>1));break}case g.CRYSTAL:A=n[f[y]&3];break;case g.MESH:{const _=.55+h[y]/255*.45;A=ze(Ye(150*_),Ye(96*_),Ye(255*_));break}case g.REPLICATOR:A=o[f[y]];break;case g.HEATER:A=ze(255,96+(y*31&31),40);break;default:A=ze(255,0,255)}if(b&&(b.liq[y]|b.ice[y]|b.vap[y])!==0){const _=(M,D,L,N,C)=>{const q=Math.min(1,M/U)*C;q>0&&(A=ze(Ye((A&255)*(1-q)+D*q),Ye((A>>8&255)*(1-q)+L*q),Ye((A>>16&255)*(1-q)+N*q)))};b.kind[y]===Le.OIL?_(b.liq[y],205,140,34,.85):_(b.liq[y],40,116,214,.8),_(b.ice[y],196,226,244,.9),_(b.vap[y],210,218,230,.6)}if(p){const _=r[T*255|0],M=(_&255)*.6+(A&255)*.4|0,D=(_>>8&255)*.6+(A>>8&255)*.4|0,L=(_>>16&255)*.6+(A>>16&255)*.4|0;A=ze(M,D,L)}s[y]=A}this.offCtx.putImageData(this.img,0,0);const R=this.ctx,E=this.dpr;R.fillStyle=`rgb(${Pt[0]},${Pt[1]},${Pt[2]})`,R.fillRect(0,0,this.canvas.width,this.canvas.height),R.imageSmoothingEnabled=!1;const S=this.rect;R.drawImage(this.off,Math.round(S.x*E),Math.round(S.y*E),Math.round(S.w*E),Math.round(S.h*E))}}const Yt=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:150,detail:0},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:350,detail:.6},{name:"High",pixelRatio:2,bloomLevels:2,particles:600,detail:1},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:900,detail:1}],Nt=2,qn=90,Vn=1500,On=500,Qs=20,$i=17.6,Zs=2e3,Hn=100,Js=8e3,ei=3e4,Ut=[1,.9,.8],$n=4e3,Gi=6e4,Xi=12e4,Es=3e5,Gn=150,Yi=1e3,Wi=[!1,!0,!1,!1],Xn=2,Bt=[1,.9,.8,.7,.6,.5],Yn=2,Wn=8e3,ji=15e3;class jn{constructor(e=Nt){d(this,"steady",!1);d(this,"pace","60");d(this,"noCap",!1);d(this,"step10",Yn);d(this,"rays10",!1);d(this,"scene10","");d(this,"sceneAt",0);d(this,"bad10",0);d(this,"goodMs10",0);d(this,"climbAt10",-1e9);d(this,"climbWait10",ji);d(this,"climbs10",0);d(this,"failed10",new Set);d(this,"mem10",new Map);d(this,"level");d(this,"mode","auto");d(this,"changes",[]);d(this,"fine",!1);d(this,"scaleIdx",0);d(this,"thermal",!1);d(this,"holdUntil",0);d(this,"fails",new Map);d(this,"buf",[]);d(this,"lastChange",0);d(this,"failedAt",new Map);d(this,"bufMs",0);d(this,"settleUntil",0);d(this,"v8",!1);d(this,"changeCount",0);d(this,"v10",!1);d(this,"shed",0);d(this,"held",0);d(this,"forceScale");this.level=e}get capped(){return this.steady&&!this.noCap&&this.pace==="30"}newScene(e,t){e&&(this.scene10=e),this.sceneAt=t,this.bad10=0,this.goodMs10=0,this.climbAt10=-1e9,this.climbWait10=ji,this.climbs10=0,this.failed10.clear(),this.buf=[],this.bufMs=0,this.held=0,this.steady&&(this.shed=0),this.settleUntil=t+900;const i=this.mem10.get(this.memKey10());i&&(this.step10=Math.min(Bt.length-1,Math.max(0,i.step)))}memKey10(){return`${this.scene10}|${this.mode}|${this.pace}`}setPace(e,t){this.pace=e,this.newScene("",t)}steadyStep(e){const t=this.buf.length;if(t<45&&!(this.bufMs>=1200&&t>=8))return!1;const i=this.capped?100/3:50/3;let s=0,o=0;for(const m of this.buf)m>i*1.3&&s++,o+=m;const n=o/t,r=this.bufMs,c=this.mode==="auto";this.buf=[],this.bufMs=0;const l=e-this.sceneAt<Wn;if(s/t<=.1)return this.bad10=0,this.goodMs10+=r,this.held++,c&&this.step10>0&&this.goodMs10>=this.climbWait10&&!this.failed10.has(this.step10-1)?(this.climbAt10=e,this.climbWait10*=2,this.climbs10++,this.goodMs10=0,this.move10(this.step10-1,e,n)):(this.mem10.set(this.memKey10(),{step:this.step10}),!1);this.goodMs10=0,this.bad10++;const h=e-this.climbAt10<6e3;if(this.bad10<(l||h?1:4))return!1;if(this.bad10=0,c&&this.rays10&&this.shed===0)return this.shed=1,this.move10(this.step10,e,n);const f=Bt.length-1;if(!c||this.step10>=f)return this.held++,!1;this.failed10.add(this.step10);let u=this.step10+1;if(l&&!h){const m=Bt[this.step10]*Math.sqrt(i/Math.max(i,n-8.333333333333334));for(;u<f&&u<this.step10+3&&Bt[u]>m;)u++}return this.move10(u,e,n)}move10(e,t,i){return this.changes.push({at:Math.round(t),from:this.level,to:this.level,p90:Math.round(i*10)/10,scale:Bt[e],shed:this.shed}),this.changes.length>20&&this.changes.shift(),this.changeCount++,this.held=0,this.step10=e,this.settleUntil=t+700,this.mem10.set(this.memKey10(),{step:e}),!0}setMode(e,t=0){this.mode=e,this.buf=[],this.bufMs=0,this.lastChange=t,this.scaleIdx=0,this.shed=0,this.thermal=!1,this.holdUntil=0,this.held=0,e!=="auto"?this.level=e:this.level=Math.min(this.level,Nt),this.newScene("",t)}get scale(){return this.steady?this.forceScale??(this.mode==="auto"?Bt[this.step10]:1):this.fine?this.forceScale??Ut[this.scaleIdx]:1}sample(e,t){if(this.steady)return this.mode==="auto"&&(this.level=Nt),e>400?(this.buf=[],this.bufMs=0,!1):t<this.settleUntil?!1:(this.buf.push(e),this.bufMs+=e,this.steadyStep(t));if(this.mode!=="auto")return!1;if(e>1e3)return this.buf=[],this.bufMs=0,!1;if(t<this.settleUntil)return!1;const i=Math.min(e,250);this.buf.push(i),this.bufMs+=i;const s=this.buf.length>=3&&Math.min(...this.buf.slice(-3))>=Hn;if(this.buf.length<qn&&!(this.bufMs>=Vn&&this.buf.length>=10)&&!s)return!1;const o=this.buf.slice().sort((l,h)=>l-h);this.buf=[],this.bufMs=0;const n=o[Math.floor(o.length*.9)],r=t-this.lastChange,c=this.decide(n,t,r);return!c&&r>Zs&&this.held++,c}decide(e,t,i){if(this.fine)return this.fineStep(e,t,i);if(e>Qs&&this.level>0&&i>Zs)return this.failedAt.set(this.level,t),this.change(this.level-1,t,e);if(e<$i&&this.level<Nt&&i>Js){const s=this.failedAt.get(this.level+1);if(s===void 0||t-s>ei)return this.change(this.level+1,t,e)}return!1}fineStep(e,t,i){if(this.v10||(this.shed=0),this.v10&&this.shed<Xn&&e>Qs&&i>Yi){i>Gi&&(this.thermal=!0,this.holdUntil=t+Xi),this.failedAt.set(1e3+this.shed,t);const o=(this.fails.get(1e3+this.shed)??[]).filter(n=>t-n<Es);return o.push(t),this.fails.set(1e3+this.shed,o),this.shed++,this.change(this.level,t,e,this.scaleIdx)}const s=this.v8&&this.scaleIdx<Ut.length-1?Yi:Zs;if(e>Qs&&i>s&&(this.level>0||this.scaleIdx<Ut.length-1)){const o=i>Gi,n=this.level*10+this.scaleIdx,r=(this.fails.get(n)??[]).filter(c=>t-c<Es);return r.push(t),this.fails.set(n,r),this.failedAt.set(n,t),o&&(this.thermal=!0,this.holdUntil=t+Xi),this.scaleIdx<Ut.length-1?this.change(this.level,t,e,this.scaleIdx+1):this.change(this.level-1,t,e,this.v8&&Wi[this.level-1]?1:0)}if(e<$i&&i>$n&&t>=this.holdUntil){this.thermal=!1;let o=this.level,n=this.scaleIdx-1;if(this.v8&&n===0&&Wi[o]&&(n=-1),n<0){if(this.level>=Nt&&this.shed>0&&i>Js){const h=1e3+this.shed-1,f=this.failedAt.get(h);return(this.fails.get(h)??[]).filter(m=>t-m<Es).length>=2||f!==void 0&&t-f<ei?!1:(this.shed--,this.change(this.level,t,e,0))}if(this.level>=Nt||i<=Js)return!1;o=this.level+1,n=Ut.length-1}const r=o*10+n,c=(this.fails.get(r)??[]).filter(h=>t-h<Es),l=this.failedAt.get(r);return c.length>=2||l!==void 0&&t-l<ei?!1:this.change(o,t,e,n)}return!1}change(e,t,i,s=0){const o={at:Math.round(t),from:this.level,to:e,p90:Math.round(i*10)/10};return this.fine&&(o.scale=Ut[s],this.thermal&&(o.thermal=!0),this.v10&&(o.shed=this.shed)),this.changeCount++,this.held=0,this.changes.push(o),this.scaleIdx=this.fine?s:0,this.changes.length>20&&this.changes.shift(),this.level=e,this.lastChange=t,this.settleUntil=t+(this.v8&&e===o.from?Gn:On),!0}get current(){return Yt[this.level]}}const Qt=7;class io{constructor(e=1200){d(this,"data");d(this,"vx");d(this,"vy");d(this,"life");d(this,"maxLife");d(this,"drag");d(this,"grav");d(this,"col");d(this,"size");d(this,"x");d(this,"y");d(this,"count",0);d(this,"cap",600);this.max=e,this.data=new Float32Array(e*Qt),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.x=new Float32Array(e),this.y=new Float32Array(e)}spawn(e,t,i,s,o,n,r,c,l,h=0,f=1.5){if(this.count>=this.cap||this.count>=this.max)return;const u=this.count++;this.x[u]=e,this.y[u]=t,this.vx[u]=i,this.vy[u]=s,this.life[u]=this.maxLife[u]=o,this.col[u*3]=n,this.col[u*3+1]=r,this.col[u*3+2]=c,this.size[u]=l,this.grav[u]=h,this.drag[u]=f}burst(e,t,i,s,o,n,r,c,l,h=0){for(let f=0;f<i;f++){const u=Math.random()*Math.PI*2,m=s*(.4+Math.random()*.6);this.spawn(e,t,Math.cos(u)*m,Math.sin(u)*m,o*(.6+Math.random()*.4),n,r,c,l,h)}}update(e,t,i){let s=0;const o=this.data;for(let n=0;n<this.count;n++){const r=this.life[n]-e;if(r<=0)continue;const c=Math.exp(-this.drag[n]*e);let l=this.vx[n]*c+t*this.grav[n]*e,h=this.vy[n]*c+i*this.grav[n]*e;const f=this.x[n]+l*e,u=this.y[n]+h*e;this.x[s]=f,this.y[s]=u,this.vx[s]=l,this.vy[s]=h,this.life[s]=r,this.maxLife[s]=this.maxLife[n],this.drag[s]=this.drag[n],this.grav[s]=this.grav[n],this.size[s]=this.size[n],this.col[s*3]=this.col[n*3],this.col[s*3+1]=this.col[n*3+1],this.col[s*3+2]=this.col[n*3+2];const m=s*Qt,p=r/this.maxLife[s];o[m]=f,o[m+1]=u,o[m+2]=this.col[s*3],o[m+3]=this.col[s*3+1],o[m+4]=this.col[s*3+2],o[m+5]=p*p*(3-2*p),o[m+6]=this.size[s],s++,l=h=0}this.count=s}clear(){this.count=0}}function Ki(a,e,t,i){const s=a.createShader(e);if(!s)throw new Error("createShader failed");if(a.shaderSource(s,t),a.compileShader(s),!a.getShaderParameter(s,a.COMPILE_STATUS)&&!a.isContextLost()){const o=a.getShaderInfoLog(s);throw a.deleteShader(s),new Error(`${i} shader: ${o}`)}return s}function xe(a,e,t,i,s=[]){const o=a.createProgram();if(!o)throw new Error("createProgram failed");const n=Ki(a,a.VERTEX_SHADER,e,i+".vs"),r=Ki(a,a.FRAGMENT_SHADER,t,i+".fs");if(a.attachShader(o,n),a.attachShader(o,r),s.forEach((h,f)=>a.bindAttribLocation(o,f,h)),a.linkProgram(o),!a.getProgramParameter(o,a.LINK_STATUS)&&!a.isContextLost())throw new Error(`${i} link: ${a.getProgramInfoLog(o)}`);a.deleteShader(n),a.deleteShader(r);const c={},l=a.getProgramParameter(o,a.ACTIVE_UNIFORMS);for(let h=0;h<l;h++){const f=a.getActiveUniform(o,h);f&&(c[f.name.replace(/\[0\]$/,"")]=a.getUniformLocation(o,f.name))}return{prog:o,u:c}}function Kn(a,e){const t=a.getExtension("KHR_parallel_shader_compile"),i=Object.entries(e).map(([s,[o,n,r]])=>{const c=a.createProgram(),l=(u,m)=>{const p=a.createShader(u);return a.shaderSource(p,m),a.compileShader(p),a.attachShader(c,p),p},h=l(a.VERTEX_SHADER,o),f=l(a.FRAGMENT_SHADER,n);return a.linkProgram(c),{k:s,p:c,v:h,f,name:r}});return{ready:()=>!t||i.every(s=>a.getProgramParameter(s.p,t.COMPLETION_STATUS_KHR)===!0||a.isContextLost()),drop:()=>{for(const s of i)a.deleteShader(s.v),a.deleteShader(s.f),a.deleteProgram(s.p)},finish:()=>{const s={};for(const o of i){if(!a.getProgramParameter(o.p,a.LINK_STATUS)&&!a.isContextLost())throw new Error(`${o.name}: ${a.getShaderInfoLog(o.v)||a.getShaderInfoLog(o.f)||a.getProgramInfoLog(o.p)}`);a.deleteShader(o.v),a.deleteShader(o.f);const n={},r=a.getProgramParameter(o.p,a.ACTIVE_UNIFORMS);for(let c=0;c<r;c++){const l=a.getActiveUniform(o.p,c);l&&(n[l.name.replace(/\[0\]$/,"")]=a.getUniformLocation(o.p,l.name))}s[o.k]={prog:o.p,u:n}}return s}}}function Lt(a,e,t,i,s=null,o=a.RGBA8,n=a.RGBA){const r=a.createTexture();if(!r)throw new Error("createTexture failed");return a.bindTexture(a.TEXTURE_2D,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,i?a.LINEAR:a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,i?a.LINEAR:a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texImage2D(a.TEXTURE_2D,0,o,e,t,0,n,a.UNSIGNED_BYTE,s),r}function Xe(a,e,t,i,s=1){const o=a.createFramebuffer();if(!o)throw new Error("createFramebuffer failed");a.bindFramebuffer(a.FRAMEBUFFER,o);const n=[],r=[];for(let l=0;l<s;l++){const h=Lt(a,e,t,i);a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+l,a.TEXTURE_2D,h,0),n.push(h),r.push(a.COLOR_ATTACHMENT0+l)}a.drawBuffers(r);const c=a.checkFramebufferStatus(a.FRAMEBUFFER);if(c!==a.FRAMEBUFFER_COMPLETE&&!a.isContextLost())throw new Error("framebuffer incomplete: 0x"+c.toString(16));return a.bindFramebuffer(a.FRAMEBUFFER,null),{fb:o,tex:n,w:e,h:t}}function Ft(a,e){e&&(a.deleteFramebuffer(e.fb),e.tex.forEach(t=>a.deleteTexture(t)))}const is=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,ao=`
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
`,Qn=`#version 300 es
precision highp float;
precision highp int;
${ao}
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
}`,Zn=`#version 300 es
precision highp float;
precision highp int;
${ao}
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
}`,Jn=`#version 300 es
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
}`,er=`#version 300 es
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
}`,tr=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel; // 1 / source size
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,sr=`#version 300 es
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
}`,ir=`#version 300 es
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
}`,ar=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function or(a,e,t){const i=e*Math.min(t,1-t),s=o=>{const n=(o+a/30)%12;return t-i*Math.max(-1,Math.min(n-3,9-n,1))};return[s(0),s(8),s(4)]}function nr(a){const e=[190,140,40,0][vs(a)]+ds(a)*6-Kt(a)*4;return or((e+360)%360,.85,.55)}class rr{constructor(e,t,i,s){d(this,"kind","gl");d(this,"canvas");d(this,"view");d(this,"heatView",!1);d(this,"onLost",null);d(this,"lost",!1);d(this,"gl");d(this,"quad");d(this,"pAnim");d(this,"pScene");d(this,"pPart");d(this,"pDown");d(this,"pBlur");d(this,"pComp");d(this,"stateCur");d(this,"statePrev");d(this,"blueTex");d(this,"black");d(this,"anim");d(this,"animIdx",0);d(this,"scene",null);d(this,"b1",[]);d(this,"b2",[]);d(this,"glow");d(this,"partVao");d(this,"partBuf");d(this,"pack");d(this,"lastType");d(this,"lastWorld",null);d(this,"lastTick",-1);d(this,"needReset",!0);d(this,"particles",new io);d(this,"touch",{x:0,y:0,s:0,on:!1});d(this,"time",0);d(this,"gw");d(this,"gh");d(this,"fboScale",1);d(this,"levelApplied",-1);d(this,"packMs",0);this.quality=s,this.canvas=e,this.gw=t,this.gh=i,this.view=new Hs(t,i);const o=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!o)throw new Error("WebGL 2 unavailable");this.gl=o,e.addEventListener("webglcontextlost",f=>{f.preventDefault(),this.lost=!0,this.onLost?.()}),this.pAnim=xe(o,is,Qn,"anim",["aPos"]),this.pScene=xe(o,is,Zn,"scene",["aPos"]),this.pPart=xe(o,Jn,er,"particles",["aPos","aCol","aSize"]),this.pDown=xe(o,is,tr,"down",["aPos"]),this.pBlur=xe(o,is,sr,"blur",["aPos"]),this.pComp=xe(o,is,ir,"composite",["aPos"]);const n=o.createVertexArray(),r=o.createBuffer();if(!n||!r)throw new Error("buffer alloc failed");this.quad=n,o.bindVertexArray(n),o.bindBuffer(o.ARRAY_BUFFER,r),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);const c=o.createVertexArray(),l=o.createBuffer();if(!c||!l)throw new Error("buffer alloc failed");this.partVao=c,this.partBuf=l,o.bindVertexArray(c),o.bindBuffer(o.ARRAY_BUFFER,l),o.bufferData(o.ARRAY_BUFFER,this.particles.data.byteLength,o.DYNAMIC_DRAW);const h=Qt*4;o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,h,0),o.enableVertexAttribArray(1),o.vertexAttribPointer(1,4,o.FLOAT,!1,h,8),o.enableVertexAttribArray(2),o.vertexAttribPointer(2,1,o.FLOAT,!1,h,24),o.bindVertexArray(null),o.pixelStorei(o.UNPACK_ALIGNMENT,1),this.pack=new Uint8Array(t*i*4),this.lastType=new Uint8Array(t*i),this.stateCur=Lt(o,t,i,!1,this.pack),this.statePrev=Lt(o,t,i,!1,this.pack),this.blueTex=Lt(o,t,i,!1,new Uint8Array(t*i),o.R8,o.RED),this.black=Lt(o,1,1,!0,new Uint8Array([0,0,0,255])),this.glow=this.black,this.anim=[Xe(o,t,i,!1,2),Xe(o,t,i,!1,2)]}resize(e,t,i,s=0,o=0,n=0,r=0){this.view.layout(e,t,i,s,o,n,r),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.gl,t=this.quality.level;if(t===this.levelApplied)return;this.levelApplied=t;const i=Yt[t],s=this.view,o=s.dpr,n=i.pixelRatio===0?o:Math.min(o,i.pixelRatio),r=Math.max(1,Math.round(s.cssW*n)),c=Math.max(1,Math.round(s.cssH*n));(this.canvas.width!==r||this.canvas.height!==c)&&(this.canvas.width=r,this.canvas.height=c),this.fboScale=n,Ft(e,this.scene),this.b1.forEach(f=>Ft(e,f)),this.b2.forEach(f=>Ft(e,f)),this.scene=Xe(e,r,c,!0,2);const l=Math.max(1,Math.round(r/4)),h=Math.max(1,Math.round(c/4));this.b1=[Xe(e,l,h,!0),Xe(e,l,h,!0)],this.b2=i.bloomLevels>1?[Xe(e,Math.max(1,l>>1),Math.max(1,h>>1),!0),Xe(e,Math.max(1,l>>1),Math.max(1,h>>1),!0)]:[],this.glow=this.black,this.particles.cap=i.particles}setTouch(e,t,i){this.touch.x=e,this.touch.y=t,this.touch.on=i}upload(e,t){const i=performance.now(),{type:s,energy:o,gene:n,temp:r,blue:c}=e,l=this.pack,h=this.lastType,f=this.particles,u=e.w,m=!t&&f.count<f.cap;for(let v=0;v<e.n;v++){const x=s[v],w=v<<2;l[w]=x,l[w+1]=o[v],l[w+2]=n[v];const R=r[v];l[w+3]=R<=0?0:R>=1?255:R*255|0;const E=h[v];if(m&&x!==E)this.events(v%u,v/u|0,E,x,n[v],R,c[v]);else if(m&&x===g.HEATER&&Math.random()<.004){const S=v%u,y=v/u|0;f.spawn(S+Math.random(),y+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.6,1,.45,.15,.55,-6,.8)}h[v]=x}const p=this.gl,b=this.statePrev;this.statePrev=this.stateCur,this.stateCur=b,p.bindTexture(p.TEXTURE_2D,this.stateCur),p.texSubImage2D(p.TEXTURE_2D,0,0,0,this.gw,this.gh,p.RGBA,p.UNSIGNED_BYTE,l),t&&(p.bindTexture(p.TEXTURE_2D,this.statePrev),p.texSubImage2D(p.TEXTURE_2D,0,0,0,this.gw,this.gh,p.RGBA,p.UNSIGNED_BYTE,l)),p.bindTexture(p.TEXTURE_2D,this.blueTex),p.texSubImage2D(p.TEXTURE_2D,0,0,0,this.gw,this.gh,p.RED,p.UNSIGNED_BYTE,c),this.packMs=this.packMs*.9+(performance.now()-i)*.1}events(e,t,i,s,o,n,r){const c=this.particles,l=e+.5,h=t+.5,f=Math.random();if(s===g.CRYSTAL&&i===g.FEED){if(f<.3){const u=ar[o&3];c.burst(l,h,1,3,.7,u[0]*1.2,u[1]*1.2,u[2]*1.2,.35)}}else if(s===g.MESH&&r===g.MESH&&i!==g.MESH)f<.6&&c.burst(l,h,2,5,.6,.75,.6,1.4,.4);else if(s===g.REPLICATOR&&i===g.FEED){if(f<.35){const u=nr(o);c.burst(l,h,1,2.5,.9,u[0]*1.3,u[1]*1.3,u[2]*1.3,.45)}}else i===g.MESH&&s===g.FEED&&n>.7?f<.7&&c.burst(l,h,2,7,1,1.2,.5,.12,.45,-5):i===g.CRYSTAL&&s===g.FEED?f<.3&&c.burst(l,h,1,2,.8,.5,.75,1,.4,-3):s===g.EMPTY&&(i===g.MESH||i===g.CRYSTAL||i===g.WALL)&&f<.25&&c.burst(l,h,1,6,.5,.6,.65,.9,.3,4)}fullscreen(){const e=this.gl;e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,i){const s=this.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,t),i&&s.uniform1i(i,e)}draw(e,t,i){const s=this.gl;if(this.lost||s.isContextLost())return;this.applyQuality();const o=this.scene,n=Math.min(Math.max(i,0),100)/1e3;this.time=(this.time+n)%3600;const r=this.needReset||e!==this.lastWorld||e.tick<this.lastTick||e.tick-this.lastTick>16;this.needReset=!1,r&&this.particles.clear(),this.lastWorld=e,this.lastTick=e.tick,this.upload(e,r);const c=this.anim[this.animIdx],l=this.anim[this.animIdx^1];this.animIdx^=1,s.disable(s.BLEND),s.bindFramebuffer(s.FRAMEBUFFER,l.fb),s.viewport(0,0,this.gw,this.gh);let h=this.pAnim;s.useProgram(h.prog),this.bindTex(0,this.stateCur,h.u.uCur),this.bindTex(1,this.statePrev,h.u.uPrev),this.bindTex(2,this.blueTex,h.u.uBlue),this.bindTex(3,c.tex[0],h.u.uAnimA),this.bindTex(4,c.tex[1],h.u.uAnimB),s.uniform1f(h.u.uDt,n),s.uniform1f(h.u.uReset,r?1:0),s.uniform2i(h.u.uGrid,this.gw,this.gh),this.fullscreen();const f=this.fboScale,u=this.view.rect;s.bindFramebuffer(s.FRAMEBUFFER,o.fb),s.viewport(0,0,o.w,o.h),h=this.pScene,s.useProgram(h.prog),this.bindTex(0,l.tex[0],h.u.uAnimA),this.bindTex(1,l.tex[1],h.u.uAnimB),this.bindTex(2,this.glow,h.u.uGlow),s.uniform2i(h.u.uGrid,this.gw,this.gh),s.uniform2f(h.u.uRes,o.w,o.h),s.uniform3f(h.u.uView,u.x*f,u.y*f,u.scale*f),s.uniform1f(h.u.uTime,this.time);const m=this.touch;m.s+=((m.on?1:0)-m.s)*(1-Math.exp(-n*(m.on?14:4))),s.uniform4f(h.u.uTouch,m.x,m.y,m.s,0),s.uniform1f(h.u.uHeatView,this.heatView?1:0),s.uniform1f(h.u.uDetail,Yt[this.quality.level].detail),this.fullscreen();const p=this.particles;p.update(n,e.params.gx*20,e.params.gy*20),p.count>0&&(s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE),h=this.pPart,s.useProgram(h.prog),s.uniform2f(h.u.uRes,o.w,o.h),s.uniform3f(h.u.uView,u.x*f,u.y*f,u.scale*f),s.bindVertexArray(this.partVao),s.bindBuffer(s.ARRAY_BUFFER,this.partBuf),s.bufferSubData(s.ARRAY_BUFFER,0,p.data,0,p.count*Qt),s.drawArrays(s.POINTS,0,p.count),s.disable(s.BLEND));const b=(w,R,E,S)=>{s.bindFramebuffer(s.FRAMEBUFFER,S.fb),s.viewport(0,0,S.w,S.h);const y=this.pDown;s.useProgram(y.prog),this.bindTex(0,w,y.u.uSrc),s.uniform2f(y.u.uTexel,1/R,1/E),this.fullscreen()},v=w=>{const R=this.pBlur;s.useProgram(R.prog),s.bindFramebuffer(s.FRAMEBUFFER,w[1].fb),s.viewport(0,0,w[1].w,w[1].h),this.bindTex(0,w[0].tex[0],R.u.uSrc),s.uniform2f(R.u.uDir,1/w[0].w,0),this.fullscreen(),s.bindFramebuffer(s.FRAMEBUFFER,w[0].fb),this.bindTex(0,w[1].tex[0],R.u.uSrc),s.uniform2f(R.u.uDir,0,1/w[0].h),this.fullscreen()};b(o.tex[1],o.w,o.h,this.b1[0]),v(this.b1);const x=this.b2.length===2;x&&(b(this.b1[0].tex[0],this.b1[0].w,this.b1[0].h,this.b2[0]),v(this.b2)),s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,this.canvas.width,this.canvas.height),h=this.pComp,s.useProgram(h.prog),this.bindTex(0,o.tex[0],h.u.uScene),this.bindTex(1,this.b1[0].tex[0],h.u.uBloom1),this.bindTex(2,x?this.b2[0].tex[0]:this.black,h.u.uBloom2),s.uniform1f(h.u.uBloom2On,x?1:0),s.uniform1f(h.u.uBloomGain,1),s.uniform2f(h.u.uRes,this.canvas.width,this.canvas.height),this.fullscreen(),this.glow=x?this.b2[0].tex[0]:this.b1[0].tex[0]}snap(){this.needReset=!0}stats(){return{renderer:"gl",quality:Yt[this.quality.level].name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],particles:this.particles.count,packMs:Math.round(this.packMs*1e3)/1e3,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const oo=1,no=2,ci=5,Qi=6e3,lr=7,cr=3,hr=3.2,ti=(()=>{const a=[];for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++){if(t===0&&e===0)continue;const i=t*t+e*e;i<=10&&a.push([t,e,i])}return a.sort((e,t)=>e[2]-t[2]||Math.abs(e[0]*e[1])-Math.abs(t[0]*t[1])||e[1]-t[1]||e[0]-t[0]),a.map(([e,t])=>[e,t])})();function Zi(a){let e=a+2654435769|0;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)&255}class fr{constructor(e,t){d(this,"ox");d(this,"oy");d(this,"grow");d(this,"seed");d(this,"prevType");d(this,"events",new Int32Array(Qi*ci));d(this,"eventCount",0);d(this,"moves",0);d(this,"births",0);d(this,"deaths",0);d(this,"pOx");d(this,"pOy");d(this,"pGrow");d(this,"pSeed");d(this,"dep");d(this,"frame",0);d(this,"started",!1);this.w=e,this.h=t;const i=e*t;this.ox=new Float32Array(i),this.oy=new Float32Array(i),this.grow=new Float32Array(i),this.seed=new Uint8Array(i),this.prevType=new Uint8Array(i),this.pOx=new Float32Array(i),this.pOy=new Float32Array(i),this.pGrow=new Float32Array(i),this.pSeed=new Uint8Array(i),this.dep=new Int32Array(i)}reset(e){const t=e.n;this.prevType.set(e.type),this.ox.fill(0),this.oy.fill(0),this.grow.fill(1);for(let i=0;i<t;i++)this.seed[i]=Zi(i);this.dep.fill(0),this.eventCount=0,this.started=!0}emit(e,t,i,s){if(this.eventCount>=Qi)return;const o=this.eventCount++*ci,n=this.events;n[o]=e,n[o+1]=t%this.w,n[o+2]=t/this.w|0,n[o+3]=i,n[o+4]=s}update(e,t,i=!1){if(i||!this.started){this.reset(e);return}const s=this.w,o=this.h,n=e.n,r=e.type,c=this.prevType,l=this.dep,h=++this.frame;this.eventCount=0,this.moves=this.births=this.deaths=0,this.pOx.set(this.ox),this.pOy.set(this.oy),this.pGrow.set(this.grow),this.pSeed.set(this.seed);for(let v=0;v<n;v++){const x=c[v];x!==g.EMPTY&&r[v]!==x&&(l[v]=h)}for(let v=0;v<n;v++){const x=r[v],w=c[v];if(x===w||x===g.EMPTY)continue;const R=v%s,E=v/s|0;let S=-1;for(let y=0;y<ti.length;y++){const k=R+ti[y][0],T=E+ti[y][1];if(k<0||T<0||k>=s||T>=o)continue;const A=T*s+k;if(l[A]===h&&c[A]===x){S=A;break}}if(S>=0){l[S]=-h;let y=this.pOx[S]+(S%s-R),k=this.pOy[S]+((S/s|0)-E);Math.hypot(y,k)>cr&&(y=k=0),this.ox[v]=y,this.oy[v]=k,this.grow[v]=this.pGrow[S],this.seed[v]=this.pSeed[S],this.moves++}else this.ox[v]=0,this.oy[v]=0,this.grow[v]=0,this.seed[v]=Zi(v+e.tick*7919),this.births++,this.emit(oo,v,x,w)}for(let v=0;v<n;v++)l[v]===h&&r[v]===g.EMPTY&&(this.deaths++,this.emit(no,v,c[v],g.EMPTY),this.ox[v]=this.oy[v]=0);const f=Math.exp(-22*Math.max(0,Math.min(t,.1))),u=hr*Math.max(0,Math.min(t,.1)),m=this.ox,p=this.oy,b=this.grow;for(let v=0;v<n;v++){if(r[v]===g.EMPTY){(m[v]!==0||p[v]!==0)&&(m[v]=p[v]=0);continue}let x=m[v],w=p[v];(x!==0||w!==0)&&(x*=f,w*=f,x*x+w*w<1e-5&&(x=w=0),m[v]=x,p[v]=w),b[v]<1&&(b[v]=Math.min(1,b[v]+u))}c.set(r)}}function ur(a,e,t){const i=a.w,s=a.h,o=t*i+e,n=a.type[o];let r=0;if(n===g.WALL)for(let c=0;c<8;c++){const l=e+it[c],h=t+at[c];l>=0&&h>=0&&l<i&&h<s&&a.type[h*i+l]===g.WALL&&(r|=1<<c)}else if(n===g.MESH)for(let c=0;c<8;c+=2){const l=e+it[c],h=t+at[c];if(l<0||h<0||l>=i||h>=s)continue;const f=a.type[h*i+l];(f===g.MESH||f===g.WALL)&&(r|=1<<c)}else if(n===g.CRYSTAL){const c=a.gene[o]&3,l=Oa[c];for(let h=0;h<l.length;h++){const f=l[h],u=e+it[f],m=t+at[f];if(u<0||m<0||u>=i||m>=s)continue;const p=m*i+u;a.type[p]===g.CRYSTAL&&(a.gene[p]&3)===c&&(r|=1<<f)}}else if(n===g.REPLICATOR||n===g.HEATER){const c=a.gene[o];for(let l=0;l<8;l++){const h=e+it[l],f=t+at[l];if(h<0||f<0||h>=i||f>=s)continue;const u=f*i+h;a.type[u]===n&&(n===g.HEATER||a.gene[u]===c)&&(r|=1<<l)}}else if(n===g.EMPTY&&a.blue[o]===g.MESH)for(let c=0;c<8;c+=2){const l=e+it[c],h=t+at[c];if(l<0||h<0||l>=i||h>=s)continue;const f=h*i+l;(a.blue[f]===g.MESH||a.type[f]===g.MESH)&&(r|=1<<c)}return r}const wi=`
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
`,as=`#version 300 es
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,dr=`#version 300 es
precision highp float;
${wi}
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
}`,mr=`#version 300 es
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
}`,pr=`#version 300 es
precision highp float;
${wi}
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
}`,Ji=`#version 300 es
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
}`,vr=`#version 300 es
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
}`,gr=`#version 300 es
precision mediump float;
in vec4 vCol;
out vec4 o;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  o = vec4(vCol.rgb * exp(-r2 * 4.0) * vCol.a * 0.55, 0.0);
}`,br=`#version 300 es
precision mediump float;
uniform vec4 uColor;
out vec4 o;
void main() { o = uColor; }`,xr=`#version 300 es
precision mediump float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexel;
out vec4 o;
void main() {
  vec3 c = texture(uSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture(uSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture(uSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  o = vec4(c * 0.25, 1.0);
}`,yr=`#version 300 es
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
}`,_r=`#version 300 es
precision highp float;
${wi}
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
}`,hi=[{name:"Low",pixelRatio:1,bloomLevels:1,particles:300,detail:0,trails:!1,distort:!1,shadows:!1},{name:"Medium",pixelRatio:1.5,bloomLevels:2,particles:900,detail:.6,trails:!0,distort:!1,shadows:!0},{name:"High",pixelRatio:2,bloomLevels:2,particles:1800,detail:1,trails:!0,distort:!0,shadows:!0},{name:"Ultra",pixelRatio:0,bloomLevels:2,particles:2600,detail:1,trails:!0,distort:!0,shadows:!0}],Mt=20,wr=3e3,ea=260,Er=[[.35,.85,1],[.4,1,.78],[.72,.6,1],[.88,.95,1]];function Tr(a,e,t){const i=e*Math.min(t,1-t),s=o=>{const n=(o+a/30)%12;return t-i*Math.max(-1,Math.min(n-3,9-n,1))};return[s(0),s(8),s(4)]}function ta(a){const e=[190,140,40,0][vs(a)]+ds(a)*6-Kt(a)*4;return Tr((e+360)%360,.85,.55)}const Ar=[0,255,170,235,235,210,220,0];class Rr{constructor(e,t,i,s){d(this,"kind","living");d(this,"canvas");d(this,"view");d(this,"heatView",!1);d(this,"onLost",null);d(this,"onRestored",null);d(this,"lost",!1);d(this,"restores",0);d(this,"s");d(this,"gw");d(this,"gh");d(this,"tracker");d(this,"inst");d(this,"f32");d(this,"u8");d(this,"i8");d(this,"fieldData");d(this,"count",0);d(this,"particles",new io(wr));d(this,"touch",{x:0,y:0,s:0,on:!1});d(this,"time",0);d(this,"lastWorld",null);d(this,"lastTick",-1);d(this,"needReset",!0);d(this,"levelApplied",-1);d(this,"fboScale",1);d(this,"trailClear",!0);d(this,"ticksPerFrame",1);d(this,"totals",{moves:0,births:0,deaths:0,resets:0,frames:0});d(this,"packMs",0);d(this,"skip",0);d(this,"trackMs",0);this.quality=s,this.canvas=e,this.gw=t,this.gh=i,this.view=new Hs(t,i);const o=t*i;this.tracker=new fr(t,i),this.inst=new ArrayBuffer(o*Mt),this.f32=new Float32Array(this.inst),this.u8=new Uint8Array(this.inst),this.i8=new Int8Array(this.inst),this.fieldData=new Uint8Array(o*2);const n=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!n)throw new Error("WebGL 2 unavailable");this.initGL(n),e.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(n),this.lost=!1,this.restores++,this.levelApplied=-1,this.needReset=!0,this.onRestored?.()}catch(r){console.warn("v3 renderer could not rebuild after context restore",r)}})}initGL(e){const t=(u,m)=>{if(!u)throw new Error(m+" alloc failed");return u},i=t(e.createVertexArray(),"vao");e.bindVertexArray(i);const s=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const o=t(e.createVertexArray(),"vao");e.bindVertexArray(o);const n=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const r=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,this.inst.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,Mt,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!1,Mt,8),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!1,Mt,12),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,2,e.BYTE,!0,Mt,16),e.vertexAttribDivisor(4,1);const c=t(e.createVertexArray(),"vao");e.bindVertexArray(c);const l=t(e.createBuffer(),"buffer");e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,this.particles.data.byteLength,e.DYNAMIC_DRAW);const h=Qt*4;e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,h,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,h,8),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,h,24),e.bindVertexArray(null),e.pixelStorei(e.UNPACK_ALIGNMENT,1);const f=Lt(e,1,1,!0,new Uint8Array([0,0,0,255]));this.s={gl:e,quad:i,bodyVao:o,bodyBuf:r,partVao:c,partBuf:l,pBg:xe(e,as,dr,"v3.background"),pBody:xe(e,mr,pr,"v3.body"),pPart:xe(e,Ji,vr,"v3.particles"),pTrail:xe(e,Ji,gr,"v3.trail"),pSolid:xe(e,as,br,"v3.solid"),pDown:xe(e,as,xr,"v3.down"),pBlur:xe(e,as,yr,"v3.blur"),pComp:xe(e,as,_r,"v3.composite"),field:Lt(e,this.gw,this.gh,!0,this.fieldData,e.RG8,e.RG),black:f,scene:null,b1:[],b2:[],trail:null,glow:f}}get level(){return hi[this.quality.level]}resize(e,t,i,s=0,o=0,n=0,r=0){this.view.layout(e,t,i,s,o,n,r),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}applyQuality(){const e=this.quality.level;if(e===this.levelApplied)return;this.levelApplied=e;const t=this.s,i=t.gl,s=hi[e],o=this.view,n=s.pixelRatio===0?o.dpr:Math.min(o.dpr,s.pixelRatio),r=Math.max(1,Math.round(o.cssW*n)),c=Math.max(1,Math.round(o.cssH*n));(this.canvas.width!==r||this.canvas.height!==c)&&(this.canvas.width=r,this.canvas.height=c),this.fboScale=n,Ft(i,t.scene),t.b1.forEach(f=>Ft(i,f)),t.b2.forEach(f=>Ft(i,f)),Ft(i,t.trail),t.scene=Xe(i,r,c,!0,2);const l=Math.max(1,Math.round(r/4)),h=Math.max(1,Math.round(c/4));t.b1=[Xe(i,l,h,!0),Xe(i,l,h,!0)],t.b2=s.bloomLevels>1?[Xe(i,Math.max(1,l>>1),Math.max(1,h>>1),!0),Xe(i,Math.max(1,l>>1),Math.max(1,h>>1),!0)]:[],t.trail=s.trails?Xe(i,Math.max(1,r>>1),Math.max(1,c>>1),!0):null,this.trailClear=!0,t.glow=t.black,this.particles.cap=s.particles}setTouch(e,t,i){this.touch.x=e,this.touch.y=t,this.touch.on=i}pack(e){const t=performance.now(),{type:i,energy:s,gene:o,temp:n,blue:r}=e,c=e.w,l=this.tracker,h=this.f32,f=this.u8,u=this.i8,m=this.fieldData,p=this.particles,b=p.count<p.cap;let v=0;for(let x=0;x<e.n;x++){const w=i[x],R=n[x],E=R<=0?0:R>=1?255:R*255|0;m[x*2+1]=E;const S=w===g.EMPTY&&r[x]===g.MESH;if(w===g.EMPTY&&!S){m[x*2]=0;continue}const y=S?lr:w;m[x*2]=Ar[y];const k=x%c,T=x/c|0,A=l.ox[x],_=l.oy[x],M=v*5;h[M]=k+.5+A,h[M+1]=T+.5+_;const D=v*Mt;f[D+8]=y,f[D+9]=s[x],f[D+10]=o[x],f[D+11]=E,f[D+12]=ur(e,k,T),f[D+13]=l.seed[x],f[D+14]=S?255:l.grow[x]*255|0,f[D+15]=0;const L=A*42,N=_*42;u[D+16]=L>127?127:L<-127?-127:L|0,u[D+17]=N>127?127:N<-127?-127:N|0,v++,b&&w===g.HEATER&&Math.random()<.006&&p.spawn(k+Math.random(),T+Math.random(),(Math.random()-.5)*3,(Math.random()-.5)*3,.9+Math.random()*.7,1.3,.5,.15,.5,-6,.8)}this.count=v,this.packMs=this.packMs*.9+(performance.now()-t)*.1}events(e){const t=this.tracker,i=this.particles,s=t.eventCount;if(s===0||i.count>=i.cap)return;const o=s>ea?ea/s:1,n=t.events,r=e.w;for(let c=0;c<s;c++){if(o<1&&Math.random()>o)continue;const l=c*ci,h=n[l],f=n[l+1],u=n[l+2],m=n[l+3],p=n[l+4],b=f+.5,v=u+.5,x=u*r+f;if(h===oo)if(m===g.CRYSTAL&&p===g.FEED){const w=Er[e.gene[x]&3];i.burst(b,v,2,2.6,.55,w[0]*1.5,w[1]*1.5,w[2]*1.5,.32)}else if(m===g.MESH&&e.blue[x]===g.MESH&&p===g.EMPTY)for(let w=0;w<4;w++){const R=Math.random()*Math.PI*2,E=1.3+Math.random()*.6;i.spawn(b+Math.cos(R)*E,v+Math.sin(R)*E,-Math.cos(R)*E*3.2,-Math.sin(R)*E*3.2,.32,.9,.75,1.7,.36,0,.6)}else if(m===g.REPLICATOR&&p===g.FEED){const w=ta(e.gene[x]);i.burst(b,v,2,2.2,.8,w[0]*1.4,w[1]*1.4,w[2]*1.4,.38)}else m===g.FEED&&p===g.MESH?(i.burst(b,v,3,6,1,1.4,.55,.14,.42,-5),i.burst(b,v,1,4,.7,.6,.45,1,.3,6)):m===g.FEED&&p===g.CRYSTAL?i.burst(b,v,2,2.5,.8,.55,.85,1.2,.3,4):p===g.EMPTY&&this.ticksPerFrame<=2&&Math.random()<.35&&i.burst(b,v,1,1.2,.35,.7,.75,.95,.3);else if(h===no)if(m===g.FEED)for(let w=0;w<8;w+=2){const R=f+(w===0?1:w===4?-1:0),E=u+(w===2?1:w===6?-1:0);if(R<0||E<0||R>=r||E>=e.h)continue;if(e.type[E*r+R]===g.MESH){i.spawn(b,v,(R-f)*5,(E-u)*5,.28,.95,.75,1.3,.32,0,.5);break}}else if(m===g.MESH||m===g.CRYSTAL||m===g.WALL){const w=m===g.MESH?[.6,.48,1.1]:m===g.CRYSTAL?[.5,.9,1.2]:[.45,.5,.62];i.burst(b,v,3,5,.9,w[0],w[1],w[2],.34,7)}else if(m===g.REPLICATOR){const w=ta(e.gene[x]);i.burst(b,v,1,1.5,1.1,w[0]*.6,w[1]*.6,w[2]*.6,.4,-1)}else m===g.HEATER&&i.burst(b,v,3,4,.8,1.4,.5,.15,.4,-4);if(i.count>=i.cap)break}}fullscreen(){const e=this.s.gl;e.bindVertexArray(this.s.quad),e.drawArrays(e.TRIANGLES,0,3)}bindTex(e,t,i){const s=this.s.gl;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,t),i&&s.uniform1i(i,e)}draw(e,t,i){const s=this.s,o=s.gl;if(this.lost||o.isContextLost())return;this.applyQuality();const n=s.scene,r=this.level,c=Math.min(Math.max(i,0),100)/1e3;this.time=(this.time+c)%3600;const l=e.tick-this.lastTick,h=this.needReset||e!==this.lastWorld||l<0||l>48;this.ticksPerFrame=l>0&&!h?l:this.ticksPerFrame,this.needReset=!1,h&&(this.particles.clear(),this.trailClear=!0),this.lastWorld=e,this.lastTick=e.tick;const f=performance.now();this.tracker.update(e,c,h);const u=this.totals;u.frames++,h?u.resets++:(u.moves+=this.tracker.moves,u.births+=this.tracker.births,u.deaths+=this.tracker.deaths),h||this.events(e),this.trackMs=this.trackMs*.9+(performance.now()-f)*.1,this.pack(e),this.particles.update(c,e.params.gx*20,e.params.gy*20),o.bindTexture(o.TEXTURE_2D,s.field),o.texSubImage2D(o.TEXTURE_2D,0,0,0,this.gw,this.gh,o.RG,o.UNSIGNED_BYTE,this.fieldData),o.bindBuffer(o.ARRAY_BUFFER,s.bodyBuf),o.bufferSubData(o.ARRAY_BUFFER,0,this.u8,0,this.count*Mt);const m=this.particles;m.count>0&&(o.bindBuffer(o.ARRAY_BUFFER,s.partBuf),o.bufferSubData(o.ARRAY_BUFFER,0,m.data,0,m.count*Qt));const p=this.fboScale,b=this.view.rect,v=b.x*p,x=b.y*p,w=b.scale*p,R=this.touch;R.s+=((R.on?1:0)-R.s)*(1-Math.exp(-c*(R.on?14:4))),o.disable(o.BLEND),o.bindFramebuffer(o.FRAMEBUFFER,n.fb),o.viewport(0,0,n.w,n.h);let E=s.pBg;o.useProgram(E.prog),o.uniform2f(E.u.uRes,n.w,n.h),o.uniform3f(E.u.uView,v,x,w),o.uniform2f(E.u.uGrid,this.gw,this.gh),this.bindTex(0,s.field,E.u.uField),this.bindTex(1,s.glow,E.u.uGlow),o.uniform1f(E.u.uTime,this.time),o.uniform4f(E.u.uTouch,R.x,R.y,R.s,0),o.uniform1f(E.u.uShadows,r.shadows?1:0),o.uniform1f(E.u.uDetail,r.detail),this.fullscreen(),this.count>0&&!(this.skip&1)&&(o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),E=s.pBody,o.useProgram(E.prog),o.uniform2f(E.u.uRes,n.w,n.h),o.uniform3f(E.u.uView,v,x,w),o.uniform1f(E.u.uScale,w),o.uniform1f(E.u.uTime,this.time),this.bindTex(0,s.glow,E.u.uGlow),o.uniform4f(E.u.uTouch,R.x,R.y,R.s,0),o.uniform1f(E.u.uDetail,r.detail),o.uniform1f(E.u.uHeatView,this.heatView?1:0),o.bindVertexArray(s.bodyVao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,this.count)),m.count>0&&!(this.skip&2)&&(o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),E=s.pPart,o.useProgram(E.prog),o.uniform2f(E.u.uRes,n.w,n.h),o.uniform3f(E.u.uView,v,x,w),o.uniform1f(E.u.uSizeK,2.4),o.bindVertexArray(s.partVao),o.drawArrays(o.POINTS,0,m.count));const S=s.trail;if(S){o.bindFramebuffer(o.FRAMEBUFFER,S.fb),o.viewport(0,0,S.w,S.h),this.trailClear&&(o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),this.trailClear=!1),o.enable(o.BLEND),E=s.pSolid,o.useProgram(E.prog);const M=1-Math.pow(1-.16,c*60);if(o.blendFunc(o.ZERO,o.ONE_MINUS_SRC_ALPHA),o.uniform4f(E.u.uColor,0,0,0,Math.min(1,Math.max(.02,M))),this.fullscreen(),o.blendEquation(o.FUNC_REVERSE_SUBTRACT),o.blendFunc(o.ONE,o.ONE),o.uniform4f(E.u.uColor,1.5/255,1.5/255,1.5/255,0),this.fullscreen(),o.blendEquation(o.FUNC_ADD),m.count>0){E=s.pTrail,o.useProgram(E.prog),o.uniform2f(E.u.uRes,S.w,S.h);const D=S.w/n.w;o.uniform3f(E.u.uView,v*D,x*D,w*D),o.uniform1f(E.u.uSizeK,2),o.bindVertexArray(s.partVao),o.drawArrays(o.POINTS,0,m.count)}}o.disable(o.BLEND);const y=(_,M,D,L)=>{o.bindFramebuffer(o.FRAMEBUFFER,L.fb),o.viewport(0,0,L.w,L.h);const N=s.pDown;o.useProgram(N.prog),this.bindTex(0,_,N.u.uSrc),o.uniform2f(N.u.uTexel,1/M,1/D),this.fullscreen()},k=_=>{const M=s.pBlur;o.useProgram(M.prog),o.bindFramebuffer(o.FRAMEBUFFER,_[1].fb),o.viewport(0,0,_[1].w,_[1].h),this.bindTex(0,_[0].tex[0],M.u.uSrc),o.uniform2f(M.u.uDir,1/_[0].w,0),this.fullscreen(),o.bindFramebuffer(o.FRAMEBUFFER,_[0].fb),this.bindTex(0,_[1].tex[0],M.u.uSrc),o.uniform2f(M.u.uDir,0,1/_[0].h),this.fullscreen()};y(n.tex[1],n.w,n.h,s.b1[0]),k(s.b1);const T=s.b2.length===2;T&&(y(s.b1[0].tex[0],s.b1[0].w,s.b1[0].h,s.b2[0]),k(s.b2)),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,this.canvas.width,this.canvas.height),E=s.pComp,o.useProgram(E.prog),this.bindTex(0,n.tex[0],E.u.uScene),this.bindTex(1,s.b1[0].tex[0],E.u.uBloom1),this.bindTex(2,T?s.b2[0].tex[0]:s.black,E.u.uBloom2),this.bindTex(3,S?S.tex[0]:s.black,E.u.uTrail),this.bindTex(4,s.field,E.u.uField),o.uniform1f(E.u.uBloom2On,T?1:0),o.uniform1f(E.u.uTrailOn,S?1:0),o.uniform1f(E.u.uDistort,r.distort?1:0),o.uniform2f(E.u.uRes,this.canvas.width,this.canvas.height);const A=this.canvas.width/n.w;o.uniform3f(E.u.uView,v*A,x*A,w*A),o.uniform2f(E.u.uGrid,this.gw,this.gh),o.uniform1f(E.u.uTime,this.time),this.fullscreen(),s.glow=T?s.b2[0].tex[0]:s.b1[0].tex[0]}snap(){this.needReset=!0}stats(){const e=this.level;return{renderer:"living",engine:"v3",quality:e.name,qualityMode:this.quality.mode,buffer:[this.canvas.width,this.canvas.height],bodies:this.count,particles:this.particles.count,moves:this.tracker.moves,births:this.tracker.births,deaths:this.tracker.deaths,ticksPerFrame:this.ticksPerFrame,totals:{...this.totals},packMs:Math.round(this.packMs*1e3)/1e3,trackMs:Math.round(this.trackMs*1e3)/1e3,trails:e.trails,distort:e.distort,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.s.gl.getExtension("WEBGL_lose_context")?.loseContext()}}const Ts=()=>{const a=new Float32Array(16);return a[0]=a[5]=a[10]=a[15]=1,a};function kr(a,e,t){for(let i=0;i<4;i++){const s=t[i*4],o=t[i*4+1],n=t[i*4+2],r=t[i*4+3];a[i*4]=e[0]*s+e[4]*o+e[8]*n+e[12]*r,a[i*4+1]=e[1]*s+e[5]*o+e[9]*n+e[13]*r,a[i*4+2]=e[2]*s+e[6]*o+e[10]*n+e[14]*r,a[i*4+3]=e[3]*s+e[7]*o+e[11]*n+e[15]*r}return a}function Mr(a,e,t,i,s,o=0,n=0){const r=1/Math.tan(e/2);return a.fill(0),a[0]=r/t,a[5]=r,a[8]=-o,a[9]=-n,a[10]=(s+i)/(i-s),a[11]=-1,a[14]=2*s*i/(i-s),a}function Sr(a,e,t,i,s,o,n,r=0,c=1,l=0){let h=e-s,f=t-o,u=i-n,m=Math.hypot(h,f,u)||1;h/=m,f/=m,u/=m;let p=c*u-l*f,b=l*h-r*u,v=r*f-c*h;m=Math.hypot(p,b,v)||1,p/=m,b/=m,v/=m;const x=f*v-u*b,w=u*p-h*v,R=h*b-f*p;return a[0]=p,a[1]=x,a[2]=h,a[3]=0,a[4]=b,a[5]=w,a[6]=f,a[7]=0,a[8]=v,a[9]=R,a[10]=u,a[11]=0,a[12]=-(p*e+b*t+v*i),a[13]=-(x*e+w*t+R*i),a[14]=-(h*e+f*t+u*i),a[15]=1,a}function Lr(a,e){const t=e[0],i=e[1],s=e[2],o=e[3],n=e[4],r=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],m=e[11],p=e[12],b=e[13],v=e[14],x=e[15],w=t*r-i*n,R=t*c-s*n,E=t*l-o*n,S=i*c-s*r,y=i*l-o*r,k=s*l-o*c,T=h*b-f*p,A=h*v-u*p,_=h*x-m*p,M=f*v-u*b,D=f*x-m*b,L=u*x-m*v;let N=w*L-R*D+E*M+S*_-y*A+k*T;return N?(N=1/N,a[0]=(r*L-c*D+l*M)*N,a[1]=(s*D-i*L-o*M)*N,a[2]=(b*k-v*y+x*S)*N,a[3]=(u*y-f*k-m*S)*N,a[4]=(c*_-n*L-l*A)*N,a[5]=(t*L-s*_+o*A)*N,a[6]=(v*E-p*k-x*R)*N,a[7]=(h*k-u*E+m*R)*N,a[8]=(n*D-r*_+l*T)*N,a[9]=(i*_-t*D-o*T)*N,a[10]=(p*y-b*E+x*w)*N,a[11]=(f*E-h*y-m*w)*N,a[12]=(r*A-n*M-c*T)*N,a[13]=(t*M-i*A+s*T)*N,a[14]=(b*R-p*S-v*w)*N,a[15]=(h*S-f*R+u*w)*N,a):null}const fi=(a,e,t)=>a<e?e:a>t?t:a,Fr=(a,e,t)=>{const i=fi((t-a)/(e-a),0,1);return i*i*(3-2*i)},hs=1.2;class Cr extends Hs{constructor(){super(...arguments);d(this,"proj",Ts());d(this,"viewM",Ts());d(this,"viewProj",Ts());d(this,"inv",Ts());d(this,"eye",[0,0,1]);d(this,"fovy",34*Math.PI/180);d(this,"basePitch",.2);d(this,"macroPitch",.58);d(this,"orbit",{yaw:0,pitch:0});d(this,"vista",0);d(this,"near",1);d(this,"far",2e3)}update(){const t=this.fit,i=this.camera,s=t.scale*i.zoom*(1-.28*this.vista),o=Math.tan(this.fovy/2),n=this.cssH/(s*2*o),r=fi(this.basePitch+this.macroPitch*Fr(1,6,i.zoom)+this.orbit.pitch,-.2,1.2),c=fi(this.orbit.yaw,-.9,.9),l=i.cx,h=-i.cy,f=hs,u=l+n*Math.sin(c)*Math.cos(r),m=h+n*Math.sin(r),p=f+n*Math.cos(r)*Math.cos(c);this.eye=[u,m,p];const b=t.x+t.w/2,v=t.y+t.h/2,x=b/this.cssW*2-1,w=1-v/this.cssH*2-.18*this.vista;this.near=Math.max(.5,n*.05),this.far=n*4+400,Mr(this.proj,this.fovy,this.cssW/this.cssH,this.near,this.far,x,w),Sr(this.viewM,u,m,p,l,h,f),kr(this.viewProj,this.proj,this.viewM),Lr(this.inv,this.viewProj)}toGrid(t,i){this.update();const s=t/this.cssW*2-1,o=1-i/this.cssH*2,n=sa(this.inv,s,o,-1),r=sa(this.inv,s,o,1),c=r[2]-n[2],l=Math.abs(c)<1e-9?0:(hs-n[2])/c,h=n[0]+(r[0]-n[0])*l,f=n[1]+(r[1]-n[1])*l;return{x:h,y:-f}}toCell(t,i){const s=this.toGrid(t,i),o=Math.floor(s.x),n=Math.floor(s.y);return o<0||n<0||o>=this.gw||n>=this.gh?null:{x:o,y:n}}project(t,i,s){const o=this.viewProj,n=o[0]*t+o[4]*i+o[8]*s+o[12],r=o[1]*t+o[5]*i+o[9]*s+o[13],c=o[3]*t+o[7]*i+o[11]*s+o[15];return{x:(n/c+1)/2*this.cssW,y:(1-r/c)/2*this.cssH}}}function sa(a,e,t,i){const s=a[0]*e+a[4]*t+a[8]*i+a[12],o=a[1]*e+a[5]*t+a[9]*i+a[13],n=a[2]*e+a[6]*t+a[10]*i+a[14],r=a[3]*e+a[7]*t+a[11]*i+a[15];return[s/r,o/r,n/r]}const Bs=1,Ei=2,Zt=new Uint8Array(8);Zt[g.MESH]=1;Zt[g.CRYSTAL]=1;Zt[g.REPLICATOR]=1;Zt[g.WALL]=1;class Dr{constructor(e,t,i=600){d(this,"n");d(this,"presence");d(this,"visMat");d(this,"prevType");d(this,"field");d(this,"attr");d(this,"cls");d(this,"dyn");d(this,"wv");d(this,"waveAcc",0);d(this,"waveGain",0);d(this,"touch",{x:0,y:0,on:!1});d(this,"events");d(this,"lastTick",-1);d(this,"frames",0);d(this,"maxDepth",4);d(this,"shapes",[]);this.w=e,this.h=t,this.eventCap=i,this.n=e*t,this.presence=new Float32Array(this.n),this.visMat=new Uint8Array(this.n),this.prevType=new Uint8Array(this.n),this.field=new Uint8Array(this.n*4),this.attr=new Uint8Array(this.n*4),this.cls=new Uint8Array(this.n*4),this.dyn=new Float32Array(this.n*2),this.wv=new Float32Array(this.n),this.events={count:0,x:new Int16Array(i),y:new Int16Array(i),mat:new Uint8Array(i),kind:new Uint8Array(i)}}update(e,t){const i=this.n,s=e.type,o=this.presence,n=this.visMat,r=this.prevType,c=this.events;c.count=0;const l=this.lastTick<0||e.tick<this.lastTick||e.tick-this.lastTick>48,h=l?1:1-Math.exp(-t/65),f=l?1:1-Math.exp(-t/50),u=this.w;if(!l&&e.tick!==this.lastTick)for(let y=0;y<i;y++){const k=r[y],T=s[y];if(k!==T){if(c.count>=this.eventCap)break;if(Zt[k]&&k!==g.WALL){const A=c.count++;c.x[A]=y%u,c.y[A]=y/u|0,c.mat[A]=k,c.kind[A]=Bs}else if(Zt[T]&&T!==g.WALL){const A=c.count++;c.x[A]=y%u,c.y[A]=y/u|0,c.mat[A]=T,c.kind[A]=Ei}}}const m=this.shapes,p=this.maxDepth,b=this.field,v=this.attr,x=this.cls,w=e.temp,R=e.energy,E=e.gene,S=e.params.ambient;for(let y=0;y<i;y++){const k=s[y];let T=o[y];k!==0?(n[y]!==k&&(n[y]===0&&(T=l?1:T),n[y]=k),T+=(1-T)*h):(T-=T*f,T<.004&&(T=0,n[y]=0)),o[y]=T,r[y]=k;const A=n[y],_=m[A],M=y*4;if(A===0||!_)b[M]=0,b[M+1]=0,b[M+3]=0;else{const N=T*_.cover;b[M]=N*255+.5|0,b[M+1]=N*_.depth/p*255+.5|0,b[M+3]=T*_.grain*255+.5|0}let D=(w[y]-Math.max(S,.3))*1.6;k===g.HEATER&&(D=1),b[M+2]=D<=0?0:D>=1?255:D*255|0;const L=T*255+.5|0;x[M]=A===g.REPLICATOR?L:0,x[M+1]=A===g.CRYSTAL?L:0,x[M+2]=A===g.MESH?L:0,x[M+3]=A===g.WALL||A===g.FEED||A===g.HEATER?L:0,v[M]=A,v[M+1]=R[y],v[M+2]=E[y],v[M+3]=Math.min(255,Math.max(0,w[y]*255))|0}return this.closeGaps(),this.deform(l?0:t),this.lastTick=e.tick,this.frames++,l}deform(e){const t=this.n,i=this.w,s=this.h,o=this.dyn,n=this.wv,r=this.events,c=this.presence;if(e<=0){o.fill(0),n.fill(0),this.waveAcc=0;return}const l=Math.exp(-e/280);for(let f=0;f<t;f++)o[f*2+1]*=l;const h=this.waveGain;for(let f=0;f<r.count;f++){const u=r.y[f]*i+r.x[f],m=r.kind[f]===Bs;o[u*2+1]=Math.max(o[u*2+1],m?.8:1),h>0&&(n[u]+=m?-40:30)}if(!(h<=0)){if(this.touch.on){const f=this.touch.x|0,u=this.touch.y|0;for(let m=-2;m<=2;m++)for(let p=-2;p<=2;p++){const b=f+p,v=u+m;b>0&&v>0&&b<i-1&&v<s-1&&(n[v*i+b]-=3*e/16.7)}}for(this.waveAcc=Math.min(this.waveAcc+e,67);this.waveAcc>=16.7;){this.waveAcc-=16.7;for(let f=1;f<s-1;f++){let u=f*i+1;for(let m=1;m<i-1;m++,u++){const p=o[u*2],b=o[(u-1)*2]+o[(u+1)*2]+o[(u-i)*2]+o[(u+i)*2]-4*p,v=c[u]>.3?.9:.55;n[u]=(n[u]+b*.2*60)*v-p*1.5}}for(let f=0;f<t;f++){const u=o[f*2]+n[f]/60;o[f*2]=u>1.5?1.5:u<-1.5?-1.5:u}}}}closeGaps(){const e=this.w,t=this.h,i=this.field,s=this.visMat,o=this.presence,n=this.maxDepth;for(let r=1;r<t-1;r++)for(let c=1;c<e-1;c++){const l=r*e+c,h=s[l];if(h===g.CRYSTAL||h===g.MESH||h===g.WALL)continue;const f=s[l-1],u=s[l+1],m=s[l-e],p=s[l+e],b=f===g.WALL||f===g.MESH||f===g.CRYSTAL?f:u===g.WALL||u===g.MESH||u===g.CRYSTAL?u:0;if(b&&(m===b||p===b?b:0)&&h!==g.FEED){const T=this.shapes[b];if(T&&T.cover>0){const A=.42*T.cover,_=l*4,M=A*255+.5|0;M>i[_]&&(i[_]=M,i[_+1]=Math.max(i[_+1],A*T.depth/n*255+.5|0))}}let x=0,w=0,R=0;for(let T=-1;T<=1;T++)for(let A=-1;A<=1;A++){if(!A&&!T)continue;const _=l+T*e+A,M=s[_];(M===g.CRYSTAL||M===g.MESH)&&(w===0||M===w)&&(w=M,x++,R+=o[_])}if(x<5)continue;const E=this.shapes[w];if(!E)continue;const S=R/x*.9*E.cover,y=l*4,k=S*255+.5|0;k>i[y]&&(i[y]=k,i[y+1]=Math.max(i[y+1],S*E.depth/n*255+.5|0),i[y+3]=0)}}}const ue={pbr:1,micro:2,ao:4,ssr:8,refr:16,taa:32,vol:64,edge:128,p3:256,lean:512},As=ue.edge|ue.p3|ue.vol,ia=ue.micro|ue.ao,aa=ue.ssr|ue.refr|ue.taa,Rs=[[2,3],[4,5]],Pr=ue.ssr|ue.refr|ue.taa|ue.vol,Ke=ue.ssr|ue.refr|ue.taa,It={micro:0,ao:1,ssr:2,refr:3,vol:5,p3:7},ui=[1,1,1,1,1,1,1,1];function oa(a){if(!a)return"";let e=`#define V10 1
uniform vec4 u_fx10a;
uniform vec4 u_fx10b;
`;for(const[t,i]of Object.entries(ue))a&i&&(e+=`#define V10_${t.toUpperCase()} 1
`);return e}const na={1:[.56,.57,.58],2:[.93,.71,.38],6:[.955,.638,.538]};function Nr(a,e){const t=new Float64Array(27);for(let n=0;n<6;n++)for(let r=0;r<e;r++)for(let c=0;c<e;c++){const l=(c+.5)/e*2-1,h=(r+.5)/e*2-1,f=n===0?[1,-h,-l]:n===1?[-1,-h,l]:n===2?[l,1,h]:n===3?[l,-1,-h]:n===4?[l,-h,1]:[-l,-h,-1],u=1+l*l+h*h,m=Math.sqrt(u),p=4/(e*e*u*m),b=f[0]/m,v=f[1]/m,x=f[2]/m,w=[.282095,.488603*v,.488603*x,.488603*b,1.092548*b*v,1.092548*v*x,.315392*(3*x*x-1),1.092548*b*x,.546274*(b*b-v*v)],R=(r*e+c)*4,E=a[n],S=E[R+3]/255*8;for(let y=0;y<9;y++)for(let k=0;k<3;k++)t[y*3+k]+=E[R+k]/255*S*w[y]*p}const i=[1,2/3,2/3,2/3,.25,.25,.25,.25,.25],s=[.282095,.488603,.488603,.488603,1.092548,1.092548,.315392,1.092548,.546274],o=new Float32Array(27);for(let n=0;n<9;n++)for(let r=0;r<3;r++)o[n*3+r]=t[n*3+r]*i[n]*s[n];return o}const Ur=`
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
`,Br=9,Gt=[{bit:ue.pbr,rel:1,name:"Physical materials",note:"measured metals, light from the sky and land"},{bit:ue.micro,rel:2,name:"Fine shadows",idx:It.micro},{bit:ue.ssr,rel:3,name:"Reflections of matter",note:"costly",idx:It.ssr},{bit:ue.ao,rel:4,name:"Ambient occlusion",idx:It.ao},{bit:ue.vol,rel:5,name:"Light in the air",idx:It.vol,max:200},{bit:ue.refr,rel:6,name:"Crystal refraction",note:"costly",idx:It.refr},{bit:ue.taa,rel:7,name:"Steady reflections",note:"costly, with the two above"},{bit:ue.edge,rel:7,name:"Smooth edges"},{bit:ue.p3,rel:8,name:"Wide colour",idx:It.p3}].filter(a=>a.rel<=Br),fs=Gt.reduce((a,e)=>a|e.bit,0),Is=fs&~Ke,Ir=`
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
`,ra={metal:0,organic:1,nano:2,materials:3},ls={shape:{depth:0,cover:0,grain:0},albedo:[0,0,0],metal:0,rough:1,emit:0,emitColor:[0,0,0],special:0,sss:0},Ee=a=>({...ls,...a});function ks(a){const e=Math.hypot(a[0],a[1],a[2]);return[a[0]/e,a[1]/e,a[2]/e]}const la={metal:{id:"metal",name:"A · Programmable metal",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:ks([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const a=[];return a[g.EMPTY]=ls,a[g.WALL]=Ee({shape:{depth:3.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),a[g.FEED]=Ee({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.46,special:3}),a[g.CRYSTAL]=Ee({shape:{depth:2.9,cover:1,grain:0},albedo:[.14,.62,.58],metal:.15,rough:.05,special:1,emit:.1,emitColor:[.3,1,.85]}),a[g.MESH]=Ee({shape:{depth:2.3,cover:1,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),a[g.REPLICATOR]=Ee({shape:{depth:2.1,cover:1,grain:.15},albedo:[.92,.94,.97],metal:1,rough:.16,special:2}),a[g.HEATER]=Ee({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:.55,emitColor:[1,.42,.12]}),a})()},organic:{id:"organic",name:"B · Artificial biology",maxDepth:4,iso:[.08,.66,.5,1],plate:[.02,0,.6,1],light:{dir:ks([-.45,.7,.6]),color:[1,.95,.9]},exposure:1.15,bloom:.7,mats:(()=>{const a=[];return a[g.EMPTY]=ls,a[g.WALL]=Ee({shape:{depth:3.2,cover:1,grain:0},albedo:[.62,.52,.42],rough:.5,sss:.9}),a[g.FEED]=Ee({shape:{depth:1.9,cover:.95,grain:.85},albedo:[.92,.85,.42],rough:.3,special:3,sss:.6}),a[g.CRYSTAL]=Ee({shape:{depth:2.8,cover:1,grain:0},albedo:[.5,.95,.95],rough:.15,special:1,sss:.75,emit:.2,emitColor:[.3,1,.9]}),a[g.MESH]=Ee({shape:{depth:2.4,cover:1,grain:0},albedo:[.85,.38,.82],rough:.35,special:4,sss:.55}),a[g.REPLICATOR]=Ee({shape:{depth:2.5,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.5}),a[g.HEATER]=Ee({shape:{depth:2.6,cover:1,grain:0},albedo:[1,.32,.22],rough:.4,special:5,emit:1.4,emitColor:[1,.3,.12],sss:.8}),a})()},nano:{id:"nano",name:"C · Nanostructures",maxDepth:4,iso:[.16,.6,0,.35],plate:[.085,.35,.48,1],light:{dir:ks([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.55,mats:(()=>{const a=[];return a[g.EMPTY]=ls,a[g.WALL]=Ee({shape:{depth:2.4,cover:1,grain:0},albedo:[.36,.38,.42],metal:1,rough:.34}),a[g.FEED]=Ee({shape:{depth:0,cover:0,grain:0},albedo:[.95,.72,.38],metal:1,rough:.28,special:3}),a[g.CRYSTAL]=Ee({shape:{depth:0,cover:0,grain:0},albedo:[.3,.95,.82],metal:.2,rough:.06,special:1}),a[g.MESH]=Ee({shape:{depth:0,cover:0,grain:0},albedo:[.56,.46,1],metal:1,rough:.2,special:4}),a[g.REPLICATOR]=Ee({shape:{depth:0,cover:0,grain:0},albedo:[.92,.94,.97],metal:1,rough:.12,special:2}),a[g.HEATER]=Ee({shape:{depth:0,cover:0,grain:0},albedo:[.97,.58,.38],metal:1,rough:.38,special:5,emit:1.6,emitColor:[1,.42,.12]}),a})()},materials:{id:"materials",name:"v5 · Advanced materials",maxDepth:4,iso:[.16,.6,.4,.35],plate:[.085,.35,.48,1],light:{dir:ks([-.55,.62,.62]),color:[1,.94,.86]},exposure:1.05,bloom:.6,wave:.45,shell:3.3,phys:1,mats:(()=>{const a=[];return a[g.EMPTY]=ls,a[g.WALL]=Ee({shape:{depth:3.4,cover:1,grain:0},albedo:[.46,.48,.52],metal:1,rough:.3}),a[g.FEED]=Ee({shape:{depth:1.6,cover:.92,grain:.85},albedo:[.86,.66,.38],metal:1,rough:.42,special:3}),a[g.CRYSTAL]=Ee({shape:{depth:3.2,cover:1,grain:0},albedo:[.14,.62,.58],metal:0,rough:.03,special:1,emit:.12,emitColor:[.3,1,.85]}),a[g.MESH]=Ee({shape:{depth:.9,cover:1,grain:0},albedo:[.56,.46,1],metal:.7,rough:.32,special:4}),a[g.REPLICATOR]=Ee({shape:{depth:2.6,cover:1,grain:.1},albedo:[.5,.9,1],rough:.25,special:2,sss:.55}),a[g.HEATER]=Ee({shape:{depth:2.6,cover:1,grain:0},albedo:[.97,.56,.36],metal:1,rough:.36,special:5,emit:.6,emitColor:[1,.42,.12]}),a})()}};function si(a,e=!1){const t=new Float32Array(32),i=new Float32Array(32),s=new Float32Array(24);return a.mats.forEach((o,n)=>{o&&(t.set([...e&&a.id==="materials"&&na[n]?na[n]:o.albedo,o.metal],n*4),i.set([o.rough,o.emit,o.special,o.sss],n*4),s.set(o.emitColor,n*3))}),{A:t,B:i,E:s}}function zr(a,e,t,i,s){const o=Math.round((t-a)*s)+1,n=Math.round((i-e)*s)+1,r=new Float32Array(o*n*2);for(let h=0;h<n;h++)for(let f=0;f<o;f++){const u=(h*o+f)*2;r[u]=a+f/(o-1)*(t-a),r[u+1]=e+h/(n-1)*(i-e)}const c=new Uint32Array((o-1)*(n-1)*6);let l=0;for(let h=0;h<n-1;h++)for(let f=0;f<o-1;f++){const u=h*o+f,m=u+1,p=u+o,b=p+1;f+h&1?(c[l++]=u,c[l++]=p,c[l++]=m,c[l++]=m,c[l++]=p,c[l++]=b):(c[l++]=u,c[l++]=p,c[l++]=b,c[l++]=u,c[l++]=b,c[l++]=m)}return{pos:r,idx:c}}class bt{constructor(){d(this,"p",[]);d(this,"n",[]);d(this,"i",[])}tri(e,t,i,s=!1,o){const n=this.p.length/3;let r,c,l;const h=t[0]-e[0],f=t[1]-e[1],u=t[2]-e[2],m=i[0]-e[0],p=i[1]-e[1],b=i[2]-e[2];r=f*b-u*p,c=u*m-h*b,l=h*p-f*m;const v=Math.hypot(r,c,l)||1;r/=v,c/=v,l/=v;for(const x of[e,t,i])if(this.p.push(x[0],x[1],x[2]),s&&o){const w=x[0]-o[0],R=x[1]-o[1],E=x[2]-o[2],S=Math.hypot(w,R,E)||1;this.n.push(w/S,R/S,E/S)}else this.n.push(r,c,l);this.i.push(n,n+1,n+2)}build(){return{pos:new Float32Array(this.p),nrm:new Float32Array(this.n),idx:new Uint16Array(this.i)}}}function qr(a){const e=(1+Math.sqrt(5))/2;let t=[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]].map(s=>{const o=Math.hypot(s[0],s[1],s[2]);return[s[0]/o,s[1]/o,s[2]/o]}),i=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let s=0;s<a;s++){const o=new Map,n=(c,l)=>{const h=c<l?`${c}_${l}`:`${l}_${c}`,f=o.get(h);if(f!==void 0)return f;const u=[(t[c][0]+t[l][0])/2,(t[c][1]+t[l][1])/2,(t[c][2]+t[l][2])/2],m=Math.hypot(u[0],u[1],u[2]);return t.push([u[0]/m,u[1]/m,u[2]/m]),o.set(h,t.length-1),t.length-1},r=[];for(const[c,l,h]of i){const f=n(c,l),u=n(l,h),m=n(h,c);r.push([c,f,m],[l,u,f],[h,m,u],[f,u,m])}i=r,t=t.slice()}return{v:t,f:i}}function ii(a,e,t,i){const{v:s,f:o}=qr(i);for(const[n,r,c]of o){const l=[n,r,c].map(f=>[e[0]+s[f][0]*t[0],e[1]+s[f][1]*t[1],e[2]+s[f][2]*t[2]]),h=a.p.length/3;for(let f=0;f<3;f++){const u=[n,r,c][f];a.p.push(l[f][0],l[f][1],l[f][2]);const m=s[u][0]/t[0],p=s[u][1]/t[1],b=s[u][2]/t[2],v=Math.hypot(m,p,b);a.n.push(m/v,p/v,b/v)}a.i.push(h,h+1,h+2)}}function ai(a,e,t,i,s,o,n,r){const c=s/2,l=o/2,h=[];for(const f of[-1,1])for(const u of[-1,1])for(const m of[0,1]){const p=e+f*c,b=t+u*l,v=i+m*n;h.push([p-f*r,b,v],[p,b-u*r,v],[p,b,v-(m?1:-1)*r])}Ps(a,h)}function ca(a,e,t,i,s,o){const n=[];for(const r of[-1,1])for(const c of[-1,1])for(const l of[0,1])n.push([a+r*i/2,e+c*s/2,t+l*o]);return n}let us=!1;function Ps(a,e){const t=e.length,i=[0,0,0];for(const r of e)i[0]+=r[0]/t,i[1]+=r[1]/t,i[2]+=r[2]/t;const s=[];for(let r=0;r<t;r++)for(let c=r+1;c<t;c++)for(let l=c+1;l<t;l++){const h=e[r],f=e[c],u=e[l],m=f[0]-h[0],p=f[1]-h[1],b=f[2]-h[2],v=u[0]-h[0],x=u[1]-h[1],w=u[2]-h[2];let R=p*w-b*x,E=b*v-m*w,S=m*x-p*v;const y=Math.hypot(R,E,S);if(y<1e-9)continue;R/=y,E/=y,S/=y;let k=0,T=0;for(let D=0;D<t;D++){const L=(e[D][0]-h[0])*R+(e[D][1]-h[1])*E+(e[D][2]-h[2])*S;if(L>1e-6?k++:L<-1e-6&&T++,k&&T)break}if(k&&T)continue;const A=(i[0]-h[0])*R+(i[1]-h[1])*E+(i[2]-h[2])*S,_=us&&A>0?-1:1,M=`${Math.round(R*_*1e4)},${Math.round(E*_*1e4)},${Math.round(S*_*1e4)}`;s.push([r,c,l,us?0:A>0?1:0,0]),s[s.length-1].key=M}const o=new Map,n=new Map;for(const r of s){const c=r.key,l=o.get(c)??new Set;l.add(r[0]),l.add(r[1]),l.add(r[2]),o.set(c,l),n.set(c,r[3])}for(const[r,c]of o){const[l,h,f]=r.split(",").map(k=>Number(k)/1e4);let u=[l,h,f];n.get(r)&&(u=[-l,-h,-f]);const m=[...c],p=[0,0,0];for(const k of m)p[0]+=e[k][0]/m.length,p[1]+=e[k][1]/m.length,p[2]+=e[k][2]/m.length;const b=Math.abs(u[0])<.9?[1,0,0]:[0,1,0];let v=u[1]*b[2]-u[2]*b[1],x=u[2]*b[0]-u[0]*b[2],w=u[0]*b[1]-u[1]*b[0];const R=Math.hypot(v,x,w);v/=R,x/=R,w/=R;const E=u[1]*w-u[2]*x,S=u[2]*v-u[0]*w,y=u[0]*x-u[1]*v;m.sort((k,T)=>{const A=e[k],_=e[T],M=Math.atan2((A[0]-p[0])*E+(A[1]-p[1])*S+(A[2]-p[2])*y,(A[0]-p[0])*v+(A[1]-p[1])*x+(A[2]-p[2])*w),D=Math.atan2((_[0]-p[0])*E+(_[1]-p[1])*S+(_[2]-p[2])*y,(_[0]-p[0])*v+(_[1]-p[1])*x+(_[2]-p[2])*w);return M-D});for(let k=1;k+1<m.length;k++){const T=e[m[0]],A=e[m[k]],_=e[m[k+1]],M=a.p.length/3;a.p.push(...T,...A,..._),a.n.push(...u,...u,...u);const D=(A[1]-T[1])*(_[2]-T[2])-(A[2]-T[2])*(_[1]-T[1]),L=(A[2]-T[2])*(_[0]-T[0])-(A[0]-T[0])*(_[2]-T[2]),N=(A[0]-T[0])*(_[1]-T[1])-(A[1]-T[1])*(_[0]-T[0]);D*u[0]+L*u[1]+N*u[2]>=0?a.i.push(M,M+1,M+2):a.i.push(M,M+2,M+1)}}}function Vr(a){const e=Array.from(a.pos),t=Array.from(a.nrm),i=Array.from(a.idx),s=a.pos.length/3;let o=0,n=0,r=0;for(let c=0;c<s;c++)o+=a.pos[c*3]/s,n+=a.pos[c*3+1]/s,r+=a.pos[c*3+2]/s;for(let c=0;c<i.length;c+=3){const l=i[c],h=i[c+1],f=i[c+2],u=l*3,m=h*3,p=f*3,b=a.pos,v=b[m]-b[u],x=b[m+1]-b[u+1],w=b[m+2]-b[u+2],R=b[p]-b[u],E=b[p+1]-b[u+1],S=b[p+2]-b[u+2],y=x*S-w*E,k=w*R-v*S,T=v*E-x*R,A=(b[u]+b[m]+b[p])/3-o,_=(b[u+1]+b[m+1]+b[p+1])/3-n,M=(b[u+2]+b[m+2]+b[p+2])/3-r;if(y*A+k*_+T*M>=0)continue;const D=[l,f,h];for(let L=0;L<3;L++){const N=D[L]*3;i[c+L]=e.length/3,e.push(a.pos[N],a.pos[N+1],a.pos[N+2]),t.push(-a.nrm[N],-a.nrm[N+1],-a.nrm[N+2])}}if(e.length/3>65535)throw new Error("orientOutward: too many vertices");return{pos:new Float32Array(e),nrm:new Float32Array(t),idx:new Uint16Array(i)}}const ha=[!0,!0,!1,!1,!1,!1,!1,!1],Or=[!0,!0,!0,!1,!0,!0,!0,!0];function fa(a=!1){const e=us;us=a;try{return Hr()}finally{us=e}}function Hr(){const a=[];{const e=new bt;ii(e,[0,0,.4],[.42,.42,.36],1),a.push(e.build())}{const e=new bt,t=[];for(let i=0;i<6;i++){const s=i/6*Math.PI*2;t.push([Math.cos(s)*.48,Math.sin(s)*.48,.62])}Ps(e,[...t,[0,0,1.55],[0,0,.05]]),a.push(e.build())}{const e=new bt;ai(e,0,0,.35,.5,.5,.5,.1),a.push(e.build())}{const e=new bt;ii(e,[0,0,.42],[.46,.34,.32],1),ii(e,[.22,0,.62],[.15,.15,.12],1),a.push(e.build())}{const e=new bt;ai(e,0,0,0,.94,.94,.9,.16),a.push(e.build())}{const e=new bt;ai(e,.5,0,.5,1,.16,.16,.04),a.push(e.build())}{const e=new bt;Ps(e,ca(0,0,.35,.5,.5,.5)),a.push(e.build())}{const e=new bt;Ps(e,ca(.5,0,.5,1,.16,.16)),a.push(e.build())}return a}const Xt=8;class ua{constructor(e){d(this,"x");d(this,"y");d(this,"z");d(this,"vx");d(this,"vy");d(this,"vz");d(this,"life");d(this,"max");d(this,"size");d(this,"r");d(this,"g");d(this,"b");d(this,"tx");d(this,"ty");d(this,"kind");d(this,"gs");d(this,"out");d(this,"count",0);d(this,"cap");this.capacity=e;const t=()=>new Float32Array(e);this.x=t(),this.y=t(),this.z=t(),this.vx=t(),this.vy=t(),this.vz=t(),this.life=t(),this.max=t(),this.size=t(),this.r=t(),this.g=t(),this.b=t(),this.tx=t(),this.ty=t(),this.kind=new Uint8Array(e),this.gs=t(),this.out=new Float32Array(e*Xt),this.cap=e}spawn(e,t,i,s,o,n,r,c,l,h,f,u=NaN,m=NaN,p=0,b=1){if(this.count>=this.cap)return;const v=this.count++;this.kind[v]=p,this.gs[v]=b,this.x[v]=e,this.y[v]=t,this.z[v]=i,this.vx[v]=s,this.vy[v]=o,this.vz[v]=n,this.life[v]=this.max[v]=r,this.size[v]=c,this.r[v]=l,this.g[v]=h,this.b[v]=f,this.tx[v]=u,this.ty[v]=m}step(e,t,i,s,o){let n=0;const r=Math.exp(-o*e);for(;n<this.count;){if(this.life[n]-=e,this.life[n]<=0){this.kill(n);continue}if(this.tx[n]===this.tx[n]){const c=1-Math.exp(-e*9);this.x[n]+=(this.tx[n]-this.x[n])*c,this.y[n]+=(this.ty[n]-this.y[n])*c,this.z[n]+=(.9-this.z[n])*c}else{const c=s*this.gs[n];this.vx[n]=this.vx[n]*r+t*c*e,this.vy[n]=this.vy[n]*r+i*c*e,this.vz[n]=this.vz[n]*r-c*.6*e,this.x[n]+=this.vx[n]*e,this.y[n]+=this.vy[n]*e,this.z[n]+=this.vz[n]*e,this.z[n]<.15&&(this.z[n]=.15,this.vz[n]=Math.abs(this.vz[n])*.35,this.vx[n]*=.6,this.vy[n]*=.6)}n++}return this.count}kill(e){const t=--this.count;e!==t&&(this.x[e]=this.x[t],this.y[e]=this.y[t],this.z[e]=this.z[t],this.vx[e]=this.vx[t],this.vy[e]=this.vy[t],this.vz[e]=this.vz[t],this.life[e]=this.life[t],this.max[e]=this.max[t],this.size[e]=this.size[t],this.r[e]=this.r[t],this.g[e]=this.g[t],this.b[e]=this.b[t],this.tx[e]=this.tx[t],this.ty[e]=this.ty[t],this.kind[e]=this.kind[t],this.gs[e]=this.gs[t])}pack(e){const t=this.out;for(let i=0;i<this.count;i++){const s=this.life[i]/this.max[i],o=i*Xt;t[o]=this.x[i],t[o+1]=this.y[i],t[o+2]=this.z[i],t[o+3]=this.size[i]*(e?.4+.6*s:1),t[o+4]=this.r[i],t[o+5]=this.g[i],t[o+6]=this.b[i],t[o+7]=this.kind[i]+Math.min(.999,s*2.5)}return this.count}clear(){this.count=0}}const Ti={k:0,c:0,damp:.5,sag:0,burst:0,pull:0,crack:0},lt=[];lt[g.EMPTY]=Ti;lt[g.WALL]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};lt[g.HEATER]={k:900,c:0,damp:.6,sag:0,burst:0,pull:0,crack:0};lt[g.FEED]={k:70,c:50,damp:.86,sag:2,burst:10,pull:4,crack:0};lt[g.CRYSTAL]={k:420,c:260,damp:.9,sag:0,burst:16,pull:8,crack:18};lt[g.MESH]={k:170,c:190,damp:.93,sag:1,burst:12,pull:10,crack:7};lt[g.REPLICATOR]={k:42,c:120,damp:.965,sag:7,burst:9,pull:7,crack:0};const ro=new Float32Array(8),lo=new Float32Array(8),co=new Float32Array(8),ho=new Float32Array(8),fo=new Float32Array(8);for(let a=0;a<8;a++){const e=lt[a]??Ti;ro[a]=e.k,lo[a]=e.c,co[a]=e.damp,ho[a]=e.sag,fo[a]=a===g.CRYSTAL?1.6:a===g.MESH?1.2:a===g.REPLICATOR?.7:1}const da=32896,xt=1.3,yt=1/60,oi=160,Ms=64;class $r{constructor(e,t){d(this,"n");d(this,"phys");d(this,"phys32");d(this,"flow");d(this,"ux");d(this,"uy");d(this,"vx");d(this,"vy");d(this,"dmg");d(this,"energy");d(this,"tFast");d(this,"tSlow");d(this,"front");d(this,"heal");d(this,"melt");d(this,"scratch");d(this,"walkers",[]);d(this,"acc",0);d(this,"lastTouch",{x:0,y:0,on:!1});d(this,"settled",!1);d(this,"parity",0);d(this,"debris",{count:0,x:new Float32Array(Ms),y:new Float32Array(Ms),mat:new Uint8Array(Ms)});d(this,"gain",1);d(this,"idle",!1);d(this,"rnd",2654435769);this.w=e,this.h=t;const i=this.n=e*t;this.phys=new Uint8Array(i*4),this.phys32=new Uint32Array(this.phys.buffer);for(let s=0;s<i;s++)this.phys32[s]=da;this.flow=new Uint8Array(i*4),this.ux=new Float32Array(i),this.uy=new Float32Array(i),this.vx=new Float32Array(i),this.vy=new Float32Array(i),this.dmg=new Float32Array(i),this.energy=new Float32Array(i),this.tFast=new Float32Array(i),this.tSlow=new Float32Array(i),this.front=new Float32Array(i),this.heal=new Float32Array(i),this.melt=new Float32Array(i),this.scratch=new Float32Array(i)}rand(){let e=this.rnd;return e^=e<<13,e^=e>>>17,e^=e<<5,this.rnd=e>>>0,this.rnd/4294967296}reset(e){this.ux.fill(0),this.uy.fill(0),this.vx.fill(0),this.vy.fill(0),this.dmg.fill(0),this.front.fill(0),this.heal.fill(0),this.melt.fill(0),this.walkers.length=0,this.acc=0;const t=e.temp,i=e.energy,s=e.type;for(let o=0;o<this.n;o++)this.tFast[o]=this.tSlow[o]=t[o],this.energy[o]=s[o]===g.MESH||s[o]===g.REPLICATOR?i[o]/255:0;this.settled=!1}update(e,t,i,s,o){s&&this.reset(e);const n=this.n,r=this.w,c=this.h,l=t.presence,h=t.visMat,f=this.ux,u=this.uy,m=this.vx,p=this.vy,b=Math.min(Math.max(i,0),100)/1e3,v=this.gain;this.debris.count=0;const x=t.events;if(!s){const Y=Math.min(x.count,220);for(let j=0;j<Y;j++){const W=x.count<=Y?j:Math.floor(j*x.count/Y),K=x.x[W],te=x.y[W],I=x.mat[W],se=lt[I]??Ti,oe=x.kind[W]===Bs,ae=(oe?se.burst:-se.pull)*v;if(ae!==0)for(let _e=-2;_e<=2;_e++)for(let de=-2;de<=2;de++){if(!de&&!_e)continue;const ye=K+de,me=te+_e;if(ye<1||me<1||ye>=r-1||me>=c-1)continue;const ce=Math.hypot(de,_e);if(ce>2.3)continue;const fe=me*r+ye,we=ae/ce*(1-ce/3);m[fe]+=de/ce*we,p[fe]+=_e/ce*we}const ve=te*r+K;oe?(se.crack>0&&this.walkers.length<oi&&this.rand()<(I===g.CRYSTAL?.35:.2)&&this.startCrack(K,te,I),this.dmg[ve]=Math.max(this.dmg[ve],.8)):x.kind[W]===Ei&&(this.heal[ve]=1)}}this.stepCracks(t);const w=e.temp,R=e.energy,E=e.type,S=b*2,y=1-Math.exp(-S/.12),k=1-Math.exp(-S/.9),T=1-Math.exp(-S/.25),A=1-Math.exp(-S/.35),_=Math.exp(-S/2.4),M=Math.exp(-S/1.6),D=Math.exp(-S/.8),L=Math.exp(-S/.7),N=S*1.6,C=this.energy,q=this.scratch,V=this.tFast,O=this.tSlow,P=this.front,ie=this.melt,G=this.dmg,Z=this.heal;let J=0;this.parity^=1;for(let Y=this.parity;Y<c;Y+=2){const j=(Y+1)*r;for(let W=Y*r;W<j;W++){const K=w[W],te=V[W]+=(K-V[W])*y,I=O[W]+=(K-O[W])*k,se=(te-I)*6;P[W]=se>0?se>1?1:se:0;const oe=E[W],ae=oe===g.MESH||oe===g.REPLICATOR?R[W]*(1/255):0;C[W]+=(ae-C[W])*T;const ve=h[W];let _e=0;if(K>.5&&(ve===g.CRYSTAL||ve===g.MESH||ve===g.REPLICATOR||ve===g.FEED)){const ce=K>=.8?1:(K-.5)*3.3333333333333335;_e=ce*ce*(3-2*ce)*l[W]}const de=ie[W];if(_e!==0||de!==0){const ce=de+(_e-de)*A;ie[W]=ce<.004?0:ce}let ye=G[W];ye>0&&(ye*=ve===g.CRYSTAL?_:ve===g.MESH?M:D,ye-=Z[W]*N,G[W]=ye<.01?0:ye,J++);const me=Z[W];me!==0&&(Z[W]=me<.01?0:me*L)}}for(let Y=1;Y<c-1;Y++){let j=Y*r+1;for(let W=1;W<r-1;W++,j++){if(l[j]<.3){q[j]=C[j]*.9;continue}const K=C[j-1]+C[j+1]+C[j-r]+C[j+r]-4*C[j];q[j]=C[j]+K*.12}}for(let Y=1;Y<c-1;Y++)for(let j=1,W=Y*r+1;j<r-1;j++,W++)C[W]=q[W];const le=e.params.gx,Ce=e.params.gy;this.acc=Math.min(this.acc+b,yt*2);let pe=0,Ue=0;o.on&&this.lastTouch.on&&(pe=o.x-this.lastTouch.x,Ue=o.y-this.lastTouch.y),this.lastTouch.on=o.on,this.lastTouch.x=o.x,this.lastTouch.y=o.y;let Me=0;for(;this.acc>=yt;){if(this.acc-=yt,o.on){const te=o.x,I=o.y,se=4.5,oe=Math.max(1,Math.floor(te-se)),ae=Math.min(r-2,Math.ceil(te+se)),ve=Math.max(1,Math.floor(I-se)),_e=Math.min(c-2,Math.ceil(I+se));for(let de=ve;de<=_e;de++)for(let ye=oe;ye<=ae;ye++){const me=ye+.5-te,ce=de+.5-I,fe=Math.hypot(me,ce);if(fe>se)continue;const we=de*r+ye;if(l[we]<.1)continue;const Re=1-fe/se,De=150*Re*v*yt;fe>.3&&(m[we]+=me/fe*De,p[we]+=ce/fe*De),m[we]+=pe*7*Re*v,p[we]+=Ue*7*Re*v}pe=Ue=0}const Y=30*v,j=this.melt,W=this.dmg,K=Ce*r+le;for(let te=1;te<c-1;te++){let I=te*r+1;for(let se=1;se<r-1;se++,I++){const oe=l[I],ae=h[I];if(oe<.05||ae===0){if(f[I]!==0||u[I]!==0){const Ie=f[I]*.7,ct=u[I]*.7;f[I]=Ie<.002&&Ie>-.002?0:Ie,u[I]=ct<.002&&ct>-.002?0:ct,m[I]=0,p[I]=0}continue}const ve=j[I],_e=ro[ae]*(1-.8*ve),de=f[I],ye=u[I];let me=0,ce=0,fe=0;l[I-1]>.05&&(me+=f[I-1],ce+=u[I-1],fe++),l[I+1]>.05&&(me+=f[I+1],ce+=u[I+1],fe++),l[I-r]>.05&&(me+=f[I-r],ce+=u[I-r],fe++),l[I+r]>.05&&(me+=f[I+r],ce+=u[I+r],fe++);const we=lo[ae]*(1-.5*ve)*(1-.7*W[I]);let Re=-_e*de+we*(me-fe*de)-(w[I+1]-w[I-1])*Y,De=-_e*ye+we*(ce-fe*ye)-(w[I+r]-w[I-r])*Y;const Be=(ho[ae]+40*ve)*oe*v;if(Be>0){const Ie=l[I+K]>.3?Be*.35:Be;Re+=le*Ie,De+=Ce*Ie}const Je=co[ae],At=(m[I]+Re*yt)*Je,vt=(p[I]+De*yt)*Je;m[I]=At,p[I]=vt}}for(let te=0;te<n;te++){const I=m[te],se=p[te];if(I===0&&se===0){(f[te]!==0||u[te]!==0)&&Me++;continue}let oe=f[te]+I*yt,ae=u[te]+se*yt;oe=oe>xt?xt:oe<-xt?-xt:oe,ae=ae>xt?xt:ae<-xt?-xt:ae,oe<.002&&oe>-.002&&I<.05&&I>-.05&&(oe=0,m[te]=0),ae<.002&&ae>-.002&&se<.05&&se>-.05&&(ae=0,p[te]=0),f[te]=oe,u[te]=ae,(oe!==0||ae!==0)&&Me++}}const Ve=this.phys32,re=this.flow,B=this.dmg,$=this.front,H=this.heal,X=this.melt,Q=J>0||this.walkers.length>0;let ee=J+this.walkers.length+Me;for(let Y=0;Y<c;Y++){const j=Y===0||Y===c-1;for(let W=0,K=Y*r;W<r;W++,K++){const te=f[K],I=u[K];let se=0;if(!j&&W>0&&W<r-1&&l[K]>.05){const me=(f[K+1]-f[K-1])*.5,ce=(u[K+r]-u[K-r])*.5,fe=(f[K+r]-f[K-r]+u[K+1]-u[K-1])*.25,we=me*me+ce*ce+2*fe*fe;if(we>1e-6&&(se=Math.sqrt(we)*4*fo[h[K]]),Q){let Re=B[K-1];const De=B[K+1],Be=B[K-r],Je=B[K+r];De>Re&&(Re=De),Be>Re&&(Re=Be),Je>Re&&(Re=Je),se+=Re*.45}se>1&&(se=1)}const oe=B[K];te===0&&I===0&&se===0&&oe===0?Ve[K]=da:Ve[K]=128.5+te*98&255|(128.5+I*98&255)<<8|(se*255+.5&255)<<16|(oe*255+.5&255)<<24;const ae=K*4,ve=C[K];re[ae]=ve<=0?0:ve>=1?255:ve*255|0;const _e=$[K],de=H[K],ye=X[K];re[ae+1]=_e*255|0,re[ae+2]=de*255|0,re[ae+3]=ye*255|0,(_e>.02||de>0||ye>.02)&&ee++}}this.idle=this.settled&&ee===0,this.settled=ee===0}startCrack(e,t,i){const s=lt[i];let o;i===g.CRYSTAL?o=Math.floor(this.rand()*6)*(Math.PI/3)+(this.rand()-.5)*.25:o=Math.floor(this.rand()*4)*(Math.PI/2);const n=s.crack*(.5+this.rand());this.walkers.push({x:e+.5,y:t+.5,dx:Math.cos(o),dy:Math.sin(o),mat:i,life:n,branch:i===g.CRYSTAL?2:0,grace:4}),this.walkers.length<oi&&this.walkers.push({x:e+.5,y:t+.5,dx:-Math.cos(o),dy:-Math.sin(o),mat:i,life:n*.7,branch:0,grace:4})}stepCracks(e){const t=this.w,i=this.h,s=e.presence,o=e.visMat,n=this.walkers,r=2;for(let c=n.length-1;c>=0;c--){const l=n[c];let h=!0;for(let f=0;f<r&&h;f++){l.x+=l.dx,l.y+=l.dy;const u=(this.rand()-.5)*(l.mat===g.CRYSTAL?.12:.05),m=l.dx-l.dy*u,p=l.dy+l.dx*u,b=Math.hypot(m,p);l.dx=m/b,l.dy=p/b;const v=l.x|0,x=l.y|0;if(v<1||x<1||v>=t-1||x>=i-1){h=!1;break}const w=x*t+v;if(o[w]!==l.mat||s[w]<.3){if(l.grace>0){l.grace--,this.dmg[w]=Math.max(this.dmg[w],.9);continue}h=!1;break}l.grace=2,this.dmg[w]=1;const R=-l.dy,E=l.dx,S=(l.mat===g.CRYSTAL?14:9)*this.gain;for(let k=-1;k<=1;k+=2)for(let T=1;T<=2;T++){const A=Math.round(l.x+R*k*T-.5),_=Math.round(l.y+E*k*T-.5);if(A<1||_<1||A>=t-1||_>=i-1)continue;const M=_*t+A;this.vx[M]+=R*k*S/T,this.vy[M]+=E*k*S/T}const y=this.debris;if(y.count<Ms&&this.rand()<.22){const k=y.count++;y.x[k]=l.x,y.y[k]=l.y,y.mat[k]=l.mat}if(--l.life<=0){h=!1;break}if(l.branch>0&&this.rand()<.12&&n.length<oi){l.branch--;const k=(this.rand()<.5?1:-1)*(Math.PI/3),T=Math.cos(k),A=Math.sin(k);n.push({x:l.x,y:l.y,dx:l.dx*T-l.dy*A,dy:l.dx*A+l.dy*T,mat:l.mat,life:l.life*.6,branch:0,grace:0})}}h||(n[c]=n[n.length-1],n.pop())}}}const Gr=()=>`${ke}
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
}`,Xr=`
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
`,z={sky:1,skyEnv:2,skyGlow:4,terrain:8,ground:16,rain:32,snow:64,veg:128,clouds:256,shadows:512,detail:1024},ut=[{id:"clear",name:"Clear afternoon",zenith:[.09,.2,.5],horizon:[.55,.63,.72],ground:[.075,.08,.055],falloff:9,mieG:.78,mie:.9,haze:.2,sun:40},{id:"deep",name:"Deep atmosphere",zenith:[.012,.035,.11],horizon:[.3,.22,.17],ground:[.028,.026,.026],falloff:22,mieG:.86,mie:1.4,haze:.1,sun:30}],Ai=`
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
`,$s=`
uniform vec3 u_sun9;   // direction toward the sun (the key light)
uniform vec4 u_skyA9;  // zenith rgb, horizon falloff
uniform vec4 u_skyB9;  // horizon rgb, aureole strength
uniform vec4 u_skyC9;  // ground rgb, haze
uniform vec4 u_sunA9;  // sun colour rgb, aureole asymmetry
uniform vec4 u_fx9;    // sky strength, sun disc, terrain detail on, sky skip where land covers (v9.9; 0 only in tests)
uniform vec4 u_cl9;    // v9.5 clouds: time (s), coverage 0..1, storm darkening 0..1, wind 0..1
`;function ma(a){if(!a)return"";let e=`#define V9 1
`;for(const[t,i]of Object.entries(z))a&i&&(e+=`#define V9_${t.toUpperCase()} 1
`);return e}function Yr(a,e,t,i=0,s=0){const o=Math.min(1,Math.max(0,i)),n=u=>u[0]*.3+u[1]*.6+u[2]*.1,r=(u,m)=>{const p=n(u)*m;return[u[0]+(p-u[0])*o*.85,u[1]+(p-u[1])*o*.85,u[2]+(p-u[2])*o*.85]},c=r(a.zenith,1.6-.9*o),l=r(a.horizon,.75),h=r(a.ground,.8),f=1-.6*o;if(s>0){const u=n(l)*.025;for(let m=0;m<3;m++)c[m]+=(n(a.zenith)*(m===2?.09:.05)-c[m])*s,l[m]+=(u-l[m])*s}return{sun:new Float32Array(e),A:new Float32Array([...c,a.falloff*(1-.5*o)]),B:new Float32Array([...l,a.mie*(1-.7*o)*(1-s)]),C:new Float32Array([...h,Math.min(1,a.haze+.6*o)*(1-s)]),S:new Float32Array([t[0]*f,t[1]*f,t[2]*f,a.mieG])}}const Wr=`#version 300 es
precision highp float;
${$s}
uniform int u_face;
uniform float u_size;
out vec4 o;
${Ai}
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
}`,Gs=`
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
`,uo=`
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
`,Ri=`
const float TAU9 = 6.2831853;
const float RIDGE9_REPEAT = 8.0;
float hash9(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn9(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash9(i), hash9(i + vec2(1, 0)), u.x), mix(hash9(i + vec2(0, 1)), hash9(i + vec2(1, 1)), u.x), u.y);
}
#ifdef V9_SHADOWS
${uo}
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
`,jr=a=>Kr.replace("__KIND__",String(a)),Kr=`#version 300 es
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
}`,mo=960,pa=Wr.replace("__TERRAIN__",Gs+`const float TERRAIN9_EYE = ${mo.toFixed(1)};
`+Ri),Ss={groundY:-1e3,tile:2400,haze:5200},Et=[{id:"highlands",name:"Highlands",low:[.1,.085,.06],mid:[.13,.125,.12],high:[.07,.09,.05],slope:3,snowLine:9,strata:0,height:1,snowCap:0,fracture:.35,haze:1.1,air:[.62,.68,.75],airAmt:.55,strataK:0,erosion:.5},{id:"alpine",name:"Alpine",low:[.085,.1,.125],mid:[.14,.155,.18],high:[.12,.15,.2],slope:3.6,snowLine:.7,strata:3,height:1.13,snowCap:.51,fracture:.6,haze:.6,air:[.6,.72,.92],airAmt:.65,strataK:.3,erosion:.8},{id:"dunes",name:"Dunes",low:[.3,.2,.09],mid:[.36,.25,.11],high:[.4,.3,.14],slope:2.4,snowLine:9,strata:0,height:.7,snowCap:0,fracture:.05,haze:1.3,air:[.95,.76,.45],airAmt:.6,strataK:0,erosion:0},{id:"mesas",name:"Mesas",low:[.26,.11,.055],mid:[.2,.085,.045],high:[.32,.16,.07],slope:3,snowLine:9,strata:6,height:1,snowCap:0,fracture:.3,haze:1,air:[.95,.6,.4],airAmt:.5,strataK:1,erosion:.6},{id:"volcanic",name:"Volcanic",low:[.025,.023,.022],mid:[.05,.046,.043],high:[.09,.05,.035],slope:3.4,snowLine:9,strata:4,height:1,snowCap:0,fracture:.55,haze:1.2,air:[.72,.6,.54],airAmt:.28,lava:1,vacuum:0,strataK:.35,erosion:.4},{id:"tundra",name:"Tundra",low:[.07,.062,.05],mid:[.095,.092,.088],high:[.075,.085,.06],slope:2,snowLine:.53,strata:0,height:.6,near:.9,snowCap:.35,fracture:.3,haze:1,air:[.7,.78,.92],airAmt:.55,lava:0,vacuum:0,strataK:0,erosion:.3},{id:"grasslands",name:"Grasslands",low:[.06,.08,.03],mid:[.1,.105,.05],high:[.09,.11,.04],slope:2.2,snowLine:9,strata:0,height:.75,near:.8,snowCap:0,fracture:.15,haze:.9,air:[.65,.72,.85],airAmt:.45,lava:0,vacuum:0,strataK:0,erosion:.2},{id:"canyons",name:"Canyons",low:[.15,.115,.075],mid:[.34,.2,.125],high:[.42,.31,.205],slope:3.2,snowLine:9,strata:8,height:1,snowCap:0,fracture:.3,haze:1,air:[.9,.72,.58],airAmt:.45,lava:0,vacuum:0,strataK:1,erosion:.8},{id:"lunar",name:"Lunar",low:[.2,.195,.19],mid:[.26,.255,.25],high:[.3,.3,.3],slope:3,snowLine:9,strata:0,height:.7,near:.9,snowCap:0,fracture:.2,haze:.08,air:[.5,.5,.5],airAmt:0,lava:0,vacuum:1,strataK:0,erosion:0}],ke=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,Jt=`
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
`,Xs=`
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
${Xr}
#endif
#ifdef V10_PBR
${Ur}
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
`,es=`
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
`,Qr=`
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
`,va=`${ke}
uniform vec3 u_lightCol;
uniform mat3 u_key8;
uniform mat3 u_rim8;
uniform vec4 u_fx8;
uniform int u_face;
uniform float u_rough;
uniform float u_size;
out vec4 o;
#ifdef V9_SKYENV
${$s}
${Ai}
#ifdef V9_TERRAIN
${Gs}
const float TERRAIN9_EYE = ${mo.toFixed(1)};
${Ri}
#endif
#endif
${Qr}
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
}`,po=`${ke}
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
}`,Zr=po.replace("out vec4 o;",`uniform sampler2D u_attr;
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
  o = vec4((cc * cw)`),Jr=`${ke}
out vec4 o;
void main() {
  vec2 c = vec2(ivec2(gl_FragCoord.xy) - 16);
  o = vec4(fract(sin(dot(c, vec2(41.3, 289.1))) * 43758.5), fract(sin(dot(c, vec2(17.7, 93.9))) * 24634.6), 0.0, 1.0);
}`,ga=`${ke}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,vo=`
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
`,e0=`
float shellAt(vec2 g) {
  g = wp(g);
  float c = textureLod(u_cls, g / u_grid, 1.1).r;
  float s = smoothstep(0.18, 0.62, c);
  float breathe = 1.0 + 0.05 * sin(u_time * 1.6 + g.x * 0.37 + g.y * 0.23);
  return u_shell * s * (0.55 + 0.45 * s) * breathe * inside(g);
}
`;function t0(a){return`${ke}#define STYLE ${a}
#define CACHE_PASS 1
${Jt}
${vo}
#define heightLin shadowH
${Xs}
#undef heightLin
${e0}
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
}`}const s0=`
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
`,zs="defined(V10_LEAN) && defined(V10_PBR) && defined(CACHE) && STYLE != 1",Ys=`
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
`;function i0(a,e){return`${ke}#define STYLE ${a}
${e?"#define CACHE 1":""}
${Jt}
${Ys}
uniform mat4 u_viewProj;
layout(location = 0) in vec2 a_g;
out vec2 v_g;
#if ${zs}
${Ir}
#endif
void main() {
  v_g = a_g;
#if ${zs}
  plate10(a_g);
#endif
#ifdef CACHE
  float h = textureLod(u_cacheA, cacheUV(a_g), 0.0).r;
#else
  float h = heightAt(a_g);
#endif
  gl_Position = u_viewProj * vec4(a_g.x, -a_g.y, h, 1.0);
}`}function a0(a,e,t){return`${ke}#define STYLE ${a}
${e?"#define DIRECT 1":""}
${t?"#define CACHE 1":""}
${Jt}
${Ys}
${vo}
#define heightLin shadowH
${Xs}
#undef heightLin
${es}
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
#if ${zs}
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
${s0}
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
#if ${zs}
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
}`}const o0=`${ke}#define STYLE 3
${Jt}
${Ys}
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
}`,n0=`${ke}#define STYLE 3
${Jt}
${Ys}
${Xs}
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
}`,r0=`
uniform sampler2D u_occ;
float shadowH(vec2 g, float lod) {
  float o = textureLod(u_occ, g / u_grid, lod).r;
  return max(heightLin(g, lod), smoothstep(0.15, 0.7, o) * 1.15 * inside(g));
}
#define heightLin shadowH
${Xs}
#undef heightLin
`,l0=`${ke}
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
}`,c0=`${ke}
${Jt}
${r0}
${es}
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
}`,ba=`${ke}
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
}`,h0=`${ke}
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
}`,f0=`${ke}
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
${es}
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
}`,u0=`${ke}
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
}`,We=`${ke}
layout(location = 0) in vec2 a_pos;
out vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`,xa=`${ke}
uniform int u_style;
uniform int u_direct;
in vec2 v_uv;
#ifdef V9_SKY
${$s}
uniform samplerCube u_sky9;
uniform vec3 u_eye9;
in vec4 v_far9;
#endif
#if (defined(V9_TERRAIN) || defined(V9_CLOUDS)) && defined(V9_SKY)
${Ai}
#endif
#if defined(V9_TERRAIN) && defined(V9_SKY)
${Gs}
${Ri}
#endif
out vec4 o;
${es}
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
}`,d0=`${ke}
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
}`,m0=`${ke}
uniform sampler2D u_src;
uniform vec2 u_dir;
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = texture(u_src, v_uv).rgb * 0.227;
  c += (texture(u_src, v_uv + u_dir * 1.385).rgb + texture(u_src, v_uv - u_dir * 1.385).rgb) * 0.316;
  c += (texture(u_src, v_uv + u_dir * 3.231).rgb + texture(u_src, v_uv - u_dir * 3.231).rgb) * 0.07;
  o = vec4(c, 1.0);
}`,ya=`${ke}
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
${es}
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
}`,p0=`#version 300 es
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
}`,v0=`#version 300 es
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
}`,_a=[{grass:[.06,.075,.03],tip:[.13,.14,.06],alt:[.085,.055,.065],rock:[.08,.078,.075],density:1,rocks:.06,alt_:.3,height:24,maxH:.9,maxSlope:.75},{grass:[.05,.07,.045],tip:[.1,.12,.08],alt:[.12,.12,.1],rock:[.13,.14,.155],density:.55,rocks:.35,alt_:.2,height:12,maxH:.66,maxSlope:.8},{grass:[.2,.15,.07],tip:[.32,.26,.14],alt:[.16,.12,.07],rock:[.12,.08,.05],density:.2,rocks:.25,alt_:.4,height:18,maxH:.55,maxSlope:.7},{grass:[.07,.08,.05],tip:[.13,.14,.09],alt:[.14,.07,.04],rock:[.22,.09,.05],density:.45,rocks:.3,alt_:.35,height:20,maxH:.95,maxSlope:.8},{grass:[.04,.06,.03],tip:[.07,.1,.05],alt:[.05,.05,.045],rock:[.035,.033,.032],density:.35,rocks:.85,alt_:.2,height:10,maxH:.6,maxSlope:.7},{grass:[.06,.07,.045],tip:[.1,.1,.07],alt:[.1,.08,.05],rock:[.1,.1,.1],density:.6,rocks:.3,alt_:.35,height:7,maxH:.6,maxSlope:.75},{grass:[.07,.1,.035],tip:[.22,.24,.09],alt:[.24,.19,.03],rock:[.09,.088,.085],density:1,rocks:.02,alt_:.12,height:32,maxH:1,maxSlope:.7},{grass:[.07,.08,.05],tip:[.12,.13,.08],alt:[.13,.08,.05],rock:[.2,.09,.05],density:.3,rocks:.45,alt_:.3,height:16,maxH:.95,maxSlope:.8},{grass:[.1,.1,.1],tip:[.12,.12,.12],alt:[.1,.1,.1],rock:[.2,.2,.2],density:.4,rocks:1,alt_:0,height:10,maxH:1,maxSlope:.6}],wa=`#version 300 es
precision highp float;
${$s}
${Gs}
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
${uo}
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
}`,go=`#version 300 es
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
}`,g0=go.replace("float h1(float n) { return fract(sin(n * 12.9898) * 43758.5453); }",`float h1(float n) { n = fract(n * 0.1031); n *= n + 33.33; n *= n + n; return fract(n); }
vec4 h4(float n) { vec4 p = fract(vec4(n) * vec4(0.1031, 0.1030, 0.0973, 0.1099)); p += dot(p, p.wzxy + 33.33); return fract((p.xxyz + p.yzzw) * p.zywx); }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }`).replace("float hgt = 0.55 + 0.45 * h1(s);","vec4 r = h4(s); float hgt = 0.55 + 0.45 * r.x;").replace("h1(s + 1.0)","r.y").replace("h1(s + 2.0)","r.z").replace("h1(s + 3.0)","r.w").replaceAll("h1(v_seed * 3.7 + floor(gl_FragCoord.x) * 0.13 + floor(gl_FragCoord.y) * 0.71)","ign(gl_FragCoord.xy)"),di=4096,b0=a=>{const e=Math.imul(a,747796405)+2891336453>>>0,t=Math.imul(e>>>(e>>>28)+4^e,277803737)>>>0;return(t>>>22^t)>>>0},wt=a=>(b0(Math.trunc(a)+65536>>>0)>>>8)/16777216,Wt=(a,e)=>a-e*Math.floor(a/e),Ea=a=>a-Math.floor(a),jt=(a,e,t)=>a<e?e:a>t?t:a,qe=(a,e,t)=>{const i=jt((t-a)/(e-a),0,1);return i*i*(3-2*i)},Ot=(a,e)=>{const t=Math.floor(a),i=a-t,s=i*i*(3-2*i),o=wt(Wt(t,e));return o+(wt(Wt(t+1,e))-o)*s},x0=[.52,.16,.22,.8,.01,.29,.66,.64,.73,.58,.24,.69,.74,.12,.14,.44,.16,.62,.76,.62,.79,.93,.98,.94,.76,.96,.01,.24,.83,.24,.96,.08,.62,.18,0,.23];function zt(a,e,t,i,s,o){let n=0,r=1;for(let c=0;c<i;c++)n+=s*Ot(a*r*e+t,e*r),s*=o,r*=2;return n}function y0(a,e,t){const i=t*23+3;switch(e=Ea(e+x0[a*4+t]),a){case 0:{const s=qe(.18,.9,zt(e,10-t-(t>1?1:0),i,5,.56,.42));return .12+.88*s*s*(3-2*s)*.9+.1*s}case 1:{const s=t<3?7-t:4;let o=0,n=.62,r=1;for(let h=0;h<2;h++)o+=n*(1-Math.abs(Ot(e*r*s+i,s*r)*2-1)),n*=.45,r*=2;let c=0;n=.5,r=4;for(let h=0;h<4;h++)c+=n*(1-Math.abs(Ot(e*r*s+i+7,s*r)*2-1)),n*=.5,r*=2;const l=jt(o/.9,0,1);return Math.max(0,.05+Math.pow(l,1.8)*1+(c-.45)*.26*(.35+l))*.82}case 2:{const s=10-t-(t>1?1:0),o=e*s+(Ot(e*3+i,3)-.5)*.8,n=Ea(o),r=Math.pow(qe(0,.8,n),1.4)*(1-qe(.8,1,n));return .08+(.4+.6*wt(Wt(Math.floor(o),s)+i))*r*.85}case 3:{const s=zt(e,6-(t>0?1:0)-(t>1?1:0),i,4,.6,.45),o=.62+.3*qe(.66,.68,s);return .05+qe(.42,.52,s)*.18+qe(.52,.535,s)*(o-.18)}case 4:{const s=t<2?5:t===2?4:3;let o=.04+.08*Ot(e*8+i,8);const n=e*s,r=Math.floor(n);for(let c=-1;c<=1;c++){const l=r+c,h=Wt(l,s),f=l+.3+.4*wt(h+i),u=.45+.55*wt(h+i+11),m=.35+.3*wt(h+i+5),p=Math.abs(n-f)/m;o=Math.max(o,u*Math.pow(Math.max(1-Math.max(p,.11),0),1.7)-u*.16*(1-qe(.02,.11,p)))}return o}case 5:return .1+.6*qe(.18,.88,zt(e,6-(t>1?1:0),i,4,.62,.42));case 6:return .1+.6*qe(.18,.88,zt(e,4-(t>2?1:0),i,4,.62,.32));case 7:{const s=zt(e,5-(t>1?1:0),i,4,.6,.45),o=.74+.05*Ot(e*40+i,40);return jt(o-(1-qe(.41,.43,s))*.18-(1-qe(.33,.37,s))*.5,.05,1)}default:{const s=5-(t>1?1:0);let o=.1+.45*qe(.2,.85,zt(e,s,i,3,.6,.4));const n=e*s*2,r=Math.floor(n),c=Wt(r,s*2);if(wt(c+i+3)>.45){const l=Math.abs(n-r-.5)/(.3+.15*wt(c+i));o+=.14*(1-qe(.75,1,l))*qe(.35,.7,l)-.08*(1-qe(.2,.7,l))}return jt(o,.02,1)}}}function _0(a){const e=di,t=new Float32Array(e*2*4),i=[.42,.6,.8,1],s=new Float64Array(e),o=new Float64Array(e),n=a!==2&&a!==3,r=c=>{const l=Wt(c*e-.5,e),h=Math.floor(l),f=l-h;return s[h%e]*(1-f)+s[(h+1)%e]*f};for(let c=0;c<4;c++){for(let l=0;l<e;l++)s[l]=y0(a,(l+.5)/e,c);if(n)for(let l=0;l<e;l++){const h=(l+.5)/e;o[l]=Math.max(s[l],(r(h+.012)+r(h-.012)+r(h+.03)+r(h-.03))*.225)}else o.set(s);for(let l=0;l<e;l++)t[l*4+c]=jt(o[l]*i[c],0,1),t[(e+l)*4+c]=jt(.5+(o[(l+48)%e]-o[(l-48+e)%e])*i[c]/(96/e)/64,0,1)}return t}const w0=()=>`${ke}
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
}`,E0=2.15,T0=4.2,A0=`#version 300 es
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
}`,R0=(a,e)=>`#version 300 es
precision highp float;
precision highp sampler2D;
${a?"uniform samplerCube u_env8;":""}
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
${a?"  vec4 e = textureLod(u_env8, r, sqrt(rough) * 5.0); return e.rgb * (e.a * 8.0);":"  return mix(vec3(0.06, 0.07, 0.09), vec3(0.5, 0.56, 0.66), smoothstep(-0.2, 0.9, r.y)) * (1.0 - 0.4 * rough);"}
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
}`,k0=14,Ta=new Uint8Array(256),M0=U>>3;class S0{constructor(e,t,i,s){d(this,"a");d(this,"b");d(this,"fx");d(this,"fy");d(this,"ta",null);d(this,"tb",null);d(this,"tc",null);d(this,"c");d(this,"dist");d(this,"rip",null);d(this,"progs",new Map);d(this,"rows",[0,-1]);d(this,"hasSteam",!1);d(this,"drawn",0);d(this,"packMs",0);this.gl=e,this.gw=t,this.gh=i,this.tonemap=s;const o=t*i;this.a=new Uint8Array(o*4),this.b=new Uint8Array(o*4),this.c=new Uint8Array(o),this.dist=new Uint8Array(o);for(let n=0;n<256;n++){const r=Math.min(1,n/k0);Ta[n]=Math.round(Math.sqrt(1-(1-r)*(1-r))*255)}this.fx=new Float32Array(o),this.fy=new Float32Array(o)}tex(e){const t=this.gl,i=t.createTexture();t.bindTexture(t.TEXTURE_2D,i),t.texStorage2D(t.TEXTURE_2D,1,e,this.gw,this.gh);for(const s of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,s,t.LINEAR);for(const s of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,s,t.CLAMP_TO_EDGE);return i}makeRipples(){const e=this.gl,t=128,i=new Float32Array(t*t),s=new Float32Array(t*t);let o=12345;const n=()=>(o=Math.imul(o,1103515245)+12345>>>0,(o>>>8)/16777216),r=(h,f,u)=>{const m=Float32Array.from({length:f*f},n),p=f/t,b=v=>v*v*(3-2*v);for(let v=0;v<t;v++)for(let x=0;x<t;x++){const w=x*p,R=v*p,E=Math.floor(w),S=Math.floor(R),y=b(w-E),k=b(R-S),T=(A,_)=>m[(S+_)%f*f+(E+A)%f];h[v*t+x]+=u*((T(0,0)*(1-y)+T(1,0)*y)*(1-k)+(T(0,1)*(1-y)+T(1,1)*y)*k)}};for(const[h,f]of[[8,.5],[16,.3],[32,.2]])r(i,h,f),r(s,h,f);const c=new Uint8Array(t*t*4),l=(h,f)=>i[(f+t)%t*t+(h+t)%t];for(let h=0;h<t;h++)for(let f=0;f<t;f++){const u=(h*t+f)*4,m=(l(f+1,h)-l(f-1,h))*7,p=(l(f,h+1)-l(f,h-1))*7;c[u]=Math.max(0,Math.min(255,127.5+m*127)),c[u+1]=Math.max(0,Math.min(255,127.5+p*127)),c[u+2]=Math.max(0,Math.min(255,i[h*t+f]*255)),c[u+3]=Math.pow(Math.max(0,1-Math.abs(i[h*t+f]-s[h*t+f])*5),3)*255}this.rip=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.rip),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,t,t,0,e.RGBA,e.UNSIGNED_BYTE,c),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR);for(const h of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,h,e.REPEAT)}pack(e,t){const{liq:i,ice:s,vap:o,kind:n,sed:r,tr:c,td:l}=t,{type:h}=e,f=this.gw,u=this.gh,m=this.a,p=this.b;let b=u,v=-1;this.hasSteam=!1;const x=e.params.gy*f+e.params.gx;for(let T=0;T<u;T++){let A=!1;for(let _=T*f,M=_+f;_<M;_++)if((i[_]|s[_]|o[_])!==0){A=!0;break}A&&(T<b&&(b=T),v=T)}const[w,R]=this.rows;if(this.rows=[Math.max(0,b-2),Math.min(u-1,v+2)],v<0)return this.rows=[0,-1],!1;const E=Math.min(this.rows[0],R>=w?w:u),S=Math.max(this.rows[1],R);for(let T=E;T<=S;T++)for(let A=0;A<f;A++){const _=T*f+A,M=_*4,D=h[_];let L=i[_],N=s[_],C=n[_],q=0;const V=o[_];if(D===g.EMPTY){if(L<U&&x!==0){const G=_+x,Z=G+x;G>=0&&G<e.n&&h[G]===g.EMPTY&&i[G]+s[G]<U>>1&&(L>0&&(L=Math.min(U,L*5)),L<U>>1&&i[G]>=M0&&Z>=0&&Z<e.n&&h[Z]===g.EMPTY&&i[Z]<U>>1&&(L=(U>>3)*7,C=n[G]))}}else{let G=0,Z=0;D===g.FEED&&(q=Math.min(1,(L+N)/Ze));for(let J=0;J<8;J++){const le=A+(J===0||J===4||J===6?-1:J===1||J===5||J===7?1:0),Ce=T+(J===2||J===4||J===5?-1:J===3||J>5?1:0);if(le<0||Ce<0||le>=f||Ce>=u)continue;const pe=Ce*f+le;h[pe]===g.EMPTY&&(i[pe]>G&&(G=i[pe],C=n[pe]),s[pe]>Z&&(Z=s[pe]))}L=G,N=Z}const O=L>=U?255:L/U*255;m[M]=O,m[M+1]=N>=U?255:N/U*255,V>0&&(this.hasSteam=!0),m[M+2]=V>0?Math.min(255,Math.sqrt(V/U)*255):0,this.c[_]=C?255:0,this.dist[_]=D===g.EMPTY&&L+N<U>>1?0:255;const P=L>0?(c[_]+(A>0?c[_-1]:0))/(2*U):0,ie=L>0?(l[_]+(T>0?l[_-f]:0))/(2*U):0;this.fx[_]+=(P-this.fx[_])*.2,this.fy[_]+=(ie-this.fy[_])*.2,p[M]=Math.max(0,Math.min(255,128+this.fx[_]*64)),p[M+1]=Math.max(0,Math.min(255,128+this.fy[_]*64)),p[M+2]=q*255,p[M+3]=Math.min(255,r[_]/(ms*2)*255)}const y=this.dist;for(let T=E;T<=S;T++)for(let A=0;A<f;A++){const _=T*f+A;let M=y[_];M!==0&&(A>0&&y[_-1]+2<M&&(M=y[_-1]+2),T>E&&(y[_-f]+2<M&&(M=y[_-f]+2),A>0&&y[_-f-1]+3<M&&(M=y[_-f-1]+3),A<f-1&&y[_-f+1]+3<M&&(M=y[_-f+1]+3)),y[_]=M)}for(let T=S;T>=E;T--)for(let A=f-1;A>=0;A--){const _=T*f+A;let M=y[_];M!==0&&(A<f-1&&y[_+1]+2<M&&(M=y[_+1]+2),T<S&&(y[_+f]+2<M&&(M=y[_+f]+2),A<f-1&&y[_+f+1]+3<M&&(M=y[_+f+1]+3),A>0&&y[_+f-1]+3<M&&(M=y[_+f-1]+3)),y[_]=M),m[_*4+3]=Ta[M]}const k=this.gl;this.ta||(k.activeTexture(k.TEXTURE0),this.ta=this.tex(k.RGBA8),this.tb=this.tex(k.RGBA8),this.tc=this.tex(k.R8),this.makeRipples()),k.activeTexture(k.TEXTURE0),k.pixelStorei(k.UNPACK_ALIGNMENT,1);for(const[T,A]of[[this.ta,m],[this.tb,p]])k.bindTexture(k.TEXTURE_2D,T),k.texSubImage2D(k.TEXTURE_2D,0,0,E,f,S-E+1,k.RGBA,k.UNSIGNED_BYTE,A,E*f*4);return k.bindTexture(k.TEXTURE_2D,this.tc),k.pixelStorei(k.UNPACK_ALIGNMENT,1),k.texSubImage2D(k.TEXTURE_2D,0,0,E,f,S-E+1,k.RED,k.UNSIGNED_BYTE,this.c,E*f),k.pixelStorei(k.UNPACK_ALIGNMENT,1),!0}prepare(e){const t=e.ext?.fluid,i=performance.now();this.drawn=0;const s=!!t&&this.pack(e,t);return this.packMs=this.packMs*.9+(performance.now()-i)*.1,s}draw(e){const t=this.gl,i=e.env?"env":"plain";let s=this.progs.get(i);s||(s=xe(t,A0,R0(!!e.env,this.tonemap),"water11-"+i),this.progs.set(i,s));const o=s.u;t.useProgram(s.prog),t.uniformMatrix4fv(o.u_viewProj,!1,e.viewProj),t.uniform4f(o.u_rect,0,this.rows[0],this.gw,this.rows[1]+1),t.uniform2f(o.u_size,this.gw,this.gh),t.uniform3f(o.u_eye,e.eye[0],e.eye[1],e.eye[2]),t.uniform3f(o.u_lightDir,e.lightDir[0],e.lightDir[1],e.lightDir[2]),t.uniform3f(o.u_lightCol,e.lightCol[0],e.lightCol[1],e.lightCol[2]),t.uniform1f(o.u_time,e.time),t.uniform1i(o.u_direct,e.direct?1:0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.ta),t.uniform1i(o.u_wa,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.tb),t.uniform1i(o.u_wb,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.rip),t.uniform1i(o.u_rip,2),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.tc),t.uniform1i(o.u_wc,3),e.env&&(t.activeTexture(t.TEXTURE9),t.bindTexture(t.TEXTURE_CUBE_MAP,e.env),t.uniform1i(o.u_env8,9)),t.bindVertexArray(e.quad),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!1),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.uniform1i(o.u_steam,0),t.uniform1f(o.u_z,E0),t.drawArrays(t.TRIANGLE_STRIP,0,4);let n=1;return this.hasSteam&&(t.uniform1i(o.u_steam,1),t.uniform1f(o.u_z,T0),t.drawArrays(t.TRIANGLE_STRIP,0,4),n++),t.depthMask(!0),t.disable(t.BLEND),this.drawn=n,n}dispose(){const e=this.gl;for(const t of[this.ta,this.tb,this.tc,this.rip])t&&e.deleteTexture(t);for(const t of this.progs.values())e.deleteProgram(t.prog);this.progs.clear(),this.ta=this.tb=this.tc=this.rip=null}}const cs=[{name:"Low",pixelRatio:1,density:1,shadowSteps:5,bloom:!1,detail:0,shards:250,sparks:300,cache:2},{name:"Medium",pixelRatio:1.6,density:2,shadowSteps:7,bloom:!0,detail:.6,shards:600,sparks:700,cache:3},{name:"High",pixelRatio:2,density:2,shadowSteps:9,bloom:!0,detail:1,shards:1e3,sparks:1200,cache:4},{name:"Ultra",pixelRatio:0,density:3,shadowSteps:11,bloom:!0,detail:1,shards:1600,sparks:2e3,cache:5}],L0=[{name:"Low",pixelRatio:1.1,density:1,shadowSteps:6,bloom:!0,detail:1,shards:500,sparks:600,cache:3},{name:"Medium",pixelRatio:1.5,density:1,shadowSteps:7,bloom:!0,detail:1,shards:700,sparks:800,cache:3},{name:"High",pixelRatio:2,density:2,shadowSteps:9,bloom:!0,detail:1,shards:1e3,sparks:1200,cache:3},{name:"Ultra",pixelRatio:0,density:3,shadowSteps:11,bloom:!0,detail:1,shards:1600,sparks:2e3,cache:5}],Ne={env:1,tone:2,bloom:4,plate:8,coat:16,fire:32,haze:64,agx:128,gem:256,mat:512,bounce:1024};function Aa(a){if(!a)return"";let e=`#define V8 1
#define FX8_U 1
uniform vec4 u_fx8;
uniform vec4 u_fx8b;
uniform int u_dbg8;
`;for(const[t,i]of Object.entries(Ne))a&i&&(e+=`#define V8_${t.toUpperCase()} 1
`);return e}function Ra(a){const e=o=>{const n=Math.hypot(o[0],o[1],o[2]);return o.map(r=>r/n)},t=(o,n)=>[o[1]*n[2]-o[2]*n[1],o[2]*n[0]-o[0]*n[2],o[0]*n[1]-o[1]*n[0]],i=o=>{const n=e(t(o,[0,0,1]));return new Float32Array([...o,...n,...t(n,o)])},s=e([a[0],a[1],a[2]+.18]);return{key:i(s),rim:i(e([-s[0],-s[1],.35]))}}const ne=8,St=16,ka=.6,Ls=36,Ma=[-1,-1,0,1,2,3,4];function F0(a){let e=a*2654435761>>>0;return e^=e>>>15,e=Math.imul(e,2246822519)>>>0,e^=e>>>13,(e>>>8)/16777216}class C0{constructor(e,t,i,s,o="materials"){d(this,"kind","engine");d(this,"view");d(this,"heatView",!1);d(this,"fieldF");d(this,"fieldHalf",!0);d(this,"lost",!1);d(this,"onLost",null);d(this,"onRestored",null);d(this,"style");d(this,"gl");d(this,"hdr",!1);d(this,"direct",!1);d(this,"vs");d(this,"occ");d(this,"levelApplied",-1);d(this,"cachePer",-1);d(this,"b2aCarry");d(this,"b2aParity",0);d(this,"time",0);d(this,"touch",{x:0,y:0,s:0,on:!1});d(this,"shards");d(this,"sparks");d(this,"frameMs",0);d(this,"uploadMs",0);d(this,"drawCalls",0);d(this,"tris",0);d(this,"instCount",0);d(this,"restores",0);d(this,"profile",!1);d(this,"phases",{});d(this,"phaseSum",null);d(this,"phaseFrames",0);d(this,"syncPx",new Uint8Array(4));d(this,"dbgUpBytes",0);d(this,"dbgPhysUp",!1);d(this,"gpuT",null);d(this,"skip",new Set);d(this,"syncFb",null);d(this,"P",{});d(this,"built",!1);d(this,"texField");d(this,"texAttr");d(this,"texOcc");d(this,"texCls");d(this,"texDyn");d(this,"texPhys");d(this,"texFlow");d(this,"dyn6");d(this,"dynamics",!0);d(this,"dynBuilt",!1);d(this,"physZero",!0);d(this,"physMs",0);d(this,"cache",null);d(this,"useCache",!1);d(this,"cacheEnabled",!0);d(this,"v7",!0);d(this,"v7Built",!1);d(this,"v7Shader",!1);d(this,"progSets",new Map);d(this,"cacheValid",!1);d(this,"texValid",!1);d(this,"tilesX");d(this,"tilesY");d(this,"tileChg");d(this,"tileDirty");d(this,"prev7");d(this,"prevTouch",{x:0,y:0,s:0});d(this,"cacheShare",1);d(this,"uploadsSkipped",0);d(this,"off7",new Set);d(this,"fx8",0);d(this,"fx8Built",0);d(this,"s8",new Float32Array([1,1,1,.7,1,1,1,1]));d(this,"s8shed",new Float32Array(4));d(this,"dbg8",0);d(this,"env8Tex",null);d(this,"env8Fb",null);d(this,"env8Prog",null);d(this,"bnc8Tex",null);d(this,"cell8Tex",null);d(this,"bnc8Fb",null);d(this,"bnc8Prog",null);d(this,"bnc10Prog",null);d(this,"bncLean",!1);d(this,"bnc8Dirty",!0);d(this,"bake8Always",!1);d(this,"bnc8Bakes",0);d(this,"bnc8Res",4);d(this,"forceDensity");d(this,"meshPer8",0);d(this,"env8Key","");d(this,"env8Progs",new Map);d(this,"fx10",0);d(this,"fx10Built",0);d(this,"s10",new Float32Array(ui));d(this,"scale10",1);d(this,"dockTop",0);d(this,"dockEnd",0);d(this,"forceP3",!1);d(this,"move10",0);d(this,"airT",null);d(this,"air10Prog",null);d(this,"comp10",new Map);d(this,"eff10",new Float32Array(ui));d(this,"shedF10",[1,1]);d(this,"light10",null);d(this,"light10Valid",!1);d(this,"p3Now",!1);d(this,"light10Prog",null);d(this,"light10Share",0);d(this,"sh10",new Float32Array(27));d(this,"sh10Key","");d(this,"sh10Bakes",0);d(this,"fx9",0);d(this,"fx9Built",0);d(this,"s9",new Float32Array([1,1,0,0,1,.35]));d(this,"ridge9Tex",null);d(this,"ground9Tex",null);d(this,"sky9Progs",new Map);d(this,"ter9Detail",!0);d(this,"ter9Bakes",0);d(this,"wx9Prog",null);d(this,"wx9Count",0);d(this,"water11",null);d(this,"veg9Prog",null);d(this,"veg10Prog",null);d(this,"veg9Count",0);d(this,"landscape",0);d(this,"ter9Kind",-1);d(this,"ter9u",new Float32Array(4));d(this,"skyLook",0);d(this,"sky9Tex",null);d(this,"sky9Fb",null);d(this,"sky9Prog",null);d(this,"sky9Key","");d(this,"sky9Bakes",0);d(this,"fx9u",new Float32Array(4));d(this,"amb9",new Float32Array(6));d(this,"why7",{field:0,cls:0,dyn:0,phys:0,occ:0,shell:0,touch:0,full:0,tiles:0,b2a:0,ebr:0});d(this,"ebrScale",.8);d(this,"ebrIn",2);d(this,"ebrOut",45);d(this,"ebrArmed",!1);d(this,"ebrBusyN",0);d(this,"ebrMisses",[]);d(this,"ebrBusyRun",0);d(this,"ebrCalmRun",0);d(this,"ebrOn",!1);d(this,"sceneFrac",1);d(this,"quad");d(this,"relief",new Map);d(this,"micro",[]);d(this,"micro8",[]);d(this,"instBuf");d(this,"instF32");d(this,"instU8");d(this,"instAB");d(this,"kindCount",new Int32Array(6));d(this,"kindOff",new Int32Array(6));d(this,"partVao");d(this,"partBuf");d(this,"scene",null);d(this,"sceneB",null);d(this,"histVP",new Float32Array(16));d(this,"histSub",new Float32Array(4));d(this,"histOn",!1);d(this,"bloomA",[]);d(this,"bloomB",[]);d(this,"mats");d(this,"pend",null);d(this,"syncBuild",!1);d(this,"noise10Tex",null);d(this,"grain10Tex",null);d(this,"cell8Bakes",0);this.canvas=e,this.gw=t,this.gh=i,this.quality=s,this.view=new Cr(t,i),this.style=la[o],this.mats=si(this.style),this.vs=new Dr(t,i),this.dyn6=new $r(t,i),this.fieldF=new Float32Array(t*i*4),this.applyStyleShapes(),this.occ=new Uint8Array(t*i),this.tilesX=Math.ceil((t+ne*2)/St),this.tilesY=Math.ceil((i+ne*2)/St),this.tileChg=new Uint8Array(this.tilesX*this.tilesY),this.tileDirty=new Uint8Array(this.tilesX*this.tilesY),this.b2aCarry=new Uint8Array(this.tilesX*this.tilesY),this.prev7={field:new Uint8Array(t*i*4),attr:new Uint8Array(t*i*4),cls:new Uint8Array(t*i*4),dyn:new Float32Array(t*i*2),phys:new Uint8Array(t*i*4),flow:new Uint8Array(t*i*4),occ:new Uint8Array(t*i)};const n=t*i*3;this.instAB=new ArrayBuffer(n*20),this.instF32=new Float32Array(this.instAB),this.instU8=new Uint8Array(this.instAB),this.shards=new ua(1600),this.sparks=new ua(2e3);const r=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!r)throw new Error("WebGL 2 unavailable");this.initGL(r),e.addEventListener("webglcontextlost",c=>{c.preventDefault(),this.lost=!0,this.onLost?.()}),e.addEventListener("webglcontextrestored",()=>{try{this.initGL(r),this.lost=!1,this.restores++,this.levelApplied=-1,this.onRestored?.()}catch(c){console.warn("engine rebuild failed",c)}})}mark(e,t){if(this.gpuT&&this.gpuT.lap(e),!this.profile)return t;const i=this.gl;if(!this.syncFb){const n=i.createTexture();i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA8,1,1,0,i.RGBA,i.UNSIGNED_BYTE,null),this.syncFb=i.createFramebuffer(),i.bindFramebuffer(i.FRAMEBUFFER,this.syncFb),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,n,0)}const s=i.getParameter(i.FRAMEBUFFER_BINDING);i.bindFramebuffer(i.FRAMEBUFFER,this.syncFb),i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,this.syncPx),i.bindFramebuffer(i.FRAMEBUFFER,s);const o=performance.now();return this.phases[e]=(this.phases[e]??0)*.8+(o-t)*.2,this.phaseSum&&(this.phaseSum[e]=(this.phaseSum[e]??0)+(o-t),e==="pre"&&this.phaseFrames++),o}setFx8(e){this.gl.uniform4fv(e.u_fx8,this.s8.subarray(0,4)),e.u_dbg8&&this.gl.uniform1i(e.u_dbg8,this.dbg8),this.shed8?(this.s8shed.set(this.s8.subarray(4,8)),this.s8shed[2]=0,this.s8shed[3]=0,this.gl.uniform4fv(e.u_fx8b,this.s8shed)):this.gl.uniform4fv(e.u_fx8b,this.s8.subarray(4,8))}get shed8(){return this.ebrOn&&!this.off7.has("shed8")&&(this.fx8&(Ne.mat|Ne.bounce))!==0}get fx10Can(){return(this.fx8&Ne.env)!==0&&this.hdr&&this.v7&&this.style.id==="materials"}get lean10(){return this.fx10!==0&&this.fx10Can&&!this.off7.has("lean10")}get fx10On(){const e=this.fx10On0;return e&&this.lean10?e|ue.lean:e}get fx10On0(){return this.fx10Can?this.fx10&~(this.quality.steady&&this.quality.mode!=="auto"&&this.quality.level<2?Ke:0)&~(this.p3Can?0:ue.p3)&~(this.useCache?0:ue.vol|ia|aa):0}get p3Can(){return"drawingBufferColorSpace"in this.gl&&(this.forceP3||typeof matchMedia=="function"&&matchMedia("(color-gamut: p3)").matches)}compFor(e){const t=e&As;if(!t)return this.P.comp;const i=`${this.fx8Built}|${this.hdr}|${t}`;let s=this.comp10.get(i);if(!s){const o=Aa(this.fx8Built)+oa(t);s=xe(this.gl,We,ya.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+o),"composite10"),this.comp10.set(i,s)}return s}drawAir10(e,t){const i=this.gl,s=this.cache;if(!s||this.eff10[5]<=0)return!1;const o=Math.max(1,Math.round(e/4)),n=Math.max(1,Math.round(t/4));if((!this.airT||this.airT.w!==o||this.airT.h!==n)&&(this.freeT(this.airT),this.airT=this.makeT(o,n,!1)),!this.airT)return!1;this.air10Prog||(this.air10Prog=xe(i,We,w0(),"air10"));const r=this.air10Prog,c=r.u;i.bindFramebuffer(i.FRAMEBUFFER,this.airT.fb),i.viewport(0,0,o,n),i.clear(i.COLOR_BUFFER_BIT),i.useProgram(r.prog),i.uniformMatrix4fv(c.u_inv,!1,this.view.inv),i.uniform3fv(c.u_eye,this.view.eye),i.activeTexture(i.TEXTURE5),i.bindTexture(i.TEXTURE_2D,s.a),i.uniform1i(c.u_cacheA,5),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.texField),i.uniform1i(c.u_field,0);const l=.5/this.level.cache;i.uniform4f(c.u_cacheRect,-ne-l,-ne-l,this.gw+ne+l,this.gh+ne+l),i.uniform2f(c.u_grid,this.gw,this.gh),i.uniform3fv(c.u_lightDir,this.style.light.dir),i.uniform3fv(c.u_lightCol,this.style.light.color);const h=ut[this.skyLook]??ut[0];return(this.fx9&z.sky)!==0?i.uniform3f(c.u_skyAmb,h.horizon[0]*.5,h.horizon[1]*.5,h.horizon[2]*.5):i.uniform3f(c.u_skyAmb,.05,.055,.065),i.uniform1f(c.u_time,this.time),i.uniform1f(c.u_amt,this.eff10[5]),i.drawArrays(i.TRIANGLE_STRIP,0,4),!0}get shed10(){return this.lean10?this.quality.shed:this.off7.has("shed10")?0:this.ebrOn?Rs.length:this.quality.shed}easeShed10(e){const t=this.shed10;for(let i=0;i<Rs.length;i++){const s=i<t?0:1,o=e*3;this.shedF10[i]=s>this.shedF10[i]?Math.min(s,this.shedF10[i]+o):Math.max(s,this.shedF10[i]-o)}this.eff10.set(this.s10);for(let i=0;i<Rs.length;i++)for(const s of Rs[i])this.eff10[s]*=this.shedF10[i]}setFx10(e){const t=this.gl;e.u_fx10a&&t.uniform4fv(e.u_fx10a,this.eff10.subarray(0,4)),e.u_fx10b&&t.uniform4f(e.u_fx10b,this.eff10[4]*this.move10,this.eff10[5],this.eff10[6],this.eff10[7]),e.u_sh10&&t.uniform3fv(e.u_sh10,this.sh10)}ensureLight10(){if(!this.cache)return;const t=this.lean10?2:this.level.cache,i=(this.gw+ne*2)*t+1,s=(this.gh+ne*2)*t+1;if(this.light10&&this.light10.w===i&&this.light10.h===s)return;this.freeLight10();const o=this.gl,n=o.createTexture();o.activeTexture(o.TEXTURE12),o.bindTexture(o.TEXTURE_2D,n),o.texStorage2D(o.TEXTURE_2D,1,o.RGBA8,i,s),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE);const r=o.createFramebuffer();o.bindFramebuffer(o.FRAMEBUFFER,r),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,n,0),o.bindFramebuffer(o.FRAMEBUFFER,null),this.light10={fb:r,c:n,w:i,h:s,per:t},this.light10Valid=!1}freeLight10(){this.light10&&(this.gl.deleteFramebuffer(this.light10.fb),this.gl.deleteTexture(this.light10.c),this.light10=null,this.light10Valid=!1)}drawLight10(e){const t=this.gl,i=this.light10,s=this.cache;this.light10Prog||(this.light10Prog=xe(t,ga,Gr(),"light10"));const o=this.light10Prog,n=o.u;t.bindFramebuffer(t.FRAMEBUFFER,i.fb),t.viewport(0,0,i.w,i.h),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.activeTexture(t.TEXTURE12),t.bindTexture(t.TEXTURE_2D,null),t.useProgram(o.prog),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,s.a),t.uniform1i(n.u_cacheA,5),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.texOcc),t.uniform1i(n.u_occ,2);const r=.5/this.level.cache;t.uniform4f(n.u_cacheRect,-ne-r,-ne-r,this.gw+ne+r,this.gh+ne+r);const c=.5/i.per;t.uniform4f(n.u_rectC,-ne-c,-ne-c,this.gw+ne+c,this.gh+ne+c),t.uniform2f(n.u_grid,this.gw,this.gh),t.uniform3fv(n.u_lightDir,this.style.light.dir),t.uniform1f(n.u_maxDepth,this.style.maxDepth),t.bindVertexArray(this.quad);let l=0;if(!e||!this.light10Valid)t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_STRIP,0,4),l=1,this.light10Share=1;else{let h=0;const f=(i.w-1)/(s.w-1),u=(i.h-1)/(s.h-1);if(i.per!==this.level.cache)for(let m=0;m<e.length;m+=4){const p=e[m]+e[m+2],b=e[m+1]+e[m+3],v=Math.round(e[m]*f),x=Math.round(e[m+1]*u);e[m]=v,e[m+1]=x,e[m+2]=(p>=s.w?i.w:Math.round(p*f))-v,e[m+3]=(b>=s.h?i.h:Math.round(b*u))-x}t.enable(t.SCISSOR_TEST);for(let m=0;m<e.length;m+=4)t.scissor(e[m],e[m+1],e[m+2],e[m+3]),t.drawArrays(t.TRIANGLE_STRIP,0,4),l++,h+=e[m+2]*e[m+3];t.disable(t.SCISSOR_TEST),this.light10Share=h/(i.w*i.h)}return this.light10Valid=!0,l}storm9(){return!(this.fx9&z.sky)||!(this.fx9&(z.rain|z.snow))||this.skip.has("weather")?0:Math.min(1,this.s9[2])*(this.fx9&z.snow?.7:1)}setSky9(e){const t=this.gl,i=this.style,s=ut[this.skyLook]??ut[0],o=this.storm9(),n=Et[this.landscape]??Et[0],r=Yr(s,i.light.dir,i.light.color,o,this.fx9&z.terrain?n.vacuum??0:0);if(t.uniform3fv(e.u_sun9,r.sun),t.uniform4fv(e.u_skyA9,r.A),t.uniform4fv(e.u_skyB9,r.B),t.uniform4fv(e.u_skyC9,r.C),t.uniform4fv(e.u_sunA9,r.S),this.fx9u[0]=this.s9[0],this.fx9u[1]=s.sun,this.fx9u[2]=this.ter9Detail?1:0,this.fx9u[3]=this.off7.has("cov9")?0:1,t.uniform4f(e.u_cl9,this.time,this.fx9&z.clouds&&!(this.fx9&z.terrain&&n.vacuum)?Math.min(.95,this.s9[5]+.55*o):0,o,this.s9[3]),t.uniform4fv(e.u_fx9,this.fx9u),e.u_ter9){this.ter9u[0]=Ss.groundY,this.ter9u[1]=Ss.tile,this.ter9u[2]=Ss.haze,this.ter9u[3]=this.s9[1],t.uniform4fv(e.u_ter9,this.ter9u);const c=Et[this.landscape]??Et[0];t.uniform4f(e.u_terA9,c.low[0],c.low[1],c.low[2],c.slope),t.uniform4f(e.u_terB9,c.mid[0],c.mid[1],c.mid[2],c.snowLine),t.uniform4f(e.u_terC9,c.high[0],c.high[1],c.high[2],c.strata),t.uniform4f(e.u_terD9,c.height*((c.near??.48)+(1-(c.near??.48))*this.view.vista),c.snowCap,c.fracture,c.haze),t.uniform4f(e.u_terE9,c.air[0],c.air[1],c.air[2],c.airAmt),t.uniform4f(e.u_terF9,c.lava??0,c.strataK??0,c.erosion??0,this.fx9&z.shadows?1:0),this.ridge9Tex&&this.ground9Tex&&(t.activeTexture(t.TEXTURE13),t.bindTexture(t.TEXTURE_2D,this.ridge9Tex),t.uniform1i(e.u_ridge9,13),t.activeTexture(t.TEXTURE14),t.bindTexture(t.TEXTURE_2D,this.ground9Tex),t.uniform1i(e.u_ground9,14))}if(e.u_amb9){const c=Math.max(i.light.dir[1],0);for(let l=0;l<3;l++)this.amb9[l]=s.zenith[l]*.45+s.horizon[l]*.55,this.amb9[3+l]=s.ground[l]*(.35+.65*c)*.6+s.horizon[l]*.85*.4;t.uniform3fv(e.u_amb9,this.amb9)}}get sub8(){return this.v7&&this.fx8!==0&&!this.off7.has("sub8")&&this.quality.mode==="auto"&&this.quality.forceScale===void 0}applyStyleShapes(){this.vs.shapes=this.style.mats.map(e=>e?e.shape:{depth:0,cover:0,grain:0}),this.vs.maxDepth=this.style.maxDepth,this.vs.waveGain=this.style.wave??0}setStyle(e){this.style.id!==e&&(this.style=la[e],this.mats=si(this.style),this.applyStyleShapes(),this.vs.lastTick=-1,this.buildPrograms())}initGL(e){this.gl=e,this.relief.clear(),this.progSets.clear(),this.water11=null;const t=e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float");this.hdr=!!t,this.direct=!this.hdr,this.built=!1,this.P={},this.pend=null,this.useCache=this.hdr&&this.cacheEnabled;const i=(r,c,l,h,f,u,m=e.UNSIGNED_BYTE)=>{const p=e.createTexture();return e.bindTexture(e.TEXTURE_2D,p),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,f?u?e.LINEAR_MIPMAP_LINEAR:e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,f?e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,l,r,c,0,h,m,null),u&&e.generateMipmap(e.TEXTURE_2D),p};e.pixelStorei(e.UNPACK_ALIGNMENT,1),this.fieldHalf=this.hdr,this.texField=this.fieldHalf?i(this.gw,this.gh,e.RGBA16F,e.RGBA,!0,!0,e.FLOAT):i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texAttr=i(this.gw,this.gh,e.RGBA8,e.RGBA,!1,!1),this.texOcc=i(this.gw,this.gh,e.R8,e.RED,!0,!0),this.texCls=i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!0),this.texDyn=i(this.gw,this.gh,e.RG16F,e.RG,!0,!1,e.FLOAT),this.texPhys=i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.texFlow=i(this.gw,this.gh,e.RGBA8,e.RGBA,!0,!1),this.physZero=!1,this.cache=null,this.texValid=!1,this.cacheValid=!1,this.quad=e.createVertexArray(),e.bindVertexArray(this.quad);const s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.instBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.bufferData(e.ARRAY_BUFFER,this.instAB.byteLength,e.DYNAMIC_DRAW);const o=r=>{const c=e.createVertexArray();e.bindVertexArray(c);const l=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,r.pos,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);const h=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferData(e.ARRAY_BUFFER,r.nrm,e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,0,0);const f=e.createBuffer();return e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,f),e.bufferData(e.ELEMENT_ARRAY_BUFFER,r.idx,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.enableVertexAttribArray(2),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribDivisor(3,1),{vao:c,count:r.idx.length}};this.micro=fa().map((r,c)=>ha[c]?Vr(r):r).map(o),this.micro8=fa(!0).map(o),this.partVao=e.createVertexArray(),e.bindVertexArray(this.partVao);const n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.partBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.partBuf),e.bufferData(e.ARRAY_BUFFER,2e3*Xt*4,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Xt*4,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,Xt*4,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null),this.scene=null,this.sceneB=null,this.histSub[0]=0,this.syncFb=null,this.env8Tex=null,this.env8Fb=null,this.env8Prog=null,this.env8Key="",this.sh10Key="",this.light10=null,this.light10Valid=!1,this.light10Prog=null,this.p3Now=!1,this.airT=null,this.air10Prog=null,this.comp10.clear(),this.env8Progs.clear(),this.sky9Tex=null,this.sky9Fb=null,this.sky9Prog=null,this.sky9Key="",this.sky9Progs.clear(),this.ridge9Tex=null,this.ground9Tex=null,this.ter9Kind=-1,this.wx9Prog=null,this.veg9Prog=null,this.bnc8Tex=null,this.bnc8Fb=null,this.bnc8Prog=null,this.noise10Tex=null,this.grain10Tex=null,this.bnc10Prog=null,this.veg10Prog=null,this.bnc8Dirty=!0,this.cell8Tex=null,this.bloomA=[],this.bloomB=[]}get physOn(){return this.dynamics&&(this.style.phys??0)>0}prime(){this.built||this.buildPrograms()}buildPrograms(e=!1){const t=this.gl,i=ra[this.style.id],s=this.useCache,o=this.physOn,n=this.fx10On,r=this.v7&&!this.off7.has("shader"),c=(o?`#define DYN 1
`:"")+(r?`#define V7 1
`:"")+Aa(this.fx8)+(this.fx8&&this.hdr&&!this.off7.has("cell8")?`#define CELL8 1
`:""),l=c,h=c+ma(this.fx9&-225)+oa(n&~As),f=x=>l?x.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+l):x,u=x=>h?x.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+h):x,m=`${i}|${s}|${this.direct}|${h}`,p=this.progSets.get(m);if(this.pend&&this.pend.key!==m&&(this.pend.p.drop(),this.pend=null),!p&&e&&this.pend&&!this.pend.p.ready())return!1;const b=p||this.pend?null:{surface:[u(i0(i,s)),u(a0(i,this.direct,s)),"surface"],cache:[ga,u(t0(i)),"cache"],...s&&i===3?{shell:[u(o0),u(n0),"shell"]}:{},nano:[u(l0),u(c0),"nano"],spark:[ba,u(h0),"spark"],shard:[ba,u(f0),"shard"],bg:[We,f(xa),"bg"],bgFar:[u(u0),u(xa),"bg-far"],bright:[We,u(d0),"bright"],blur:[We,u(m0),"blur"],comp:[We,u(ya),"composite"]};if(b&&(this.pend={key:m,p:Kn(t,b)}),!p&&e&&!this.pend.p.ready())return!1;if(this.built=!0,this.dynBuilt=o,this.v7Built=this.v7,this.v7Shader=r,this.fx8Built=this.fx8,this.fx9Built=this.fx9&-225,this.fx10Built=n&~As,this.mats=si(this.style,(n&ue.pbr)!==0),this.cacheValid=!1,this.texValid=!1,p)return this.P=p,!0;if(this.progSets.size>=4){const[x,w]=this.progSets.entries().next().value;if(this.progSets.delete(x),w!==this.P)for(const R of Object.values(w))t.deleteProgram(R.prog)}const v=this.pend;return this.pend=null,this.P=v.p.finish(),this.progSets.set(m,this.P),!0}reliefMesh(e){const t=this.relief.get(e);if(t)return t;const i=this.gl,s=zr(-ne,-ne,this.gw+ne,this.gh+ne,e),o=i.createVertexArray();i.bindVertexArray(o);const n=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,n),i.bufferData(i.ARRAY_BUFFER,s.pos,i.STATIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,0,0);const r=i.createBuffer();i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,r),i.bufferData(i.ELEMENT_ARRAY_BUFFER,s.idx,i.STATIC_DRAW),i.bindVertexArray(null);const c={vao:o,count:s.idx.length,type:i.UNSIGNED_INT};return this.relief.set(e,c),c}get level(){return(this.lean10?L0:cs)[this.quality.level]}resize(e,t,i,s=0,o=0,n=0,r=0){this.view.layout(e,t,i,s,o,n,r),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.levelApplied=-1}freeT(e){if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.tex),e.depth&&t.deleteRenderbuffer(e.depth)}makeT(e,t,i){const s=this.gl,o=s.createTexture();s.bindTexture(s.TEXTURE_2D,o),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texImage2D(s.TEXTURE_2D,0,s.RGBA16F,e,t,0,s.RGBA,s.HALF_FLOAT,null);const n=s.createFramebuffer();s.bindFramebuffer(s.FRAMEBUFFER,n),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,o,0);let r=null;i&&(r=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,r),s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_COMPONENT24,e,t),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,r));const c=s.checkFramebufferStatus(s.FRAMEBUFFER)===s.FRAMEBUFFER_COMPLETE;s.bindFramebuffer(s.FRAMEBUFFER,null);const l={fb:n,tex:o,depth:r,w:e,h:t};return c?l:(this.freeT(l),null)}applyQuality(){const e=this.quality.level,t=this.v7&&!this.sub8?this.quality.scale:1,i=e+t*16+(this.sub8?64:0)+(this.lean10?128:0);if(i===this.levelApplied)return;this.levelApplied=i;const s=this.level,o=this.view,n=(s.pixelRatio===0?o.dpr:Math.min(o.dpr,s.pixelRatio))*t,r=Math.max(1,Math.round(o.cssW*n)),c=Math.max(1,Math.round(o.cssH*n));if((this.canvas.width!==r||this.canvas.height!==c)&&(this.canvas.width=r,this.canvas.height=c),this.freeT(this.scene),this.freeT(this.sceneB),this.sceneB=null,this.histSub[0]=0,this.bloomA.forEach(h=>this.freeT(h)),this.bloomB.forEach(h=>this.freeT(h)),this.scene=null,this.bloomA=[],this.bloomB=[],this.hdr)if(this.scene=this.makeT(r,c,!0),!this.scene)this.hdr=!1,this.direct=!0,this.buildPrograms();else for(const h of[2,4,8]){const f=this.makeT(Math.max(1,Math.round(r/h)),Math.max(1,Math.round(c/h)),!1),u=this.makeT(Math.max(1,Math.round(r/h)),Math.max(1,Math.round(c/h)),!1);f&&u&&(this.bloomA.push(f),this.bloomB.push(u))}this.v7&&this.cache!==null&&this.cachePer===s.cache&&this.useCache===(this.hdr&&this.cacheEnabled)||this.buildCache(s.cache),this.cachePer=s.cache,this.shards.cap=Math.min(this.shards.capacity,s.shards),this.sparks.cap=Math.min(this.sparks.capacity,s.sparks)}freeCache(){const e=this.cache;if(!e)return;const t=this.gl;t.deleteFramebuffer(e.fb),t.deleteTexture(e.a),t.deleteTexture(e.b),this.freeLight10(),this.cache=null}buildCache(e){const t=this.gl;this.freeCache();let i=this.hdr&&this.cacheEnabled;if(i){const s=(this.gw+ne*2)*e+1,o=(this.gh+ne*2)*e+1,n=()=>{const h=t.createTexture();return t.bindTexture(t.TEXTURE_2D,h),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,s,o,0,t.RGBA,t.HALF_FLOAT,null),h},r=n(),c=n(),l=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,l),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,r,0),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT1,t.TEXTURE_2D,c,0),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),i=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),i?this.cache={fb:l,a:r,b:c,w:s,h:o}:(t.deleteFramebuffer(l),t.deleteTexture(r),t.deleteTexture(c))}this.cacheValid=!1,i!==this.useCache&&(this.useCache=i,this.built&&this.buildPrograms())}diff7(e,t){const i=this.vs,s=this.prev7,o=this.gw,n=this.gw*this.gh,r=i.field,c=i.attr,l=i.cls,h=i.dyn,f=this.dyn6.phys,u=this.dyn6.flow,m=this.occ,p=this.tilesX,b=this.tileChg,v=this.physOn,x=this.style.id==="nano",w=this.style.id==="materials"&&(this.style.shell??0)>0;b.fill(0);let R=!1;const E=this.why7;E.field=E.cls=E.dyn=E.phys=E.occ=E.shell=E.touch=0;for(let A=0;A<n;A++){const _=A*4;let M=!1;if(r[_]!==s.field[_]||r[_+1]!==s.field[_+1]||r[_+3]!==s.field[_+3]?(M=!0,e.field=!0,E.field++):r[_+2]!==s.field[_+2]&&(e.field=!0),(l[_]!==s.cls[_]||l[_+1]!==s.cls[_+1]||l[_+2]!==s.cls[_+2]||l[_+3]!==s.cls[_+3])&&(M=!0,e.cls=!0,E.cls++),h[A*2]!==s.dyn[A*2]?(M=!0,e.dyn=!0,E.dyn++):h[A*2+1]!==s.dyn[A*2+1]&&(e.dyn=!0),!e.attr&&(c[_]!==s.attr[_]||c[_+1]!==s.attr[_+1]||c[_+2]!==s.attr[_+2]||c[_+3]!==s.attr[_+3])&&(e.attr=!0),v&&(f[_]!==s.phys[_]||f[_+1]!==s.phys[_+1]||f[_+3]!==s.phys[_+3]||u[_+3]!==s.flow[_+3]?(M=!0,e.phys=!0,E.phys++):(f[_+2]!==s.phys[_+2]||u[_]!==s.flow[_]||u[_+1]!==s.flow[_+1]||u[_+2]!==s.flow[_+2])&&(e.phys=!0)),t&&m[A]!==s.occ[A]&&(e.occ=!0,x&&(M=!0,E.occ++)),w&&l[_]>0&&(M=!0,E.shell++),M){R=!0;const D=A%o,L=A/o|0;b[(L+ne>>4)*p+(D+ne>>4)]=1}}const S=this.touch,y=this.prevTouch;if((S.s>0||y.s>0)&&(S.s!==y.s||S.x!==y.x||S.y!==y.y)){R=!0,E.touch=1;for(const A of[S,y]){const _=Math.max(0,Math.floor((A.x-Ls+ne)/St)),M=Math.min(p-1,Math.floor((A.x+Ls+ne)/St)),D=Math.max(0,Math.floor((A.y-Ls+ne)/St)),L=Math.min(this.tilesY-1,Math.floor((A.y+Ls+ne)/St));for(let N=D;N<=L;N++)for(let C=_;C<=M;C++)b[N*p+C]=1}}if(!R)return this.tileDirty.fill(0),!1;const k=this.tilesY,T=this.tileDirty;for(let A=0;A<k;A++)for(let _=0;_<p;_++){let M=0;for(let D=-1;D<=1&&!M;D++){const L=A+D;if(!(L<0||L>=k))for(let N=-1;N<=1;N++){const C=_+N;if(C>=0&&C<p&&b[L*p+C]){M=1;break}}}T[A*p+_]=M}return!0}keep7(e){const t=this.vs,i=this.prev7;i.field.set(t.field),i.attr.set(t.attr),i.cls.set(t.cls),i.dyn.set(t.dyn),this.physOn&&(i.phys.set(this.dyn6.phys),i.flow.set(this.dyn6.flow)),e&&i.occ.set(this.occ),this.prevTouch.x=this.touch.x,this.prevTouch.y=this.touch.y,this.prevTouch.s=this.touch.s}snap(){this.vs.lastTick=-1}setTouch(e,t,i){this.touch.on=i,i&&(this.touch.x=e,this.touch.y=t),this.vs.touch.on=i,i&&(this.vs.touch.x=e,this.vs.touch.y=t)}spawnEvents(e){const t=this.vs.events,i=this.style,s=this.level,o=Math.min(t.count,s.shards>500?140:60);for(let r=0;r<o;r++){const c=t.count<=o?r:Math.floor(r*t.count/o),l=t.x[c]+.5,h=t.y[c]+.5,f=t.mat[c],u=i.mats[f]?.albedo??[1,1,1],m=i.id==="materials";if(t.kind[c]===Bs){const p=e.temp[t.y[c]*e.w+t.x[c]]>.6;if(m&&f===g.CRYSTAL){for(let b=0;b<3;b++){const v=Math.random()*Math.PI*2,x=4+Math.random()*6;this.shards.spawn(l,h,1.4,Math.cos(v)*x,Math.sin(v)*x-2,4+Math.random()*5,.7+Math.random()*.7,.22+Math.random()*.2,u[0]*.8+.2,u[1]*.8+.2,u[2]*.8+.2,NaN,NaN,1)}this.sparks.spawn(l,h,1.8,0,0,0,.45,1.1,u[0],u[1],u[2],NaN,NaN,3,0)}else if(m&&f===g.REPLICATOR){const b=Math.random()*Math.PI*2,v=1.5+Math.random()*2.5;this.shards.spawn(l,h,1.2,Math.cos(b)*v,Math.sin(b)*v,2+Math.random()*2,.9+Math.random()*.7,.26+Math.random()*.18,u[0],u[1],u[2],NaN,NaN,2,.6),Math.random()<.6&&this.sparks.spawn(l,h,1.6,(Math.random()-.5)*2,(Math.random()-.5)*2,1+Math.random(),1.4+Math.random()*1.2,.18,.5,.95,.75,NaN,NaN,1,-.15)}else if(m&&f===g.MESH){for(let b=0;b<2;b++){const v=Math.random()*Math.PI*2,x=2+Math.random()*4;this.shards.spawn(l,h,1,Math.cos(v)*x,Math.sin(v)*x-1,2+Math.random()*3,.6+Math.random()*.6,.2,.5,.52,.6,NaN,NaN,3)}this.sparks.spawn(l,h,1.3,(Math.random()-.5)*4,(Math.random()-.5)*4,1.5,.6,.2,.55,.7,1,NaN,NaN,2,.1)}else{const b=f===g.REPLICATOR?1:2;for(let v=0;v<b;v++){const x=Math.random()*Math.PI*2,w=2+Math.random()*5;this.shards.spawn(l,h,1.2,Math.cos(x)*w,Math.sin(x)*w-2,3+Math.random()*5,.7+Math.random()*.8,.16+Math.random()*.18,u[0],u[1],u[2])}}p&&this.sparks.spawn(l,h,1.5,(Math.random()-.5)*6,-3-Math.random()*4,2+Math.random()*3,.5+Math.random()*.5,.35,1,.45,.12)}else if(t.kind[c]===Ei){const p=Math.random()*Math.PI*2,b=2+Math.random()*2.5,v=m?f===g.CRYSTAL?3:f===g.REPLICATOR?1:f===g.MESH?2:0:0,x=v===2?b*1.8:b;this.sparks.spawn(l+Math.cos(p)*x,h+Math.sin(p)*x,2.5,0,0,0,.32,v===2?.25:.4,u[0]*.9+.2,u[1]*.9+.2,u[2]*.9+.2,l,h,v)}}const n=this.vs.field;for(let r=0;r<24;r++){const c=Math.random()*e.n|0;if(n[c*4+2]>170&&Math.random()<.5){const l=e.params.gx,h=e.params.gy;this.sparks.spawn(c%e.w+Math.random(),(c/e.w|0)+Math.random(),1+Math.random()*2,-l*3+(Math.random()-.5)*2,-h*3-Math.random()*3-(h===0?2:0),1+Math.random()*2,.8+Math.random()*.9,.22,1,.42+Math.random()*.2,.1)}}}spawnDebris(){const e=this.dyn6.debris,t=this.style;for(let i=0;i<e.count;i++){const s=e.mat[i],o=t.mats[s]?.albedo??[1,1,1],n=Math.random()*Math.PI*2,r=1.5+Math.random()*3;s===g.CRYSTAL?this.shards.spawn(e.x[i],e.y[i],1.6,Math.cos(n)*r,Math.sin(n)*r,3+Math.random()*4,.6+Math.random()*.6,.18+Math.random()*.14,o[0]*.8+.2,o[1]*.8+.2,o[2]*.8+.2,NaN,NaN,1):this.shards.spawn(e.x[i],e.y[i],1.4,Math.cos(n)*r,Math.sin(n)*r,2+Math.random()*3,.5+Math.random()*.5,.16,.5,.52,.6,NaN,NaN,3)}}packInstances(e){const t=this.vs,i=t.presence,s=t.visMat,o=this.gw,n=e.n,r=this.kindCount,c=this.style.id==="materials";r.fill(0);for(let p=0;p<n;p++){const b=s[p];if(b===0||i[p]<.02||c&&b!==g.MESH)continue;const v=Ma[b];if(!(v<0)&&(r[v]++,b===g.MESH)){const w=p%o+1<o?e.type[p+1]:0,R=p+o<n?e.type[p+o]:0;(w===g.MESH||w===g.WALL)&&r[5]++,(R===g.MESH||R===g.WALL)&&r[5]++}}let l=0;for(let p=0;p<6;p++)this.kindOff[p]=l,l+=r[p];const h=this.kindOff.slice(),f=this.instF32,u=this.instU8,m=(p,b,v,x,w,R,E)=>{const S=h[p]++;f[S*5]=b,f[S*5+1]=v,f[S*5+2]=x,f[S*5+3]=w;const y=S*20+16;u[y]=E,u[y+1]=e.energy[R],u[y+2]=e.gene[R],u[y+3]=Math.min(255,e.temp[R]*255)|0};for(let p=0;p<n;p++){const b=s[p];if(b===0||i[p]<.02||c&&b!==g.MESH)continue;const v=Ma[b];if(v<0)continue;const x=p%o,w=p/o|0;if(m(v,x,w,i[p],F0(p),p,b),b===g.MESH){const R=x+1<o?e.type[p+1]:0,E=p+o<n?e.type[p+o]:0;(R===g.MESH||R===g.WALL)&&m(5,x,w,i[p],0,p,b),(E===g.MESH||E===g.WALL)&&m(5,x,w,i[p],-Math.PI/2,p,b)}}return l}organicRows(){const e=this.vs.cls,t=this.gw;let i=!1,s=-1,o=-1;for(let n=0;n<e.length;n+=4){const r=e[n];if(r>0){const c=(n>>2)/t|0;s<0&&(s=c),o=c,r>40&&(i=!0)}}return i?[s,o]:null}bindCommon(e){const t=this.gl,i=e.u,s=this.style,o=this.level;if(t.useProgram(e.prog),t.uniformMatrix4fv(i.u_viewProj,!1,this.view.viewProj),t.uniform2f(i.u_grid,this.gw,this.gh),t.uniform1f(i.u_maxDepth,s.maxDepth),t.uniform4fv(i.u_iso,s.iso),t.uniform4f(i.u_touch,this.touch.x,this.touch.y,this.touch.s,3.5),t.uniform1f(i.u_time,this.time),t.uniform3fv(i.u_eye,this.view.eye),t.uniform3fv(i.u_lightDir,s.light.dir),t.uniform3fv(i.u_lightCol,s.light.color),this.fx8){if(this.setFx8(i),i.u_env8&&this.env8Tex){const r=Ra(s.light.dir);t.uniformMatrix3fv(i.u_key8,!1,r.key),t.uniformMatrix3fv(i.u_rim8,!1,r.rim),t.activeTexture(t.TEXTURE9),t.bindTexture(t.TEXTURE_CUBE_MAP,this.env8Tex),t.uniform1i(i.u_env8,9)}this.fx9&z.skyEnv&&this.setSky9(i),i.u_bounce8&&this.bnc8Tex&&(t.activeTexture(t.TEXTURE10),t.bindTexture(t.TEXTURE_2D,this.bnc8Tex),t.uniform1i(i.u_bounce8,10)),i.u_cell8&&(this.cell8Tex||this.bakeCell8(),t.activeTexture(t.TEXTURE11),t.bindTexture(t.TEXTURE_2D,this.cell8Tex),t.uniform1i(i.u_cell8,11))}if(this.fx10Built&&(this.setFx10(i),i.u_hist10&&(t.uniformMatrix4fv(i.u_prevVP10,!1,this.histVP),t.uniform4fv(i.u_histSub10,this.histSub),t.activeTexture(t.TEXTURE13),t.bindTexture(t.TEXTURE_2D,this.sceneB?this.sceneB.tex:this.texField),t.uniform1i(i.u_hist10,13)),i.u_cacheC&&this.light10)){t.activeTexture(t.TEXTURE12),t.bindTexture(t.TEXTURE_2D,this.light10.c),t.uniform1i(i.u_cacheC,12);const r=.5/o.cache,c=.5/this.light10.per,l=this.gw+ne*2,h=this.gh+ne*2;t.uniform4f(i.u_uvC10,(l+2*r)/(l+2*c),(h+2*r)/(h+2*c),(c-r)/(l+2*c),(c-r)/(h+2*c))}t.uniform1f(i.u_detail,o.detail),t.uniform1i(i.u_shadowSteps,o.shadowSteps),t.uniform4fv(i.u_mA,this.mats.A),t.uniform4fv(i.u_mB,this.mats.B),t.uniform3fv(i.u_mE,this.mats.E),t.uniform4fv(i.u_plate,s.plate),t.uniform1i(i.u_direct,this.direct?1:0),t.uniform1f(i.u_heatView,this.heatView?1:0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.texField),t.uniform1i(i.u_field,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.texAttr),t.uniform1i(i.u_attr,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.texOcc),t.uniform1i(i.u_occ,2),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.texCls),t.uniform1i(i.u_cls,3),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,this.texDyn),t.uniform1i(i.u_dyn,4),i.u_phys&&(t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,this.texPhys),t.uniform1i(i.u_phys,7)),i.u_flow&&(t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,this.texFlow),t.uniform1i(i.u_flow,8)),i.u_grain10&&(this.grain10Tex||this.makeGrain10(),t.activeTexture(t.TEXTURE15),t.bindTexture(t.TEXTURE_2D,this.grain10Tex),t.uniform1i(i.u_grain10,15)),i.u_noise10&&(this.noise10Tex||this.makeNoise10(),t.activeTexture(t.TEXTURE14),t.bindTexture(t.TEXTURE_2D,this.noise10Tex),t.uniform1i(i.u_noise10,14)),t.uniform1f(i.u_wave,s.wave??0),t.uniform1f(i.u_shell,s.shell??0);const n=.5/o.cache;t.uniform4f(i.u_cacheRect,-ne-n,-ne-n,this.gw+ne+n,this.gh+ne+n),this.cache&&i.u_cacheA&&(t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,this.cache.a),t.uniform1i(i.u_cacheA,5),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,this.cache.b),t.uniform1i(i.u_cacheB,6))}draw(e,t,i){const s=this.gl;if(this.lost||s.isContextLost())return;const o=performance.now();this.gpuT?.frameStart(),this.dbgUpBytes=0,this.dbgPhysUp=!1;let n=this.mark("pre",o);this.applyQuality();const r=this.level,c=Math.min(Math.max(i,0),100)/1e3;this.time=(this.time+c)%3600,this.touch.s+=((this.touch.on?1:0)-this.touch.s)*(1-Math.exp(-c*14));const l=this.vs.update(e,Math.min(i,100));l?(this.shards.clear(),this.sparks.clear()):this.spawnEvents(e),this.quality.fine!==this.v7&&(this.quality.fine=this.v7,this.quality.scaleIdx=0),this.quality.v8=this.v7&&this.fx8!==0&&!this.off7.has("ng8"),this.quality.steady!==this.lean10&&(this.quality.steady=this.lean10,this.quality.scaleIdx=0,this.quality.shed=0,this.quality.newScene("",performance.now()),this.scale10=this.quality.scale,this.lean10&&(this.ebrOn=!1)),this.quality.rays10=(this.fx10On&Ke)!==0;{const B=this.quality.scale,$=c*.25;this.scale10=l||this.quality.forceScale!==void 0||this.syncBuild?B:this.scale10<B?Math.min(B,this.scale10+$):Math.max(B,this.scale10-$)}this.quality.v10=!this.lean10&&this.v7&&(this.fx10On&Pr)!==0&&!this.off7.has("shed10"),this.fx10On&&this.easeShed10(c);const h=this.built&&!this.syncBuild;if(!this.built||this.physOn!==this.dynBuilt||this.v7!==this.v7Built||(this.v7&&!this.off7.has("shader"))!==this.v7Shader||this.fx8!==this.fx8Built||(this.fx9&-225)!==this.fx9Built?this.buildPrograms():(this.fx10On&~As)!==this.fx10Built?this.buildPrograms(h):this.pend&&(this.pend.p.drop(),this.pend=null),(this.fx9&(z.sky|z.terrain))===(z.sky|z.terrain)&&this.bakeTerrain9(),this.fx8&Ne.env&&this.bakeEnv8(),this.fx10On&ue.pbr&&this.bakeSh10(),this.fx9&z.sky&&this.bakeSky9(),this.physOn){const B=performance.now();this.dyn6.update(e,this.vs,Math.min(i,100),l,this.vs.touch),this.spawnDebris(),this.dyn6.idle&&this.physZero||(s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,this.texPhys),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.dyn6.phys),s.bindTexture(s.TEXTURE_2D,this.texFlow),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.dyn6.flow),this.physZero=this.dyn6.idle,this.dbgPhysUp=!0),this.physMs=this.physMs*.9+(performance.now()-B)*.1}const f=this.vs.presence,u=this.style.id==="nano"||this.style.id==="materials";if(this.style.id==="nano")for(let B=0;B<this.occ.length;B++)this.occ[B]=f[B]*255|0;else if(u){const B=this.vs.visMat;for(let $=0;$<this.occ.length;$++)this.occ[$]=B[$]===g.MESH?f[$]*255|0:0}const m=u,p={field:!0,attr:!0,cls:!0,dyn:!0,phys:!0,occ:!0};let b=!0,v=!0;this.v7&&(this.texValid&&this.cacheValid&&!l&&(p.field=p.attr=p.cls=p.dyn=p.phys=p.occ=!1,v=this.diff7(p,m),b=!1,this.ebrPlan(i),v=this.b2aPlan(v)||v),(!this.cacheValid||l)&&(b=!0,v=!0),l&&(this.ebrOn=!1,this.ebrBusyRun=0,this.ebrCalmRun=0),(!this.texValid||l)&&(p.field=p.attr=p.cls=p.dyn=p.occ=!0),this.off7.has("tiles")&&(b=!0,v=!0),this.skip.has("cache")&&this.cacheValid&&!l&&(b=!1,v=!1),this.off7.has("uploads")&&(p.field=p.attr=p.cls=p.dyn=p.phys=p.occ=!0)),s.activeTexture(s.TEXTURE0);let x=0;if(p.field){if(s.bindTexture(s.TEXTURE_2D,this.texField),this.fieldHalf){const B=this.vs.field,$=this.fieldF;for(let H=0;H<B.length;H++)$[H]=B[H]*(1/255);s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.FLOAT,this.fieldF)}else s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.field);s.generateMipmap(s.TEXTURE_2D)}else x++;p.attr?(s.bindTexture(s.TEXTURE_2D,this.texAttr),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.attr)):x++,p.cls?(s.bindTexture(s.TEXTURE_2D,this.texCls),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RGBA,s.UNSIGNED_BYTE,this.vs.cls),s.generateMipmap(s.TEXTURE_2D)):x++,p.dyn?(s.bindTexture(s.TEXTURE_2D,this.texDyn),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RG,s.FLOAT,this.vs.dyn)):x++,m&&(p.occ?(s.bindTexture(s.TEXTURE_2D,this.texOcc),s.texSubImage2D(s.TEXTURE_2D,0,0,0,this.gw,this.gh,s.RED,s.UNSIGNED_BYTE,this.occ),s.generateMipmap(s.TEXTURE_2D)):x++),this.uploadsSkipped=x,(p.field||p.cls)&&(this.bnc8Dirty=!0);{const B=this.gw*this.gh;let $=0;p.field&&($+=B*(this.fieldHalf?16:4)),p.attr&&($+=B*4),p.cls&&($+=B*4),p.dyn&&($+=B*8),m&&p.occ&&($+=B),this.dbgPhysUp&&($+=B*8),this.dbgUpBytes=$}this.v7&&(this.keep7(m),this.texValid=!0);let w=0;m&&(w=this.packInstances(e),s.bindBuffer(s.ARRAY_BUFFER,this.instBuf),s.bufferSubData(s.ARRAY_BUFFER,0,this.instU8,0,w*20),this.dbgUpBytes+=w*20),this.instCount=w,this.shards.step(c,e.params.gx,e.params.gy,14,1.2),this.sparks.step(c,e.params.gx,e.params.gy,2,1.8),e.ext?.fluid&&!this.water11&&(this.water11=new S0(s,this.gw,this.gh,es));const R=!!e.ext?.fluid&&this.water11.prepare(e),E=this.shards.pack(!1),S=this.sparks.pack(!0);this.uploadMs=performance.now()-o,n=this.mark("upload",n);let y=0;const k=this.view;k.update();const T=k.viewM,A=[T[0],T[4],T[8]],_=[T[1],T[5],T[9]],M=this.v7&&!this.off7.has("b1");if(this.cache&&this.useCache){const B=this.cache,$=(this.fx10On&ia)!==0;$?this.ensureLight10():this.light10Valid=!1,s.bindFramebuffer(s.FRAMEBUFFER,B.fb),s.viewport(0,0,B.w,B.h),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.activeTexture(s.TEXTURE5),s.bindTexture(s.TEXTURE_2D,null),s.activeTexture(s.TEXTURE6),s.bindTexture(s.TEXTURE_2D,null);const H=this.P.cache;this.why7.full=!this.v7||b?1:0,this.why7.tiles=0;const X=[];if(this.light10Share=0,!this.v7||b)this.b2aCarry.fill(0),this.why7.b2a=0,M&&s.clear(s.COLOR_BUFFER_BIT),s.useProgram(H.prog),this.bindCommon(H),s.bindVertexArray(this.quad),s.drawArrays(s.TRIANGLE_STRIP,0,4),y++,this.cacheShare=this.cacheShare*.9+.1;else if(v){s.useProgram(H.prog),this.bindCommon(H),s.bindVertexArray(this.quad),s.enable(s.SCISSOR_TEST);const Q=r.cache,ee=this.tilesX,Y=this.tilesY,j=this.tileDirty,W=(te,I,se)=>te>=se?I:te*St*Q;let K=0;for(let te=0;te<Y;te++){let I=0;for(;I<ee;){if(!j[te*ee+I]){I++;continue}let se=I;for(;se+1<ee&&j[te*ee+se+1];)se++;let oe=te;const ae=me=>{for(let ce=I;ce<=se;ce++)if(!j[me*ee+ce])return!1;return(I===0||!j[me*ee+I-1])&&(se===ee-1||!j[me*ee+se+1])};for(;oe+1<Y&&ae(oe+1);)oe++;const ve=W(I,B.w,ee),_e=W(se+1,B.w,ee),de=W(te,B.h,Y),ye=W(oe+1,B.h,Y);s.scissor(ve,de,_e-ve,ye-de),$&&X.push(ve,de,_e-ve,ye-de),s.drawArrays(s.TRIANGLE_STRIP,0,4),y++;for(let me=te;me<=oe;me++)for(let ce=I;ce<=se;ce++)j[me*ee+ce]=0,K++;I=se+1}}s.disable(s.SCISSOR_TEST),this.cacheShare=this.cacheShare*.9+K/(ee*Y)*.1,this.why7.tiles=K}else this.cacheShare*=.9;if($&&this.light10){const Q=!this.v7||b;(Q||!this.light10Valid||X.length)&&(y+=this.drawLight10(Q?null:X))}this.cacheValid=!0,n=this.mark("cache",n)}this.fx8&Ne.bounce&&!this.shed8&&(this.bnc8Dirty||this.bake8Always||!this.bnc8Tex||this.bncLean!==this.lean10)&&(this.bakeBounce8(),y++,n=this.mark("bake8",n));const D=(this.fx10On&aa)!==0&&this.scene!==null;if(D){if(this.sceneB||(this.sceneB=this.makeT(this.scene.w,this.scene.h,!0),this.histSub[0]=0),this.sceneB){const B=this.scene;this.scene=this.sceneB,this.sceneB=B}}else this.sceneB&&(this.freeT(this.sceneB),this.sceneB=null,this.histSub[0]=0);if(this.histOn=D&&this.sceneB!==null,this.fx10On&ue.taa){let B=0;const $=this.histVP,H=this.view.viewProj;for(let X=0;X<16;X++)B=Math.max(B,Math.abs($[X]-H[X]));this.move10=B>1e-5?1:this.move10>.1?this.move10*.6:0}else this.move10=0;l&&(this.histSub[0]=0);const L=this.scene;s.bindFramebuffer(s.FRAMEBUFFER,L?L.fb:null);const N=this.v7?this.quality.scale:1,C=L&&this.lean10&&this.sub8?this.scale10:L&&this.sub8?this.ebrOn?Math.min(N,this.ebrScale):N:L&&this.ebrOn?Math.min(1,this.ebrScale/N):1,q=L?Math.max(1,Math.round(L.w*C)):this.canvas.width,V=L?Math.max(1,Math.round(L.h*C)):this.canvas.height;this.sceneFrac=C,this.why7.ebr=C<1?1:0,s.viewport(0,0,q,V),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.depthMask(!0),s.clear(M?s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT:s.DEPTH_BUFFER_BIT);let O=y,P=0;const ie=this.v7,G=this.forceDensity!==void 0&&this.fx8!==0?this.forceDensity:r.density;this.meshPer8=G;const Z=this.reliefMesh(G),J=this.lean10&&this.dockTop>0&&!this.off7.has("dock10")?Math.max(0,Math.floor((k.cssH-this.dockTop-14)/k.cssH*V)):0,le=J>0?Math.max(0,Math.ceil((k.cssH-this.dockEnd+8)/k.cssH*V)):0,Ce=B=>{const $=B?this.P.bgFar:this.P.bg;s.useProgram($.prog),s.uniform1i($.u.u_style,ra[this.style.id]),s.uniform1i($.u.u_direct,this.direct?1:0),this.fx8&&this.setFx8($.u),B&&this.fx9&z.sky&&this.sky9Tex&&(this.ter9Detail=!(this.ebrOn&&!this.off7.has("shed9")),this.setSky9($.u),s.uniformMatrix4fv($.u.u_inv9,!1,k.inv),s.uniform3fv($.u.u_eye9,k.eye),s.activeTexture(s.TEXTURE12),s.bindTexture(s.TEXTURE_CUBE_MAP,this.sky9Tex),s.uniform1i($.u.u_sky9,12)),s.bindVertexArray(this.quad),B&&J>0&&this.fx9&z.sky&&this.sky9Tex?(s.enable(s.SCISSOR_TEST),s.scissor(0,J,q,V-J),s.drawArrays(s.TRIANGLE_STRIP,0,4),le>0&&(s.scissor(0,0,q,le),s.drawArrays(s.TRIANGLE_STRIP,0,4),O++),this.ter9Detail=!1,this.setSky9($.u),s.scissor(0,le,q,Math.max(0,J-le)),s.drawArrays(s.TRIANGLE_STRIP,0,4),s.disable(s.SCISSOR_TEST),this.ter9Detail=!0,O++):s.drawArrays(s.TRIANGLE_STRIP,0,4),O++},pe=()=>{if(!(m&&w>0)||this.skip.has("micro"))return;const B=this.P.nano;this.bindCommon(B);for(let $=0;$<6;$++){const H=this.kindCount[$];if(!H)continue;const Q=this.style.id==="materials"&&($===2||$===5)&&(r.detail<1||H>2500)?$===2?6:7:$,ee=this.fx8!==0&&!this.off7.has("hull8"),Y=(ee?this.micro8:this.micro)[Q];ie&&(ee?Or:ha)[Q]&&!this.off7.has("cull")&&!this.off7.has("cull"+Q)?s.enable(s.CULL_FACE):s.disable(s.CULL_FACE),s.bindVertexArray(Y.vao),s.bindBuffer(s.ARRAY_BUFFER,this.instBuf);const j=this.kindOff[$]*20;s.vertexAttribPointer(2,4,s.FLOAT,!1,20,j),s.vertexAttribPointer(3,4,s.UNSIGNED_BYTE,!0,20,j+16),s.uniform1i(B.u.u_kind,$),s.uniform1f(B.u.u_zBase,this.style.id==="materials"?.55:0),s.uniform1i(B.u.u_v5,this.style.id==="materials"?1:0),s.drawElementsInstanced(s.TRIANGLES,Y.count,s.UNSIGNED_SHORT,0,H),O++,P+=Y.count/3*H}s.disable(s.CULL_FACE)},Ue=()=>{this.bindCommon(this.P.surface),s.bindVertexArray(Z.vao),this.skip.has("surface")||s.drawElements(s.TRIANGLES,Z.count,Z.type,0),O++,P+=Z.count/3},Me=()=>{if(this.veg9Count=0,this.fx9&z.veg&&this.fx9&z.terrain&&this.fx9&z.sky&&this.ground9Tex&&this.s9[4]>0&&!this.skip.has("veg")){const B=this.lean10;(B?!this.veg10Prog:!this.veg9Prog)&&(B?this.veg10Prog=xe(s,wa,g0,"veg10"):this.veg9Prog=xe(s,wa,go,"veg9"));const $=B?this.veg10Prog:this.veg9Prog,H=$.u,X=_a[this.landscape]??_a[0],Q=7e3,ee=Ss.groundY,Y=k.inv,j=k.eye;let W=1/0,K=-1/0,te=1/0,I=-1/0;for(const[fe,we]of[[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]]){const Re=bs=>{const js=Y[3]*fe+Y[7]*we+Y[11]*bs+Y[15];return[(Y[0]*fe+Y[4]*we+Y[8]*bs+Y[12])/js,(Y[1]*fe+Y[5]*we+Y[9]*bs+Y[13])/js,(Y[2]*fe+Y[6]*we+Y[10]*bs+Y[14])/js]},De=Re(-1),Be=Re(1),Je=Be[0]-De[0],At=Be[1]-De[1],vt=Be[2]-De[2];let Ie=At<-1e-6?(ee-j[1])/At:1/0;const ct=Math.hypot(Je,vt)||1;Ie*ct<Q||(Ie=Q/ct);const ts=j[0]+Je*Ie,ss=j[2]+vt*Ie;W=Math.min(W,ts),K=Math.max(K,ts),te=Math.min(te,ss),I=Math.max(I,ss)}I+=X.height*2.5;const se=this.ebrOn&&!this.off7.has("shed9"),oe=se?3e3:6e3;let ae=22;const ve=Math.max(1,(K-W)*(I-te));ve/(ae*ae)>oe&&(ae=Math.sqrt(ve/oe)),B&&ae>22&&(ae=22*Math.pow(1.25,Math.ceil(Math.log(ae/22)/Math.log(1.25))));const _e=Math.floor(W/ae)*ae,de=Math.floor(te/ae)*ae,ye=Math.max(1,Math.ceil((K-_e)/ae)),me=Math.max(1,Math.ceil((I-de)/ae)),ce=ye*me;this.veg9Count=ce,s.useProgram($.prog),this.setSky9(H),s.uniformMatrix4fv(H.u_viewProj,!1,k.viewProj),s.uniform3fv(H.u_eye,k.eye),s.uniform3fv(H.u_camR,A),s.uniform4f(H.u_grid9,_e,de,ae,ye),s.uniform4f(H.u_veg9,this.time,this.s9[3],Math.min(1,this.s9[4]),Q),s.uniform4f(H.u_vegA9,X.grass[0],X.grass[1],X.grass[2],X.rocks),s.uniform4f(H.u_vegB9,X.tip[0],X.tip[1],X.tip[2],X.alt_),s.uniform4f(H.u_vegC9,X.alt[0],X.alt[1],X.alt[2],X.height),s.uniform4f(H.u_vegD9,X.rock[0],X.rock[1],X.rock[2],X.density),s.uniform2f(H.u_vegE9,X.maxH,X.maxSlope),s.uniform2f(H.u_vegF9,this.fx9&z.shadows&&!se?1:0,this.fx9&z.detail?1:0);{const fe=k.viewProj;let we=1/0,Re=1/0,De=-1/0,Be=-1/0;for(const[vt,Ie]of[[0,0],[this.gw,0],[0,-this.gh],[this.gw,-this.gh]]){const ct=fe[3]*vt+fe[7]*Ie+fe[11]*hs+fe[15],ts=(fe[0]*vt+fe[4]*Ie+fe[8]*hs+fe[12])/ct,ss=(fe[1]*vt+fe[5]*Ie+fe[9]*hs+fe[13])/ct;we=Math.min(we,ts),De=Math.max(De,ts),Re=Math.min(Re,ss),Be=Math.max(Be,ss)}const Je=(De-we)*.02,At=(Be-Re)*.02;s.uniform4f(H.u_occ9,we+Je,Re+At,De-Je,Be-At)}s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),s.depthMask(!0),s.disable(s.BLEND),s.bindVertexArray(this.quad),J>0&&(s.enable(s.SCISSOR_TEST),le>0&&(s.scissor(0,0,q,le),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,ce),O++,P+=ce*2),s.scissor(0,J,q,V-J)),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,ce),J>0&&s.disable(s.SCISSOR_TEST),O++,P+=ce*2}};!ie||this.off7.has("order")?(Ce(!1),s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),Ue(),n=this.mark("surface",n),pe()):(s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),pe(),n=this.mark("micro",n),s.depthFunc(s.LESS),Ue(),this.off7.has("veg9late")||Me(),s.depthFunc(s.LEQUAL),s.depthMask(!1),Ce(!0),s.depthMask(!0),n=this.mark("surface",n));const Ve=this.P.shell,re=Ve&&r.detail>0&&(this.style.shell??0)>0?this.organicRows():null;if(Ve&&re&&!this.skip.has("shell")){if(this.bindCommon(Ve),s.bindVertexArray(Z.vao),s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.depthMask(!1),!ie||this.off7.has("shellrows"))s.drawElements(s.TRIANGLES,Z.count,Z.type,0);else{const B=G,$=(this.gw+ne*2)*B,H=(this.gh+ne*2)*B,X=Math.max(0,Math.floor((re[0]-10+ne)*B)),Q=Math.min(H,Math.ceil((re[1]+11+ne)*B));Q>X&&s.drawElements(s.TRIANGLES,(Q-X)*$*6,Z.type,X*$*6*4)}s.depthMask(!0),s.disable(s.BLEND),O++,P+=Z.count/3}if(ie?n=this.mark("shell",n):n=this.mark("micro",n),R&&!this.skip.has("water")&&(O+=this.water11.draw({viewProj:k.viewProj,eye:k.eye,lightDir:this.style.light.dir,lightCol:this.style.light.color,time:this.time,direct:this.direct,env:this.fx8&Ne.env?this.env8Tex:null,quad:this.quad}),n=this.mark("water",n)),E+S>0&&!this.skip.has("particles")){s.bindVertexArray(this.partVao),s.bindBuffer(s.ARRAY_BUFFER,this.partBuf);const B=($,H,X)=>{s.bufferSubData(s.ARRAY_BUFFER,0,$.out,0,H*Xt),s.useProgram(X.prog),s.uniformMatrix4fv(X.u.u_viewProj,!1,k.viewProj),s.uniform3fv(X.u.u_camR,A),s.uniform3fv(X.u.u_camU,_),s.uniform3fv(X.u.u_eye,k.eye),s.uniform3fv(X.u.u_lightDir,this.style.light.dir),s.uniform3fv(X.u.u_lightCol,this.style.light.color),s.uniform1i(X.u.u_direct,this.direct?1:0),this.fx8&&this.setFx8(X.u),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,H),O++,P+=H*2};E&&(s.enable(s.BLEND),s.blendFunc(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA),B(this.shards,E,this.P.shard)),S&&(s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE),s.depthMask(!1),B(this.sparks,S,this.P.spark),s.depthMask(!0)),s.disable(s.BLEND)}if((!ie||this.off7.has("order")||this.off7.has("veg9late"))&&Me(),this.fx9&(z.rain|z.snow)&&this.s9[2]>0&&!this.skip.has("weather")){this.wx9Prog||(this.wx9Prog=xe(s,p0,v0,"weather9"));const B=this.wx9Prog,$=B.u,H=(this.fx9&z.snow)!==0,X=this.ebrOn&&!this.off7.has("shed9"),Q=Math.round((H?900:1400)*Math.min(1,this.s9[2])*(X?.5:1));if(this.wx9Count=Q,Q>0){s.useProgram(B.prog),s.uniformMatrix4fv($.u_viewProj,!1,k.viewProj),s.uniform3fv($.u_eye,k.eye),s.uniform3fv($.u_camR,A),s.uniform3fv($.u_camU,_),s.uniform3f($.u_camF,-T[2],-T[6],-T[10]);const ee=Math.tan(k.fovy/2),Y=Math.hypot(k.eye[0]-k.camera.cx,k.eye[1]+k.camera.cy,k.eye[2]-1.2);s.uniform4f($.u_frus,ee*(k.cssW/k.cssH),ee,Y*.15,Y*3),s.uniform4f($.u_wx9,this.time,H?1:0,this.s9[3],2*ee/k.cssH);const j=ut[this.skyLook]??ut[0],W=this.style.light.color,K=H?[.9,.2,.05]:[.5,.06,0];s.uniform3f($.u_wxCol9,j.horizon[0]*K[0]+W[0]*K[1]+K[2],j.horizon[1]*K[0]+W[1]*K[1]+K[2],j.horizon[2]*K[0]+W[2]*K[1]+K[2]),s.uniform1f($.u_wxAmt9,Math.min(1,this.s9[2])),s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),s.depthMask(!1),s.enable(s.BLEND),H?s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA):s.blendFunc(s.ONE,s.ONE),s.bindVertexArray(this.quad),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,Q),s.depthMask(!0),s.disable(s.BLEND),O++,P+=Q*2}}else this.wx9Count=0;if(s.disable(s.DEPTH_TEST),n=this.mark("particles",n),L&&M&&L.depth&&s.invalidateFramebuffer(s.FRAMEBUFFER,[s.DEPTH_ATTACHMENT]),L){const B=r.bloom&&this.bloomA.length===3&&!this.skip.has("bloom");if(s.bindVertexArray(this.quad),B){const ee=(I,se,oe,ae)=>{s.bindFramebuffer(s.FRAMEBUFFER,oe.fb),s.viewport(0,0,oe.w,oe.h),M&&s.clear(s.COLOR_BUFFER_BIT),s.useProgram(I.prog),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,se),s.uniform1i(I.u.u_src,0),ae(I.u),s.drawArrays(s.TRIANGLE_STRIP,0,4),O++},[Y,j,W]=this.bloomA,[,K,te]=this.bloomB;ee(this.P.bright,L.tex,Y,I=>{s.uniform2f(I.u_texel,.5/L.w,.5/L.h),s.uniform4f(I.u_sub,q/L.w,V/L.h,(q-.5)/L.w,(V-.5)/L.h)}),ee(this.P.blur,Y.tex,j,I=>s.uniform2f(I.u_dir,1/Y.w,0)),ee(this.P.blur,j.tex,K,I=>s.uniform2f(I.u_dir,1/j.w,0)),ee(this.P.blur,K.tex,j,I=>s.uniform2f(I.u_dir,0,1/j.h)),ee(this.P.blur,j.tex,W,I=>s.uniform2f(I.u_dir,1/j.w,0)),ee(this.P.blur,W.tex,te,I=>s.uniform2f(I.u_dir,0,1/W.h)),ee(this.P.blur,te.tex,W,I=>s.uniform2f(I.u_dir,2/W.w,0)),ee(this.P.blur,W.tex,te,I=>s.uniform2f(I.u_dir,0,2/W.h))}const $=this.fx10On,H=($&ue.vol)!==0&&this.drawAir10(L.w,L.h);H?O++:this.airT&&!($&ue.vol)&&(this.freeT(this.airT),this.airT=null);const X=($&ue.p3)!==0;this.p3Now!==X&&(this.p3Now=X,s.drawingBufferColorSpace=X?"display-p3":"srgb"),s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,this.canvas.width,this.canvas.height),M&&(s.depthMask(!0),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT));const Q=this.compFor(H?$:$&-65);if(s.useProgram(Q.prog),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,L.tex),s.uniform1i(Q.u.u_scene,0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,B?this.bloomA[1].tex:L.tex),s.uniform1i(Q.u.u_bloom1,1),s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,B?this.bloomB[2].tex:L.tex),s.uniform1i(Q.u.u_bloom2,2),s.uniform1f(Q.u.u_bloom,B?this.style.bloom:0),s.uniform1f(Q.u.u_exposure,this.style.exposure),s.uniform4f(Q.u.u_sub,q/L.w,V/L.h,(q-.5)/L.w,(V-.5)/L.h),this.fx8&&this.setFx8(Q.u),Q!==this.P.comp&&(this.setFx10(Q.u),Q.u.u_texel10&&s.uniform2f(Q.u.u_texel10,1/L.w,1/L.h),Q.u.u_air10&&this.airT&&(s.activeTexture(s.TEXTURE3),s.bindTexture(s.TEXTURE_2D,this.airT.tex),s.uniform1i(Q.u.u_air10,3),Q.u.u_airPx10&&s.uniform2f(Q.u.u_airPx10,1/this.airT.w,1/this.airT.h))),this.fx8&Ne.haze){const ee=this.style.light.dir,Y=400,j=k.viewProj,W=this.gw/2+ee[0]*Y,K=-this.gh/2+ee[1]*Y,te=ee[2]*Y,I=j[0]*W+j[4]*K+j[8]*te+j[12],se=j[1]*W+j[5]*K+j[9]*te+j[13],oe=j[3]*W+j[7]*K+j[11]*te+j[15];oe>.001?s.uniform3f(Q.u.u_sun,I/oe*.5+.5,se/oe*.5+.5,1):s.uniform3f(Q.u.u_sun,.5,1.5,.5)}s.drawArrays(s.TRIANGLE_STRIP,0,4),M&&s.invalidateFramebuffer(s.FRAMEBUFFER,[s.DEPTH]),O++}this.histOn&&L&&(this.histVP.set(k.viewProj),this.histSub[0]=q/L.w,this.histSub[1]=V/L.h,this.histSub[2]=1/L.w,this.histSub[3]=1/L.h),s.bindVertexArray(null),n=this.mark("post",n),this.gpuT?.frameEnd(),this.drawCalls=O,this.tris=Math.round(P),this.frameMs=performance.now()-o}ebrPlan(e){const t=this.tileDirty,i=t.length;let s=0;for(let c=0;c<i;c++)s+=t[c];const o=this.v7&&!this.off7.has("ebr")&&!this.lean10,n=o&&!this.why7.touch&&s>=i*ka;n&&(this.ebrBusyN++,e>=25&&e<=250&&(this.ebrMisses.push(this.ebrBusyN),this.ebrMisses.length>3&&this.ebrMisses.shift(),this.ebrMisses.length===3&&this.ebrBusyN-this.ebrMisses[0]<120&&(this.ebrArmed=!0)));const r=this.ebrArmed||this.off7.has("ebrarm");n&&r?(this.ebrBusyRun++,this.ebrCalmRun=0):n||(this.ebrCalmRun++,this.ebrBusyRun=0),!this.ebrOn&&r&&this.ebrBusyRun>=this.ebrIn?this.ebrOn=!0:this.ebrOn&&this.ebrCalmRun>=this.ebrOut&&(this.ebrOn=!1),o||(this.ebrOn=!1)}get ebrMissCount(){return this.ebrMisses.length}b2aPlan(e){const t=this.tileDirty,i=this.b2aCarry,s=t.length;let o=!1;for(let l=0;l<s;l++)i[l]&&(t[l]=1,o=!0);if(!e&&!o)return!1;this.b2aParity^=1;let n=0;for(let l=0;l<s;l++)n+=t[l];const r=this.v7&&!this.off7.has("b2a")&&!this.why7.touch&&n>=s*ka;this.why7.b2a=r?1:0;const c=this.tilesX;for(let l=0;l<s;l++){const h=r&&t[l]===1&&((l/c|0)&1)===this.b2aParity;i[l]=h?1:0,h&&(t[l]=0)}return!0}invalidate7(){this.cacheValid=!1,this.texValid=!1}bakeEnv8(){const e=this.gl,t=this.style,i=(this.fx9&z.skyEnv)!==0,s=i&&(this.fx9&z.terrain)!==0,o=`${t.light.dir.join()}|${t.light.color.join()}|${this.s8[0]}`+(i?`|sky${this.skyLook}|${this.s9[0]}|st${this.storm9().toFixed(2)}|cl${this.fx9&z.clouds?this.s9[5].toFixed(2):0}`:"")+(s?`|ter${this.s9[1]}|${this.fx9&z.ground}|L${this.landscape}|V${this.view.vista}`:"");if(o===this.env8Key&&this.env8Tex)return;const n=i?ma(z.sky|z.skyEnv|(s?z.terrain|this.fx9&z.ground:0)):"";let r=this.env8Progs.get(n);r||(r=xe(e,We,n?va.replace(`precision highp sampler2D;
`,`precision highp sampler2D;
`+n):va,"env8-bake"),this.env8Progs.set(n,r)),this.env8Prog=r,this.env8Tex||(this.env8Tex=e.createTexture(),e.bindTexture(e.TEXTURE_CUBE_MAP,this.env8Tex),e.texStorage2D(e.TEXTURE_CUBE_MAP,6,e.RGBA8,128,128),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.env8Fb=e.createFramebuffer()),this.env8Key=o;const c=this.env8Prog,l=c.u,h=Ra(t.light.dir);e.useProgram(c.prog),e.uniform3fv(l.u_lightCol,t.light.color),e.uniformMatrix3fv(l.u_key8,!1,h.key),e.uniformMatrix3fv(l.u_rim8,!1,h.rim),this.setFx8(l),i&&this.setSky9(l),e.bindFramebuffer(e.FRAMEBUFFER,this.env8Fb),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.bindVertexArray(this.quad);for(let f=0;f<6;f++){const u=128>>f;e.viewport(0,0,u,u),e.uniform1f(l.u_size,u),e.uniform1f(l.u_rough,f/5*(f/5));for(let m=0;m<6;m++)e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+m,this.env8Tex,f),e.uniform1i(l.u_face,m),e.drawArrays(e.TRIANGLE_STRIP,0,4)}e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null)}bakeSh10(){if(this.sh10Key===this.env8Key&&this.sh10Key)return;this.sh10Key=this.env8Key;const e=this.gl,t=16,i=this.env8Prog,s=i.u,o=e.createTexture(),n=e.createFramebuffer();e.activeTexture(e.TEXTURE15),e.bindTexture(e.TEXTURE_2D,o),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,t,t),e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o,0),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.useProgram(i.prog),e.uniform3f(s.u_lightCol,0,0,0),e.viewport(0,0,t,t),e.uniform1f(s.u_size,t),e.uniform1f(s.u_rough,.5),e.bindVertexArray(this.quad);const r=[];for(let c=0;c<6;c++){e.uniform1i(s.u_face,c),e.drawArrays(e.TRIANGLE_STRIP,0,4);const l=new Uint8Array(t*t*4);e.readPixels(0,0,t,t,e.RGBA,e.UNSIGNED_BYTE,l),r.push(l)}e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,null),e.deleteFramebuffer(n),e.deleteTexture(o),this.sh10.set(Nr(r,t)),this.sh10Bakes++}bakeSky9(){const e=this.gl,t=this.style,i=(this.fx9&z.terrain)!==0,s=`${t.light.dir.join()}|${t.light.color.join()}|${this.skyLook}|st${this.storm9().toFixed(2)}|cl${this.fx9&z.clouds?this.s9[5].toFixed(2):0}`+(i?`|ter${this.s9[1]}|${this.fx9&z.ground}|L${this.landscape}|V${this.view.vista}`:"");if(s===this.sky9Key&&this.sky9Tex)return;const o=i?`#define V9_TERRAIN 1
`+(this.fx9&z.ground?`#define V9_GROUND 1
`:""):"";let n=this.sky9Progs.get(o);n||(n=xe(e,We,o?pa.replace(`precision highp float;
`,`precision highp float;
`+o):pa,"sky9-bake"),this.sky9Progs.set(o,n)),this.sky9Prog=n,this.sky9Tex||(this.sky9Tex=e.createTexture(),e.bindTexture(e.TEXTURE_CUBE_MAP,this.sky9Tex),e.texStorage2D(e.TEXTURE_CUBE_MAP,1,e.RGBA8,128,128),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.sky9Fb=e.createFramebuffer()),this.sky9Key=s;const r=this.sky9Prog,c=r.u;e.useProgram(r.prog),this.setSky9(c),e.bindFramebuffer(e.FRAMEBUFFER,this.sky9Fb),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.bindVertexArray(this.quad),e.viewport(0,0,128,128),e.uniform1f(c.u_size,128);for(let l=0;l<6;l++)e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+l,this.sky9Tex,0),e.uniform1i(c.u_face,l),e.drawArrays(e.TRIANGLE_STRIP,0,4);e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),this.sky9Bakes++}bakeTerrain9(){const e=Et[this.landscape]?this.landscape:0;if(this.ridge9Tex&&this.ground9Tex&&this.ter9Kind===e)return;const t=this.gl;this.ridge9Tex&&t.deleteTexture(this.ridge9Tex),this.ground9Tex&&t.deleteTexture(this.ground9Tex),this.ter9Kind=e;const i=xe(t,We,jr(e),"terrain9-bake"),s=t.createFramebuffer(),o=(n,r,c,l,h,f)=>{const u=t.createTexture();return t.bindTexture(t.TEXTURE_2D,u),t.texStorage2D(t.TEXTURE_2D,c,f,n,r),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,c>1?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,l),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,h),u};this.ridge9Tex=o(di,2,1,t.REPEAT,t.CLAMP_TO_EDGE,t.RGBA16F),t.texSubImage2D(t.TEXTURE_2D,0,0,0,di,2,t.RGBA,t.FLOAT,_0(e)),this.ground9Tex=o(512,512,10,t.REPEAT,t.REPEAT,t.RGBA8),t.useProgram(i.prog),t.bindFramebuffer(t.FRAMEBUFFER,s),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.bindVertexArray(this.quad),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.ground9Tex,0),t.viewport(0,0,512,512),t.uniform2f(i.u.u_size,512,512),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.bindVertexArray(null),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,this.ground9Tex),t.generateMipmap(t.TEXTURE_2D),t.deleteFramebuffer(s),t.deleteProgram(i.prog),this.ter9Bakes++}makeGrain10(){const e=this.gl,t=64,i=8,s=t*i,o=new Float32Array(s*s*4),n=l=>l-Math.floor(l),r=new Float32Array(t*t),c=new Float32Array(t*t);for(let l=0;l<t;l++)for(let h=0;h<t;h++)r[l*t+h]=n(Math.sin(h*127.1+l*311.7)*43758.5453),c[l*t+h]=n(Math.sin(h*269.5+l*183.3)*43758.5453);for(let l=0;l<s;l++)for(let h=0;h<s;h++){const f=(h+.5)/i,u=(l+.5)/i,m=Math.floor(f),p=Math.floor(u),b=f-m,v=u-p;let x=9,w=1,R=0,E=0;for(let T=-1;T<=1;T++)for(let A=-1;A<=1;A++){const _=(p+T+t)%t*t+(m+A+t)%t,M=r[_],D=A+M*.72+.14-b,L=T+c[_]*.72+.14-v,N=.42+.16*M,C=(D*D+L*L)/(N*N);C<x&&(x=C,w=N,R=D,E=L)}const S=Math.sqrt(Math.max(0,1-x)),y=x<1?1.27/(w*w*Math.max(S,.18)):0,k=(l*s+h)*4;o[k]=S,o[k+1]=R*y,o[k+2]=E*y,o[k+3]=w}this.grain10Tex=e.createTexture(),e.activeTexture(e.TEXTURE15),e.bindTexture(e.TEXTURE_2D,this.grain10Tex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,s,s,0,e.RGBA,e.FLOAT,o),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.REPEAT)}makeNoise10(){const e=this.gl,t=256,i=new Uint8Array(t*t),s=o=>o-Math.floor(o);for(let o=0;o<t;o++)for(let n=0;n<t;n++){let r=s(n*.1031),c=s(o*.1031),l=r;const h=r*(c+33.33)+c*(l+33.33)+l*(r+33.33);r+=h,c+=h,l+=h,i[o*t+n]=Math.round(s((r+c)*l)*255)}this.noise10Tex=e.createTexture(),e.activeTexture(e.TEXTURE14),e.bindTexture(e.TEXTURE_2D,this.noise10Tex),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texStorage2D(e.TEXTURE_2D,1,e.R8,t,t),e.texSubImage2D(e.TEXTURE_2D,0,0,0,t,t,e.RED,e.UNSIGNED_BYTE,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.REPEAT)}bakeBounce8(){const e=this.gl,t=this.lean10,i=t?2:this.bnc8Res;t!==this.bncLean&&(this.bnc8Tex&&(e.deleteTexture(this.bnc8Tex),e.deleteFramebuffer(this.bnc8Fb),this.bnc8Tex=null,this.bnc8Fb=null),this.bncLean=t),(t?!this.bnc10Prog:!this.bnc8Prog)&&(t?this.bnc10Prog=xe(e,We,Zr,"bounce10-bake"):this.bnc8Prog=xe(e,We,po,"bounce8-bake")),this.bnc8Tex||(this.bnc8Tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.bnc8Tex),e.texStorage2D(e.TEXTURE_2D,1,this.hdr?e.RGBA16F:e.RGBA8,this.gw*i,this.gh*i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.bnc8Fb=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.bnc8Fb),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.bnc8Tex,0));const s=t?this.bnc10Prog:this.bnc8Prog,o=s.u;e.useProgram(s.prog),e.bindFramebuffer(e.FRAMEBUFFER,this.bnc8Fb),e.viewport(0,0,this.gw*i,this.gh*i),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.uniform2f(o.u_grid,this.gw*i,this.gh*i),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.texField),e.uniform1i(o.u_field,0),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,this.texCls),e.uniform1i(o.u_cls,3),t&&(e.uniform2f(o.u_cells,this.gw,this.gh),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.texAttr),e.uniform1i(o.u_attr,1)),e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),this.bnc8Dirty=!1,this.bnc8Bakes++}bakeCell8(){const e=this.gl,t=Math.ceil((this.gw+ne*2)*.62)+34,i=Math.ceil((this.gh+ne*2)*.62)+34,s=xe(e,We,Jr,"cell8-bake"),o=!!e.getExtension("EXT_color_buffer_float");this.cell8Tex=e.createTexture(),e.activeTexture(e.TEXTURE11),e.bindTexture(e.TEXTURE_2D,this.cell8Tex),e.texStorage2D(e.TEXTURE_2D,1,o?e.RG32F:e.RG16F,t,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST);const n=e.createFramebuffer(),r=e.getParameter(e.FRAMEBUFFER_BINDING),c=e.getParameter(e.VIEWPORT),l=e.getParameter(e.CURRENT_PROGRAM);e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.cell8Tex,0),e.useProgram(s.prog),e.viewport(0,0,t,i);const h=e.isEnabled(e.BLEND),f=e.isEnabled(e.DEPTH_TEST),u=e.isEnabled(e.SCISSOR_TEST);e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST);const m=e.getParameter(e.VERTEX_ARRAY_BINDING);e.bindVertexArray(this.quad),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindVertexArray(m),h&&e.enable(e.BLEND),f&&e.enable(e.DEPTH_TEST),u&&e.enable(e.SCISSOR_TEST),e.bindFramebuffer(e.FRAMEBUFFER,r),e.viewport(c[0],c[1],c[2],c[3]),e.useProgram(l),e.deleteFramebuffer(n),e.deleteProgram(s.prog),this.cell8Bakes++}readCache(){const e=this.cache;if(!e||!this.useCache)return null;const t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,e.fb);const i=[];for(const s of[t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]){t.readBuffer(s);const o=new Float32Array(e.w*e.h*4);t.readPixels(0,0,e.w,e.h,t.RGBA,t.FLOAT,o),i.push(o)}return t.readBuffer(t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.FRAMEBUFFER,null),i}readFrame(){const e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null);const t=new Uint8Array(this.canvas.width*this.canvas.height*4);return e.readPixels(0,0,this.canvas.width,this.canvas.height,e.RGBA,e.UNSIGNED_BYTE,t),t}stats(){return{renderer:"engine",engine:this.v7?"v7":"v6",fx8:this.fx8,shed8:this.shed8,v7:this.v7,cacheShare:+this.cacheShare.toFixed(3),uploadsSkipped:this.uploadsSkipped,dynamics:this.physOn,physMs:+this.physMs.toFixed(2),style:this.style.id,quality:this.level.name,qualityMode:this.quality.mode,qualityScale:this.v7?this.quality.scale:1,thermalHold:this.quality.thermal,buffer:[this.canvas.width,this.canvas.height],hdr:this.hdr,draws:this.drawCalls,triangles:this.tris,instances:this.instCount,shards:this.shards.count,sparks:this.sparks.count,cpuMs:Math.round(this.frameMs*100)/100,uploadMs:Math.round(this.uploadMs*100)/100,restores:this.restores,lost:this.lost,qualityChanges:this.quality.changes.slice(-5)}}dispose(){this.onLost=null,this.onRestored=null,this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}class bo{constructor(e,t){d(this,"ext");d(this,"open",null);d(this,"frame",[]);d(this,"pending",[]);d(this,"free",[]);d(this,"ms",{});d(this,"total",0);d(this,"frames",0);d(this,"disjoint",0);d(this,"winSum",0);d(this,"winN",0);this.gl=e,this.ext=t}resetWindow(){this.winSum=0,this.winN=0}static create(e){const t=e.getExtension("EXT_disjoint_timer_query_webgl2");return t?new bo(e,t):null}q(){return this.free.pop()??this.gl.createQuery()}frameStart(){this.poll(),this.frame=[],this.begin("pre")}begin(e){if(this.pending.length>6){this.open=null;return}const t=this.q();this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT,t),this.open={name:e,q:t}}lap(e){this.open&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.frame.push({name:e,q:this.open.q}),this.begin("next"))}frameEnd(){this.open&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.frame.push({name:"tail",q:this.open.q}),this.open=null),this.frame.length&&this.pending.push(this.frame),this.frame=[]}poll(){const e=this.gl;for(;this.pending.length;){const t=this.pending[0];if(!e.getQueryParameter(t[t.length-1].q,e.QUERY_RESULT_AVAILABLE))break;this.pending.shift();const i=e.getParameter(this.ext.GPU_DISJOINT_EXT);i&&this.disjoint++;const s={};let o=0;for(const{name:n,q:r}of t){const c=e.getQueryParameter(r,e.QUERY_RESULT);this.free.push(r),!i&&(s[n]=(s[n]??0)+c/1e6,o+=c/1e6)}if(!i){for(const n of Object.keys(s))this.ms[n]=(this.ms[n]??s[n])*.9+s[n]*.1;this.total=this.frames?this.total*.9+o*.1:o,this.frames++,this.winSum+=o,this.winN++}}}}function D0(a,e){if(!a.length)return NaN;const t=[...a].sort((s,o)=>s-o),i=Math.min(t.length-1,Math.max(0,Math.ceil(e*t.length)-1));return t[i]}const P0="morph-v11",N0="morph",Dt="saves";function U0(){return new Promise((a,e)=>{const t=indexedDB.open(P0,1);t.onupgradeneeded=()=>{t.result.objectStoreNames.contains(Dt)||t.result.createObjectStore(Dt,{keyPath:"id"})},t.onsuccess=()=>a(t.result),t.onerror=()=>e(t.error??new Error("IndexedDB unavailable"))})}async function Ws(a,e){const t=await U0();try{return await new Promise((i,s)=>{const o=t.transaction(Dt,a),n=e(o.objectStore(Dt));o.oncomplete=()=>i(n.result),o.onerror=()=>s(o.error??new Error("Storage error")),o.onabort=()=>s(o.error??new Error("Storage aborted (quota?)"))})}finally{t.close()}}const mi=a=>Ws("readwrite",e=>e.put(a)).then(()=>{}),B0=a=>Ws("readonly",e=>e.get(a)),I0=a=>Ws("readwrite",e=>e.delete(a)).then(()=>{});async function xo(){return(await Ws("readonly",e=>e.getAll())??[]).map(({bytes:e,...t})=>({...t,size:e.byteLength})).sort((e,t)=>t.createdAt.localeCompare(e.createdAt))}async function z0(){const a=await new Promise(e=>{const t=indexedDB.open(N0);t.onupgradeneeded=()=>t.transaction?.abort(),t.onsuccess=()=>e(t.result),t.onerror=()=>e(null)});if(!a)return 0;try{if(!a.objectStoreNames.contains(Dt))return 0;const e=await new Promise((s,o)=>{const n=a.transaction(Dt,"readonly").objectStore(Dt).getAll();n.onsuccess=()=>s(n.result),n.onerror=()=>o(n.error??new Error("Storage error"))}),t=new Set((await xo()).map(s=>s.id));let i=0;for(const s of e){const o=s.id==="autosave"?"older-autosave":s.id;t.has(o)||(await mi({...s,id:o,name:s.id==="autosave"?"Older autosave":s.name}),i++)}return i}finally{a.close()}}async function q0(){try{return await navigator.storage?.persist?.()??!1}catch{return!1}}const je=a=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`,ht={zoomOut:je('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6"/>'),expand:je('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),collapse:je('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),draw:je('<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16l-1 4z"/>'),erase:je('<path d="M7 21h10M5 15l7-7 6 6-5 5H9z"/><path d="M12 8l3-3 6 6-3 3"/>'),cut:je('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>'),heat:je('<path d="M12 22a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-3-2 2-3 4-3 7a6 6 0 0 0 6 6z"/>'),cool:je('<path d="M12 2v20M4.9 6l14.2 12M19.1 6L4.9 18M9 4l3 2 3-2M9 20l3-2 3 2"/>'),push:je('<path d="M5 12h14M13 6l6 6-6 6"/>'),play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l13-7.5z"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',step:je('<path d="M6 5v14l9-7zM18 5v14"/>'),reset:je('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),menu:je('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>')},ni=1e3/60,Sa=16,V0=3e3,O0=2e4,pt=typeof location<"u"&&/^\/morph\/(index\.html)?$/.test(location.pathname)?"morph.main.":typeof location<"u"&&/^\/morph\/v9\//.test(location.pathname)?"morph.v9p.":typeof location<"u"&&/^\/morph\/v10\//.test(location.pathname)?"morph.v10p.":typeof location<"u"&&/^\/morph\/v11\//.test(location.pathname)?"morph.v11p.":"morph.",La=pt+"v8.sustain",Fa=pt+"v8.touch",Ca=20;function Da(a,e){const t=c=>c>0?c.toFixed(1):"n/a",i=[...new Set(a.cells.map(c=>c.name))],s=a.cells.reduce((c,l)=>Math.max(c,l.round),0),o=a.done?"completed":a.stopped?`stopped early by the Stop button after ${a.cells.length} scene-minutes`:`did not finish: the page stopped after ${a.cells.length} of ${a.rounds*Math.max(i.length,6)} scene-minutes (last saved ${a.saved.slice(11,16)} UTC)`,n=[`MORPH v${a.v} sustained run ${a.started.slice(0,16).replace("T"," ")} UTC: ${o}`,`Device: ${a.ua.replace(/^Mozilla\/5\.0 /,"").slice(0,110)}`,`v8 effects ${a.fx}${a.fx9!==void 0?`, v9 environment ${a.fx9}`:""}, surface mesh ${a.mesh}; Auto quality as in normal use, running the whole time; sim 1x; each scene ${Math.round(a.perSceneMs/1e3)} s per round, ${a.rounds} rounds${e!==void 0?` (${e.toFixed(1)} min in all)`:""}`,`Screen kept awake: ${a.wake}; graphics context lost: ${a.lost} time(s)${a.cells.some(c=>c.hidden)?"; the page was hidden during at least one scene (marked *)":""}`,"Per cell: fps (p95 frame ms, CPU ms per frame) and the quality Auto held at the end of that minute; + marks a sustained-load hold:",`Scene               ${Array.from({length:s},(c,l)=>`round ${l+1}`.padEnd(28)).join("| ")}`];for(const c of i)n.push(`${c.padEnd(19)} ${Array.from({length:s},(l,h)=>{const f=a.cells.find(u=>u.name===c&&u.round===h+1);return(f?`${t(f.fps)} (${Math.round(f.p95)}, ${t(f.work)}) ${f.level}${f.hold?"+":""}${f.hidden?"*":""}`:"-").padEnd(28)}).join("| ")}`);const r=c=>{const l=a.cells.filter(h=>h.round===c&&!h.hidden);return l.length?l.reduce((h,f)=>h+f.fps,0)/l.length:0};if(n.push(`Average fps by round: ${Array.from({length:s},(c,l)=>`${l+1}: ${t(r(l+1))}`).join(", ")}`),s>=2){const c=r(1),l=r(s);c>0&&l>0&&n.push(`Last round against the first: ${l>=c?"+":""}${((l-c)/c*100).toFixed(1)}% fps; Auto steps in all: ${a.cells.reduce((h,f)=>h+f.steps,0)}`)}return n.join(`
`)}const Pa=30,qt=[.25,.5,1,2,4],H0=[g.FEED,g.CRYSTAL,g.MESH,g.REPLICATOR,g.WALL,g.HEATER],$0={[g.FEED]:"radial-gradient(circle at 35% 30%, #d9b27a, #8a6438)",[g.CRYSTAL]:"linear-gradient(135deg, #e8fbff 0%, #6fdcff 45%, #2a6f9c 100%)",[g.MESH]:"linear-gradient(160deg, #f2eeff 0%, #a497d8 40%, #4b3f82 100%)",[g.REPLICATOR]:`radial-gradient(circle at 40% 40%, #fff 0 12%, rgb(${so(2).map(a=>a|0).join(",")}) 30%, #12331f 100%)`,[g.WALL]:"linear-gradient(160deg, #5c6478, #2a3040)",[g.HEATER]:"radial-gradient(circle at 50% 50%, #fff3c0 0 10%, #ff9a30 35%, #ff2d55 100%)"},G0=[{id:"water",name:"Water",rel:1,sw:"radial-gradient(circle at 35% 30%, #d8f1ff 0 12%, #4aa3e8 40%, #174a86 100%)"},{id:"oil",name:"Oil",rel:3,sw:"radial-gradient(circle at 35% 30%, #ffe9b0 0 12%, #dc9a2c 45%, #7a430c 100%)"},{id:"ice",name:"Ice",rel:6,sw:"linear-gradient(135deg, #ffffff 0%, #cfe9f7 45%, #86b4d2 100%)"},{id:"steam",name:"Steam",rel:6,sw:"radial-gradient(circle at 50% 55%, #eef2f7 0 20%, #98a4b5 70%, #5a6473 100%)"}].filter(a=>a.rel<=_i),X0=2500,Y0=2,Na="morph.v7.renderer",Ua="morph.quality",Ba="morph.v7.dynamics",yo=pt+"v8.fx",Ia=pt+"v8.mesh",dt=[{bit:Ne.env,idx:0,name:"Studio lighting",max:150,def:100},{bit:Ne.tone,idx:1,name:"Tone and colour",max:100,def:100},{bit:Ne.bloom,idx:2,name:"Soft bloom",max:200,def:100},{bit:Ne.plate,idx:3,name:"Mirror plate",max:100,def:70},{bit:Ne.fire,idx:4,name:"Crystal flashes",max:200,def:100},{bit:Ne.gem,idx:5,name:"Crystal optics",max:150,def:100},{bit:Ne.mat,idx:6,name:"Material models",max:150,def:100},{bit:Ne.bounce,idx:7,name:"Bounce light",max:200,def:100}],pi=dt.reduce((a,e)=>a|e.bit,0),_o=pt+"v9.fx",qs=z.sky|z.skyEnv|z.terrain|z.ground|z.veg|z.clouds|z.shadows|z.detail,Ns=z.rain|z.snow,Fs={fx:qs,s:1,t:1,look:1,land:0,wi:.6,ww:.3,vw:0,g:1,c:.35,sh:1};function W0(){try{const a=JSON.parse(nt(_o)??"null");if(a&&typeof a.fx=="number"){const e=(a.t===void 0?z.terrain|z.ground:0)|(a.g===void 0?z.veg:0)|(a.c===void 0?z.clouds:0)|(a.sh===void 0?z.shadows|z.detail:0),t=(i,s)=>typeof i=="number"&&isFinite(i)?Math.min(1,Math.max(0,i)):s;return{fx:(a.fx|e)&(qs|Ns),s:Math.min(1.5,Math.max(0,Number(a.s)||0)),t:a.t===void 0?1:Math.min(1,Math.max(0,Number(a.t)||0)),look:ut[a.look]?a.look:0,land:Et[a.land]?a.land:0,wi:t(a.wi,Fs.wi),ww:t(a.ww,Fs.ww),vw:a.vw===1?1:0,g:t(a.g,1),c:t(a.c,Fs.c),sh:1}}}catch{}return{...Fs}}const wo=pt+"v10.fx2",za=pt+"v10.pace",qa=pt+"v10.auto";function j0(){const a={fx:Is,s:ui.slice()};try{const e=JSON.parse(nt(pt+"v10.fx")??"null");e&&Array.isArray(e.s)&&(a.s=a.s.map((t,i)=>Number.isFinite(Number(e.s[i]))?Math.min(2,Math.max(0,Number(e.s[i]))):t)),e&&e.fx===0&&(a.fx=0)}catch{}try{const e=JSON.parse(nt(wo)??"null");if(e&&typeof e.fx=="number"&&Array.isArray(e.s)){const t=Number(e.k)||0;for(const i of Gt)i.idx!==void 0&&t&i.bit&&(a.s[i.idx]=Math.min((i.max??100)/100,Math.max(0,Number(e.s[i.idx])||0)));return{fx:e.fx===0&&t?0:(e.fx|Is&~t)&fs,s:a.s}}}catch{}return a}function K0(){const a={fx:pi,s:dt.map(e=>e.def/100)};try{const e=JSON.parse(nt(yo)??"null");if(e&&typeof e.fx=="number"&&Array.isArray(e.s)&&e.s.length>=4){const t=dt.map((s,o)=>o<e.s.length?Math.min(s.max/100,Math.max(0,Number(e.s[o])||0)):s.def/100),i=dt.reduce((s,o,n)=>n>=e.s.length?s|o.bit:s,0);return{fx:(e.fx|i)&pi,s:t}}}catch{}return a}function nt(a){try{return localStorage.getItem(a)}catch{return null}}function ft(a,e){try{localStorage.setItem(a,e)}catch{}}const Q0=[{id:"draw",label:"Draw"},{id:"erase",label:"Erase"},{id:"cut",label:"Cut"},{id:"heat",label:"Heat"},{id:"cool",label:"Cool"},{id:"push",label:"Push"}],F=(a,e=document)=>e.querySelector(a),be=a=>{const e=document.createElement("template");return e.innerHTML=a.trim(),e.content.firstElementChild};class Z0{constructor(e){d(this,"engine");d(this,"renderer");d(this,"quality",new jn);d(this,"rendererPref","engine");d(this,"rebuilds",0);d(this,"restoreTimer",0);d(this,"rendererNote","");d(this,"immersive",!1);d(this,"tool","draw");d(this,"mat",g.FEED);d(this,"pour",null);d(this,"brush",2);d(this,"playing",!0);d(this,"speedIdx",2);d(this,"strokeCount",0);d(this,"replay",null);d(this,"dirty",!1);d(this,"fps",0);d(this,"stepMs",0);d(this,"drawMs",0);d(this,"touchLat",[]);d(this,"inputTs",0);d(this,"drawnInputTs",0);d(this,"frameTimes",[]);d(this,"dbgIdle",!1);d(this,"dbgFrame",null);d(this,"bench",null);d(this,"acc",0);d(this,"last",0);d(this,"pointers",new Map);d(this,"touches",new Map);d(this,"gesture",null);d(this,"gestureLock",!1);d(this,"pendingStroke",null);d(this,"tt",null);d(this,"root");d(this,"toastTimer",0);d(this,"autoSaved","");d(this,"qKey","");d(this,"qTick",0);d(this,"frame",e=>{if(this.quality.capped&&this.last&&e-this.last<26){requestAnimationFrame(this.frame);return}{const h=this.engine,f=h.experimentId;(f!==this.qKey||h.world.tick<this.qTick)&&(this.qKey=f,this.quality.newScene(f,e)),this.qTick=h.world.tick}const t=this.last?Math.min(e-this.last,250):ni;if(this.last=e,this.drawnInputTs&&(this.touchLat.push(e-this.drawnInputTs),this.touchLat.length>300&&this.touchLat.shift(),this.drawnInputTs=0),this.tt&&this.touchFrame(e),this.frameTimes.push(t),this.bench?.rec&&this.bench.rec.push(t),this.frameTimes.length>240&&this.frameTimes.shift(),this.dbgIdle){this.dbgFrame?.(t,0),requestAnimationFrame(this.frame);return}const i=performance.now();let s=0;if(this.replay)this.advanceReplay(Math.max(1,qt[this.speedIdx]*4));else if(this.playing){for(this.acc+=t*qt[this.speedIdx];this.acc>=ni&&s<Sa;)this.engine.tick(),this.acc-=ni,s++;s===Sa&&(this.acc=0),s>0&&(this.dirty=!0)}else this.engine.flush();const o=performance.now(),n=this.renderer.view.camera;n.update(t);const r=F("#zoom-reset");r.hidden===n.isZoomed&&(r.hidden=!n.isZoomed),this.quality.sample(t,e)&&this.syncMenu(),this.renderer.draw(this.replay?this.replay.world:this.engine.world,e,t),this.inputTs&&(this.drawnInputTs=this.inputTs,this.inputTs=0);const c=this.tt?.cur;c&&(c.visArmed=!0,c.matQueued&&this.engine.pending.length===0&&(c.matArmed=!0));const l=performance.now();if(this.stepMs=this.stepMs*.9+(o-i)*.1,this.drawMs=this.drawMs*.9+(l-o)*.1,this.bench?.work&&this.bench.work.push(l-i),this.dbgFrame?.(t,l-i,e,i,s),this.fps=this.fps*.95+1e3/Math.max(t,1)*.05,(this.engine.world.tick&15)===0||!this.playing){const h=this.renderer.kind==="engine"&&this.renderer.lean10,f=this.renderer.kind!=="classic";document.body.classList.contains("lean")!==h&&document.body.classList.toggle("lean",h);const u=`${this.quality.current.name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`;F("#st-a").textContent=h?u:`tick ${this.engine.world.tick}`,F("#st-b").textContent=f&&!h?`${this.fps.toFixed(0)} fps · ${u}`:`${this.fps.toFixed(0)} fps`}requestAnimationFrame(this.frame)});e.innerHTML="",this.root=e,this.engine=new $t(_t[0].id,1);const t=new URLSearchParams(location.search),i=t.get("renderer");this.rendererPref=Va(i)??Va(nt(Na))??"engine";const s=t.get("quality")??nt(Ua)??"auto";this.quality.setMode(s==="auto"||!/^[0-3]$/.test(s)?"auto":Number(s)),this.quality.pace=nt(za)==="30"?"30":"60";try{const o=JSON.parse(nt(qa)??"null");if(o&&o.v==="11.9.0-exp.1")for(const[n,r]of Object.entries(o.m??{}))Number.isInteger(r)&&this.quality.mem10.set(n,{step:r})}catch{}this.renderer=this.makeRenderer(this.rendererPref),this.buildUI(e),this.onResize(),window.addEventListener("resize",()=>this.onResize()),window.visualViewport?.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&this.autosave()}),window.addEventListener("pagehide",()=>void this.autosave()),setInterval(()=>void this.autosave(),15e3)}noteInput(e){this.inputTs||(this.inputTs=e.timeStamp||performance.now())}makeRenderer(e){const t=be('<canvas id="world" aria-label="Simulation canvas"></canvas>'),i=document.getElementById("world");i?i.replaceWith(t):this.root.prepend(t);const{w:s,h:o}=this.engine.world;let n;if(this.rendererNote="",e==="engine")try{const r=new C0(t,s,o,this.quality,"materials");r.dynamics=nt(Ba)!=="0";const c=K0();r.fx8=c.fx,r.s8.set(c.s);const l=W0();r.fx9=l.fx,r.s9[0]=l.s,r.s9[1]=l.t,r.skyLook=l.look,r.landscape=l.land,r.s9[2]=l.wi,r.s9[3]=l.ww,r.view.vista=l.vw,r.s9[4]=l.g,r.s9[5]=l.c;const h=j0();r.fx10=h.fx,r.s10.set(h.s),r.forceDensity=nt(Ia)==="fine"?void 0:1,r.prime(),r.onLost=()=>this.onGpuLost(r,"engine"),r.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},n=r}catch(r){console.warn("MORPH Engine unavailable, using Classic",r),this.rendererNote="The MORPH Engine needs WebGL 2; using Classic.";const c=be('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),n=new ws(c,s,o)}else if(e==="living")try{const r=new Rr(t,s,o,this.quality);r.onLost=()=>this.onGpuLost(r,"living"),r.onRestored=()=>{window.clearTimeout(this.restoreTimer),this.rendererNote="",this.syncMenu()},n=r}catch(r){console.warn("v3 renderer unavailable, using Classic",r),this.rendererNote="Living graphics need WebGL 2; using Classic.";const c=be('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),n=new ws(c,s,o)}else if(e==="enhanced")try{const r=new rr(t,s,o,this.quality);r.onLost=()=>{this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)},n=r}catch(r){console.warn("WebGL 2 renderer unavailable, using Classic",r),this.rendererNote="Enhanced graphics need WebGL 2; using Classic.";const c=be('<canvas id="world" aria-label="Simulation canvas"></canvas>');t.replaceWith(c),n=new ws(c,s,o)}else n=new ws(t,s,o);return this.renderer&&(n.view.camera.copyFrom(this.renderer.view.camera),n.heatView=this.renderer.heatView,this.renderer.dispose()),this.bindCanvas(n.canvas),n}onGpuLost(e,t){window.clearTimeout(this.restoreTimer),this.restoreTimer=window.setTimeout(()=>{this.renderer!==e||!e.lost||(this.rebuilds<Y0?(this.rebuilds++,this.rendererNote="",this.switchRenderer(t,!1)):(this.rendererNote="Graphics context lost; switched to Classic.",this.switchRenderer("classic",!1),this.toast(this.rendererNote,"err",4e3)))},X0)}switchRenderer(e,t=!0){this.rendererPref=e,t&&ft(Na,e),this.renderer=this.makeRenderer(e),this.onResize(),this.syncMenu()}setQuality(e){this.quality.setMode(e,performance.now()),ft(Ua,String(e)),this.syncMenu()}setImmersive(e){this.immersive=e,document.body.classList.toggle("immersive",e),this.onResize()}buildUI(e){e.append(be(`<div class="hud-top">
        <button class="pill" id="exp-btn" aria-haspopup="dialog"><span id="exp-name"></span><span class="caret">▼</span></button>
        <div class="stats" id="stats" aria-live="off"><div id="st-a">tick 0</div><div id="st-b">-- fps</div></div>
        <button class="icon-btn" id="zoom-reset" aria-label="Reset zoom" hidden>${ht.zoomOut}</button>
        <button class="icon-btn" id="immersive-btn" aria-label="Immersive view">${ht.expand}</button>
        <button class="icon-btn" id="menu-btn" aria-label="Menu">${ht.menu}</button>
      </div>`),be(`<button class="icon-btn exit-immersive" id="exit-immersive" aria-label="Show controls">${ht.collapse}</button>`),be('<div class="replay-banner" id="replay-banner">Replaying…</div>'),be('<div class="toast" id="toast" role="status"></div>'),be('<div class="bench-ov" id="bench-ov" role="status"><div><p>Benchmark running</p><p class="muted small" id="bench-msg"></p><p class="muted small">Keep the phone still and the screen on.</p><button class="btn" id="bench-stop">Stop</button></div></div>'),be('<div id="safe-probe" aria-hidden="true"></div>'),be('<div id="sat-probe" aria-hidden="true"></div>'));const t=be('<div class="dock" id="dock"></div>'),i=be('<div class="row mats" id="mats" role="toolbar" aria-label="Material"></div>');for(const n of G0)i.append(be(`<button class="chip" data-pour="${n.id}" aria-pressed="false" hidden><span class="sw" style="background:${n.sw}"></span>${n.name}</button>`));for(const n of H0)i.append(be(`<button class="chip" data-mat="${n}" aria-pressed="false"><span class="sw" style="background:${$0[n]}"></span>${Mi[n]}</button>`));const s=be('<div class="row tools" id="tools" role="toolbar" aria-label="Tools"></div>');for(const n of Q0)s.append(be(`<button class="tool" data-tool="${n.id}" aria-pressed="false">${ht[n.id]}<span>${n.label}</span></button>`));const o=be(`<div class="row transport">
      <button class="tbtn" id="reset-btn" aria-label="Reset experiment">${ht.reset}</button>
      <button class="tbtn" id="step-btn" aria-label="Single step">${ht.step}</button>
      <button class="tbtn primary" id="play-btn" aria-label="Pause"></button>
      <button class="tbtn" id="speed-btn" aria-label="Speed">1x</button>
      <button class="tbtn" id="brush-btn" aria-label="Brush size"><span class="brush-dot"></span></button>
    </div>`);t.append(i,s,o),e.append(t),e.append(be('<div class="scrim" id="scrim"></div>')),e.append(this.buildExperimentSheet(),this.buildMenuSheet(),this.buildBenchSheet()),F("#exp-btn").addEventListener("click",()=>this.openSheet("exp-sheet")),F("#menu-btn").addEventListener("click",()=>{this.refreshSlots(),this.syncMenu(),this.openSheet("menu-sheet")}),F("#scrim").addEventListener("click",()=>this.closeSheets()),F("#zoom-reset").addEventListener("click",()=>this.renderer.view.camera.reset()),F("#immersive-btn").addEventListener("click",()=>this.setImmersive(!0)),F("#exit-immersive").addEventListener("click",()=>this.setImmersive(!1)),i.addEventListener("click",n=>{const r=n.target.closest("[data-mat], [data-pour]");r&&(this.pour=r.dataset.pour??null,this.pour||(this.mat=Number(r.dataset.mat)),this.tool="draw",this.syncControls())}),s.addEventListener("click",n=>{const r=n.target.closest("[data-tool]");r&&(this.tool=r.dataset.tool,this.syncControls())}),F("#play-btn").addEventListener("click",()=>{this.playing=!this.playing,this.syncControls()}),F("#step-btn").addEventListener("click",()=>{this.replay||(this.playing=!1,this.engine.tick(),this.dirty=!0,this.syncControls())}),F("#speed-btn").addEventListener("click",()=>{this.speedIdx=(this.speedIdx+1)%qt.length,this.syncControls()}),F("#brush-btn").addEventListener("click",()=>{this.brush=this.brush%4+1,this.syncControls()}),F("#reset-btn").addEventListener("click",()=>this.loadExperiment(this.engine.experimentId,this.engine.seed)),this.syncControls()}buildExperimentSheet(){const e=be('<div class="sheet" id="exp-sheet" role="dialog" aria-label="Experiments"><div class="grab"></div><h2>Experiments</h2><div class="cards" id="exp-cards"></div></div>'),t=F("#exp-cards",e);if(_t.forEach((i,s)=>{const o=be(`<button class="card" data-exp="${i.id}"><span class="t">${s+1}. ${i.name}</span><span class="d">${i.blurb}</span></button>`);o.addEventListener("click",()=>{this.loadExperiment(i.id,1),this.closeSheets()}),t.append(o)}),Ds.length){e.append(be("<h3>Water</h3>"));const i=be('<div class="cards" id="wet-cards"></div>');for(const s of Ds){const o=be(`<button class="card" data-exp="${s.id}"><span class="t">${s.name}</span><span class="d">${s.blurb}</span></button>`);o.addEventListener("click",()=>{this.pour="water",this.tool="draw",this.loadExperiment(s.id,1),this.closeSheets()}),i.append(o)}e.append(i)}return e}buildBenchSheet(){const e=be(`<div class="sheet" id="bench-sheet" role="dialog" aria-label="Benchmark results"><div class="grab"></div>
      <h2>Benchmark</h2>
      <pre class="bench-out" id="bench-out"></pre>
      <div class="btn-row"><button class="btn accent" id="bench-copy">Copy results</button><button class="btn" id="bench-close">Close</button></div>
    </div>`);return F("#bench-copy",e).addEventListener("click",()=>{const t=F("#bench-out").textContent??"",i=()=>this.toast("Results copied","ok"),s=()=>{const o=document.createRange();o.selectNodeContents(F("#bench-out"));const n=window.getSelection();n?.removeAllRanges(),n?.addRange(o),this.toast(document.execCommand?.("copy")?"Results copied":"Select the text to copy it","")};navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(i,s):s()}),F("#bench-close",e).addEventListener("click",()=>this.closeSheets()),e}buildMenuSheet(){const e=be(`<div class="sheet" id="menu-sheet" role="dialog" aria-label="Menu"><div class="grab"></div>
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
        <button data-q="auto">Auto</button>${Yt.map((n,r)=>`<button data-q="${r}">${n.name}</button>`).join("")}
      </div>
      <p class="muted small" id="gfx-note"></p>
      <div class="row-between"><span>Frame pace <span class="muted small">for Auto and every level</span></span><div class="seg" id="pace10" style="min-width:150px"><button data-p="60">60</button><button data-p="30">Even 30</button></div></div>
      <div class="row-between"><span>Matter dynamics</span><button class="switch" id="dyn-view" role="switch" aria-checked="true" aria-label="Matter dynamics"></button></div>
      <h3>v8 rendering</h3>
      ${dt.map(n=>`<div class="row-between"><span>${n.name} <span class="muted small" id="fx8v-${n.bit}"></span></span><button class="switch" id="fx8-${n.bit}" role="switch" aria-checked="true" aria-label="${n.name}"></button></div>
      <input class="range" id="fx8s-${n.bit}" type="range" min="0" max="${n.max}" step="5" aria-label="${n.name} strength" />`).join("")}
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
      <div class="seg" id="land9" style="flex-wrap:wrap">${Et.map((n,r)=>`<button data-n="${r}">${n.name}</button>`).join("")}</div>
      <div class="row-between"><span>Weather <span class="muted small" id="wx9v"></span></span><div class="seg" id="wx9" style="min-width:180px"><button data-w="0">Off</button><button data-w="1">Rain</button><button data-w="2">Snow</button></div></div>
      <input class="range" id="wx9-amt" type="range" min="5" max="100" step="5" aria-label="Weather intensity" />
      <div class="row-between"><span>Wind <span class="muted small" id="wind9v"></span></span></div>
      <input class="range" id="wx9-wind" type="range" min="0" max="100" step="5" aria-label="Wind strength" />
      <div class="seg" id="look9">${ut.map((n,r)=>`<button data-l="${r}">${n.name}</button>`).join("")}</div>
      <h3>v10 graphics</h3>
      <div class="row-between"><span>All v10 parts <span class="muted small">off: the v9 picture</span></span><button class="switch" id="fx10-all" role="switch" aria-checked="true" aria-label="All v10 parts"></button></div>
      ${Gt.map(n=>`<div class="row-between"><span>${n.name} <span class="muted small" id="fx10v-${n.bit}">${n.note??""}</span></span><button class="switch" id="fx10-${n.bit}" role="switch" aria-checked="true" aria-label="${n.name}"></button></div>
      ${n.idx!==void 0?`<input class="range" id="fx10s-${n.bit}" type="range" min="0" max="${n.max??100}" step="5" aria-label="${n.name} strength" />`:""}`).join("")}
      <p class="muted small" id="fx10-note"></p>
      <div class="row-between"><span>Surface mesh</span><div class="seg" id="mesh8" style="min-width:150px"><button data-m="fine">Fine</button><button data-m="light">Light</button></div></div>
      <div class="row-between"><span>Heat overlay</span><button class="switch" id="heat-view" role="switch" aria-checked="false" aria-label="Heat overlay"></button></div>
      <h3>Run</h3>
      <div class="btn-row"><button class="btn" id="reseed-btn">New random seed</button><button class="btn" id="bench-btn">Benchmark</button></div>
      <div class="btn-row"><button class="btn" id="bench8-btn">Benchmark v8 effects</button></div>
      <div class="btn-row"><button class="btn" id="bench9-btn">Benchmark v9 environment</button></div>
      <div class="btn-row"><button class="btn" id="bench10-btn">Benchmark v10 rendering</button></div>
      <div class="btn-row"><button class="btn" id="bench11-btn">Benchmark water</button></div>
      <div class="btn-row"><button class="btn" id="prof8-btn">Profile v8 frame</button></div>
      <div class="btn-row"><button class="btn" id="soup8-btn">Profile Replicator Soup</button></div>
      <div class="btn-row"><button class="btn" id="sus8-btn">Sustained run (30 min)</button><button class="btn" id="sus8-last">Last sustained run</button></div>
      <div class="btn-row"><button class="btn" id="touch8-btn">Touch test</button><button class="btn" id="touch8-last">Last touch test</button></div>
      <p class="muted" id="about"></p>
      <div class="btn-row"><button class="btn" id="upd-btn">Update to latest build</button></div>
    </div>`);F("#save-btn",e).addEventListener("click",()=>void this.saveSlot()),F("#older-btn",e).addEventListener("click",()=>void z0().then(n=>{this.toast(n?`Copied ${n} save${n===1?"":"s"}`:"No older saves to copy on this device",n?"ok":""),this.refreshSlots()},n=>this.toast(`Could not copy: ${n.message}`,"err",4e3))),F("#replay-btn",e).addEventListener("click",()=>{this.closeSheets(),this.startReplay()}),F("#grav",e).addEventListener("click",n=>{const r=n.target.closest("[data-g]");if(!r)return;const[c,l]=(r.dataset.g??"0,1").split(",").map(Number);this.engine.queue({k:"param",key:"gx",value:c}),this.engine.queue({k:"param",key:"gy",value:l}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),F("#mut",e).addEventListener("change",n=>{this.engine.queue({k:"param",key:"mutation",value:Number(n.target.value)}),this.engine.flush(),this.dirty=!0,this.syncMenu()}),F("#rend",e).addEventListener("click",n=>{const r=n.target.closest("[data-r]");r&&this.switchRenderer(r.dataset.r)}),F("#qual",e).addEventListener("click",n=>{const r=n.target.closest("[data-q]");r&&this.setQuality(r.dataset.q==="auto"?"auto":Number(r.dataset.q))}),F("#pace10",e).addEventListener("click",n=>{const r=n.target.closest("[data-p]");r&&(this.quality.setPace(r.dataset.p,performance.now()),ft(za,this.quality.pace),this.syncMenu())}),F("#heat-view",e).addEventListener("click",()=>{this.renderer.heatView=!this.renderer.heatView,this.syncMenu()}),F("#dyn-view",e).addEventListener("click",()=>{const n=this.renderer;this.renderer.kind!=="engine"||n.dynamics===void 0||(n.dynamics=!n.dynamics,ft(Ba,n.dynamics?"1":"0"),this.syncMenu())}),e.querySelectorAll("#mesh8 [data-m]").forEach(n=>n.addEventListener("click",()=>{if(this.renderer.kind!=="engine")return;const r=n.dataset.m==="light";this.renderer.forceDensity=r?1:void 0,ft(Ia,r?"light":"fine"),this.syncMenu()}));const t=n=>ft(yo,JSON.stringify({fx:n.fx8,s:dt.map(r=>+n.s8[r.idx].toFixed(2))})),i=n=>ft(_o,JSON.stringify({fx:n.fx9,s:+n.s9[0].toFixed(2),t:+n.s9[1].toFixed(2),look:n.skyLook,land:n.landscape,wi:+n.s9[2].toFixed(2),ww:+n.s9[3].toFixed(2),vw:n.view.vista?1:0,g:+n.s9[4].toFixed(2),c:+n.s9[5].toFixed(2),sh:1})),s=()=>this.renderer.kind==="engine"?this.renderer:null,o=n=>ft(wo,JSON.stringify({fx:n.fx10,s:Array.from(n.s10,r=>+r.toFixed(2)),k:fs}));F("#fx10-all",e).addEventListener("click",()=>{const n=s();n&&(n.fx10=n.fx10?0:Is,o(n),this.syncMenu())});for(const n of Gt)F(`#fx10-${n.bit}`,e).addEventListener("click",()=>{const r=s();r&&(r.fx10^=n.bit,o(r),this.syncMenu())}),n.idx!==void 0&&F(`#fx10s-${n.bit}`,e).addEventListener("input",r=>{const c=s();c&&(c.s10[n.idx]=Number(r.target.value)/100,o(c),this.syncMenu())});F("#fx9-sky",e).addEventListener("click",()=>{const n=s();n&&(n.fx9=n.fx9&z.sky?n.fx9&Ns:qs|n.fx9&Ns,i(n),this.syncMenu())}),F("#v9-cl",e).addEventListener("click",()=>{const n=s();!n||!(n.fx9&z.sky)||(n.fx9^=z.clouds,i(n),this.syncMenu())}),F("#v9-cl-amt",e).addEventListener("input",n=>{const r=s();r&&(r.s9[5]=Number(n.target.value)/100,i(r),this.syncMenu())}),F("#v9-sh",e).addEventListener("click",()=>{const n=s();!n||!(n.fx9&z.terrain)||(n.fx9^=z.shadows,i(n),this.syncMenu())}),F("#v9-lod",e).addEventListener("click",()=>{const n=s();!n||!(n.fx9&z.terrain)||(n.fx9^=z.detail,i(n),this.syncMenu())}),F("#v9-veg",e).addEventListener("click",()=>{const n=s();!n||!(n.fx9&z.terrain)||(n.fx9^=z.veg,i(n),this.syncMenu())}),F("#v9-veg-amt",e).addEventListener("input",n=>{const r=s();r&&(r.s9[4]=Number(n.target.value)/100,i(r),this.syncMenu())}),F("#v9-vista",e).addEventListener("click",()=>{const n=s();n&&(n.view.vista=n.view.vista?0:1,i(n),this.syncMenu())}),e.querySelectorAll("#land9 [data-n]").forEach(n=>n.addEventListener("click",()=>{const r=s();r&&(r.landscape=Number(n.dataset.n),i(r),this.syncMenu())})),e.querySelectorAll("#wx9 [data-w]").forEach(n=>n.addEventListener("click",()=>{const r=s();if(!r)return;const c=Number(n.dataset.w);r.fx9=r.fx9&~Ns|(c===1?z.rain:c===2?z.snow:0),i(r),this.syncMenu()})),F("#wx9-amt",e).addEventListener("input",n=>{const r=s();r&&(r.s9[2]=Number(n.target.value)/100,i(r),this.syncMenu())}),F("#wx9-wind",e).addEventListener("input",n=>{const r=s();r&&(r.s9[3]=Number(n.target.value)/100,i(r),this.syncMenu())}),F("#fx9-ter",e).addEventListener("click",()=>{const n=s();!n||!(n.fx9&z.sky)||(n.fx9=n.fx9&z.terrain?n.fx9&-25:n.fx9|z.terrain|z.ground,i(n),this.syncMenu())}),F("#fx9-gnd",e).addEventListener("click",()=>{const n=s();!n||!(n.fx9&z.terrain)||(n.fx9^=z.ground,i(n),this.syncMenu())}),F("#fx9s-ter",e).addEventListener("input",n=>{const r=s();r&&(r.s9[1]=Number(n.target.value)/100,i(r),this.syncMenu())}),F("#fx9-env",e).addEventListener("click",()=>{const n=s();!n||!(n.fx9&z.sky)||(n.fx9^=z.skyEnv,i(n),this.syncMenu())}),F("#fx9s-sky",e).addEventListener("input",n=>{const r=s();r&&(r.s9[0]=Number(n.target.value)/100,i(r),this.syncMenu())}),e.querySelectorAll("#look9 [data-l]").forEach(n=>n.addEventListener("click",()=>{const r=s();r&&(r.skyLook=Number(n.dataset.l),i(r),this.syncMenu())}));for(const n of dt)F(`#fx8-${n.bit}`,e).addEventListener("click",()=>{if(this.renderer.kind!=="engine")return;const r=this.renderer;r.fx8^=n.bit,t(r),this.syncMenu()}),F(`#fx8s-${n.bit}`,e).addEventListener("input",r=>{if(this.renderer.kind!=="engine")return;const c=this.renderer;c.s8[n.idx]=Number(r.target.value)/100,t(c),this.syncMenu()});return F("#bench-btn",e).addEventListener("click",()=>void this.runBenchmark()),F("#bench8-btn",e).addEventListener("click",()=>void this.runBenchmark({effects:!0})),F("#bench9-btn",e).addEventListener("click",()=>void this.runBenchmark({env9:!0})),F("#bench10-btn",e).addEventListener("click",()=>void this.runBenchmark({v10:!0})),F("#bench11-btn",e).addEventListener("click",()=>void this.runBenchmark({profile:!0,wet11:!0,settle:1e3,measure:5e3})),F("#upd-btn",e).addEventListener("click",()=>void this.updateBuild()),F("#prof8-btn",e).addEventListener("click",()=>void this.runBenchmark({profile:!0,settle:1e3,measure:4e3})),F("#soup8-btn",e).addEventListener("click",()=>void this.runBenchmark({profile:!0,soup:!0,scenes:["replicator-soup"],settle:1e3,measure:6e3})),F("#sus8-btn",e).addEventListener("click",()=>void this.runSustained()),F("#sus8-last",e).addEventListener("click",()=>this.showLastSustained()),F("#touch8-btn",e).addEventListener("click",()=>this.startTouchTest()),F("#touch8-last",e).addEventListener("click",()=>this.showLastTouch()),F("#reseed-btn",e).addEventListener("click",()=>{this.loadExperiment(this.engine.experimentId,Date.now()%1e6+2),this.closeSheets()}),e}openSheet(e){this.closeSheets(),F("#scrim").classList.add("open"),F("#"+e).classList.add("open")}closeSheets(){F("#scrim").classList.remove("open"),document.querySelectorAll(".sheet.open").forEach(e=>e.classList.remove("open"))}get wet(){return!!this.engine.world.ext?.fluid}syncControls(){document.querySelectorAll("[data-tool]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.tool===this.tool)));const e=this.wet;document.querySelectorAll("[data-mat]").forEach(n=>n.setAttribute("aria-pressed",String(this.tool==="draw"&&!(e&&this.pour)&&Number(n.dataset.mat)===this.mat))),document.querySelectorAll("[data-pour]").forEach(n=>{n.hidden===e&&(n.hidden=!e,F("#mats").scrollLeft=0),n.setAttribute("aria-pressed",String(this.tool==="draw"&&e&&n.dataset.pour===this.pour))});const t=F("#play-btn");t.innerHTML=this.playing?`${ht.pause}<span>Pause</span>`:`${ht.play}<span>Play</span>`,t.setAttribute("aria-label",this.playing?"Pause":"Play"),t.classList.toggle("paused",!this.playing),F("#speed-btn").textContent=`${qt[this.speedIdx]}x`;const i=F(".brush-dot"),s=4+this.brush*4;i.style.width=i.style.height=`${s}px`,F("#brush-btn").setAttribute("aria-label",`Brush size ${this.brush}`);const o=ot(this.engine.experimentId);F("#exp-name").textContent=o.name,document.querySelectorAll("[data-exp]").forEach(n=>n.setAttribute("aria-current",String(n.dataset.exp===o.id)))}syncMenu(){const e=this.engine.world.params;document.querySelectorAll("#grav [data-g]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.g===`${e.gx},${e.gy}`))),F("#mut").value=String(e.mutation),F("#mut-val").textContent=`(${(e.mutation/10).toFixed(1)}%)`,F("#heat-view").setAttribute("aria-checked",String(this.renderer.heatView));const t=this.renderer.kind,i=F("#dyn-view");i.setAttribute("aria-checked",String(t==="engine"&&this.renderer.dynamics)),i.disabled=t!=="engine";{const r=t==="engine"&&this.renderer.forceDensity===1;document.querySelectorAll("#mesh8 [data-m]").forEach(c=>{c.setAttribute("aria-pressed",String(c.dataset.m==="light"===r)),c.disabled=t!=="engine"})}for(const r of dt){const c=t==="engine"?this.renderer:null,l=!!c&&(c.fx8&r.bit)!==0,h=F(`#fx8-${r.bit}`);h.setAttribute("aria-checked",String(l)),h.disabled=!c;const f=F(`#fx8s-${r.bit}`),u=c?Math.round(c.s8[r.idx]*100):r.def;f.value=String(u),f.disabled=!l,F(`#fx8v-${r.bit}`).textContent=l?`${u}%`:"off"}{const r=t==="engine"?this.renderer:null,c=!!r&&(r.fx9&z.sky)!==0,l=F("#fx9-sky");l.setAttribute("aria-checked",String(c)),l.disabled=!r;const h=F("#fx9-env");h.setAttribute("aria-checked",String(c&&(r.fx9&z.skyEnv)!==0)),h.disabled=!c;const f=F("#fx9s-sky"),u=r?Math.round(r.s9[0]*100):100;f.value=String(u),f.disabled=!c,F("#fx9v-sky").textContent=c?`${u}%`:"off";const m=c&&(r.fx9&z.terrain)!==0,p=F("#fx9-ter");p.setAttribute("aria-checked",String(m)),p.disabled=!c;const b=F("#fx9-gnd");b.setAttribute("aria-checked",String(m&&(r.fx9&z.ground)!==0)),b.disabled=!m;const v=F("#fx9s-ter"),x=r?Math.round(r.s9[1]*100):100;v.value=String(x),v.disabled=!m,F("#fx9v-ter").textContent=m?`${x}%`:"off";const w=c&&(r.fx9&z.clouds)!==0,R=F("#v9-cl");R.setAttribute("aria-checked",String(w)),R.disabled=!c;const E=F("#v9-cl-amt"),S=r?Math.round(r.s9[5]*100):35;E.value=String(S),E.disabled=!w,F("#cl9v").textContent=w?`${S}%`:"off";const y=m&&(r.fx9&z.veg)!==0,k=F("#v9-veg");k.setAttribute("aria-checked",String(y)),k.disabled=!m;const T=F("#v9-veg-amt"),A=r?Math.round(r.s9[4]*100):100;T.value=String(A),T.disabled=!y,F("#veg9v").textContent=y?`${A}%`:"off";const _=F("#v9-sh");_.setAttribute("aria-checked",String(m&&(r.fx9&z.shadows)!==0)),_.disabled=!m;const M=F("#v9-lod");M.setAttribute("aria-checked",String(m&&(r.fx9&z.detail)!==0)),M.disabled=!m;const D=F("#v9-vista");D.setAttribute("aria-checked",String(!!r&&r.view.vista===1)),D.disabled=!r,document.querySelectorAll("#land9 [data-n]").forEach(q=>{q.setAttribute("aria-pressed",String(!!r&&Number(q.dataset.n)===r.landscape)),q.disabled=!m});const L=r?r.fx9&z.rain?1:r.fx9&z.snow?2:0:0;document.querySelectorAll("#wx9 [data-w]").forEach(q=>{q.setAttribute("aria-pressed",String(Number(q.dataset.w)===L)),q.disabled=!r});const N=F("#wx9-amt"),C=F("#wx9-wind");N.value=String(r?Math.round(r.s9[2]*100):60),N.disabled=!L,C.value=String(r?Math.round(r.s9[3]*100):30),C.disabled=!L,F("#wx9v").textContent=L?`${N.value}%`:"off",F("#wind9v").textContent=L?`${C.value}%`:"",document.querySelectorAll("#look9 [data-l]").forEach(q=>{q.setAttribute("aria-pressed",String(!!r&&Number(q.dataset.l)===r.skyLook)),q.disabled=!c})}{const r=t==="engine"?this.renderer:null,c=!!r&&r.fx10Can,l=F("#fx10-all");l.setAttribute("aria-checked",String(c&&r.fx10!==0)),l.disabled=!c;const h=!!r&&r.lean10;document.querySelectorAll("#pace10 [data-p]").forEach(f=>{f.setAttribute("aria-pressed",String(f.dataset.p===this.quality.pace)),f.disabled=!h}),F("#fx10-note").textContent=r&&!c?"v10 parts need Studio lighting (under v8 rendering) switched on.":"";for(const f of Gt){const u=c&&(r.fx10&f.bit)!==0,m=F(`#fx10-${f.bit}`);if(m.setAttribute("aria-checked",String(u)),m.disabled=!c,f.bit===ue.p3&&r&&!r.p3Can){m.setAttribute("aria-checked","false"),m.disabled=!0,F(`#fx10s-${f.bit}`).disabled=!0,F(`#fx10v-${f.bit}`).textContent="needs a wide-colour screen";continue}if(f.bit&Ke&&r&&this.quality.mode!=="auto"&&this.quality.level<2&&u){f.idx!==void 0&&(F(`#fx10v-${f.bit}`).textContent="High and Ultra only");continue}if(f.idx===void 0)continue;const p=F(`#fx10s-${f.bit}`),b=r?Math.round(r.s10[f.idx]*100):f.def??100;p.value=String(b),p.disabled=!u,F(`#fx10v-${f.bit}`).textContent=u?`${b}%`:f.note?`off, ${f.note}`:"off"}}F("#bench-btn").disabled=t!=="engine",F("#bench8-btn").disabled=t!=="engine",F("#bench9-btn").disabled=t!=="engine",F("#bench10-btn").disabled=t!=="engine"||!this.renderer.fx10Can,F("#prof8-btn").disabled=t!=="engine",F("#soup8-btn").disabled=t!=="engine",F("#sus8-btn").disabled=t!=="engine";const s=t!=="classic",o=t==="engine"?"engine":t==="living"?"living":t==="gl"?"enhanced":"classic";document.querySelectorAll("#rend [data-r]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.r===o))),document.querySelectorAll("#qual [data-q]").forEach(r=>{r.setAttribute("aria-pressed",String(r.dataset.q===String(this.quality.mode))),r.disabled=!s}),F("#gfx-note").textContent=this.rendererNote||(this.wet&&(t==="living"||t==="gl")?"This graphics mode does not draw water. Use Engine or Classic. ":"")+(s?`${t==="engine"?"MORPH Engine (3D)":t==="living"?"Living matter (v3)":"WebGL 2 (v2)"} · ${(t==="engine"?cs:t==="living"?hi:Yt)[this.quality.level].name}${t==="engine"&&this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}${this.quality.mode==="auto"?" (auto)":""}${this.quality.thermal?" · sustained-load hold":""}`:"Canvas 2D (v1 look)");const n="serviceWorker"in navigator?navigator.serviceWorker.controller?"Available offline.":"Offline cache not active yet.":"Offline mode not supported here.";F("#about").textContent=`v11.9.0-exp.1 · seed ${this.engine.seed} · tick ${this.engine.world.tick} · ${n}`}async runSustained(e={}){if(this.bench||this.renderer.kind!=="engine"||this.replay)return"";const t=e.rounds??5,i=e.perSceneMs??6e4;await this.autosave(),this.closeSheets();const s=this.renderer,o={engine:this.engine,playing:this.playing,speedIdx:this.speedIdx,mode:this.quality.mode},n=this.bench={rec:null,work:null,stop:!1},r=F("#bench-ov"),c=r.querySelector("p"),l=c?.textContent??"";c&&(c.textContent="Sustained run"),r.classList.add("on"),F("#bench-stop").onclick=()=>{n.stop=!0};const h=T=>new Promise(A=>setTimeout(A,T));let f=null,u="not supported";const m=navigator.wakeLock,p=async()=>{if(m)try{f=await m.request("screen"),u="on"}catch{u="refused"}};await p();let b=0,v=0,x=0;const w=()=>{document.visibilityState==="hidden"?v=performance.now():(v&&(b+=performance.now()-v),v=0,p())},R=()=>{x++};document.addEventListener("visibilitychange",w),s.canvas.addEventListener("webglcontextlost",R);const E={v:"11.9.0-exp.1",started:new Date().toISOString(),done:!1,stopped:!1,rounds:t,perSceneMs:i,fx:s.fx8,fx9:s.fx9,vista:s.view.vista,mesh:s.forceDensity===1?"Light":"Fine",ua:navigator.userAgent,wake:u,lost:0,cells:[],saved:""},S=()=>{E.saved=new Date().toISOString(),E.wake=u,E.lost=x;try{localStorage.setItem(La,JSON.stringify(E))}catch{}};S(),this.quality.setMode("auto",performance.now());const y=performance.now();try{e:for(let T=1;T<=t;T++)for(const A of _t){if(n.stop)break e;const _=Math.ceil(((t-T)*_t.length+_t.length-_t.indexOf(A))*i/6e4);F("#bench-msg").textContent=`Round ${T}/${t} · ${A.name} · about ${_} min left`,this.engine=new $t(A.id,1);for(let O=0;O<300;O++)this.engine.tick();s.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.playing=!0,this.speedIdx=qt.indexOf(1);const M=this.quality.changeCount,D=b;await h(1e3),n.rec=[],n.work=[];const L=performance.now()+i-1e3;for(;performance.now()<L&&!n.stop;)await h(250);const N=n.rec.slice(1),C=n.work.slice(1);n.rec=n.work=null;const q=N.reduce((O,P)=>O+P,0),V=N.slice().sort((O,P)=>O-P);E.cells.push({round:T,id:A.id,name:A.name,fps:N.length?N.length*1e3/q:0,p95:V[Math.floor(V.length*.95)]??0,work:C.length?C.reduce((O,P)=>O+P,0)/C.length:0,level:`${cs[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`,steps:this.quality.changeCount-M,hold:this.quality.thermal,hidden:b>D||!!v}),S()}E.done=!n.stop,E.stopped=n.stop,S()}finally{document.removeEventListener("visibilitychange",w),s.canvas.removeEventListener("webglcontextlost",R),f&&f.release().catch(()=>{}),this.engine=o.engine,this.quality.setMode(o.mode,performance.now()),this.playing=o.playing,this.speedIdx=o.speedIdx,s.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.bench=null,c&&(c.textContent=l),r.classList.remove("on"),this.syncControls(),this.syncMenu()}const k=Da(E,(performance.now()-y)/6e4);return F("#bench-out").textContent=k,this.openSheet("bench-sheet"),k}startTouchTest(){this.closeSheets(),this.tt={taps:[],cur:null,prevTool:this.tool,t0:performance.now(),frames:0},this.tool="draw",this.syncControls(),this.toast(`Touch test: tap the plate ${Ca} times with one finger, about a second apart`,"ok",5e3)}touchFrame(e){const t=this.tt;if(!t)return;t.frames++;const i=t.cur;i&&(i.visArmed&&Number.isNaN(i.vis)&&(i.vis=e-i.down),i.matArmed&&Number.isNaN(i.mat)&&(i.mat=e-i.down),!Number.isNaN(i.vis)&&!Number.isNaN(i.mat)?(t.taps.push(i),t.cur=null):e-i.down>1500&&(t.cur=null)),t.taps.length>=Ca&&this.finishTouchTest(e)}finishTouchTest(e){const t=this.tt;if(!t)return;this.tt=null,this.tool=t.prevTool,this.syncControls();const i=t.frames/Math.max(.001,(e-t.t0)/1e3),s={v:"11.9.0-exp.1",at:new Date().toISOString(),ua:navigator.userAgent,scene:ot(this.engine.experimentId).name,quality:`${this.quality.mode==="auto"?"Auto":"fixed"} ${cs[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`,fx:this.renderer.kind==="engine"?this.renderer.fx8:0,fx9:this.renderer.kind==="engine"?this.renderer.fx9:0,mesh:this.renderer.kind==="engine"&&this.renderer.forceDensity===1?"Light":"Fine",fps:i,vis:t.taps.map(o=>o.vis),mat:t.taps.map(o=>o.mat)};try{localStorage.setItem(Fa,JSON.stringify(s))}catch{}this.showTouch(s)}showTouch(e){const t=D0,i=o=>`p50 ${t(o,.5).toFixed(0)} ms, p95 ${t(o,.95).toFixed(0)} ms, max ${Math.max(...o).toFixed(0)} ms; ${o.filter(n=>n>=100).length} of ${o.length} at 100 ms or more`,s=[`MORPH v${e.v} touch test ${e.at.slice(0,16).replace("T"," ")} UTC`,`Device: ${e.ua.replace(/^Mozilla\/5\.0 /,"")}`,`${e.scene}, ${e.quality}, v8 effects ${e.fx}${e.fx9!==void 0?`, v9 environment ${e.fx9}`:""}, surface mesh ${e.mesh}; ${e.vis.length} taps; ${e.fps.toFixed(1)} fps during the test`,`First visual response (the dent under the finger): ${i(e.vis)}`,`Matter appears (placed by the simulation):        ${i(e.mat)}`,"Each time runs from the touch event to the start of the display refresh that shows it; the display may add up to one more refresh (about 17 ms) that the page cannot see.",`Matter waits up to ${Pa} ms after a finger lands so that a two-finger pinch never leaves a dab; lifting the finger sooner places it at once.`,`Per tap, visual / matter ms: ${e.vis.map((o,n)=>`${o.toFixed(0)}/${e.mat[n].toFixed(0)}`).join(" ")}`].join(`
`);return F("#bench-out").textContent=s,this.openSheet("bench-sheet"),s}showLastTouch(){try{const t=localStorage.getItem(Fa);if(t)return this.closeSheets(),this.showTouch(JSON.parse(t))}catch{}this.closeSheets();const e="No touch test has been saved on this device yet.";return F("#bench-out").textContent=e,this.openSheet("bench-sheet"),e}showLastSustained(){let e="No sustained run has been saved on this device yet.";try{const t=localStorage.getItem(La);t&&(e=Da(JSON.parse(t)))}catch{e="The saved sustained run could not be read."}return this.closeSheets(),F("#bench-out").textContent=e,this.openSheet("bench-sheet"),e}async updateBuild(){const e=F("#upd-btn");if(e.disabled||this.bench)return;const t="serviceWorker"in navigator?navigator.serviceWorker:null,i=t?await t.getRegistration("./").catch(()=>{}):void 0,s=e.textContent;e.disabled=!0,e.textContent="Checking for a newer build…";try{if(await this.autosave(),!t||!i){location.reload();return}const o=await i.update().then(()=>!0,()=>!1);(i.installing||i.waiting)&&(e.textContent="Getting the newer build…",await new Promise(h=>{const f=setTimeout(h,3e4);t.addEventListener("controllerchange",()=>{clearTimeout(f),h()},{once:!0})}));const r=document.querySelector('script[type="module"][src*="assets/index-"]')?.src.split("/").pop()??"",c=await fetch("./index.html",{cache:"no-store"}).then(h=>h.ok?h.text():"").catch(()=>""),l=/assets\/(index-[^"']+\.js)/.exec(c)?.[1]??"";if(l&&r&&l!==r){e.textContent="Reloading…",location.reload();return}o?this.toast("Already on the latest build (v11.9.0-exp.1).","ok",3200):this.toast("Couldn't check for a newer build just now (offline?). Still on v11.9.0-exp.1.","err",3600)}finally{e.disabled=!1,e.textContent=s}}toast(e,t="",i=2600){const s=F("#toast");s.textContent=e,s.className=`toast show ${t}`,clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>s.classList.remove("show"),i)}loadExperiment(e,t){this.replay=null,F("#replay-banner").classList.remove("on"),this.engine.reset(e,t),this.renderer.snap?.(),this.acc=0,this.dirty=!0,this.syncControls(),this.toast(ot(e).hint,"",3600)}currentSaveBytes(){const e=this.engine;return Pn(Cn(ot(e.experimentId).name,e.experimentId,e.seed,e.world,e.base,e.log))}saveAuto10(){if(this.bench)return;const e=JSON.stringify({v:"11.9.0-exp.1",m:Object.fromEntries([...this.quality.mem10].map(([t,i])=>[t,i.step]))});e!==this.autoSaved&&this.quality.mem10.size&&(this.autoSaved=e,ft(qa,e))}async autosave(){if(this.saveAuto10(),!(!this.dirty||this.replay||this.bench)){this.dirty=!1;try{const e=await this.currentSaveBytes();await mi({id:"autosave",name:"Autosave",createdAt:new Date().toISOString(),experimentId:this.engine.experimentId,tick:this.engine.world.tick,bytes:e})}catch(e){this.dirty=!0,console.warn("autosave failed",e)}}}async saveSlot(){try{const e=await this.currentSaveBytes(),t=`slot-${Date.now()}`,i=ot(this.engine.experimentId);await mi({id:t,name:i.name,createdAt:new Date().toISOString(),experimentId:i.id,tick:this.engine.world.tick,bytes:e}),q0(),this.toast(`Saved ${i.name} at tick ${this.engine.world.tick}`,"ok"),await this.refreshSlots()}catch(e){this.toast(`Save failed: ${e.message}`,"err",4e3)}}async loadSlot(e,t=!1){try{const i=await B0(e);if(!i)throw new Error("Save not found");const s=await Nn(i.bytes);return ot(s.experimentId),this.engine=$t.fromWorlds(s.experimentId,s.seed,s.current,s.base,s.log),this.renderer.snap?.(),this.replay=null,this.acc=0,this.syncControls(),t||(this.toast(`Loaded ${s.name} · tick ${s.current.tick}`,"ok"),this.closeSheets()),!0}catch(i){return t||this.toast(`Could not load: ${i.message}`,"err",4e3),!1}}async refreshSlots(){const e=F("#slots");let t=[];try{t=await xo()}catch{e.innerHTML='<p class="muted">Storage is unavailable in this browser mode.</p>';return}e.innerHTML=t.length?"":'<p class="muted">No saves yet.</p>';for(const i of t){const s=new Date(i.createdAt).toLocaleString([],{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),o=be(`<div class="slot" data-slot="${i.id}"><div class="meta"><div class="n"></div><div class="s"></div></div>
        <button class="btn" data-act="load">Load</button>${i.id==="autosave"?"":'<button class="btn del" data-act="del" aria-label="Delete save">✕</button>'}</div>`);F(".n",o).textContent=i.name,F(".s",o).textContent=`${s} · tick ${i.tick} · ${(i.size/1024).toFixed(0)} KB`,o.addEventListener("click",async n=>{const r=n.target.closest("[data-act]");r&&(r.dataset.act==="load"?await this.loadSlot(i.id):(await I0(i.id),await this.refreshSlots()))}),e.append(o)}}startReplay(){this.engine.flush();const e=this.engine;if(e.world.tick===e.base.tick){this.toast("Nothing to replay yet.");return}const t=Us(e.base);for(Za(t,e.base),this.replay={world:t,log:e.log.slice(),li:0,target:e.world.tick,expectHash:e.hash()};this.replay.li<this.replay.log.length&&this.replay.log[this.replay.li].t<t.tick;)this.replay.li++;F("#replay-banner").classList.add("on")}advanceReplay(e){const t=this.replay;if(t){for(let i=0;i<e&&t.world.tick<t.target;i++){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)ps(t.world,t.log[t.li++]);xi(t.world)}if(F("#replay-banner").textContent=`Replaying ${t.world.tick} / ${t.target}`,t.world.tick>=t.target){for(;t.li<t.log.length&&t.log[t.li].t===t.world.tick;)ps(t.world,t.log[t.li++]);const i=gs(t.world),s=i===t.expectHash;this.replay=null,F("#replay-banner").classList.remove("on"),window.__morphLastReplay={ok:s,got:i,expected:t.expectHash,tick:t.target},this.toast(s?`Replay matched exactly (hash ${i})`:`Replay mismatch: ${i} ≠ ${t.expectHash}`,s?"ok":"err",4200)}}}bindCanvas(e){const t=n=>{const r=e.getBoundingClientRect();return{x:n.clientX-r.left,y:n.clientY-r.top}},i=()=>{const n=[...this.touches.values()],r=n[0],c=n[1];return{cx:(r.x+c.x)/2,cy:(r.y+c.y)/2,d:Math.max(8,Math.hypot(r.x-c.x,r.y-c.y))}},s=n=>{const r=this.pendingStroke;!r||r.id!==n||(clearTimeout(r.timer),this.pendingStroke=null,!(this.replay||this.gestureLock)&&(this.strokeCount++,this.pointers.set(n,r.c),this.brushAt(r.c.x,r.c.y,0,0)))};e.addEventListener("pointerdown",n=>{if(n.preventDefault(),e.setPointerCapture(n.pointerId),this.touches.set(n.pointerId,t(n)),this.touches.size>=2){this.pendingStroke&&clearTimeout(this.pendingStroke.timer),this.pendingStroke=null,this.pointers.clear(),this.gestureLock=!0,this.tt&&(this.tt.cur=null),this.renderer.setTouch(0,0,!1),this.gesture=i();return}if(this.replay||this.gestureLock)return;const r=t(n),c=this.renderer.view.toCell(r.x,r.y);if(!c)return;const l=this.renderer.view.toGrid(r.x,r.y);if(this.renderer.setTouch(l.x,l.y,!0),this.noteInput(n),this.tt&&(this.tt.cur={down:n.timeStamp||performance.now(),visArmed:!1,vis:NaN,matQueued:!1,matArmed:!1,mat:NaN}),n.pointerType!=="touch"){this.strokeCount++,this.pointers.set(n.pointerId,c),this.brushAt(c.x,c.y,0,0);return}const h=n.pointerId;this.pendingStroke={id:h,c,timer:window.setTimeout(()=>s(h),Pa)}}),e.addEventListener("pointermove",n=>{if(this.touches.has(n.pointerId)&&this.touches.set(n.pointerId,t(n)),this.gesture&&this.touches.size>=2){n.preventDefault();const v=i(),x=this.renderer.view.camera,w=this.renderer.view.toGrid(this.gesture.cx,this.gesture.cy);x.zoomAt(v.d/this.gesture.d,w.x,w.y,!0);const R=this.renderer.view.rect.scale;x.pan((v.cx-this.gesture.cx)/R,(v.cy-this.gesture.cy)/R,!0),this.gesture=v;return}if(this.pendingStroke?.id===n.pointerId){const v=t(n),x=this.renderer.view.toCell(v.x,v.y),w=this.pendingStroke.c;x&&(x.x!==w.x||x.y!==w.y)&&s(n.pointerId)}const r=this.pointers.get(n.pointerId);if(!r||this.replay)return;n.preventDefault();const c=t(n),l=this.renderer.view.toGrid(c.x,c.y);this.renderer.setTouch(l.x,l.y,!0),this.noteInput(n);const h=this.renderer.view.toCell(c.x,c.y);if(!h)return;const f=h.x-r.x,u=h.y-r.y,m=Math.max(Math.abs(f),Math.abs(u));if(m===0)return;const p=Math.max(1,Math.floor(this.brush/2)),b=Math.ceil(m/p);for(let v=1;v<=b;v++)this.brushAt(Math.round(r.x+f*v/b),Math.round(r.y+u*v/b),f,u);this.pointers.set(n.pointerId,h)});const o=n=>{n.type==="pointerup"?s(n.pointerId):this.pendingStroke?.id===n.pointerId&&(clearTimeout(this.pendingStroke.timer),this.pendingStroke=null),this.pointers.delete(n.pointerId),this.touches.delete(n.pointerId),this.touches.size<2&&(this.gesture=null),this.touches.size===0&&(this.gestureLock=!1),this.pointers.size===0&&this.renderer.setTouch(0,0,!1)};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("wheel",n=>{n.preventDefault();const r=e.getBoundingClientRect(),c=this.renderer.view.toGrid(n.clientX-r.left,n.clientY-r.top);this.renderer.view.camera.zoomAt(Math.exp(-n.deltaY*.0015),c.x,c.y)},{passive:!1}),document.addEventListener("gesturestart",n=>n.preventDefault())}brushAt(e,t,i,s){if(this.tool==="push"&&i===0&&s===0)return;if(this.tool==="draw"&&this.pour&&this.wet){this.engine.queue({k:"pour",what:this.pour,x:e,y:t,r:this.brush-1}),this.dirty=!0,this.tt?.cur&&(this.tt.cur.matQueued=!0);return}const o=this.mat===g.CRYSTAL?this.strokeCount&3:this.mat===g.REPLICATOR?2:0;this.engine.queue({k:"brush",tool:this.tool,mat:this.tool==="draw"?this.mat:void 0,gene:o,x:e,y:t,r:this.brush-1,dx:Math.sign(i),dy:Math.sign(s)}),this.dirty=!0,this.tt?.cur&&(this.tt.cur.matQueued=!0)}fixInstalledHeight(){const e=document.documentElement.style,t=navigator.standalone===!0||typeof matchMedia=="function"&&matchMedia("(display-mode: standalone)").matches,i=F("#sat-probe").getBoundingClientRect().height,s=window.innerHeight>window.innerWidth,o=(s?Math.max(screen.width,screen.height):0)-window.innerHeight,n=t&&s&&i>0&&Math.abs(o-i)<=2?o:0;return n?e.setProperty("--add-h",`${n}px`):e.removeProperty("--add-h"),n}onResize(){const e=window.visualViewport,t=Math.round(e?.width??window.innerWidth),i=Math.round(e?.height??window.innerHeight)+this.fixInstalledHeight(),s=F(".hud-top").getBoundingClientRect().bottom-4,o=F("#dock").getBoundingClientRect(),n=Math.min(window.devicePixelRatio||1,3);if(this.renderer.kind==="engine"){const r=this.renderer,c=F("#mats").getBoundingClientRect(),l=F(".transport").getBoundingClientRect(),h=!this.immersive&&o.top>=i/2&&c.width>t*.9;r.dockTop=h?c.top:0,r.dockEnd=h?l.bottom:0}if(this.immersive)this.renderer.resize(t,i,n,0,0);else if(o.top<i/2){const r=F("#safe-probe").getBoundingClientRect();this.renderer.resize(t,i,n,Math.max(0,s),r.height+4,Math.max(0,t-o.left+2),r.width)}else this.renderer.resize(t,i,n,Math.max(0,s),Math.max(0,i-o.top+2))}start(){const e=t=>t.addEventListener("scroll",()=>{(t.scrollTop||t.scrollLeft)&&t.scrollTo(0,0)},{passive:!0});e(document.documentElement),e(document.body),e(this.root),window.addEventListener("scroll",()=>{(window.scrollX||window.scrollY)&&window.scrollTo(0,0)},{passive:!0}),requestAnimationFrame(this.frame)}async runBenchmark(e={}){var M,D,L,N;if(e.v10&&(e={...e,env9:!0}),e.env9&&(e={...e,effects:!0}),this.bench||this.renderer.kind!=="engine"||this.replay)return"";const t=e.settle??1500,i=e.measure??6e3;e.v10&&!e.scenes&&(e.scenes=["crystal-garden","healing-bridge","replicator-soup"]);const s=e.wet11?Ds.filter(C=>(e.scenes??["dam","thaw","river"]).includes(C.id)):_t.filter(C=>!e.scenes||e.scenes.includes(C.id));await this.autosave(),this.closeSheets();const o=this.renderer;this.quality.noCap=!0;const n=new Map(this.quality.mem10),r={engine:this.engine,playing:this.playing,speedIdx:this.speedIdx,mode:this.quality.mode,v7:o.v7,fx8:o.fx8,mesh:o.forceDensity,ebrArmed:o.ebrArmed,fx9:o.fx9,fx10:o.fx10,vista:o.view.vista};o.view.vista=0,o.fx10=0,o.fx9=0;const c=o.forceDensity===1?"Light":"Fine",l=o.fx8||pi,h=r.fx9||qs,f=r.fx10||Is,u=this.bench={rec:null,work:null,stop:!1},m=F("#bench-ov");m.classList.add("on"),F("#bench-stop").onclick=()=>{u.stop=!0};const p=C=>new Promise(q=>setTimeout(q,C)),b=e.v10?[{label:"v9 High",v7:!0,fx:l,fx9:h,auto:!1},{label:"v10 High",v7:!0,fx:l,fx9:h,fx10:f&~Ke,auto:!1},{label:"old v10 High",v7:!0,fx:l,fx9:h,fx10:fs,auto:!1,old:!0},{label:"old v10 Auto",v7:!0,fx:l,fx9:h,fx10:fs,auto:!0,live:!0,old:!0},{label:"v10 Auto",v7:!0,fx:l,fx9:h,fx10:f&~Ke,auto:!0,live:!0}]:e.env9?[{label:"v8 High",v7:!0,fx:l,fx9:0,auto:!1},{label:"v9 High",v7:!0,fx:l,fx9:h,auto:!1},{label:"v9 no terrain",v7:!0,fx:l,fx9:h&-25,auto:!1},{label:"v8 Auto",v7:!0,fx:l,fx9:0,auto:!0,live:!0},{label:"v9 Auto",v7:!0,fx:l,fx9:h,auto:!0,live:!0}]:e.wet11?[{label:"full frame",v7:!0,fx:l,fx9:h,fx10:f&~Ke,auto:!1,mesh:"light"},{label:"water not drawn",v7:!0,fx:l,fx9:h,fx10:f&~Ke,auto:!1,mesh:"light",skip:["water"]},{label:"no simulation",v7:!0,fx:l,fx9:h,fx10:f&~Ke,auto:!1,mesh:"light",paused:!0},{label:"Auto",v7:!0,fx:l,fx9:h,fx10:f&~Ke,auto:!0,live:!0,mesh:"light"}]:e.soup?[{label:"full frame",v7:!0,fx:l,auto:!1,mesh:"light"},{label:"no cache redraw",v7:!0,fx:l,auto:!1,mesh:"light",skip:["cache"]},{label:"no sim, no cache",v7:!0,fx:l,auto:!1,mesh:"light",paused:!0,skip:["cache"]},{label:"half res",v7:!0,fx:l,auto:!1,mesh:"light",scale:.5},{label:"no surface",v7:!0,fx:l,auto:!1,mesh:"light",skip:["surface"]},{label:"flat living",v7:!0,fx:l,auto:!1,mesh:"light",dbg:1},{label:"no cell pattern",v7:!0,fx:l,auto:!1,mesh:"light",dbg:4},{label:"no membrane",v7:!0,fx:l,auto:!1,mesh:"light",skip:["shell"]},{label:"flat plate",v7:!0,fx:l,auto:!1,mesh:"light",dbg:2}]:e.profile?[{label:"full frame",v7:!0,fx:l,auto:!1,mesh:"light"},{label:"flat living",v7:!0,fx:l,auto:!1,mesh:"light",dbg:1},{label:"no cell pattern",v7:!0,fx:l,auto:!1,mesh:"light",dbg:4},{label:"flat plate",v7:!0,fx:l,auto:!1,mesh:"light",dbg:2},{label:"half res",v7:!0,fx:l,auto:!1,mesh:"light",scale:.5},{label:"no surface",v7:!0,fx:l,auto:!1,skip:["surface"],mesh:"light"}]:e.effects?[{label:"v7 High",v7:!0,fx:0,auto:!1},{label:"v8 High",v7:!0,fx:l,auto:!1},{label:"v7 Auto",v7:!0,fx:0,auto:!0,live:!0},{label:"v8 Auto",v7:!0,fx:l,auto:!0,live:!0},{label:"v8 flat plate",v7:!0,fx:l,auto:!1,dbg:2}]:[{label:"v7 High",v7:!0,fx:0,auto:!1},{label:"v8 High",v7:!0,fx:l,auto:!1},{label:"v8 Auto",v7:!0,fx:l,auto:!0}],v=[],x=e.effects||e.profile?["ebr","shed8"].filter(C=>!o.off7.has(C)):[];for(const C of x)o.off7.add(C);const w=e.effects||e.profile?2:1;let R=[];const E=e.effects||e.profile,S=s.length*(b.length*w+(E?1:0));let y=0;try{for(const[C,q]of s.entries()){const V={id:q.id,name:q.name,fps:[],p95:[],work:[],settled:"",reps:b.map(()=>[]),phases:[]};v.push(V);const O=b.map((G,Z)=>Z),P=e.effects||e.profile?[...O,...O.slice().reverse()]:C%2===0?[0,1,2]:[1,0,2],ie=(E?[-1]:[]).concat(P);for(const G of ie){const Z=G===-1,J=Z?P[0]:G,le=b[J];if(u.stop)break;y++,F("#bench-msg").textContent=`${y}/${S} · ${q.name} · ${Z?"warm-up":le.label}`,o.v7=le.v7,o.fx8=le.fx,o.fx9=le.fx9??0,o.fx10=le.fx10??0,le.old?o.off7.add("lean10"):o.off7.delete("lean10"),this.quality.mem10.clear(),this.engine=new $t(q.id,1);for(let H=0;H<300;H++)this.engine.tick();if(o.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.playing=!le.paused,this.speedIdx=qt.indexOf(1),this.quality.setMode(le.auto?"auto":2,performance.now()),this.quality.forceScale=le.scale,o.forceDensity=le.mesh?le.mesh==="light"?1:void 0:r.mesh,o.dbg8=le.dbg??0,le.live){for(const H of x)o.off7.delete(H);o.ebrArmed=!1}else for(const H of x)o.off7.add(H);R=(le.skip??[]).filter(H=>!o.skip.has(H));for(const H of R)o.skip.add(H);le.auto&&(this.quality.level=2);let Ce=0,pe=!1;if(le.auto&&!Z){const H=performance.now();let X=this.quality.changeCount,Q=H;for(await p(t*2),this.quality.changeCount!==X&&(X=this.quality.changeCount,Q=performance.now());!u.stop;){const ee=performance.now();if(this.quality.changeCount!==X&&(X=this.quality.changeCount,Q=ee),ee-Q>=V0&&this.quality.held>=2)break;if(ee-H>=O0){pe=!0;break}await p(100)}Ce=(pe?performance.now():Q)-H}else await p(le.auto?t*2:t);u.rec=[],u.work=[];const Ue=this.quality.changeCount;await p(Z?Math.min(i,2e3):i);for(const H of R)o.skip.delete(H);if(R=[],Z){u.rec=u.work=null,this.quality.forceScale=void 0;continue}const Me=u.rec.slice(1),Ve=u.work.slice(1);u.rec=u.work=null;const re=Me.reduce((H,X)=>H+X,0),B=Me.slice().sort((H,X)=>H-X);V.fps[J]=Me.length?Me.length*1e3/re:0,V.p95[J]=B[Math.floor(B.length*.95)]??0,V.work[J]=Ve.length?Ve.reduce((H,X)=>H+X,0)/Ve.length:0;const $=B[B.length>>1]??0;if(V.reps[J].push({fps:V.fps[J],p95:V.p95[J],work:V.work[J],un:Me.length?Me.filter(H=>Math.abs(H-$)>5).length/Me.length:0}),this.quality.forceScale=void 0,le.auto){V.settled=`${cs[this.quality.level].name}${this.quality.scale<1?` ${Math.round(this.quality.scale*100)}%`:""}`;const H=this.quality.changeCount-Ue,X=(M=V.stepsBy??(V.stepsBy={}))[D=le.label]??(M[D]=[]);X.push(H);const Q=(L=V.settleBy??(V.settleBy={}))[N=le.label]??(L[N]=[]);Q.push(pe?"not settled in 20 s":`${(Ce/1e3).toFixed(1)} s`),(V.settledBy??(V.settledBy={}))[le.label]=`${V.settled}, settled after ${Q.join(" / ")} (steps while measuring ${X.join("+")}, a minute ${Math.round(X.reduce((ee,Y)=>ee+Y,0)/X.length*6e4/i)})`}}}}finally{this.engine=r.engine,o.off7.delete("lean10"),this.quality.noCap=!1,this.quality.mem10.clear();for(const[C,q]of n)this.quality.mem10.set(C,q);o.v7=r.v7,o.fx8=r.fx8,o.fx9=r.fx9,o.fx10=r.fx10,o.view.vista=r.vista,o.forceDensity=r.mesh,o.dbg8=0,o.profile=!1,o.phaseSum=null;for(const C of R)o.skip.delete(C);for(const C of x)o.off7.delete(C);o.ebrArmed=r.ebrArmed,this.quality.forceScale=void 0,this.quality.setMode(r.mode,performance.now()),this.playing=r.playing,this.speedIdx=r.speedIdx,o.snap(),this.renderer.view.camera.reset(!0),this.acc=0,this.bench=null,m.classList.remove("on"),this.syncControls(),this.syncMenu()}const k=C=>C===void 0||C<=0?"  n/a":C.toFixed(1).padStart(5),T=[`MORPH v11.9.0-exp.1 benchmark ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC${u.stop?" (stopped early)":""}`,`Device: ${navigator.userAgent.replace(/^Mozilla\/5\.0 /,"").slice(0,110)}`,`Screen ${screen.width}x${screen.height} @${devicePixelRatio}x, sim 1x, ${i/1e3} s per run`,`v8 effects ${l} (${dt.map(C=>`${C.name} ${Math.round(o.s8[C.idx]*100)}%`).join(", ")}); surface mesh ${e.profile?"Light":c}`],A=v.filter(C=>b.every((q,V)=>C.fps[V]!==void 0));if(e.profile){T[0]=T[0].replace(" benchmark "," frame profile ");const C=(P,ie)=>P.length?P.reduce((G,Z)=>G+Z[ie],0)/P.length:-1,q=P=>P.length>1?Math.abs(P[0].fps-P[P.length-1].fps)/2:0;for(const P of v)b.forEach((ie,G)=>{P.reps[G].length&&(P.fps[G]=C(P.reps[G],"fps"),P.p95[G]=C(P.reps[G],"p95"),P.work[G]=C(P.reps[G],"work"))});T.push("All eight effects, fixed High, busy-frame resolution drop and effect shedding held off; one uncounted warm-up per scene, then each run twice (mirrored)."),e.soup&&(T[0]=T[0].replace(" frame profile "," Replicator Soup profile ")),e.wet11&&(T[0]=T[0].replace(" frame profile "," water benchmark ")),T.push(e.wet11?"High in the first three columns: the whole frame, without drawing the water, and without any simulation (nothing moves). Auto: as in normal use, once it has held one level. Per cell: fps ± half the difference of the two runs (CPU ms per frame);":e.soup?"Each column takes one part away (no cache redraw keeps the surface cache as it is; no sim, no cache also runs no simulation ticks, so nothing changes or uploads; half res draws a quarter of the pixels; no surface skips the matter surface; flat living, no cell pattern and flat plate are test-only shading; no membrane skips the membrane layer). Per cell: fps ± half the difference of the two runs (CPU ms per frame);":"Each column simplifies or removes one part of the frame (flat living, no cell pattern and flat plate are test-only shading; half res draws a quarter of the pixels). Per cell: fps ± half the difference of the two runs (CPU ms per frame);"),T.push("below each scene, the ms per frame that taking the part away saved (its cost):"),T.push(`Scene               ${b.map(P=>P.label.padEnd(17)).join("| ")}`);const V=P=>P>0?P.toFixed(1):"n/a";for(const P of v){T.push(`${P.name.padEnd(19)} ${b.map((G,Z)=>(P.reps[Z].length?`${V(P.fps[Z])}±${q(P.reps[Z]).toFixed(1)} (${V(P.work[Z])})`:"n/a").padEnd(17)).join("| ")}`);const ie=P.fps[0]>0?1e3/P.fps[0]:NaN;if(T.push(`${"  saves ms".padEnd(19)} ${b.map((G,Z)=>(Z===0?`${V(ie)} ms frame`:P.fps[Z]>0?(ie-1e3/P.fps[Z]).toFixed(1):"n/a").padEnd(17)).join("| ")}`),P.settledBy)for(const[G,Z]of Object.entries(P.settledBy))T.push(`  ${G}: ${Z}`)}const O=T.join(`
`);return F("#bench-out").textContent=O,this.openSheet("bench-sheet"),O}if(e.effects){T[0]=T[0].replace(" benchmark ",e.v10?" v10 rendering benchmark ":e.env9?" v9 environment benchmark ":" v8 effects benchmark "),e.env9&&T.push(`v9 environment ${h} (sky ${Math.round(o.s9[0]*100)}%, terrain ${Math.round(o.s9[1]*100)}%, ${ut[o.skyLook]?.name??""}, ${Et[o.landscape]?.name??""}, vegetation ${h&z.veg?Math.round(o.s9[4]*100)+"%":"off"})`);const C=(P,ie)=>P.length?P.reduce((G,Z)=>G+Z[ie],0)/P.length:-1,q=P=>P.length>1?Math.abs(P[0].fps-P[P.length-1].fps)/2:0;for(const P of v)b.forEach((ie,G)=>{P.reps[G].length&&(P.fps[G]=C(P.reps[G],"fps"),P.p95[G]=C(P.reps[G],"p95"),P.work[G]=C(P.reps[G],"work"))});e.v10?T.push(`v10 parts ${f&~Ke} (${Gt.filter(P=>f&~Ke&P.bit).map(P=>P.name+(P.idx===void 0?"":` ${Math.round(o.s10[P.idx]*100)}%`)).join(", ")})${o.p3Can?"":"; wide colour not available on this screen"}`,"High columns: fixed High (cost). old = v10.9.0-exp.3 with every part on. Auto columns: as in normal use, measured once Auto has held one step for 3 s (at most 20 s). One uncounted warm-up per scene, then each run twice (A..E then E..A)."):e.env9?T.push("High columns: fixed High, busy-frame resolution drop and shedding held off (cost); v9 no terrain = sky only. Auto columns: as in normal use, measured once Auto has held one level for 3 s (at most 20 s). One uncounted warm-up per scene, then each run twice (A..E then E..A)."):T.push("High columns: fixed High, busy-frame resolution drop and effect shedding held off (cost). Auto columns: as in normal use (auto quality, resolution drop and shedding armed), measured once Auto has held one level for 3 s (at most 20 s). v8 flat plate is test-only shading. One uncounted warm-up per scene, then each run twice (A..E then E..A). v7 columns draw exactly the v7 frame."),T.push(`Per cell: fps ± half the difference of the two runs (p95 frame ms, CPU ms per frame${e.v10?", share of frames off the usual interval":""}):`),T.push(`Scene               ${b.map(P=>P.label.padEnd(21)).join("| ")}`);const V=P=>P>0?P.toFixed(1):"n/a";for(const P of v)T.push(`${P.name.padEnd(19)} ${b.map((ie,G)=>(P.reps[G].length?`${V(P.fps[G])}±${q(P.reps[G]).toFixed(1)} (${Math.round(P.p95[G])}, ${V(P.work[G])}${e.v10?`, ${Math.round(C(P.reps[G],"un")*100)}%`:""})`:"n/a").padEnd(21)).join("| ")}`);if(A.length){const P=ie=>A.reduce((G,Z)=>G+Z.fps[ie],0)/A.length;T.push(`Average fps: ${b.map((ie,G)=>`${ie.label} ${P(G).toFixed(1)}`).join(", ")}`)}b.some(P=>P.live)&&T.push(`Auto settled at: ${v.map(P=>`${P.name} ${b.filter(ie=>ie.live).map(ie=>`${ie.label.split(" ")[0]} ${P.settledBy?.[ie.label]??"n/a"}`).join(" / ")}`).join("; ")}`);const O=T.join(`
`);return F("#bench-out").textContent=O,this.openSheet("bench-sheet"),O}T.push("Scene               v7 High fps (p95 ms) | v8 High fps (p95 ms) | v8 Auto fps, settles at");for(const C of v)T.push(`${C.name.padEnd(19)} ${k(C.fps[0])} (${k(C.p95[0])})       | ${k(C.fps[1])} (${k(C.p95[1])})       | ${k(C.fps[2])}  ${C.settled}`);if(A.length){const C=q=>A.reduce((V,O)=>V+O.fps[q],0)/A.length;T.push(`Average fps: v7 High ${C(0).toFixed(1)}, v8 High ${C(1).toFixed(1)}, v8 Auto ${C(2).toFixed(1)}`)}const _=T.join(`
`);return F("#bench-out").textContent=_,this.openSheet("bench-sheet"),_}debug(){const e=this.engine.world,t=this.frameTimes.slice().sort((i,s)=>i-s);return{experiment:this.engine.experimentId,tick:e.tick,hash:this.engine.hash(),playing:this.playing,tool:this.tool,mat:this.mat,logLength:this.engine.log.length,counts:Object.fromEntries([1,2,3,4,5,6].map(i=>[Mi[i],Tn(e,i)])),fps:this.fps,stepMs:this.stepMs,drawMs:this.drawMs,frameP50:t[Math.floor(t.length*.5)]??0,frameP95:t[Math.floor(t.length*.95)]??0,rect:this.renderer.view.rect,zoom:this.renderer.view.camera.zoom,render:this.renderer.stats(),replaying:!!this.replay,water:e.ext?.fluid?{total:Ci(e.ext.fluid)/U,exact:Ci(e.ext.fluid)===e.ext.fluid.added,pour:this.pour}:null,swControlled:!!navigator.serviceWorker?.controller}}}async function J0(){const a=new Z0(document.getElementById("app"));window.__morph=a,await a.loadSlot("autosave",!0)?a.toast(`Resumed ${ot(a.engine.experimentId).name} at tick ${a.engine.world.tick}`):a.toast(ot(a.engine.experimentId).hint,"",3600),a.start(),new URLSearchParams(location.search).has("debug")&&ko(()=>import("./debug-BRkJC74g.js"),[],import.meta.url).then(t=>t.installDebug(a));try{sessionStorage.removeItem("morph.v7.bridge")}catch{}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(t=>console.warn("SW registration failed",t))}J0();window.__morphReplayLog=Ja;window.__morphHash=gs;function Va(a){return a==="engine"||a==="v4"||a==="v5"||a==="v6"||a==="v7"?"engine":a==="living"||a==="v3"?"living":a==="enhanced"||a==="gl"||a==="v2"?"enhanced":a==="classic"?"classic":null}export{_t as E,bo as G,cs as a};
