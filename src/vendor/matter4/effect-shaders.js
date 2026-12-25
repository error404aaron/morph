import {FRAGMENT} from './shaders.js';
import {EFFECTS} from './effect-contracts.js';
import {SPECS} from './effect-snippets.js';
const uniforms=`uniform float uFxStrength,uFxP1,uFxP2;uniform int uFxVariant,uFxQuality,uPlaneCount;uniform vec4 uGemPlanes[64];`;
const optical=`
vec3 traceOptical(vec3 incident,vec3 entryN,float ior,out float travelled){
 travelled=0.;ior=clamp(ior,1.001,2.6);
 if(uPlaneCount==0){travelled=1.25*max(.05,abs(dot(incident,entryN)));return ray(incident,entryN,ior);}
 vec3 dir=refract(incident,entryN,1./ior);
 if(dot(dir,dir)<1e-8)return reflect(incident,entryN);
 dir=unit(dir,-entryN);vec3 pos=vWorld+dir*.001;
 for(int bounce=0;bounce<4;bounce++){
  if(bounce>=uFxQuality)break;
  float nearest=1000.;vec3 face=entryN;
  for(int j=0;j<64;j++){if(j>=uPlaneCount)break;vec4 plane=uGemPlanes[j];float denom=dot(plane.xyz,dir);if(denom>1e-5){float dist=(plane.w-dot(plane.xyz,pos))/denom;if(dist>.0005&&dist<nearest){nearest=dist;face=plane.xyz;}}}
  if(nearest>=999.)break;
  travelled+=nearest;pos+=dir*nearest;
  vec3 exitRay=refract(dir,-face,ior);
  if(dot(exitRay,exitRay)>1e-8)return unit(exitRay,dir);
  dir=unit(reflect(dir,face),-face);pos+=dir*.001;
 }
 return unit(dir,reflect(incident,entryN));
}
vec3 advancedTransmission(vec3 direction,float roughness){
 vec3 d=unit(direction,vec3(0,1,0));
 vec3 c=environment(d,roughness)*.48;
 float w=.04+roughness*.55;
 float panel=(1.-smoothstep(.12,.12+w,abs(d.x+.38)))*smoothstep(-.05,.15,d.y);
 float strip=(1.-smoothstep(.045,.045+w,abs(d.z-.55)))*smoothstep(-.35,.20,d.y);
 float rim=pow(max(0.,dot(d,unit(vec3(.7,.45,-.6),vec3(0,1,0)))),30.);
 vec3 neutral=mix(vec3(.008,.012,.022),vec3(.22,.28,.37),smoothstep(-.10,.32,d.y));
 return neutral+c+vec3(3.5,3.1,2.8)*panel+vec3(1.2,1.8,3.4)*strip+vec3(2.4)*rim;
}
`;
export function effectShader(id){
 const effect=EFFECTS.find(e=>e.id===id),spec=SPECS[id];if(!effect||!spec)throw Error('Unknown effect');
 let s=FRAGMENT.replace('const float PI',uniforms+'\nconst float PI');
 if(spec.optical)s=s.replace('void main(){',optical+'\nvoid main(){');
 if(spec.helpers)s=s.replace('void main(){',spec.helpers+'\nvoid main(){');
 if(spec.pre)s=s.replace('vec3 N=unit(vNormal',spec.pre+'\nvec3 N=unit(vNormal');
 if(spec.normal)s=s.replace('vec3 V=unit(uCamera',spec.normal+'\nvec3 V=unit(uCamera');
 if(spec.tangent)s=s.replace('float anis=clamp',spec.tangent+'\nfloat anis=clamp');
 if(spec.after)s=s.replace('color=1.-exp(',spec.after+'\ncolor=1.-exp(');
 return s;
}
