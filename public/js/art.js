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

// ------------------------------------------------------------ cat (from behind)
function drawCatBack(flap) {
  const c = cv(256, 256);
  const x = c.getContext('2d');
  x.lineJoin = 'round';
  x.lineCap = 'round';
  // tail
  x.strokeStyle = INK;
  x.lineWidth = 30;
  x.beginPath();
  x.moveTo(150, 205);
  x.bezierCurveTo(215, 200, 225, 140, 200 + flap * 8, 92);
  x.stroke();
  x.strokeStyle = '#f39a3d';
  x.lineWidth = 22;
  x.stroke();
  x.strokeStyle = '#d9701f';
  x.lineWidth = 6;
  for (const t of [0.45, 0.65, 0.85]) {
    const px = 150 + (200 - 150) * t + Math.sin(t * 3) * 14;
    const py = 205 + (92 - 205) * t;
    x.beginPath();
    x.moveTo(px - 10, py + 2);
    x.lineTo(px + 10, py - 2);
    x.stroke();
  }
  // body
  x.lineWidth = 7;
  x.strokeStyle = INK;
  ell(x, 128, 182, 76, 62);
  const bg = x.createRadialGradient(108, 160, 10, 128, 182, 90);
  bg.addColorStop(0, '#ffb560');
  bg.addColorStop(1, '#ec8a2c');
  x.fillStyle = bg;
  x.fill();
  x.stroke();
  // body stripes
  x.strokeStyle = '#d06a1b';
  x.lineWidth = 8;
  for (const [a, b] of [
    [150, 0.55],
    [172, 0.7],
    [194, 0.8],
  ]) {
    x.beginPath();
    x.ellipse(128, a + 30, 70 * b, 30, 0, Math.PI * 1.15, Math.PI * 1.85);
    x.stroke();
  }
  // hind paws
  x.lineWidth = 6;
  x.strokeStyle = INK;
  ell(x, 80, 236, 24, 13, '#fff4e6');
  x.stroke();
  ell(x, 176, 236, 24, 13, '#fff4e6');
  x.stroke();
  // scarf
  x.fillStyle = '#e8384f';
  x.strokeStyle = INK;
  x.lineWidth = 6;
  rr(x, 70, 112, 116, 26, 13);
  x.fill();
  x.stroke();
  x.beginPath();
  x.moveTo(98, 130);
  x.quadraticCurveTo(70 - flap * 10, 150, 40 - flap * 16, 144 + flap * 10);
  x.lineTo(46 - flap * 14, 168 + flap * 6);
  x.quadraticCurveTo(80, 160, 110, 136);
  x.closePath();
  x.fill();
  x.stroke();
  // head
  x.lineWidth = 7;
  ell(x, 128, 82, 66, 56);
  const hg = x.createRadialGradient(110, 62, 8, 128, 82, 70);
  hg.addColorStop(0, '#ffbb68');
  hg.addColorStop(1, '#ee8d2f');
  x.fillStyle = hg;
  x.fill();
  x.stroke();
  // ears
  for (const s of [-1, 1]) {
    x.beginPath();
    x.moveTo(128 + s * 22, 36);
    x.lineTo(128 + s * 58, 8);
    x.lineTo(128 + s * 64, 60);
    x.closePath();
    x.fillStyle = '#ee8d2f';
    x.fill();
    x.stroke();
    x.beginPath();
    x.moveTo(128 + s * 36, 38);
    x.lineTo(128 + s * 56, 22);
    x.lineTo(128 + s * 58, 50);
    x.closePath();
    x.fillStyle = '#d06a1b';
    x.fill();
  }
  // head stripes (tabby M from behind)
  x.strokeStyle = '#d06a1b';
  x.lineWidth = 8;
  for (const dx of [-22, 0, 22]) {
    x.beginPath();
    x.moveTo(128 + dx, 34);
    x.lineTo(128 + dx * 1.1, 62);
    x.stroke();
  }
  return c;
}

