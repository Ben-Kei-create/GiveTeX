// 関ヶ原 ― 生きて還れ　第一幕「霧の朝」
// 西軍・島津隊の一武士として、霧の中を押し寄せる東軍から生き延びる。
import * as THREE from './three.module.min.js';
import { t, setLang, getLang } from './i18n.js?v=2';
import * as A from './audio.js?v=2';

const $ = id => document.getElementById(id);
const isTouch = matchMedia('(pointer:coarse)').matches || ('ontouchstart' in window && navigator.maxTouchPoints > 0);
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const hash = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
const pick = a => a[Math.floor(Math.random() * a.length)];
const DEBUG = /[?&]debug/.test(location.search);
const GOD = DEBUG && /[?&]god/.test(location.search);   // 自動プレイ確認用：最後まで見るため、傷を受けない

// ------------------------------------------------------------------ 定数
const ACT_LEN = 360;            // 第一幕は約6分。時計は見せない。
const FENCE_Z = -10;            // 島津の陣の柵
const FENCE_X = 36;
const GAPS = [-24, -8, 8, 24];  // 柵の切れ目
const BOUND = { x: 90, zMin: -175, zMax: 40 };

// ------------------------------------------------------------------ 地形
function H(x, z) {
  let h = 0.7 * Math.sin(x * 0.021) * Math.cos(z * 0.017) + 0.45 * Math.sin(x * 0.053 + 1.3) * Math.sin(z * 0.041 + 0.4);
  h += 2.2 * Math.exp(-((x * x) + (z - 6) * (z - 6)) / 700);          // 陣のある小高い所
  const d = Math.max(Math.abs(x) * 1.1, Math.abs(z + 60) * 0.9);
  const ridge = clamp((d - 140) / 140, 0, 1);
  h += ridge * ridge * (22 + 10 * Math.sin(x * 0.013 + z * 0.011));
  return h;
}
function roadZ(x) { return -34 + Math.sin(x * 0.02) * 6; }

// ------------------------------------------------------------------ 描画の土台
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: !isTouch, powerPreference: 'high-performance' });
} catch (e) { window.__fail && window.__fail(); throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, isTouch ? 1.5 : 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = !isTouch;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);
window.__booted = true;

const scene = new THREE.Scene();
const FOG_COL = new THREE.Color(0xc8cdce);
scene.background = FOG_COL.clone();
scene.fog = new THREE.FogExp2(FOG_COL, 0.028);
const camera = new THREE.PerspectiveCamera(72, innerWidth / innerHeight, 0.05, 800);
camera.rotation.order = 'YXZ';
scene.add(camera);

const hemi = new THREE.HemisphereLight(0xe6ecef, 0x4d4636, 2.4);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff1dc, 2.6);
sun.castShadow = !isTouch;
sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 220 });
sun.shadow.bias = -0.0008;
scene.add(sun, sun.target);

const matV = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });

// ------------------------------------------------------------------ 形を組み立てる道具
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3();
function M(x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), _s.set(sx, sy, sz)).clone();
}
function merge(parts) {
  const pos = [], nor = [], col = [];
  const c = new THREE.Color();
  for (const [geo, color, mat] of parts) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.applyMatrix4(mat);
    g.computeVertexNormals();
    c.set(color);
    const p = g.attributes.position.array, n = g.attributes.normal.array;
    for (let i = 0; i < p.length; i += 3) { pos.push(p[i], p[i + 1], p[i + 2]); nor.push(n[i], n[i + 1], n[i + 2]); col.push(c.r, c.g, c.b); }
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  out.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  out.computeBoundingSphere();
  return out;
}
const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(0.5, 0.5, 1, 7);
const CONE = new THREE.ConeGeometry(0.5, 1, 8);
const box = (w, h, d, color, x, y, z, rx = 0, ry = 0, rz = 0) => [BOX, color, M(x, y, z, rx, ry, rz, w, h, d)];
const cyl = (r, h, color, x, y, z, rx = 0, ry = 0, rz = 0) => [CYL, color, M(x, y, z, rx, ry, rz, r * 2, h, r * 2)];
const cone = (r, h, color, x, y, z, rx = 0, ry = 0, rz = 0) => [CONE, color, M(x, y, z, rx, ry, rz, r * 2, h, r * 2)];

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
  return tx;
}
// 島津家の家紋「丸に十字」
function drawMon(g, cx, cy, r, col = '#141414') {
  g.strokeStyle = col; g.lineWidth = r * 0.22;
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke();
  g.lineWidth = r * 0.24;
  g.beginPath(); g.moveTo(cx - r * 0.78, cy); g.lineTo(cx + r * 0.78, cy); g.moveTo(cx, cy - r * 0.78); g.lineTo(cx, cy + r * 0.78); g.stroke();
}
const softTex = canvasTex(64, 64, (g, w) => {
  const gr = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, w, w);
});

// ------------------------------------------------------------------ 戦場
function buildTerrain() {
  const S = 560, N = 140;
  const g = new THREE.PlaneGeometry(S, S, N, N);
  g.rotateX(-Math.PI / 2);
  g.translate(0, 0, -60);
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  const c = new THREE.Color();
  const tones = ['#9c8648', '#8a7a46', '#b09a55', '#6f7444', '#7f6b44'];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    const y = H(x, z);
    p.setY(i, y);
    const n = hash(Math.floor(x / 3), Math.floor(z / 3));
    if (Math.abs(z - roadZ(x)) < 2.6 && Math.abs(x) < 200) c.set('#7d6c53');
    else if (z > -150 && z < -14 && Math.abs(x) < 95) {
      const fx = Math.floor((x + 300) / 15), fz = Math.floor((z + 300) / 11);
      const edge = ((x + 300) % 15 < 0.9) || ((z + 300) % 11 < 0.9);
      c.set(edge ? '#5e6a3a' : tones[Math.floor(hash(fx, fz) * tones.length)]);
    } else if (y > 6) c.set(n > 0.5 ? '#3f5232' : '#47593a');
    else c.set(n > 0.6 ? '#5d6b3c' : n > 0.3 ? '#56643a' : '#626b40');
    c.offsetHSL(0, 0, (n - 0.5) * 0.04);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, matV);
  m.receiveShadow = true;
  scene.add(m);
}

function scatterTrees() {
  const geo = merge([
    cyl(0.18, 2.2, '#4a3826', 0, 1.1, 0),
    cone(1.6, 3.4, '#33482c', 0, 3.4, 0),
    cone(1.25, 2.8, '#3a5231', 0, 4.8, 0),
    cone(0.8, 2.0, '#41593a', 0, 6.0, 0),
  ]);
  const list = [];
  for (let i = 0; i < 900 && list.length < 340; i++) {
    const x = rand(-260, 260), z = rand(-320, 180);
    const inField = Math.abs(x) < 85 && z > -165 && z < 25;
    const nearCamp = Math.abs(x) < 50 && z > -20 && z < 35;
    if (inField || nearCamp) { if (Math.random() > 0.04 || nearCamp) continue; }
    list.push([x, z]);
  }
  // 陣の裏手の林
  for (let i = 0; i < 40; i++) list.push([rand(-60, 60), rand(34, 60)]);
  const im = new THREE.InstancedMesh(geo, matV, list.length);
  const c = new THREE.Color();
  list.forEach(([x, z], i) => {
    const s = rand(0.8, 1.5);
    im.setMatrixAt(i, M(x, H(x, z) - 0.2, z, 0, rand(0, 6), 0, s, s * rand(0.85, 1.25), s));
    im.setColorAt(i, c.setHSL(0.28 + rand(-0.04, 0.03), 0.25, rand(0.75, 1.0)));
  });
  im.castShadow = !isTouch;
  scene.add(im);
  // 草むら
  const tuft = merge([cone(0.14, 0.45, '#6b7442', 0, 0.2, 0), cone(0.1, 0.35, '#7c7f45', 0.12, 0.15, 0.05, 0, 0, 0.3)]);
  const T = isTouch ? 900 : 2200;
  const tm = new THREE.InstancedMesh(tuft, matV, T);
  for (let i = 0; i < T; i++) {
    const x = rand(-80, 80), z = rand(-150, 30);
    if (Math.abs(z - roadZ(x)) < 3) { tm.setMatrixAt(i, M(0, -50, 0)); continue; }
    const s = rand(0.7, 1.6);
    tm.setMatrixAt(i, M(x, H(x, z), z, 0, rand(0, 6), 0, s, s, s));
    tm.setColorAt(i, c.setHSL(0.15 + rand(-0.04, 0.05), 0.3, rand(0.7, 1.1)));
  }
  scene.add(tm);
}

