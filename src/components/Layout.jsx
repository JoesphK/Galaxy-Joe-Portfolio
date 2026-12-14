import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { StarBackground } from "./StarBackground";
import { Footer } from "./Footer";

// Scrolls to the top on page changes, or to the element named by the URL hash
// (e.g. /about#skills) once the new page has rendered.
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    // wait a tick so the target page has mounted
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 50);
    return () => clearTimeout(timer);
  }, [pathname, hash, key]);

  return null;
};

// Cloud placement: l/t are % of one tile (a tile is one screen width), w is the
// cloud width in px (capped relative to the viewport), v picks the shape/filter.
// r = aspect ratio, o = opacity, f = mirrored.
const CLOUDS = {
  far: [
    { l: 4, t: 30, w: 220, v: "e", r: 1.8, o: 0.8 },
    { l: 22, t: 8, w: 300, v: "d", r: 3.6, o: 0.55 },
    { l: 44, t: 36, w: 170, v: "e", r: 1.5, o: 0.7, f: 1 },
    { l: 60, t: 4, w: 240, v: "b", r: 2.2, o: 0.75 },
    { l: 84, t: 32, w: 280, v: "d", r: 3.2, o: 0.6, f: 1 },
  ],
  mid: [
    { l: 8, t: 36, w: 340, v: "d", r: 3.4, o: 0.85 },
    { l: 30, t: 10, w: 330, v: "c", r: 1.25, o: 0.95 },
    { l: 56, t: 48, w: 300, v: "e", r: 1.9, o: 0.8, f: 1 },
    { l: 72, t: 18, w: 400, v: "a", r: 2.1, o: 0.9 },
  ],
  near: [
    { l: -2, t: 30, w: 520, v: "a", r: 2.2 },
    { l: 34, t: 4, w: 430, v: "c", r: 1.2, f: 1 },
    { l: 58, t: 38, w: 640, v: "d", r: 3.3 },
    { l: 80, t: 10, w: 460, v: "b", r: 2.0, f: 1 },
  ],
};

const CloudLayer = ({ name }) => (
  <div className={`cloud-layer cloud-${name}`}>
    {[0, 50].map((offset) => (
      <div key={offset} className="cloud-tile" style={{ left: `${offset}%` }}>
        {CLOUDS[name].map((c, i) => (
          <div
            key={i}
            className={`cloud cloud-${c.v}`}
            style={{
              left: `${c.l}%`,
              top: `${c.t}%`,
              width: `min(${c.w}px, ${c.w / 9}vw)`,
              aspectRatio: c.r,
              opacity: c.o ?? 1,
              transform: c.f ? "scaleX(-1) translateZ(0)" : "translateZ(0)",
            }}
          />
        ))}
      </div>
    ))}
  </div>
);

// A Finnish-countryside scene on the hills: forested ridges, a lake, red-ochre
// wooden farmhouses with white trim, saunas, riihi barns and a wooden church.
// Hill shapes mirror the gradients in index.css (rx/ry/cx in %, as in
// "ellipse rx ry at cx 100%"), so houses and trees can sit on their layer's
// crest, and only where that layer is not covered by a nearer one.
const HILL_LAYERS = [
  { name: "far", k: 0.05, tk: 0.07, trees: 40, slope: 28, bush: 0, tuft: 0, rock: 0, pine: 0, gap: 3, haze: 0.55, hills: [[40, 88, 16], [52, 100, 66]], count: 8 },
  { name: "mid", k: 0.08, tk: 0.1, trees: 30, slope: 24, bush: 14, tuft: 0, rock: 2, pine: 0.18, gap: 3.6, haze: 0.22, hills: [[40, 62, 0], [50, 72, 38], [42, 60, 98]], count: 7 },
  { name: "near", k: 0.135, tk: 0.15, trees: 18, slope: 12, bush: 18, tuft: 30, rock: 5, pine: 0.2, gap: 5, haze: 0, hills: [[48, 42, 8], [55, 36, 78]], count: 5 },
];