function drawBoard() {
  const c = cv(256, 72);
  const x = c.getContext('2d');
  x.lineWidth = 6;
  x.strokeStyle = INK;
  // wheels
  for (const s of [-1, 1]) {
    rr(x, 128 + s * 84 - 18, 30, 36, 34, 12);
    x.fillStyle = '#ffd23f';
    x.fill();
    x.stroke();
    ell(x, 128 + s * 84, 47, 6, 9, '#a07a00');
  }
  // truck
  x.fillStyle = '#9aa3ad';
  rr(x, 50, 24, 156, 12, 6);
  x.fill();
  x.stroke();
  // deck
  rr(x, 14, 8, 228, 22, 11);
  x.fillStyle = '#26c6b0';
  x.fill();
  x.stroke();
  x.fillStyle = '#ffffff55';
  rr(x, 30, 12, 196, 6, 3);
  x.fill();
  return c;
}

// ------------------------------------------------------------ cat (front, for menus)
export function drawCatFace(size = 256) {
  const c = cv(size, size);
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
  for (const s of [-1, 1]) {
    ell(x, 128 + s * 40, 132, 20, 24, INK);
    ell(x, 128 + s * 40 - 6, 124, 7, 8, '#fff');
    ell(x, 128 + s * 40 + 7, 140, 3.5, 4, '#fff');
    ell(x, 128 + s * 62, 172, 15, 9, '#ff9aa588');
  }
  x.strokeStyle = INK;
  x.lineWidth = 6;
  ell(x, 128, 166, 9, 6, '#ff7d8c');
  x.beginPath();
  x.moveTo(110, 184);
  x.quadraticCurveTo(119, 194, 128, 184);
  x.quadraticCurveTo(137, 194, 146, 184);
  x.stroke();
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

// ------------------------------------------------------------ obstacles
function drawBox() {
  const c = cv(200, 176);
  const x = c.getContext('2d');
  x.lineJoin = 'round';
  x.lineWidth = 6;
  x.strokeStyle = '#5a3a1c';
  // top face
  x.beginPath();
  x.moveTo(12, 40);
  x.lineTo(36, 10);
  x.lineTo(164, 10);
  x.lineTo(188, 40);
  x.closePath();
  x.fillStyle = '#e2b27a';
  x.fill();
  x.stroke();
  // front face
  rr(x, 12, 40, 176, 128, 6);
  const g = x.createLinearGradient(0, 40, 0, 168);
  g.addColorStop(0, '#cf9252');
  g.addColorStop(1, '#b07436');
  x.fillStyle = g;
  x.fill();
  x.stroke();
  x.fillStyle = '#ecd29c';
  x.fillRect(86, 12, 28, 30);
  x.fillRect(86, 43, 28, 60);
  // up arrows label
  x.strokeStyle = '#5a3a1c';
  x.lineWidth = 5;
  for (const ax of [46, 154]) {
    x.beginPath();
    x.moveTo(ax, 150);
    x.lineTo(ax, 118);
    x.moveTo(ax - 11, 129);
    x.lineTo(ax, 116);
    x.lineTo(ax + 11, 129);
    x.stroke();
  }
  return c;
}

function drawBar() {
  const c = cv(300, 260);
  const x = c.getContext('2d');
  x.lineJoin = 'round';
  x.lineWidth = 6;
  x.strokeStyle = '#2d2d38';
  // posts
  for (const px of [22, 266]) {
    rr(x, px, 70, 14, 186, 5);
    x.fillStyle = '#e9edf2';
    x.fill();
    x.stroke();
    x.fillStyle = '#e8384f';
    for (let y = 90; y < 250; y += 36) x.fillRect(px + 3, y, 8, 16);
    rr(x, px - 12, 244, 38, 14, 6);
    x.fillStyle = '#2d2d38';
    x.fill();
  }
  // beam (sits at ~0.95..1.4 m of a 2.0 m tall sprite)
  x.save();
  rr(x, 6, 84, 288, 46, 10);
  x.clip();
  x.fillStyle = '#fff';
  x.fillRect(0, 0, 300, 260);
  x.fillStyle = '#e8384f';
  for (let k = -60; k < 340; k += 44) {
    x.beginPath();
    x.moveTo(k, 132);
    x.lineTo(k + 22, 132);
    x.lineTo(k + 66, 82);
    x.lineTo(k + 44, 82);
    x.closePath();
    x.fill();
  }
  x.restore();
  rr(x, 6, 84, 288, 46, 10);
  x.stroke();
  // warning sign
  x.beginPath();
  x.moveTo(150, 6);
  x.lineTo(196, 78);
  x.lineTo(104, 78);
  x.closePath();
  x.fillStyle = '#ffcf33';
  x.fill();
  x.stroke();
  x.fillStyle = '#2d2d38';
  x.font = 'bold 46px system-ui, sans-serif';
  x.textAlign = 'center';
  x.fillText('!', 150, 70);
  // flashing light
  ell(x, 29, 62, 12, 12, '#ff9b2e');
  x.stroke();
  ell(x, 273, 62, 12, 12, '#ff9b2e');
  x.stroke();
  return c;
}

function drawVan() {
  const c = cv(300, 340);
  const x = c.getContext('2d');
  x.lineJoin = 'round';
  x.lineWidth = 7;
  x.strokeStyle = '#2a2f3a';
  // wheels
  for (const px of [42, 258]) {
    rr(x, px - 26, 286, 52, 50, 12);
    x.fillStyle = '#22252c';
    x.fill();
  }
  // body
  rr(x, 10, 18, 280, 286, 26);
  const g = x.createLinearGradient(0, 18, 0, 304);
  g.addColorStop(0, '#fbfaf6');
  g.addColorStop(1, '#d9dde3');
  x.fillStyle = g;
  x.fill();
  x.stroke();
  // roof highlight
  x.fillStyle = '#ffffffaa';
  rr(x, 30, 28, 240, 14, 7);
  x.fill();
  // stripe
  x.fillStyle = '#26c6b0';
  x.fillRect(13, 184, 274, 26);
  // doors
  x.lineWidth = 5;
  x.beginPath();
  x.moveTo(150, 50);
  x.lineTo(150, 262);
  x.stroke();
  rr(x, 34, 50, 232, 212, 12);
  x.stroke();
  // windows
  x.fillStyle = '#5d7487';
  rr(x, 46, 64, 92, 70, 10);
  x.fill();
  rr(x, 162, 64, 92, 70, 10);
  x.fill();
  x.fillStyle = '#ffffff55';
  x.fillRect(56, 72, 18, 54);
  x.fillRect(172, 72, 18, 54);
  // paw logo
  x.fillStyle = '#ff8a3d';
  ell(x, 98, 236, 17, 14, '#ff8a3d');
  for (const [dx, dy] of [
    [-18, -18],
    [-6, -26],
    [6, -26],
    [18, -18],
  ])
    ell(x, 98 + dx, 236 + dy, 6, 7, '#ff8a3d');
  // handles
  x.fillStyle = '#2a2f3a';
  rr(x, 136, 150, 8, 26, 4);
  x.fill();
  rr(x, 156, 150, 8, 26, 4);
  x.fill();
  // tail lights
  for (const px of [12, 268]) {
    rr(x, px, 60, 20, 96, 8);
    x.fillStyle = '#ff3b4f';
    x.fill();
    x.lineWidth = 4;
    x.stroke();
    x.fillStyle = '#ffd1d6';
    x.fillRect(px + 5, 66, 6, 30);
  }
  // bumper
  x.lineWidth = 6;
  rr(x, 4, 262, 292, 34, 12);
  x.fillStyle = '#3a404c';
  x.fill();
  x.stroke();
  return c;
}

function drawCar() {
  const c = cv(220, 150);
  const x = c.getContext('2d');
  x.lineJoin = 'round';
  x.lineWidth = 6;
  x.strokeStyle = '#2a1a1a';
  // antenna + flag
  x.beginPath();
  x.moveTo(170, 54);
  x.lineTo(184, 4);
  x.stroke();
  x.beginPath();
  x.moveTo(184, 6);
  x.lineTo(210, 14);
  x.lineTo(181, 24);
  x.closePath();
  x.fillStyle = '#ffd23f';
  x.fill();
  x.stroke();
  // tyres
  for (const px of [6, 170]) {
    rr(x, px, 84, 44, 62, 12);
    x.fillStyle = '#1e1f24';
    x.fill();
    x.fillStyle = '#4a4d57';
    x.fillRect(px + 8, 96, 28, 6);
    x.fillRect(px + 8, 112, 28, 6);
    x.fillRect(px + 8, 128, 28, 6);
  }
  // body
  rr(x, 30, 64, 160, 72, 20);
  const g = x.createLinearGradient(0, 64, 0, 136);
  g.addColorStop(0, '#ff5a5f');
  g.addColorStop(1, '#c81e3a');
  x.fillStyle = g;
  x.fill();
  x.stroke();
  // cabin
  x.beginPath();
  x.moveTo(62, 66);
  x.lineTo(78, 30);
  x.lineTo(142, 30);
  x.lineTo(158, 66);
  x.closePath();
  x.fillStyle = '#ff5a5f';
  x.fill();
  x.stroke();
  x.beginPath();
  x.moveTo(74, 62);
  x.lineTo(86, 38);
  x.lineTo(134, 38);
  x.lineTo(146, 62);
  x.closePath();
  x.fillStyle = '#9fe3ff';
  x.fill();
  // headlights
  ell(x, 58, 98, 15, 13, '#fff7b0');
  x.stroke();
  ell(x, 162, 98, 15, 13, '#fff7b0');
  x.stroke();
  // grille
  x.fillStyle = '#2a1a1a';
  rr(x, 88, 104, 44, 16, 6);
  x.fill();
  return c;
}

function drawFish() {
  const c = cv(120, 72);
  const x = c.getContext('2d');
  x.lineJoin = 'round';
  x.lineWidth = 5;
  x.strokeStyle = '#2e3a52';
  x.beginPath();
  x.moveTo(84, 36);
  x.lineTo(114, 12);
  x.lineTo(108, 36);
  x.lineTo(114, 60);
  x.closePath();
  x.fillStyle = '#8fb3d9';
  x.fill();
  x.stroke();
  ell(x, 52, 36, 42, 22);
  const g = x.createLinearGradient(0, 14, 0, 58);
  g.addColorStop(0, '#d8e9f7');
  g.addColorStop(0.5, '#9cc3e6');
  g.addColorStop(1, '#ffd77a');
  x.fillStyle = g;
  x.fill();
  x.stroke();
  x.strokeStyle = '#6d8db3';
  x.lineWidth = 3;
  for (const px of [46, 60, 74]) {
    x.beginPath();
    x.moveTo(px, 22);
    x.quadraticCurveTo(px - 6, 36, px, 50);
    x.stroke();
  }
  ell(x, 26, 32, 6, 6, '#2e3a52');
  ell(x, 24, 30, 2, 2, '#fff');
  return c;
}

function drawNip() {
  const c = cv(128, 128);
  const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 6, 64, 64, 62);
  g.addColorStop(0, '#d6ff9c');
  g.addColorStop(0.5, '#8ef05a66');
  g.addColorStop(1, '#8ef05a00');
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  x.lineJoin = 'round';
  x.lineWidth = 4;
  x.strokeStyle = '#1f5a22';
  x.beginPath();
  x.moveTo(64, 112);
  x.lineTo(64, 40);
  x.stroke();
  const leaf = (lx, ly, a) => {
    x.save();
    x.translate(lx, ly);
    x.rotate(a);
    x.beginPath();
    x.moveTo(0, 0);
    x.quadraticCurveTo(18, -14, 36, 0);
    x.quadraticCurveTo(18, 14, 0, 0);
    x.fillStyle = '#4fc43a';
    x.fill();
    x.stroke();
    x.restore();
  };
  leaf(64, 96, -0.5);
  leaf(64, 96, Math.PI + 0.5);
  leaf(64, 70, -0.7);
  leaf(64, 70, Math.PI + 0.7);
  leaf(64, 44, -Math.PI / 2);
  return c;
}