const banners = [];
function buildCamp() {
  // 柵（馬防柵）
  const posts = [];
  for (let x = -FENCE_X; x <= FENCE_X; x += 0.9) {
    if (GAPS.some(gx => Math.abs(x - gx) < 1.3)) continue;
    posts.push(x);
  }
  const postGeo = merge([box(0.12, 1.7, 0.12, '#5a4630', 0, 0.85, 0), cone(0.08, 0.16, '#6b543a', 0, 1.78, 0)]);
  const pm = new THREE.InstancedMesh(postGeo, matV, posts.length);
  posts.forEach((x, i) => pm.setMatrixAt(i, M(x, H(x, FENCE_Z) - 0.25, FENCE_Z, -0.12 + rand(-0.05, 0.05), 0, rand(-0.05, 0.05))));
  pm.castShadow = !isTouch;
  scene.add(pm);
  const rails = [];
  let start = -FENCE_X;
  const ends = [...GAPS.map(g => [g - 1.3, g + 1.3]), [FENCE_X, FENCE_X]];
  for (const [a, b] of ends) {
    const len = a - start, cx = (a + start) / 2;
    if (len > 0.5) {
      rails.push(box(len, 0.08, 0.07, '#4e3d29', cx, H(cx, FENCE_Z) + 0.55, FENCE_Z - 0.08));
      rails.push(box(len, 0.08, 0.07, '#4e3d29', cx, H(cx, FENCE_Z) + 1.15, FENCE_Z - 0.08));
    }
    start = b;
  }
  const rm = new THREE.Mesh(merge(rails), matV); rm.castShadow = !isTouch; scene.add(rm);

  // 陣幕
  const makuTex = canvasTex(1024, 256, (g, w, h) => {
    g.fillStyle = '#ece8df'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#d8d3c8'; for (let x = 0; x < w; x += 64) g.fillRect(x, 0, 2, h);
    for (let i = 0; i < 4; i++) drawMon(g, w * (i + 0.5) / 4, h * 0.5, h * 0.27);
  });
  makuTex.wrapS = THREE.RepeatWrapping;
  const makuMat = new THREE.MeshLambertMaterial({ map: makuTex, side: THREE.DoubleSide });
  const makuPieces = [[0, 14, 0, 30], [-15, 6, Math.PI / 2, 16], [15, 6, Math.PI / 2, 16]];
  for (const [x, z, ry, len] of makuPieces) {
    const geo = new THREE.PlaneGeometry(len, 1.6, Math.ceil(len), 1);
    const pa = geo.attributes.position;
    for (let i = 0; i < pa.count; i++) pa.setZ(i, Math.sin(pa.getX(i) * 1.7) * 0.06);
    geo.computeVertexNormals();
    makuTex.repeat.set(len / 15, 1);
    const m = new THREE.Mesh(geo, makuMat);
    m.position.set(x, H(x, z) + 1.25, z); m.rotation.y = ry;
    scene.add(m);
  }
  // 幟旗（のぼり）
  const noboriTex = canvasTex(128, 512, (g, w, h) => {
    g.fillStyle = '#efebe2'; g.fillRect(0, 0, w, h);
    drawMon(g, w / 2, w * 0.62, w * 0.3);
  });
  const nMat = new THREE.MeshLambertMaterial({ map: noboriTex, side: THREE.DoubleSide });
  const poleGeo = merge([cyl(0.04, 5.2, '#2d2219', 0, 2.6, 0), box(0.9, 0.04, 0.04, '#2d2219', 0.42, 5.1, 0)]);
  const nPos = [[-12, 10], [-4, 11], [4, 11], [12, 10], [-26, -4], [26, -4], [-18, 3], [18, 3]];
  for (const [x, z] of nPos) addBanner(x, z, nMat, poleGeo);
  // 東軍側の遠い幟（霧の中に色だけ見える）
  const eastCols = ['#20335f', '#6b1d1a', '#b89b38', '#1d1d1d'];
  for (let i = 0; i < 14; i++) {
    const col = pick(eastCols);
    const tx = canvasTex(64, 256, (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(w * 0.15, h * 0.18, w * 0.7, h * 0.06); });
    addBanner(rand(-80, 80), rand(-230, -185), new THREE.MeshLambertMaterial({ map: tx, side: THREE.DoubleSide }), poleGeo);
  }
}
function addBanner(x, z, mat, poleGeo) {
  const pole = new THREE.Mesh(poleGeo, matV);
  pole.position.set(x, H(x, z), z);
  pole.rotation.y = rand(-0.3, 0.3);
  const geo = new THREE.PlaneGeometry(0.85, 3.2, 3, 8);
  geo.translate(0.42, -1.6, 0);
  const flag = new THREE.Mesh(geo, mat);
  flag.position.set(0, 5.08, 0);
  pole.add(flag);
  pole.castShadow = !isTouch;
  scene.add(pole);
  banners.push({ geo, base: Float32Array.from(geo.attributes.position.array), ph: rand(0, 6) });
}
function buildMountains() {
  const mat = new THREE.MeshBasicMaterial({ color: 0x9ea6a9, fog: false });
  const far = [[-340, -70, 180, 170], [270, -40, 70, 60], [250, -280, 110, 95], [-200, -330, 90, 120], [60, -380, 70, 130], [-260, 140, 60, 120], [200, 160, 55, 110]];
  for (const [x, z, h, r] of far) {
    const g = new THREE.ConeGeometry(r, h, 9, 1);
    const m = new THREE.Mesh(g, mat);
    m.position.set(x, h / 2 - 4, z); m.rotation.y = rand(0, 3);
    scene.add(m);
  }
}

// ------------------------------------------------------------------ 兵
const ARMOR = { E: ['#4b2620', '#3a2a24', '#55301f'], W: ['#1b1b1d', '#232325'] };
const geoCache = new Map();
function soldierGeo(side, type, flag) {
  const key = side + type + flag;
  if (geoCache.has(key)) return geoCache.get(key);
  const a = side === 'W' ? '#1b1b1d' : '#4b2620';
  const a2 = side === 'W' ? '#2b2b2e' : '#5d3326';
  const cloth = '#2a2622', skin = '#c49d78', hat = side === 'W' ? '#151515' : '#2c241c';
  const flagCol = flag;
  const up = type === 'cav' ? 0.95 : 0;
  const parts = [];
  if (type !== 'cav') {
    parts.push(box(0.13, 0.78, 0.15, cloth, -0.1, 0.39, 0), box(0.13, 0.78, 0.15, cloth, 0.1, 0.39, 0));
    parts.push(box(0.14, 0.3, 0.16, '#3b3631', -0.1, 0.2, 0.01), box(0.14, 0.3, 0.16, '#3b3631', 0.1, 0.2, 0.01));
  } else {
    // 馬
    const horse = '#5a3b25', dark = '#2e1f14';
    parts.push(box(0.55, 0.62, 1.6, horse, 0, 1.15, 0));
    parts.push(box(0.3, 0.75, 0.38, horse, 0, 1.55, 0.85, -0.6, 0, 0));
    parts.push(box(0.24, 0.26, 0.55, horse, 0, 1.85, 1.15, 0.25, 0, 0));
    parts.push(box(0.08, 0.5, 0.1, dark, 0, 1.75, 0.78, -0.6, 0, 0));
    for (const [lx, lz] of [[-0.18, 0.62], [0.18, 0.62], [-0.18, -0.62], [0.18, -0.62]]) parts.push(box(0.13, 0.9, 0.14, horse, lx, 0.45, lz));
    parts.push(box(0.1, 0.55, 0.1, dark, 0, 1.15, -0.95, 0.6, 0, 0));
    parts.push(box(0.6, 0.08, 0.6, '#7a1d16', 0, 1.48, -0.05));
    parts.push(box(0.12, 0.4, 0.14, cloth, -0.22, 1.55, 0.1), box(0.12, 0.4, 0.14, cloth, 0.22, 1.55, 0.1));
  }
  parts.push(box(0.42, 0.28, 0.3, a2, 0, 0.86 + up, 0));
  parts.push(box(0.44, 0.46, 0.3, a, 0, 1.18 + up, 0));
  parts.push(box(0.46, 0.06, 0.32, '#8a6b3a', 0, 1.0 + up, 0));
  parts.push(box(0.16, 0.18, 0.3, a2, -0.31, 1.32 + up, 0, 0, 0, 0.25), box(0.16, 0.18, 0.3, a2, 0.31, 1.32 + up, 0, 0, 0, -0.25));
  parts.push(box(0.1, 0.48, 0.11, cloth, -0.3, 1.04 + up, 0.08, -0.5, 0, 0), box(0.1, 0.48, 0.11, cloth, 0.3, 1.04 + up, 0.08, -0.5, 0, 0));
  parts.push(box(0.2, 0.22, 0.2, skin, 0, 1.53 + up, 0));
  if (type === 'cav') {
    parts.push(box(0.26, 0.14, 0.26, '#1c1c1c', 0, 1.69 + up, 0), box(0.5, 0.03, 0.04, '#b8963a', 0, 1.78 + up, 0.12, 0, 0, 0));
  } else parts.push(cone(0.3, 0.14, hat, 0, 1.7 + up, 0));
  // 指物
  parts.push(box(0.025, 1.0, 0.025, '#3a2a1a', 0, 1.8 + up, -0.18));
  parts.push(box(0.3, 0.55, 0.012, flagCol, 0.15, 1.98 + up, -0.19));
  if (side === 'W') parts.push(box(0.12, 0.12, 0.016, '#141414', 0.15, 2.05 + up, -0.19));
  else parts.push(box(0.3, 0.05, 0.016, '#e8e2d6', 0.15, 2.12 + up, -0.19));
  if (type === 'spear' || type === 'cav') {
    parts.push(box(0.035, 0.035, 3.4, '#3d2c1b', 0.3, 1.05 + up, 0.75, -0.18, 0, 0));
    parts.push(cone(0.035, 0.32, '#c9ccce', 0.3, 1.35 + up, 2.48, Math.PI / 2 - 0.18, 0, 0));
  } else if (type === 'gun') {
    parts.push(box(0.055, 0.07, 1.25, '#2b211a', 0.18, 1.28, 0.45, 0.05, 0, 0));
    parts.push(box(0.03, 0.03, 0.6, '#191919', 0.18, 1.3, 0.85, 0.05, 0, 0));
  }
  const g = merge(parts);
  geoCache.set(key, g);
  return g;
}

