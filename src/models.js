// 橘宝快逃 CHASE — all 3D models are built from primitives in code (no model files).
// Parts that share a material are merged into one geometry with vertex colours so
// each obstacle type costs only one or two draw calls, even when instanced.
import {
  BoxGeometry,
  CylinderGeometry,
  SphereGeometry,
  ConeGeometry,
  TorusGeometry,
  CapsuleGeometry,
  IcosahedronGeometry,
  PlaneGeometry,
  Shape,
  ShapeGeometry,
  Float32BufferAttribute,
  Matrix4,
  Euler,
  Quaternion,
  Vector3,
  Color,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const _m = new Matrix4();
const _q = new Quaternion();
const _e = new Euler();
const _v = new Vector3();
const _s = new Vector3();
const _c = new Color();

// apply a transform + flat vertex colour; returns a non-indexed-safe geometry
export function P(geo, color, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) {
  _e.set(r[0], r[1], r[2]);
  _q.setFromEuler(_e);
  _m.compose(_v.set(p[0], p[1], p[2]), _q, _s.set(s[0], s[1], s[2]));
  geo.applyMatrix4(_m);
  _c.set(color).convertSRGBToLinear();
  const n = geo.attributes.position.count;
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    a[i * 3] = _c.r;
    a[i * 3 + 1] = _c.g;
    a[i * 3 + 2] = _c.b;
  }
  geo.setAttribute('color', new Float32BufferAttribute(a, 3));
  if (!geo.attributes.uv) geo.setAttribute('uv', new Float32BufferAttribute(new Float32Array(n * 2), 2));
  return geo.index ? geo.toNonIndexed() : geo;
}

export function merge(list) {
  const g = mergeGeometries(list, false);
  for (const x of list) x.dispose();
  g.computeBoundingSphere();
  g.boundingSphere.radius += 2;
  return g;
}

const rbox = (w, h, d, r = 0.06, seg = 2) => new RoundedBoxGeometry(w, h, d, seg, r);
const cyl = (rt, rb, h, n = 16) => new CylinderGeometry(rt, rb, h, n);
const sph = (r, w = 16, h = 12) => new SphereGeometry(r, w, h);
const HALF = Math.PI / 2;

// ------------------------------------------------------------ obstacles
// All obstacles are modelled with their footprint centred on the origin, sitting on y=0,
// facing the player (+z is towards the camera).

export function boxModel() {
  // a big cardboard box (textured) + a small one on top for silhouette interest
  const tex = merge([
    P(rbox(1.5, 0.78, 0.96, 0.04), '#ffffff', [0, 0.39, 0]),
    P(rbox(0.7, 0.36, 0.6, 0.03), '#ffffff', [-0.28, 0.78 + 0.18, 0.05], [0, 0.25, 0]),
  ]);
  return { tex };
}

export function vanModel() {
  // delivery van seen from behind: 2 m wide, 3 m tall, 3.4 m long
  const col = [];
  col.push(P(rbox(1.96, 2.35, 2.6, 0.12, 3), '#f7f5f0', [0, 1.55, 0.35]));
  col.push(P(rbox(1.9, 1.55, 1.0, 0.18, 3), '#f7f5f0', [0, 1.1, -1.35]));
  col.push(P(rbox(1.98, 0.28, 3.3, 0.08), '#ff8a3d', [0, 1.05, 0.05]));
  col.push(P(rbox(1.7, 0.55, 0.06, 0.02), '#24303d', [0, 1.55, -1.83], [-0.35, 0, 0]));
  col.push(P(rbox(2.04, 0.22, 0.22, 0.06), '#3b3f46', [0, 0.38, 1.62]));
  for (const sx of [-0.86, 0.86])
    for (const sz of [1.0, -1.15]) {
      col.push(P(cyl(0.38, 0.38, 0.28, 18), '#22252b', [sx, 0.38, sz], [0, 0, HALF]));
      col.push(P(cyl(0.2, 0.2, 0.3, 12), '#c5cad1', [sx * 1.01, 0.38, sz], [0, 0, HALF]));
    }
  const tex = merge([P(new PlaneGeometry(1.92, 2.2), '#ffffff', [0, 1.55, 1.661])]);
  const glow = merge([
    P(rbox(0.16, 0.34, 0.06, 0.02), '#ff3b30', [-0.85, 0.95, 1.67]),
    P(rbox(0.16, 0.34, 0.06, 0.02), '#ff3b30', [0.85, 0.95, 1.67]),
    P(rbox(0.5, 0.06, 0.06, 0.02), '#ff3b30', [0, 2.72, 1.67]),
  ]);
  return { col: merge(col), tex, glow };
}

