/**
 * Generates valid branded PNG assets (icon, adaptive-icon, splash, favicon)
 * with a dependency-free, spec-correct PNG encoder. Run: `node scripts/generate-assets.js`.
 *
 * Why this exists: Expo prebuild runs Jimp over these images to produce native
 * icons, and Jimp rejects malformed/tiny placeholders with a CRC error. These
 * are real RGBA PNGs (navy field + soft-gold lotus drop) that prebuild accepts.
 */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// CRC32 (PNG chunk checksums)
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

const palette = {
  night: [2, 6, 23],
  night2: [19, 27, 46],
  gold: [212, 175, 55],
  goldLight: [246, 196, 83],
};

function lerp(a, b, t) {
  return [Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t), Math.round(a[2] + (b[2] - a[2]) * t)];
}

/** Render an RGBA pixel buffer: night gradient + a centered glowing gold drop. */
function render(size, { transparentBg = false } = {}) {
  const raw = Buffer.alloc(size * (size * 4 + 1)); // +1 filter byte per row
  const cx = size / 2;
  const cy = size * 0.52;
  const r = size * 0.22; // drop radius
  let p = 0;
  for (let y = 0; y < size; y++) {
    raw[p++] = 0; // filter: none
    for (let x = 0; x < size; x++) {
      // Background: vertical night gradient (or transparent for adaptive fg)
      let rch, gch, bch, a;
      const bg = lerp(palette.night, palette.night2, y / size);
      if (transparentBg) {
        rch = gch = bch = 0;
        a = 0;
      } else {
        [rch, gch, bch] = bg;
        a = 255;
      }
      // Drop shape: circle + a pointed top (teardrop), with soft glow.
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const topPoint = dy < 0 && Math.abs(dx) < (r * (1 + dy / (r * 1.6)));
      const inDrop = dist <= r || topPoint;
      const glow = Math.max(0, 1 - dist / (r * 2.4));
      if (inDrop) {
        const t = Math.min(1, dist / r);
        const c = lerp(palette.goldLight, palette.gold, t);
        rch = c[0];
        gch = c[1];
        bch = c[2];
        a = 255;
      } else if (!transparentBg) {
        // soft gold halo bleeding into the night
        rch = Math.min(255, rch + palette.gold[0] * glow * 0.18);
        gch = Math.min(255, gch + palette.gold[1] * glow * 0.18);
        bch = Math.min(255, bch + palette.gold[2] * glow * 0.18);
      } else if (glow > 0.01) {
        rch = palette.gold[0];
        gch = palette.gold[1];
        bch = palette.gold[2];
        a = Math.round(255 * glow * 0.25);
      }
      raw[p++] = rch;
      raw[p++] = gch;
      raw[p++] = bch;
      raw[p++] = a;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

const outDir = path.resolve(__dirname, '..', 'assets');
fs.mkdirSync(outDir, { recursive: true });
const targets = [
  ['icon.png', 1024, {}],
  ['adaptive-icon.png', 1024, { transparentBg: true }],
  ['splash.png', 1024, {}],
  ['favicon.png', 48, {}],
];
for (const [name, size, opts] of targets) {
  const buf = render(size, opts);
  fs.writeFileSync(path.join(outDir, name), buf);
  console.log(`wrote assets/${name} (${size}x${size}, ${buf.length} bytes)`);
}
console.log('Done.');
