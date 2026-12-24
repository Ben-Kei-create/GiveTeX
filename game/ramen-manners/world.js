// The world: a late-night ramen shop alone in the rice fields beside a national road in Gunma, its gravel lot,
// the lonely グンマー sign out in the field, and inside: the counter, the kitchen behind a noren, the rules on the wall,
// a shelf of one-eyed daruma, the regulars, the okami and the master's arms. Everything is plain mesh data
// (positions, normals, colours) so the WebGL renderer and the Node software renderer can both draw it.
import { Geo, texQuad } from './geo.js?v=6';
import { compose, mul, rgb, rng } from './math.js?v=6';
import * as T from './tex.js?v=6';

// --------------------------------------------------------------- scene nodes
export class Node {
  constructor(geo, o = {}) {
    this.data = geo ? (geo.data ? geo.data() : geo) : null;
    this.local = { x: 0, y: 0, z: 0, ry: 0, rx: 0, rz: 0, sx: 1, sy: 1, sz: 1 };
    this.m = new Float32Array(16); this.lm = new Float32Array(16);
    this.visible = true; this.parent = null; this.show = true;
    Object.assign(this, o);
  }
  at(x, y, z, ry = 0, rx = 0, rz = 0) { Object.assign(this.local, { x, y, z, ry, rx, rz }); return this; }
  scl(sx, sy = sx, sz = sx) { Object.assign(this.local, { sx, sy, sz }); return this; }
  update() {
    const l = this.local;
    compose(l.x, l.y, l.z, l.ry, l.rx, l.rz, l.sx, l.sy, l.sz, this.lm);
    if (this.parent) mul(this.parent.m, this.lm, this.m); else this.m.set(this.lm);
    this.visible = this.show && (!this.parent || this.parent.visible);
  }
  get pos() { return [this.m[12], this.m[13], this.m[14]]; }
}

// a lathe: profile [[r, y], ...] turned around y with n sides, flat shaded
function lathe(g, profile, n, col, cx = 0, cy = 0, cz = 0, inner = false) {
  for (let i = 0; i < n; i++) {
    const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2;
    for (let k = 0; k < profile.length - 1; k++) {
      const [r0, y0] = profile[k], [r1, y1] = profile[k + 1];
      const p = (r, y, a) => [cx + Math.cos(a) * r, cy + y, cz - Math.sin(a) * r];
      const c = typeof col === 'function' ? col(k, i) : col;
      if (!inner) g.quad(p(r0, y0, a0), p(r0, y0, a1), p(r1, y1, a1), p(r1, y1, a0), c);
      else g.quad(p(r0, y0, a1), p(r0, y0, a0), p(r1, y1, a0), p(r1, y1, a1), c);
    }
  }
  return g;
}

export const SEATS = Array.from({ length: 9 }, (_, i) => [-3.5 + i * 0.95, 0.05]); // x, z of each stool on the long side
export const SEAT_EYE = 1.2;
// the secret shop under the グンマー sign is built out of sight, far from everything; the game takes you there
export const SECRET = { x: 70, z: -40 };

