import { Moon, Sun } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export const ThemeToggle = () => {
  // /theme-init.js already applied the saved/default theme before first paint.
  const [isDarkMode, setIsDarkMode] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  const save = (value) => {
    try {
      localStorage.setItem("theme-pref", value);
    } catch {
      /* storage unavailable: theme just won't persist */
    }
  };

  const applyTheme = (dark) => {
    document.documentElement.classList.toggle("dark", dark);
    save(dark ? "dark" : "light");
    setIsDarkMode(dark);
  };

  // The sun drives the change. A bloom of light (or, going dark, of night)
  // grows from the sun's spot in the sky (top-right, see .sky in index.css)
  // BEHIND the hills and the page content, covering the sky. The theme swaps
  // underneath while it covers everything, then the bloom fades away.
  // Only transform/opacity are animated, so it stays on the GPU.
  const busy = useRef(false);
  const toggleTheme = () => {
    const next = !isDarkMode;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (busy.current) return;
    if (reduce) {
      applyTheme(next);
      return;
    }
    busy.current = true;

    // the sun sits at 84% / 11% of the viewport (matches .sky)
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const sx = vw * 0.84;
    const sy = vh * 0.11;
    const reach = Math.hypot(Math.max(sx, vw - sx), Math.max(sy, vh - sy));
    const radius = Math.ceil(reach / 0.78); // opaque out to 78% of the radius

    const bloom = document.createElement("div");
    Object.assign(bloom.style, {
      position: "fixed",
      zIndex: "1", // above the sky/stars (0), below the hills (2) and content (10)
      pointerEvents: "none",
      left: `${sx - radius}px`,
      top: `${sy - radius}px`,
      width: `${radius * 2}px`,
      height: `${radius * 2}px`,
      borderRadius: "50%",
      willChange: "transform, opacity",
      background: next
        ? "radial-gradient(circle closest-side, hsl(262 60% 32%) 0%, hsl(252 55% 18%) 25%, hsl(240 50% 8%) 68%, hsl(240 50% 6%) 78%, hsla(240,50%,6%,0) 100%)"
        : "radial-gradient(circle closest-side, #fff 0%, rgba(255,247,205,0.97) 3%, hsl(46 100% 80%) 9%, hsl(200 85% 84%) 30%, hsl(207 85% 70%) 68%, hsl(210 85% 64%) 78%, hsla(210,85%,64%,0) 100%)",
    });
    document.body.appendChild(bloom);

    const grow = bloom.animate(
      { transform: ["scale(0.02)", "scale(1)"] },
      { duration: 600, easing: "cubic-bezier(0.4, 0, 0.3, 1)", fill: "forwards" }
    );

    // The hills sit in front of the bloom, so they switch themselves the moment
    // the bloom's edge reaches them (html.hills-flip shows the new hills early;
    // it is dropped in the same frame the real theme swaps, so nothing changes).
    const html = document.documentElement;
    const hillTop = vh - Math.min(360, Math.max(160, vh * 0.3));
    const hillDist = Math.hypot(sx - vw / 2, (hillTop + vh) / 2 - sy);
    let flipped = false;
    const watch = () => {
      if (flipped || !bloom.isConnected) return;
      const scale = new DOMMatrix(getComputedStyle(bloom).transform).a;
      if (scale * radius * 0.9 >= hillDist) {
        flipped = true;
        html.classList.add("hills-flip");
        return;
      }
      requestAnimationFrame(watch);
    };
    requestAnimationFrame(watch);

    grow.onfinish = () => {
      html.classList.remove("hills-flip");
      applyTheme(next);
      // let React + the star canvas settle while the bloom still covers
      setTimeout(() => {
        const fade = bloom.animate(
          { opacity: [1, 0] },
          { duration: 400, easing: "ease-out", fill: "forwards" }
        );
        fade.onfinish = () => {
          bloom.remove();
          busy.current = false;
        };
      }, 60);
    };
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "flex items-center justify-center p-2 rounded-full transition-colors duration-300",
        "focus:outline-hidden"
      )}
    >
      {isDarkMode ? (
        <Sun className="h-6 w-6 text-yellow-300" />
      ) : (
        <Moon className="h-6 w-6 text-blue-900" />
      )}
    </button>
  );
};
