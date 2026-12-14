import { useEffect, useRef, useState } from "react";

// ---------------------------------------------------------------------------
// Dark-mode night sky: a procedural purple nebula, three layers of twinkling
// stars with realistic colour temperatures, and rare, fast shooting stars.
// Rendered on two canvases (static nebula + animated stars), nothing is shown
// in light mode.
// ---------------------------------------------------------------------------

// Seeded RNG so the sky looks the same on every load / resize.
const mulberry32 = (seed) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const hash = (x, y) => {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

const smooth = (t) => t * t * (3 - 2 * t);
const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

const valueNoise = (x, y) => {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = smooth(x - ix);
  const fy = smooth(y - iy);
  const a = hash(ix, iy);
  const b = hash(ix + 1, iy);
  const c = hash(ix, iy + 1);
  const d = hash(ix + 1, iy + 1);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
};

const fbm = (x, y) => {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  for (let i = 0; i < 5; i++) {
    sum += valueNoise(x, y) * amp;
    norm += amp;
    x = x * 2.02 + 17.3;
    y = y * 2.02 + 9.1;
    amp *= 0.5;
  }
  return sum / norm;
};

// Closeness (0..1) to a diagonal "Milky Way" band across the sky.
const bandAt = (u, v) => {
  const cross = ((u + 0.1) * -0.9 - (v - 0.95) * 1.2) / 1.5;
  const d = Math.abs(cross) / 0.26;
  return Math.exp(-d * d);
};

const mix = (a, b, t) => a + (b - a) * t;

const drawNebula = (canvas, cssW, cssH) => {
  // Low-res render; the browser upscales it smoothly, which is exactly the
  // soft, cloudy look we want (and keeps generation cheap).
  const w = Math.max(64, Math.ceil(cssW / 4));
  const h = Math.max(64, Math.ceil(cssH / 4));
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(w, h);
  const data = img.data;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const px = (x / h) * 1.0;
      const py = y / h;

      // Domain-warped fBm gives wispy, swirling gas rather than blobs.
      const qx = fbm(px * 1.5, py * 1.5 + 3.1);
      const qy = fbm(px * 1.5 + 5.2, py * 1.5 + 1.3);
      const n = fbm(px * 2.2 + 2.2 * qx, py * 2.2 + 2.2 * qy);
      const dust = fbm(px * 4.5 + 9, py * 4.5 + 2);

      const mask = 0.2 + 0.8 * bandAt(u, v);
      let dens = smoothstep(0.36, 0.82, n) * mask;
      dens *= 1 - 0.45 * smoothstep(0.52, 0.82, dust); // dark dust lanes

      const t = Math.min(1, dens * 1.35);
      // indigo -> violet -> magenta-pink
      let r, g, b;
      if (t < 0.55) {
        const k = t / 0.55;
        r = mix(30, 115, k);
        g = mix(20, 58, k);
        b = mix(100, 205, k);
      } else {
        const k = (t - 0.55) / 0.45;
        r = mix(115, 205, k);
        g = mix(58, 95, k);
        b = mix(205, 210, k);
      }

      const i = (y * w + x) * 4;
      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = b;
      data[i + 3] = Math.min(255, dens * 0.62 * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
};

// Realistic stellar colour temperatures (mostly white-ish, a few blue/orange).
const STAR_COLORS = [
  [170, 191, 255], // blue-white (hot)
  [202, 215, 255],
  [248, 247, 255], // white
  [248, 247, 255],
  [255, 244, 232],
  [255, 232, 190], // yellow
  [255, 205, 150], // orange
];

const buildStars = (rand) => {
  const count = Math.min(
    900,
    Math.floor((window.innerWidth * window.innerHeight) / 3200)
  );
  const stars = [];
  while (stars.length < count) {
    const x = rand();
    const y = rand();
    // Stars cluster a little along the Milky Way band.
    if (rand() > 0.45 + 0.55 * bandAt(x, y)) continue;

    const roll = rand();
    // Power-law-ish brightness: most stars are faint, very few are bright.
    const layer = roll < 0.72 ? 0 : roll < 0.94 ? 1 : 2;
    const color = STAR_COLORS[Math.floor(rand() * STAR_COLORS.length)];
    stars.push({
      x,
      y,
      layer,
      r: layer === 0 ? 0.35 + rand() * 0.45 : layer === 1 ? 0.8 + rand() * 0.5 : 1.3 + rand() * 0.9,
      base: layer === 0 ? 0.25 + rand() * 0.35 : layer === 1 ? 0.5 + rand() * 0.3 : 0.8 + rand() * 0.2,
      twinkle: layer === 0 ? 0.15 + rand() * 0.25 : 0.1 + rand() * 0.3,
      speed: 0.6 + rand() * 2.2,
      phase: rand() * Math.PI * 2,
      color,
      drift: [0.25, 0.5, 0.9][layer], // px/sec, farther stars move less
    });
  }
  return stars;
};

const spawnMeteor = (W, H, rand, now) => {
  const fromLeft = rand() < 0.5;
  // 20-50 degrees below horizontal, like a real grazing meteor path.
  const angle = ((20 + rand() * 30) * Math.PI) / 180;
  const dir = fromLeft ? 1 : -1;
  const bright = rand() < 0.15; // occasional fireball
  const speed = bright ? 700 + rand() * 300 : 1000 + rand() * 600;
  const length = bright ? 220 + rand() * 120 : 110 + rand() * 120;
  const dist = bright ? 600 + rand() * 400 : 350 + rand() * 350;
  return {
    x: fromLeft ? rand() * W * 0.6 : W * 0.4 + rand() * W * 0.6,
    y: rand() * H * 0.5,
    dx: Math.cos(angle) * dir,
    dy: Math.sin(angle),
    speed,
    length,
    life: dist / speed,
    start: now,
    bright,
  };
};

export const StarBackground = () => {
  const nebulaRef = useRef(null);
  const starsRef = useRef(null);
  const [isDark, setIsDark] = useState(false);
  // keep animating for a moment after leaving dark so the fade-out is visible
  const [running, setRunning] = useState(false);

  // Follow the .dark class that ThemeToggle puts on <html>.
  useEffect(() => {
    const html = document.documentElement;
    const sync = () => setIsDark(html.classList.contains("dark"));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isDark) {
      setRunning(true);
      return;
    }
    const t = setTimeout(() => setRunning(false), 1200);
    return () => clearTimeout(t);
  }, [isDark]);

  // The nebula is drawn once up front (and on resize), independent of theme,
  // so fading in never has to wait for it.
  useEffect(() => {
    const nebula = nebulaRef.current;
    if (!nebula) return;
    let timer = 0;
    let w = 0;
    let h = 0;
    const draw = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      drawNebula(nebula, w, h);
    };
    draw();
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (Math.abs(window.innerWidth - w) > 1 || Math.abs(window.innerHeight - h) > 150) draw();
      }, 200);
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const nebula = nebulaRef.current;
    const canvas = starsRef.current;
    if (!nebula || !canvas) return;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let W = 0;
    let H = 0;
    let dpr = 1;
    let stars = buildStars(mulberry32(1337));
    let meteor = null;
    let nextMeteor = 0;
    const rand = Math.random;
    let raf = 0;
    let resizeTimer = 0;

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    };

    const drawStar = (s, t) => {
      const wrapW = W + 20;
      const x = ((s.x * W + s.drift * t) % wrapW) - 10;
      const y = s.y * H;
      const tw = 1 - s.twinkle * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      const a = s.base * tw;
      const [r, g, b] = s.color;

      if (s.layer === 2) {
        // soft halo for the brightest stars
        const halo = s.r * 6;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, halo);
        grad.addColorStop(0, `rgba(${r},${g},${b},${0.35 * a})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(x - halo, y - halo, halo * 2, halo * 2);
      }
      ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
      ctx.beginPath();
      ctx.arc(x, y, s.r, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawMeteor = (m, now) => {
      const p = (now - m.start) / m.life;
      if (p >= 1) return false;
      const dist = p * m.life * m.speed;
      const hx = m.x + m.dx * dist;
      const hy = m.y + m.dy * dist;
      // fast fade-in, long fade-out, like atmospheric burn-up
      const env = Math.pow(Math.sin(Math.PI * Math.pow(p, 0.7)), 1.2);
      // tail grows during the first part of the flight
      const len = m.length * Math.min(1, p * 5);
      const tx = hx - m.dx * len;
      const ty = hy - m.dy * len;

      const grad = ctx.createLinearGradient(tx, ty, hx, hy);
      grad.addColorStop(0, "rgba(180,160,255,0)");
      grad.addColorStop(0.7, `rgba(215,205,255,${0.35 * env})`);
      grad.addColorStop(1, `rgba(255,255,255,${0.95 * env})`);

      ctx.lineCap = "round";
      ctx.strokeStyle = grad;
      ctx.lineWidth = m.bright ? 2.2 : 1.4;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(hx, hy);
      ctx.stroke();

      // faint wider glow around the streak
      ctx.globalAlpha = 0.25;
      ctx.lineWidth = m.bright ? 6 : 4;
      ctx.stroke();
      ctx.globalAlpha = 1;

      // bright head
      const hr = m.bright ? 7 : 4;
      const hg = ctx.createRadialGradient(hx, hy, 0, hx, hy, hr);
      hg.addColorStop(0, `rgba(255,255,255,${env})`);
      hg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = hg;
      ctx.fillRect(hx - hr, hy - hr, hr * 2, hr * 2);
      return true;
    };

    const frame = (ms) => {
      const t = ms / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      for (const s of stars) drawStar(s, t);

      if (!meteor && t >= nextMeteor) {
        meteor = spawnMeteor(W, H, rand, t);
      }
      if (meteor && !drawMeteor(meteor, t)) {
        meteor = null;
        nextMeteor = t + 4 + rand() * 6; // one every 4-10 seconds
      }
      raf = requestAnimationFrame(frame);
    };

    resize();
    if (reduceMotion) {
      // single static frame, no drift, twinkle or meteors
      nextMeteor = Infinity;
      frame(0);
      cancelAnimationFrame(raf);
    } else {
      nextMeteor = 2 + rand() * 3;
      raf = requestAnimationFrame(frame);
    }

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        // ignore mobile URL-bar height jitter; only rebuild on real changes
        if (
          Math.abs(window.innerWidth - W) > 1 ||
          Math.abs(window.innerHeight - H) > 150
        ) {
          stars = buildStars(mulberry32(1337));
          resize();
          if (reduceMotion) {
            frame(0);
            cancelAnimationFrame(raf);
          }
        }
      }, 200);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
    };
  }, [running]);

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      style={{ opacity: isDark ? 1 : 0 }}
      aria-hidden="true"
    >
      <canvas
        ref={nebulaRef}
        className="absolute inset-0 w-full h-full animate-nebula-drift"
      />
      <div className="aurora">
        <div className="aurora-band aurora-c" />
        <div className="aurora-band aurora-a" />
        <div className="aurora-band aurora-b" />
      </div>
      <canvas ref={starsRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
