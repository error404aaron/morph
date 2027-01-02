"""Takes eight weather effects out of a copy of the simulation, one line each. python3 -I mutants.py <copy of the repository>; then run its v13 tests:
npx --no-install vitest run tests/v13.test.ts tests/v13-rules.test.ts tests/v13-hands.test.ts tests/v13-year.test.ts tests/v13-kinds.test.ts --testTimeout=600000
On Jan 2 2027 all 43 passed with every one of these taken out."""
import sys
R = sys.argv[1]
E, P = R + '/src/sim/env.ts', R + '/src/sim/plants.ts'
def sub(p, a, b):
    s = open(p).read(); assert s.count(a) == 1, (p, a); open(p, 'w').write(s.replace(a, b))
sub(P, "if (pull > holds && nextInt(p.rng, 90) === 0) {", "if (false && pull > holds && nextInt(p.rng, 90) === 0) {")  # storms tear no leaves
sub(P, "if (pull > holds * 3) hurt += 2;", "")  # storms break no stems
sub(P, "const thirstOf = e && e.rules & EV.eco ? 128 + drynessOf(e) + (Math.abs(e.wind) >> 1) : 256;", "const thirstOf = 256;")  # dry air makes no thirst
sub(P, "if (e && e.rules & EV.wind && e.wind !== 0) {", "if (false && e && e.rules & EV.wind && e.wind !== 0) {")  # wind carries no seeds
sub(P, "if (snow !== null && snow[i] > SNOW >> 1) l -= l >> 3;", "")  # snow casts no shade
sub(E, "if (e.rules & EV.heat && sunOf(e) === 0) for (let q = 0;", "if (false) for (let q = 0;")  # no dew, no frost
sub(E, "w.fx[i] = s * Math.min(3, 1 + (v >> 6));", "")  # wind makes no waves
sub(E, "if (a > FULL >> 7 && chance(rng, Math.min(16000, a >> 4))) {", "if (false) {")  # runoff carries no grains
