// Generates PNG app icons (pixel-art cell motif) with no dependencies.
import { deflateSync } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
};
function png(size, pixel) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0;
    for (let x = 0; x < size; x++) {
      const [r, g, b] = pixel(x, y);
      const o = y * (size * 4 + 1) + 1 + x * 4;
      raw[o] = r; raw[o + 1] = g; raw[o + 2] = b; raw[o + 3] = 255;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
// 12x12 motif: an "M" of mesh cells with crystal and replicator accents
const MOTIF = [
  '............',
  '.m........m.',
  '.mm......mm.',
  '.m.m....m.m.',
  '.m..m..m..m.',
  '.m...mm...m.',
  '.m........m.',
  '.m...cc...m.',
  '.m..c..c..m.',
  '.m...cc...r.',
  '.m.......rr.',
  '............',
];
const COL = { '.': [5, 7, 13], m: [150, 100, 255], c: [110, 225, 255], r: [255, 120, 90] };
function icon(size, pad) {
  const inner = size * (1 - 2 * pad);
  const cell = inner / 12;
  return png(size, (x, y) => {
    const gx = Math.floor((x - size * pad) / cell);
    const gy = Math.floor((y - size * pad) / cell);
    if (gx < 0 || gy < 0 || gx > 11 || gy > 11) return COL['.'];
    const ch = MOTIF[gy][gx];
    const base = COL[ch];
    if (ch === '.') return base;
    // inset each cell slightly for a tiled look
    const fx = ((x - size * pad) / cell) % 1;
    const fy = ((y - size * pad) / cell) % 1;
    const edge = fx < 0.08 || fy < 0.08 || fx > 0.92 || fy > 0.92;
    return edge ? base.map((v) => v * 0.55) : base;
  });
}
const out = process.argv[2] ?? 'public/icons';
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/apple-touch-icon.png`, icon(180, 0.06));
writeFileSync(`${out}/icon-192.png`, icon(192, 0.06));
writeFileSync(`${out}/icon-512.png`, icon(512, 0.06));
writeFileSync(`${out}/icon-maskable-512.png`, icon(512, 0.16));
console.log('icons written to', out);