const units = [];
const squads = [];
let deadAllies = 0, corpses = [];
const enemyFlags = ['#20335f', '#6b1d1a', '#b89b38', '#1d1d1d'];

function makeUnit(side, type, x, z, flag, squad) {
  const mesh = new THREE.Mesh(soldierGeo(side, type, flag), matV);
  mesh.castShadow = !isTouch && side === 'W';
  mesh.position.set(x, H(x, z), z);
  mesh.rotation.y = side === 'E' ? 0 : Math.PI;
  scene.add(mesh);
  const u = {
    side, type, mesh, pos: mesh.position.clone(), hp: type === 'cav' ? 2 : 1, alive: true,
    yaw: mesh.rotation.y, target: null, nextThink: rand(0, 0.4), atkCD: rand(0.5, 1.5), squad,
    loaded: true, home: new THREE.Vector2(x, z), phase: rand(0, 6), lunge: 0, deadT: 0, fall: 0,
    hayago: side === 'W' && type === 'gun', moving: false,
    speed: type === 'cav' ? rand(6.2, 7.2) : type === 'gun' ? rand(1.9, 2.3) : rand(2.3, 2.9),
    lineZ: rand(-72, -64),
  };
  units.push(u);
  if (squad) squad.units.push(u);
  return u;
}
function makeSquad(side, type, n, cx, cz, flag) {
  const sq = { side, type, units: [], nextVolley: rand(3, 6), volleyGap: side === 'W' ? rand(14, 17) : rand(13, 17) };
  squads.push(sq);
  const perRow = 8, sp = type === 'cav' ? 2.6 : 1.7;
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / perRow), c = i % perRow;
    const x = cx + (c - (Math.min(n, perRow) - 1) / 2) * sp + rand(-0.3, 0.3);
    const z = cz - r * sp * 1.2 + rand(-0.3, 0.3);
    makeUnit(side, type, x, z, flag, sq);
  }
  return sq;
}
function setupAllies() {
  const g = { side: 'W', type: 'gun', units: [], nextVolley: 6, volleyGap: 15 };
  squads.push(g);
  for (let x = -26; x <= 26; x += 4.2) makeUnit('W', 'gun', x + rand(-0.4, 0.4), FENCE_Z + 1.6 + rand(-0.2, 0.3), '#ece8df', g);
  for (let x = -30; x <= 30; x += 3.4) makeUnit('W', 'spear', x + rand(-0.5, 0.5), FENCE_Z + 5 + rand(-0.3, 0.6), '#ece8df', null);
  for (let x = -22; x <= 22; x += 5.5) makeUnit('W', 'spear', x + rand(-0.5, 0.5), FENCE_Z + 8 + rand(-0.3, 0.6), '#ece8df', null);
}

