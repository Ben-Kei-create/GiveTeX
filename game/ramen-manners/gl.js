// A small WebGL2 renderer for flat-shaded low-poly scenes: vertex-coloured meshes, canvas textures,
// point lights, a sky/ground light, fog, soft points (steam, fat snow), then bloom and a lens pass
// that does the psychedelic warping, colour drift, vignette and grain.
import { mul, perspective, viewFrom } from './math.js?v=5';

export const MAX_LIGHTS = 12;

const MAIN_VS = `#version 300 es
in vec3 aP; in vec3 aN; in vec3 aC; in vec2 aUV;
uniform mat4 uVP, uM; uniform float uTime, uWob;
out vec3 vW; out vec3 vN; out vec3 vC; out vec2 vUV;
void main(){
  vec4 w = uM * vec4(aP, 1.0);
  if (uWob > 0.0) {
    w.x += sin(w.y * 2.3 + uTime * 1.7 + w.z * 0.7) * uWob * 0.06;
    w.y += sin(w.x * 1.9 - uTime * 1.3) * uWob * 0.04;
    w.z += cos(w.y * 2.1 + uTime * 1.1 + w.x * 0.5) * uWob * 0.06;
  }
  vW = w.xyz; vN = mat3(uM) * aN; vC = aC; vUV = aUV;
  gl_Position = uVP * w;
}`;
const MAIN_FS = `#version 300 es
precision highp float;
in vec3 vW; in vec3 vN; in vec3 vC; in vec2 vUV;
uniform vec3 uSky, uGround, uFog, uCam, uTint;
uniform float uFogNear, uFogFar, uFogMax, uEmis, uAlpha, uUseTex, uOut, uTime, uHueObj, uDetail;
uniform int uNL;
uniform vec4 uLP[${MAX_LIGHTS}]; // xyz pos, w range
uniform vec3 uLC[${MAX_LIGHTS}];
uniform sampler2D uTex;
out vec4 o;
vec3 hue(vec3 c, float a){ const vec3 k = vec3(0.57735); float ca = cos(a); return c * ca + cross(k, c) * sin(a) + k * dot(k, c) * (1.0 - ca); }
// surface detail with no image files: wood grain, floor tiles, asphalt grit, plaster stains, brushed steel, grime
float h3(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
float detailMul(vec3 c, vec3 p, vec3 n, float dist){
  float amp = 1.0 - smoothstep(4.0, 15.0, dist);
  if (amp <= 0.0) return 1.0;
  float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)), sat = mx > 0.001 ? (mx - mn) / mx : 0.0;
  float grime = vn(p * 3.1) * 0.6 + vn(p * 9.7) * 0.4;
  float m = 0.93 + 0.12 * grime;
  vec3 an = abs(n);
  bool inShop = p.x > -6.45 && p.x < 6.45 && p.z > -5.2 && p.z < 2.95;
  if (an.y > 0.9 && p.y < 0.08) {
    if (inShop) { m *= 0.86 + 0.16 * vn(p * 2.3) + 0.08 * vn(p * 23.0) * (1.0 - smoothstep(1.5, 5.0, dist)); }
    else { m *= 0.82 + 0.3 * vn(p * 40.0) * (1.0 - smoothstep(2.0, 7.0, dist)) + 0.1 * vn(p * 0.9); }
  } else if (c.r > c.g * 1.12 && c.g > c.b * 1.05 && sat > 0.25 && sat < 0.78 && mx < 0.85) {
    vec2 q = an.y > 0.5 ? p.xz : (an.x > an.z ? p.zy : p.xy);
    float w = sin(q.y * 55.0 + vn(vec3(q.x * 1.5, q.y * 18.0, 0.0)) * 7.0);
    m *= 0.9 + 0.09 * w + 0.05 * (vn(vec3(q.x * 0.7, q.y * 6.0, 2.0)) - 0.5);
  } else if (sat < 0.25 && mx > 0.5) {
    m *= 0.84 + 0.16 * smoothstep(0.15, 0.75, vn(p * 1.6 + 3.0)) - 0.05 * smoothstep(0.6, 0.9, vn(p * 6.0));
  } else if (sat < 0.12) {
    m *= 0.9 + 0.12 * vn(vec3(p.x * 70.0, p.y * 3.0, p.z * 3.0)) * (1.0 - smoothstep(1.5, 5.0, dist));
  }
  return mix(1.0, m, amp * uDetail);
}
void main(){
  vec3 base = vC * uTint; float a = uAlpha;
  if (uDetail > 0.0) base *= detailMul(vC, vW, normalize(vN), length(vW - uCam));
  if (uUseTex > 0.5) { vec4 t = texture(uTex, vUV); if (t.a < 0.04) discard; base *= t.rgb; a *= t.a; }
  if (uHueObj != 0.0) base = max(hue(base, uHueObj), 0.0);
  vec3 n = normalize(vN);
  vec3 L = mix(uGround, uSky, n.y * 0.5 + 0.5);
  for (int i = 0; i < ${MAX_LIGHTS}; i++) {
    if (i >= uNL) break;
    vec3 d = uLP[i].xyz - vW; float dist = length(d);
    float r = uLP[i].w; float q = clamp(1.0 - pow(dist / r, 4.0), 0.0, 1.0);
    float att = q * q / (1.0 + dist * dist * 0.9);
    L += uLC[i] * att * max(dot(n, d / dist), 0.0);
  }
  vec3 c = mix(base * L, base, uEmis);
  float f = smoothstep(uFogNear, uFogFar, length(vW - uCam)) * uFogMax;
  c = mix(c, uFog, f);
  o = vec4(c * uOut, a);
}`;
const PTS_VS = `#version 300 es
in vec3 aP; in float aS; in vec3 aC;
uniform mat4 uVP; uniform float uScale;
out vec3 vC; out float vA;
void main(){ vec4 p = uVP * vec4(aP, 1.0); gl_Position = p; gl_PointSize = clamp(aS * uScale / max(p.w, 0.1), 1.0, 64.0); vC = aC; vA = clamp(2.0 - p.w * 0.04, 0.0, 1.0); }`;
const PTS_FS = `#version 300 es
precision mediump float; in vec3 vC; in float vA; uniform float uOut, uSoft; out vec4 o;
void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d); if (r > 0.5) discard; float a = mix(1.0, smoothstep(0.5, 0.0, r), uSoft) * vA; o = vec4(vC * uOut, a); }`;
const QUAD_VS = `#version 300 es
in vec2 aP; out vec2 vUV; void main(){ vUV = aP * 0.5 + 0.5; gl_Position = vec4(aP, 0.0, 1.0); }`;
const BRIGHT_FS = `#version 300 es
precision mediump float; in vec2 vUV; uniform sampler2D uT; uniform float uIn, uThr; out vec4 o;
void main(){ vec3 c = texture(uT, vUV).rgb * uIn; float l = max(c.r, max(c.g, c.b)); o = vec4(c * smoothstep(uThr, uThr + 0.6, l), 1.0); }`;
const BLUR_FS = `#version 300 es
precision mediump float; in vec2 vUV; uniform sampler2D uT; uniform vec2 uD; out vec4 o;
void main(){ vec3 c = texture(uT, vUV).rgb * 0.227;
  c += (texture(uT, vUV + uD * 1.38).rgb + texture(uT, vUV - uD * 1.38).rgb) * 0.316;
  c += (texture(uT, vUV + uD * 3.23).rgb + texture(uT, vUV - uD * 3.23).rgb) * 0.07; o = vec4(c, 1.0); }`;