// a box whose top is smaller than its bottom: bonnets, cabins, windscreens
function taper(w0, d0, w1, d1, h, dz = 0) {
  const g = new BoxGeometry(1, 1, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const top = p.getY(i) > 0;
    p.setXYZ(i, p.getX(i) * (top ? w1 : w0), p.getY(i) * h, p.getZ(i) * (top ? d1 : d0) + (top ? dz : 0));
  }
  g.computeVertexNormals();
  return g;
}

function wheels(list, r, w, xs, zs, hub = '#c5cad1') {
  for (const x of xs)
    for (const z of zs) {
      list.push(P(cyl(r, r, w, 18), '#22252b', [x, r, z], [0, 0, HALF]));
      list.push(P(cyl(r * 0.55, r * 0.55, w + 0.02, 12), hub, [x * 1.005, r, z], [0, 0, HALF]));
    }
}

// Cars, buses and trailers come in several colours: `body` is white and takes the colour of its
// instance, `col` keeps its own.
export function carModel() {
  // a small saloon: 1.76 m wide, roof at 1.22 m, 3.4 m long. Low enough to jump onto.
  const body = [
    P(rbox(1.76, 0.4, 3.36, 0.15, 3), '#ffffff', [0, 0.47, 0]),
    P(taper(1.7, 3.2, 1.56, 2.98, 0.17), '#ffffff', [0, 0.735, 0]),
    P(taper(1.27, 1.42, 1.2, 1.3, 0.06), '#ffffff', [0, 1.19, 0.2]),
  ];
  for (const s of [-1, 1]) body.push(P(rbox(0.07, 0.42, 0.16, 0.02), '#ffffff', [s * 0.68, 0.98, 0.9], [0.62, 0, s * 0.26]));
  const col = [
    P(taper(1.52, 2.36, 1.26, 1.4, 0.36, 0.06), '#1d2833', [0, 0.99, 0.14]),
    P(rbox(1.72, 0.17, 0.16, 0.05), '#2a2e35', [0, 0.33, 1.63]),
    P(rbox(1.72, 0.17, 0.16, 0.05), '#2a2e35', [0, 0.33, -1.63]),
    P(rbox(0.46, 0.14, 0.03, 0.01), '#f3f1ea', [0, 0.52, 1.69]),
    P(rbox(0.2, 0.05, 0.03, 0.01), '#d8dce2', [0, 0.69, 1.68]),
    P(cyl(0.045, 0.045, 0.12, 8), '#8b9098', [0.52, 0.24, 1.68], [HALF, 0, 0]),
  ];
  for (const s of [-1, 1]) col.push(P(rbox(0.16, 0.1, 0.1, 0.03), '#2a2e35', [s * 0.9, 0.86, -0.72]));
  wheels(col, 0.31, 0.22, [-0.78, 0.78], [1.04, -1.06]);
  const glow = merge([
    P(rbox(0.4, 0.13, 0.05, 0.02), '#ff3128', [-0.6, 0.6, 1.675]),
    P(rbox(0.4, 0.13, 0.05, 0.02), '#ff3128', [0.6, 0.6, 1.675]),
    P(rbox(0.36, 0.035, 0.03, 0.01), '#ff3128', [0, 1.13, 0.96]),
  ]);
  return { body: merge(body), col: merge(col), glow };
}

