import { useEffect, useRef } from 'react';
import { useApp } from '../../hooks/useApp';

const _bezierOut = { x: 0, y: 0 };

function evalBezierPoint(t, p0x, p0y, p1x, p1y, p2x, p2y, p3x, p3y) {
  const u = 1 - t;
  const uu = u * u;
  const tt = t * t;
  _bezierOut.x = uu * u * p0x + 3 * uu * t * p1x + 3 * u * tt * p2x + tt * t * p3x;
  _bezierOut.y = uu * u * p0y + 3 * uu * t * p1y + 3 * u * tt * p2y + tt * t * p3y;
  return _bezierOut;
}

/**
 * Native HTML5 Canvas flow backdrop with live 60-30-10 theme colors,
 * IntersectionObserver offscreen pause, and click-ripple physics.
 */
export default function EnergyFlowCanvas() {
  const canvasRef = useRef(null);
  const { activeTheme } = useApp();
  const accentHex = activeTheme?.vars?.['--accent-on-deep'] || activeTheme?.vars?.['--accent'] || '#B9F12F';

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    if (!canvas || !container || typeof window === 'undefined') return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = container.clientWidth || 800;
    let height = container.clientHeight || 220;
    let rafId = 0;
    let isInView = true;
    let isPageVisible = document.visibilityState !== 'hidden';
    let explosions = [];

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      width = container.clientWidth || 800;
      height = container.clientHeight || 220;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    const numPaths = 46;
    const paths = Array.from({ length: numPaths }, (_, i) => ({
      isLeft: i % 2 === 0,
      t: ((i * 0.6180339887) % 1),
      speed: 0.002 + ((i * 7) % 11) * 0.0002,
    }));

    const onPointerDown = (e) => {
      if (reduceMotion) return;
      const rect = canvas.getBoundingClientRect();
      explosions.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 0,
        life: 1,
      });
    };
    container.addEventListener('pointerdown', onPointerDown);

    const drawFrame = () => {
      rafId = 0;
      ctx.clearRect(0, 0, width, height);
      const centerX = width * 0.5;
      const centerY = height * 0.5;

      explosions = explosions.filter((exp) => {
        exp.radius += 11;
        exp.life -= 0.02;
        return exp.life > 0;
      });

      // Batch all dashed curves in a single stroke pass
      ctx.beginPath();
      for (let idx = 0; idx < numPaths; idx++) {
        const path = paths[idx];
        const startY = (idx / numPaths) * height * 1.35 - height * 0.17;
        const p0x = path.isLeft ? 0 : width;
        const p1x = path.isLeft ? centerX * 0.5 : width - centerX * 0.5;
        const p2x = path.isLeft ? centerX * 0.8 : width - centerX * 0.8;
        ctx.moveTo(p0x, startY);
        ctx.bezierCurveTo(p1x, startY, p2x, centerY, centerX, centerY);
      }
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 1;
      ctx.setLineDash([1, 5]);
      ctx.stroke();
      ctx.setLineDash([]);

      for (let idx = 0; idx < numPaths; idx++) {
        const path = paths[idx];
        const startY = (idx / numPaths) * height * 1.35 - height * 0.17;
        const p0x = path.isLeft ? 0 : width;
        const p1x = path.isLeft ? centerX * 0.5 : width - centerX * 0.5;
        const p2x = path.isLeft ? centerX * 0.8 : width - centerX * 0.8;

        if (!reduceMotion) {
          path.t += path.speed;
          if (path.t > 1) path.t = 0;
        }

        const pos = evalBezierPoint(path.t, p0x, startY, p1x, startY, p2x, centerY, centerX, centerY);
        let dxTotal = 0;
        let dyTotal = 0;

        for (let eIdx = 0; eIdx < explosions.length; eIdx++) {
          const exp = explosions[eIdx];
          const dx = pos.x - exp.x;
          const dy = pos.y - exp.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (Math.abs(dist - exp.radius) < 95) {
            const force = (1 - Math.abs(dist - exp.radius) / 95) * exp.life;
            dxTotal += (dx / dist) * force * 55;
            dyTotal += (dy / dist) * force * 55;
          }
        }

        ctx.fillStyle = idx % 3 === 0 ? accentHex : 'rgba(255, 255, 255, 0.72)';
        ctx.fillRect(pos.x + dxTotal - 1.5, pos.y + dyTotal - 1.5, 3, 3);
      }

      if (!reduceMotion && isInView && isPageVisible) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const syncLoop = () => {
      if (reduceMotion) return;
      if (isInView && isPageVisible && !rafId) {
        rafId = requestAnimationFrame(drawFrame);
      } else if ((!isInView || !isPageVisible) && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const viewObserver = new IntersectionObserver(
      (entries) => {
        isInView = Boolean(entries[0]?.isIntersecting);
        syncLoop();
      },
      { rootMargin: '120px 0px', threshold: 0 }
    );
    viewObserver.observe(container);

    const onVisibility = () => {
      isPageVisible = document.visibilityState !== 'hidden';
      syncLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    drawFrame();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      container.removeEventListener('pointerdown', onPointerDown);
    };
  }, [accentHex]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-75"
    />
  );
}
