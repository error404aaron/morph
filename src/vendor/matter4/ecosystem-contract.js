import {validateDoc,docJSON,parseDoc,LIMITS,rgbaDecode,rgbaEncode} from './author-contract.js';
export const EXCHANGE_SCHEMA='matter.interchange.v1', MAX_JSON=2_400_000;
export const COLOR_CONTRACT=Object.freeze({baseColor:'gamma-2.2 RGB (MATTER legacy approximation, not IEC sRGB)',dataMaps:'linear scalar/normal data',projection:'normalized local-position spherical UV',alpha:'opaque PRISM subset only'});
export function canonical(value){
 let nodes=0;
 function visit(x,depth){
  if(++nodes>5000||depth>32)throw Error('Canonical complexity budget');
  if(x===null||typeof x==='boolean'||typeof x==='string')return x;
  if(typeof x==='number'&&Number.isFinite(x))return Object.is(x,-0)?0:x;
  if(Array.isArray(x))return x.map(y=>visit(y,depth+1));
  if(x&&typeof x==='object'&&[Object.prototype,null].includes(Object.getPrototypeOf(x))){const r=Object.create(null);for(const k of Object.keys(x).sort()){if(['__proto__','constructor','prototype'].includes(k))throw Error('Unsafe key');r[k]=visit(x[k],depth+1);}return r;}
  throw Error('Non-JSON value');
 }
 const s=JSON.stringify(visit(value,0));if(new TextEncoder().encode(s).length>MAX_JSON)throw Error('Canonical byte budget');return s;
}
export async function sha256(value){const b=typeof value==='string'?new TextEncoder().encode(value):value;return [...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');}
export function strictDoc(input){const raw=canonical(input);const d=validateDoc(input);for(const m of Object.values(d.maps||{}))if(rgbaEncode(rgbaDecode(m.data))!==m.data)throw Error('Noncanonical map base64');if(raw!==canonical(d))throw Error('Unknown or noncanonical document fields');return d;}
export function importNative(text){if(typeof text!=='string'||new TextEncoder().encode(text).length>LIMITS.documentBytes)throw Error('Native document size');const o=JSON.parse(text);if(o.schema==='matter.author.v3')return strictDoc(o);return strictDoc(parseDoc(text));}
export async function materialIdentity(d){return sha256(canonical(strictDoc(d)));}
export async function createEnvelope(input,release){const document=strictDoc(input);if(typeof release!=='string'||!/^\d+\.\d+\.\d+$/.test(release))throw Error('Invalid release');const assets=[];for(const k of Object.keys(document.maps||{}).sort()){const m=document.maps[k];assets.push({channel:k,width:m.width,height:m.height,encoding:'rgba8-base64',sha256:await sha256(rgbaDecode(m.data))});}const envelope={schema:EXCHANGE_SCHEMA,release,document,documentSHA256:await materialIdentity(document),assets,colorContract:COLOR_CONTRACT};return {...envelope,envelopeSHA256:await sha256(canonical(envelope))};}
export async function readEnvelope(text){if(typeof text!=='string'||new TextEncoder().encode(text).length>MAX_JSON)throw Error('Envelope budget');const o=JSON.parse(text);if(o?.schema!==EXCHANGE_SCHEMA)throw Error('Unknown envelope');const rebuilt=await createEnvelope(o.document,o.release);if(canonical(rebuilt)!==canonical(o))throw Error('Envelope integrity or compatibility mismatch');return rebuilt;}
export function featureNames(d){const x=strictDoc(d),m=x.material;return [...(m.effect?['effect']:[]),...(m.pattern?['legacy-pattern']:[]),...(m.opacity!==1?['transparency']:[]),...(m.ior!==1.5?['ior']:[]),...(m.dispersion?['dispersion']:[]),...(m.normalStrength?['normal-perturbation']:[]),...(m.anisotropy?['anisotropy']:[]),...(x.procedural?['procedural']:[]),...(x.graph?['graph']:[]),...(x.blend?['blend']:[]),...(x.animation?['animation']:[]),...Object.keys(x.maps||{}).sort().map(k=>'map:'+k)];}