// Building types: ar = height/width of the box, parts in % of that box.
const KINDS = {
  cottage: { ar: [0.8, 1.0], size: [0.75, 1.05], chim: true, parts: [{ c: "g", l: 0, w: 100, h: 100 }] },
  farmhouse: { ar: [0.75, 0.85], size: [1.0, 1.4], chim: true, parts: [{ c: "g", l: 0, w: 62, h: 100 }, { c: "g", l: 58, w: 42, h: 68 }] },
  sauna: { ar: [0.5, 0.62], size: [0.7, 0.95], chim: true, special: "sauna", parts: [{ c: "l", l: 0, w: 100, h: 100 }] },
  farmstead: { ar: [0.8, 0.95], size: [1.2, 1.6], parts: [{ c: "g", l: 0, w: 35, h: 80 }, { c: "h", l: 33, w: 34, h: 100 }, { c: "l", l: 65, w: 35, h: 62 }] },
  barn: { ar: [0.55, 0.65], size: [1.1, 1.5], parts: [{ c: "h", l: 0, w: 100, h: 100 }] },
  church: { ar: [1.4, 1.6], size: [1.2, 1.5], special: "church", parts: [{ c: "g", l: 0, w: 64, h: 58 }, { c: "s", l: 58, w: 28, h: 100 }] },
};
const MIX = {
  far: [["cottage", 0.45], ["farmstead", 0.2], ["sauna", 0.2], ["barn", 0.15]],
  mid: [["cottage", 0.3], ["farmhouse", 0.2], ["farmstead", 0.15], ["sauna", 0.15], ["barn", 0.15], ["church", 0.05]],
  near: [["cottage", 0.22], ["farmhouse", 0.25], ["farmstead", 0.13], ["sauna", 0.12], ["barn", 0.13], ["church", 0.15]],
};

// Colours as [h, s, l]; far layers are hazed toward the sky colour.
const PALETTE = {
  light: {
    // Falu red dominates, then ochre / yellow, white and weathered grey
    walls: [[8, 55, 36], [6, 52, 40], [10, 50, 32], [8, 55, 36], [42, 72, 60], [46, 68, 66], [40, 20, 94], [150, 8, 72], [205, 22, 78]],
    roofs: [[220, 8, 22], [220, 6, 30], [10, 38, 28], [100, 28, 30], [150, 10, 34]],
    church: { wall: [40, 18, 94], roof: [150, 24, 22] },
    sauna: { wall: [24, 32, 24], roof: [100, 30, 30] },
    spruce: [[158, 34, 24], [150, 38, 20], [165, 30, 28]],
    birch: [[88, 46, 46], [96, 40, 40]],
    haze: [212, 30, 80],
  },
  dark: {
    walls: [[5, 28, 14], [8, 30, 12], [250, 22, 17], [42, 25, 16], [215, 20, 15]],
    // snow-capped roofs, dark frosted spruce, hazy teal distance
    roofs: [[205, 22, 38], [210, 20, 33], [200, 18, 40]],
    church: { wall: [250, 20, 20], roof: [205, 22, 42] },
    sauna: { wall: [20, 20, 10], roof: [205, 20, 36] },
    spruce: [[195, 34, 9], [200, 30, 8], [190, 32, 11]],
    birch: [[200, 20, 17]],
    haze: [205, 32, 28],
  },
};
const mixHsl = ([h1, s1, l1], [h2, s2, l2], t) => {
  const dh = ((h2 - h1 + 540) % 360) - 180; // shortest way around the hue wheel
  return `hsl(${Math.round((h1 + dh * t + 360) % 360)} ${Math.round(s1 + (s2 - s1) * t)}% ${Math.round(l1 + (l2 - l1) * t)}%)`;
};

const crest = (hills, x) =>
  Math.max(
    0,
    ...hills.map(([rx, ry, cx]) => {
      const t = (x - cx) / rx;
      return Math.abs(t) >= 1 ? 0 : (ry / 100) * 0.98 * Math.sqrt(1 - t * t);
    })
  );

