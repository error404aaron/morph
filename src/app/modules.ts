/**
 * v15: everything MORPH is made of, in one list. What each part does, since when, which layer of a world and which part of a step is its own, and what
 * it may cost. The Checks page shows it, the tests walk it, and a new part is not finished before it stands here.
 */
export interface Module {
  id: string; name: string; since: string;
  kind: 'world' | 'picture' | 'app';
  what: string;
  /** Layer in `world.ext`, and the part of a step (sim/step.ts PARTS) that is its own. */
  layer?: 'fluid' | 'plants' | 'env' | 'life' | 'strikes';
  step?: string;
  /** The most it may take: ms of one tick for a world part, share of a frame in percent for a picture part. EMU figures; a phone is measured in Checks. */
  budget?: number;
  /** How it is switched off, and that the world or the picture is then what it was before the part existed. */
  off: string;
  file: string;
}
export const MODULES: Module[] = [
  { id: 'matter', name: 'Matter and heat', since: 'v1', kind: 'world', what: 'Grains, crystals, replicators, mesh and walls on a grid of 128 by 176, and the warmth between them.', step: 'matter', budget: 1.2, off: 'never: it is the world', file: 'sim/step.ts' },
  { id: 'fluid', name: 'Water, oil, ice and steam', since: 'v11', kind: 'world', what: 'Flow, pressure, soaking, freezing, boiling, wearing away. Counted exactly.', layer: 'fluid', step: 'fluid', budget: 2.6, off: 'a scene without the layer', file: 'sim/fluid.ts' },
  { id: 'plants', name: 'Plants', since: 'v12', kind: 'world', what: 'Roots, stems, leaves, flowers and seeds, sap and sugar, light and shade, genes.', layer: 'plants', step: 'plants', budget: 0.9, off: 'a scene without the layer', file: 'sim/plants.ts' },
  { id: 'env', name: 'Weather and seasons', since: 'v13', kind: 'world', what: 'Wind, rain, snow, damp air, day and year, soil that washes away.', layer: 'env', step: 'env', budget: 0.4, off: 'eight switches in Weather', file: 'sim/env.ts' },
  { id: 'life', name: 'Structure, threads, genes and own rules', since: 'v14', kind: 'world', what: 'Walls that carry load, crack and heal, webs that trade, replicators that evolve, rules a person writes.', layer: 'life', step: 'life', budget: 0.45, off: 'switches in the structure sheet', file: 'sim/life.ts' },
  { id: 'strikes', name: 'Strikes that act', since: 'v14', kind: 'world', what: 'Lightning that burns dry plants, melts sand and boils water.', layer: 'strikes', step: 'strikes', budget: 0.1, off: 'Weather, Lightning; off until switched on', file: 'sim/strike.ts' },
  { id: 'surface', name: 'Surface engine', since: 'v4 to v8', kind: 'picture', what: 'Relief, materials, light, sparks, glints, resolution that follows the phone.', budget: 100, off: 'Look: Classic draws without it', file: 'engine/renderer.ts' },
  { id: 'scenery', name: 'Sky and landscape', since: 'v9', kind: 'picture', what: 'Hills, clouds, vegetation and weather round the glass.', budget: 25, off: 'Look, v9 environment', file: 'engine/sky9.ts' },
  { id: 'light', name: 'Light effects', since: 'v10', kind: 'picture', what: 'Reflections, shadows in corners, light in the air, refraction.', budget: 20, off: 'Look, v10 graphics', file: 'engine/fx10.ts' },
  { id: 'water-look', name: 'Water, ice and steam, drawn', since: 'v11', kind: 'picture', what: 'One sheet over the scene.', layer: 'fluid', budget: 12, off: 'a scene without water', file: 'engine/water11.ts' },
  { id: 'plants-look', name: 'Plants, drawn', since: 'v12', kind: 'picture', what: 'Stems, leaves, roots and their shadows.', layer: 'plants', budget: 15, off: 'a scene without plants', file: 'engine/plants12.ts' },
  { id: 'weather-look', name: 'Weather, drawn', since: 'v13', kind: 'picture', what: 'Sky, drops, flakes, lying snow, bedrock, the light of the hour.', layer: 'env', budget: 10, off: 'Weather, Show the sky', file: 'engine/weather13.ts' },
  { id: 'open-sky', name: 'Weather over the whole screen', since: 'v14', kind: 'picture', what: 'The sky behind and rain before the controls.', layer: 'env', budget: 8, off: 'Weather, Fill the screen', file: 'engine/open14.ts' },
  { id: 'storm', name: 'Lightning', since: 'v14', kind: 'picture', what: 'Bolts and the light they throw, at most two flashes a second.', layer: 'env', budget: 2, off: 'Weather, Lightning; off until switched on', file: 'engine/storm14.ts' },
  { id: 'structure-look', name: 'Structure and threads, drawn', since: 'v14', kind: 'picture', what: 'Masonry, cracks, load, threads in the ground.', layer: 'life', budget: 8, off: 'a scene without structure', file: 'engine/life14.ts' },
  { id: 'fire-look', name: 'Fire and glass, drawn', since: 'v14', kind: 'picture', what: 'Flames, smoke, melted sand.', layer: 'strikes', budget: 5, off: 'no strikes, no fire', file: 'engine/strike14.ts' },
  { id: 'auto', name: 'Auto quality', since: 'v7, v10', kind: 'app', what: 'Fewer pixels when frames come late, in small steps.', off: 'Speed: any fixed level', file: 'render/quality.ts' },
  { id: 'governor', name: 'Governor', since: 'v15', kind: 'app', what: 'Slows time, never the result, when the simulation is what takes too long; rests when nothing moves.', off: 'Speed, Keep pace', file: 'app/governor.ts' },
  { id: 'editor', name: 'Scene editor', since: 'v15', kind: 'app', what: 'Scenes of your own, kept as a short list.', off: 'not opened, not running', file: 'app/editor.ts' },
  { id: 'files', name: 'Saves and files', since: 'v1, v15', kind: 'app', what: 'Autosaves, slots, files in and out, each checked before it runs.', off: 'not used, not running', file: 'app/files.ts' },
  { id: 'recovery', name: 'Recovery', since: 'v15', kind: 'app', what: 'Three autosaves in turn, a safe start, damaged saves set aside.', off: 'always there', file: 'app/recovery.ts' },
  { id: 'offline', name: 'Offline', since: 'v1', kind: 'app', what: 'The whole app kept on the phone.', off: 'always there', file: 'sw-template.js' },
  { id: 'checks', name: 'Checks', since: 'v6, v15', kind: 'app', what: 'Reference answers, memory, storage, costs, benchmarks.', off: 'not opened, not running', file: 'app/diagnostics.ts' },
];
