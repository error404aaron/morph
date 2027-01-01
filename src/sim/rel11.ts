import { FR, FR_ALL } from './fluid';

/**
 * v11 is built in ten releases from one source. This number says how far this build goes: which water scenes and brushes
 * it offers and which liquid rules its new worlds start with. A save keeps the rules it was made with.
 */
export const REL11: number = 10;
const RULE_FROM: [number, number][] = [[FR.tension, 3], [FR.seep, 4], [FR.drag, 4], [FR.heat, 5], [FR.phase, 6], [FR.erode, 7], [FR.react, 8], [FR.pour, 10], [FR.topple, 10]];
export const rulesOf = (rel: number): number => RULE_FROM.reduce((a, [bit, from]) => (rel >= from ? a | bit : a), 0) & FR_ALL;
