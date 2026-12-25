/** MATTER 4.0 scalar-terrain bridge, independent of the simulation. Frozen source and pins in vendor/matter4/SOURCE.json. */
import { instantiate, validate, deserialize, serialize, featureNames, createEnvelope, readEnvelope, materialIdentity, SDK_VERSION, type MaterialDoc } from '../vendor/matter4/material-sdk.js';
import { SHADER_LIBRARY_VERSION, capabilityReport } from '../vendor/matter4/shader-library.js';
import { FRAGMENT } from '../vendor/matter4/shaders.js';
export { SDK_VERSION, SHADER_LIBRARY_VERSION, capabilityReport };
export const MATTER_SOURCE_COMMIT = '1ad4134ee2301205fe056c2cffc6a19f6696f9a9';
export const MATTER_TERRAIN_RELEASE = '4.0.0';
const roughness = [0.82, 0.72, 0.9, 0.84] as const;
const clamp01 = (x:number) => Math.min(1, Math.max(0,x));
export function encodeTerrainColor(linear:readonly number[]):string {
  if (linear.length!==3 || !linear.every(Number.isFinite)) throw Error('Invalid linear terrain colour');
  return '#'+linear.map(x=>Math.round(clamp01(x)**(1/2.2)*255).toString(16).padStart(2,'0')).join('');
}
export function builtinTerrain(landscape:number,name:string,linear:readonly number[]):MaterialDoc {
  const d=instantiate('Ceramic',name);
  d.material={...d.material,name,color:encodeTerrainColor(linear),metallic:0,roughness:roughness[landscape]??roughness[0]};
  return checkedTerrain(d);
}
export function checkedTerrain(input:unknown):MaterialDoc {
  const d=validate(input), unsupported=featureNames(d);
  if (unsupported.length || d.material.textureScale!==1) throw Error('Terrain scalar subset only; unsupported: '+[...unsupported,...(d.material.textureScale!==1?['textureScale']:[])].join(', '));
  return d;
}
export function terrainCoefficients(doc:MaterialDoc) {
  const m=checkedTerrain(doc).material;
  const rgb=[1,3,5].map(i=>(parseInt(m.color.slice(i,i+2),16)/255)**2.2);
  return {color:new Float32Array(rgb),roughness:m.roughness,metallic:m.metallic,ior:m.ior};
}
export async function importTerrainMaterial(text:string):Promise<MaterialDoc> {
  if (typeof text!=='string'||new TextEncoder().encode(text).length>16384) throw Error('Terrain file exceeds 16 KiB scalar budget');
  const data=JSON.parse(text);
  return checkedTerrain(data.schema==='matter.interchange.v1'?(await readEnvelope(text)).document:deserialize(text));
}
export async function exportTerrainMaterial(doc:MaterialDoc) {
  const d=checkedTerrain(doc);
  return {text:JSON.stringify(await createEnvelope(d,MATTER_TERRAIN_RELEASE),null,2),identity:await materialIdentity(d),canonical:serialize(d)};
}
// Exact frozen GLSL functions, renamed only for symbol isolation. Anchors fail closed on incompatible SDK upgrade.
function shaderLine(name:string):string {
  const lines=FRAGMENT.split('\n').filter(x=>x.startsWith(name));
  if(lines.length!==1) throw Error('MATTER GLSL contract changed: '+name);
  return lines[0];
}
const sat=shaderLine('float sat(float x)').replaceAll('sat(', 'matterSat9(');
const fresnel=shaderLine('vec3 fresnel(vec3 f0,float c)').replaceAll('fresnel(', 'matterFresnel9(').replaceAll('sat(', 'matterSat9(');
const masking=shaderLine('float masking(float n,float k)').replaceAll('masking(', 'matterMask9(');
/** MORPH adapter: isotropic MATTER direct BRDF plus host sky radiance approximation. No texture, extra draw or independent render target. */
export const MATTER9_BRDF = `
${sat}
${fresnel}
${masking}
uniform vec4 u_matter9; // roughness, metallic, IOR, custom material selected
uniform vec3 u_matterRGB9;
vec3 matterTerrain9(vec3 alb, vec3 N, vec3 V, vec3 skyAmb) {
  // Keep host height/slope/strata variation but map it onto the admitted SDK albedo. Built-in values preserve
  // the original linear palette (up to gamma-2.2 8-bit quantisation); custom material replaces hue.
  vec3 base;
  if (u_matter9.w > 0.5) {
    float v = dot(alb, vec3(0.2126,0.7152,0.0722)) / max(dot(u_terA9.rgb, vec3(0.2126,0.7152,0.0722)), 0.01);
    base = clamp(u_matterRGB9 * clamp(v, 0.0, 4.0), 0.0, 1.0);
  } else {
    base = clamp(alb * u_matterRGB9 / max(u_terA9.rgb, vec3(0.01)), 0.0, 1.0);
  }
  float rough = clamp(u_matter9.x, 0.045, 1.0), metal = matterSat9(u_matter9.y);
  vec3 L = normalize(u_sun9), H = normalize(V + L + vec3(1e-8));
  float NoV=max(dot(N,V),1e-4), NoL=max(dot(N,L),0.0), NoH=max(dot(N,H),0.0), VoH=max(dot(V,H),0.0);
  float di=pow((u_matter9.z-1.0)/(u_matter9.z+1.0),2.0);
  vec3 F0=mix(vec3(di),base,metal), F=matterFresnel9(F0,VoH);
  // MATTER isotropic a = rough^2, GGX D and Schlick G; avoid tangent axes for terrain.
  float a=max(0.002,rough*rough), a2=a*a, den=NoH*NoH*(a2-1.0)+1.0;
  float D=a2/max(3.14159265359*den*den,1e-6), k=pow(rough+1.0,2.0)/8.0;
  float G=matterMask9(NoV,k)*matterMask9(NoL,k);
  vec3 spec=clamp(D*G*F/max(4.0*NoV*NoL,1e-5),vec3(0.0),vec3(100.0));
  vec3 diffuse=(1.0-F)*(1.0-metal)*base/3.14159265359;
  vec3 direct=(diffuse+spec)*NoL*3.9269908*u_sunA9.rgb;
  vec3 R=reflect(-V,N), Fv=matterFresnel9(F0,NoV);
  // Host sky/ground radiance approximation, no extra environment texture reads and no recursive terrain.
  vec3 env=mix(u_skyC9.rgb,u_skyA9.rgb,clamp(R.y*0.5+0.5,0.0,1.0));
  env=mix(env,u_skyB9.rgb,0.35*rough);
  return max(vec3(0.0),direct+(1.0-metal)*(1.0-Fv)*base*skyAmb*0.6+env*Fv*(1.0-0.4*rough));
}
`;
