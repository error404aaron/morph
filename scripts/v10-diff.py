# Compare two folders of frozen frames from v10-shot.mjs, file by file. Usage: python3 scripts/v10-diff.py refDir candDir [out.json]
import sys, os, json
import numpy as np
a, b = sys.argv[1:3]; rows = []; same = 0
fs = sorted(set(os.listdir(a)) & set(os.listdir(b))); fs = [f for f in fs if f.endswith('.rgba')]
missing = [f for f in sorted(set(os.listdir(a)) ^ set(os.listdir(b))) if f.endswith('.rgba')]
for f in fs:
    x = np.fromfile(os.path.join(a, f), np.uint8); y = np.fromfile(os.path.join(b, f), np.uint8)
    if x.shape != y.shape: rows.append({'frame': f, 'size': [len(x), len(y)]}); print(f, 'SIZE'); continue
    d = np.abs(x.astype(np.int16) - y); n = int((d > 0).sum()); same += n == 0
    rows.append({'frame': f, 'channelsDiffer': n, 'max': int(d.max()), 'mean': round(float(d.mean()), 4)})
    if n: print(f, 'differ', n, 'of', len(x), 'max', int(d.max()), 'mean', round(float(d.mean()), 4))
print(f'{same}/{len(fs)} identical', ('missing ' + str(missing)) if missing else '')
if len(sys.argv) > 3: json.dump({'reference': a, 'candidate': b, 'identical': same, 'total': len(fs), 'rows': rows}, open(sys.argv[3], 'w'), indent=1)
