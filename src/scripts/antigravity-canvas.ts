interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
}

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)');

/**
 * Monochrome obsidian adaptation of the "connecting-dots" neural-network effect:
 * - Calm field of faint drifting dots across the viewport
 * - A dense web of hairline connections dynamically "spawns" around the cursor
 *   and dissolves smoothly outside the interaction halo
 * - Subtle antigravity push keeps nodes lively right beneath the pointer
 * - Smoothly attenuates in opacity as the user scrolls past the Hero
 */
export function initAntigravityCanvas(): void {
  const canvas = document.getElementById('antigravity-canvas') as HTMLCanvasElement | null;
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let dots: Dot[] = [];
  let rafId = 0;
  let isRunning = false;
  let hasMovedPointer = false;

  // Smoothly eased spotlight position (follows pointer with calm inertia)
  const target = { x: 0, y: 0 };
  const halo = { x: 0, y: 0 };

  function getConfig() {
    const isMobile = width < 768;
    const areaScale = Math.min(1.25, Math.max(0.65, (width * height) / (1440 * 900)));
    return {
      count: Math.round((isMobile ? 145 : 380) * areaScale),
      haloRadius: isMobile ? 210 : 390,
      linkDistance: isMobile ? 102 : 128,
      repelRadius: isMobile ? 65 : 110,
      repelStrength: 0.14,
      baseSpeed: isMobile ? 0.22 : 0.3,
      maxSpeed: 0.85,
      damping: 0.96,
      followEase: 0.12,
    };
  }

  function seedDots() {
    const { count, baseSpeed } = getConfig();
    dots = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = baseSpeed * (0.45 + Math.random() * 0.85);
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 0.9 + Math.random() * 1.15,
        baseAlpha: 0.16 + Math.random() * 0.22,
      };
    });
  }

  function setDefaultFocus() {
    // Sit calmly on the open right side of the Hero before pointer moves
    const defaultX = width < 768 ? width * 0.52 : width * 0.68;
    const defaultY = width < 768 ? height * 0.4 : height * 0.48;
    target.x = defaultX;
    target.y = defaultY;
    halo.x = defaultX;
    halo.y = defaultY;
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas!.width = Math.floor(width * dpr);
    canvas!.height = Math.floor(height * dpr);
    canvas!.style.width = `${width}px`;
    canvas!.style.height = `${height}px`;
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (!hasMovedPointer) {
      setDefaultFocus();
    }
    seedDots();

    if (REDUCED_MOTION.matches) {
      drawFrame(false);
    }
  }

  function updateScrollAttenuation() {
    const heroHeight = Math.max(window.innerHeight * 0.85, 420);
    const progress = Math.min(1, Math.max(0, window.scrollY / heroHeight));
    // Vibrant subtle neural halo in the Hero -> dimmed behind the 2-column reading area
    const opacity = 1 - progress * 0.72;
    canvas!.style.opacity = opacity.toFixed(3);
  }

  function drawFrame(advancePhysics: boolean) {
    const cfg = getConfig();
    ctx!.clearRect(0, 0, width, height);

    if (advancePhysics) {
      // Smoothly glide halo toward cursor (or drift gently when idle)
      if (!hasMovedPointer) {
        const t = performance.now() * 0.00035;
        target.x = (width < 768 ? width * 0.52 : width * 0.68) + Math.cos(t) * 38;
        target.y = (width < 768 ? height * 0.4 : height * 0.48) + Math.sin(t * 1.3) * 26;
      }
      halo.x += (target.x - halo.x) * cfg.followEase;
      halo.y += (target.y - halo.y) * cfg.followEase;
    }

    const haloSq = cfg.haloRadius * cfg.haloRadius;
    const linkSq = cfg.linkDistance * cfg.linkDistance;
    const repelSq = cfg.repelRadius * cfg.repelRadius;

    // Track active dots inside the spotlight for O(k^2) connection drawing
    const active: { dot: Dot; proximity: number }[] = [];

    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];

      if (advancePhysics) {
        // Gentle antigravity nudge right beneath the cursor
        if (hasMovedPointer) {
          const pdx = d.x - target.x;
          const pdy = d.y - target.y;
          const pDistSq = pdx * pdx + pdy * pdy;
          if (pDistSq > 0.01 && pDistSq < repelSq) {
            const pDist = Math.sqrt(pDistSq);
            const push = ((cfg.repelRadius - pDist) / cfg.repelRadius) * cfg.repelStrength;
            d.vx += (pdx / pDist) * push;
            d.vy += (pdy / pDist) * push;
          }
        }

        // Clamp / ease velocity back to ambient drift
        const speed = Math.hypot(d.vx, d.vy);
        if (speed > cfg.maxSpeed) {
          d.vx = (d.vx / speed) * cfg.maxSpeed;
          d.vy = (d.vy / speed) * cfg.maxSpeed;
        } else if (speed > cfg.baseSpeed * 1.15) {
          d.vx *= cfg.damping;
          d.vy *= cfg.damping;
        } else if (speed < cfg.baseSpeed * 0.4) {
          d.vx *= 1.03;
          d.vy *= 1.03;
        }

        d.x += d.vx;
        d.y += d.vy;

        // Soft wrap/bounce at viewport edges
        if (d.x < 0) {
          d.x = 0;
          d.vx = Math.abs(d.vx);
        } else if (d.x > width) {
          d.x = width;
          d.vx = -Math.abs(d.vx);
        }

        if (d.y < 0) {
          d.y = 0;
          d.vy = Math.abs(d.vy);
        } else if (d.y > height) {
          d.y = height;
          d.vy = -Math.abs(d.vy);
        }
      }

      // Check spotlight membership
      const hdx = d.x - halo.x;
      const hdy = d.y - halo.y;
      if (Math.abs(hdx) <= cfg.haloRadius && Math.abs(hdy) <= cfg.haloRadius) {
        const hDistSq = hdx * hdx + hdy * hdy;
        if (hDistSq < haloSq) {
          const proximity = 1 - Math.sqrt(hDistSq) / cfg.haloRadius;
          active.push({ dot: d, proximity });
        }
      }
    }

    // 1. Draw neural-web hairline connections strictly inside the halo
    ctx!.lineWidth = 0.85;
    for (let i = 0; i < active.length; i++) {
      const a = active[i];
      for (let j = i + 1; j < active.length; j++) {
        const b = active[j];
        const dx = a.dot.x - b.dot.x;
        const dy = a.dot.y - b.dot.y;
        if (Math.abs(dx) > cfg.linkDistance || Math.abs(dy) > cfg.linkDistance) continue;
        const dSq = dx * dx + dy * dy;
        if (dSq < linkSq) {
          const distFactor = 1 - Math.sqrt(dSq) / cfg.linkDistance;
          const haloFactor = Math.min(a.proximity, b.proximity);
          const alpha = distFactor * haloFactor * 0.5;
          if (alpha > 0.01) {
            ctx!.strokeStyle = `rgba(228, 228, 231, ${alpha.toFixed(3)})`;
            ctx!.beginPath();
            ctx!.moveTo(a.dot.x, a.dot.y);
            ctx!.lineTo(b.dot.x, b.dot.y);
            ctx!.stroke();
          }
        }
      }
    }

    // 2. Draw all ambient dots (subtle across entire canvas)
    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      ctx!.fillStyle = `rgba(212, 212, 216, ${d.baseAlpha.toFixed(3)})`;
      ctx!.beginPath();
      ctx!.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
      ctx!.fill();
    }

    // 3. Brighten focal dots inside the halo so the spawned web pops crisply
    for (let i = 0; i < active.length; i++) {
      const { dot, proximity } = active[i];
      const alpha = Math.min(0.92, dot.baseAlpha + proximity * 0.62);
      const r = dot.radius + proximity * 0.65;
      ctx!.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
      ctx!.beginPath();
      ctx!.arc(dot.x, dot.y, r, 0, Math.PI * 2);
      ctx!.fill();
    }
  }

  function loop() {
    if (!isRunning) return;
    drawFrame(true);
    rafId = requestAnimationFrame(loop);
  }

  function start() {
    if (isRunning || REDUCED_MOTION.matches || document.hidden) return;
    isRunning = true;
    rafId = requestAnimationFrame(loop);
  }

  function stop() {
    isRunning = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch') return;
      hasMovedPointer = true;
      target.x = e.clientX;
      target.y = e.clientY;
    },
    { passive: true }
  );

  window.addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType !== 'touch') return;
      hasMovedPointer = true;
      target.x = e.clientX;
      target.y = e.clientY;
    },
    { passive: true }
  );

  window.addEventListener(
    'pointerleave',
    () => {
      hasMovedPointer = false;
    },
    { passive: true }
  );

  let resizeTimer: number | undefined;
  window.addEventListener(
    'resize',
    () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 120);
    },
    { passive: true }
  );

  window.addEventListener('scroll', updateScrollAttenuation, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });

  REDUCED_MOTION.addEventListener('change', (e) => {
    if (e.matches) {
      stop();
      drawFrame(false);
    } else {
      start();
    }
  });

  resize();
  updateScrollAttenuation();

  if (REDUCED_MOTION.matches) {
    drawFrame(false);
  } else {
    start();
  }
}