const buildScene = () => {
  let seed = 777;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const between = ([a, b]) => a + rand() * (b - a);
  const kindFor = (layer) => {
    let r = rand();
    for (const [name, w] of MIX[layer]) {
      if ((r -= w) <= 0) return name;
    }
    return "cottage";
  };

  const houses = {};
  const extras = {};
  HILL_LAYERS.forEach((layer, li) => {
    const nearer = HILL_LAYERS.slice(li + 1);
    // is a point at height y on this layer's slope in view (not behind a nearer hill)?
    const visibleAt = (x, y) =>
      x > 2 && x < 98 && crest(layer.hills, x) > y && nearer.every((n) => crest(n.hills, x) < y - 0.01);
    const crestAt = (x, min) => {
      const y = crest(layer.hills, x);
      if (x < 2 || x > 98 || y < min) return 0;
      if (nearer.some((n) => crest(n.hills, x) >= y - 0.02)) return 0;
      return y;
    };

    const placed = [];
    const tryHouse = (x) => {
      const y = crestAt(x, 0.12);
      if (!y || placed.some((p) => Math.abs(p.x - x) < layer.gap)) return false;
      const kind = kindFor(layer.name);
      const K = KINDS[kind];
      placed.push({
        x,
        y,
        kind,
        s: between(K.size),
        ar: between(K.ar),
        lit: rand() < 0.65 ? 0.6 + rand() * 0.4 : 0,
        parts: K.parts.map(() => ({ w: Math.floor(rand() * 100), r: Math.floor(rand() * 100) })),
        roof: Math.floor(rand() * 100),
      });
      return true;
    };
    for (let tries = 0; placed.length < layer.count && tries < 500; tries++) {
      const x = 3 + rand() * 94;
      if (tryHouse(x) && rand() < 0.4) tryHouse(x + layer.gap + 0.4 + rand() * 1.5); // a neighbour
    }
    houses[layer.name] = placed;

    const nearHouse = (x, d) => placed.some((p) => Math.abs(p.x - x) < d);
    const treeKind = () => {
      const r = rand();
      if (r < layer.pine) return "pine";
      if (r < layer.pine + 0.15) return "birch";
      return "spruce";
    };
    const tree = (x, y, size) => ({ x, y, s: size, kind: treeKind(), c: Math.floor(rand() * 100) });

    // trees on the slopes (behind) and along the crest, leaving clearings
    const slope = [];
    for (let tries = 0; slope.length < layer.slope && tries < 800; tries++) {
      const x = 2 + rand() * 96;
      const y = crest(layer.hills, x) * (0.3 + rand() * 0.55);
      if (!visibleAt(x, y) || nearHouse(x, 2.4)) continue;
      slope.push(tree(x, y, 0.55 + rand() * 0.4));
    }
    const forest = [];
    for (let tries = 0; forest.length < layer.trees && tries < 800; tries++) {
      const x = 2 + rand() * 96;
      const y = crestAt(x, 0.08);
      if (!y || nearHouse(x, 2.4) || forest.some((f) => Math.abs(f.x - x) < 1.1)) continue;
      forest.push(tree(x, y - rand() * 0.04, 0.7 + rand() * 0.6));
    }
    const scatter = (n, minY, maxY, make) => {
      const out = [];
      for (let tries = 0; out.length < n && tries < 600; tries++) {
        const x = 2 + rand() * 96;
        const y = crest(layer.hills, x) * (minY + rand() * (maxY - minY));
        if (!visibleAt(x, y) || nearHouse(x, 1.8)) continue;
        out.push(make(x, y));
      }
      return out;
    };
    extras[layer.name] = {
      slope,
      forest,
      bushes: scatter(layer.bush, 0.25, 1.0, (x, y) => ({ x, y, s: 0.7 + rand() * 0.7, c: Math.floor(rand() * 100) })),
      tufts: scatter(layer.tuft, 0.97, 1.0, (x, y) => ({ x, y, s: 0.6 + rand() * 0.8 })),
      rocks: scatter(layer.rock, 0.3, 0.95, (x, y) => ({ x, y, s: 0.6 + rand() * 0.9 })),
    };
  });
  return { houses, extras };
};
const SCENE = buildScene();