// ------------------------------------------------------------ scenery
function drawLamp() {
  const c = cv(96, 420);
  const x = c.getContext('2d');
  x.fillStyle = '#4b5361';
  x.fillRect(44, 40, 10, 376);
  x.fillRect(36, 404, 26, 16);
  x.beginPath();
  x.moveTo(49, 44);
  x.quadraticCurveTo(49, 14, 24, 16);
  x.lineWidth = 8;
  x.strokeStyle = '#4b5361';
  x.stroke();
  rr(x, 4, 12, 36, 14, 6);
  x.fill();
  ell(x, 22, 28, 12, 6, '#fff3c4');
  return c;
}

function drawTree(leaf, leaf2, snow) {
  const c = cv(256, 320);
  const x = c.getContext('2d');
  x.fillStyle = '#7a4f2e';
  rr(x, 114, 190, 28, 130, 8);
  x.fill();
  const blobs = [
    [128, 120, 92],
    [74, 160, 60],
    [182, 160, 62],
    [128, 70, 66],
  ];
  for (const [bx, by, r] of blobs) ell(x, bx, by, r, r * 0.9, leaf);
  for (const [bx, by, r] of blobs) ell(x, bx - r * 0.25, by - r * 0.3, r * 0.55, r * 0.45, leaf2);
  if (snow) for (const [bx, by, r] of blobs) ell(x, bx, by - r * 0.62, r * 0.7, r * 0.3, '#ffffff');
  return c;
}

