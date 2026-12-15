// 橘宝快逃 CHASE — every texture is painted into a canvas at start-up (no image files).
import { CanvasTexture, RepeatWrapping, SRGBColorSpace, LinearMipmapLinearFilter } from 'three';
import { mulberry32 } from './logic.js';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function tex(w, h, draw, { repeat = false, srgb = true, aniso = 4 } = {}) {
  const c = canvas(w, h);
  draw(c.getContext('2d'), w, h);
  const t = new CanvasTexture(c);
  if (srgb) t.colorSpace = SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = RepeatWrapping;
  t.anisotropy = aniso;
  t.minFilter = LinearMipmapLinearFilter;
  return t;
}

function speckle(x, w, h, n, rnd, cols, rmin, rmax) {
  for (let i = 0; i < n; i++) {
    x.fillStyle = cols[(rnd() * cols.length) | 0];
    const r = rmin + rnd() * (rmax - rmin);
    x.fillRect(rnd() * w, rnd() * h, r, r);
  }
}

// road: 7.6 m wide, one repeat = 6 m. Lane dividers at ±1.1 m, edge lines near the curbs.
export function roadTex() {
  return tex(
    256,
    256,
    (x, w, h) => {
      const r = mulberry32(11);
      x.fillStyle = '#80838a';
      x.fillRect(0, 0, w, h);
      speckle(x, w, h, 3800, r, ['#7a7d84', '#878a91', '#7e8188', '#8e9198', '#73767d'], 1, 1.8);
      // tyre tracks: a little darker in the middle of each lane
      x.globalAlpha = 0.07;
      x.fillStyle = '#2c2e33';
      for (const lane of [-2.2, 0, 2.2])
        for (const s of [-0.55, 0.55]) {
          const u = ((3.8 + lane + s) / 7.6) * w;
          x.fillRect(u - 7, 0, 14, h);
        }
      x.globalAlpha = 1;
      // cracks / patches
      x.strokeStyle = 'rgba(40,42,48,0.35)';
      x.lineWidth = 1.2;
      for (let i = 0; i < 6; i++) {
        let px = r() * w;
        let py = r() * h;
        x.beginPath();
        x.moveTo(px, py);
        for (let k = 0; k < 5; k++) {
          px += (r() - 0.5) * 20;
          py += r() * 14;
          x.lineTo(px, py);
        }
        x.stroke();
      }
      x.fillStyle = '#f6f3ea';
      for (const u0 of [(3.8 - 1.1) / 7.6, (3.8 + 1.1) / 7.6]) x.fillRect(u0 * w - 3, 0, 6, h * 0.5);
      for (const u0 of [0.32 / 7.6, (7.6 - 0.32) / 7.6]) x.fillRect(u0 * w - 2.5, 0, 5, h);
    },
    { repeat: true, aniso: 8 }
  );
}

export function sidewalkTex() {
  return tex(
    128,
    128,
    (x, w, h) => {
      const r = mulberry32(5);
      x.fillStyle = '#dcd6cc';
      x.fillRect(0, 0, w, h);
      speckle(x, w, h, 900, r, ['#cfc8bd', '#e6e1d8', '#c6bfb3'], 1, 2);
      x.fillStyle = '#b3ab9f';
      for (let i = 0; i <= 2; i++) {
        x.fillRect(0, (i * h) / 2 - 1, w, 2);
        x.fillRect((i * w) / 2 - 1, 0, 2, h);
      }
    },
    { repeat: true, aniso: 8 }
  );
}

export function grassTex() {
  return tex(
    128,
    128,
    (x, w, h) => {
      const r = mulberry32(7);
      x.fillStyle = '#bfbfbf';
      x.fillRect(0, 0, w, h);
      speckle(x, w, h, 2600, r, ['#a9a9a9', '#d3d3d3', '#b4b4b4', '#9c9c9c', '#e0e0e0'], 1, 3);
    },
    { repeat: true }
  );
}

export function curbTex() {
  return tex(
    64,
    16,
    (x, w, h) => {
      x.fillStyle = '#f4f4f2';
      x.fillRect(0, 0, w, h);
      x.fillStyle = '#e23b4e';
      x.fillRect(0, 0, w / 2, h);
    },
    { repeat: true }
  );
}

