// Minimalist architectural split-bar icon representing the £20k ISA & £4k LISA split.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function blend(bg, fg, alpha) {
  const r = Math.round(((bg >> 16) & 255) * (1 - alpha) + ((fg >> 16) & 255) * alpha);
  const g = Math.round(((bg >> 8) & 255) * (1 - alpha) + ((fg >> 8) & 255) * alpha);
  const b = Math.round((bg & 255) * (1 - alpha) + (fg & 255) * alpha);
  return (r << 16) | (g << 8) | b;
}

function inRoundedRect(x, y, rx, ry, rw, rh, rad) {
  if (x < rx || x > rx + rw || y < ry || y > ry + rh) return false;
  const cx = Math.max(rx + rad, Math.min(x, rx + rw - rad));
  const cy = Math.max(ry + rad, Math.min(y, ry + rh - rad));
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy <= rad * rad;
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const bg = 0x345747;     // Deep British forest sage
  const paper = 0xf5f3ec;  // Muji warm paper
  const slate = 0xb9cbc2;  // Soft sage-stone for Cash ISA
  const ochre = 0xd6bfa2;  // Warm sand-ochre for Stocks ISA

  // Top frame bar: 3 proportional segments (20% LISA / 30% Cash / 50% Stocks)
  const padX = n * 0.16;
  const barW = n - padX * 2;
  const gap = Math.max(2, n * 0.025);
  const bar1Y = n * 0.25;
  const bar1H = n * 0.14;
  const w1 = (barW - gap * 2) * 0.22;
  const w2 = (barW - gap * 2) * 0.30;
  const w3 = (barW - gap * 2) * 0.48;

  // Lower LISA bonus bar + geometric £ pillar accent
  const bar2Y = n * 0.46;
  const bar2H = n * 0.10;
  const bar2W = w1 + gap + w2 * 0.45;

  const bar3Y = n * 0.63;
  const bar3H = n * 0.11;
  const bar3W = barW * 0.62;
  const r = n * 0.03;

  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      let color = bg;
      if (inRoundedRect(px, py, padX, bar1Y, w1, bar1H, r)) {
        color = paper;
      } else if (inRoundedRect(px, py, padX + w1 + gap, bar1Y, w2, bar1H, r)) {
        color = slate;
      } else if (inRoundedRect(px, py, padX + w1 + gap + w2 + gap, bar1Y, w3, bar1H, r)) {
        color = ochre;
      } else if (inRoundedRect(px, py, padX, bar2Y, bar2W, bar2H, r)) {
        color = paper;
      } else if (inRoundedRect(px, py, padX, bar3Y, bar3W, bar3H, r)) {
        color = blend(bg, paper, 0.45);
      } else if (inRoundedRect(px, py, padX + bar3W + gap, bar3Y, barW - bar3W - gap, bar3H, r)) {
        color = ochre;
      }
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }

  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
