// Writes the reference answers the Checks page compares with. tools/t scripts/v15-answers.ts > src/app/answers.json
import { getExperiment } from '../src/sim/experiments'; import { step } from '../src/sim/step'; import { hashWorld } from '../src/sim/hash';
const ticks = 90, hash: Record<string, string> = {};
for (const id of ['crystal-garden', 'healing-bridge', 'replicator-soup', 'hourglass', 'glacier', 'meadow', 'pond', 'snowfield', 'seasons', 'valley', 'threads', 'givers', 'city']) { let w; try { w = getExperiment(id).build(1); } catch { continue; } for (let i = 0; i < ticks; i++) step(w); hash[id] = hashWorld(w); }
console.log(JSON.stringify({ ticks, hash }, null, 1));
