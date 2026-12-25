import {PRESETS,validateMaterial,parseMaterial} from './materials.js';
import {STAGE,VERSION} from './author-version.js';
export const SCHEMA='matter.author.v3';
export const LIMITS=Object.freeze({documentBytes:1_100_000,nodes:24,depth:12,textureSide:128,history:24,historyBytes:4_000_000,importImageSide:1024});
export const clone=x=>JSON.parse(JSON.stringify(x));
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
export function num(x,min,max,label='number'){if(typeof x!=='number'||!Number.isFinite(x)||x<min||x>max)throw Error('Invalid '+label);return x;}
export function int(x,min,max,label){num(x,min,max,label);if(!Number.isInteger(x))throw Error('Invalid '+label);return x;}
export function hex(x){if(typeof x!=='string'||!/^#[0-9a-fA-F]{6}$/.test(x))throw Error('Invalid color');return x.toLowerCase();}
const plainText=x=>{if(typeof x!=='string'||!x.trim()||x.length>64||/[\x00-\x1f]/.test(x))throw Error('Invalid title');return x.trim();};
export function rgbaDecode(s){if(typeof s!=='string'||s.length%4!==0||!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(s))throw Error('Invalid base64');return Uint8Array.from(atob(s),c=>c.charCodeAt(0));}
export function rgbaEncode(a){let s='';for(let i=0;i<a.length;i+=4096)s+=String.fromCharCode(...a.slice(i,i+4096));return btoa(s);}
export function validateMap(m){if(!obj(m))throw Error('Invalid texture');let width=int(m.width,1,LIMITS.textureSide,'width'),height=int(m.height,1,LIMITS.textureSide,'height');if(typeof m.data!=='string'||m.data.length!==Math.ceil(width*height*4/3)*4)throw Error('Texture byte budget or length mismatch');if(rgbaDecode(m.data).length!==width*height*4)throw Error('Texture byte length mismatch');return {width,height,data:m.data};}
export const CHANNELS=['baseColor','roughness','metallic','normal','occlusion'];
export function validateGraph(g){
 if(!obj(g)||!Array.isArray(g.nodes)||g.nodes.length<1||g.nodes.length>LIMITS.nodes||typeof g.output!=='string')throw Error('Graph node budget or output invalid');
 const signatures={constant:0,checker:0,wave:0,noise:0,add:2,multiply:2,mix:3,invert:1};
 const by=new Map(),nodes=[];
 for(const n of g.nodes){if(!obj(n)||typeof n.id!=='string'||!/^n[0-9]{1,3}$/.test(n.id)||by.has(n.id)||!Object.hasOwn(signatures,n.op))throw Error('Unsupported or duplicate graph node');
 const a=Array.isArray(n.inputs)?n.inputs:[];if(a.length!==signatures[n.op]||a.some(x=>typeof x!=='string'))throw Error('Invalid graph input count');
 const out={id:n.id,op:n.op,inputs:a.slice()};if(n.op==='constant')out.value=num(n.value,0,1,'constant');if(['checker','wave','noise'].includes(n.op))out.scale=num(n.scale,1,32,'scale');nodes.push(out);by.set(out.id,out);}
 const seen=new Map(),order=[];
 function visit(id,depth){if(depth>LIMITS.depth)throw Error('Graph depth budget');if(!by.has(id))throw Error('Missing graph input');if(seen.get(id)===1)throw Error('Cyclic graph');if(seen.get(id)===2)return;seen.set(id,1);for(const i of by.get(id).inputs)visit(i,depth+1);seen.set(id,2);order.push(id);}
 visit(g.output,1);for(const n of nodes)visit(n.id,1); // validate even disconnected nodes
 // Recheck longest reachable path independently of DFS memo order.
 const depths=new Map();for(const id of order){const d=1+Math.max(0,...by.get(id).inputs.map(x=>depths.get(x)));if(d>LIMITS.depth)throw Error('Graph depth budget');depths.set(id,d);}
 return {nodes,output:g.output,order};
}
export const defaultGraph=()=>({nodes:[{id:'n1',op:'checker',inputs:[],scale:8},{id:'n2',op:'constant',inputs:[],value:.35},{id:'n3',op:'multiply',inputs:['n1','n2']}],output:'n3'});
export function validateDoc(x){
 if(!obj(x)||x.schema!==SCHEMA)throw Error('Unknown author schema');
 const d={schema:SCHEMA,title:plainText(x.title),material:validateMaterial(x.material)};
 if(x.procedural!=null){if(STAGE<1)throw Error('Feature unavailable');let p=x.procedural;if(!['checker','noise','marble','rings'].includes(p.kind))throw Error('Invalid procedural kind');d.procedural={kind:p.kind,seed:int(p.seed,0,2147483647,'seed'),size:int(p.size,16,128,'size'),scale:int(p.scale,1,32,'scale'),colorA:hex(p.colorA),colorB:hex(p.colorB)};}
 if(x.graph!=null){if(STAGE<2)throw Error('Feature unavailable');const {nodes,output}=validateGraph(x.graph);d.graph={nodes,output};}
 if(x.blend!=null){if(STAGE<3)throw Error('Feature unavailable');const b=x.blend;if(!['uniform','checker','height','graph'].includes(b.mask)||(b.mask==='graph'&&!d.graph))throw Error('Invalid blend mask');d.blend={color:hex(b.color),roughness:num(b.roughness,.045,1,'roughness'),metallic:num(b.metallic,0,1,'metallic'),amount:num(b.amount,0,1,'amount'),mask:b.mask,scale:num(b.scale,1,32,'mask scale')};}
 if(x.maps!=null){if(STAGE<4||!obj(x.maps))throw Error('Feature unavailable');d.maps={};for(const k of Object.keys(x.maps)){if(!CHANNELS.includes(k))throw Error('Unsupported map');d.maps[k]=validateMap(x.maps[k]);}}
 if(x.animation!=null){if(STAGE<6)throw Error('Feature unavailable');let a=x.animation;if(!['roughness','metallic','opacity'].includes(a.property)||!Array.isArray(a.keys)||a.keys.length<2||a.keys.length>12)throw Error('Invalid animation');let prev=-1;const keys=a.keys.map(k=>{const t=num(k.t,0,1,'key time');if(t<=prev)throw Error('Unsorted or duplicate keys');prev=t;return {t,value:num(k.value,a.property==='roughness'?.045:0,1,'key value')};});if(keys[0].t!==0||keys.at(-1).t!==1)throw Error('Animation endpoints required');d.animation={property:a.property,duration:num(a.duration,1,20,'duration'),keys,loop:!!a.loop};}
 if(JSON.stringify(d).length>LIMITS.documentBytes)throw Error('Document budget exceeded');return d;
}
export function newDoc(material=PRESETS[0]){return validateDoc({schema:SCHEMA,title:material.name,material:clone(material)});}
export function parseDoc(text){if(typeof text!=='string'||text.length>LIMITS.documentBytes)throw Error('Document too large');const o=JSON.parse(text);if(o?.schema===SCHEMA)return validateDoc(o);if(['matter.material.v1','matter.material.v2'].includes(o?.schema))return newDoc(parseMaterial(text));throw Error('Unsupported material schema');}
export function docJSON(doc){return JSON.stringify(validateDoc(doc));}
export class History{
 constructor(doc){this.current=validateDoc(doc);this.undoStack=[];this.redoStack=[];}
 push(doc){const d=validateDoc(doc);if(docJSON(d)===docJSON(this.current))return false;this.undoStack.push(this.current);this.current=d;this.redoStack=[];this.trim();return true;}
 trim(){let sum=[...this.undoStack,...this.redoStack].reduce((n,x)=>n+docJSON(x).length,0);while(this.undoStack.length+this.redoStack.length>LIMITS.history||sum>LIMITS.historyBytes){const s=this.undoStack.length?this.undoStack:this.redoStack;sum-=docJSON(s.shift()).length;}}
 undo(){if(!this.undoStack.length)return false;this.redoStack.push(this.current);this.current=this.undoStack.pop();this.trim();return true;}
 redo(){if(!this.redoStack.length)return false;this.undoStack.push(this.current);this.current=this.redoStack.pop();this.trim();return true;}
}
export class Recovery{
 constructor(store){this.store=store;this.slot='matter.author.draft.v3';this.lastRaw=undefined;}
 read(){const s=this.store.getItem(this.slot);this.lastRaw=s;if(!s)return null;const x=JSON.parse(s);if(x.schema!=='matter.author.recovery.v1')throw Error('Unknown recovery');return {draft:validateDoc(x.draft),saved:validateDoc(x.saved),updatedAt:x.updatedAt};}
 write(draft,saved){const value=JSON.stringify({schema:'matter.author.recovery.v1',draft:validateDoc(draft),saved:validateDoc(saved),updatedAt:new Date().toISOString()});const prior=this.store.getItem(this.slot);if(this.lastRaw!==undefined&&prior!==this.lastRaw)throw Error('Another tab changed the draft; export current edits');this.store.setItem(this.slot,value);if(this.store.getItem(this.slot)!==value)throw Error('Draft readback mismatch');this.lastRaw=value;}
}
export function sampleAnimation(a,seconds){let t=seconds/a.duration;t=a.loop?((t%1)+1)%1:Math.max(0,Math.min(1,t));for(let i=1;i<a.keys.length;i++){const k=a.keys[i],p=a.keys[i-1];if(t<=k.t)return p.value+(k.value-p.value)*(t-p.t)/(k.t-p.t);}return a.keys.at(-1).value;}