// ------------------------------------------------------------------ 煙・火花
const fx = [];
const smokeMat = new THREE.SpriteMaterial({ map: softTex, color: 0xdedbd4, transparent: true, depthWrite: false, opacity: 0.8 });
const flashMat = new THREE.SpriteMaterial({ map: softTex, color: 0xffc070, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
const dirtMat = new THREE.SpriteMaterial({ map: softTex, color: 0x7a6548, transparent: true, depthWrite: false });
const bloodMat = new THREE.SpriteMaterial({ map: softTex, color: 0x5a0d0a, transparent: true, depthWrite: false });
function spawnFx(mat, pos, size, life, vel, grow = 1.5, alpha = 0.8) {
  if (fx.length > 260) { const o = fx.shift(); scene.remove(o.s); }
  const s = new THREE.Sprite(mat.clone());
  s.position.copy(pos); s.scale.setScalar(size);
  s.material.opacity = alpha;
  scene.add(s);
  fx.push({ s, life, max: life, vel: vel || new THREE.Vector3(), grow, alpha, size });
}
function smokeBurst(pos, dir, n = 5, big = 1) {
  for (let i = 0; i < n; i++) {
    const v = dir.clone().multiplyScalar(rand(0.6, 2.2) * big).add(new THREE.Vector3(rand(-0.3, 0.3), rand(0.1, 0.5), rand(-0.3, 0.3)));
    const p = pos.clone().addScaledVector(dir, rand(0, 0.8));
    spawnFx(smokeMat, p, rand(0.5, 0.9) * big, rand(5, 9), v, rand(0.5, 0.9), rand(0.55, 0.8));
  }
}
function flash(pos, size = 0.6) { spawnFx(flashMat, pos, size, 0.07, null, 0, 1); }
function updateFx(dt) {
  for (let i = fx.length - 1; i >= 0; i--) {
    const f = fx[i];
    f.life -= dt;
    if (f.life <= 0) { scene.remove(f.s); f.s.material.dispose(); fx.splice(i, 1); continue; }
    f.s.position.addScaledVector(f.vel, dt);
    f.vel.multiplyScalar(1 - dt * 0.6);
    f.vel.y += dt * 0.05;
    f.s.scale.setScalar(f.s.scale.x + f.grow * dt);
    const k = f.life / f.max;
    f.s.material.opacity = f.alpha * Math.min(1, k * 1.6);
  }
}

// ------------------------------------------------------------------ 自分（島津隊の一武士）
const P = {
  pos: new THREE.Vector3(0, 0, -2), yaw: 0, pitch: 0, hp: 2, alive: true, prone: false, armor: true,
  weapon: 0, loaded: true, reloading: 0, reloadLen: 6, hayago: 8, atkCD: 0, attackT: 0, aiming: false, guarding: false,
  eye: 1.6, bob: 0, stepPh: 0, recoil: 0, hurtFlash: 0, sprint: false, fallT: 0, pendingShot: 0, attackHit: false,
};
const keys = new Set();
const move = { x: 0, y: 0 };

// 手もとの武器
const view = new THREE.Group();
camera.add(view);
const gunVM = new THREE.Mesh(merge([
  box(0.055, 0.08, 0.42, '#3b2a1d', 0, -0.015, 0.12),
  box(0.05, 0.05, 0.5, '#4a3524', 0, 0.0, -0.22),
  cyl(0.013, 0.95, '#171717', 0, 0.03, -0.55, Math.PI / 2, 0, 0),
  box(0.012, 0.018, 0.012, '#9a7b3b', 0, 0.05, -1.0),
  box(0.014, 0.02, 0.01, '#9a7b3b', 0, 0.052, -0.18),
  box(0.06, 0.012, 0.012, '#9a7b3b', 0, 0.03, -0.35),
  box(0.06, 0.012, 0.012, '#9a7b3b', 0, 0.03, -0.7),
  box(0.02, 0.05, 0.05, '#7f6331', 0.03, 0.02, -0.06),
  box(0.09, 0.09, 0.26, '#2a2622', 0.05, -0.1, 0.25, 0.3, 0, 0),
  box(0.08, 0.08, 0.22, '#2a2622', -0.06, -0.09, -0.24, 0.2, 0, 0),
  box(0.07, 0.06, 0.08, '#b48a68', -0.04, -0.03, -0.3),
  box(0.07, 0.06, 0.08, '#b48a68', 0.03, -0.04, 0.05),
]), matV);
const matchGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex, color: 0xff5a1e, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
matchGlow.scale.setScalar(0.025); matchGlow.position.set(0.045, 0.03, -0.07);
gunVM.add(matchGlow);
const rodVM = new THREE.Mesh(merge([cyl(0.006, 0.9, '#6a5236', 0, 0, 0)]), matV);
rodVM.visible = false; gunVM.add(rodVM);
const spearVM = new THREE.Mesh(merge([
  cyl(0.017, 2.6, '#3d2c1b', 0, 0, -0.4, Math.PI / 2, 0, 0),
  cone(0.028, 0.34, '#c4c8ca', 0, 0, -1.86, -Math.PI / 2, 0, 0),
  box(0.04, 0.04, 0.05, '#8a6b3a', 0, 0, -1.68),
  box(0.09, 0.09, 0.24, '#2a2622', 0.02, -0.07, 0.15, 0.2, 0, 0),
  box(0.07, 0.06, 0.08, '#b48a68', 0, -0.02, 0.0),
  box(0.07, 0.06, 0.08, '#b48a68', 0, -0.02, -0.4),
]), matV);
const swordVM = new THREE.Mesh(merge([
  box(0.008, 0.032, 0.74, '#d6d9db', 0, 0, -0.46, 0.04, 0, 0),
  cyl(0.045, 0.012, '#2e2a25', 0, 0, -0.08, Math.PI / 2, 0, 0),
  box(0.03, 0.034, 0.24, '#1d1a18', 0, 0, 0.06),
  box(0.07, 0.06, 0.08, '#b48a68', 0, -0.02, 0.06),
  box(0.09, 0.09, 0.24, '#2a2622', 0.03, -0.07, 0.2, 0.3, 0, 0),
]), matV);
view.add(gunVM, spearVM, swordVM);
const VM = [gunVM, spearVM, swordVM];
function showWeapon() { VM.forEach((m, i) => m.visible = i === P.weapon); updateHud(); }

function updateHud() {
  $('wName').textContent = t('weapons')[P.weapon];
  if (P.weapon === 0) $('wInfo').textContent = `${P.loaded ? '●' : '○'}　${t('hayago')} ${P.hayago}`;
  else $('wInfo').textContent = '';
}

// ------------------------------------------------------------------ 状態
let phase = 'title', actT = 0, introT = 0, evIdx = 0, ambT = 3, paused = false, titleT = 0;
const timeline = [
  [6, () => { A.drum(120, -0.2, 9); }],
  [18, () => A.shout(170, 0.1, 0.8)],
  [26, () => makeSquad('E', 'spear', 6, rand(-8, 8), -128, enemyFlags[0])],
  [62, () => A.drum(160, 0.3, 9)],
  [72, () => { makeSquad('E', 'gun', 6, rand(-10, 4), -150, enemyFlags[3]); makeSquad('E', 'spear', 10, 14, -142, enemyFlags[1]); A.shout(150, 0.3, 1); }],
  [140, () => A.conch(220, -0.4)],
  [152, () => { makeSquad('E', 'gun', 6, -18, -156, enemyFlags[2]); makeSquad('E', 'spear', 7, -4, -146, enemyFlags[0]); makeSquad('E', 'spear', 6, 18, -150, enemyFlags[1]); A.shout(140, -0.1, 1.2); }],
  [226, () => { A.shout(160, 0, 1.3); A.drum(140, 0, 12); }],
  [234, () => { makeSquad('E', 'cav', 4, 2, -165, enemyFlags[1]); makeSquad('E', 'spear', 8, -16, -150, enemyFlags[3]); makeSquad('E', 'gun', 5, 16, -156, enemyFlags[0]); }],
  [296, () => makeSquad('E', 'spear', 7, rand(-10, 10), -140, enemyFlags[2])],
  [338, () => { A.shout(320, 0.9, 1.6); A.conch(300, 0.9); }],
  [346, () => { A.shout(300, 0.8, 1.8); A.volley(320, 0.8, 14); }],
];

function clearUnits() {
  for (const u of units) scene.remove(u.mesh);
  units.length = 0; squads.length = 0; corpses = [];
  for (const f of fx) scene.remove(f.s);
  fx.length = 0;
}
function resetAct() {
  clearUnits();
  setupAllies();
  deadAllies = 0;
  Object.assign(P, { hp: 2, alive: true, prone: false, armor: true, weapon: 0, loaded: true, reloading: 0, hayago: 8, atkCD: 0, attackT: 0,
    aiming: false, guarding: false, eye: 1.6, recoil: 0, hurtFlash: 0, fallT: 0, pendingShot: 0, yaw: 0, pitch: -0.02, deathShown: false, sprint: false });
  P.pos.set(rand(-3, 3), 0, -1);
  actT = 0; evIdx = 0; ambT = 3;
  scene.fog.density = 0.028;
  camera.rotation.z = 0;
  A.setHurt(0);
  $('vig').style.opacity = 0;
  renderer.domElement.style.filter = '';
  $('bProne').classList.remove('on');
  showWeapon();
}

// ------------------------------------------------------------------ 当たり判定
const _o = new THREE.Vector3(), _d = new THREE.Vector3(), _c = new THREE.Vector3();
function raySphere(o, d, c, r) {
  const ox = o.x - c.x, oy = o.y - c.y, oz = o.z - c.z;
  const b = ox * d.x + oy * d.y + oz * d.z;
  const cc = ox * ox + oy * oy + oz * oz - r * r;
  const h = b * b - cc;
  if (h < 0) return -1;
  const tt = -b - Math.sqrt(h);
  return tt > 0 ? tt : -1;
}
function hitSpheres(u) {
  const p = u.pos;
  if (u.type === 'cav') return [[p.x, p.y + 1.95, p.z, 0.38], [p.x, p.y + 1.2, p.z, 0.6]];
  const lay = u.alive ? 0 : 1;
  if (lay) return [];
  return [[p.x, p.y + 1.15, p.z, 0.36], [p.x, p.y + 1.55, p.z, 0.17], [p.x, p.y + 0.6, p.z, 0.22]];
}
function viewDir(spread = 0) {
  _d.set(0, 0, -1).applyEuler(camera.rotation);
  if (spread) { _d.x += rand(-spread, spread); _d.y += rand(-spread, spread) * 0.7; _d.z += rand(-spread, spread); _d.normalize(); }
  return _d;
}
function panOf(pos) {
  const dx = pos.x - P.pos.x, dz = pos.z - P.pos.z;
  const ang = Math.atan2(dx, -dz) + P.yaw;
  return clamp(Math.sin(ang), -1, 1);
}
const fogSight = () => 2.7 / scene.fog.density;

function killUnit(u, dirX = 0, dirZ = 0) {
  if (!u.alive) return;
  u.alive = false; u.deadT = 0;
  u.fallDir = Math.random() < 0.5 ? 1 : -1;
  const bp = u.pos.clone(); bp.y += 1.2;
  spawnFx(bloodMat, bp, 0.35, 0.6, new THREE.Vector3(dirX * 0.8, 0.3, dirZ * 0.8), 0.6, 0.55);
  if (u.side === 'W') deadAllies++;
  corpses.push(u);
  if (corpses.length > 60) { const old = corpses.shift(); old.remove = true; }
}

function hurtPlayer(dmg, fromPos) {
  if (!P.alive || phase !== 'play') return;
  if (GOD) { P.godHits = (P.godHits || 0) + 1; return; }
  P.hp -= dmg;
  P.lastHit = dmg >= 2 ? 'gun' : 'melee';
  P.hurtFlash = 1;
  A.thud(0.9, fromPos ? panOf(fromPos) : 0);
  renderer.domElement.style.filter = 'blur(3px) saturate(.6)';
  setTimeout(() => { if (P.alive) renderer.domElement.style.filter = P.hp === 1 ? 'saturate(.75)' : ''; }, 380);
  P.yaw += rand(-0.08, 0.08); P.pitch += rand(-0.05, 0.08);
  if (P.hp <= 0) dieNow();
  else A.setHurt(1);
}
function dieNow() {
  P.alive = false; P.fallT = 0;
  phase = 'dying';
  A.setHurt(0.6);
  if (document.pointerLockElement) document.exitPointerLock();
}

// ------------------------------------------------------------------ 兵の考え
// 鉄砲は狙いが散る。近い相手ほど選ばれやすいが、誰に当たるかは分からない。
function findGunTarget(u) {
  const sight = fogSight(), c = [];
  let sum = 0;
  for (const o of units) {
    if (!o.alive || o.side === u.side) continue;
    const d = Math.hypot(o.pos.x - u.pos.x, o.pos.z - u.pos.z);
    if (d < sight) { const w = 1 / (10 + d); c.push([o, w]); sum += w; }
  }
  if (u.side === 'E' && P.alive) {
    const d = Math.hypot(P.pos.x - u.pos.x, P.pos.z - u.pos.z);
    if (d < sight) { const w = 1 / (10 + d); c.push([P, w]); sum += w; }
  }
  let r = Math.random() * sum;
  for (const [o, w] of c) { r -= w; if (r <= 0) return o; }
  return null;
}
function findTarget(u) {
  if (u.type === 'gun') return findGunTarget(u);
  let best = null, bd = Infinity;
  const sight = u.type === 'gun' ? fogSight() : u.side === 'W' ? 11 : u.type === 'cav' ? 70 : 48;
  for (const o of units) {
    if (!o.alive || o.side === u.side) continue;
    const dx = o.pos.x - u.pos.x, dz = o.pos.z - u.pos.z;
    let d = Math.sqrt(dx * dx + dz * dz);
    if (u.side === 'W' && u.type === 'spear') d = Math.min(d, Math.hypot(o.pos.x - u.home.x, o.pos.z - u.home.y) + 1);
    if (d < bd && d < sight) { bd = d; best = o; }
  }
  if (u.side === 'E' && P.alive) {
    const d = Math.hypot(P.pos.x - u.pos.x, P.pos.z - u.pos.z);
    if (d < sight && d < bd * (u.type === 'gun' ? 1.0 : 1.05)) { best = P; bd = d; }
  }
  return best;
}
function tpos(target) { return target === P ? P.pos : target.pos; }
function tAlive(target) { return target === P ? P.alive : target.alive; }

function meleeAttack(u, target) {
  u.lunge = 0.25;
  u.atkCD = u.type === 'cav' ? rand(1.2, 1.8) : rand(1.4, 2.3);
  const tp = tpos(target);
  const dist = u.pos.distanceTo(tp);
  if (target === P) {
    const ang = Math.atan2(u.pos.x - P.pos.x, -(u.pos.z - P.pos.z)) + P.yaw;
    const facing = Math.abs(Math.atan2(Math.sin(ang), Math.cos(ang))) < 1.0;
    if (P.guarding && facing && Math.random() < 0.75) { A.clash(0.5, panOf(u.pos)); P.recoil = 0.05; return; }
    let p = u.type === 'cav' ? 0.5 : 0.36;
    if (!P.armor) p += 0.15;
    if (P.prone) p += 0.2;
    if (Math.random() < p) hurtPlayer(1, u.pos); else A.swish();
    return;
  }
  A.clash(Math.max(1, u.pos.distanceTo(P.pos)), panOf(u.pos));
  // 島津の兵は柵の内側で踏みとどまる
  const behind = target.side === 'W' && target.pos.z > FENCE_Z - 1;
  const p = u.side === 'W' ? 0.42 : (u.type === 'cav' ? 0.45 : 0.33) * (behind ? 0.75 : 1);
  if (Math.random() < p) {
    target.hp -= 1;
    if (target.hp <= 0) killUnit(target, (tp.x - u.pos.x) / (dist || 1), (tp.z - u.pos.z) / (dist || 1));
  }
}

function unitShoot(u, target) {
  u.loaded = false;
  u.reloadT = rand(12, 16);
  u.mesh.updateMatrixWorld();
  const muzzle = u.mesh.localToWorld(_v.set(0.18, 1.3, 1.15)).clone();
  const fwd = new THREE.Vector3(Math.sin(u.yaw), 0, Math.cos(u.yaw));
  flash(muzzle, 0.8);
  smokeBurst(muzzle, fwd, 4, 1.1);
  const dP = u.pos.distanceTo(P.pos);
  A.gunshot(dP, panOf(u.pos));
  const tp = tpos(target);
  const d = u.pos.distanceTo(tp);
  const vis = clamp(1 - d / fogSight(), 0.15, 1);
  if (target === P) {
    let p = 0.12 * vis;
    if (P.pos.z > FENCE_Z && P.pos.z < FENCE_Z + 3.5 && Math.abs(P.pos.x) < FENCE_X) p *= 0.55;
    if (P.prone) p *= 0.35;
    if (P.sprint) p *= 0.8;
    const delay = d / 400;
    setTimeout(() => {
      if (!P.alive || phase !== 'play' || paused) return;
      if (Math.random() < p) hurtPlayer(2, u.pos);
      else {
        A.whiz(panOf(u.pos));
        const gp = P.pos.clone().add(new THREE.Vector3(rand(-2, 2), 0, rand(-2, 2)));
        gp.y = H(gp.x, gp.z) + 0.1;
        spawnFx(dirtMat, gp, 0.3, 0.8, new THREE.Vector3(0, 1.2, 0), 0.8, 0.7);
      }
    }, delay * 1000);
    return;
  }
  let p = (u.side === 'W' ? 0.4 : 0.2) * vis;
  if (target.side === 'W' && target.pos.z > FENCE_Z && target.pos.z < FENCE_Z + 3) p *= 0.6;
  if (Math.random() < p) killUnit(target, fwd.x, fwd.z);
}

function updateUnits(dt) {
  const now = actT;
  for (const sq of squads) {
    if (sq.type !== 'gun') continue;
    sq.nextVolley -= dt;
    if (sq.nextVolley <= 0) {
      sq.nextVolley = sq.volleyGap + rand(-1, 1);
      for (const u of sq.units) {
        if (!u.alive || !u.loaded || !u.ready) continue;
        const tg = u.target && tAlive(u.target) ? u.target : null;
        if (!tg) continue;
        setTimeout(() => { if (u.alive && u.loaded && phase === 'play' && !paused && tAlive(tg)) unitShoot(u, tg); }, rand(0, 700));
      }
    }
  }
  for (const u of units) {
    if (!u.alive) {
      if (u.deadT < 1) {
        u.deadT = Math.min(1, u.deadT + dt * 1.8);
        const k = u.deadT * u.deadT;
        u.mesh.rotation.x = u.fallDir * k * (Math.PI / 2 - 0.08);
        u.mesh.position.set(u.pos.x, H(u.pos.x, u.pos.z) + k * 0.12, u.pos.z);
        if (u.deadT >= 1 && u.pos.distanceTo(P.pos) < 25) A.thud(0.2, panOf(u.pos));
      }
      continue;
    }
    u.nextThink -= dt; u.atkCD -= dt; u.lunge = Math.max(0, u.lunge - dt);
    if (u.reloadT !== undefined && !u.loaded) { u.reloadT -= dt; if (u.reloadT <= 0) u.loaded = true; }
    if (u.nextThink <= 0) { u.nextThink = u.type === 'gun' ? rand(2, 4) : rand(0.25, 0.5); u.target = findTarget(u); }
    let gx = null, gz = null, wantFace = null, run = 1;
    const tg = u.target && tAlive(u.target) ? u.target : null;
    if (u.side === 'E') {
      if (u.type === 'gun') {
        u.ready = u.pos.z >= u.lineZ - 1;
        if (!u.ready) { gx = u.pos.x; gz = u.lineZ; }
        if (tg) wantFace = tpos(tg);
      } else {
        if (tg) {
          const tp = tpos(tg);
          const d = Math.hypot(tp.x - u.pos.x, tp.z - u.pos.z);
          const reach = u.type === 'cav' ? 2.8 : 2.5;
          wantFace = tp;
          if (d > reach * 0.85) { gx = tp.x; gz = tp.z; run = d < 14 ? 1.35 : 1; }
          if (d < reach && u.atkCD <= 0) meleeAttack(u, tg);
        } else { gx = u.pos.x * 0.98; gz = 12; }
      }
    } else {
      if (u.type === 'gun') {
        u.ready = true;
        if (tg) wantFace = tpos(tg);
        if (Math.hypot(u.pos.x - u.home.x, u.pos.z - u.home.y) > 0.6) { gx = u.home.x; gz = u.home.y; }
      } else {
        if (tg) {
          const tp = tpos(tg);
          const d = Math.hypot(tp.x - u.pos.x, tp.z - u.pos.z);
          wantFace = tp;
          if (d > 2.2) { gx = tp.x; gz = tp.z; run = 1.3; }
          if (d < 2.5 && u.atkCD <= 0) meleeAttack(u, tg);
        } else if (Math.hypot(u.pos.x - u.home.x, u.pos.z - u.home.y) > 0.8) { gx = u.home.x; gz = u.home.y; }
      }
    }
    u.moving = false;
    if (gx !== null) {
      const dx = gx - u.pos.x, dz = gz - u.pos.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.3) {
        const sp = u.speed * run * dt;
        u.pos.x += dx / d * Math.min(sp, d); u.pos.z += dz / d * Math.min(sp, d);
        u.moving = true;
        if (!wantFace) wantFace = { x: gx, z: gz };
      }
    }
    if (wantFace) {
      const ty = Math.atan2(wantFace.x - u.pos.x, wantFace.z - u.pos.z);
      let dy = ty - u.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      u.yaw += dy * Math.min(1, dt * 6);
    }
  }
  // 押し合い（重ならないように）
  for (let i = 0; i < units.length; i++) {
    const a = units[i]; if (!a.alive) continue;
    for (let j = i + 1; j < units.length; j++) {
      const b = units[j]; if (!b.alive) continue;
      const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z;
      const r = (a.type === 'cav' || b.type === 'cav') ? 1.3 : 0.7;
      const d2 = dx * dx + dz * dz;
      if (d2 < r * r && d2 > 1e-6) {
        const d = Math.sqrt(d2), push = (r - d) * 0.5;
        a.pos.x -= dx / d * push; a.pos.z -= dz / d * push;
        b.pos.x += dx / d * push; b.pos.z += dz / d * push;
      }
    }
    if (P.alive) {
      const dx = P.pos.x - a.pos.x, dz = P.pos.z - a.pos.z, d2 = dx * dx + dz * dz;
      if (d2 < 0.49 && d2 > 1e-6) { const d = Math.sqrt(d2), push = (0.7 - d); a.pos.x -= dx / d * push * 0.6; a.pos.z -= dz / d * push * 0.6; P.pos.x += dx / d * push * 0.4; P.pos.z += dz / d * push * 0.4; }
    }
  }
  // 古い亡骸を片づける
  for (let i = units.length - 1; i >= 0; i--) if (units[i].remove) { scene.remove(units[i].mesh); units.splice(i, 1); }
  // 見た目を動かす
  for (const u of units) {
    if (!u.alive) continue;
    if (u.moving) u.phase += dt * (u.type === 'cav' ? 9 : 7.5);
    const bob = u.moving ? Math.abs(Math.sin(u.phase)) * (u.type === 'cav' ? 0.12 : 0.06) : 0;
    const ln = u.lunge > 0 ? Math.sin((0.25 - u.lunge) / 0.25 * Math.PI) * 0.45 : 0;
    u.pos.y = H(u.pos.x, u.pos.z);
    u.mesh.position.set(u.pos.x, u.pos.y + bob, u.pos.z);
    u.mesh.rotation.y = u.yaw;
    u.mesh.rotation.z = u.moving ? Math.sin(u.phase) * 0.035 : 0;
    u.mesh.rotation.x = ln * 0.25;
    if (ln) { u.mesh.position.x += Math.sin(u.yaw) * ln * 0.3; u.mesh.position.z += Math.cos(u.yaw) * ln * 0.3; }
  }
}

// ------------------------------------------------------------------ 自分の行動
function startReload() {
  if (P.weapon !== 0 || P.loaded || P.reloading > 0) return;
  P.reloadLen = P.hayago > 0 ? 6 : 12;
  if (P.hayago > 0) P.hayago--;
  P.reloading = P.reloadLen;
  A.ramrod();
  updateHud();
}
function attack() {
  if (!P.alive || phase !== 'play' || P.atkCD > 0) return;
  if (P.weapon === 0) {
    if (!P.loaded) { startReload(); return; }
    if (P.reloading > 0 || P.pendingShot > 0) return;
    A.hiss();
    P.pendingShot = 0.13;
    P.atkCD = 0.4;
  } else {
    P.attackT = P.weapon === 1 ? 0.38 : 0.3;
    P.attackHit = false;
    P.atkCD = P.weapon === 1 ? 0.85 : 0.55;
    A.swish();
  }
}
function fireGun() {
  P.loaded = false;
  const spread = (P.aiming ? 0.006 : 0.06) * (P.prone ? 0.6 : 1) * (P.sprint ? 2 : 1);
  _o.copy(camera.getWorldPosition(new THREE.Vector3()));
  const dir = viewDir(spread).clone();
  let best = null, bt = 220;
  for (const u of units) {
    if (!u.alive || u.side !== 'E') continue;
    for (const [x, y, z, r] of hitSpheres(u)) {
      const tt = raySphere(_o, dir, _c.set(x, y, z), r);
      if (tt > 0 && tt < bt) { bt = tt; best = u; }
    }
  }
  A.gunshot(0, 0, true);
  const mz = _o.clone().addScaledVector(dir, 1.1); mz.y -= 0.05;
  flash(mz, 0.5);
  smokeBurst(mz, dir, 7, 1.2);
  P.recoil = 0.16;
  P.pitch += 0.035;
  if (best) setTimeout(() => { if (best.alive) killUnit(best, dir.x, dir.z); }, bt / 400 * 1000);
  else {
    const gp = _o.clone().addScaledVector(dir, Math.min(bt, 60));
    if (gp.y < H(gp.x, gp.z) + 1) { gp.y = H(gp.x, gp.z) + 0.1; spawnFx(dirtMat, gp, 0.4, 0.9, new THREE.Vector3(0, 1, 0), 0.8, 0.6); }
  }
  updateHud();
  if (isTouch) setTimeout(startReload, 450);
}
function resolveMelee() {
  const range = P.weapon === 1 ? 3.9 : 2.4, cone = P.weapon === 1 ? 0.38 : 0.75;
  const fwdA = -P.yaw;
  let best = null, bd = Infinity;
  for (const u of units) {
    if (!u.alive || u.side !== 'E') continue;
    const dx = u.pos.x - P.pos.x, dz = u.pos.z - P.pos.z;
    const d = Math.hypot(dx, dz);
    if (d > range + (u.type === 'cav' ? 0.8 : 0)) continue;
    const a = Math.atan2(dx, -dz);
    let da = a - fwdA; da = Math.atan2(Math.sin(da), Math.cos(da));
    if (Math.abs(da) < cone && d < bd) { bd = d; best = u; }
  }
  if (!best) return;
  const chance = (P.weapon === 1 ? 0.8 : 0.66) * (P.prone ? 0.4 : 1);
  if (Math.random() < chance) {
    best.hp -= 1;
    A.thud(0.6, 0); A.clash(1, 0);
    if (best.hp <= 0) killUnit(best, Math.sin(-P.yaw), -Math.cos(P.yaw));
  } else A.clash(1, 0);
  best.atkCD = Math.max(best.atkCD, 0.6);
}
function setProne(on) {
  P.prone = on;
  $('bProne').classList.toggle('on', on);
}
function swapWeapon(i) {
  if (!P.alive) return;
  const n = i === undefined ? (P.weapon + 1) % 3 : i;
  if (n === P.weapon) return;
  P.weapon = n; P.reloading = 0; P.attackT = 0; P.pendingShot = 0;
  if (n === 0 && !P.loaded && isTouch) setTimeout(startReload, 300);
  showWeapon();
}
function dropArmor() {
  if (!P.armor || !P.alive) return;
  P.armor = false;
  A.thud(0.4, 0);
}

function updatePlayer(dt) {
  if (!P.alive) return;
  // 入力
  let mx = move.x, my = move.y;
  if (!isTouch) {
    mx = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0);
    my = (keys.has('KeyW') ? 1 : 0) - (keys.has('KeyS') ? 1 : 0);
    P.sprint = keys.has('ShiftLeft') || keys.has('ShiftRight');
  } else P.sprint = Math.hypot(mx, my) > 0.92;
  const len = Math.hypot(mx, my);
  if (len > 1) { mx /= len; my /= len; }
  if (P.prone || P.aiming || P.reloading > 0 || my < 0) P.sprint = false;
  let sp = P.prone ? 1.0 : P.sprint ? 6.0 : 3.3;
  if (P.reloading > 0) sp *= 0.45;
  if (P.aiming) sp *= 0.55;
  if (!P.armor) sp *= 1.2;
  if (P.hp === 1) sp *= 0.85;
  const fx_ = -Math.sin(P.yaw), fz = -Math.cos(P.yaw), rx = Math.cos(P.yaw), rz = -Math.sin(P.yaw);
  const ox = P.pos.x, oz = P.pos.z;
  P.pos.x += (fx_ * my + rx * mx) * sp * dt;
  P.pos.z += (fz * my + rz * mx) * sp * dt;
  // 柵には切れ目からしか通れない
  if (Math.abs(P.pos.x) < FENCE_X + 0.5 && !GAPS.some(g => Math.abs(P.pos.x - g) < 1.1)) {
    if ((oz > FENCE_Z + 0.35 && P.pos.z <= FENCE_Z + 0.35) || (oz < FENCE_Z - 0.35 && P.pos.z >= FENCE_Z - 0.35)) P.pos.z = oz;
  }
  P.pos.x = clamp(P.pos.x, -BOUND.x, BOUND.x);
  P.pos.z = clamp(P.pos.z, BOUND.zMin, BOUND.zMax);
  P.pos.y = H(P.pos.x, P.pos.z);
  const moved = Math.hypot(P.pos.x - ox, P.pos.z - oz);
  if (moved > 0.001) {
    const prev = P.stepPh;
    P.stepPh += moved * (P.sprint ? 1.9 : 2.3);
    if (Math.floor(prev / Math.PI) !== Math.floor(P.stepPh / Math.PI)) A.step(P.prone ? 0.03 : P.sprint ? 0.09 : 0.06);
  }
  A.setExertion(P.sprint ? 1 : 0);
  P.eye = lerp(P.eye, P.prone ? 0.42 : 1.6, Math.min(1, dt * 6));
  // 武器
  P.atkCD -= dt;
  if (P.pendingShot > 0) { P.pendingShot -= dt; if (P.pendingShot <= 0) fireGun(); }
  if (P.reloading > 0) { P.reloading -= dt; if (P.reloading <= 0) { P.reloading = 0; P.loaded = true; updateHud(); } }
  if (P.attackT > 0) {
    const tot = P.weapon === 1 ? 0.38 : 0.3;
    P.attackT -= dt;
    if (!P.attackHit && tot - P.attackT > tot * 0.35) { P.attackHit = true; resolveMelee(); }
  }
  P.guarding = P.aiming && P.weapon !== 0 && P.attackT <= 0;
  // 倒れた味方から早合を拾う
  for (const u of corpses) {
    if (u.hayago && u.pos.distanceTo(P.pos) < 1.8) { u.hayago = false; P.hayago += 2; A.ramrod(); updateHud(); }
  }
  P.recoil = Math.max(0, P.recoil - dt * 0.8);
  P.hurtFlash = Math.max(0, P.hurtFlash - dt * 1.2);
  P.pitch = clamp(P.pitch, -1.35, 1.35);
}