export function busModel() {
  // a city bus: 2.04 m wide, 2.95 m tall, 8.4 m long
  const body = [P(rbox(2.02, 2.5, 8.36, 0.16, 3), '#ffffff', [0, 1.7, 0])];
  const col = [
    P(rbox(2.05, 0.84, 7.5, 0.05), '#22303c', [0, 2.02, -0.2]),
    P(rbox(1.56, 0.8, 0.05, 0.03), '#22303c', [0, 2.05, 4.175]),
    P(rbox(2.05, 0.2, 8.2, 0.04), '#f4f1ea', [0, 1.36, 0]),
    P(rbox(1.3, 0.42, 0.05, 0.02), '#33393f', [0, 0.95, 4.175]),
    P(rbox(2.0, 0.24, 0.2, 0.06), '#2b2f35', [0, 0.5, 4.12]),
    P(rbox(0.5, 0.15, 0.03, 0.01), '#f3f1ea', [0, 0.62, 4.23]),
  ];
  for (const y of [0.82, 0.95, 1.08]) col.push(P(new BoxGeometry(1.2, 0.03, 0.03), '#5a626b', [0, y, 4.21]));
  for (const z of [-2.6, -0.9, 0.8, 2.5]) for (const s of [-1, 1]) col.push(P(new BoxGeometry(0.03, 0.84, 0.09), '#f4f1ea', [s * 1.03, 2.02, z]));
  // the roof, for whoever runs along it: two hatches, a cooler, gutters
  for (const z of [2.3, -2.4]) {
    col.push(P(rbox(0.86, 0.05, 0.86, 0.02), '#d9dcd6', [0, 2.955, z]));
    col.push(P(rbox(0.62, 0.05, 0.62, 0.02), '#8d969c', [0, 2.965, z]));
  }
  col.push(P(rbox(1.3, 0.05, 1.7, 0.02), '#c9cdc8', [0, 2.955, 0]));
  for (let i = 0; i < 6; i++) col.push(P(new BoxGeometry(1.1, 0.03, 0.07), '#6f787f', [0, 2.985, -0.62 + i * 0.25]));
  for (const s of [-1, 1]) col.push(P(new BoxGeometry(0.05, 0.03, 7.9), '#f4f1ea', [s * 0.86, 2.95, 0]));
  wheels(col, 0.44, 0.28, [-0.9, 0.9], [2.35, -2.75]);
  const glow = merge([
    P(rbox(0.17, 0.5, 0.05, 0.02), '#ff3128', [-0.88, 1.0, 4.19]),
    P(rbox(0.17, 0.5, 0.05, 0.02), '#ff3128', [0.88, 1.0, 4.19]),
    P(rbox(0.95, 0.2, 0.05, 0.02), '#ffb21e', [0, 2.7, 4.18]),
  ]);
  return { body: merge(body), col: merge(col), glow };
}

export function semiModel() {
  // a container on a skeleton trailer: the belly is 1.05 m up and the middle is clear between the
  // wheels, so a cat lying flat on a skateboard fits underneath. The striped sill says: duck.
  const body = [P(rbox(2.02, 2.16, 8.9, 0.04, 1), '#ffffff', [0, 2.22, 0])];
  const col = [];
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) body.push(P(new BoxGeometry(0.05, 1.9, 0.42), '#e4e4e4', [s * 1.015, 2.24, -3.9 + i * 0.97]));
  for (const x of [-0.62, -0.28, 0.28, 0.62]) col.push(P(cyl(0.022, 0.022, 1.9, 6), '#d5d9de', [x, 2.24, 4.475]));
  for (const x of [-0.62, -0.28, 0.28, 0.62]) col.push(P(new BoxGeometry(0.12, 0.05, 0.05), '#aeb4bb', [x, 1.95, 4.49]));
  col.push(P(new BoxGeometry(0.025, 2.0, 0.02), '#20242a', [0, 2.24, 4.455]));
  for (const s of [-1, 1]) col.push(P(new BoxGeometry(0.12, 0.13, 8.6), '#3a4048', [s * 0.52, 1.1, 0]));
  for (let i = 0; i < 9; i++) body.push(P(new BoxGeometry(1.86, 0.03, 0.3), '#e4e4e4', [0, 3.3, -3.9 + i * 0.97]));
  for (const z of [-3.4, -1.7, 0, 1.7]) col.push(P(new BoxGeometry(1.7, 0.08, 0.12), '#3a4048', [0, 1.12, z]));
  wheels(col, 0.46, 0.26, [-0.87, 0.87], [3.5, 2.5, -3.3]);
  for (const s of [-1, 1]) col.push(P(rbox(0.3, 0.42, 0.03, 0.01), '#22252b', [s * 0.87, 0.55, 4.1]));
  const tex = merge([P(rbox(2.02, 0.26, 0.08, 0.02), '#ffffff', [0, 1.2, 4.47])]);
  const glow = [
    P(rbox(0.26, 0.13, 0.05, 0.02), '#ff3128', [-0.84, 1.0, 4.47]),
    P(rbox(0.26, 0.13, 0.05, 0.02), '#ff3128', [0.84, 1.0, 4.47]),
  ];
  for (const z of [-3, -1, 1, 3]) for (const s of [-1, 1]) glow.push(P(new BoxGeometry(0.03, 0.07, 0.14), '#ffb21e', [s * 1.03, 1.2, z]));
  return { body: merge(body), col: merge(col), tex, glow: merge(glow) };
}

