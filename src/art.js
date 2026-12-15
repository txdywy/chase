// 橘宝快逃 CHASE — all art is drawn in code at start-up (no image files).

function cv(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function ell(ctx, x, y, rx, ry, fill) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
}

const INK = '#3b2418';

// ------------------------------------------------------------ cat (front, for menus)
// mood: normal | scared | ouch | happy | dizzy | wow
export function drawCatFace(size = 256, mood = 'normal', canvas) {
  const c = canvas || cv(size, size);
  if (canvas) {
    c.width = size;
    c.height = size;
  }
  const x = c.getContext('2d');
  x.scale(size / 256, size / 256);
  x.lineJoin = 'round';
  x.lineCap = 'round';
  x.lineWidth = 7;
  x.strokeStyle = INK;
  for (const s of [-1, 1]) {
    x.beginPath();
    x.moveTo(128 + s * 30, 70);
    x.lineTo(128 + s * 86, 22);
    x.lineTo(128 + s * 96, 110);
    x.closePath();
    x.fillStyle = '#ee8d2f';
    x.fill();
    x.stroke();
    x.beginPath();
    x.moveTo(128 + s * 50, 74);
    x.lineTo(128 + s * 80, 44);
    x.lineTo(128 + s * 84, 96);
    x.closePath();
    x.fillStyle = '#ffb3b8';
    x.fill();
  }
  ell(x, 128, 140, 104, 90);
  const hg = x.createRadialGradient(100, 110, 10, 128, 140, 110);
  hg.addColorStop(0, '#ffc277');
  hg.addColorStop(1, '#ee8d2f');
  x.fillStyle = hg;
  x.fill();
  x.stroke();
  x.strokeStyle = '#d06a1b';
  x.lineWidth = 9;
  for (const dx of [-26, 0, 26]) {
    x.beginPath();
    x.moveTo(128 + dx, 56);
    x.lineTo(128 + dx * 0.8, 84);
    x.stroke();
  }
  // muzzle
  ell(x, 128, 182, 54, 38, '#fff4e6');
  // eyes
  x.strokeStyle = INK;
  for (const s of [-1, 1]) {
    const ex = 128 + s * 40;
    if (mood === 'ouch') {
      // > <
      x.lineWidth = 8;
      x.beginPath();
      x.moveTo(ex - s * 16, 118);
      x.lineTo(ex + s * 12, 132);
      x.lineTo(ex - s * 16, 146);
      x.stroke();
    } else if (mood === 'happy') {
      // ^ ^
      x.lineWidth = 8;
      x.beginPath();
      x.moveTo(ex - 18, 140);
      x.quadraticCurveTo(ex, 112, ex + 18, 140);
      x.stroke();
    } else if (mood === 'dizzy') {
      // spirals
      x.lineWidth = 5;
      x.beginPath();
      for (let a = 0; a < Math.PI * 5; a += 0.2) {
        const r = 2 + a * 1.25;
        const px = ex + Math.cos(a * s) * r;
        const py = 132 + Math.sin(a * s) * r;
        a ? x.lineTo(px, py) : x.moveTo(px, py);
      }
      x.stroke();
    } else if (mood === 'scared') {
      // wide whites, tiny pupils
      ell(x, ex, 130, 24, 28, '#fff');
      x.lineWidth = 6;
      x.stroke();
      ell(x, ex + s * 3, 134, 7, 8, INK);
    } else {
      const big = mood === 'wow' ? 1.18 : 1;
      ell(x, ex, 132, 20 * big, 24 * big, INK);
      ell(x, ex - 6, 124, 7 * big, 8 * big, '#fff');
      ell(x, ex + 7, 140, 3.5, 4, '#fff');
      if (mood === 'wow') {
        // sparkle
        x.fillStyle = '#fff';
        x.beginPath();
        x.moveTo(ex + 8, 116);
        x.lineTo(ex + 11, 123);
        x.lineTo(ex + 18, 126);
        x.lineTo(ex + 11, 129);
        x.lineTo(ex + 8, 136);
        x.lineTo(ex + 5, 129);
        x.lineTo(ex - 2, 126);
        x.lineTo(ex + 5, 123);
        x.closePath();
        x.fill();
      }
    }
    ell(x, 128 + s * 62, 172, 15, 9, mood === 'scared' ? '#9ad7ff88' : '#ff9aa588');
  }
  x.strokeStyle = INK;
  x.lineWidth = 6;
  ell(x, 128, 166, 9, 6, '#ff7d8c');
  if (mood === 'scared' || mood === 'ouch' || mood === 'dizzy') {
    // open mouth
    ell(x, 128, 192, mood === 'scared' ? 13 : 10, mood === 'scared' ? 15 : 9, '#7a2b2b');
    x.stroke();
  } else if (mood === 'happy' || mood === 'wow') {
    x.beginPath();
    x.moveTo(108, 182);
    x.quadraticCurveTo(128, 212, 148, 182);
    x.closePath();
    x.fillStyle = '#7a2b2b';
    x.fill();
    x.stroke();
  } else {
    x.beginPath();
    x.moveTo(110, 184);
    x.quadraticCurveTo(119, 194, 128, 184);
    x.quadraticCurveTo(137, 194, 146, 184);
    x.stroke();
  }
  if (mood === 'scared') {
    // sweat drop
    x.lineWidth = 4;
    x.beginPath();
    x.moveTo(206, 92);
    x.quadraticCurveTo(222, 118, 214, 126);
    x.quadraticCurveTo(200, 130, 200, 116);
    x.closePath();
    x.fillStyle = '#9fdcff';
    x.fill();
    x.stroke();
  }
  x.lineWidth = 3.5;
  for (const s of [-1, 1])
    for (const k of [-1, 0, 1]) {
      x.beginPath();
      x.moveTo(128 + s * 64, 176 + k * 9);
      x.lineTo(128 + s * 112, 168 + k * 15);
      x.stroke();
    }
  return c;
}