// building facade: white walls (tinted per instance), windows; second texture = night lights
export function facadeTex() {
  const r = mulberry32(21);
  const lit = [];
  for (let i = 0; i < 64; i++) lit.push(r() < 0.45);
  const draw = (night) => (x, w, h) => {
    x.fillStyle = night ? '#000' : '#f2f0ec';
    x.fillRect(0, 0, w, h);
    const cols = 4;
    const rows = 8;
    let k = 0;
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++, k++) {
        const wx = 8 + i * 30;
        const wy = 10 + j * 30;
        if (night) {
          if (lit[k]) {
            x.fillStyle = k % 3 ? '#ffd27a' : '#ffe9b0';
            x.fillRect(wx, wy, 18, 20);
          }
        } else {
          x.fillStyle = '#c9cfd8';
          x.fillRect(wx - 2, wy - 2, 22, 24);
          const g = x.createLinearGradient(wx, wy, wx + 18, wy + 20);
          g.addColorStop(0, '#5f7a99');
          g.addColorStop(0.5, '#8fb2d4');
          g.addColorStop(1, '#4b6584');
          x.fillStyle = g;
          x.fillRect(wx, wy, 18, 20);
          x.fillStyle = 'rgba(255,255,255,0.35)';
          x.fillRect(wx + 2, wy + 2, 4, 16);
        }
      }
  };
  return [tex(128, 256, draw(false)), tex(128, 256, draw(true))];
}

export function cardboardTex() {
  return tex(256, 256, (x, w, h) => {
    const r = mulberry32(3);
    x.fillStyle = '#c99358';
    x.fillRect(0, 0, w, h);
    speckle(x, w, h, 1500, r, ['#bd8749', '#d6a066', '#b97f43'], 1, 2.5);
    x.fillStyle = 'rgba(120,75,30,0.25)';
    for (let i = 0; i < w; i += 6) x.fillRect(i, 0, 1, h);
    // packing tape across the middle
    x.fillStyle = 'rgba(235,205,150,0.85)';
    x.fillRect(0, h * 0.42, w, h * 0.16);
    // printed cat paw + arrows
    x.fillStyle = '#5a3418';
    const px = w * 0.25;
    const py = h * 0.74;
    x.beginPath();
    x.ellipse(px, py, 16, 13, 0, 0, Math.PI * 2);
    x.fill();
    for (const [dx, dy] of [
      [-16, -18],
      [-5, -25],
      [7, -25],
      [17, -18],
    ]) {
      x.beginPath();
      x.ellipse(px + dx, py + dy, 5.5, 6.5, 0, 0, Math.PI * 2);
      x.fill();
    }
    x.font = 'bold 30px sans-serif';
    x.fillText('↑↑', w * 0.62, h * 0.82);
    x.strokeStyle = '#5a3418';
    x.lineWidth = 3;
    x.strokeRect(w * 0.58, h * 0.66, w * 0.3, h * 0.2);
  });
}

export function stripeTex() {
  return tex(
    128,
    32,
    (x, w, h) => {
      x.fillStyle = '#fafafa';
      x.fillRect(0, 0, w, h);
      x.fillStyle = '#e8383f';
      for (let i = -2; i < 8; i++) {
        x.beginPath();
        x.moveTo(i * 32, h);
        x.lineTo(i * 32 + 16, h);
        x.lineTo(i * 32 + 16 + h, 0);
        x.lineTo(i * 32 + h, 0);
        x.closePath();
        x.fill();
      }
    },
    { repeat: true }
  );
}

// rear doors of the delivery van (seen by the player)
export function vanBackTex() {
  return tex(256, 256, (x, w, h) => {
    x.fillStyle = '#f7f5f0';
    x.fillRect(0, 0, w, h);
    x.fillStyle = '#ff8a3d';
    x.fillRect(0, h * 0.62, w, h * 0.1);
    x.fillStyle = '#2b1b12';
    x.fillRect(w / 2 - 1.5, 0, 3, h);
    // windows
    x.fillStyle = '#3a4a5c';
    x.fillRect(w * 0.08, h * 0.08, w * 0.36, h * 0.2);
    x.fillRect(w * 0.56, h * 0.08, w * 0.36, h * 0.2);
    // handles
    x.fillStyle = '#888';
    x.fillRect(w * 0.42, h * 0.45, 8, 26);
    x.fillRect(w * 0.55, h * 0.45, 8, 26);
    // logo: cat head + text
    x.fillStyle = '#ff8a3d';
    const cx = w * 0.27;
    const cy = h * 0.47;
    x.beginPath();
    x.arc(cx, cy, 20, 0, Math.PI * 2);
    x.moveTo(cx - 18, cy - 8);
    x.lineTo(cx - 14, cy - 30);
    x.lineTo(cx - 3, cy - 18);
    x.moveTo(cx + 18, cy - 8);
    x.lineTo(cx + 14, cy - 30);
    x.lineTo(cx + 3, cy - 18);
    x.fill();
    x.fillStyle = '#2b1b12';
    x.font = 'bold 26px sans-serif';
    x.textAlign = 'center';
    x.fillText('喵达快递', w * 0.75, h * 0.53);
    x.fillStyle = '#c33';
    x.fillRect(4, h * 0.8, 18, 30);
    x.fillRect(w - 22, h * 0.8, 18, 30);
  });
}

