export const VERTEX = `#version 300 es
precision highp float;
layout(location=0) in vec3 aPosition;
layout(location=1) in vec3 aNormal;
uniform mat4 uModel,uMVP;
out vec3 vWorld,vNormal,vLocal;
void main(){vec4 w=uModel*vec4(aPosition,1.);vWorld=w.xyz;vNormal=transpose(inverse(mat3(uModel)))*aNormal;vLocal=aPosition;gl_Position=uMVP*vec4(aPosition,1.);}`;
export const FRAGMENT = `#version 300 es
precision highp float;
precision highp int;
in vec3 vWorld,vNormal,vLocal;out vec4 fragColor;
uniform vec3 uBaseColor,uCamera,uLightDir;
uniform float uMetallic,uRoughness,uOpacity,uIOR,uDispersion,uNormalStrength,uTextureScale,uExposure,uLightIntensity,uAnisotropy;
uniform int uPattern,uEnvironment;
const float PI=3.14159265359;
vec3 unit(vec3 x,vec3 fallback){float s=dot(x,x);return s>1e-12?x*inversesqrt(s):fallback;}
float sat(float x){return clamp(x,0.,1.);}
float hash31(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float noise3(vec3 p){vec3 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hash31(a),hash31(a+vec3(1,0,0)),f.x),mix(hash31(a+vec3(0,1,0)),hash31(a+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(a+vec3(0,0,1)),hash31(a+vec3(1,0,1)),f.x),mix(hash31(a+vec3(0,1,1)),hash31(a+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=noise3(p)*a;p=p*2.03+vec3(7.1,4.7,9.3);a*=.5;}return s;}
float materialHeight(vec3 p){if(uPattern==1)return .5+.5*sin(p.y*33.+noise3(p*vec3(.8,5,5))*4.);if(uPattern==2)return smoothstep(.65,.96,abs(sin((p.x+p.y*.42)*5.+fbm(p*1.6)*12.)));if(uPattern==3)return noise3(p*14.)*.73+noise3(p*4.)*.27;if(uPattern==4)return .5+.25*sin(length(p.xz)*12.+p.y*4.)+.25*sin(p.x*7.+p.z*5.);return 0.;}
vec3 perturb(vec3 n,float h,float s){if(s<=0.||uPattern==0)return n;vec3 dx=dFdx(vWorld),dy=dFdy(vWorld),r1=cross(dy,n),r2=cross(n,dx);float det=dot(dx,r1);if(abs(det)<1e-9)return n;return unit(abs(det)*n-s*sign(det)*(dFdx(h)*r1+dFdy(h)*r2),n);}
float spot(vec3 d,vec3 axis,float power,float rough){float p=mix(power,2.,rough*rough);return pow(max(dot(d,unit(axis,vec3(0,1,0))),0.),p)*mix(1.,.32,rough);}
vec3 environment(vec3 d,float rough){d=unit(d,vec3(0,1,0));vec3 lo=vec3(.055,.065,.085),hi=vec3(.38,.43,.49),lamp=vec3(1.,.94,.83);if(uEnvironment==1){lo=vec3(.12,.054,.018);hi=vec3(.68,.36,.17);lamp=vec3(1,.67,.38);}if(uEnvironment==2){lo=vec3(.018,.038,.12);hi=vec3(.28,.52,.85);lamp=vec3(.62,.82,1);}if(uEnvironment==3){lo=vec3(.11,.13,.08);hi=vec3(.36,.60,.93);lamp=vec3(1,.9,.65);}
vec3 env=mix(lo,hi,pow(sat(d.y*.5+.5),.8));
if(uEnvironment==3){env+=lamp*4.2*spot(d,vec3(-.48,.72,.42),170.,rough);env+=vec3(.34,.32,.22)*pow(max(1.-abs(d.y),0.),5.);}
else {env+=lamp*3.0*spot(d,vec3(-.7,.8,.5),13.,rough);env+=vec3(.60,.78,1.)*2.3*spot(d,vec3(.8,.3,-.65),30.,rough);env+=vec3(1.)*.65*spot(d,vec3(.1,1,.1),6.,rough);float panel=1.-smoothstep(.10+rough*.17,.13+rough*.5,abs(d.x+.52));env+=vec3(1.5)*panel*smoothstep(-.3,.15,d.y)*smoothstep(-.65,.25,d.z)*(1.-rough*.6);}
return max(env,vec3(0.));}
vec3 fresnel(vec3 f0,float c){return f0+(1.-f0)*pow(1.-sat(c),5.);}
float masking(float n,float k){return n/max(n*(1.-k)+k,1e-5);}
// Two-interface spherical approximation; not geometric ray tracing for arbitrary meshes.
vec3 ray(vec3 i,vec3 n,float ior){vec3 t=refract(i,n,1./max(ior,1.001));if(dot(t,t)<1e-8)return reflect(i,n);t=unit(t,-n);vec3 exitN=unit(n-2.*dot(n,t)*t,-n);vec3 o=refract(t,-exitN,ior);return dot(o,o)>1e-8?unit(o,t):reflect(t,-exitN);}
vec3 transmissionEnv(vec3 d,float rough){vec3 e=environment(d,rough);float horizon=smoothstep(-.13,.13,d.y);float floorStripe=.5+.5*sin(12.*d.x/max(.4,abs(d.z)));float panel=smoothstep(.10,.16,abs(d.x+.18))*smoothstep(.12,.65,abs(d.z));vec3 studio=mix(vec3(.075,.09,.11)+floorStripe*.10,vec3(.45,.50,.56)+panel*.32,horizon);return mix(studio,e,.45+rough*.3);}
void main(){
float rough=clamp(uRoughness,.045,1.),metal=sat(uMetallic),opacity=sat(uOpacity),ior=clamp(uIOR,1.001,2.6);
vec3 base=pow(clamp(uBaseColor,0.,1.),vec3(2.2));float h=materialHeight(vLocal*clamp(uTextureScale,.1,20.));
if(uPattern==1){base*=mix(.6,1.12,h);rough=clamp(rough+.09*(h-.5),.045,1.);}if(uPattern==2)base=mix(base*1.06,base*.22,h*.85);if(uPattern==3)base*=mix(.5,1.34,h);if(uPattern==4)base*=mix(.82,1.13,h);
vec3 N=unit(vNormal,vec3(0,1,0));if(!gl_FrontFacing)N=-N;N=perturb(N,h,.018*clamp(uNormalStrength,0.,2.));
vec3 V=unit(uCamera-vWorld,N),L=unit(uLightDir,vec3(-.5,.7,.5)),H=unit(V+L,N);
float NoV=max(dot(N,V),1e-4),NoL=max(dot(N,L),0.),NoH=max(dot(N,H),0.),VoH=max(dot(V,H),0.);
float di=pow((ior-1.)/(ior+1.),2.);vec3 F0=mix(vec3(di),clamp(base,0.,1.),metal),F=fresnel(F0,VoH);
vec3 axis=abs(N.y)<.94?vec3(0,1,0):vec3(1,0,0);vec3 T=unit(cross(axis,N),vec3(1,0,0)),B=unit(cross(N,T),vec3(0,0,1));
float anis=clamp(uAnisotropy,0.,.9),alpha=rough*rough,aspect=sqrt(1.-.85*anis),ax=max(.002,alpha/aspect),ay=max(.002,alpha*aspect);
float hx=dot(H,T)/ax,hy=dot(H,B)/ay,d=hx*hx+hy*hy+NoH*NoH,D=1./max(PI*ax*ay*d*d,1e-6),k=pow(rough+1.,2.)/8.;
float G=masking(NoV,k)*masking(NoL,k);vec3 spec=clamp(D*G*F/max(4.*NoV*NoL,1e-5),vec3(0),vec3(100));vec3 diffuse=(1.-F)*(1.-metal)*base/PI;
vec3 direct=(diffuse+spec)*NoL*clamp(uLightIntensity,0.,5.)*vec3(1,.96,.89);
vec3 R=reflect(-V,N),Fv=fresnel(F0,NoV);vec3 env=environment(R,rough);vec3 color=direct+(1.-metal)*(1.-Fv)*base*environment(N,1.)*.68+env*Fv*(1.-.4*rough);
if(opacity<.999&&metal<.999){float disp=clamp(uDispersion,0.,1.)*.075;vec3 a=transmissionEnv(ray(-V,N,max(1.001,ior-disp)),rough),b=transmissionEnv(ray(-V,N,ior),rough),c=transmissionEnv(ray(-V,N,ior+disp),rough);vec3 transmitted=vec3(a.r,b.g,c.b)*mix(vec3(1),base,.22);vec3 glass=transmitted*(1.-Fv)+env*Fv+direct*Fv*.25;color=mix(color,glass,(1.-opacity)*(1.-metal));}
color=1.-exp(-max(color,vec3(0))*clamp(uExposure,.05,8.));fragColor=vec4(pow(clamp(color,0.,1.),vec3(1./2.2)),1.);
}`;
