// Build low-poly flat-shaded meshes out of coloured primitives. Each mesh is plain arrays
// (positions, normals, colours, uvs) that the WebGL renderer and the software renderer both read.
import { compose, xform, xdir, norm, sub, cross, rgb } from './math.js?v=5';

const units = {};
function ngon(n) { const a = []; for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2; a.push([Math.cos(t), Math.sin(t)]); } return a; }
function unit(name) {
  if (units[name]) return units[name];
  const T = []; // triangles: [[x,y,z],[x,y,z],[x,y,z]]
  const q = (a, b, c, d) => { T.push([a, b, c], [a, c, d]); };
  const m = /^(cyl|cone|sphere|dome|tube)(\d*)$/.exec(name);
  if (name === 'box') {
    const v = (x, y, z) => [x - 0.5, y - 0.5, z - 0.5];
    q(v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1)); // +z
    q(v(1, 0, 0), v(0, 0, 0), v(0, 1, 0), v(1, 1, 0)); // -z
    q(v(1, 0, 1), v(1, 0, 0), v(1, 1, 0), v(1, 1, 1)); // +x
    q(v(0, 0, 0), v(0, 0, 1), v(0, 1, 1), v(0, 1, 0)); // -x
    q(v(0, 1, 1), v(1, 1, 1), v(1, 1, 0), v(0, 1, 0)); // +y
    q(v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1)); // -y
  } else if (name === 'wedge') { // a ramp: full at -z, zero height at +z
    const v = (x, y, z) => [x - 0.5, y - 0.5, z - 0.5];
    q(v(1, 0, 0), v(0, 0, 0), v(0, 1, 0), v(1, 1, 0));
    q(v(0, 0, 1), v(1, 0, 1), v(1, 1, 0), v(0, 1, 0));
    T.push([v(1, 0, 1), v(1, 0, 0), v(1, 1, 0)], [v(0, 0, 0), v(0, 0, 1), v(0, 1, 0)]);
    q(v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1));
  } else if (name === 'quad') { // facing +z, 1x1, centred
    q([-0.5, -0.5, 0], [0.5, -0.5, 0], [0.5, 0.5, 0], [-0.5, 0.5, 0]);
  } else if (m) {
    const n = +m[2] || (m[1] === 'sphere' || m[1] === 'dome' ? 8 : 10), P = ngon(n);
    if (m[1] === 'cyl' || m[1] === 'tube') {
      for (let i = 0; i < n; i++) {
        const a = P[i], b = P[(i + 1) % n];
        q([a[0], -0.5, -a[1]], [b[0], -0.5, -b[1]], [b[0], 0.5, -b[1]], [a[0], 0.5, -a[1]]);
        if (m[1] === 'cyl') { T.push([[0, 0.5, 0], [a[0], 0.5, -a[1]], [b[0], 0.5, -b[1]]]); T.push([[0, -0.5, 0], [b[0], -0.5, -b[1]], [a[0], -0.5, -a[1]]]); }
      }
    } else if (m[1] === 'cone') {
      for (let i = 0; i < n; i++) {
        const a = P[i], b = P[(i + 1) % n];
        T.push([[a[0], -0.5, -a[1]], [b[0], -0.5, -b[1]], [0, 0.5, 0]]);
        T.push([[0, -0.5, 0], [b[0], -0.5, -b[1]], [a[0], -0.5, -a[1]]]);
      }
    } else { // sphere / dome (top half)
      const rows = Math.max(3, Math.round(n / 2)), half = m[1] === 'dome';
      const pt = (i, j) => { const th = (half ? 0.5 : 1) * Math.PI * j / rows, ph = i / n * Math.PI * 2; return [Math.sin(th) * Math.cos(ph), Math.cos(th), -Math.sin(th) * Math.sin(ph)]; };
      for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) {
        const a = pt(i, j), b = pt(i + 1, j), c = pt(i + 1, j + 1), d = pt(i, j + 1);
        if (j === 0) T.push([a, d, c]); else q(a, d, c, b);
      }
      if (half) for (let i = 0; i < n; i++) T.push([[0, 0, 0], pt(i + 1, rows), pt(i, rows)]);
    }
  }
  units[name] = T;
  return T;
}

export class Geo {
  constructor() { this.p = []; this.n = []; this.c = []; this.uv = null; }
  tri(a, b, c, col, uvs = null) {
    const nn = norm(cross(sub(b, a), sub(c, a)));
    if (!isFinite(nn[0])) return this;
    const cc = typeof col === 'number' ? rgb(col) : col;
    this.p.push(...a, ...b, ...c);
    for (let i = 0; i < 3; i++) { this.n.push(...nn); this.c.push(...cc); }
    if (uvs) { if (!this.uv) this.uv = []; this.uv.push(...uvs); }
    return this;
  }
  quad(a, b, c, d, col) { this.tri(a, b, c, col); return this.tri(a, c, d, col); }
  // add a unit primitive with a transform matrix
  prim(name, m, col, jitter = 0, R = Math.random) {
    const base = typeof col === 'number' ? rgb(col) : col;
    for (const t of unit(name)) {
      let cc = base;
      if (jitter) { const j = 1 + (R() - 0.5) * jitter; cc = [base[0] * j, base[1] * j, base[2] * j]; }
      this.tri(xform(m, t[0]), xform(m, t[1]), xform(m, t[2]), cc);
    }
    return this;
  }
  // centre, size, colour, rotation y (or [ry, rx, rz])
  shape(name, x, y, z, sx, sy, sz, col, rot = 0, jitter = 0) {
    const r = typeof rot === 'number' ? [rot, 0, 0] : rot;
    return this.prim(name, compose(x, y, z, r[0], r[1] || 0, r[2] || 0, sx, sy, sz), col, jitter);
  }
  box(x, y, z, sx, sy, sz, col, rot = 0, jitter = 0) { return this.shape('box', x, y, z, sx, sy, sz, col, rot, jitter); }
  cyl(x, y, z, r, h, col, n = 10, rot = 0) { return this.shape('cyl' + n, x, y, z, r, h, r, col, rot); }
  // a beam between two points
  beam(a, b, w, col, h = null) {
    const d = sub(b, a), L = Math.hypot(d[0], d[1], d[2]);
    if (L < 1e-5) return this;
    const ry = Math.atan2(d[0], d[2]), rx = -Math.asin(d[1] / L);
    return this.shape('box', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, w, h ?? w, L, col, [ry, rx, 0]);
  }
  // merge another geo through a matrix
  merge(g, m) {
    for (let i = 0; i < g.p.length; i += 9) {
      const a = xform(m, g.p.slice(i, i + 3)), b = xform(m, g.p.slice(i + 3, i + 6)), c = xform(m, g.p.slice(i + 6, i + 9));
      this.tri(a, b, c, g.c.slice(i, i + 3));
    }
    return this;
  }
  get empty() { return this.p.length === 0; }
  data() { return { p: new Float32Array(this.p), n: new Float32Array(this.n), c: new Float32Array(this.c), uv: this.uv ? new Float32Array(this.uv) : null, count: this.p.length / 3 }; }
}

// a textured quad (w x h), facing +z, uv covering the texture
export function texQuad(w, h, col = [1, 1, 1]) {
  const g = new Geo(), x = w / 2, y = h / 2;
  g.tri([-x, -y, 0], [x, -y, 0], [x, y, 0], col, [0, 1, 1, 1, 1, 0]);
  g.tri([-x, -y, 0], [x, y, 0], [-x, y, 0], col, [0, 1, 1, 0, 0, 0]);
  return g;
}
export { xform, xdir };