// cat fur: u wraps round the body, v from back (0) to belly (1); orange tabby stripes
export function furTex() {
  return tex(
    512,
    256,
    (x, w, h) => {
      const r = mulberry32(9);
      const g = x.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#e98a2c');
      g.addColorStop(0.55, '#f4a24a');
      g.addColorStop(0.75, '#ffd9a8');
      g.addColorStop(1, '#fff1df');
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
      // tabby stripes: bands running across the back
      x.strokeStyle = 'rgba(176,86,18,0.75)';
      x.lineCap = 'round';
      for (let i = 0; i < 14; i++) {
        const u = (i + 0.5) * (w / 14);
        x.lineWidth = 9 + r() * 6;
        x.beginPath();
        x.moveTo(u + (r() - 0.5) * 8, -4);
        x.bezierCurveTo(u + 12, h * 0.15, u - 10, h * 0.3, u + (r() - 0.5) * 14, h * 0.46);
        x.stroke();
      }
      // fur strokes
      for (let i = 0; i < 9000; i++) {
        const px = r() * w;
        const py = r() * h;
        const l = 3 + r() * 5;
        const light = r() < 0.5;
        x.strokeStyle = light ? 'rgba(255,230,190,0.22)' : 'rgba(120,55,10,0.16)';
        x.lineWidth = 1;
        x.beginPath();
        x.moveTo(px, py);
        x.lineTo(px + (r() - 0.5) * 2, py + l);
        x.stroke();
      }
    },
    { repeat: true }
  );
}

// plain fur noise for bump mapping
export function furBump() {
  return tex(
    256,
    256,
    (x, w, h) => {
      const r = mulberry32(19);
      x.fillStyle = '#808080';
      x.fillRect(0, 0, w, h);
      for (let i = 0; i < 7000; i++) {
        const px = r() * w;
        const py = r() * h;
        x.strokeStyle = r() < 0.5 ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)';
        x.beginPath();
        x.moveTo(px, py);
        x.lineTo(px + (r() - 0.5) * 2, py + 3 + r() * 4);
        x.stroke();
      }
    },
    { repeat: true, srgb: false }
  );
}

// the robot vacuum's angry little display, seen from behind/above
export function vacuumFaceTex() {
  return tex(256, 128, (x, w, h) => {
    x.fillStyle = '#0b0f16';
    x.fillRect(0, 0, w, h);
    x.fillStyle = '#ff2f4a';
    x.shadowColor = '#ff2f4a';
    x.shadowBlur = 14;
    for (const s of [-1, 1]) {
      x.beginPath();
      x.moveTo(w / 2 + s * 30, h * 0.42);
      x.lineTo(w / 2 + s * 92, h * 0.26);
      x.lineTo(w / 2 + s * 86, h * 0.66);
      x.lineTo(w / 2 + s * 36, h * 0.62);
      x.closePath();
      x.fill();
    }
    x.fillRect(w / 2 - 40, h * 0.8, 80, 6);
  });
}

export function blobTex() {
  return tex(
    64,
    64,
    (x, w, h) => {
      const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(0,0,0,1)');
      g.addColorStop(0.45, 'rgba(0,0,0,0.75)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
    },
    { srgb: false }
  );
}

export function glowTex() {
  return tex(
    64,
    64,
    (x, w, h) => {
      const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.3, 'rgba(255,255,255,0.55)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
    },
    { srgb: false }
  );
}

// far skyline ring: white silhouettes in alpha (tinted by material colour)
export function skylineTex() {
  return tex(
    1024,
    128,
    (x, w, h) => {
      const r = mulberry32(31);
      // hills
      x.fillStyle = 'rgba(255,255,255,0.55)';
      x.beginPath();
      x.moveTo(0, h);
      for (let i = 0; i <= 64; i++) x.lineTo((i / 64) * w, h * 0.55 + Math.sin(i * 0.7) * 10 + Math.sin(i * 0.23) * 18);
      x.lineTo(w, h);
      x.fill();
      x.fillStyle = 'rgba(255,255,255,1)';
      let px = 0;
      while (px < w) {
        const bw = 14 + r() * 34;
        const bh = 18 + r() * 70;
        if (r() < 0.8) x.fillRect(px, h - bh, bw, bh);
        if (r() < 0.15) x.fillRect(px + bw * 0.4, h - bh - 16, 3, 16);
        px += bw + (r() < 0.3 ? 10 + r() * 30 : 0);
      }
    },
    { srgb: false }
  );
}

export function cloudTex() {
  return tex(
    256,
    128,
    (x, w, h) => {
      const r = mulberry32(41);
      for (let i = 0; i < 14; i++) {
        const cx = w * (0.18 + r() * 0.64);
        const cy = h * (0.45 + r() * 0.25);
        const rad = 20 + r() * 34;
        const g = x.createRadialGradient(cx, cy, 0, cx, cy, rad);
        g.addColorStop(0, 'rgba(255,255,255,0.95)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = g;
        x.fillRect(0, 0, w, h);
      }
    },
    { srgb: false }
  );
}