function updateCamera(dt, time) {
  const moving = P.alive && (Math.abs(move.x) + Math.abs(move.y) > 0.05 || ['KeyW', 'KeyA', 'KeyS', 'KeyD'].some(k => keys.has(k)));
  const bobA = moving ? (P.sprint ? 0.07 : 0.035) * (P.prone ? 0.3 : 1) : 0;
  const bob = Math.sin(P.stepPh * 2) * bobA;
  const sway = Math.sin(P.stepPh) * bobA * 0.6;
  let eyeY = P.pos.y + P.eye + bob;
  let roll = 0;
  if (!P.alive) {
    P.fallT = Math.min(1, P.fallT + dt * 0.8);
    const k = 1 - Math.pow(1 - P.fallT, 3);
    eyeY = lerp(P.pos.y + P.eye, P.pos.y + 0.25, k);
    roll = k * 1.25;
  }
  camera.position.set(P.pos.x + Math.cos(P.yaw) * sway, eyeY, P.pos.z - Math.sin(P.yaw) * sway);
  const breathe = Math.sin(time * 1.3) * (P.aiming ? 0.0015 : 0.004) * (P.hp === 1 ? 3 : 1);
  camera.rotation.set(P.pitch + breathe + P.recoil * 0.3, P.yaw, roll);
  const fov = P.aiming && P.weapon === 0 ? 46 : 72;
  camera.fov = lerp(camera.fov, fov, Math.min(1, dt * 8));
  camera.updateProjectionMatrix();
  // 手もとの武器の位置
  const aimK = P.aiming ? 1 : 0;
  view.userData.aim = lerp(view.userData.aim || 0, aimK, Math.min(1, dt * 10));
  const ak = view.userData.aim;
  view.visible = P.alive;
  if (P.weapon === 0) {
    const rel = P.reloading > 0 ? Math.sin(Math.min(1, (P.reloadLen - P.reloading) / 0.5) * Math.PI / 2) * Math.min(1, P.reloading / 0.5) : 0;
    gunVM.position.set(lerp(0.2, 0, ak), lerp(-0.2, -0.083, ak) - rel * 0.12 + bob * 0.3, lerp(-0.38, -0.3, ak) + P.recoil * 0.4);
    gunVM.rotation.set(rel * 1.1 + P.recoil * 0.8, lerp(0.06, 0, ak), lerp(0.05, 0, ak) - rel * 0.3);
    rodVM.visible = P.reloading > 0 && P.reloading < P.reloadLen - 0.8 && P.reloading > 1.0;
    if (rodVM.visible) { rodVM.rotation.x = Math.PI / 2; rodVM.position.set(0.0, 0.08, -0.9 + Math.abs(Math.sin(time * 5)) * 0.25); }
    matchGlow.material.opacity = 0.7 + Math.sin(time * 9) * 0.3;
  } else if (P.weapon === 1) {
    const tot = 0.38, k = P.attackT > 0 ? Math.sin((tot - P.attackT) / tot * Math.PI) : 0;
    spearVM.position.set(lerp(0.24, 0.12, ak) - k * 0.1, lerp(-0.3, -0.18, ak) + bob * 0.3, lerp(-0.1, -0.2, ak) - k * 0.75);
    spearVM.rotation.set(lerp(0.12, 0.05, ak), lerp(0.1, 0.05, ak), lerp(0.25, 0.6, ak));
  } else {
    const tot = 0.3, k = P.attackT > 0 ? (tot - P.attackT) / tot : 0;
    const sw = k > 0 ? Math.sin(k * Math.PI) : 0;
    swordVM.position.set(lerp(0.26, 0.05, ak) - sw * 0.35, lerp(-0.22, -0.12, ak) + bob * 0.3 + sw * 0.06, lerp(-0.25, -0.35, ak) - sw * 0.2);
    swordVM.rotation.set(lerp(0.6, 0.25, ak) - sw * 0.6, lerp(0.15, -0.1, ak) + sw * 1.2, lerp(-0.5, 1.2, ak) + (k > 0 ? lerp(0.8, -1.4, k) : 0));
  }
  // 影は自分のまわりだけ
  sun.position.set(P.pos.x - 40, 55, P.pos.z - 75);
  sun.target.position.set(P.pos.x, 0, P.pos.z - 10);
  // 傷
  const v = P.alive ? Math.max(P.hurtFlash, P.hp === 1 ? 0.5 + Math.sin(time * 4.6) * 0.08 : 0) : Math.min(1, 0.6 + P.fallT * 0.4);
  $('vig').style.opacity = v.toFixed(3);
}

