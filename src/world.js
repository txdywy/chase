// 橘宝快逃 CHASE — the WebGL (three.js) view of the game.
// The simulation lives in logic.js and knows nothing about this file. Here we turn the game
// state into a 3D street: a "curved world" vertex bend makes the straight simulation look like
// a road that sweeps left/right and up/down, instanced meshes keep draw calls low, and blob
// shadows instead of shadow maps keep phones cool.
import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  Fog,
  Color,
  HemisphereLight,
  DirectionalLight,
  Mesh,
  Group,
  InstancedMesh,
  PlaneGeometry,
  SphereGeometry,
  CylinderGeometry,
  BoxGeometry,
  BufferGeometry,
  BufferAttribute,
  DynamicDrawUsage,
  MeshLambertMaterial,
  MeshPhongMaterial,
  MeshBasicMaterial,
  ShaderMaterial,
  Points,
  Matrix4,
  Quaternion,
  Euler,
  Vector3,
  ACESFilmicToneMapping,
  AdditiveBlending,
  BackSide,
  DoubleSide,
  MathUtils,
  Shape,
  ShapeGeometry,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { TICK, SEG, LANE_W, ROAD_HALF, hash32, clamp, smooth } from './logic.js';
import { BIOMES } from './art.js';
import * as T from './tex.js';
import * as M from './models.js';

export const DRAW = 175; // metres of road drawn ahead
export const BIOME_LEN = 1500;
const CELL = 8;

// ------------------------------------------------------------ curved-world bend
const bendU = { uBend: { value: [0, 0] }, uOrigin: { value: 0 } };
const BEND_VS = /* glsl */ `
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
vec4 bendW = modelMatrix * mvPosition;
float bendD = max( uOrigin - bendW.z, 0.0 );
bendW.xy += uBend * ( bendD * bendD );
mvPosition = viewMatrix * bendW;
gl_Position = projectionMatrix * mvPosition;
`;
function onBend(shader) {
  shader.uniforms.uBend = bendU.uBend;
  shader.uniforms.uOrigin = bendU.uOrigin;
  shader.vertexShader = 'uniform vec2 uBend;\nuniform float uOrigin;\n' + shader.vertexShader.replace('#include <project_vertex>', BEND_VS);
}
function bent(mat) {
  mat.onBeforeCompile = onBend;
  mat.customProgramCacheKey = () => 'bend';
  return mat;
}

// ------------------------------------------------------------ 3D palettes per biome
const EXTRA = [
  { sun: '#fff1d6', sunI: 2.6, hemiS: '#e4f1ff', hemiG: '#7d8f6a', hemiI: 1.9, road: '#f2f2f4', walk: '#ffffff', grass: '#86c86c', crown: '#5fb257', bush: '#4fa24a', bld: '#ffffff', sky2: '#a8d2ff', night: 0, lamp: 0, fogN: 45, exp: 1.05 },
  { sun: '#ffb27a', sunI: 2.2, hemiS: '#ffd2b0', hemiG: '#7a5a5a', hemiI: 1.6, road: '#e6d2cc', walk: '#f3dccb', grass: '#b0a557', crown: '#c8862f', bush: '#a66b2c', bld: '#ffd9c2', sky2: '#ff9a7a', night: 0.45, lamp: 0.6, fogN: 40, exp: 1.05 },
  { sun: '#b4c2ff', sunI: 1.4, hemiS: '#7a84d0', hemiG: '#2a2d48', hemiI: 1.6, road: '#9aa1c4', walk: '#a3a8c8', grass: '#35605a', crown: '#348276', bush: '#2c6c62', bld: '#9a9cd0', sky2: '#2a2060', night: 1, lamp: 1, fogN: 30, exp: 1.2 },
  { sun: '#ffffff', sunI: 2.3, hemiS: '#eef4ff', hemiG: '#b8c4d4', hemiI: 1.9, road: '#e2e7ee', walk: '#ffffff', grass: '#f4f7fb', crown: '#e9f1f6', bush: '#e2ecf2', bld: '#e6ecf5', sky2: '#d6e6f8', night: 0.2, lamp: 0.3, fogN: 35, exp: 1.0 },
];
const PAL = BIOMES.map((b, i) => {
  const e = EXTRA[i];
  const c = (h) => new Color(h);
  return {
    skyTop: c(b.skyTop),
    skyBot: c(b.skyBot),
    sky2: c(e.sky2),
    fog: c(b.fog),
    sun: c(e.sun),
    sunI: e.sunI,
    hemiS: c(e.hemiS),
    hemiG: c(e.hemiG),
    hemiI: e.hemiI,
    road: c(e.road),
    walk: c(e.walk),
    grass: c(e.grass),
    crown: c(e.crown),
    bush: c(e.bush),
    bld: c(e.bld),
    hill: c(b.hill),
    skyline: c(b.bld),
    night: e.night,
    lamp: e.lamp,
    fogN: e.fogN,
    exp: e.exp,
    snow: b.snow,
  };
});

const BUILD_COLS = ['#f3d9c6', '#cfe0ee', '#f6e7b8', '#d9e8d0', '#efc9c9', '#e3d6ef', '#f4f1ea', '#c9dbe6', '#f0d0b0'].map((h) => new Color(h));
const BUILD_H = [7, 10.5, 14, 19];
// body colours of the traffic, by the vehicle's `paint`
const cols = (list) => list.map((h) => new Color(h));
const PAINT = {
  car: cols(['#e5463c', '#2f79d8', '#f5f4ef', '#39404a', '#f4b52c', '#2fa384', '#a9b2bc', '#e982a6']),
  bus: cols(['#2f9e6e', '#e5533f', '#2f79d8', '#f0a02e', '#2f9e6e', '#8a5bc4', '#2f79d8', '#e5533f']),
  semi: cols(['#2f74b5', '#c4473b', '#3b8f6a', '#d78a2a', '#5c6672', '#2f74b5', '#7b59ad', '#c4473b']),
};
// where a vehicle's blinkers are: from its middle, and up
const BLINK = { car: [0.55, 0.68], van: [0.6, 1.5], bus: [0.66, 1.42], semi: [0.66, 1.66] };

// ------------------------------------------------------------ helpers
const _m = new Matrix4();
const _m2 = new Matrix4();
const _m3 = new Matrix4();
const _q = new Quaternion();
const _e = new Euler();
const _p = new Vector3();
const _s = new Vector3();
const _c = new Color();

function compose(x, y, z, rx, ry, rz, sx, sy = sx, sz = sx) {
  _e.set(rx, ry, rz);
  _q.setFromEuler(_e);
  return _m.compose(_p.set(x, y, z), _q, _s.set(sx, sy, sz));
}

