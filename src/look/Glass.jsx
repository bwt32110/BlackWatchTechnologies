"use client";
import { useEffect, useId, useRef, useState } from "react";

export const canBend = () => {
  let t = navigator.userAgent;
  return (
    /Chrome\/\d+/.test(t) &&
    !/Edg\/1[0-7]\b/.test(t) &&
    matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !matchMedia("(prefers-reduced-transparency: reduce)").matches
  );
};

export function bendMap(t, e, n, r) {
  let i = document.createElement("canvas");
  ((i.width = t), (i.height = e));
  let o = i.getContext("2d");
  if (!o) return "";
  let s = o.createImageData(t, e),
    a = t / 2,
    l = e / 2,
    u = Math.min(n, a, l);
  for (let c = 0; c < e; c++)
    for (let p = 0; p < t; p++) {
      let h = p + 0.5 - a,
        d = c + 0.5 - l,
        v = Math.abs(h) - (a - u),
        m = Math.abs(d) - (l - u),
        N = 0,
        g = 0,
        f;
      if (v > 0 && m > 0) {
        let S = Math.hypot(v, m);
        ((f = u - S), (N = (v / S) * Math.sign(h)), (g = (m / S) * Math.sign(d)));
      } else v > m ? ((f = u - v), (N = Math.sign(h))) : ((f = u - m), (g = Math.sign(d)));
      let y = f < 0 || f > r ? 0 : (1 - f / r) ** 2.2,
        _ = (c * t + p) * 4;
      ((s.data[_] = 128 - N * y * 127), (s.data[_ + 1] = 128 - g * y * 127), (s.data[_ + 2] = 128), (s.data[_ + 3] = 255));
    }
  return (o.putImageData(s, 0, 0), i.toDataURL());
}

export function Glass({ children, className = "", radius = 999, rim = 18, push = 46, blur = 3, style, ...a }) {
  let l = useRef(null),
    u = `g${useId().replace(/\W/g, "")}`,
    [c, setC] = useState(null);
  return (
    useEffect(() => {
      let h = l.current;
      if (!h || !canBend()) return;
      let d = 0,
        v = () => {
          let N = Math.round(h.offsetWidth),
            g = Math.round(h.offsetHeight);
          N > 8 &&
            g > 8 &&
            N * g < 26e4 &&
            setC((f) =>
              f && f.w === N && f.h === g
                ? f
                : {
                    w: N,
                    h: g,
                    url: bendMap(N, g, radius, rim),
                  },
            );
        },
        m = new ResizeObserver(() => {
          (clearTimeout(d), (d = window.setTimeout(v, 120)));
        });
      return (
        v(),
        m.observe(h),
        () => {
          (clearTimeout(d), m.disconnect());
        }
      );
    }, [radius, rim]),
    (
      <div
        ref={l}
        className={`glass ${className}`}
        style={{
          borderRadius: radius,
          ...style,
          ...(c
            ? {
                "--bend": `url(#${u})`,
              }
            : {}),
        }}
        {...a}
      >
        {c && (
          <svg width="0" height="0" className="absolute" aria-hidden={true}>
            <filter
              id={u}
              x="0"
              y="0"
              width={c.w}
              height={c.h}
              filterUnits="userSpaceOnUse"
              primitiveUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feGaussianBlur in="SourceGraphic" stdDeviation={blur} result="soft" />
              <feImage href={c.url} x="0" y="0" width={c.w} height={c.h} preserveAspectRatio="none" result="map" />
              <feDisplacementMap in="soft" in2="map" scale={push} xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </svg>
        )}
        {children}
      </div>
    )
  );
}
