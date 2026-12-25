// Platform-neutral ES modules, no document, storage or renderer dependency.
import {newDoc,docJSON,History,LIMITS,validateGraph,sampleAnimation} from './author-contract.js';
import {PRESETS,validateMaterial,materialJSON} from './materials.js';
import {strictDoc,canonical,importNative,materialIdentity,createEnvelope,readEnvelope,featureNames,COLOR_CONTRACT} from './ecosystem-contract.js';
export const SDK_VERSION='1.0.0';
export {PRESETS,LIMITS,validateGraph,sampleAnimation,validateMaterial,materialJSON,strictDoc as validate,canonical as canonicalJSON,materialIdentity,createEnvelope,readEnvelope,featureNames,COLOR_CONTRACT,History};
export function instantiate(preset='Polished metal',title){const m=PRESETS.find(x=>x.name===preset);if(!m)throw Error('Unknown preset');const d=newDoc(m);if(title!==undefined)d.title=title;return strictDoc(d);}
export const deserialize=importNative;
export const serialize=doc=>canonical(strictDoc(doc));
export function migrate(text){const doc=importNative(text);return {schema:doc.schema,document:doc,canonical:serialize(doc)};}