function drawBush(leaf, leaf2, snow) {
  const c = cv(200, 110);
  const x = c.getContext('2d');
  for (const [bx, by, r] of [
    [50, 70, 40],
    [100, 58, 50],
    [152, 72, 40],
  ]) {
    ell(x, bx, by, r, r * 0.8, leaf);
    ell(x, bx - 8, by - 10, r * 0.55, r * 0.4, leaf2);
    if (snow) ell(x, bx, by - r * 0.55, r * 0.7, r * 0.25, '#fff');
  }
  return c;
}

function drawHydrant() {
  const c = cv(64, 100);
  const x = c.getContext('2d');
  x.fillStyle = '#e8384f';
  rr(x, 16, 26, 32, 70, 8);
  x.fill();
  ell(x, 32, 26, 18, 14, '#e8384f');
  x.fillRect(6, 44, 52, 14);
  x.fillStyle = '#ffd23f';
  x.fillRect(12, 90, 40, 8);
  return c;
}

function drawSkyline(p) {
  const w = 1024;
  const h = 260;
  const c = cv(w, h);
  const x = c.getContext('2d');
  // far hills
  x.fillStyle = p.hill;
  x.beginPath();
  x.moveTo(0, h);
  for (let i = 0; i <= w; i += 16) x.lineTo(i, 170 - Math.sin(i * 0.012) * 26 - Math.sin(i * 0.031) * 12);
  x.lineTo(w, h);
  x.fill();
  // buildings
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  let bx = 0;
  while (bx < w) {
    const bw = 40 + rnd() * 70;
    const bh = 50 + rnd() * 140;
    x.fillStyle = p.bld;
    x.fillRect(bx, h - bh, bw - 6, bh);
    if (rnd() < 0.3) x.fillRect(bx + bw * 0.3, h - bh - 18, 6, 18);
    x.fillStyle = p.win;
    for (let wy = h - bh + 10; wy < h - 12; wy += 16)
      for (let wx = bx + 7; wx < bx + bw - 14; wx += 13) if (rnd() < p.winP) x.fillRect(wx, wy, 6, 8);
    bx += bw;
  }
  return c;
}