const POST_FS = `#version 300 es
precision highp float; in vec2 vUV;
uniform sampler2D uT, uB; uniform float uIn, uTime, uAspect, uWarp, uHue, uChroma, uVig, uGrain, uRed, uFlash, uFade, uSog, uBloom, uSat, uExp, uTV;
out vec4 o;
vec3 hue(vec3 c, float a){ const vec3 k = vec3(0.57735); float ca = cos(a); return c * ca + cross(k, c) * sin(a) + k * dot(k, c) * (1.0 - ca); }
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 aces(vec3 x){ x *= uExp; return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main(){
  vec2 uv = vUV, d = uv - 0.5; d.x *= uAspect;
  float r = length(d);
  // psychedelic: a slow swirl around the centre and a breathing wave
  float ang = uWarp * 0.9 * smoothstep(0.75, 0.0, r) * sin(uTime * 0.5 + r * 6.0);
  float ca0 = cos(ang), sa0 = sin(ang);
  vec2 dd = vec2(d.x * ca0 - d.y * sa0, d.x * sa0 + d.y * ca0);
  dd *= 1.0 + uWarp * 0.03 * sin(uTime * 1.3 + r * 9.0);
  dd.x += uSog * 0.006 * sin(uv.y * 40.0 + uTime * 3.0);
  uv = vec2(dd.x / uAspect, dd.y) + 0.5;
  float ca = 0.0012 + uChroma * 0.01 + uWarp * 0.004;
  vec2 off = (uv - 0.5) * ca;
  vec3 c = vec3(texture(uT, uv + off).r, texture(uT, uv).g, texture(uT, uv - off).b) * uIn;
  c += texture(uB, uv).rgb * uBloom;
  if (uHue != 0.0) c = max(hue(c, uHue * (1.0 + 0.6 * sin(r * 8.0 - uTime))), 0.0);
  c = aces(c);
  float g = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(g), c, uSat);
  c = mix(c, vec3(g * 1.15, g * 0.25, g * 0.2), uRed);
  // TV look for the opening card and the ending
  c *= 1.0 - uTV * 0.18 * step(0.5, fract(gl_FragCoord.y * 0.5));
  float vig = smoothstep(1.05, 0.25, r);
  c *= mix(1.0, vig, uVig);
  c += (h(vUV * vec2(1213.9, 787.2) + fract(uTime * 7.0)) - 0.5) * uGrain;
  c = mix(c, vec3(1.0), uFlash);
  c *= 1.0 - uFade;
  o = vec4(c, 1.0);
}`;

