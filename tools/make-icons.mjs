// Rysuje ikony aplikacji (kalibrowany niebieski krążek olimpijski ze stalową piastą) jako PNG (RGB, bez przezroczystości).

import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const OUT = fileURLToPath(new URL('../icons/', import.meta.url));

const mix = (a, b, t) => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];
const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));

const BG_CENTER = [33, 39, 47];
const BG_EDGE = [20, 24, 29];
const BLUE_HI = [78, 134, 247];
const BLUE_MID = [47, 107, 234];
const BLUE_LO = [27, 70, 168];
const BLUE_DISH = [34, 83, 194];
const STEEL_HI = [228, 234, 240];
const STEEL_MID = [150, 160, 172];
const STEEL_LO = [88, 96, 108];

// Promień 0,72 mieści się bezpiecznie w strefie maskowania (0,80).
function colorAt(x, y) {
  const r = Math.hypot(x, y);
  const light = clamp(0.5 - (x * 0.35 + y * 0.55));
  const bg = mix(BG_CENTER, BG_EDGE, clamp(r * 0.85));

  // Miękki cień pod krążkiem
  const sr = Math.hypot(x, y - 0.04);
  if (r > 0.72) {
    const shadow = clamp(1 - (sr - 0.71) / 0.14);
    return mix(bg, [8, 10, 13], shadow * shadow * 0.55);
  }

  // Otwór olimpijski 50 mm
  if (r < 0.135) {
    return r > 0.12 ? [12, 15, 19] : [22, 26, 32];
  }

  // Szczotkowana stalowa piasta z dwoma pinami
  if (r < 0.255) {
    if (Math.hypot(Math.abs(x) - 0.195, y) < 0.02) return [64, 72, 82];
    const metallic = clamp(0.5 - (x * 0.5 + y * 0.5));
    const base = metallic > 0.5
      ? mix(STEEL_MID, STEEL_HI, (metallic - 0.5) * 2)
      : mix(STEEL_LO, STEEL_MID, metallic * 2);
    const groove = Math.abs(r - 0.195) < 0.009 ? 0.82 : 1;
    return base.map((c) => c * groove);
  }

  // Kołnierz wokół piasty
  if (r < 0.305) {
    const c = mix(BLUE_LO, BLUE_HI, light);
    return r > 0.295 ? mix(c, BLUE_HI, 0.25) : c;
  }

  // Wklęsłe wnętrze tarczy
  if (r < 0.58) {
    const c = mix(BLUE_LO, BLUE_DISH, 0.35 + light * 0.65);
    return r > 0.565 ? mix(c, [18, 44, 110], 0.55) : c;
  }

  // Zewnętrzny rant z 4 symetrycznymi przetłoczeniami
  const rib = (Math.abs(x) < 0.036 || Math.abs(y) < 0.036) && r > 0.60 && r < 0.70;
  let rim = light > 0.5
    ? mix(BLUE_MID, BLUE_HI, (light - 0.5) * 2)
    : mix(BLUE_LO, BLUE_MID, light * 2);
  if (rib) rim = mix(rim, BLUE_HI, 0.45);
  if (r > 0.705) rim = mix(rim, [140, 182, 255], light * 0.35);
  return rim;
}

function crc32(buf) {
  let crc = -1;
  for (const byte of buf) {
    crc ^= byte;
    for (let k = 0; k < 8; k += 1) crc = crc & 1 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
  }
  return (crc ^ -1) >>> 0;
}

function chunk(type, data) {
  const head = Buffer.alloc(8);
  head.writeUInt32BE(data.length, 0);
  head.write(type, 4, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), data])), 0);
  return Buffer.concat([head, data, crc]);
}

function render(size) {
  const samples = 4;
  const raw = Buffer.alloc((size * 3 + 1) * size);
  let offset = 0;
  for (let y = 0; y < size; y += 1) {
    raw[offset] = 0;
    offset += 1;
    for (let x = 0; x < size; x += 1) {
      const sum = [0, 0, 0];
      for (let sy = 0; sy < samples; sy += 1) {
        for (let sx = 0; sx < samples; sx += 1) {
          const dx = ((x + (sx + 0.5) / samples) / size - 0.5) * 2;
          const dy = ((y + (sy + 0.5) / samples) / size - 0.5) * 2;
          const color = colorAt(dx, dy);
          for (let c = 0; c < 3; c += 1) sum[c] += color[c];
        }
      }
      for (let c = 0; c < 3; c += 1) raw[offset + c] = Math.round(sum[c] / samples ** 2);
      offset += 3;
    }
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header[8] = 8; // bity na kanał
  header[9] = 2; // RGB, bez przezroczystości, której iOS w ikonach nie lubi
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

mkdirSync(OUT, { recursive: true });
for (const size of [180, 192, 512, 1024]) {
  writeFileSync(`${OUT}icon-${size}.png`, render(size));
  console.log(`icon-${size}.png`);
}