// ------------------------------------------------------------ palettes
export const BIOMES = [
  {
    name: '晴天街区',
    skyTop: '#4fa8ff',
    skyBot: '#cfeaff',
    grass: ['#6cc35a', '#62b752'],
    walk: ['#d9d2c6', '#cfc7ba'],
    curb: ['#f2f2f2', '#e8384f'],
    road: ['#6b6f7a', '#666a75'],
    line: '#f5f3ea',
    fog: '#cfeaff',
    leaf: ['#3f9d4a', '#62c066'],
    hill: '#8fcf9c',
    bld: '#a9c4dd',
    win: '#d7e6f3',
    winP: 0.5,
    sun: '#fff7c2',
    night: false,
    snow: false,
  },
  {
    name: '黄昏河岸',
    skyTop: '#5b4b9e',
    skyBot: '#ffb36b',
    grass: ['#a3a44a', '#989a43'],
    walk: ['#d7b897', '#cbac8b'],
    curb: ['#fff1dc', '#ff7a3d'],
    road: ['#6a5d63', '#64575e'],
    line: '#ffe6c0',
    fog: '#f2a46e',
    leaf: ['#b1702c', '#e0a04a'],
    hill: '#b07a8e',
    bld: '#7f5d86',
    win: '#ffd28a',
    winP: 0.35,
    sun: '#ffdd8a',
    night: false,
    snow: false,
  },
  {
    name: '霓虹夜色',
    skyTop: '#0b0f2e',
    skyBot: '#3b2a6b',
    grass: ['#1d3b3a', '#1a3534'],
    walk: ['#3c3f57', '#363950'],
    curb: ['#e2e6ff', '#ff3fa4'],
    road: ['#2d3040', '#2a2d3c'],
    line: '#9ff3ff',
    fog: '#2f2660',
    leaf: ['#1f5a55', '#2e7c72'],
    hill: '#241f4a',
    bld: '#1b1840',
    win: '#ffe27a',
    winP: 0.45,
    sun: '#f4f1ff',
    night: true,
    snow: false,
  },
  {
    name: '初雪小镇',
    skyTop: '#8eb1d8',
    skyBot: '#eef4fb',
    grass: ['#f4f7fb', '#e8eef6'],
    walk: ['#c9d3df', '#bfc9d6'],
    curb: ['#ffffff', '#3d8bff'],
    road: ['#77808e', '#727b89'],
    line: '#ffffff',
    fog: '#eef4fb',
    leaf: ['#3e7a62', '#5c9b80'],
    hill: '#cfdcec',
    bld: '#9fb1c8',
    win: '#fff2c7',
    winP: 0.4,
    sun: '#ffffff',
    night: false,
    snow: true,
  },
];