// the turn signal: a lit arrow on a dark board, big enough to read three seconds ahead (points to +x)
export function blinkModel() {
  const a = new Shape();
  a.moveTo(0.23, 0);
  a.lineTo(0.0, 0.2);
  a.lineTo(0.0, 0.08);
  a.lineTo(-0.22, 0.08);
  a.lineTo(-0.22, -0.08);
  a.lineTo(0.0, -0.08);
  a.lineTo(0.0, -0.2);
  return merge([P(rbox(0.62, 0.52, 0.05, 0.02), '#17191e'), P(new ShapeGeometry(a), '#ffc21a', [0, 0, 0.035])]);
}

// ------------------------------------------------------------ pickups
export function fishModel() {
  // a little golden dried fish, about 0.8 m long (game scale), nose towards -z
  const body = sph(0.5, 18, 12);
  const g = merge([
    P(body, '#ffc93c', [0, 0, 0], [0, 0, 0], [0.22, 0.42, 0.8]),
    P(cyl(0.0, 0.28, 0.35, 3), '#ffb21e', [0, 0, 0.5], [HALF, 0, 0], [0.4, 1, 1]),
    P(sph(0.06, 8, 6), '#3b2418', [0.1, 0.08, -0.22]),
    P(sph(0.06, 8, 6), '#3b2418', [-0.1, 0.08, -0.22]),
    P(cyl(0.0, 0.12, 0.18, 3), '#ffb21e', [0, 0.22, 0.05], [0, 0, 0], [0.3, 1, 1.4]),
  ]);
  return g;
}

export function nipModel() {
  // catnip sprig: three glowing leaves round a stem
  const parts = [P(cyl(0.03, 0.04, 0.7, 6), '#2f7d32', [0, 0, 0])];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    parts.push(P(sph(0.5, 10, 8), i & 1 ? '#7dff6a' : '#45d65a', [Math.cos(a) * 0.2, 0.12 + (i % 3) * 0.12, Math.sin(a) * 0.2], [0, -a, 0.6], [0.34, 0.07, 0.18]));
  }
  return merge(parts);
}

// ------------------------------------------------------------ scenery
export function treeModel() {
  const trunk = merge([P(cyl(0.12, 0.18, 1.6, 8), '#7a4f2e', [0, 0.8, 0])]);
  const crown = merge([
    P(new IcosahedronGeometry(1.25, 1), '#ffffff', [0, 2.3, 0]),
    P(new IcosahedronGeometry(0.85, 1), '#ffffff', [0.55, 2.95, 0.15]),
    P(new IcosahedronGeometry(0.75, 1), '#ffffff', [-0.5, 2.85, -0.2]),
  ]);
  return { trunk, crown };
}

