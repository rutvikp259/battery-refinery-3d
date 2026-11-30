import { useEffect, useRef } from 'react';
import { useApp } from '../../hooks/useApp';

function getBezierPoint(t, p0, p1, p2, p3) {
  const u = 1 - t;
  return {
    x: u ** 3 * p0.x + 3 * u ** 2 * t * p1.x + 3 * u * t ** 2 * p2.x + t ** 3 * p3.x,
    y: u ** 3 * p0.y + 3 * u ** 2 * t * p1.y + 3 * u * t ** 2 * p2.y + t ** 3 * p3.y,
  };
}

/**
 * Adapted cleanly from Gateway Flow (docs/all.txt) as native HTML5 Canvas
 * with zero external CDNs, live 60-30-10 theme colors, and click-ripple physics.
 */
export default function EnergyFlowCanvas() {
  const canvasRef = useRef(null);
  const { activeTheme } = useApp();
  const accentHex = activeTheme?.vars?.['--accent'] || '#B9F12F';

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
    let explosions = [];

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      width = container.clientWidth || 800;
      height = container.clientHeight || 220;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    const numPaths = 46;
    const paths = Array.from({ length: numPaths }, (_, i) => ({
      isLeft: i % 2 === 0,
      startY: (i / numPaths) * height * 1.4 - height * 0.2,
      t: Math.random(),
      speed: 0.002 + Math.random() * 0.0022,
    }));

    const onPointerDown = (e) => {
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
      ctx.clearRect(0, 0, width, height);
      const centerX = width * 0.5;
      const centerY = height * 0.5;

      explosions = explosions.filter((exp) => {
        exp.radius += 11;
        exp.life -= 0.02;
        return exp.life > 0;
      });

      paths.forEach((path, idx) => {
        const startY = (idx / numPaths) * height * 1.35 - height * 0.17;
        const p0 = { x: path.isLeft ? 0 : width, y: startY };
        const p1 = { x: path.isLeft ? centerX * 0.5 : width - centerX * 0.5, y: startY };
        const p2 = { x: path.isLeft ? centerX * 0.8 : width - centerX * 0.8, y: centerY };
        const p3 = { x: centerX, y: centerY };

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
        ctx.lineWidth = 1;
        ctx.setLineDash([1, 5]);
        ctx.stroke();
        ctx.setLineDash([]);

        if (!reduceMotion) {
          path.t += path.speed;
          if (path.t > 1) path.t = 0;
        }

        const pos = getBezierPoint(path.t, p0, p1, p2, p3);
        let dxTotal = 0;
        let dyTotal = 0;

        explosions.forEach((exp) => {
          const dx = pos.x - exp.x;
          const dy = pos.y - exp.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (Math.abs(dist - exp.radius) < 95) {
            const force = (1 - Math.abs(dist - exp.radius) / 95) * exp.life;
            dxTotal += (dx / dist) * force * 55;
            dyTotal += (dy / dist) * force * 55;
          }
        });

        ctx.fillStyle = idx % 3 === 0 ? accentHex : 'rgba(255, 255, 255, 0.72)';
        ctx.fillRect(pos.x + dxTotal - 1.5, pos.y + dyTotal - 1.5, 3, 3);
      });

      if (!reduceMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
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
