// Draws the toto ride: two pictures of the street with their depth, and the road between them (WebGL 2).
var w = (o, s, u = 1) => [o[0] + s[0] * u, o[1] + s[1] * u, o[2] + s[2] * u],
  T = (o, s) => [o[0] - s[0], o[1] - s[1], o[2] - s[2]],
  ke = (o) => Math.hypot(o[0], o[1], o[2]),
  O = (o, s, u) => o + (s - o) * u,
  ne = (o, s, u) => [O(o[0], s[0], u), O(o[1], s[1], u), O(o[2], s[2], u)],
  re = (o) => {
    let s = ke(o) || 1;
    return [o[0] / s, o[1] / s, o[2] / s];
  },
  _e = (o, s) => [o[1] * s[2] - o[2] * s[1], o[2] * s[0] - o[0] * s[2], o[0] * s[1] - o[1] * s[0]],
  B = (o, s, u) => {
    let v = Math.min(1, Math.max(0, (u - o) / (s - o)));
    return v * v * (3 - 2 * v);
  },
  ze = (o) => o * o * o * (o * (o * 6 - 15) + 10),
  de = (o, s, u) => {
    let v = re(ne(o.f, s.f, u)),
      W = re(_e(v, re(ne(o.u, s.u, u)))),
      e = _e(W, v);
    return { r: W, u: e, f: v, k: [0, 1, 2, 3].map((y) => O(o.k[y], s.k[y], u)) };
  },
  De = `#version 300 es
out vec2 at; void main() { at = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(at * 2. - 1., 0., 1.); }`,
  Ie = `#version 300 es
precision highp float; precision highp sampler2D;
in vec2 at; out vec4 ink;
struct Eye { vec3 r, u, f; vec4 k; };
uniform vec4 fit;                       // where on the picture the screen looks
uniform Eye a, b, na, nb;               // the eyes of the two pictures, and the eye now
uniform vec3 ma, mb, ta, tb;            // how far the eye has moved from each picture: past the street, and past the toto
uniform sampler2D pa, fa, pb, fb;
uniform float share, la, lb; uniform vec2 smear; uniform bool two;
const float NEAR = 1. / 6.;
vec2 on(Eye e, vec3 q, out float z) { z = max(dot(e.f, q), 1e-4); return vec2(e.k.x * dot(e.r, q) / z + e.k.y, e.k.z * dot(e.u, q) / z + e.k.w); }
float near(sampler2D t, vec2 p) { return texture(t, vec2(clamp(p.x, .004, .996) * .5, 1. - p.y)).r; }
float rides(sampler2D t, vec2 p) { return texture(t, vec2(.5 + clamp(p.x, .004, .996) * .5, 1. - p.y)).r; }
vec3 pic(sampler2D t, vec2 p, float lod) { return textureLod(t, vec2(p.x, 1. - p.y), lod).rgb; }
vec3 ray(Eye e, vec2 p) { return e.f + e.r * (p.x - e.k.y) / e.k.x + e.u * (p.y - e.k.w) / e.k.z; }
float inside(vec2 p) { vec2 q = min(p, 1. - p); return smoothstep(-.002, .012, min(q.x, q.y)); }

/**
 * Walk along the line of sight, from near to far, until it meets something in the picture. A line that slips behind the edge of a post or
 * a roof goes on; if what it would have met is hidden there, the nearest thing found stands in and counts for little.
 */
vec4 street(Eye e, Eye now, vec3 move, sampler2D t, sampler2D f, float lod, vec2 p0) {
  vec3 d = ray(now, p0); float z, sure = 0., deep = 0.; vec2 p = on(e, d, z), best = p;
  if (dot(move, move) > 1e-7) {
    float s = NEAR, step = NEAR / float(STEPS), least = 9.; bool front = true;
    for (int i = 0; i <= STEPS; i++) {
      p = on(e, move * s + d, z); float gap = near(f, p) - s / z / NEAR;
      if (gap >= 0.) {
        if (gap < least) { least = gap; best = p; deep = s; }
        if (front) {
          float lo = s, hi = min(NEAR, s + step);
          for (int n = 0; n < 5; n++) { float m = (lo + hi) * .5; p = on(e, move * m + d, z); if (near(f, p) >= m / z / NEAR) lo = m; else hi = m; }
          p = on(e, move * lo + d, z); gap = near(f, p) - lo / z / NEAR;
          if (gap < .02) { best = p; deep = lo; sure = 1. - gap * 30.; break; }
        }
        front = false;
      } else front = true;
      s = max(0., s - step);
    }
  } else { sure = 1.; deep = near(f, p) * NEAR; }
  sure *= inside(best) * (1. - smoothstep(.2, .7, rides(f, best)));
  if (rides(f, best) > .06)  // the toto stands in front here: borrow the road beside it
    for (int i = 1; i < 16; i++) { float w = float(i) * .022; if (rides(f, best + vec2(w, 0.)) < .06) { best.x += w; break; } if (rides(f, best - vec2(w, 0.)) < .06) { best.x -= w; break; } }
  vec3 c = pic(t, best, lod);
  if (dot(smear, smear) > 1e-7) { for (int i = 1; i < 7; i++) { float w = float(i) / 6. - .5; c += pic(t, best + smear * w * (.25 + deep / NEAR), lod); } c /= 7.; }
  return vec4(c, sure);
}
vec4 toto(Eye e, Eye now, vec3 move, sampler2D t, sampler2D f, float lod, vec2 p0) {
  vec3 d = ray(now, p0); float z; vec2 p = on(e, d, z);
  if (dot(move, move) < .04) { for (int i = 0; i < 3; i++) p = on(e, move * near(f, p) * NEAR * z + d, z); }
  else {  // the eye goes round the toto on the first bend: look for it properly
    float s = NEAR, step = NEAR / float(STEPS), hit = 0.;
    for (int i = 0; i <= STEPS; i++) {
      p = on(e, move * s + d, z);
      if (rides(f, p) > .5 && near(f, p) >= s / z / NEAR) {
        float lo = s, hi = min(NEAR, s + step);
        for (int n = 0; n < 5; n++) { float m = (lo + hi) * .5; vec2 q = on(e, move * m + d, z); if (rides(f, q) > .5 && near(f, q) >= m / z / NEAR) lo = m; else hi = m; }
        vec2 q = on(e, move * lo + d, z); if (near(f, q) - lo / z / NEAR < .05) { p = q; hit = 1.; break; }
      }
      s = max(0., s - step);
    }
    return vec4(pic(t, p, lod), hit * inside(p));
  }
  return vec4(pic(t, p, lod), smoothstep(.3, .7, rides(f, p)) * inside(p));
}
void main() {
  vec2 p = fit.xy + at * fit.zw;
  vec4 s = street(a, na, ma, pa, fa, la, p), v = toto(a, na, ta, pa, fa, la, p); vec3 c = s.rgb;
  if (two) {
    vec4 q = street(b, nb, mb, pb, fb, lb, p), w = toto(b, nb, tb, pb, fb, lb, p); float x = (1. - share) * (s.a + 3e-3), y = share * (q.a + 3e-3);
    c = (s.rgb * x + q.rgb * y) / (x + y);
    v.a *= 1. - smoothstep(.5, 1., share); w.a *= smoothstep(0., .5, share); x = (1. - share) * v.a + 1e-4; y = share * w.a + 1e-4;
    c = mix(c, (v.rgb * x + w.rgb * y) / (x + y), max(v.a, w.a));
  } else c = mix(c, v.rgb, v.a);
  ink = vec4(c, 1.);
}`,
  Ce = `#version 300 es
precision mediump float; in vec2 at; out vec4 ink; uniform sampler2D t; void main() { ink = vec4(texture(t, at).rgb, 1.); }`,
  Fe = `#version 300 es
uniform float time, px, drive, ratio; out float alpha; out float blur;
float h(float n) { return fract(sin(n * 91.345) * 47453.5453); }
void main() {
  float i = float(gl_VertexID) + 1., a = h(i), b = h(i + 40.3), d = pow(h(i + 9.1), 2.6), v = mix(.045, .17, d) * mix(.8, 1.2, a);
  float x = fract(a * 7. + time * mix(.008, .03, d) - drive * mix(.12, 1.5, d) + sin(time * (.35 + b) + b * 40.) * .009 / ratio), y = 1. - fract(b * 5. + time * v);
  gl_Position = vec4(x * 2.3 - 1.15, y * 2.2 - 1.1, 0., 1.); gl_PointSize = px * mix(2., 13., d); alpha = mix(.75, .34, smoothstep(.1, 1., d)); blur = smoothstep(.0, .5, d);
}`,
  Xe = `#version 300 es
precision mediump float; in float alpha; in float blur; out vec4 ink; uniform float light;
void main() { float r = length(gl_PointCoord - .5) * 2., k = (1. - smoothstep(mix(.35, .1, blur), 1., r)) * alpha * light; ink = vec4(k); }`;
async function Ge(o, { low: s = !1, still: u = !1, snow: v = !0, ready: W } = {}) {
  let e = o.getContext("webgl2", { alpha: !1, antialias: !1, powerPreference: "high-performance" });
  if (!e) throw new Error("no webgl2");
  let y = await fetch("/ride/views.json", { cache: "no-cache" }).then((t) => {
      if (!t.ok) throw new Error("no views");
      return t.json();
    }),
    ae = (t, r) => {
      let i = e.createProgram();
      for (let [a, m] of [
        [e.VERTEX_SHADER, t],
        [e.FRAGMENT_SHADER, r],
      ]) {
        let f = e.createShader(a);
        if ((e.shaderSource(f, m), e.compileShader(f), !e.getShaderParameter(f, e.COMPILE_STATUS)))
          throw new Error(e.getShaderInfoLog(f) ?? "shader");
        e.attachShader(i, f);
      }
      if ((e.linkProgram(i), !e.getProgramParameter(i, e.LINK_STATUS))) throw new Error(e.getProgramInfoLog(i) ?? "link");
      let n = new Map();
      return { p: i, u: (a) => (n.has(a) || n.set(a, e.getUniformLocation(i, a)), n.get(a)) };
    },
    p = ae(De, Ie.replace(/STEPS/g, s ? "18" : "26")),
    be = ae(De, Ce),
    N = ae(Fe, Xe);
  e.bindVertexArray(e.createVertexArray());
  let ie = (t) => {
      let r = e.createTexture();
      return (
        e.bindTexture(e.TEXTURE_2D, r),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, t ? e.LINEAR_MIPMAP_LINEAR : e.LINEAR),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR),
        r
      );
    },
    se = ie(!1),
    Ne = e.createFramebuffer(),
    fe = [10, 6, 6, 6, 6, 6, 6, 6],
    R = fe.reduce((t, r) => [...t, t[t.length - 1] + r + 1], [0]),
    ce = (t) => {
      let r = Math.min(7, Math.floor(t));
      return R[r] + ze(t - r) * (fe[r] + 1);
    },
    ge = (t) =>
      t
        .map(([r, ...i]) => {
          let [n, a] = r.split("-").map(Number),
            m = (f) => [i[f], i[f + 1], i[f + 2]];
          return {
            id: r,
            g: (R[n] ?? R[8]) + a,
            stop: a === 0,
            c: m(1),
            r: m(4),
            u: m(7),
            f: m(10),
            k: i.slice(13, 17),
            toto: m(17),
            state: 0,
            wide: 1,
          };
        })
        .sort((r, i) => r.g - i.g),
    P = { w: ge(y.w), t: ge(y.t) },
    M = !1,
    me = !0,
    g = "w",
    A = 0,
    V = 0,
    L = 1,
    _ = 0,
    d = 0,
    x = !0,
    ue = 0,
    $ = 0,
    H = 0,
    Ee = 0,
    U = 0,
    Y = !1,
    ve = !1,
    le = !1,
    j = { x: 0, y: 0 },
    E = { x: 0, y: 0 },
    xe = navigator.connection,
    Ve = u || !y.between || xe?.saveData === !0 || /2g|3g/.test(xe?.effectiveType ?? ""),
    we = s ? 14 : 22,
    Se = s ? 3 : 5,
    pe = () => P[g].filter((t) => t.state === 2),
    he = (t) => {
      (t.pic && e.deleteTexture(t.pic), t.far && e.deleteTexture(t.far), (t.pic = t.far = void 0), (t.state = 0));
    },
    Pe = async (t, r) => {
      ((t.state = 1), ue++);
      try {
        let i = async (f) =>
            createImageBitmap(
              await fetch(`/ride/${r}/${f}.webp?v=${y.v}`).then((c) => {
                if (!c.ok) throw new Error(f);
                return c.blob();
              }),
              { colorSpaceConversion: "none", premultiplyAlpha: "none" },
            ),
          [n, a] = await Promise.all([i(t.id), i(`${t.id}-far`)]);
        if (M || r !== g) {
          t.state = 0;
          return;
        }
        ((t.pic = ie(!0)),
          e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, n),
          e.generateMipmap(e.TEXTURE_2D),
          (t.far = ie(!1)),
          e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, a),
          (t.wide = n.width),
          n.close(),
          a.close(),
          (t.state = 2),
          (x = !0));
        let m = pe();
        if (m.length > we) {
          let f = ce(d);
          (m.sort((c, l) => Math.abs(l.g - f) - Math.abs(c.g - f)), m[0] !== t && he(m[0]));
        }
      } catch {
        ((t.state = 3),
          (t.tries = (t.tries || 0) + 1),
          window.setTimeout(() => {
            (t.state === 3 && t.tries < 5 && (t.state = 0), M || K());
          }, 4e3 * t.tries));
      } finally {
        (ue--, M || (K(), S()));
      }
    },
    K = () => {
      if (M || !A) return;
      let t = P[g],
        r = ce(_),
        i = Math.min(8, Math.floor(_ + 1e-6)),
        n = [],
        a = (c) => t.find((l) => l.stop && l.g === R[c]),
        m = (c) => {
          if (Ve || c < 0 || c > 7) return;
          let l = t.filter((b) => !b.stop && b.g > R[c] && b.g < R[c + 1]),
            z = (b) => {
              let D = b.g - R[c],
                k = fe[c] + 1,
                I = 0;
              for (; k > 1.01 && Math.abs(D / k - Math.round(D / k)) > 0.13;) ((k /= 2), I++);
              return I;
            };
          n.push(...l.sort((b, D) => z(b) - z(D)));
        };
      for (let c of [i, i + 1]) {
        let l = a(c);
        l && n.push(l);
      }
      m(i);
      for (let c of [i + 2, i - 1]) {
        let l = a(c);
        l && n.push(l);
      }
      (m(i + 1), m(i - 1));
      let f = a(i + 3);
      f && n.push(f);
      for (let c of n) {
        if (ue >= Se) return;
        c.state === 0 && (Math.abs(c.g - r) < 26 || c.stop) && !(pe().length >= we && Math.abs(c.g - r) > 15) && Pe(c, g);
      }
    },
    J = (t, r) => {
      (e.uniform3fv(p.u(`${t}.r`), r.r),
        e.uniform3fv(p.u(`${t}.u`), r.u),
        e.uniform3fv(p.u(`${t}.f`), r.f),
        e.uniform4fv(p.u(`${t}.k`), r.k));
    },
    Q = (t, r, i) => {
      (e.activeTexture(e.TEXTURE0 + t), e.bindTexture(e.TEXTURE_2D, i), e.uniform1i(p.u(r), t));
    },
    Le = (t) => {
      let r = pe();
      if (!r.length) return !1;
      let i = ce(d),
        n = r[0],
        a = r[r.length - 1];
      for (let h of r) h.g <= i + 1e-4 && (n = h);
      for (let h = r.length - 1; h >= 0; h--) r[h].g >= i - 1e-4 && (a = r[h]);
      (n.g > i && (n = a), a.g < i && (a = n));
      let m = n === a,
        f = m ? 0 : (i - n.g) / (a.g - n.g),
        c = ke(T(a.c, n.c)),
        l = !m && c > 9.5,
        z = t ? L : 1,
        b = Math.max(2, Math.round(A * z)),
        D = Math.max(2, Math.round(V * z));
      (e.activeTexture(e.TEXTURE0),
        e.bindTexture(e.TEXTURE_2D, se),
        e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, b, D, 0, e.RGBA, e.UNSIGNED_BYTE, null),
        e.bindFramebuffer(e.FRAMEBUFFER, Ne),
        e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, se, 0),
        e.viewport(0, 0, b, D),
        e.disable(e.BLEND),
        e.useProgram(p.p));
      let k = g === "w" ? 1.6 : 844 / 1500,
        I = A / V,
        Z = Math.min(1, I / k),
        ye = Math.min(1, k / I);
      e.uniform4f(p.u("fit"), (1 - Z) * (g === "w" ? 0.3 : 0.5), (1 - ye) * (g === "w" ? 0.42 : 0.86), Z, ye);
      let C,
        F,
        X,
        G,
        ee,
        te,
        Re = f,
        Me = 0;
      if (m) ((C = F = n), (X = G = ee = te = [0, 0, 0]));
      else if (l) {
        let h = re(T(a.c, n.c)),
          q = 3.1;
        ((Re = B(0.4, 0.6, f)),
          (Me = Math.exp(-(((f - 0.5) / 0.17) ** 2)) * 0.16),
          (C = de(n, a, Math.min(0.1, 0.1 * B(0, 0.6, f)))),
          (F = de(n, a, 1 - Math.min(0.1, 0.1 * B(0, 0.6, 1 - f)))),
          (X = w([0, 0, 0], h, q * Math.min(1, (f / 0.6) ** 2))),
          (G = w([0, 0, 0], h, -q * Math.min(1, ((1 - f) / 0.6) ** 2))),
          (ee = te = [0, 0, 0]));
      } else {
        C = F = de(n, a, f);
        let h = ne(n.c, a.c, f),
          q = ne(n.toto, a.toto, f);
        ((X = T(h, n.c)), (G = T(h, a.c)), (ee = T(X, T(q, n.toto))), (te = T(G, T(q, a.toto))));
      }
      let Ae = f < 0.5 ? C : F,
        oe = w(w([0, 0, 0], Ae.r, E.x), Ae.u, E.y);
      return (
        J("a", n),
        J("na", C),
        e.uniform3fv(p.u("ma"), w(X, oe)),
        e.uniform3fv(p.u("ta"), w(ee, oe)),
        Q(0, "pa", n.pic),
        Q(1, "fa", n.far),
        J("b", a),
        J("nb", F),
        e.uniform3fv(p.u("mb"), w(G, oe)),
        e.uniform3fv(p.u("tb"), w(te, oe)),
        Q(2, "pb", a.pic),
        Q(3, "fb", a.far),
        e.uniform1f(p.u("share"), Re),
        e.uniform1i(p.u("two"), m ? 0 : 1),
        e.uniform2f(p.u("smear"), Me, 0),
        e.uniform1f(p.u("la"), Math.max(0, Math.log2((n.wide * Z) / b))),
        e.uniform1f(p.u("lb"), Math.max(0, Math.log2((a.wide * Z) / b))),
        e.drawArrays(e.TRIANGLES, 0, 3),
        e.bindFramebuffer(e.FRAMEBUFFER, null),
        !0
      );
    },
    Ue = (t) => {
      if ((($ = 0), M)) return;
      let r = Math.min(0.05, (t - H) / 1e3 || 0.016),
        i = t - H;
      H = t;
      let n = u ? 1 : 1 - Math.exp(-r * 9),
        a = d;
      ((d += (_ - d) * n), Math.abs(_ - d) < 4e-4 && (d = _));
      let m = E.x,
        f = E.y,
        c = 1 - Math.exp(-r * 3.5);
      ((E.x += (j.x - E.x) * c), (E.y += (j.y - E.y) * c));
      let l = d !== a || Math.abs(E.x - m) + Math.abs(E.y - f) > 6e-4;
      ((Ee += d - a),
        l &&
          ((x = !0), (U = i > 27 && i < 200 ? U + 1 : Math.max(0, U - 0.4)), U > 14 && L > 0.5 && ((L = Math.max(0.5, L - 0.15)), (U = 0))),
        !l && le && ((x = !0), (le = !1)),
        x && ((x = !1), (Y = Le(l) || Y), l && L < 1 && (le = !0)),
        Y &&
          (e.viewport(0, 0, A, V),
          e.disable(e.BLEND),
          e.useProgram(be.p),
          e.activeTexture(e.TEXTURE0),
          e.bindTexture(e.TEXTURE_2D, se),
          e.uniform1i(be.u("t"), 0),
          e.drawArrays(e.TRIANGLES, 0, 3),
          v &&
            !u &&
            (e.enable(e.BLEND),
            e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA),
            e.useProgram(N.p),
            e.uniform1f(N.u("time"), (t / 1e3) % 4e3),
            e.uniform1f(N.u("px"), Math.min(2, devicePixelRatio || 1)),
            e.uniform1f(N.u("drive"), Ee),
            e.uniform1f(N.u("ratio"), A / V),
            e.uniform1f(N.u("light"), O(1, 0.62, B(5.4, 6.2, d) * (1 - B(7.3, 8, d)))),
            e.drawArrays(e.POINTS, 0, s ? 210 : 380)),
          ve || ((ve = !0), W?.())),
        me && (!u || l || x) && S());
    },
    S = () => {
      !$ && me && !M && ($ = requestAnimationFrame(Ue));
    },
    Te = {
      go: (t, r) => {
        ((_ = Math.min(8, Math.max(0, t))), r && ((d = _), (x = !0)), K(), S());
      },
      lean: (t, r) => {
        ((j.x = t * 0.3), (j.y = r * 0.12), S());
      },
      run: (t) => {
        ((me = t), (H = performance.now()), t && S());
      },
      size: () => {
        let t = o.getBoundingClientRect(),
          r = Math.min(devicePixelRatio || 1, s ? 1.75 : 2),
          i = Math.round(t.width * r),
          n = Math.round(t.height * r);
        if (!i || !n || (i === A && n === V)) return;
        let a = i / n > 0.95 ? "w" : "t";
        (a !== g &&
          (P[g].forEach((m) => {
            m.state === 2 && he(m);
          }),
          (g = a),
          (Y = !1)),
          (A = o.width = i),
          (V = o.height = n),
          (x = !0),
          K(),
          S());
      },
      dispose: () => {
        ((M = !0),
          cancelAnimationFrame($),
          [...P.w, ...P.t].forEach((t) => {
            t.state === 2 && he(t);
          }),
          e.getExtension("WEBGL_lose_context")?.loseContext());
      },
    };
  return (Te.size(), Te);
}
export { Ge as createRide };