function drawCloud() {
  const c = cv(256, 110);
  const x = c.getContext('2d');
  for (const [bx, by, r] of [
    [60, 72, 34],
    [110, 56, 46],
    [168, 64, 38],
    [206, 78, 26],
  ])
    ell(x, bx, by, r, r * 0.85, '#ffffff');
  x.fillRect(40, 72, 180, 30);
  return c;
}

function drawVacuum() {
  const c = cv(560, 300);
  const x = c.getContext('2d');
  x.lineJoin = 'round';
  // body
  ell(x, 280, 170, 270, 120);
  const g = x.createLinearGradient(0, 50, 0, 290);
  g.addColorStop(0, '#4a4f5c');
  g.addColorStop(1, '#16181d');
  x.fillStyle = g;
  x.fill();
  x.lineWidth = 8;
  x.strokeStyle = '#0d0e12';
  x.stroke();
  // top plate
  ell(x, 280, 140, 200, 74, '#2a2e37');
  ell(x, 280, 128, 120, 40, '#3a3f4b');
  ell(x, 256, 116, 60, 14, '#ffffff22');
  // bumper band
  x.strokeStyle = '#6b7280';
  x.lineWidth = 10;
  x.beginPath();
  x.ellipse(280, 170, 262, 112, 0, Math.PI * 0.08, Math.PI * 0.92);
  x.stroke();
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

export function buildArt() {
  const cats = [drawCatBack(0), drawCatBack(1)];
  const art = {
    cats,
    board: drawBoard(),
    box: drawBox(),
    bar: drawBar(),
    van: drawVan(),
    car: drawCar(),
    fish: drawFish(),
    nip: drawNip(),
    lamp: drawLamp(),
    hydrant: drawHydrant(),
    cloud: drawCloud(),
    vacuum: drawVacuum(),
    biome: BIOMES.map((b) => ({
      tree: drawTree(b.leaf[0], b.leaf[1], b.snow),
      bush: drawBush(b.leaf[0], b.leaf[1], b.snow),
      skyline: drawSkyline(b),
    })),
  };
  return art;
}
