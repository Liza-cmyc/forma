// Generates public/og-image.png (1200x630) — abstract dark composition.
// Pure Node: PNG encoder on top of zlib.
import { deflateSync } from "node:zlib";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const W = 1200;
const H = 630;
const BG_TOP = [16, 16, 16];
const BG_BOTTOM = [23, 23, 23];
const ACCENT = [216, 212, 204];
const RED = [200, 16, 46];

const crcTable = [];
for (let n = 0; n < 256; n += 1) {
  let c = n;
  for (let k = 0; k < 8; k += 1) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length);
  const typeBuf = Buffer.from(type, "ascii");
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])));
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

const raw = Buffer.alloc(H * (W * 3 + 1));
for (let y = 0; y < H; y += 1) {
  const rowStart = y * (W * 3 + 1);
  raw[rowStart] = 0;
  const t = H <= 1 ? 0 : y / (H - 1);
  for (let x = 0; x < W; x += 1) {
    const s = W <= 1 ? 0 : x / (W - 1);
    const r = BG_TOP[0] + (BG_BOTTOM[0] - BG_TOP[0]) * t;
    const g = BG_TOP[1] + (BG_BOTTOM[1] - BG_TOP[1]) * t;
    const b = BG_TOP[2] + (BG_BOTTOM[2] - BG_TOP[2]) * t;
    const glowX = (s - 0.5) * W;
    const glowY = (t - 0.5) * H - H * 0.16;
    const dist = Math.hypot(glowX, glowY);
    const radius = Math.max(W, H) * 0.45;
    let glow = 0;
    if (dist < radius) {
      const f = 1 - dist / radius;
      glow = 0.2 * f * f;
    }
    const redGlow = Math.max(0, 1 - dist / (radius * 1.9)) * 0.12;
    const px = Math.min(255, r + (ACCENT[0] - r) * glow + (RED[0] - r) * redGlow);
    const py = Math.min(255, g + (ACCENT[1] - g) * glow + (RED[1] - g) * redGlow);
    const pb = Math.min(255, b + (ACCENT[2] - b) * glow + (RED[2] - b) * redGlow);
    const offset = rowStart + 1 + x * 3;
    raw[offset] = Math.round(px);
    raw[offset + 1] = Math.round(py);
    raw[offset + 2] = Math.round(pb);
  }
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8;
ihdr[9] = 2;
ihdr[10] = 0;
ihdr[11] = 0;
ihdr[12] = 0;

const idat = deflateSync(raw, { level: 9 });
const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk("IHDR", ihdr),
  chunk("IDAT", idat),
  chunk("IEND", Buffer.alloc(0)),
]);

const outPath = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "og-image.png");
writeFileSync(outPath, png);
console.log(`og-image.png written: ${outPath} (${W}x${H})`);