function compile(gl, vs, fs) {
  const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const p = gl.createProgram();
  gl.attachShader(p, mk(gl.VERTEX_SHADER, vs)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs));
  gl.bindAttribLocation(p, 0, 'aP'); gl.bindAttribLocation(p, 1, 'aN'); gl.bindAttribLocation(p, 1, 'aS'); gl.bindAttribLocation(p, 2, 'aC'); gl.bindAttribLocation(p, 3, 'aUV');
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i); const name = info.name.replace(/\[0\]$/, ''); u[name] = gl.getUniformLocation(p, info.name); }
  return { p, u };
}

// which objects get the surface detail: plain lit meshes (not pictures, lights, glass, or ones that opt out)
export const detailOf = (o) => (o.detail ?? ((o.tex || o.texCanvas) || (o.emis || 0) > 0.3 || o.blend ? 0 : 1));
export class Renderer {
  constructor(canvas, opt = {}) {
    const gl = canvas.getContext('webgl2', { antialias: opt.antialias !== false, alpha: false, depth: true, powerPreference: 'high-performance' });
    if (!gl) throw new Error('no webgl2');
    this.gl = gl; this.canvas = canvas;
    this.hdr = !!gl.getExtension('EXT_color_buffer_float');
    gl.getExtension('OES_texture_float_linear');
    this.main = compile(gl, MAIN_VS, MAIN_FS);
    this.pts = compile(gl, PTS_VS, PTS_FS);
    this.bright = compile(gl, QUAD_VS, BRIGHT_FS);
    this.blur = compile(gl, QUAD_VS, BLUR_FS);
    this.post = compile(gl, QUAD_VS, POST_FS);
    // fullscreen triangle pair
    this.quadVao = gl.createVertexArray(); gl.bindVertexArray(this.quadVao);
    const qb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, qb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    this.white = this.texture(null);
    this.vp = new Float32Array(16); this.proj = new Float32Array(16); this.view = new Float32Array(16);
    this.w = 0; this.h = 0; this.scale = 1;
  }
  mesh(data) {
    const gl = this.gl, vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    const buf = (arr, loc, size) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0); return b; };
    buf(data.p, 0, 3); buf(data.n, 1, 3); buf(data.c, 2, 3);
    if (data.uv) buf(data.uv, 3, 2); else gl.vertexAttrib2f(3, 0, 0);
    gl.bindVertexArray(null);
    return { vao, count: data.count };
  }
  texture(canvas, opt = {}) {
    const gl = this.gl, t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    if (canvas) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255]));
    const wrap = opt.repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    if (canvas) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }
    else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    const ext = gl.getExtension('EXT_texture_filter_anisotropic');
    if (ext && canvas) gl.texParameterf(gl.TEXTURE_2D, ext.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    return t;
  }
  updateTexture(t, canvas) {
    const gl = this.gl; gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas); gl.generateMipmap(gl.TEXTURE_2D);
  }
  points(max) {
    const gl = this.gl, vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    const data = new Float32Array(max * 7), b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 28, 12);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 28, 16);
    gl.bindVertexArray(null);
    return { vao, buf: b, data, n: 0, max };
  }
  target(w, h, hdr) {
    const gl = this.gl, fb = gl.createFramebuffer(), t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    if (hdr && this.hdr) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    let rb = null;
    if (hdr !== undefined && hdr !== 'nodepth') {
      rb = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, rb);
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return { fb, t, rb, w, h };
  }
  drop(tg) { if (!tg) return; const gl = this.gl; gl.deleteFramebuffer(tg.fb); gl.deleteTexture(tg.t); if (tg.rb) gl.deleteRenderbuffer(tg.rb); }
  resize(w, h, scale) {
    w = Math.max(2, Math.floor(w * scale)); h = Math.max(2, Math.floor(h * scale));
    if (w === this.w && h === this.h) return;
    this.w = w; this.h = h; this.canvas.width = w; this.canvas.height = h;
    ['sceneT', 'b1', 'b2'].forEach((k) => this.drop(this[k]));
    this.sceneT = this.target(w, h, true);
    const bw = Math.max(2, w >> 2), bh = Math.max(2, h >> 2);
    this.b1 = this.target(bw, bh, 'nodepth'); this.b2 = this.target(bw, bh, 'nodepth');
  }
  // scene: { objects, lights, sky, ground, fog, fogNear, fogFar, fogMax, points:[{p, soft, additive}] }
  // cam: { pos, yaw, pitch, roll, fov }, fx: post settings
  render(scene, cam, fx, time) {
    const gl = this.gl, M = this.main, U = M.u;
    const outScale = this.hdr ? 1 : 0.5;
    perspective(cam.fov, this.w / this.h, 0.05, 260, this.proj);
    viewFrom(cam.pos, cam.yaw, cam.pitch, cam.roll || 0, this.view);
    mul(this.proj, this.view, this.vp);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.sceneT.fb);
    gl.viewport(0, 0, this.w, this.h);
    const f = scene.fog;
    gl.clearColor(f[0] * outScale, f[1] * outScale, f[2] * outScale, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
    gl.useProgram(M.p);
    gl.uniformMatrix4fv(U.uVP, false, this.vp);
    gl.uniform3fv(U.uSky, scene.sky); gl.uniform3fv(U.uGround, scene.ground); gl.uniform3fv(U.uFog, scene.fog);
    gl.uniform3fv(U.uCam, cam.pos);
    gl.uniform1f(U.uFogNear, scene.fogNear); gl.uniform1f(U.uFogFar, scene.fogFar); gl.uniform1f(U.uFogMax, scene.fogMax ?? 1);
    gl.uniform1f(U.uOut, outScale); gl.uniform1f(U.uTime, time);
    // nearest lights to the camera
    const ls = scene.lights.filter((l) => l.on !== false && l.i > 0).map((l) => ({ l, d: (l.p[0] - cam.pos[0]) ** 2 + (l.p[1] - cam.pos[1]) ** 2 + (l.p[2] - cam.pos[2]) ** 2 - l.r * l.r * 4 }))
      .sort((a, b) => a.d - b.d).slice(0, MAX_LIGHTS);
    const lp = new Float32Array(MAX_LIGHTS * 4), lc = new Float32Array(MAX_LIGHTS * 3);
    ls.forEach(({ l }, i) => { lp.set([l.p[0], l.p[1], l.p[2], l.r], i * 4); lc.set([l.c[0] * l.i, l.c[1] * l.i, l.c[2] * l.i], i * 3); });
    gl.uniform1i(U.uNL, ls.length); gl.uniform4fv(U.uLP, lp); gl.uniform3fv(U.uLC, lc);
    gl.activeTexture(gl.TEXTURE0); gl.uniform1i(U.uTex, 0);
    const draw = (o) => {
      gl.uniformMatrix4fv(U.uM, false, o.m);
      gl.uniform3fv(U.uTint, o.tint || [1, 1, 1]);
      gl.uniform1f(U.uEmis, o.emis || 0); gl.uniform1f(U.uAlpha, o.alpha ?? 1);
      gl.uniform1f(U.uWob, o.wob || 0); gl.uniform1f(U.uHueObj, o.hue || 0);
      gl.uniform1f(U.uUseTex, o.tex ? 1 : 0);
      gl.uniform1f(U.uDetail, detailOf(o));
      gl.bindTexture(gl.TEXTURE_2D, o.tex || this.white);
      if (o.twoSide) gl.disable(gl.CULL_FACE);
      gl.bindVertexArray(o.mesh.vao); gl.drawArrays(gl.TRIANGLES, 0, o.mesh.count);
      if (o.twoSide) gl.enable(gl.CULL_FACE);
    };
    const trans = [];
    for (const o of scene.objects) { if (!o.visible || !o.mesh) continue; if (o.blend) trans.push(o); else draw(o); }
    if (trans.length) {
      gl.enable(gl.BLEND); gl.depthMask(false);
      for (const o of trans) { gl.blendFunc(gl.SRC_ALPHA, o.blend === 'add' ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA); draw(o); }
      gl.depthMask(true); gl.disable(gl.BLEND);
    }
    // points
    if (scene.points && scene.points.length) {
      const P = this.pts; gl.useProgram(P.p);
      gl.uniformMatrix4fv(P.u.uVP, false, this.vp); gl.uniform1f(P.u.uScale, this.h * 0.5); gl.uniform1f(P.u.uOut, outScale);
      gl.enable(gl.BLEND); gl.depthMask(false);
      for (const ps of scene.points) {
        if (!ps.n) continue;
        gl.blendFunc(gl.SRC_ALPHA, ps.additive ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA);
        gl.uniform1f(P.u.uSoft, ps.soft ? 1 : 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, ps.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, ps.data, 0, ps.n * 7);
        gl.bindVertexArray(ps.vao); gl.drawArrays(gl.POINTS, 0, ps.n);
      }
      gl.depthMask(true); gl.disable(gl.BLEND);
    }
    gl.bindVertexArray(this.quadVao);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
    // bloom
    const inv = 1 / outScale;
    gl.useProgram(this.bright.p);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.b1.fb); gl.viewport(0, 0, this.b1.w, this.b1.h);
    gl.bindTexture(gl.TEXTURE_2D, this.sceneT.t); gl.uniform1i(this.bright.u.uT, 0);
    gl.uniform1f(this.bright.u.uIn, inv); gl.uniform1f(this.bright.u.uThr, fx.thr ?? 0.85);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    gl.useProgram(this.blur.p); gl.uniform1i(this.blur.u.uT, 0);
    for (let k = 0; k < 2; k++) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.b2.fb); gl.bindTexture(gl.TEXTURE_2D, this.b1.t); gl.uniform2f(this.blur.u.uD, (1 + k) / this.b1.w, 0); gl.drawArrays(gl.TRIANGLES, 0, 6);
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.b1.fb); gl.bindTexture(gl.TEXTURE_2D, this.b2.t); gl.uniform2f(this.blur.u.uD, 0, (1 + k) / this.b1.h); gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
    // final
    const Q = this.post, u = Q.u;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.w, this.h);
    gl.useProgram(Q.p);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.sceneT.t); gl.uniform1i(u.uT, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.b1.t); gl.uniform1i(u.uB, 1);
    gl.uniform1f(u.uIn, inv); gl.uniform1f(u.uTime, time % 1000); gl.uniform1f(u.uAspect, this.w / this.h);
    const s = (k, v) => { if (u[k]) gl.uniform1f(u[k], v); };
    s('uWarp', fx.warp || 0); s('uHue', fx.hue || 0); s('uChroma', fx.chroma || 0); s('uVig', fx.vig ?? 0.6); s('uGrain', fx.grain ?? 0.035);
    s('uRed', fx.red || 0); s('uFlash', fx.flash || 0); s('uFade', fx.fade || 0); s('uSog', fx.sog || 0); s('uBloom', fx.bloom ?? 0.9);
    s('uSat', fx.sat ?? 1); s('uExp', fx.exp ?? 1.1); s('uTV', fx.tv || 0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindVertexArray(null);
  }
}