function updateBanners(time) {
  for (const b of banners) {
    const p = b.geo.attributes.position, base = b.base;
    for (let i = 0; i < p.count; i++) {
      const x = base[i * 3], y = base[i * 3 + 1];
      p.setZ(i, Math.sin(time * 2.2 + b.ph + x * 3 + y * 0.6) * 0.12 * (x / 0.85));
    }
    p.needsUpdate = true;
  }
}

// 遠くの戦（宇喜多・小西の陣などでの音）
function ambience(dt) {
  ambT -= dt;
  if (ambT > 0) return;
  const k = actT / ACT_LEN;
  ambT = rand(2.5, 7) * (1 - k * 0.4);
  const r = Math.random();
  const pan = rand(-1, 1);
  if (r < 0.55) A.volley(rand(240, 520), pan, Math.floor(rand(4, 12)));
  else if (r < 0.75) A.gunshot(rand(200, 450), pan);
  else if (r < 0.9) A.shout(rand(220, 420), pan, rand(0.5, 1));
  else A.drum(rand(200, 380), pan, 6);
}

// ------------------------------------------------------------------ 幕の進行
function showCard(l1, l2, hold) {
  $('c1').textContent = l1; $('c2').textContent = l2;
  $('card').classList.remove('hide');
  setTimeout(() => $('c1').classList.add('on'), 300);
  setTimeout(() => $('c2').classList.add('on'), 1300);
  setTimeout(() => { $('c1').classList.remove('on'); $('c2').classList.remove('on'); }, hold * 1000);
}
function startAct() {
  A.initAudio();
  hideAll();
  if (isTouch) {
    const el = document.documentElement;
    try { const p = el.requestFullscreen && el.requestFullscreen({ navigationUI: 'hide' }); if (p && p.then) p.then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {})).catch(() => {}); } catch (e) {}
  } else lockPointer();
  resetAct();
  document.body.classList.add('playing');
  phase = 'intro'; introT = 0;
  $('fade').style.transition = 'none'; $('fade').style.opacity = 1;
  requestAnimationFrame(() => { $('fade').style.transition = 'opacity 3s'; setTimeout(() => $('fade').style.opacity = 0, 2400); });
  showCard(t('date1'), t('date2'), 5.2);
  setTimeout(() => A.conch(90, -0.3), 1500);
}
function beginPlay() {
  phase = 'play';
  $('hud').classList.remove('hide');
  if (isTouch) $('touch').classList.remove('hide');
  const h = $('hint');
  h.textContent = isTouch ? t('hintTouch') : t('hintPC');
  h.classList.remove('hide'); h.style.opacity = 1;
  setTimeout(() => h.style.opacity = 0, 9000);
}
function hideAll() {
  ['title', 'death', 'end', 'pause', 'hud', 'touch', 'hint'].forEach(id => $(id).classList.add('hide'));
}
function finishAct() {
  phase = 'end';
  document.body.classList.remove('playing');
  if (document.pointerLockElement) document.exitPointerLock();
  $('fade').style.transition = 'opacity 2.5s'; $('fade').style.opacity = 0.85;
  setTimeout(() => { hideAll(); $('end').classList.remove('hide'); $('fade').style.opacity = 0; }, 2600);
  try { localStorage.setItem('sekigahara.act1', '1'); } catch (e) {}
}
function showDeath() {
  phase = 'dead';
  hideAll();
  const n = deadAllies * 12 + 1 + Math.floor(Math.random() * 11);
  $('deathSub').textContent = t('deadSub', n);
  $('death').classList.remove('hide');
  renderer.domElement.style.filter = 'saturate(.4)';
}
function toTitle() {
  hideAll();
  document.body.classList.remove('playing');
  resetAct();
  phase = 'title';
  $('title').classList.remove('hide');
}
function setPaused(on) {
  if (on && phase !== 'play') return;
  paused = on;
  $('pause').classList.toggle('hide', !on);
  A.suspend(on);
}

