// World hashes at tick 600, seed 1, for the six experiments (the sim is untouched, so these must equal v3 to v6).
import { Engine } from '../src/sim/engine';
for (const id of ['crystal-garden', 'healing-bridge', 'fire-lattice', 'replicator-soup', 'avalanche', 'selection-pressure']) {
  const e = new Engine(id, 1);
  for (let i = 0; i < 600; i++) e.tick();
  console.log(id, e.world.tick, e.hash());
}
