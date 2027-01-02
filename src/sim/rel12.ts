import { PR, PR_ALL } from './plants';

/**
 * v12 is built in nine releases from one source. This number says how far this build goes: which plant scenes and seeds it
 * offers and which plant rules its new worlds start with. A save keeps the rules it was made with.
 */
export const REL12: number = 9;
const RULE_FROM: [number, number][] = [[PR.grow, 2], [PR.root, 3], [PR.carry, 4], [PR.adapt, 5], [PR.seed, 6], [PR.compete, 7], [PR.cycle, 8], [PR.niche, 9], [PR.rare, 9]]; // v13 adds `niche` and v14 `rare` to what new worlds start with
export const plantRulesOf = (rel: number): number => RULE_FROM.reduce((a, [bit, from]) => (rel >= from ? a | bit : a), 0) & PR_ALL;