// ------------------------------------------------------------------ 入力（PC）
function lockPointer() {
  try { const p = renderer.domElement.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
}
document.addEventListener('pointerlockchange', () => {
  if (document.pointerLockElement) { wasLocked = true; dragging = false; return; }
  if (wasLocked && phase === 'play' && !isTouch) setPaused(true);
  wasLocked = false;
});
let dragging = false, wasLocked = false;
document.addEventListener('mousemove', e => {
  if (isTouch || phase !== 'play' || paused) return;
  if (!document.pointerLockElement && !dragging) return;
  const s = P.aiming ? 0.0012 : 0.0022;
  P.yaw -= e.movementX * s; P.pitch -= e.movementY * s;
});
renderer.domElement.addEventListener('mousedown', e => {
  if (isTouch || phase !== 'play' || paused) return;
  if (!document.pointerLockElement) { dragging = true; lockPointer(); }
  if (e.button === 0) attack();
  if (e.button === 2) P.aiming = true;
});
addEventListener('mouseup', e => { if (e.button === 2) P.aiming = false; if (e.button === 0 || e.buttons === 0) dragging = false; });
addEventListener('contextmenu', e => e.preventDefault());
addEventListener('wheel', e => { if (phase === 'play' && !paused) swapWeapon((P.weapon + (e.deltaY > 0 ? 1 : 2)) % 3); }, { passive: true });
addEventListener('keydown', e => {
  keys.add(e.code);
  if (phase !== 'play' || paused) return;
  if (e.code === 'Digit1') swapWeapon(0);
  if (e.code === 'Digit2') swapWeapon(1);
  if (e.code === 'Digit3') swapWeapon(2);
  if (e.code === 'KeyR') startReload();
  if (e.code === 'ControlLeft' || e.code === 'KeyC') setProne(!P.prone);
  if (e.code === 'KeyE') dropArmor();
  if (e.code === 'Space') e.preventDefault();
});
addEventListener('keyup', e => keys.delete(e.code));
addEventListener('blur', () => { keys.clear(); P.aiming = false; });

// ------------------------------------------------------------------ 入力（スマホ・横画面）
const touches = new Map();
const stick = $('stick'), knob = $('knob');
function onTouchStart(e) {
  if (phase !== 'play' || paused) return;
  for (const tc of e.changedTouches) {
    if (tc.target.closest && tc.target.closest('button')) continue;
    const left = tc.clientX < innerWidth * 0.42;
    const info = { id: tc.identifier, left, x0: tc.clientX, y0: tc.clientY, x: tc.clientX, y: tc.clientY, t0: performance.now(), moved: 0, aim: false };
    touches.set(tc.identifier, info);
    if (left) { stick.style.display = 'block'; stick.style.left = tc.clientX + 'px'; stick.style.top = tc.clientY + 'px'; knob.style.transform = ''; }
    else {
      // 構えている間の二本目の指は「撃つ」
      if ([...touches.values()].some(o => o !== info && !o.left && o.aim)) { info.fireOnly = true; attack(); }
    }
  }
  e.preventDefault();
}
function onTouchMove(e) {
  for (const tc of e.changedTouches) {
    const info = touches.get(tc.identifier); if (!info) continue;
    const dx = tc.clientX - info.x, dy = tc.clientY - info.y;
    info.x = tc.clientX; info.y = tc.clientY;
    info.moved += Math.abs(dx) + Math.abs(dy);
    if (info.left) {
      const ox = clamp((tc.clientX - info.x0) / 50, -1, 1), oy = clamp((tc.clientY - info.y0) / 50, -1, 1);
      move.x = ox; move.y = -oy;
      knob.style.transform = `translate(${ox * 36}px,${oy * 36}px)`;
    } else if (!info.fireOnly) {
      const s = (P.aiming ? 0.0028 : 0.0055) * (900 / Math.max(innerWidth, 600));
      P.yaw -= dx * s; P.pitch -= dy * s;
    }
  }
  e.preventDefault();
}
function onTouchEnd(e) {
  for (const tc of e.changedTouches) {
    const info = touches.get(tc.identifier); if (!info) continue;
    touches.delete(tc.identifier);
    if (info.left) { move.x = 0; move.y = 0; stick.style.display = 'none'; }
    else if (!info.fireOnly) {
      const dt = performance.now() - info.t0;
      if (info.aim) { P.aiming = false; }
      else if (dt < 260 && info.moved < 14) attack();
    }
  }
}
addEventListener('touchstart', onTouchStart, { passive: false });
addEventListener('touchmove', onTouchMove, { passive: false });
addEventListener('touchend', onTouchEnd);
addEventListener('touchcancel', onTouchEnd);
function touchHoldCheck() {
  const now = performance.now();
  for (const info of touches.values()) {
    if (!info.left && !info.fireOnly && !info.aim && now - info.t0 > 300 && info.moved < 22) { info.aim = true; P.aiming = true; }
  }
}
let swapHold = 0;
$('bProne').addEventListener('touchstart', e => { e.preventDefault(); if (phase === 'play') setProne(!P.prone); }, { passive: false });
$('bSwap').addEventListener('touchstart', e => { e.preventDefault(); swapHold = performance.now(); }, { passive: false });
$('bSwap').addEventListener('touchend', e => { e.preventDefault(); if (phase !== 'play') return; if (performance.now() - swapHold > 650) dropArmor(); else swapWeapon(); }, { passive: false });
$('bPause').addEventListener('touchstart', e => { e.preventDefault(); setPaused(true); }, { passive: false });
$('bPause').addEventListener('click', () => setPaused(true));

// ------------------------------------------------------------------ ボタン
$('bStart').addEventListener('click', startAct);
$('bLang').addEventListener('click', () => { setLang(getLang() === 'ja' ? 'en' : 'ja'); updateHud(); });
$('bLang2').addEventListener('click', () => { setLang(getLang() === 'ja' ? 'en' : 'ja'); updateHud(); });
$('bResume').addEventListener('click', () => { setPaused(false); if (!isTouch) lockPointer(); });
$('bRetryP').addEventListener('click', () => { setPaused(false); startAct(); });
$('bRetry').addEventListener('click', startAct);
$('bRetryE').addEventListener('click', startAct);
$('bTitle').addEventListener('click', toTitle);

// 縦画面のときは横にしてもらう
function checkOrientation() {
  const portrait = isTouch && innerHeight > innerWidth;
  $('rotate').classList.toggle('hide', !portrait);
  if (portrait && phase === 'play') setPaused(true);
}
addEventListener('resize', () => {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  checkOrientation();
});
document.addEventListener('visibilitychange', () => { if (document.hidden && phase === 'play') setPaused(true); });

// ------------------------------------------------------------------ 起動
buildTerrain();
scatterTrees();
buildCamp();
buildMountains();
setLang(getLang());
resetAct();
checkOrientation();
$('fade').style.opacity = 0;

let time = 0, lastTs = -1;
function frame(ts) {
  requestAnimationFrame(frame);
  const dt = lastTs < 0 ? 0.016 : clamp((ts - lastTs) / 1000, 0, 0.05);
  lastTs = ts;
  if (paused) { renderer.render(scene, camera); return; }
  time += dt;
  updateBanners(time);
  updateFx(dt);
  if (phase === 'title') {
    titleT += dt;
    const a = titleT * 0.06;
    const cx = Math.sin(a) * 7;
    camera.position.set(cx, H(cx, 9) + 2.4, 9);
    camera.rotation.set(-0.07, Math.sin(a) * 0.22, 0);
    camera.fov = 60; camera.updateProjectionMatrix();
    view.visible = false;
    renderer.render(scene, camera);
    return;
  }
  if (phase === 'intro') {
    introT += dt;
    updateUnits(dt * 0.5);
    updateCamera(dt, time);
    if (introT > 5.6) beginPlay();
  } else if (phase === 'play') {
    actT += dt;
    touchHoldCheck();
    while (evIdx < timeline.length && actT >= timeline[evIdx][0]) { timeline[evIdx][1](); evIdx++; }
    scene.fog.density = lerp(0.028, 0.018, clamp(actT / ACT_LEN, 0, 1));
    ambience(dt);
    updatePlayer(dt);
    updateUnits(dt);
    updateCamera(dt, time);
    if (actT >= ACT_LEN) finishAct();
  } else if (phase === 'dying') {
    updateUnits(dt);
    updateCamera(dt, time);
    if (P.fallT >= 1 && !P.deathShown) { P.deathShown = true; setTimeout(showDeath, 900); }
  } else {
    updateUnits(dt * 0.3);
    updateCamera(dt, time);
  }
  renderer.render(scene, camera);
}
requestAnimationFrame(frame);
if (DEBUG) window.__game = { get phase() { return phase; }, get actT() { return actT; }, get deadAllies() { return deadAllies; }, get alive() { return units.filter(u => u.alive).length; }, get paused() { return paused; }, P };