export function lampModel() {
  // street lamp leaning over the road (arm points towards -x, mirrored by scale for the other side)
  const col = merge([
    P(cyl(0.07, 0.09, 4.6, 8), '#4a5563', [0, 2.3, 0]),
    P(cyl(0.05, 0.05, 1.3, 6), '#4a5563', [-0.6, 4.55, 0], [0, 0, HALF]),
    P(rbox(0.5, 0.14, 0.26, 0.04), '#3b4450', [-1.2, 4.5, 0]),
    P(cyl(0.16, 0.2, 0.3, 8), '#3b4450', [0, 0.15, 0]),
  ]);
  const glow = merge([P(rbox(0.42, 0.05, 0.2, 0.02), '#fff3c4', [-1.2, 4.42, 0])]);
  return { col, glow };
}

export function hydrantModel() {
  return merge([
    P(cyl(0.16, 0.18, 0.55, 10), '#e23b3b', [0, 0.28, 0]),
    P(sph(0.17, 10, 6), '#e23b3b', [0, 0.56, 0]),
    P(cyl(0.06, 0.06, 0.46, 8), '#c22d2d', [0, 0.36, 0], [0, 0, HALF]),
    P(cyl(0.21, 0.21, 0.06, 10), '#c22d2d', [0, 0.03, 0]),
  ]);
}

export function bushModel() {
  return merge([
    P(new IcosahedronGeometry(0.6, 1), '#ffffff', [0, 0.45, 0], [0, 0, 0], [1.3, 0.8, 1]),
    P(new IcosahedronGeometry(0.45, 1), '#ffffff', [0.6, 0.35, 0.1]),
    P(new IcosahedronGeometry(0.42, 1), '#ffffff', [-0.6, 0.32, -0.1]),
  ]);
}

export function buildingModel(h) {
  // 8 m wide box; facade texture repeats every 4 m across and 8 m up (uv scaled here)
  const g = new BoxGeometry(7.6, h, 7.6);
  const uv = g.attributes.uv;
  const pos = g.attributes.position;
  const nrm = g.attributes.normal;
  for (let i = 0; i < uv.count; i++) {
    const ny = Math.abs(nrm.getY(i));
    if (ny > 0.5) {
      uv.setXY(i, 0.02, 0.02); // roof: wall colour
      continue;
    }
    uv.setXY(i, uv.getX(i) * 2, ((pos.getY(i) + h / 2) / 8) * 1);
  }
  const body = P(g, '#ffffff', [0, h / 2, 0]);
  const roof = P(rbox(7.9, 0.4, 7.9, 0.08), '#8e8a86', [0, h + 0.2, 0]);
  // roof props: water tank / AC box
  const extra = P(rbox(1.6, 1.0, 1.4, 0.1), '#b9b6b2', [1.6, h + 0.9, -1.2]);
  return { body: merge([body]), trim: merge([roof, extra]) };
}

export function shadowGeo() {
  const g = new PlaneGeometry(1, 1);
  g.rotateX(-HALF);
  return g;
}

// ------------------------------------------------------------ the robot vacuum (giant, 3 m across)
export function vacuumParts() {
  const body = merge([
    P(cyl(1.5, 1.55, 0.5, 48), '#2f343d', [0, 0.32, 0]),
    P(cyl(1.38, 1.46, 0.12, 48), '#454c58', [0, 0.62, 0]),
    P(new TorusGeometry(1.5, 0.08, 8, 48, Math.PI * 1.1), '#1b1e24', [0, 0.34, 0], [HALF, 0, Math.PI * 0.95]),
    P(cyl(0.3, 0.34, 0.24, 20), '#1f232a', [0, 0.78, -0.55]),
    P(cyl(1.0, 1.0, 0.04, 40), '#11141a', [0, 0.69, 0.15]),
  ]);
  const ring = merge([P(new TorusGeometry(1.52, 0.035, 6, 64), '#ffffff', [0, 0.5, 0], [HALF, 0, 0])]);
  const lidar = merge([P(cyl(0.22, 0.22, 0.06, 16), '#ffffff', [0, 0.93, -0.55])]);
  const brush = merge([0, 1, 2].map((k) => P(cyl(0.02, 0.01, 0.55, 4), '#d6d9de', [Math.cos((k * 2 * Math.PI) / 3) * 0.27, 0, Math.sin((k * 2 * Math.PI) / 3) * 0.27], [0, -(k * 2 * Math.PI) / 3, HALF])));
  const face = new PlaneGeometry(1.5, 0.75);
  face.rotateX(-HALF);
  face.translate(0, 0.72, 0.42);
  return { body, ring, lidar, brush, face };
}

