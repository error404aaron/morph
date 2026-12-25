import { describe,it,expect } from 'vitest';
import { builtinTerrain,terrainCoefficients,checkedTerrain,importTerrainMaterial,exportTerrainMaterial,SDK_VERSION,SHADER_LIBRARY_VERSION,MATTER9_BRDF } from '../src/engine/matter9';
import { FX9,LANDSCAPES,fx9Defines,TERRAIN9_FN,SKY9_BAKE_FS } from '../src/engine/sky9';
import { instantiate,materialIdentity } from '../src/vendor/matter4/material-sdk.js';
import { BG_FS } from '../src/engine/shaders/passes';
import { ENV8_BAKE_FS } from '../src/engine/shaders/common';
describe('MATTER 4.0 terrain adapter (actual MORPH v9)',()=>{
 it('pins SDK and GLSL, validates all four host landscape materials',()=>{
   expect(SDK_VERSION).toBe('1.0.0'); expect(SHADER_LIBRARY_VERSION).toBe('1.0.0');
   for (const [i,L] of LANDSCAPES.entries()) {
    const d=builtinTerrain(i,L.name,L.low), m=terrainCoefficients(d);
    expect(d.material.name).toBe(L.name);
    expect(m.metallic).toBe(0); expect(m.roughness).toBeGreaterThanOrEqual(.72);
    expect(m.roughness).toBeLessThanOrEqual(.9);
    for(const [j,v] of m.color.entries()) expect(Math.abs(v-L.low[j])).toBeLessThan(.004);
   }
 });
 it('keeps original shader when off and no MATTER define without terrain+sky',()=>{
   expect(fx9Defines(0)).toBe('');
   expect(fx9Defines(FX9.matter)).toBe('');
   expect(fx9Defines(FX9.sky|FX9.matter)).not.toContain('V9_MATTER');
   expect(fx9Defines(FX9.sky|FX9.terrain)).not.toContain('V9_MATTER');
   expect(fx9Defines(FX9.sky|FX9.terrain|FX9.matter)).toContain('#define V9_MATTER 1');
 });
 it('uses frozen MATTER Fresnel and masking in actual backdrop, sky bake, reflection bake',()=>{
   expect(MATTER9_BRDF).toContain('matterFresnel9');expect(MATTER9_BRDF).toContain('matterMask9');
   for(const source of [TERRAIN9_FN, BG_FS,ENV8_BAKE_FS,SKY9_BAKE_FS]) {
      expect(source).toContain('#ifdef V9_MATTER');
      expect(source).toContain('matterTerrain9(alb');
   }
 });
 it('round-trips native portable material with digest verified by frozen SDK',async()=>{
   const m=instantiate('Gold'), e=await exportTerrainMaterial(m);
   expect(e.identity).toBe(await materialIdentity(m));
   expect(await importTerrainMaterial(e.text)).toEqual(m);
   const wrong=JSON.parse(e.text);wrong.document.material.roughness=.7;
   await expect(importTerrainMaterial(JSON.stringify(wrong))).rejects.toThrow();
 });
 it('accepts scalar native and rejects transparency, texture pattern, malformed input',async()=>{
   const m=instantiate('Gold');
   expect(await importTerrainMaterial(JSON.stringify(m))).toEqual(m);
   expect(()=>checkedTerrain(instantiate('Glass'))).toThrow();
   expect(()=>checkedTerrain(instantiate('Granite'))).toThrow();
   expect(()=>checkedTerrain({...m,extra:true})).toThrow();
   await expect(importTerrainMaterial('x'.repeat(16385))).rejects.toThrow('16 KiB');
 });
 it('never modifies host simulation data; input remains unchanged and values finite',()=>{
   const m=instantiate('Gold'), snapshot=JSON.stringify(m);
   const c=terrainCoefficients(m); expect(JSON.stringify(m)).toBe(snapshot);
   expect([...c.color].every(Number.isFinite)).toBe(true);
   expect(c.metallic).toBe(1);
 });
});