const Hills = ({ className, theme }) => {
  const pal = PALETTE[theme];
  const roofFor = (h, pi, layer) => {
    const K = KINDS[h.kind];
    const base =
      K.special === "church" ? pal.church.roof
      : K.special === "sauna" ? pal.sauna.roof
      : pal.roofs[(h.kind === "farmstead" ? h.parts[pi].r : h.roof) % pal.roofs.length];
    return mixHsl(base, pal.haze, layer.haze);
  };
  const wallFor = (h, pi, layer) => {
    const K = KINDS[h.kind];
    const base =
      K.special === "church" ? pal.church.wall
      : K.special === "sauna" ? pal.sauna.wall
      : pal.walls[h.parts[pi].w % pal.walls.length];
    return mixHsl(base, pal.haze, layer.haze);
  };
  const treeEl = (t, i, layer, key) => {
    const list = t.kind === "birch" ? pal.birch : pal.spruce;
    const style = {
      left: `${t.x}%`,
      "--hh": t.y,
      "--tk": layer.tk * t.s,
      "--tc": mixHsl(list[t.c % list.length], pal.haze, layer.haze),
    };
    return (
      <b key={`${key}${i}`} className={`tree ${t.kind === "spruce" ? "" : t.kind}`} style={style} />
    );
  };

  return (
    <div className={`hills ${className}`} aria-hidden="true">
      {HILL_LAYERS.map((layer) => {
        const ex = SCENE.extras[layer.name];
        return (
          <div key={layer.name} className={`hills-layer hl-${layer.name}`}>
            {ex.slope.map((t, i) => treeEl(t, i, layer, "s"))}
            {ex.bushes.map((b, i) => (
              <b
                key={`b${i}`}
                className="bush"
                style={{
                  left: `${b.x}%`,
                  "--hh": b.y,
                  "--bk": layer.tk * 0.55 * b.s,
                  "--tc": mixHsl(pal.spruce[b.c % pal.spruce.length], pal.haze, layer.haze * 0.6),
                }}
              />
            ))}
            {ex.rocks.map((r, i) => (
              <b key={`r${i}`} className="rock" style={{ left: `${r.x}%`, "--hh": r.y, "--bk": layer.tk * 0.35 * r.s }} />
            ))}
            {ex.forest.map((t, i) => treeEl(t, i, layer, "t"))}
            {SCENE.houses[layer.name].map((h, i) => {
              const K = KINDS[h.kind];
              return (
                <i
                  key={i}
                  className="house"
                  style={{ left: `${h.x}%`, "--hh": h.y, "--k": layer.k * h.s, "--ar": h.ar, "--lit": h.lit }}
                >
                  {K.chim && <b className="chim" style={{ "--roof": roofFor(h, 0, layer) }} />}
                  {K.parts.map((part, pi) => (
                    <b
                      key={pi}
                      className={`p ${part.c}`}
                      style={{
                        left: `${part.l}%`,
                        width: `${part.w}%`,
                        height: `${part.h}%`,
                        "--wall": wallFor(h, pi, layer),
                        "--roof": roofFor(h, pi, layer),
                      }}
                    />
                  ))}
                </i>
              );
            })}
            {ex.tufts.map((t, i) => (
              <b key={`g${i}`} className="tuft" style={{ left: `${t.x}%`, "--hh": t.y, "--bk": layer.tk * 0.22 * t.s }} />
            ))}
            {layer.name === "mid" && <div className="hl-lake" style={{ position: "absolute", inset: 0 }} />}
          </div>
        );
      })}
    </div>
  );
};

export const Layout = () => (
  <div className="min-h-screen flex flex-col bg-background text-foreground overflow-x-hidden">
    <ScrollManager />
    <StarBackground />
    <div className="sky" aria-hidden="true">
      <svg width="0" height="0" style={{ position: "absolute" }} focusable="false">
        <defs>
          {[1, 2, 3, 4].map((n) => (
            <filter key={n} id={`cloud-fx-${n}`} x="-25%" y="-40%" width="150%" height="180%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency={[0.011, 0.014, 0.009, 0.017][n - 1]}
                numOctaves="5"
                seed={[7, 23, 41, 59][n - 1]}
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale={[90, 90, 110, 60][n - 1]}
                xChannelSelector="R"
                yChannelSelector="G"
                result="shape"
              />
              <feGaussianBlur in="shape" stdDeviation="1.6" />
            </filter>
          ))}
        </defs>
      </svg>
      <CloudLayer name="far" />
      <CloudLayer name="mid" />
      <CloudLayer name="near" />
    </div>
    <Hills className="hills-light" theme="light" />
    <Hills className="hills-dark" theme="dark" />
    <Navbar />
    <main className="flex-1 relative z-10">
      <Outlet />
    </main>
    <Footer />
  </div>
);
