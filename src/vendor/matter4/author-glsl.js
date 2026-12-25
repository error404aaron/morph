import {validateGraph,validateDoc} from './author-contract.js';
import {FRAGMENT} from './shaders.js';
import {effectShader} from './effect-shaders.js';
export const AUTHOR_GLSL_INTERFACE='matter.glsl.author.v1';
const f=x=>Number(x).toFixed(6);
const linear=h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2));
export function compileGraph(graph){
 const g=validateGraph(graph),by=new Map(g.nodes.map(n=>[n.id,n]));const lines=[];
 for(const id of g.order){const n=by.get(id),a=n.inputs.map(x=>'a_'+x);let exp;
 switch(n.op){case 'constant':exp=f(n.value);break;case 'checker':exp='mod(floor(uv.x*'+f(n.scale)+')+floor(uv.y*'+f(n.scale)+'),2.0)';break;case 'wave':exp='0.5+0.5*sin((uv.x+uv.y)*'+f(n.scale)+'*6.283185)';break;case 'noise':exp='fract(sin(dot(floor(uv*'+f(n.scale)+'),vec2(12.9898,78.233)))*43758.5453)';break;case 'add':exp=a[0]+'+'+a[1];break;case 'multiply':exp=a[0]+'*'+a[1];break;case 'mix':exp='mix('+a.join(',')+')';break;case 'invert':exp='1.0-'+a[0];break;default:throw Error('Unknown op');}
 lines.push('float a_'+id+'=clamp('+exp+',0.0,1.0);');}
 return 'float matterGraph(vec2 uv){\n'+lines.join('\n')+'\nreturn a_'+g.output+';\n}';
}
export function assembleAuthorShader(doc,fx){const d=validateDoc(doc);let base=fx?effectShader(fx):FRAGMENT;
 const uniform='uniform sampler2D aBaseMap,aRoughMap,aMetalMap,aNormalMap,aOcclusionMap,aProcMap;\n';
 const helpers='vec2 matterUV(vec3 p){vec3 q=normalize(p+vec3(0.000001));return vec2(atan(q.z,q.x)/6.283185+0.5,asin(clamp(q.y,-1.0,1.0))/3.141592+0.5);}\n'+(d.graph?compileGraph(d.graph):'');
 let code='vec2 auv=matterUV(vLocal);\n';
 if(d.procedural)code+='base*=pow(texture(aProcMap,auv).rgb,vec3(2.2));\n';
 if(d.maps?.baseColor)code+='base*=pow(texture(aBaseMap,auv).rgb,vec3(2.2));\n';
 if(d.maps?.roughness)code+='rough=clamp(rough*texture(aRoughMap,auv).r,0.045,1.0);\n';
 if(d.maps?.metallic)code+='metal=clamp(metal*texture(aMetalMap,auv).r,0.0,1.0);\n';
 if(d.graph)code+='float ag=matterGraph(auv);base*=mix(0.25,1.0,ag);\n';
 if(d.blend){const b=d.blend,k=b.mask==='uniform'?'1.0':b.mask==='checker'?'mod(floor(auv.x*'+f(b.scale)+')+floor(auv.y*'+f(b.scale)+'),2.0)':b.mask==='height'?'smoothstep(0.2,0.8,auv.y)':'ag';code+='float ab=clamp('+k+'*'+f(b.amount)+',0.0,1.0);base=mix(base,vec3('+linear(b.color).map(f).join(',')+'),ab);rough=mix(rough,'+f(b.roughness)+',ab);metal=mix(metal,'+f(b.metallic)+',ab);\n';}
 // Compose after legacy patterns and before legacy normal and BRDF calculation.
 base=base.replace('const float PI',uniform+'\nconst float PI').replace('void main(){',helpers+'\nvoid main(){').replace('vec3 N=unit(vNormal',code+'\nvec3 N=unit(vNormal');
 if(d.maps?.normal)base=base.replace('vec3 V=unit(uCamera','vec3 an=texture(aNormalMap,auv).xyz*2.0-1.0;vec3 at=unit(cross(abs(N.y)<.95?vec3(0,1,0):vec3(1,0,0),N),vec3(1,0,0));vec3 abt=unit(cross(N,at),vec3(0,0,1));N=unit(mat3(at,abt,N)*an,N);\nvec3 V=unit(uCamera');
 if(d.maps?.occlusion)base=base.replace('color=1.-exp(','color*=mix(0.25,1.0,texture(aOcclusionMap,auv).r);\ncolor=1.-exp(');
 return base;
}
