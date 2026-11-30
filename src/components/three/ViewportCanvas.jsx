import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Power } from 'lucide-react';
import OrbitalLoader from '../ui/OrbitalLoader';

export default function ViewportCanvas({
  children,
  camera = { position: [0, 1, 4], fov: 42 },
  fallbackLabel = 'Interactive 3D view',
  rootMargin = '350px 0px 350px 0px',
  eager = false,
  minimal = false,
}) {
  const containerRef = useRef(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [activated, setActivated] = useState(eager);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIsNearViewport(visible);
        if (!visible) {
          setCanvasReady(false);
          if (!eager) {
            setActivated(false);
          }
        }
      },
      { rootMargin, threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, eager]);

  const cleanTitle = fallbackLabel
    ? fallbackLabel.replace(/^loading\s+/i, '').replace(/\.\.\.$/, '')
    : 'Interactive 3D Studio';

  const shouldMountCanvas = isNearViewport && (eager || activated);

  return (
    <div ref={containerRef} className="relative w-full h-full">
      {shouldMountCanvas ? (
        <>
          <Suspense fallback={<OrbitalLoader mode="loading" label={cleanTitle} minimal={minimal} />}>
            <Canvas
              camera={camera}
              dpr={[1, 2]}
              onCreated={() => setCanvasReady(true)}
            >
              {children}
            </Canvas>
          </Suspense>

          {/* Animated loader shown briefly during WebGL shader & Environment warmup */}
          {!canvasReady && !minimal && (
            <div className="pointer-events-none absolute inset-0 z-10">
              <OrbitalLoader mode="loading" label={cleanTitle} />
            </div>
          )}

          {/* Optional power-saver control to put section 3D back into standby */}
          {!eager && !minimal && canvasReady && (
            <button
              type="button"
              onClick={() => {
                setCanvasReady(false);
                setActivated(false);
              }}
              title="Pause 3D model to save GPU power"
              className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white/80 hover:text-white cursor-pointer transition-colors"
            >
              <Power className="w-3 h-3 text-[var(--accent)]" />
              <span>Pause 3D</span>
            </button>
          )}
        </>
      ) : (
        <OrbitalLoader
          mode={eager ? 'loading' : 'standby'}
          label={cleanTitle}
          minimal={minimal}
          onLaunch={() => setActivated(true)}
        />
      )}
    </div>
  );
}