export function buildWorld(opt = {}) {
  const R = rng(opt.seed || 11);
  const W = { nodes: [], lights: [], pts: {}, tex: {}, refs: {} };
  const add = (geo, o = {}) => { const n = new Node(geo, o); W.nodes.push(n); return n; };
  const child = (parent, geo, o = {}) => { const n = add(geo, o); n.parent = parent; return n; };
  const light = (x, y, z, col, i, r, o = {}) => { const l = { p: [x, y, z], c: rgb(col), i, r, on: true, ...o }; W.lights.push(l); return l; };
  const texNode = (cv, w, h, o = {}) => add(texQuad(w, h), { texCanvas: cv, ...o });
  W.add = add; W.child = child; W.light = light;

  // ------------------------------------------------------------- ground, fields, mountains
  {
    const g = new Geo();
    g.box(0, -0.05, 0, 420, 0.1, 420, 0x1e1a14);
    // rice paddies in winter: stubble rows and the ridges between them
    for (let px = -8; px < 8; px++) for (let pz = -7; pz < 8; pz++) {
      const cx = px * 24 + 12, cz = pz * 18 + 9;
      if (cx > -30 && cx < 30 && cz > -16 && cz < 42) continue; // lot, shop, road
      if (cz > 26 && cz < 40) continue; // road band
      const soil = R() > 0.5 ? 0x2a2218 : 0x261f16;
      g.box(cx, 0.01, cz, 22.6, 0.04, 16.6, soil, 0, 0.1, R);
      for (let r = 0; r < 9; r++) g.box(cx, 0.08, cz - 7 + r * 1.75, 21, 0.1, 0.18, R() > 0.3 ? 0x6a5a30 : 0x5a4a28, 0, 0.25, R);
      g.box(cx, 0.1, cz + 8.6, 23.5, 0.2, 0.7, 0x2e2a1a); g.box(cx + 11.8, 0.1, cz, 0.7, 0.2, 17.5, 0x2e2a1a);
    }
    // a few bare trees and a farm shed far off
    for (let i = 0; i < 18; i++) {
      const x = (R() - 0.5) * 360, z = -60 - R() * 120;
      if (Math.abs(x) < 20) continue;
      g.cyl(x, 2, z, 0.18, 4, 0x1a140e, 6); g.shape('sphere6', x, 4.6, z, 2.2, 1.8, 2.2, 0x14120c);
    }
    g.box(-70, 2, -40, 10, 4, 7, 0x2a2e30); g.shape('wedge', -70, 4.6, -40, 10.4, 1.2, 7.4, 0x3a2420, Math.PI / 2);
    W.refs.ground = add(g);
    const m = new Geo();
    // 赤城山: a wide mountain with several soft peaks, far to the north behind the shop
    const peaks = [[-90, 34, 70], [-40, 46, 62], [0, 56, 60], [30, 50, 52], [70, 38, 64], [120, 28, 70], [-140, 24, 60]];
    for (const [x, h, r] of peaks) m.shape('cone9', x, h / 2 - 1, -190, r, h, r * 0.55, 0x0c1220);
    m.box(0, 6, -200, 420, 14, 10, 0x0c1220);
    W.refs.mountains = add(m);
  }

  // ------------------------------------------------------------- the national road
  {
    const g = new Geo();
    g.box(0, 0.02, 33, 420, 0.06, 9, 0x2a2a2e);
    for (let x = -210; x < 210; x += 8) g.box(x, 0.06, 33, 4, 0.02, 0.18, 0xd8d8c8);
    g.box(0, 0.06, 28.8, 420, 0.02, 0.16, 0xd8d8c8); g.box(0, 0.06, 37.2, 420, 0.02, 0.16, 0xd8d8c8);
    // guardrail on the far side, posts and lamps
    g.box(0, 0.75, 38.2, 420, 0.3, 0.08, 0x8a9094);
    for (let x = -210; x < 210; x += 4) g.box(x, 0.4, 38.25, 0.12, 0.8, 0.12, 0x6a7074);
    for (let x = -180; x <= 180; x += 45) { g.box(x, 4, 38.6, 0.18, 8, 0.18, 0x5a6064); g.box(x, 7.9, 37.6, 0.15, 0.15, 2.2, 0x5a6064); }
    W.refs.road = add(g);
    const lamps = new Geo();
    for (let x = -180; x <= 180; x += 45) lamps.box(x, 7.82, 36.6, 0.5, 0.12, 0.8, 0xfff0c0);
    add(lamps, { emis: 1 });
    // a truck that passes now and then
    const t = new Geo();
    t.box(0, 1.9, 0, 2.4, 2.6, 8, 0xd8d8d8); t.box(0, 1.5, -5, 2.4, 2.2, 2.2, 0x2a5a8a); t.box(0, 1.9, -6.0, 2.2, 1.0, 0.1, 0x101820);
    for (const z of [-4.8, 1.5, 3.2]) for (const x of [-1.1, 1.1]) t.cyl(x, 0.5, z, 0.5, 0.4, 0x141414, 8, [0, 0, Math.PI / 2]);
    W.refs.truck = add(t).at(-300, 0, 34.5, Math.PI / 2);
    const tl = new Geo(); tl.box(-0.8, 1.2, -6.1, 0.4, 0.25, 0.05, 0xfffbe0); tl.box(0.8, 1.2, -6.1, 0.4, 0.25, 0.05, 0xfffbe0);
    tl.box(-1.0, 1.0, 4.05, 0.3, 0.3, 0.05, 0xff2010); tl.box(1.0, 1.0, 4.05, 0.3, 0.3, 0.05, 0xff2010);
    child(W.refs.truck, tl, { emis: 1 });
    W.refs.truckLight = light(-300, 1.5, 34.5, 0xfff0d0, 0, 20);
  }

  // ------------------------------------------------------------- utility poles and sagging wires along the road, weeds, far-off houses
  {
    const g = new Geo();
    const poles = []; for (let x = -60; x <= 60; x += 30) poles.push(x + 7);
    for (const x of poles) {
      g.cyl(x, 4.5, 26.4, 0.13, 9, 0x8a8a82, 8);
      g.box(x, 8.4, 26.4, 1.6, 0.1, 0.1, 0x6a6a64); g.box(x, 7.7, 26.4, 1.1, 0.08, 0.08, 0x6a6a64);
      g.cyl(x + 0.35, 6.6, 26.6, 0.18, 0.5, 0x5a5e5a, 8);                    // transformer
      g.box(x, 2.2, 26.52, 0.3, 0.5, 0.02, 0xe8e0c8);                          // a pole tag
    }
    // wires: each span is a row of short segments hanging lower in the middle
    const span = (x0, x1, y, z) => { const n = 12; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, sag = (t) => -Math.sin(t * Math.PI) * 0.55;
      const xa = x0 + (x1 - x0) * a, xb = x0 + (x1 - x0) * b, ya = y + sag(a), yb = y + sag(b), len = Math.hypot(xb - xa, yb - ya);
      g.box((xa + xb) / 2, (ya + yb) / 2, z, len, 0.018, 0.018, 0x141414, [0, 0, Math.atan2(yb - ya, xb - xa)]); } };
    for (let i = 0; i < poles.length - 1; i++) for (const [dy, dz] of [[8.4, -0.7], [8.4, 0], [8.4, 0.7], [7.7, -0.45], [7.7, 0.45]]) span(poles[i], poles[i + 1], dy + 0.05, 26.4 + dz);
    // weeds along the lot edges and round the poles
    for (let i = 0; i < 160; i++) {
      const edge = R(), x = edge < 0.5 ? -14 + R() * 36 : (R() > 0.5 ? -14.2 : 14.2 + R() * 6), z = edge < 0.5 ? 25.6 + R() * 0.9 : 3.5 + R() * 22;
      const h = 0.12 + R() * 0.35; g.box(x, h / 2, z, 0.04 + R() * 0.05, h, 0.04, R() > 0.3 ? 0x5a5a2a : 0x7a6a3a, [R() * 0.4, R() * 3, R() * 0.4]);
    }
    // concrete gutter between the lot and the sidewalk
    g.box(4, 0.04, 26.0, 36, 0.06, 0.4, 0x5a5a56);
    W.refs.poles = add(g);
    // houses far across the fields: a few lit windows
    const hw = new Geo();
    for (let i = 0; i < 9; i++) { const x = -120 + R() * 240, z = -60 - R() * 80; hw.box(x, 1.6 + R() * 2, z, 0.9 + R() * 0.8, 0.6, 0.1, R() > 0.4 ? 0xffd890 : 0xd8e8ff); }
    add(hw, { emis: 1 });
    const hs = new Geo();
    for (let i = 0; i < 9; i++) { const x = -120 + (i * 27.7) % 240, z = -64 - (i * 13) % 80; hs.box(x, 2.2, z, 7, 4.4, 6, 0x15161c); hs.box(x, 5.0, z, 7.6, 1.4, 6.6, 0x101116, [0, 0, 0]); }
    add(hs);
  }

  // ------------------------------------------------------------- the gravel lot
  {
    const g = new Geo();
    for (let x = -14; x < 14; x += 2) for (let z = 3.5; z < 26; z += 2) g.box(x + 1, 0.02, z + 1, 2, 0.05, 2, R() > 0.5 ? 0x4a463e : 0x433f38, 0, 0.12, R);
    // the entrance from the road and the sidewalk edge
    g.box(0, 0.03, 27.2, 30, 0.06, 2.4, 0x3a3a3c);
    // parking spaces: white lines along x, car stops near the shop
    for (let i = 0; i < 9; i++) { if (i === 5 || i === 6) continue; const x = -10.5 + i * 2.5; g.box(x, 0.07, 9.2, 0.12, 0.02, 5.6, 0xe8e8e0); }
    g.box(0.5, 0.07, 6.45, 22.5, 0.02, 0.12, 0xe8e8e0);
    for (let i = 0; i < 8; i++) { if (i === 5) continue; const x = -9.25 + i * 2.5; g.box(x, 0.08, 7.0, 1.4, 0.14, 0.24, 0x8a8a84); }
    // footprints painted along the wall, where people line up
    for (let i = 0; i < 4; i++) { const x = -2.2 + i * 1.0; g.box(x - 0.1, 0.07, 3.85, 0.12, 0.02, 0.28, 0xd8c040, 0.2); g.box(x + 0.12, 0.07, 3.9, 0.12, 0.02, 0.28, 0xd8c040, -0.2); }
    // a sodium light on a pole
    g.box(-12.5, 3.6, 14, 0.2, 7.2, 0.2, 0x4a4e52); g.box(-12, 7.1, 14, 1.2, 0.12, 0.2, 0x4a4e52);
    W.refs.lot = add(g);
    // your space: its two lines and the car stop move in the second bowl
    const sp = new Geo(); sp.box(-1.25, 0.075, 2.2, 0.12, 0.02, 5.6, 0xf0f0e8); sp.box(1.25, 0.075, 2.2, 0.12, 0.02, 5.6, 0xf0f0e8); sp.box(0, 0.08, 0, 1.4, 0.14, 0.24, 0x9a9a94);
    W.refs.spot = add(sp).at(3.25, 0, 7.0);
    const lampHead = new Geo(); lampHead.box(-11.5, 7.0, 14, 0.7, 0.14, 0.4, 0xffb060);
    add(lampHead, { emis: 1 });
    W.refs.sodium = light(-11.3, 6.6, 14, 0xffa040, 9, 30);
    // the parked trucks of the regulars
    const tr = new Geo();
    const truck = (x, z, col) => {
      tr.box(x, 1.8, z - 1.0, 2.3, 2.5, 6.2, 0xcfcfc8); tr.box(x, 1.5, z + 3.0, 2.3, 2.2, 2.0, col);
      tr.box(x, 1.95, z + 4.02, 2.1, 0.9, 0.06, 0x0a1018);
      for (const zz of [z - 3, z - 1.4, z + 3.2]) for (const xx of [x - 1.1, x + 1.1]) tr.cyl(xx, 0.5, zz, 0.5, 0.36, 0x141414, 8, [0, 0, Math.PI / 2]);
    };
    truck(-9.3, 12.5, 0x3a6a3a); truck(-6.8, 12.8, 0x8a2a20);
    W.refs.trucks = add(tr);
  }

  // ------------------------------------------------------------- the lonely グンマー sign out in the field
  {
    const g = new Geo();
    g.box(-2.6, 2.2, 0, 0.22, 4.4, 0.22, 0x5a4a3a); g.box(2.6, 2.2, 0, 0.22, 4.4, 0.22, 0x5a4a3a);
    g.box(0, 3.3, -0.08, 6.4, 3.3, 0.12, 0x3a3a34);
    g.box(0, 5.15, 0.45, 0.1, 0.1, 0.9, 0x3a3a34);
    const sign = add(g).at(19, 0, 14.5, -0.55);
    W.refs.gunma = sign;
    const face = child(sign, texQuad(6.1, 3.0), { texCanvas: T.gunmaSign(0) }).at(0, 3.3, 0.0);
    W.refs.gunmaFace = face;
    const lamp = new Geo(); lamp.box(0, 5.05, 0.9, 0.5, 0.12, 0.3, 0xf0f4ff);
    child(sign, lamp, { emis: 1 });
    W.refs.gunmaLight = light(19 + 0.9 * Math.sin(-0.55), 5.0, 14.5 + 0.9 * Math.cos(-0.55), 0xd8e4ff, 2.6, 7);
  }

  // ------------------------------------------------------------- under the sign: a hatch with steps going down, a small red lantern
  {
    const sign = W.refs.gunma;
    const g = new Geo();
    g.box(0, 0.12, 0.95, 1.3, 0.24, 0.08, 0x6a6a64); g.box(0, 0.12, 2.05, 1.3, 0.24, 0.08, 0x6a6a64);   // concrete curb around the opening
    g.box(-0.62, 0.12, 1.5, 0.08, 0.24, 1.18, 0x6a6a64); g.box(0.62, 0.12, 1.5, 0.08, 0.24, 1.18, 0x6a6a64);
    g.box(0, 0.03, 1.5, 1.16, 0.02, 1.02, 0x050404);                                                      // the dark stairwell
    for (let i = 0; i < 3; i++) g.box(0, 0.045, 1.2 + i * 0.3, 1.1, 0.012, 0.06, 0x3a3834);             // the first steps catching light
    g.box(0.78, 0.7, 2.1, 0.04, 1.4, 0.04, 0x3a2a1a);                                                    // lantern pole
    for (let i = 0; i < 10; i++) { const a = R() * Math.PI * 2, d = 1.2 + R() * 1.4; g.box(Math.cos(a) * d, 0.12, 1.5 + Math.sin(a) * d, 0.05, 0.25 + R() * 0.3, 0.05, 0x4a5a2a, R() * 3); } // dry weeds
    child(sign, g);
    const lan = new Geo(); lan.cyl(0, 0, 0, 0.13, 0.26, 0xc81a10, 10); lan.box(0, 0.15, 0, 0.14, 0.03, 0.14, 0x1a1a1a); lan.box(0, -0.15, 0, 0.14, 0.03, 0.14, 0x1a1a1a);
    W.refs.hatchLantern = child(sign, lan, { emis: 0.85 }).at(0.78, 1.35, 2.1);
    W.refs.hatchPlate = child(sign, texQuad(0.24, 0.3), { texCanvas: T.notice('ひみつ', 77, '#f6e8c8'), twoSide: true }).at(0.78, 0.95, 2.13);
    W.refs.hatch = child(sign, null).at(0, 0.35, 1.5);
    W.refs.hatchLight = light(0, 1.3, 0, 0xff3020, 1.1, 3.2);
  }

  // ------------------------------------------------------------- the shop, outside
  const WALL = 0xa8b0a0, TRIM = 0x6a7468;
  {
    const g = new Geo();
    const H = 3.2;
    // walls as thick boxes so they read from both sides. front wall has a door gap (x -4.6..-3.0) and a window gap (x -2.4..4.6, y 0.9..2.25)
    g.box(-5.55, H / 2, 3.0, 1.9, H, 0.16, WALL);          // left of the door
    g.box(-2.7, H / 2, 3.0, 0.6, H, 0.16, WALL);           // between door and window
    g.box(-3.8, 2.85, 3.0, 1.6, 0.7, 0.16, WALL);          // above the door
    g.box(1.1, 0.45, 3.0, 7.0, 0.9, 0.16, WALL);           // under the window
    g.box(1.1, 2.72, 3.0, 7.0, 0.95, 0.16, WALL);          // above the window
    g.box(5.55, H / 2, 3.0, 1.9, H, 0.16, WALL);           // right of the window
    g.box(0, H / 2, -5.0, 13.1, H, 0.16, WALL);            // back
    g.box(-6.5, H / 2, -1, 0.16, H, 8.1, WALL); g.box(6.5, H / 2, -1, 0.16, H, 8.1, WALL);
    // siding lines outside
    for (let y = 0.4; y < H; y += 0.4) { g.box(0, y, 3.09, 13.0, 0.03, 0.02, TRIM); g.box(-6.59, y, -1, 0.02, 0.03, 8.0, TRIM); g.box(6.59, y, -1, 0.02, 0.03, 8.0, TRIM); }
    // roof
    g.box(0, H + 0.08, -1, 13.6, 0.16, 8.8, 0x3a3e40); g.box(0, H + 0.2, 3.35, 13.6, 0.12, 0.2, 0x2a2e30);
    // the added-on prefab at the side
    g.box(8.0, 1.25, -2.0, 3.0, 2.5, 4.2, 0x8aa0b0); g.box(8.0, 2.58, -2.0, 3.3, 0.14, 4.5, 0x30343a);
    g.box(9.52, 1.2, -1.2, 0.04, 1.0, 1.4, 0x1a2a3a);
    // air conditioner, crates, a big daruma at the door
    g.box(6.95, 0.4, 1.5, 0.7, 0.7, 0.9, 0xd0d0c8); g.box(7.31, 0.42, 1.5, 0.02, 0.5, 0.5, 0x3a3a3a);
    for (let i = 0; i < 3; i++) g.box(-6.0 + (i % 2) * 0.05, 0.18 + i * 0.36, 4.0, 0.5, 0.34, 0.4, 0xc8a020, 0.05 * i);
    g.box(-5.4, 0.18, 4.05, 0.5, 0.34, 0.4, 0x2a6aa0);
    // the shop sign frame on the roof
    g.box(0, 4.05, 2.7, 8.4, 1.9, 0.18, 0x2a2a2a); g.box(-3.6, 3.5, 2.6, 0.12, 0.8, 0.12, 0x2a2a2a); g.box(3.6, 3.5, 2.6, 0.12, 0.8, 0.12, 0x2a2a2a);
    // door frame and the step
    g.box(-3.8, 0.04, 3.3, 1.8, 0.08, 0.6, 0x5a5a58);
    g.box(-4.62, 1.2, 3.02, 0.06, 2.4, 0.2, 0x5a6060); g.box(-2.98, 1.2, 3.02, 0.06, 2.4, 0.2, 0x5a6060); g.box(-3.8, 2.42, 3.02, 1.7, 0.06, 0.2, 0x5a6060);
    // vending machine beside the door
    g.box(-7.2, 0.9, 3.6, 0.9, 1.8, 0.75, 0xd8e0e8);
    W.refs.shop = add(g);
    const vend = new Geo(); vend.box(-7.2, 1.15, 3.98, 0.76, 1.0, 0.02, 0xf4fbff); for (let i = 0; i < 6; i++) vend.box(-7.5 + (i % 3) * 0.3, 0.55 + Math.floor(i / 3) * 0.16, 3.985, 0.16, 0.08, 0.02, [0xff4040, 0x40a0ff, 0xffd040][i % 3]);
    add(vend, { emis: 1 });
    light(-7.2, 1.2, 4.6, 0xd8f0ff, 1.6, 4.5);
    // signs
    texNode(T.shopSign(), 8.1, 1.68, { emis: 0.92 }).at(0, 4.05, 2.8);
    W.refs.signLight = light(0, 4.6, 4.6, 0xffd880, 5.5, 15);
    texNode(T.vertSign(), 0.5, 2.0, { emis: 0.85 }).at(-6.25, 1.6, 3.12);
    const nr = texNode(T.noren(), 1.6, 0.8, { twoSide: true }).at(-3.8, 2.0, 3.16);
    W.refs.noren = nr;
    // the waiting board on the wall
    const bd = new Geo(); bd.box(0, 0, -0.03, 0.62, 0.9, 0.04, 0x2a2a2a); bd.box(0.36, -0.1, 0.03, 0.04, 0.04, 0.22, 0x202060);
    const board = add(bd).at(-5.5, 1.35, 3.12);
    W.refs.board = child(board, texQuad(0.56, 0.84), { texCanvas: T.waitBoard([]) }).at(0, 0, 0.0);
    // window glass (lit from inside) and the sliding door glass
    add(texQuad(7.0, 1.35), { blend: 'alpha', alpha: 0.28, tint: [1.0, 0.92, 0.7], emis: 0.6, twoSide: true }).at(1.1, 1.575, 3.0);
    const door = add(texQuad(1.55, 2.3), { blend: 'alpha', alpha: 0.32, tint: [0.9, 0.95, 1], emis: 0.3, twoSide: true }).at(-3.8, 1.2, 3.05);
    W.refs.door = door;
    W.refs.windowLight = light(1.0, 1.6, 4.4, 0xffe0a8, 2.2, 7);
    // a big daruma at the door
    const dg = new Geo();
    dg.shape('sphere10', 0, 0.48, 0, 0.42, 0.5, 0.38, 0xc81e16); dg.shape('cyl12', 0, 0.58, 0.3, 0.26, 0.04, 0.26, 0xf6eede, [0, Math.PI / 2, 0]);
    dg.box(-0.1, 0.62, 0.33, 0.07, 0.07, 0.02, 0x101010); dg.box(0.1, 0.62, 0.33, 0.07, 0.07, 0.02, 0xf6eede);
    add(dg).at(-2.2, 0, 3.6, 0.3);
  }

  // ------------------------------------------------------------- inside
  {
    const g = new Geo();
    // floor tiles, ceiling
    for (let x = -6.4; x < 6.4; x += 0.6) for (let z = -1.25; z < 2.95; z += 0.6) g.box(x + 0.3, 0.005, z + 0.3, 0.58, 0.02, 0.58, ((Math.round(x / 0.6) + Math.round(z / 0.6)) & 1) ? 0x6a2a20 : 0x5a2018);
    g.box(0, 0.002, -3.1, 12.9, 0.02, 3.8, 0x5a5a56); // kitchen floor
    g.box(0, 3.1, -1, 12.9, 0.04, 7.9, 0xd8d0b8);
    // inner wall colour (cream, grimy near the floor) as thin panels in front of the outer walls
    g.box(-6.38, 1.55, -1, 0.04, 3.1, 7.8, 0xd8ccae); g.box(6.38, 1.55, -1, 0.04, 3.1, 7.8, 0xd8ccae);
    g.box(-5.55, 1.55, 2.88, 1.8, 3.1, 0.04, 0xd8ccae); g.box(5.55, 1.55, 2.88, 1.8, 3.1, 0.04, 0xd8ccae);
    g.box(1.1, 0.45, 2.88, 7.0, 0.9, 0.04, 0xc8baa0); g.box(1.1, 2.7, 2.88, 7.0, 0.8, 0.04, 0xd8ccae);
    g.box(-2.7, 1.55, 2.88, 0.55, 3.1, 0.04, 0xd8ccae);
    g.box(0, 0.25, 2.86, 12.8, 0.5, 0.02, 0x8a7a60); g.box(-6.36, 0.25, -1, 0.02, 0.5, 7.8, 0x8a7a60); g.box(6.36, 0.25, -1, 0.02, 0.5, 7.8, 0x8a7a60);
    // the counter: table top, front panel, foot rail
    g.box(0.4, 0.95, -0.65, 8.9, 0.06, 0.62, 0x9a6a3a);
    g.box(0.4, 0.46, -0.37, 8.9, 0.92, 0.06, 0x5a3a22);
    g.box(0.4, 0.18, -0.2, 8.9, 0.04, 0.04, 0xb8bcc0);
    // the raised shelf on the kitchen side (台の上)
    g.box(0.4, 1.17, -1.02, 8.9, 0.05, 0.34, 0xa01a14); g.box(0.4, 1.07, -1.16, 8.9, 0.2, 0.06, 0x8a1610);
    // the short side of the L
    g.box(5.15, 0.95, 0.5, 0.62, 0.06, 2.8, 0x9a6a3a); g.box(4.87, 0.46, 0.5, 0.06, 0.92, 2.8, 0x5a3a22);
    // left end: a pillar with the house rules
    g.box(-4.2, 1.55, -1.0, 0.36, 3.1, 0.36, 0x7a5a3a);
    // stools
    for (const [x, z] of SEATS) { g.cyl(x, 0.33, z, 0.04, 0.64, 0xb8bcc0, 6); g.cyl(x, 0.03, z, 0.2, 0.04, 0x8a8e92, 8); g.cyl(x, 0.68, z, 0.2, 0.09, 0xb01e18, 10); }
    // kitchen: stainless counters, burners, pots, shelves, hood
    g.box(0.4, 0.45, -1.55, 9.6, 0.9, 0.5, 0xaab0b4);
    g.box(0.4, 0.45, -4.4, 11.0, 0.9, 0.8, 0xaab0b4);
    for (let i = 0; i < 3; i++) { const x = -1.6 + i * 1.7; g.box(x, 0.95, -4.3, 0.9, 0.1, 0.6, 0x2a2a2a); g.cyl(x, 1.3, -4.3, 0.38, 0.62, 0x9aa0a4, 12); g.cyl(x, 1.62, -4.3, 0.39, 0.04, 0x6a7074, 12); }
    g.box(0.4, 2.55, -4.3, 7, 0.9, 1.2, 0x8a9094);
    for (let k = 0; k < 2; k++) g.box(4.4, 1.6 + k * 0.5, -4.7, 1.8, 0.04, 0.4, 0x8a9094);
    for (let k = 0; k < 6; k++) g.cyl(3.7 + (k % 3) * 0.6, 1.72 + Math.floor(k / 3) * 0.5, -4.7, 0.18, 0.16, 0xd8d0c0, 10);
    // the high noren across the kitchen opening is its own node; its rail here
    g.box(0.4, 2.62, -1.26, 9.4, 0.05, 0.05, 0x3a2a1a);
    // fluorescent fittings
    for (let i = 0; i < 4; i++) g.box(-4.2 + i * 2.8, 3.05, 0.4, 1.3, 0.06, 0.18, 0xc8ccd0);
    // the TV bracket, the clock frame, the daruma shelf
    g.box(6.2, 2.35, -0.9, 0.3, 0.05, 0.3, 0x2a2a2a); g.box(6.1, 2.25, -0.9, 0.1, 0.6, 0.66, 0x1a1a1a);
    g.box(6.2, 2.0, 0.6, 0.32, 0.05, 2.8, 0x6a4a2a); g.box(6.2, 2.55, 0.6, 0.32, 0.05, 2.8, 0x6a4a2a);
    // hooks under the counter
    for (const [x] of SEATS) { g.box(x + 0.25, 0.78, -0.33, 0.03, 0.03, 0.08, 0xc0c0c0); g.box(x + 0.25, 0.74, -0.29, 0.03, 0.08, 0.03, 0xc0c0c0); }
    W.refs.interior = add(g);
    const tubes = new Geo(); for (let i = 0; i < 4; i++) tubes.box(-4.2 + i * 2.8, 3.0, 0.4, 1.2, 0.04, 0.05, 0xf4f8ff);
    add(tubes, { emis: 1 });
    // pendant lamps over the counter (warm shades), a calendar and a fan on the wall
    const pend = new Geo(), shade = new Geo();
    for (const x of [-3.3, -1.1, 1.1, 3.3]) {
      pend.box(x, 2.85, -0.55, 0.012, 0.3, 0.012, 0x1a1a1a);
      lathe(pend, [[0.03, 0.12], [0.2, 0.0]], 10, 0x8a1a12, x, 2.58, -0.55);
      lathe(pend, [[0.2, 0.0], [0.03, 0.12]], 10, 0xffe2a0, x, 2.575, -0.55);
      shade.shape('sphere6', x, 2.6, -0.55, 0.06, 0.04, 0.06, 0xfff0c8);
    }
    add(pend); add(shade, { emis: 1 });
    const cal = new Geo(); cal.box(-6.38, 1.95, -0.2, 0.02, 0.5, 0.36, 0xf4f0e4); cal.box(-6.37, 2.12, -0.2, 0.02, 0.1, 0.36, 0xc4231b); cal.box(-6.37, 1.88, -0.2, 0.02, 0.16, 0.2, 0x2a2a2a);
    const fan = new Geo(); fan.box(6.3, 2.55, 1.6, 0.1, 0.16, 0.16, 0x3a3a3a); fan.shape('cyl10', 6.18, 2.55, 1.6, 0.22, 0.04, 0.22, 0xd8d8d0, [0, 0, Math.PI / 2]);
    add(cal); W.refs.fan = add(fan);
    W.refs.inLights = [light(-3.2, 2.7, 0.2, 0xfff6e8, 2.1, 7), light(0.6, 2.7, 0.2, 0xfff6e8, 2.3, 7), light(4.0, 2.7, 0.4, 0xfff6e8, 2.0, 7),
      light(0.4, 2.2, -3.6, 0xffe8c8, 1.8, 6), light(-4.6, 2.4, 2.0, 0xfff0e0, 1.4, 5)];
    // the noren over the kitchen: dark indigo, white crest
    const nc = T.canvas(1024, 160, (g2, w, h) => {
      g2.fillStyle = '#1c2236'; g2.fillRect(0, 0, w, h);
      g2.fillStyle = 'rgba(0,0,0,0.3)'; for (let x = 128; x < w; x += 128) g2.fillRect(x - 2, 30, 4, h);
      g2.fillStyle = '#e8e2d0'; g2.font = `84px ${T.FONT.sign}`; g2.textAlign = 'center'; g2.textBaseline = 'middle';
      g2.fillText('い　た　だ　き', w / 2, h / 2 + 6);
    });
    W.refs.kitNoren = texNode(nc, 9.4, 0.78, { twoSide: true }).at(0.4, 2.23, -1.27);
    // the house rules on the pillar (the game redraws this canvas for each bowl)
    W.refs.rules = texNode(T.rulesPoster([[{ t: '…', b: 1 }]]), 0.64, 0.96).at(-4.2, 1.9, -0.81);
    // notices all over the walls
    const notes = ['大声禁止', '長居無用', '写真は手早く', 'スープは飲み干せ', '私語厳禁', '替え玉なし', 'のぞくな', '振り返るな', '水はセルフ', '食券は先に', 'だるま注意', '鈴が鳴ったら', '丼は台の上へ', '常連優先', 'ごちそうさまを忘れずに', '携帯は伏せて'];
    let k = 0;
    const put = (x, y, z, ry) => { const t = notes[k % notes.length]; texNode(T.notice(t, 30 + k, k % 5 === 0 ? '#ffe880' : k % 7 === 0 ? '#ffd0d0' : '#f6efd8'), 0.3, 0.38).at(x, y, z, ry, 0, (R() - 0.5) * 0.12); k++; };
    for (let i = 0; i < 8; i++) put(-6.34, 1.5 + (i % 2) * 0.5, -2.2 + i * 0.6, Math.PI / 2);
    for (let i = 0; i < 4; i++) put(6.34, 1.45, 1.3 + i * 0.4, -Math.PI / 2);
    for (let i = 0; i < 9; i++) put(-2.0 + i * 0.75, 2.6, 2.85, Math.PI);
    put(-4.2, 1.1, -0.81, 0); put(-4.02, 2.6, -0.81, 0);
    // menu tags above the window (facing in)
    const menu = [['からっ風らーめん', '900'], ['ねぎらーめん', '1000'], ['味玉', '150'], ['ライス', '150'], ['替え玉', '—'], ['ビール', '600']];
    menu.forEach(([t, p], i) => texNode(T.menuTag(t, p), 0.18, 0.72).at(-6.34, 2.55, 0.8 + i * 0.24, Math.PI / 2));
    // the 25-hour clock
    texNode(T.clockFace(), 0.42, 0.42).at(6.34, 2.45, 2.3, -Math.PI / 2);
    // the TV
    W.refs.tv = texNode(T.tvFrame(0, -1), 0.58, 0.42, { emis: 0.9 }).at(6.04, 2.25, -0.9, -Math.PI / 2);
    W.refs.tvLight = light(5.6, 2.2, -0.9, 0x80a8ff, 0.6, 3);
  }

  // ------------------------------------------------------------- daruma on the shelf
  {
    W.refs.daruma = [];
    const mk = (s, eyes) => {
      const d = new Geo();
      d.shape('sphere10', 0, 0.5 * s, 0, 0.42 * s, 0.5 * s, 0.38 * s, 0xc81e16);
      d.shape('cyl12', 0, 0.6 * s, 0.3 * s, 0.26 * s, 0.04 * s, 0.26 * s, 0xf6eede, [0, Math.PI / 2, 0]);
      d.box(0, 0.4 * s, 0.34 * s, 0.22 * s, 0.03 * s, 0.02 * s, 0xd8a040);
      return d;
    };
    for (let i = 0; i < 14; i++) {
      const row = i < 7 ? 0 : 1, s = 0.24 + R() * 0.16 + (i === 3 ? 0.18 : 0);
      const z = -0.6 + (i % 7) * 0.45, y = row ? 2.58 : 2.03;
      const n = add(mk(s)).at(6.2, y, z, -Math.PI / 2);
      // eyes: a node per eye so the game can paint them in
      const e1 = child(n, (() => { const e = new Geo(); e.box(0, 0, 0, 0.07, 0.07, 0.02, 0x0a0a0a); return e; })()).at(-0.09 * s / 0.4, 0.62 * s, 0.34 * s);
      const e2 = child(n, (() => { const e = new Geo(); e.box(0, 0, 0, 0.07, 0.07, 0.02, 0x0a0a0a); return e; })()).at(0.09 * s / 0.4, 0.62 * s, 0.34 * s);
      e1.scl(s / 0.4); e2.scl(s / 0.4); e2.show = false;
      W.refs.daruma.push({ n, e1, e2, s, base: [6.2, y, z] });
    }
  }

  // ------------------------------------------------------------- people
  const person = (o) => {
    const root = add(null).at(o.x, 0, o.z, o.ry || 0);
    const b = new Geo();
    const sit = o.sit;
    if (sit) {
      b.box(0, 0.98, 0, 0.44, 0.6, 0.28, o.top);                      // torso
      b.box(-0.12, 0.72, 0.2, 0.17, 0.16, 0.5, o.legs); b.box(0.12, 0.72, 0.2, 0.17, 0.16, 0.5, o.legs);
      b.box(-0.12, 0.38, 0.44, 0.15, 0.6, 0.15, o.legs); b.box(0.12, 0.38, 0.44, 0.15, 0.6, 0.15, o.legs);
      b.box(-0.27, 1.06, 0.2, 0.12, 0.12, 0.44, o.top, [0, 0.3, 0]); b.box(0.27, 1.06, 0.2, 0.12, 0.12, 0.44, o.top, [0, 0.3, 0]);
    } else {
      const h = o.h || 1;
      b.box(0, 1.0 * h, 0, 0.42, 0.62 * h, 0.26, o.top); b.box(0, 0.45 * h, 0, 0.36, 0.7 * h, 0.22, o.legs);
      if (o.apron) b.box(0, 0.72 * h, 0.135, 0.38, 0.8 * h, 0.02, o.apron);
    }
    const body = child(root, b);
    const hg = new Geo();
    hg.box(0, 0.13, 0, 0.26, 0.28, 0.26, o.skin);
    if (o.hair) hg.box(0, 0.24, -0.02, 0.28, 0.1, 0.28, o.hair);
    if (o.bun) hg.shape('sphere6', 0, 0.3, -0.12, 0.09, 0.09, 0.09, o.hair);
    if (o.cap) { hg.box(0, 0.27, 0, 0.29, 0.08, 0.29, o.cap); hg.box(0, 0.24, 0.17, 0.27, 0.03, 0.14, o.cap); }
    hg.box(-0.06, 0.15, 0.131, 0.035, 0.02, 0.01, 0x101010); hg.box(0.06, 0.15, 0.131, 0.035, 0.02, 0.01, 0x101010);
    hg.box(0, 0.07, 0.131, 0.07, 0.012, 0.01, 0x5a2a20);
    const head = child(root, hg).at(0, sit ? 1.29 : 1.32 * (o.h || 1), sit ? 0.02 : 0);
    return { root, body, head };
  };
  W.refs.regulars = [
    person({ x: SEATS[0][0], z: SEATS[0][1] + 0.12, sit: true, top: 0x5a6068, legs: 0x3a3e44, skin: 0xd8a888, cap: 0x2a4a2a }),
    person({ x: SEATS[1][0], z: SEATS[1][1] + 0.12, sit: true, top: 0x1a1a20, legs: 0x2a3a5a, skin: 0xe8c0a0, hair: 0xe8c860 }),
    person({ x: SEATS[2][0], z: SEATS[2][1] + 0.12, sit: true, top: 0x6a4a7a, legs: 0x3a3030, skin: 0xd8b8a0, hair: 0xb8b8b8, bun: true }),
  ];
  W.refs.regulars.forEach((p) => { p.root.local.ry = Math.PI; }); // face the kitchen (-z)
  // their bowls
  const smallBowl = new Geo();
  lathe(smallBowl, [[0.07, 0], [0.11, 0.02], [0.15, 0.1], [0.16, 0.12]], 10, 0xd8d0c0);
  smallBowl.cyl(0, 0.09, 0, 0.13, 0.02, 0x8a5a2a, 10);
  W.refs.regBowls = SEATS.slice(0, 3).map(([x]) => add(smallBowl).at(x, 0.98, -0.62));
  // the okami: small, white kappogi, flat face; stands behind the counter
  W.refs.okami = person({ x: -3.0, z: -1.7, top: 0xf0f0ea, legs: 0x2a2a30, skin: 0xe8d0b8, hair: 0x1a1a1a, bun: true, h: 0.92, apron: 0xf6f6f0 });
  // her pointing arm
  {
    const a = new Geo(); a.box(0, 0, 0.22, 0.09, 0.09, 0.46, 0xf0f0ea); a.box(0, 0, 0.47, 0.08, 0.06, 0.08, 0xe8d0b8);
    W.refs.okamiArm = child(W.refs.okami.root, a).at(0.24, 1.15, 0.05);
  }
  // the master: tall, only his apron and arms show under the noren
  {
    const root = add(null).at(0.4, 0, -1.85);
    const b = new Geo();
    b.box(0, 1.35, 0, 0.6, 0.9, 0.34, 0xf4f4f0); b.box(0, 1.05, 0.18, 0.56, 1.0, 0.02, 0x2a3048); b.box(0, 0.5, 0, 0.5, 1.0, 0.3, 0x2a2a2e);
    b.box(0, 2.0, 0, 0.6, 0.5, 0.36, 0xf4f4f0); b.box(0, 2.45, 0, 0.3, 0.32, 0.3, 0xc89878);
    child(root, b);
    const arm = () => { const a = new Geo(); a.box(0, 0, 0.28, 0.13, 0.13, 0.56, 0xc89878); a.box(0, 0, 0.6, 0.14, 0.08, 0.14, 0xc89878); a.box(0, 0.04, 0.02, 0.15, 0.15, 0.2, 0xf4f4f0); return a; };
    const L = child(root, arm()).at(-0.34, 1.62, 0.1, 0, 0.4);
    const Rr = child(root, arm()).at(0.34, 1.62, 0.1, 0, 0.4);
    // the extra arm that sometimes is there
    const X = child(root, arm()).at(0.0, 1.4, 0.15, 0, 0.6); X.show = false;
    // the bell in the right hand
    const bell = new Geo(); bell.shape('cone8', 0, -0.05, 0, 0.07, 0.1, 0.07, 0xd8b040); bell.box(0, 0.04, 0, 0.02, 0.08, 0.02, 0x3a2a1a);
    const bl = child(Rr, bell).at(0, -0.04, 0.66); bl.show = false;
    // the 出禁 plaque
    const pq = child(L, texQuad(0.36, 0.72), { texCanvas: T.plaque(), twoSide: true }).at(0, 0.0, 0.72, 0, -0.2); pq.show = false;
    W.refs.master = { root, L, R: Rr, X, bell: bl, plaque: pq };
  }
  // people waiting outside (two ahead of you) and the faces at the window later
  W.refs.queue = [
    person({ x: -2.2, z: 3.85, ry: -Math.PI / 2, top: 0x2a3a2a, legs: 0x2a2a2a, skin: 0xd8b090, cap: 0x8a2a20 }),
    person({ x: -1.2, z: 3.85, ry: -Math.PI / 2, top: 0x8a8a90, legs: 0x3a3a50, skin: 0xe0c0a0, hair: 0x2a2018 }),
  ];
  W.refs.watchers = [0, 1, 2].map((i) => {
    const p = person({ x: -0.6 + i * 1.6, z: 3.9, ry: Math.PI, top: 0x2a2a2e, legs: 0x1a1a1a, skin: 0xb8a898, hair: 0x1a1a1a });
    p.root.show = false; return p;
  });

  // ------------------------------------------------------------- the secret shop itself: one tiny counter, three stools, a red lantern, an old cook
  {
    const X = SECRET.x, Z = SECRET.z;
    const g = new Geo();
    g.box(X, 0.02, Z, 3.6, 0.04, 3.2, 0x2a2622);                                          // floor
    g.box(X, 2.32, Z, 3.6, 0.06, 3.2, 0x1a1410);                                          // low ceiling
    g.box(X - 1.8, 1.17, Z, 0.08, 2.3, 3.2, 0x5a4a38); g.box(X + 1.8, 1.17, Z, 0.08, 2.3, 3.2, 0x5a4a38); // walls: old plaster
    g.box(X, 1.17, Z - 1.6, 3.6, 2.3, 0.08, 0x4a3a2a); g.box(X, 1.17, Z + 1.6, 3.6, 2.3, 0.08, 0x3a2e22);
    for (let i = 0; i < 5; i++) g.box(X, 0.2 + i * 0.24, Z + 1.35 + i * -0.05, 0.9, 0.04, 0.3, 0x3a3430); // the stairs you came down (at the back)
    g.box(X, 0.95, Z - 0.45, 3.2, 0.06, 0.56, 0x6a4424);                                  // counter top (old wood)
    g.box(X, 0.46, Z - 0.19, 3.2, 0.92, 0.05, 0x3a2414);
    for (const dx of [-0.9, 0, 0.9]) { g.cyl(X + dx, 0.33, Z + 0.25, 0.04, 0.64, 0x8a8e92, 6); g.cyl(X + dx, 0.68, Z + 0.25, 0.19, 0.08, 0x2a2a2a, 10); }
    g.box(X, 0.45, Z - 1.25, 3.2, 0.9, 0.5, 0x6a6e70);                                    // back counter, a stove, one big pot
    g.box(X + 0.7, 0.95, Z - 1.25, 0.6, 0.08, 0.45, 0x1a1a1a); g.cyl(X + 0.7, 1.25, Z - 1.25, 0.3, 0.5, 0x8a8e90, 12);
    g.cyl(X - 0.8, 1.05, Z - 1.3, 0.12, 0.2, 0xd8d0c0, 8); g.cyl(X - 0.5, 1.05, Z - 1.3, 0.12, 0.2, 0xd8d0c0, 8);
    g.box(X - 1.2, 1.7, Z - 1.5, 0.9, 0.04, 0.2, 0x4a3a2a);                                // a shelf with jars
    for (let i = 0; i < 4; i++) g.cyl(X - 1.5 + i * 0.2, 1.8, Z - 1.5, 0.06, 0.16, [0x8a6a3a, 0x3a2a1a, 0xc8b890, 0x6a2a1a][i], 8);
    W.refs.secretRoom = add(g);
    const tanz = [['裏らーめん', '時価'], ['ひみつ', ''], ['看板の下', '']];
    tanz.forEach(([t, p], i) => add(texQuad(0.16, 0.6), { texCanvas: T.menuTag(t, p) }).at(X - 0.6 + i * 0.5, 1.75, Z - 1.55));
    const lan = new Geo(); lan.cyl(0, 0, 0, 0.2, 0.42, 0xd02010, 12); lan.box(0, 0.23, 0, 0.2, 0.04, 0.2, 0x1a1a1a); lan.box(0, -0.23, 0, 0.2, 0.04, 0.2, 0x1a1a1a);
    add(lan, { emis: 0.9 }).at(X + 0.95, 1.9, Z - 0.35);
    W.refs.secretLights = [light(X + 0.9, 1.8, Z - 0.3, 0xff6a30, 2.2, 5), light(X + 0.7, 1.6, Z - 1.2, 0xffb070, 0.9, 3)];
    // the cook: old, small, a towel round his head, never looks up at you
    const cook = person({ x: X - 0.1, z: Z - 0.95, top: 0x2a2a3a, legs: 0x1a1a22, skin: 0xc8a080, hair: 0xd8d8d0, h: 0.9, apron: 0x3a3a48 });
    const tw = new Geo(); tw.box(0, 0.22, 0, 0.29, 0.06, 0.29, 0xf0f0e8); child(cook.head, tw);
    cook.head.local.rx = 0.35;
    W.refs.secretCook = cook;
    // your bowl here: black with a gold rim, black-garlic soup
    const sb = add(null).at(X, 0.985, Z - 0.45);
    const bg = new Geo();
    lathe(bg, [[0.09, 0], [0.14, 0.025], [0.2, 0.11], [0.22, 0.15], [0.225, 0.155]], 14, (k) => (k === 3 ? 0xc8a040 : 0x141210));
    lathe(bg, [[0.205, 0.148], [0.18, 0.1], [0.12, 0.03], [0.0, 0.025]], 14, 0x1a1412);
    child(sb, bg, { detail: 0 });
    const ss = child(sb, null).at(0, 0.12, 0); ss.scl(0.19, 1, 0.19);
    child(ss, texQuad(2, 2), { texCanvas: T.ramenSoup(31, true), detail: 0 }).at(0, 0, 0, 0, -Math.PI / 2);
    child(sb, texQuad(0.32, 0.32), { texCanvas: T.ramenNoodles(33), detail: 0 }).at(0, 0.127, 0, 1.1, -Math.PI / 2);
    child(sb, texQuad(0.13, 0.115), { texCanvas: T.chashu(41), detail: 0 }).at(-0.05, 0.142, -0.05, 0.2, -Math.PI / 2 + 0.2);
    child(sb, texQuad(0.07, 0.088), { texCanvas: T.ajitama(), detail: 0 }).at(0.07, 0.145, 0.03, 0.9, -Math.PI / 2 + 0.15);
    W.refs.secretBowl = { root: sb, soup: ss };
  }

  // ------------------------------------------------------------- your car
  {
    const root = add(null).at(3.25, 0, 18, 0);
    const b = new Geo();
    // body (facing -z), roof, pillars; the hood is what you see through the windscreen
    b.box(0, 0.62, -1.43, 1.72, 0.62, 1.24, 0x8a96a2); b.box(0, 0.62, 1.63, 1.72, 0.62, 0.84, 0x8a96a2);
    for (const x of [-0.84, 0.84]) b.box(x, 0.62, 0.2, 0.04, 0.62, 1.98, 0x8a96a2);
    b.box(0, 0.33, 0.2, 1.72, 0.04, 1.98, 0x2a2c30);
    b.box(0, 0.98, -1.55, 1.66, 0.12, 1.0, 0x8a96a2);            // hood
    b.box(0, 1.52, 0.55, 1.6, 0.06, 1.9, 0x8a96a2);              // roof
    for (const x of [-0.8, 0.8]) { b.beam([x, 1.0, -0.85], [x * 0.95, 1.52, -0.38], 0.08, 0x2a2e32); b.box(x, 1.25, 1.45, 0.08, 0.5, 0.08, 0x2a2e32); }
    b.box(0, 1.0, -0.82, 1.6, 0.04, 0.06, 0x1a1a1a);              // windscreen bottom
    // inside: dashboard, wheel, seats
    b.box(0, 0.98, -0.62, 1.6, 0.22, 0.4, 0x1e2024);
    b.box(0.36, 1.04, -0.5, 0.36, 0.1, 0.1, 0x101214);
    b.box(0, 0.6, -0.8, 1.56, 0.62, 0.06, 0x15171a);              // under the dash
    b.box(0, 0.34, 0, 1.56, 0.06, 2.4, 0x18181c);                 // floor
    for (const x of [-0.79, 0.79]) { b.box(x, 0.66, 0.15, 0.05, 0.62, 1.9, 0x2c3036); b.box(x, 0.99, 0.15, 0.08, 0.05, 1.9, 0x1a1c20); }
    b.box(0, 1.49, 0.55, 1.5, 0.03, 1.8, 0x3a3a3c);               // headliner
    b.box(-0.36, 0.55, 0.35, 0.5, 0.12, 0.5, 0x2a2a30); b.box(0.36, 0.55, 0.35, 0.5, 0.12, 0.5, 0x2a2a30);
    b.box(-0.36, 0.9, 0.62, 0.5, 0.7, 0.12, 0x2a2a30); b.box(0.36, 0.9, 0.62, 0.5, 0.7, 0.12, 0x2a2a30);
    for (const z of [-1.3, 1.3]) for (const x of [-0.86, 0.86]) b.cyl(x, 0.32, z, 0.32, 0.22, 0x141414, 8, [0, 0, Math.PI / 2]);
    b.box(-0.55, 0.72, -2.06, 0.34, 0.12, 0.04, 0xf0f0e0); b.box(0.55, 0.72, -2.06, 0.34, 0.12, 0.04, 0xf0f0e0);
    b.box(-0.6, 0.72, 2.06, 0.3, 0.12, 0.04, 0x801010); b.box(0.6, 0.72, 2.06, 0.3, 0.12, 0.04, 0x801010);
    child(root, b);
    // the wheel (a ring of boxes) in front of the driver, who sits on the right
    const w = new Geo();
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; w.box(Math.cos(a) * 0.17, Math.sin(a) * 0.17, 0, 0.05, 0.1, 0.04, 0x141414, [0, 0, a]); }
    w.box(0, 0, 0.01, 0.12, 0.08, 0.04, 0x1a1a1a);
    child(root, w).at(0.36, 1.08, -0.32, 0, -0.45);
    const gauge = new Geo(); gauge.box(0, 0, 0, 0.16, 0.035, 0.02, 0xffa040); gauge.box(-0.5, -0.01, 0.0, 0.07, 0.03, 0.02, 0x40c0ff);
    child(root, gauge, { emis: 0.9 }).at(0.36, 1.1, -0.43, 0, -0.5);
    // the light lever and the door handle
    const lever = new Geo(); lever.box(0, 0, 0, 0.18, 0.03, 0.03, 0x2a2a2a); lever.box(-0.08, 0, 0, 0.05, 0.05, 0.05, 0xd8a020);
    W.refs.carLever = child(root, lever).at(0.6, 1.0, -0.36, 0.2);
    const hd = new Geo(); hd.box(0, 0, 0, 0.03, 0.04, 0.16, 0xa0a4a8);
    W.refs.carHandle = child(root, hd).at(0.79, 1.0, 0.0);
    const hl = new Geo(); hl.box(-0.55, 0.72, -2.07, 0.3, 0.1, 0.02, 0xfffbe8); hl.box(0.55, 0.72, -2.07, 0.3, 0.1, 0.02, 0xfffbe8);
    W.refs.headlamps = child(root, hl, { emis: 1 });
    W.refs.car = root;
    W.refs.beamL = light(0, 0.9, 0, 0xfff4e0, 5, 14); W.refs.beamR = light(0, 0.9, 0, 0xfff4e0, 5, 14);
    // soft light cones in front
    const cone = new Geo(); cone.shape('cone8', 0, 0, 0, 1.0, 6, 0.6, 0xfff8e0, [0, Math.PI / 2, 0]);
    W.refs.cones = [-0.55, 0.55].map((x) => child(root, cone, { blend: 'add', alpha: 0.06, emis: 1 }).at(x, 0.72, -5.1));
  }

  // ------------------------------------------------------------- the other seats: pepper, chili oil, a tissue box, and stains
  {
    W.refs.condiments = SEATS.map(([x], i) => {
      const g = new Geo();
      g.box(x - 0.3, 0.99, -0.86, 0.26, 0.02, 0.12, 0x3a2a1a);
      g.cyl(x - 0.38, 1.04, -0.86, 0.025, 0.1, 0xe8e0d0, 6); g.cyl(x - 0.31, 1.04, -0.86, 0.025, 0.1, 0x8a2a10, 6); g.cyl(x - 0.24, 1.05, -0.86, 0.03, 0.12, 0x3a2a1a, 6);
      g.box(x + 0.36, 1.02, -0.85, 0.2, 0.08, 0.11, 0xf0ece0); g.box(x + 0.36, 1.065, -0.85, 0.06, 0.012, 0.02, 0xffffff);
      g.cyl(x + 0.05 + (i % 3) * 0.08, 0.982, -0.55 - (i % 2) * 0.1, 0.05 + (i % 4) * 0.01, 0.002, 0x5a3a18, 10);       // an old ring of soup on the wood
      return add(g, { detail: 0 });
    });
    W.refs.condiments[5].show = false;
  }

  // ------------------------------------------------------------- your place at the counter (moved to your seat by the game)
  {
    const set = add(null).at(SEATS[5][0], 0, 0);
    W.refs.place = set;
    // the bowl (on the shelf until you take it down)
    const bowl = child(set, null).at(0, 1.2, -1.02);
    const bg = new Geo();
    lathe(bg, [[0.09, 0], [0.14, 0.025], [0.2, 0.11], [0.22, 0.15], [0.225, 0.155]], 14, (k, i) => (k === 3 && i % 2 ? 0xb8241c : 0xf0ead8));
    lathe(bg, [[0.205, 0.148], [0.18, 0.1], [0.12, 0.03], [0.0, 0.025]], 14, 0xf4efe2);
    child(bowl, bg, { detail: 0 });
    const FLAT = -Math.PI / 2;
    // the soup surface: a round picture (fat floating on shoyu); the node is scaled by how much soup is left
    const soupN = child(bowl, null).at(0, 0.12, 0); soupN.scl(0.19, 1, 0.19);
    child(soupN, texQuad(2, 2), { texCanvas: T.ramenSoup(), detail: 0 }).at(0, 0, 0, 0, FLAT);
    // noodles: a tangle picture just under the surface plus a few strands lifted out of it
    const noodles = child(bowl, null).at(0, 0.125, 0);
    child(noodles, texQuad(0.34, 0.34), { texCanvas: T.ramenNoodles(), detail: 0 }).at(0, 0.002, 0, 0.4, FLAT);
    const top = new Geo();
    for (let i = 0; i < 7; i++) { const a = R() * Math.PI * 2, r = R() * 0.09; top.box(Math.cos(a) * r, 0.008 + R() * 0.008, Math.sin(a) * r, 0.16, 0.008, 0.01, 0xf6dc7a, R() * Math.PI); }
    child(noodles, top, { detail: 0 });
    // toppings
    const toppings = child(bowl, null).at(0, 0.125, 0);
    const tp = new Geo();
    tp.box(0.09, 0.03, -0.075, 0.1, 0.12, 0.004, 0x18221a, [0.35, -1.15, 0]);                   // nori standing at the back
    for (let i = 0; i < 6; i++) tp.box(-0.1 + i * 0.012, 0.016, 0.07 + (i % 2) * 0.012, 0.012, 0.01, 0.06, 0x9a6a2a, [0.3 + i * 0.25, 0, 0]); // menma
    for (let i = 0; i < 14; i++) tp.cyl(0.02 + R() * 0.08, 0.019, 0.02 + R() * 0.08, 0.014, 0.008, R() > 0.45 ? 0xf6f6e8 : 0x5a9a3a, 6); // shimonita negi
    child(toppings, tp, { detail: 0 });
    child(toppings, texQuad(0.13, 0.115), { texCanvas: T.chashu(5), detail: 0 }).at(-0.065, 0.016, -0.045, 0.5, FLAT + 0.2);
    child(toppings, texQuad(0.12, 0.105), { texCanvas: T.chashu(9), detail: 0 }).at(-0.01, 0.022, -0.1, -0.3, FLAT + 0.35);
    child(toppings, texQuad(0.07, 0.088), { texCanvas: T.ajitama(), detail: 0 }).at(0.075, 0.02, 0.035, 0.6, FLAT + 0.15);
    child(toppings, texQuad(0.05, 0.05), { texCanvas: T.naruto(), detail: 0 }).at(0.02, 0.024, 0.02, 0, FLAT + 0.1);
    const gar = new Geo(); gar.shape('sphere6', 0, 0, 0, 0.03, 0.012, 0.03, 0xf0ead0); const garlic = child(bowl, gar).at(-0.05, 0.135, 0.06); garlic.show = false;
    W.refs.bowl = { root: bowl, soup: soupN, noodles, toppings, garlic };
    // spoon, chopsticks, garlic jar, water, phone
    const sp = new Geo(); sp.box(0, 0, 0, 0.06, 0.02, 0.09, 0xf6f6f0); sp.box(0, 0.015, 0.08, 0.02, 0.015, 0.1, 0xf6f6f0, [0, -0.3, 0]);
    W.refs.renge = child(set, sp, { detail: 0 }).at(0.24, 0.99, -0.5, 0.4);
    const cs = new Geo(); cs.box(-0.015, 0, 0, 0.012, 0.012, 0.24, 0xe8d0a0); cs.box(0.015, 0, 0, 0.012, 0.012, 0.24, 0xe8d0a0);
    W.refs.hashi = child(set, cs, { detail: 0 }).at(-0.24, 0.99, -0.52, 0.1);
    const tray = new Geo(); tray.box(0, 0.01, 0, 0.36, 0.02, 0.16, 0x3a2a1a);
    tray.cyl(-0.1, 0.07, 0, 0.04, 0.12, 0xf0e8d8, 8); tray.cyl(-0.1, 0.14, 0, 0.042, 0.02, 0xc82a20, 8);
    tray.cyl(0.0, 0.08, 0, 0.03, 0.15, 0x3a2a1a, 8); tray.cyl(0.1, 0.07, 0, 0.035, 0.12, 0xb8c8c0, 8);
    tray.box(0.0, 0.05, 0.12, 0.2, 0.08, 0.1, 0xe8e8e8);
    child(set, tray, { detail: 0 }).at(-0.36, 0.98, -0.85);
    W.refs.garlicJar = child(set, (() => { const j = new Geo(); j.box(0, 0, 0, 0.001, 0.001, 0.001, 0); return j; })()).at(-0.46, 1.06, -0.85);
    const pitcher = new Geo(); lathe(pitcher, [[0.06, 0], [0.065, 0.2], [0.05, 0.24], [0.055, 0.26]], 10, 0xb8bcc0); pitcher.box(0.07, 0.15, 0, 0.02, 0.1, 0.03, 0xb8bcc0);
    W.refs.pitcher = child(set, pitcher, { detail: 0 }).at(0.46, 0.98, -0.82);
    const cup = new Geo(); lathe(cup, [[0.035, 0], [0.04, 0.1]], 10, 0xd8e8f0);
    W.refs.cup = child(set, cup, { blend: 'alpha', alpha: 0.45, twoSide: true }).at(0.3, 0.98, -0.6);
    const wat = new Geo(); wat.cyl(0, 0, 0, 1, 1, 0xa8d0e8, 10);
    W.refs.water = child(W.refs.cup, wat, { blend: 'alpha', alpha: 0.5 }).at(0, 0.0, 0); W.refs.water.scl(0.034, 0.001, 0.034);
    const ph = new Geo(); ph.box(0, 0, 0, 0.075, 0.01, 0.15, 0x1a1a1e); ph.box(0, 0.006, 0, 0.065, 0.002, 0.13, 0x2a3a5a);
    W.refs.phone = child(set, ph, { detail: 0 }).at(0.42, 0.985, -0.45, -0.2);
    const cl = new Geo(); cl.box(0, 0, 0, 0.18, 0.015, 0.12, 0xe8e0c8); cl.box(0, 0.008, 0, 0.16, 0.004, 0.02, 0x8aa0c0);
    W.refs.cloth = child(set, cl, { detail: 0 }).at(-0.5, 0.985, -0.48, 0.3);
    // the ticket on the counter, the change in the cup
    W.refs.ticketOnCounter = child(set, texQuad(0.12, 0.06), { texCanvas: T.ticket('からっ風らーめん') }).at(0, 1.2, -0.98, 0, -Math.PI / 2); W.refs.ticketOnCounter.show = false;
  }

  // ------------------------------------------------------------- the ticket machine just inside the door
  {
    const g = new Geo();
    g.box(0, 0.85, 0, 0.62, 1.7, 0.7, 0xc8ccc8); g.box(0, 1.72, 0, 0.66, 0.06, 0.74, 0x8a8e8a);
    g.box(0.32, 0.6, -0.17, 0.04, 0.05, 0.16, 0x1a1a1a);   // note slot
    g.box(0.33, 0.48, 0.18, 0.06, 0.12, 0.16, 0x2a2a2a);   // change cup
    g.box(0.33, 0.32, 0.0, 0.05, 0.05, 0.3, 0x1a1a1a);     // ticket slot
    const m = add(g).at(-6.0, 0, 2.15);
    W.refs.machine = m;
    W.refs.machineFace = child(m, texQuad(0.6, 0.6), { texCanvas: T.machineFace([]), emis: 0.25 }).at(0.316, 1.15, 0, Math.PI / 2);
    const coin = new Geo(); coin.cyl(0, 0, 0, 0.018, 0.004, 0xb8b8b0, 10);
    W.refs.coin = child(m, coin).at(0.33, 0.46, 0.18); W.refs.coin.show = false;
    W.refs.ticketOut = child(m, texQuad(0.12, 0.06), { texCanvas: T.ticket('からっ風らーめん'), twoSide: true }).at(0.37, 0.31, 0.0, Math.PI / 2, -0.6); W.refs.ticketOut.show = false;
  }

  // ------------------------------------------------------------- things in your hand (attached to the camera by the game)
  {
    W.refs.handNote = add(texQuad(0.16, 0.08), { texCanvas: T.banknote(), twoSide: true }); W.refs.handNote.show = false;
    const wal = new Geo(); wal.box(0, 0, 0, 0.12, 0.08, 0.025, 0x3a2418); wal.box(0, 0.03, 0.014, 0.1, 0.015, 0.005, 0x5a3a28);
    W.refs.wallet = add(wal); W.refs.wallet.show = false;
    const pen = new Geo(); pen.box(0, 0, 0, 0.012, 0.012, 0.14, 0x202060);
    W.refs.pen = add(pen); W.refs.pen.show = false;
    // noodles hanging from your chopsticks, from the bowl to your mouth
    const nd = new Geo(); for (let i = 0; i < 5; i++) nd.box((i - 2) * 0.008, 0, 0, 0.005, 1, 0.005, 0xf0d070);
    W.refs.slurp = add(nd); W.refs.slurp.show = false;
    const hand = new Geo(); hand.box(0, 0, 0, 0.08, 0.05, 0.1, 0xd8b090); hand.box(0, 0.0, 0.08, 0.06, 0.04, 0.08, 0xd8b090); hand.box(-0.03, 0.0, -0.1, 0.07, 0.07, 0.14, 0x3a3e48);
    hand.box(0.012, 0.03, 0.12, 0.008, 0.008, 0.22, 0xe8d0a0); hand.box(-0.012, 0.02, 0.12, 0.008, 0.008, 0.22, 0xe8d0a0);
    W.refs.hand = add(hand); W.refs.hand.show = false;
  }

  // ------------------------------------------------------------- the giant bowl around the shop (seen only at the end)
  {
    const g = new Geo();
    lathe(g, [[10, -0.4], [22, 1.0], [34, 8], [38, 13], [38.5, 13.4]], 28, (k, i) => (k === 3 && i % 2 ? 0xb8241c : 0xf0ead8));
    lathe(g, [[37.6, 13.2], [33, 8.2], [21, 1.4], [15, 0.62]], 28, (k, i) => (k === 0 && i % 4 === 0 ? 0xc8301e : 0xe8e0cc));
    W.refs.giantBowl = add(g).at(2, -0.6, 6); W.refs.giantBowl.show = false;
  }

  // ------------------------------------------------------------- floor markers: where you can walk to (pulse; the game places them)
  {
    const g = new Geo();
    lathe(g, [[0.24, 0], [0.32, 0]], 16, 0xffd24a);
    lathe(g, [[0.0, 0], [0.07, 0]], 10, 0xffd24a);
    W.refs.marks = [0, 1, 2].map(() => { const n = add(g, { emis: 1, blend: 'add', alpha: 0.6, twoSide: true }); n.show = false; return n; });
    const gb = new Geo();
    lathe(gb, [[0.2, 0], [0.04, 2.6]], 12, 0xffd24a);
    W.refs.beams = [0, 1, 2].map(() => { const n = add(gb, { emis: 1, blend: 'add', alpha: 0.3, twoSide: true }); n.show = false; return n; });
  }

  // ------------------------------------------------------------- the sun for the morning
  {
    const s = new Geo(); s.shape('sphere10', 0, 0, 0, 9, 9, 9, 0xffd890);
    W.refs.sun = add(s, { emis: 1 }).at(40, -12, -180); W.refs.sun.show = false;
  }

  // ------------------------------------------------------------- particles
  W.pts.steam = { n: 0, max: 160, soft: true, additive: true, list: [] };
  W.pts.fat = { n: 0, max: 400, soft: false, additive: false, list: [] };
  W.pts.dust = { n: 0, max: 140, soft: true, additive: false, list: [] };
  W.pts.stars = { n: 0, max: 220, soft: false, additive: true, list: [] };
  for (let i = 0; i < 220; i++) { const a = R() * Math.PI * 2, e = 0.12 + R() * 0.9; W.pts.stars.list.push({ p: [Math.cos(a) * 200 * Math.cos(e), 20 + Math.sin(e) * 160, -Math.abs(Math.sin(a)) * 200 - 20], s: 0.6 + R() * 0.8, c: [0.7, 0.75, 0.9] }); }
  for (let i = 0; i < 140; i++) W.pts.dust.list.push({ p: [(R() - 0.5) * 40, R() * 3, (R() - 0.5) * 30 + 12], v: [0, 0, 0], s: 0.04 + R() * 0.06, c: [0.35, 0.3, 0.22] });

  W.update = () => { for (const n of W.nodes) n.update(); };
  W.update();
  return W;
}