// ------------------------------------------------------------ the cat (橘宝) on a skateboard
// Built facing -z (away from the camera). Returns named parts so the game can animate them.
export function catParts() {
  const board = merge([
    P(rbox(0.56, 0.06, 1.25, 0.03, 3), '#1fb6a6', [0, 0.17, 0]),
    P(rbox(0.5, 0.012, 1.1, 0.005), '#14403c', [0, 0.205, 0]),
    P(rbox(0.2, 0.05, 0.1, 0.02), '#9aa3ad', [0, 0.12, -0.4]),
    P(rbox(0.2, 0.05, 0.1, 0.02), '#9aa3ad', [0, 0.12, 0.4]),
    ...[-0.4, 0.4].flatMap((z) => [-0.17, 0.17].map((x) => P(cyl(0.065, 0.065, 0.07, 12), '#ffd23f', [x, 0.07, z], [0, 0, HALF])))]);
  const legs = [];
  for (const [x, z] of [
    [-0.15, -0.26],
    [0.15, -0.26],
    [-0.16, 0.2],
    [0.16, 0.2],
  ])
    legs.push({ geo: merge([P(new CapsuleGeometry(0.075, 0.12, 4, 8), '#f4a24a', [0, -0.09, 0]), P(sph(0.085, 10, 8), '#fff1df', [0, -0.2, -0.02], [0, 0, 0], [1, 0.7, 1.2])]), x, z });
  const ears = merge([
    ...[-1, 1].flatMap((s) => [
      P(new ConeGeometry(0.12, 0.24, 4, 1), '#e98a2c', [s * 0.16, 0.27, 0.02], [0, Math.PI / 4, s * -0.32], [1, 1, 0.55]),
      P(new ConeGeometry(0.07, 0.13, 4, 1), '#ffb3b8', [s * 0.148, 0.255, -0.01], [0, Math.PI / 4, s * -0.3], [1, 1, 0.3]),
    ]),
  ]);
  const face = merge([
    // muzzle, nose, eyes (on the far side, mostly seen on the title/over screens and when turning)
    P(sph(0.13, 12, 10), '#fff1df', [0, -0.07, -0.25], [0, 0, 0], [1.2, 0.8, 0.8]),
    P(sph(0.03, 8, 6), '#ff7d8c', [0, -0.03, -0.35]),
    P(sph(0.045, 8, 6), '#2b1b12', [-0.11, 0.05, -0.28]),
    P(sph(0.045, 8, 6), '#2b1b12', [0.11, 0.05, -0.28]),
  ]);
  const scarf = merge([P(new TorusGeometry(0.2, 0.05, 8, 20), '#ff3b5c', [0, 0, 0], [HALF, 0, 0], [1, 1.1, 1])]);
  const scarfTail = merge([P(rbox(0.1, 0.03, 0.34, 0.015), '#ff3b5c', [0, 0, 0.17])]);
  const tailSeg = new CapsuleGeometry(0.055, 0.12, 4, 8);
  return { board, legs, ears, face, scarf, scarfTail, tailSeg };
}

// short reflector posts along both road edges, one strip that slides with the road:
// close to the cat, so they whip past and show the speed
export function postStrip(len, step, x) {
  const list = [];
  for (let z = -len / 2; z <= len / 2; z += step)
    for (const s of [-1, 1]) {
      list.push(P(new BoxGeometry(0.13, 0.9, 0.13), '#f4f4f2', [s * x, 0.45, z]));
      list.push(P(new BoxGeometry(0.14, 0.12, 0.14), s < 0 ? '#ff7a1f' : '#ffd23a', [s * x, 0.74, z]));
    }
  return merge(list);
}