class Batch {
  constructor(scene, geo, mat, cap, tint = false) {
    this.mesh = new InstancedMesh(geo, mat, cap);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    this.cap = cap;
    this.n = 0;
    if (tint) this.mesh.setColorAt(0, new Color(1, 1, 1)); // (so its shader is ready before the start)
    scene.add(this.mesh);
  }
  begin() {
    this.n = 0;
  }
  push(m, color) {
    if (this.n >= this.cap) return;
    this.mesh.setMatrixAt(this.n, m);
    if (color) this.mesh.setColorAt(this.n, color);
    this.n++;
  }
  end() {
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}

// ------------------------------------------------------------ particles
const PMAX = 420;
const P_VS = /* glsl */ `
attribute float size;
attribute vec4 pcol;
uniform vec2 uBend;
uniform float uOrigin;
uniform float uScale;
varying vec4 vC;
void main() {
  vec4 w = modelMatrix * vec4( position, 1.0 );
  float d = max( uOrigin - w.z, 0.0 );
  w.xy += uBend * ( d * d );
  vec4 mv = viewMatrix * w;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = size * uScale / max( -mv.z, 0.1 );
  vC = pcol;
}`;
const P_FS = /* glsl */ `
varying vec4 vC;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep( 0.5, 0.15, length( c ) );
  if ( a * vC.a < 0.01 ) discard;
  gl_FragColor = vec4( vC.rgb, vC.a * a );
}`;

// ------------------------------------------------------------ sky
const SKY_VS = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize( position );
  vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
  gl_Position = p.xyww;
}`;
const SKY_FS = /* glsl */ `
uniform vec3 top;
uniform vec3 bot;
uniform vec3 glow;
uniform vec3 sunDir;
uniform float stars;
varying vec3 vDir;
float h( vec3 p ) { return fract( sin( dot( p, vec3( 12.9898, 78.233, 37.719 ) ) ) * 43758.5453 ); }
void main() {
  float y = vDir.y;
  vec3 c = mix( bot, top, smoothstep( -0.02, 0.55, y ) );
  float s = max( dot( vDir, sunDir ), 0.0 );
  c += glow * ( pow( s, 6.0 ) * 0.35 + pow( s, 200.0 ) * 1.4 );
  c = mix( c, bot, smoothstep( 0.12, -0.05, y ) );
  if ( stars > 0.0 && y > 0.05 ) {
    vec3 q = floor( vDir * 180.0 );
    float r = h( q );
    c += vec3( step( 0.9965, r ) * stars * smoothstep( 0.05, 0.3, y ) );
  }
  gl_FragColor = vec4( c, 1.0 );
}`;

// ------------------------------------------------------------ the world
export class World {
  constructor(canvas, opts = {}) {
    const low = !!opts.low;
    this.calm = !!opts.calm; // prefers-reduced-motion: no camera shake or rumble
    this.renderer = new WebGLRenderer({
      canvas,
      antialias: !low,
      alpha: false,
      stencil: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: !!opts.preserve,
    });
    const r = this.renderer;
    r.toneMapping = ACESFilmicToneMapping;
    r.toneMappingExposure = 1.05;
    r.setClearColor(0x87c8ff, 1);
    this.maxPR = low ? 1 : 2;
    this.pr = 1;
    this.prScale = 1;
    this.scene = new Scene();
    this.scene.fog = new Fog(0xcfe3f5, 40, DRAW);
    this.camera = new PerspectiveCamera(60, 1, 0.1, 900);
    this.w = 1;
    this.h = 1;
    this.t = 0;
    this.time = 0;
    this.cam = { x: 0, y: 2.1, fov: 60, roll: 0, shake: 0, init: false, back: 4.6, hgt: 2.1, look: 7, baseFov: 60, kick: 0 };
    this.bend = [0, -0.0006];
    this.heading = 0;
    this.prevX = 0;
    this.vx = 0;
    this.cellK = null;
    this.biome = -1;
    this.build();
  }

  // ---------------------------------------------------------- scene graph
  build() {
    const S = this.scene;
    // lights
    this.hemi = new HemisphereLight(0xe4f1ff, 0x7d8f6a, 1.9);
    S.add(this.hemi);
    this.sun = new DirectionalLight(0xfff1d6, 2.6);
    this.sunOff = new Vector3(-6, 10, 7); // from behind-left of the camera: lights the cat's back
    S.add(this.sun);
    S.add(this.sun.target);

    // sky dome + far skyline ring + clouds + sun disc (not bent, not fogged)
    this.skyMat = new ShaderMaterial({
      vertexShader: SKY_VS,
      fragmentShader: SKY_FS,
      uniforms: { top: { value: new Color() }, bot: { value: new Color() }, glow: { value: new Color() }, sunDir: { value: new Vector3(-0.35, 0.22, -1).normalize() }, stars: { value: 0 } },
      side: BackSide,
      depthWrite: false,
      depthTest: false,
      fog: false,
    });
    this.sky = new Mesh(new SphereGeometry(500, 32, 16), this.skyMat);
    this.sky.renderOrder = -10;
    this.sky.frustumCulled = false;
    S.add(this.sky);

    this.skylineMat = new MeshBasicMaterial({ map: T.skylineTex(), transparent: true, fog: false, side: BackSide, depthWrite: false });
    this.skylineMat.map.repeat.set(3, 1);
    this.skylineMat.map.wrapS = 1000; // RepeatWrapping
    const ring = new CylinderGeometry(420, 420, 70, 64, 1, true);
    this.skyline = new Mesh(ring, this.skylineMat);
    this.skyline.renderOrder = -9;
    this.skyline.frustumCulled = false;
    S.add(this.skyline);

    this.cloudMat = new MeshBasicMaterial({ map: T.cloudTex(), transparent: true, fog: false, depthWrite: false, opacity: 0.9 });
    this.clouds = new InstancedMesh(new PlaneGeometry(1, 0.5), this.cloudMat, 8);
    this.clouds.renderOrder = -8;
    this.clouds.frustumCulled = false;
    this.cloudSeeds = Array.from({ length: 8 }, (_, i) => ({ a: (hash32(i * 7 + 1) % 1000) / 1000, y: 60 + (hash32(i * 13 + 5) % 70), s: 90 + (hash32(i + 77) % 90) }));
    S.add(this.clouds);

    // ground: road, curbs, sidewalks and grass, snapped to the texture period so they never swim
    this.roadMat = bent(new MeshLambertMaterial({ map: T.roadTex() }));
    this.roadMat.map.repeat.set(1, 230 / 6);
    this.road = new Mesh(new PlaneGeometry(ROAD_HALF * 2, 230, 1, 70), this.roadMat);
    this.road.rotation.x = -Math.PI / 2;
    S.add(this.road);

    this.walkMat = bent(new MeshLambertMaterial({ map: T.sidewalkTex() }));
    this.walkMat.map.repeat.set(1.5, 230 / 2);
    const walkGeo = new PlaneGeometry(3, 230, 1, 70);
    this.walks = [-1, 1].map((s) => {
      const m = new Mesh(walkGeo, this.walkMat);
      m.rotation.x = -Math.PI / 2;
      m.position.x = s * (ROAD_HALF + 0.3 + 1.5);
      m.position.y = 0.14;
      S.add(m);
      return m;
    });
    this.curbMat = bent(new MeshLambertMaterial({ map: T.curbTex() }));
    this.curbMat.map.repeat.set(230 / 2, 1);
    const curbGeo = new BoxGeometry(0.3, 0.16, 230, 1, 1, 70);
    // put the curb texture along the length: rotate uv by using the box's side faces (u along z)
    this.curbs = [-1, 1].map((s) => {
      const m = new Mesh(curbGeo, this.curbMat);
      m.position.x = s * (ROAD_HALF + 0.15);
      m.position.y = 0.07;
      S.add(m);
      return m;
    });
    this.grassMat = bent(new MeshLambertMaterial({ map: T.grassTex() }));
    this.grassMat.map.repeat.set(30, 230 / 4);
    this.grass = new Mesh(new PlaneGeometry(120, 230, 6, 70), this.grassMat);
    this.grass.rotation.x = -Math.PI / 2;
    this.grass.position.y = -0.02;
    S.add(this.grass);

    // scenery (instanced)
    const [facade, facadeNight] = T.facadeTex();
    this.bldMat = bent(new MeshLambertMaterial({ map: facade, emissiveMap: facadeNight, emissive: 0xffffff, emissiveIntensity: 0 }));
    this.trimMat = bent(new MeshLambertMaterial({ vertexColors: true }));
    this.bld = BUILD_H.map((h) => {
      const g = M.buildingModel(h);
      return { body: new Batch(S, g.body, this.bldMat, 40), trim: new Batch(S, g.trim, this.trimMat, 40) };
    });
    this.colMat = bent(new MeshLambertMaterial({ vertexColors: true }));
    this.crownMat = bent(new MeshLambertMaterial({ vertexColors: true, flatShading: true }));
    this.bushMat = bent(new MeshLambertMaterial({ vertexColors: true, flatShading: true }));
    this.glowMat = bent(new MeshBasicMaterial({ vertexColors: true, toneMapped: false }));
    this.lampGlowMat = bent(new MeshBasicMaterial({ vertexColors: true, toneMapped: false }));
    const tree = M.treeModel();
    this.treeTrunk = new Batch(S, tree.trunk, this.colMat, 70);
    this.treeCrown = new Batch(S, tree.crown, this.crownMat, 70);
    this.posts = new Mesh(M.postStrip(228, 4, ROAD_HALF + 0.42), this.colMat);
    this.posts.frustumCulled = false;
    S.add(this.posts);
    const lamp = M.lampModel();
    this.lampPole = new Batch(S, lamp.col, this.colMat, 40);
    this.lampGlow = new Batch(S, lamp.glow, this.lampGlowMat, 40);
    this.hydrant = new Batch(S, M.hydrantModel(), this.colMat, 24);
    this.bush = new Batch(S, M.bushModel(), this.bushMat, 60);

    // obstacles
    const shiny = bent(new MeshPhongMaterial({ vertexColors: true, shininess: 70, specular: 0x555555 }));
    this.shinyMat = shiny;
    const cardMat = bent(new MeshLambertMaterial({ map: T.cardboardTex(), vertexColors: true }));
    const stripeMat = bent(new MeshLambertMaterial({ map: T.stripeTex(), vertexColors: true }));
    const vanBackMat = bent(new MeshLambertMaterial({ map: T.vanBackTex(), vertexColors: true }));
    const box = M.boxModel();
    const van = M.vanModel();
    const car = M.carModel();
    const bus = M.busModel();
    const semi = M.semiModel();
    const glow = this.glowMat;
    this.ob = {
      box: [new Batch(S, box.tex, cardMat, 8)],
      van: [new Batch(S, van.col, shiny, 30), new Batch(S, van.tex, vanBackMat, 30), new Batch(S, van.glow, glow, 30)],
      car: [new Batch(S, car.body, shiny, 40, true), new Batch(S, car.col, shiny, 40), new Batch(S, car.glow, glow, 40)],
      bus: [new Batch(S, bus.body, shiny, 16, true), new Batch(S, bus.col, shiny, 16), new Batch(S, bus.glow, glow, 16)],
      semi: [new Batch(S, semi.body, shiny, 24, true), new Batch(S, semi.col, this.colMat, 24), new Batch(S, semi.tex, stripeMat, 24), new Batch(S, semi.glow, glow, 24)],
    };
    this.blinks = new Batch(S, M.blinkModel(), glow, 24);
    this.SH = { box: [1.9, 1.3], van: [2.6, 4.3], car: [2.3, 4.1], bus: [2.7, 9.4], semi: [2.7, 9.8] };

    // pickups
    this.fishMat = bent(new MeshPhongMaterial({ vertexColors: true, shininess: 90, specular: 0xffffff, emissive: 0x4a3000 }));
    this.fish = new Batch(S, M.fishModel(), this.fishMat, 80);
    this.nip = new Batch(S, M.nipModel(), this.glowMat, 6);
    this.glowTex = T.glowTex();
    this.haloMat = bent(new MeshBasicMaterial({ map: this.glowTex, transparent: true, depthWrite: false, blending: AdditiveBlending, color: 0x9dff7a, toneMapped: false }));
    this.halo = new Batch(S, new PlaneGeometry(1, 1), this.haloMat, 10);

    // blob shadows
    this.shadowMat = bent(new MeshBasicMaterial({ map: T.blobTex(), transparent: true, depthWrite: false, color: 0x000000, opacity: 0.42, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    this.shadows = new Batch(S, M.shadowGeo(), this.shadowMat, 140);
    this.shadows.mesh.renderOrder = 1;

    this.buildCat();
    this.buildVacuum();
    this.buildParticles();
    this.buildSpeedLines();
  }

  buildCat() {
    const parts = M.catParts();
    const fur = T.furTex();
    const bump = T.furBump();
    const furMat = bent(new MeshLambertMaterial({ map: fur, bumpMap: bump, bumpScale: 1.2 }));
    const colMat = this.colMat;
    const root = new Group();
    const lean = new Group();
    root.add(lean);
    const board = new Group();
    board.add(new Mesh(parts.board, this.shinyMat));
    lean.add(board);
    const body = new Group(); // crouch pivot
    body.position.y = 0.2;
    board.add(body);
    // torso: ellipsoid, fur texture's stripes come down from the spine
    const torso = new Mesh(new SphereGeometry(1, 28, 20), furMat);
    torso.scale.set(0.3, 0.27, 0.4);
    torso.position.set(0, 0.42, 0.02);
    body.add(torso);
    const legs = parts.legs.map((l) => {
      const m = new Mesh(l.geo, colMat);
      m.position.set(l.x, 0.3, l.z);
      body.add(m);
      return m;
    });
    const head = new Group();
    head.position.set(0, 0.72, -0.3);
    body.add(head);
    const skull = new Mesh(new SphereGeometry(1, 28, 20), furMat);
    skull.scale.set(0.27, 0.24, 0.25);
    head.add(skull);
    head.add(new Mesh(parts.ears, colMat));
    head.add(new Mesh(parts.face, colMat));
    const scarf = new Mesh(parts.scarf, colMat);
    scarf.position.set(0, -0.16, 0.06);
    scarf.rotation.x = 0.25;
    head.add(scarf);
    const scarfTails = [0, 1].map((k) => {
      const m = new Mesh(parts.scarfTail, colMat);
      m.position.set(k ? 0.06 : -0.04, -0.17, 0.24);
      head.add(m);
      return m;
    });
    // tail: chain of pivots so it can sway like a whip
    const tail = [];
    let parent = body;
    const tailMat = furMat;
    for (let i = 0; i < 6; i++) {
      const piv = new Group();
      if (i === 0) piv.position.set(0, 0.48, 0.38);
      else piv.position.set(0, 0.13, 0);
      const seg = new Mesh(parts.tailSeg, tailMat);
      seg.position.y = 0.065;
      const tip = 1 - i * 0.07;
      seg.scale.set(tip, 1, tip);
      piv.add(seg);
      parent.add(piv);
      tail.push(piv);
      parent = piv;
    }
    lean.scale.setScalar(1.3);
    // dizzy stars that circle the head after a trip and after a crash
    const star = new Shape();
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2 + Math.PI / 2;
      const r = k & 1 ? 0.045 : 0.11;
      k ? star.lineTo(Math.cos(a) * r, Math.sin(a) * r) : star.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    const sg = [];
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2;
      const g = new ShapeGeometry(star);
      g.rotateY(a + Math.PI / 2);
      g.translate(Math.cos(a) * 0.42, Math.sin(k * 2.1) * 0.05, -Math.sin(a) * 0.42);
      sg.push(g);
    }
    const stars = new Mesh(mergeGeometries(sg), new MeshBasicMaterial({ color: 0xffe14a, side: DoubleSide, toneMapped: false }));
    stars.position.set(0, 1.62, -0.38);
    stars.visible = false;
    root.add(stars);
    root.traverse((o) => {
      o.frustumCulled = false;
    });
    this.scene.add(root);
    this.cat = { root, lean, board, body, torso, legs, head, scarfTails, tail, stars };
  }

  buildVacuum() {
    const p = M.vacuumParts();
    const root = new Group();
    const body = new Mesh(p.body, this.shinyMat);
    root.add(body);
    this.ringMat = bent(new MeshBasicMaterial({ color: 0x41e6ff, toneMapped: false }));
    root.add(new Mesh(p.ring, this.ringMat));
    this.lidarMat = bent(new MeshBasicMaterial({ color: 0xff2f4a, toneMapped: false }));
    const lidar = new Mesh(p.lidar, this.lidarMat);
    root.add(lidar);
    const faceMat = bent(new MeshBasicMaterial({ map: T.vacuumFaceTex(), toneMapped: false }));
    const face = new Mesh(p.face, faceMat);
    root.add(face);
    const brushes = [-1, 1].map((s) => {
      const b = new Mesh(p.brush, this.colMat);
      b.position.set(s * 1.05, 0.1, -1.0);
      root.add(b);
      return b;
    });
    // suction glow on the road in front of it
    this.suckMat = bent(new MeshBasicMaterial({ map: this.glowTex, transparent: true, depthWrite: false, blending: AdditiveBlending, color: 0x41e6ff, opacity: 0.5, toneMapped: false }));
    const suck = new Mesh(new PlaneGeometry(3.4, 3.4), this.suckMat);
    suck.rotation.x = -Math.PI / 2;
    suck.position.set(0, 0.03, -1.6);
    root.add(suck);
    root.traverse((o) => {
      o.frustumCulled = false;
    });
    this.scene.add(root);
    this.vac = { root, lidar, brushes, x: 0, spin: 0 };
  }

  buildParticles() {
    const g = new BufferGeometry();
    this.pPos = new Float32Array(PMAX * 3);
    this.pCol = new Float32Array(PMAX * 4);
    this.pSize = new Float32Array(PMAX);
    g.setAttribute('position', new BufferAttribute(this.pPos, 3).setUsage(DynamicDrawUsage));
    g.setAttribute('pcol', new BufferAttribute(this.pCol, 4).setUsage(DynamicDrawUsage));
    g.setAttribute('size', new BufferAttribute(this.pSize, 1).setUsage(DynamicDrawUsage));
    this.pMat = new ShaderMaterial({
      vertexShader: P_VS,
      fragmentShader: P_FS,
      uniforms: { uBend: bendU.uBend, uOrigin: bendU.uOrigin, uScale: { value: 400 } },
      transparent: true,
      depthWrite: false,
    });
    this.points = new Points(g, this.pMat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    this.scene.add(this.points);
    this.parts = Array.from({ length: PMAX }, () => ({ on: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, g: 0, life: 0, max: 1, s: 0.1, r: 1, gg: 1, b: 1, a: 1, drag: 0 }));
    this.pI = 0;
  }

  buildSpeedLines() {
    this.lineMat = bent(new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, blending: AdditiveBlending, toneMapped: false }));
    this.lines = new Batch(this.scene, new BoxGeometry(0.025, 0.025, 1), this.lineMat, 40);
    this.lineSeeds = Array.from({ length: 40 }, (_, i) => ({ a: Math.random() * Math.PI * 2, r: 3 + Math.random() * 4, z: Math.random() * 40, l: 1 + Math.random() * 2 }));
  }

  // compile every shader up front so the first jump / boost / chase doesn't hitch
  warmup() {
    this.vac.root.visible = true;
    try {
      this.renderer.compile(this.scene, this.camera);
    } catch (e) {}
    this.vac.root.visible = false;
  }

  // ---------------------------------------------------------- sizing / quality
  resize(w, h, dpr) {
    this.w = w;
    this.h = h;
    this.dpr = dpr;
    this.applyPR();
    const asp = w / h;
    const c = this.cam;
    // portrait phones: sit higher and further back and widen the view so all three lanes fit
    const port = clamp((1.3 - asp) / 0.85, 0, 1);
    this.port = port;
    // just high enough to see a car's roof over the cat's ears, still low enough for vans to tower over it
    c.baseFov = 57 + port * 20;
    c.back = 3.9 + port * 0.5;
    c.hgt = 2.3 + port * 0.3;
    c.look = 5.5 + port * 0.5;
    this.camera.aspect = asp;
    this.camera.updateProjectionMatrix();
  }
  applyPR() {
    const pr = Math.max(0.6, Math.min(this.dpr || 1, this.maxPR) * this.prScale);
    this.pr = pr;
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(this.w, this.h, false);
    this.pMat.uniforms.uScale.value = (this.h * pr) / (2 * Math.tan(MathUtils.degToRad(this.cam.fov / 2)));
  }
  degrade() {
    if (this.prScale <= 0.55) return false;
    this.prScale = Math.max(0.55, this.prScale - 0.15);
    this.applyPR();
    return true;
  }
  // back up one step (degrade() brought nothing)
  sharpen() {
    this.prScale = Math.min(1, this.prScale + 0.15);
    this.applyPR();
  }

  // ---------------------------------------------------------- effects
  emit(x, y, z, vx, vy, vz, life, s, col, g = 0, drag = 0) {
    const p = this.parts[this.pI];
    this.pI = (this.pI + 1) % PMAX;
    p.on = true;
    p.x = x;
    p.y = y;
    p.z = z;
    p.vx = vx;
    p.vy = vy;
    p.vz = vz;
    p.life = 0;
    p.max = life;
    p.s = s;
    _c.set(col);
    p.r = _c.r;
    p.gg = _c.g;
    p.b = _c.b;
    p.a = 1;
    p.g = g;
    p.drag = drag;
  }
  // world position of the cat right now (for effects)
  catPos() {
    return this.cat.root.position;
  }

  fx(type, a, g, b = 0) {
    const cp = this.catPos();
    const R = Math.random;
    const c = this.cam;
    switch (type) {
      case 'jump':
      case 'land':
        for (let k = 0; k < 10; k++) this.emit(cp.x + (R() - 0.5) * 0.7, cp.y + 0.1, cp.z + (R() - 0.2) * 0.8, (R() - 0.5) * 3, 0.5 + R() * 1.5, 2 + R() * 3, 0.45, 0.22, '#e9e4da', 3, 2);
        if (type === 'land') c.kick = Math.max(c.kick, 0.08);
        break;
      case 'lane':
        for (let k = 0; k < 4; k++) this.emit(cp.x, 0.08, cp.z + 0.5, -a * (1 + R() * 2), 0.4, 3 + R() * 2, 0.35, 0.16, '#e9e4da', 2, 2);
        break;
      case 'slide':
      case 'dive':
        for (let k = 0; k < 8; k++) this.emit(cp.x + (R() - 0.5) * 0.5, 0.1, cp.z + 0.6, (R() - 0.5) * 2, 0.3 + R(), 4 + R() * 4, 0.4, 0.2, '#ffd9a0', 2, 2);
        break;
      case 'fish':
        for (let k = 0; k < 10; k++) {
          const an = R() * Math.PI * 2;
          this.emit(cp.x, cp.y + 0.8, cp.z - 0.6, Math.cos(an) * 3, Math.sin(an) * 3 + 1, -2 - R() * 3, 0.45, 0.16, k & 1 ? '#ffe27a' : '#fff7d6', 4, 1);
        }
        break;
      case 'near':
        c.shake = Math.max(c.shake, 0.12);
        // sweat drops fly off the cat's head, away from the van it just missed
        for (let k = 0; k < 7; k++) this.emit(cp.x + (R() - 0.5) * 0.3, cp.y + 1.45, cp.z - 0.35, -(b || (R() < 0.5 ? -1 : 1)) * (1.5 + R() * 2.5) + (R() - 0.5), 2.5 + R() * 2.5, (R() - 0.5) * 1.5, 0.55, 0.13 + R() * 0.06, '#8fd8ff', 9, 0.5);
        for (let k = 0; k < 12; k++) this.emit(cp.x + (R() - 0.5), 0.6 + R(), cp.z, (R() - 0.5) * 6, R() * 3, 6 + R() * 6, 0.4, 0.14, '#7dfcff', 0, 1);
        break;
      case 'stumble':
        c.shake = 0.5;
        for (let k = 0; k < 16; k++) this.emit(cp.x + (R() - 0.5) * 0.8, 0.4 + R() * 0.6, cp.z - 0.5, (R() - 0.5) * 6, 2 + R() * 4, (R() - 0.5) * 4, 0.6, 0.18, k & 1 ? '#ffffff' : '#ffb36b', 9, 1);
        break;
      case 'scrape':
      case 'bump':
        c.shake = Math.max(c.shake, type === 'bump' ? 0.3 : 0.12);
        for (let k = 0; k < 12; k++) this.emit(cp.x + a * 0.4, cp.y + 0.2 + R() * 0.5, cp.z + (R() - 0.5) * 0.6, -a * (0.5 + R() * 3), 1 + R() * 3, 4 + R() * 8, 0.35, 0.09, k & 1 ? '#ffd76a' : '#fff6d8', 12, 0.5);
        break;
      case 'edge':
        c.shake = Math.max(c.shake, 0.1);
        break;
      case 'smash':
        c.shake = Math.max(c.shake, 0.25);
        for (let k = 0; k < 22; k++) this.emit(cp.x + (R() - 0.5) * 1.2, 0.5 + R() * 0.8, cp.z - 1.2, (R() - 0.5) * 12, 3 + R() * 7, -4 - R() * 6, 0.8, 0.2 + R() * 0.15, k % 3 ? '#c98b4c' : '#ffffff', 16, 0.5);
        break;
      case 'boost':
        c.shake = Math.max(c.shake, 0.2);
        for (let k = 0; k < 30; k++) {
          const an = R() * Math.PI * 2;
          this.emit(cp.x, 0.7, cp.z, Math.cos(an) * 7, Math.sin(an) * 4 + 3, (R() - 0.5) * 4, 0.7, 0.2, k & 1 ? '#b8ff8a' : '#ffffff', 4, 1.5);
        }
        break;
      case 'caught':
        c.shake = 0.9;
        break;
      case 'crash':
        c.shake = 0.9;
        for (let k = 0; k < 30; k++) this.emit(cp.x + (R() - 0.5) * 1.5, 0.5 + R() * 1.5, cp.z - 1, (R() - 0.5) * 10, 2 + R() * 8, 2 + R() * 6, 0.9, 0.22, k % 3 ? '#ffffff' : '#ffcf5a', 14, 0.5);
        break;
    }
  }

  // ---------------------------------------------------------- per frame
  // is the camera under a trailer, or about to follow the cat there?
  belly(g, px, pz, back) {
    const at = pz - back;
    for (const o of g.obstacles) {
      if (o.kind !== 'high' || o.hit || Math.abs(o.x - px) > 1.3 || (!o.below && !o.spared)) continue;
      if (at > o.z - (g.speed - g.vt) * 0.16 - 0.4 && at < o.z + o.d + 0.3) return true;
    }
    return false;
  }

  render(g, alpha, dt, mode) {
    this.time += dt;
    const t = this.time;
    const pz = g.pz + (g.z - g.pz) * alpha;
    const px = g.px + (g.x - g.px) * alpha;
    const py = g.py + (g.y - g.py) * alpha;
    const wz = -pz;
    const tr = g.track;
    const c = this.cam;

    // lateral velocity of the cat (for lean / camera roll)
    if (dt > 0) {
      const vx = (px - this.prevX) / dt;
      this.vx += (clamp(vx, -30, 30) - this.vx) * (1 - Math.exp(-dt * 14));
    }
    this.prevX = px;

    // ---- bend: curvature ahead from the simulated track (smoothed)
    const seg = Math.floor(pz / SEG);
    let cs = 0;
    for (let k = 6; k < 36; k++) cs += tr.curveAt(seg + k);
    cs /= 30;
    const gy0 = tr.groundAt(pz);
    const gy1 = tr.groundAt(pz + 70);
    const tbx = clamp(cs / 18, -0.0016, 0.0016);
    const tby = clamp((gy1 - gy0) / 4900 - 0.0005, -0.0024, 0.0012);
    const kb = 1 - Math.exp(-dt * 1.6);
    if (!c.init) {
      this.bend[0] = tbx;
      this.bend[1] = tby;
    }
    this.bend[0] += (tbx - this.bend[0]) * kb;
    this.bend[1] += (tby - this.bend[1]) * kb;
    bendU.uBend.value[0] = this.bend[0];
    bendU.uBend.value[1] = this.bend[1];
    bendU.uOrigin.value = wz;
    this.heading += tr.curveAt(seg) * g.speed * dt * 0.012;

    // ---- biome colours
    this.applyBiome(pz);

    // ---- camera
    const speedT = clamp((g.speed - 20) / 27, 0, 1);
    const boost = g.boostT > 0 ? 1 : 0;
    const dying = mode === 'dying' || mode === 'over';
    const D = this.updateDeath(g, px, py, pz, dt, dying);
    if (!c.init) {
      c.init = true;
      c.x = px * 0.88;
      c.y = c.hgt;
      c.fov = c.baseFov;
      c.roll = 0;
      this.cellK = null;
    }
    const kx = 1 - Math.exp(-dt * 13);
    c.x += (px * 0.88 - c.x) * kx;
    // on a roof it climbs with the cat; under a trailer it dives in behind it
    const fl = py > 0.2 ? Math.min(g.floor, py) : 0;
    this.floorS = (this.floorS || 0) + (fl - (this.floorS || 0)) * (1 - Math.exp(-dt * 6));
    const dive = !dying && py < 1 && this.belly(g, px, pz, c.back);
    this.lowS = (this.lowS || 0) + ((dive ? 1 : 0) - (this.lowS || 0)) * (1 - Math.exp(-dt * (dive ? 24 : 9)));
    const low = this.lowS;
    const ty = c.hgt + py * 0.38 + this.floorS * 0.45 + (g.slideT > 0 ? -0.25 : 0);
    c.y += (ty - c.y) * (1 - Math.exp(-dt * 7));
    const fovT = c.baseFov + speedT * 9 + boost * 8 - (g.stumbleT > 0 ? 3 : 0);
    c.fov += (fovT - c.fov) * (1 - Math.exp(-dt * 3));
    c.roll += ((D ? 0 : -this.vx * 0.006) - c.roll) * (1 - Math.exp(-dt * 8));
    c.kick = Math.max(0, c.kick - dt * 0.6);
    let shx = 0;
    let shy = 0;
    if (this.calm) c.shake = 0;
    if (c.shake > 0) {
      const m = c.shake * c.shake * 0.35;
      shx = (Math.random() - 0.5) * m;
      shy = (Math.random() - 0.5) * m;
      c.shake = Math.max(0, c.shake - dt * 1.5);
    }
    // a little high-speed rumble
    const rum = this.calm ? 0 : (speedT * 0.012 + boost * 0.02) * Math.sin(t * 53);
    // when the vacuum is right behind, pull up and back so it looms in the bottom of the frame
    this.dangerS = (this.dangerS || 0) + ((this.danger || 0) - (this.dangerS || 0)) * (1 - Math.exp(-dt * 3));
    const dz = this.dangerS;
    const back = c.back + (dying ? 1.2 : 0) + boost * 0.35 - speedT * 0.25 + dz * 3.4;
    const cam = this.camera;
    cam.position.set(c.x + shx, MathUtils.lerp(c.y - c.kick + rum + dz * 1.35, 0.62, low) + shy, wz + back);
    cam.lookAt(c.x * 0.9 + px * 0.12, MathUtils.lerp(0.75 + py * 0.55 - c.kick * 0.5, 0.66, low), wz - c.look);
    if (D) {
      // the knock-out moment: swing round to the side so you see the cat's face
      const k = smooth(clamp(D.t / 0.95, 0, 1));
      const F = D.focus;
      const a = D.side * 2.25 * k;
      const R = 5.2 - k * 0.6;
      _p.set(F.x + Math.sin(a) * R, F.y + 1.6 + k * 0.5, F.z + Math.cos(a) * R);
      cam.position.lerp(_p, k);
      // frame the cat above the result card (portrait) or left of it (landscape)
      const port = this.port ?? 1;
      const off = (1 - port) * 1.7;
      _p.set(F.x + Math.cos(a) * off, F.y + 0.6 - port * 1.5, F.z - Math.sin(a) * off);
      _s.set(c.x, 0.75 + py * 0.55, wz - c.look).lerp(_p, k);
      cam.lookAt(_s);
    }
    cam.rotateZ(c.roll);
    if (Math.abs(cam.fov - c.fov) > 0.05) {
      cam.fov = c.fov;
      cam.updateProjectionMatrix();
      this.pMat.uniforms.uScale.value = (this.h * this.pr) / (2 * Math.tan(MathUtils.degToRad(c.fov / 2)));
    }

    // sky things follow the camera
    this.sky.position.copy(cam.position);
    this.skyline.position.set(cam.position.x, cam.position.y + 24, cam.position.z);
    this.skyline.rotation.y = this.heading;
    this.sun.position.set(px + this.sunOff.x, this.sunOff.y, wz + this.sunOff.z);
    this.sun.target.position.set(px, 0, wz);
    this.updateClouds(cam, dt);

    // ---- ground strips, snapped to 12 m so textures line up
    const snap = Math.floor(pz / 12) * 12;
    const mid = -(snap + 230 / 2 - 22);
    this.road.position.z = mid;
    this.grass.position.z = mid;
    for (const w of this.walks) w.position.z = mid;
    for (const cb of this.curbs) cb.position.z = mid;
    this.posts.position.z = mid;

    this.updateScenery(pz);
    this.shadows.begin();
    const lag = (1 - alpha) * TICK;
    this.updateObstacles(g, pz, t, lag);
    this.updatePickups(g, pz, px, py, t, lag);
    this.updateCat(g, px, py, wz, t, dt, mode);
    this.updateVacuum(g, px, pz, t, dt, mode);
    this.shadows.end();
    this.updateParticles(g, dt, px, wz);
    this.updateSpeedLines(g, cam, wz, dt, speedT, boost);

    this.renderer.render(this.scene, cam);
  }

  applyBiome(pz) {
    const n = PAL.length;
    const bf = Math.max(0, pz) / BIOME_LEN;
    const i0 = Math.floor(bf) % n;
    const i1 = (i0 + 1) % n;
    const f = clamp((bf - Math.floor(bf) - 0.9) / 0.1, 0, 1);
    const key = i0 * 1000 + Math.round(f * 200);
    if (key === this.biome) return;
    this.biome = key;
    const A = PAL[i0];
    const B = PAL[i1];
    const L = (k) => _c.copy(A[k]).lerp(B[k], f);
    const N = (k) => A[k] + (B[k] - A[k]) * f;
    this.skyMat.uniforms.top.value.copy(L('skyTop'));
    this.skyMat.uniforms.bot.value.copy(L('skyBot'));
    this.skyMat.uniforms.glow.value.copy(L('sun'));
    this.skyMat.uniforms.stars.value = clamp((N('night') - 0.5) * 2, 0, 1);
    this.scene.fog.color.copy(L('fog'));
    this.scene.fog.near = N('fogN');
    this.renderer.setClearColor(this.scene.fog.color);
    this.sun.color.copy(L('sun'));
    this.sun.intensity = N('sunI');
    this.hemi.color.copy(L('hemiS'));
    this.hemi.groundColor.copy(L('hemiG'));
    this.hemi.intensity = N('hemiI');
    this.roadMat.color.copy(L('road'));
    this.walkMat.color.copy(L('walk'));
    this.curbMat.color.copy(L('walk'));
    this.grassMat.color.copy(L('grass'));
    this.crownMat.color.copy(L('crown'));
    this.bushMat.color.copy(L('bush'));
    this.bldMat.color.copy(L('bld'));
    this.bldMat.emissiveIntensity = N('night') * 0.9;
    this.skylineMat.color.copy(L('skyline')).lerp(L('fog'), 0.45);
    const lamp = N('lamp');
    this.lampGlowMat.color.setRGB(0.55 + lamp * 0.9, 0.55 + lamp * 0.85, 0.5 + lamp * 0.6);
    this.renderer.toneMappingExposure = N('exp');
  }

  updateClouds(cam, dt) {
    const ms = this.clouds;
    for (let i = 0; i < this.cloudSeeds.length; i++) {
      const s = this.cloudSeeds[i];
      s.a += dt * 0.004;
      const an = s.a * Math.PI * 2 + this.heading;
      const R = 380;
      const x = cam.position.x + Math.sin(an) * R;
      const z = cam.position.z - Math.cos(an) * R;
      const y = cam.position.y + s.y;
      _m2.lookAt(_p.set(x, y, z), cam.position, _s.set(0, 1, 0));
      _q.setFromRotationMatrix(_m2);
      _m.compose(_p.set(x, y, z), _q, _s.set(s.s, s.s, 1));
      ms.setMatrixAt(i, _m);
    }
    ms.instanceMatrix.needsUpdate = true;
  }

  // roadside props are a deterministic function of the 8 m cell index
  updateScenery(pz) {
    const k0 = Math.floor(pz / CELL) - 1;
    if (k0 === this.cellK) return;
    this.cellK = k0;
    for (const b of this.bld) {
      b.body.begin();
      b.trim.begin();
    }
    this.treeTrunk.begin();
    this.treeCrown.begin();
    this.lampPole.begin();
    this.lampGlow.begin();
    this.hydrant.begin();
    this.bush.begin();
    const cells = Math.ceil(DRAW / CELL) + 2;
    for (let k = k0; k < k0 + cells; k++) {
      const z = -(k * CELL + CELL / 2);
      for (const s of [-1, 1]) {
        const h = hash32(k * 2 + (s > 0 ? 1 : 0) + 1000);
        const r1 = (h & 1023) / 1024;
        const r2 = ((h >>> 10) & 1023) / 1024;
        const r3 = ((h >>> 20) & 1023) / 1024;
        // buildings: a street wall with the odd gap for a little park
        if (r1 > 0.12) {
          const hi = Math.min(3, Math.floor(r2 * 4));
          const bx = s * (13.4 + r3 * 1.6);
          compose(bx, 0, z, 0, 0, 0, 1);
          this.bld[hi].body.push(_m, BUILD_COLS[(h >>> 4) % BUILD_COLS.length]);
          compose(bx, 0, z, 0, r3 > 0.5 ? Math.PI : 0, 0, 1);
          this.bld[hi].trim.push(_m);
        } else {
          for (let j = 0; j < 3; j++) {
            compose(s * (10 + j * 2.2), 0, z + (j - 1) * 2.4, 0, j, 0, 0.9 + r2 * 0.4);
            this.treeTrunk.push(_m);
            this.treeCrown.push(_m);
          }
        }
        // street lamps every other cell
        if ((k & 1) === 0) {
          compose(s * (ROAD_HALF + 0.75), 0.14, z, 0, s > 0 ? 0 : Math.PI, 0, 1);
          this.lampPole.push(_m);
          this.lampGlow.push(_m);
        } else if (r2 < 0.75) {
          compose(s * (7.6 + r3 * 1.2), 0, z + (r1 - 0.5) * 3, 0, r2 * 6, 0, 0.85 + r3 * 0.4);
          this.treeTrunk.push(_m);
          this.treeCrown.push(_m);
        } else {
          compose(s * (7.4 + r3), 0, z, 0, r1 * 6, 0, 0.9 + r3 * 0.5);
          this.bush.push(_m);
        }
        if (r3 < 0.18) {
          compose(s * (ROAD_HALF + 0.85), 0.14, z + 2.5, 0, r1 * 6, 0, 1);
          this.hydrant.push(_m);
        } else if (r3 > 0.7) {
          compose(s * (8.6 + r1), 0, z - 2.2, 0, r2 * 6, 0, 0.7 + r1 * 0.3);
          this.bush.push(_m);
        }
      }
    }
    for (const b of this.bld) {
      b.body.end();
      b.trim.end();
    }
    this.treeTrunk.end();
    this.treeCrown.end();
    this.lampPole.end();
    this.lampGlow.end();
    this.hydrant.end();
    this.bush.end();
  }

  shadow(x, z, w, d, a = 1, y = 0) {
    compose(x, y + 0.02, z, 0, 0, 0, w, 1, d);
    if (a < 1) _m.scale(_s.set(a, 1, a));
    this.shadows.push(_m);
  }

  updateObstacles(g, pz, t, lag) {
    for (const k in this.ob) for (const b of this.ob[k]) b.begin();
    this.blinks.begin();
    const camX = this.camera.position.x;
    for (const o of g.obstacles) {
      if (o.z > pz + DRAW || o.z + o.d < pz - 11) continue;
      // overtaken, and now between the camera and the cat: out of the picture
      if (o.z + o.d < pz - 0.5 && Math.abs(o.x - camX) < o.hw + 0.45 && !g.over && !o.hit && !(o.kind === 'high' && this.lowS > 0.5) && !(o.over && o.h < 1.5)) continue;
      const list = this.ob[o.type];
      let x = o.x;
      let y = o.y;
      // (the picture lies between two steps of the simulation: so do the wheels)
      const z = -(o.z - (o.hit ? 0 : o.drives ? g.vt : o.v) * lag + o.d / 2);
      let rx = 0;
      let ry = 0;
      let rz = 0;
      let sc = 1;
      if (o.drives) {
        const k = o.paint * 1.7 + o.lane;
        y += Math.abs(Math.sin(t * 11 + k)) * 0.012;
        rz = Math.sin(t * 2.3 + k) * 0.006;
        if (o.pull > 0 && o.pull < 1) {
          const s = Math.sign(o.to - o.lane) * o.pull * (1 - o.pull);
          ry = -s * 0.55;
          rz -= s * 0.12;
        }
      } else if (o.y > 0) rx = -o.y * 1.1;
      if (o.hit) {
        const h = o.hitT;
        if (h > 1.4) continue;
        x += o.hdir * h * 7;
        y += Math.max(0, h * 7 - 0.5 * 22 * h * h);
        rx = -h * 7;
        rz = o.hdir * h * 5;
        ry = o.hdir * h * 3;
        sc = h > 0.9 ? Math.max(0.01, 1 - (h - 0.9) * 2) : 1;
      }
      compose(x, y, z, rx, ry, rz, sc);
      const paint = PAINT[o.type];
      for (let i = 0; i < list.length; i++) list[i].push(_m, paint && i === 0 ? paint[o.paint % paint.length] : undefined);
      if (o.blink > 0 && (o.blink * 3.2) % 1 < 0.55) {
        const b = BLINK[o.type];
        _m2.copy(_m);
        const s = Math.sign(o.to - o.lane);
        _m2.multiply(_m3.makeRotationZ(s < 0 ? Math.PI : 0).setPosition(s * b[0], b[1], o.d / 2 + 0.03));
        this.blinks.push(_m2);
      }
      const sh = this.SH[o.type];
      if (!o.hit || o.hitT < 0.5) this.shadow(x, z, sh[0], sh[1], o.hit ? 1 - o.hitT : 1);
    }
    for (const k in this.ob) for (const b of this.ob[k]) b.end();
    this.blinks.end();
  }

  updatePickups(g, pz, px, py, t, lag) {
    this.fish.begin();
    this.nip.begin();
    this.halo.begin();
    const cz = -pz;
    for (const p of g.pickups) {
      if (p.z > pz + DRAW * 0.7 || p.z < pz - 6) continue;
      let x = p.x;
      let y = p.y + Math.sin(t * 4 + p.z) * 0.08;
      let z = -(p.z - g.vt * lag);
      let sc = 1;
      if (p.taken) {
        const f = clamp(p.t / 0.22, 0, 1);
        if (f >= 1) continue;
        x += (px - x) * f;
        y += (py + 0.8 - y) * f;
        z += (cz - 0.4 - z) * f;
        sc = 1 - f * 0.8;
      }
      if (p.type === 'fish') {
        compose(x, y, z, 0.25, t * 3.2 + p.z * 0.37, 0, sc * 0.85);
        this.fish.push(_m);
        if (y < 1.2 && !p.taken) this.shadow(x, z, 0.5, 0.7, 0.8);
      } else {
        compose(x, y - 0.2, z, 0, t * 2, 0, sc * 1.4);
        this.nip.push(_m);
        compose(x, y, z, 0, 0, 0, (2.2 + Math.sin(t * 6) * 0.3) * sc);
        this.halo.push(_m);
        this.shadow(x, z, 0.8, 0.8);
      }
    }
    this.fish.end();
    this.nip.end();
    this.halo.end();
  }

  // works out where the cat flies when the run ends; null while alive
  updateDeath(g, px, py, pz, dt, dying) {
    if (!dying) {
      this.death = null;
      return null;
    }
    let D = this.death;
    if (!D) {
      D = this.death = { t: 0, cause: g.cause, x0: px, y0: py, z0: -pz, pos: new Vector3(px, py, -pz), focus: new Vector3(), rot: 0, sc: 1, side: px > 0.5 ? -1 : 1, from: pz };
      if (D.cause === 'crash') {
        const van = g.struck;
        D.x1 = van ? van.x : px;
        D.z1 = van ? -(van.z + 1.1) : -(pz + 1.5);
        D.y1 = van ? van.h : 0;
      } else {
        D.x1 = this.vac.x;
        D.z1 = -(pz - g.gap) + 0.2;
        D.y1 = 0.5;
      }
    }
    // a beat of slow motion right at the hit
    D.t += dt * (D.t < 0.3 ? 0.45 : 1);
    const t = D.t;
    const on = D.from - pz; // everything still rolls on while the traffic brakes
    if (D.cause === 'crash') {
      // bounce off the back doors, somersault and land on the roof
      const u = clamp(t / 0.8, 0, 1);
      const e = smooth(u);
      const land = t > 0.8 ? Math.abs(Math.sin((t - 0.8) * 9)) * 0.25 * Math.exp(-(t - 0.8) * 5) : 0;
      D.pos.set(D.x0 + (D.x1 - D.x0) * e, D.y0 + (D.y1 - D.y0) * e + Math.sin(Math.PI * u) * 2.3 + land, D.z0 + (D.z1 - D.z0) * e + Math.sin(Math.PI * u) * 0.9 + on);
      D.rot = -Math.PI * 2 * smooth(u);
      D.sc = 1;
      D.focus.copy(D.pos);
    } else {
      // hangs in the air for a moment, then gets slurped into the vacuum
      const u = clamp((t - 0.35) / 0.75, 0, 1);
      const e = u * u * u;
      const lift = Math.min(t / 0.35, 1) * 0.7;
      D.pos.set(D.x0 + (D.x1 - D.x0) * e + Math.sin(t * 40) * 0.04 * (1 - u), D.y0 + lift * (1 - e) + (D.y1 - D.y0) * e, D.z0 + (D.z1 - D.z0) * e + on);
      D.rot = e * 9;
      D.sc = 1 - e * 0.85;
      D.focus.set((D.x0 + D.x1) / 2, 0.6, (D.z0 + D.z1) / 2 + on);
    }
    return D;
  }

  updateCat(g, px, py, wz, t, dt, mode) {
    const C = this.cat;
    const sp = g.speed;
    const sliding = g.slideT > 0;
    const air = !g.grounded;
    C.root.position.set(px, py, wz);
    const D = this.death;
    C.root.rotation.set(0, 0, 0);
    C.root.scale.setScalar(1);
    if (D) {
      C.root.position.copy(D.pos);
      if (D.cause === 'crash') {
        C.root.rotation.x = D.rot;
        C.root.visible = true;
      } else {
        C.root.rotation.set(-0.6 * Math.min(D.t * 3, 1), D.rot, D.rot * 0.3);
        C.root.scale.setScalar(Math.max(D.sc, 0.001));
        C.root.visible = D.sc > 0.18;
      }
    }
    // dizzy stars: during the stumble window (one more trip and you're caught) and after a crash
    const dizzy = (g.stumbleT > 0 && !g.over) || (D && D.cause === 'crash' && D.t > 0.75);
    C.stars.visible = !!dizzy;
    if (dizzy) {
      C.stars.rotation.y = t * 5;
      C.stars.position.y = 1.62 + Math.sin(t * 7) * 0.04 + (D ? 0 : 0.08);
    }
    // lean into lane changes, yaw towards the target lane
    const vx = this.vx;
    C.lean.rotation.z += (-vx * 0.028 - C.lean.rotation.z) * (1 - Math.exp(-dt * 16));
    C.lean.rotation.y += (-vx * 0.022 - C.lean.rotation.y) * (1 - Math.exp(-dt * 16));
    // board: ollie pitch while airborne, wobble on the ground
    const pitch = air ? clamp(g.vy * 0.025, -0.35, 0.35) : Math.sin(t * 13) * 0.012 * (sp / 30);
    C.board.rotation.x += (pitch - C.board.rotation.x) * (1 - Math.exp(-dt * 18));
    C.board.position.y = air ? 0 : Math.abs(Math.sin(t * 15)) * 0.012;
    // body: crouch when sliding, tuck when jumping, push-off bob when running
    const crouch = sliding ? 0.55 : air ? 0.82 : 1;
    const by = C.body.scale.y + (crouch - C.body.scale.y) * (1 - Math.exp(-dt * 20));
    C.body.scale.set(1 + (1 - by) * 0.35, by, 1 + (1 - by) * 0.2);
    C.body.rotation.x = sliding ? 0.18 : air ? -0.12 : Math.sin(t * 8) * 0.02;
    // legs: little paddling
    for (let i = 0; i < 4; i++) {
      const l = C.legs[i];
      l.rotation.x = air ? (i < 2 ? -0.5 : 0.6) : Math.sin(t * 10 + i * 1.7) * 0.15;
    }
    // head bob + look into turns
    C.head.rotation.y = -vx * 0.03;
    C.head.rotation.x = air ? -0.15 : Math.sin(t * 8 + 1) * 0.04;
    // tail sways, flattens with speed
    // a question-mark tail: leans back from the rump, then curls up and over
    const spd = clamp(sp / 46, 0, 1);
    for (let i = 0; i < C.tail.length; i++) {
      const p = C.tail[i];
      p.rotation.x = i === 0 ? 1.45 + spd * 0.1 + (air ? 0.15 : 0) : i < 3 ? -0.42 + spd * 0.12 : -0.3 + spd * 0.1;
      p.rotation.z = (i === 0 ? 0.55 : i < 3 ? 0.12 : -0.1) + Math.sin(t * 5 - i * 0.8) * (0.05 + i * 0.02) - vx * 0.004 * i;
    }
    // scarf flaps in the wind
    for (let k = 0; k < 2; k++) {
      const s = C.scarfTails[k];
      s.rotation.x = 0.25 + Math.sin(t * (18 + k * 5) + k) * 0.25 - clamp(sp / 46, 0, 1) * 0.2;
      s.rotation.y = Math.sin(t * 11 + k * 2) * 0.3 + (k ? 0.25 : -0.25);
    }
    // invulnerable blink after a stumble
    if (!D) C.root.visible = !(g.invulnT > 0 && g.boostT <= 0 && Math.floor(t * 14) % 2 === 0) || mode === 'title';
    // boost: glowing trail
    if (g.boostT > 0 && dt > 0 && Math.random() < 0.9) this.emit(px + (Math.random() - 0.5) * 0.6, py + 0.3 + Math.random() * 0.8, wz + 0.4, 0, 0.5, 8, 0.35, 0.22, Math.random() < 0.5 ? '#b8ff8a' : '#ffffff', 0, 0);
    // wheel dust at speed
    if (!air && dt > 0 && Math.random() < sp / 60) this.emit(px + (Math.random() - 0.5) * 0.4, 0.06, wz + 0.6, (Math.random() - 0.5), 0.3, 2 + Math.random() * 2, 0.3, 0.12, '#d8d2c6', 1, 2);
    if (D) {
      const hy = D.cause === 'crash' ? Math.max(0, D.pos.y - (D.t > 0.6 ? D.y1 : 0)) : D.pos.y;
      const sh = (1 / (1 + hy * 0.6)) * D.sc;
      if (D.cause !== 'crash' || D.t < 0.5) this.shadow(D.pos.x, D.pos.z, 0.95 * sh, 1.5 * sh, 1);
    } else {
      const sh = 1 / (1 + Math.max(0, py - g.floor) * 0.6);
      this.shadow(px, wz, 0.95 * sh, 1.5 * sh, 1, g.floor);
    }
  }

  updateVacuum(g, px, pz, t, dt, mode) {
    const V = this.vac;
    const gap = g.gap;
    const show = gap < 18 && mode !== 'title';
    V.root.visible = show;
    // danger: 0 far … 1 about to catch
    const danger = mode === 'title' ? 0 : clamp((12 - gap) / 9.5, 0, 1);
    this.danger = danger;
    if (!show) return;
    V.x += (px - V.x) * (1 - Math.exp(-dt * 3.2));
    const z = -(pz - gap) + 0.4;
    V.root.position.set(V.x, Math.abs(Math.sin(t * 17)) * 0.03, z);
    V.root.rotation.z = (px - V.x) * 0.04;
    V.root.rotation.y = (px - V.x) * -0.05;
    V.spin += dt * 9;
    V.lidar.rotation.y = V.spin;
    for (const b of V.brushes) b.rotation.y = V.spin * 2.4;
    this.ringMat.color.setRGB(0.25 + danger * 0.75, 0.9 - danger * 0.75, 1 - danger * 0.75);
    this.suckMat.opacity = 0.25 + danger * 0.45 + Math.sin(t * 20) * 0.05;
    this.shadow(V.x, z, 3.6, 3.6, 1);
    // suction: dust and crumbs streaming into it
    if (dt > 0 && gap < 9 && mode !== 'over') {
      for (let k = 0; k < 2; k++) {
        const ang = Math.random() * Math.PI;
        const sx = V.x + Math.cos(ang) * (2 + Math.random() * 2);
        this.emit(sx, 0.1 + Math.random() * 0.6, z - 2 - Math.random() * 3, (V.x - sx) * 2.5, 0, 8 + gap, 0.35, 0.09, '#cfe9ff', 0, 0);
      }
    }
  }

  updateParticles(g, dt, px, wz) {
    const P = this.parts;
    let n = 0;
    for (let i = 0; i < PMAX; i++) {
      const p = P[i];
      if (!p.on) continue;
      p.life += dt;
      if (p.life >= p.max) {
        p.on = false;
        continue;
      }
      const d = Math.exp(-p.drag * dt);
      p.vx *= d;
      p.vz *= d;
      p.vy -= p.g * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt - 0; // world space (the cat moves on, so they drift behind)
      if (p.y < 0.02) {
        p.y = 0.02;
        p.vy *= -0.3;
      }
      const f = p.life / p.max;
      this.pPos[n * 3] = p.x;
      this.pPos[n * 3 + 1] = p.y;
      this.pPos[n * 3 + 2] = p.z;
      this.pCol[n * 4] = p.r;
      this.pCol[n * 4 + 1] = p.gg;
      this.pCol[n * 4 + 2] = p.b;
      this.pCol[n * 4 + 3] = 1 - f * f;
      this.pSize[n] = p.s * (1 - f * 0.4);
      n++;
    }
    const geo = this.points.geometry;
    geo.setDrawRange(0, n);
    geo.attributes.position.needsUpdate = true;
    geo.attributes.pcol.needsUpdate = true;
    geo.attributes.size.needsUpdate = true;
  }

  updateSpeedLines(g, cam, wz, dt, speedT, boost) {
    const inten = Math.max(boost, clamp((speedT - 0.55) / 0.45, 0, 1) * 0.6);
    this.lineMat.opacity += (inten * 0.32 - this.lineMat.opacity) * (1 - Math.exp(-dt * 4));
    const L = this.lines;
    L.begin();
    if (this.lineMat.opacity > 0.01) {
      const v = g.speed * (1.2 + boost);
      for (const s of this.lineSeeds) {
        s.z -= v * dt * 0.6;
        if (s.z < -4) {
          s.z = 30 + Math.random() * 15;
          s.a = Math.random() * Math.PI * 2;
          s.r = 3 + Math.random() * 4;
        }
        const x = cam.position.x + Math.cos(s.a) * s.r;
        const y = Math.max(0.3, cam.position.y - 0.6 + Math.sin(s.a) * s.r * 0.6);
        compose(x, y, wz - s.z, 0, 0, 0, 1, 1, s.l * (0.7 + boost * 0.6));
        L.push(_m);
      }
    }
    L.end();
  }

  reset() {
    this.cam.init = false;
    this.cam.shake = 0;
    this.cam.kick = 0;
    this.cellK = null;
    this.vx = 0;
    this.danger = 0;
    this.dangerS = 0;
    this.floorS = 0;
    this.lowS = 0;
    this.death = null;
    for (const p of this.parts) p.on = false;
  }

  // the canvas as a data URL, for tests
  snapshot() {
    return this.renderer.domElement.toDataURL('image/jpeg', 0.7);
  }
  info() {
    const i = this.renderer.info.render;
    return { calls: i.calls, triangles: i.triangles, pr: this.pr };
  }
}
