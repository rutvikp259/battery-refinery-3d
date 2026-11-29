import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';

export default function ViewportCanvas({
  children,
  camera = { position: [0, 1, 4], fov: 42 },
  fallbackLabel = 'Loading 3D view...',
  rootMargin = '350px 0px 350px 0px',
}) {
  const containerRef = useRef(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsNearViewport(entry.isIntersecting);
      },
      { rootMargin, threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div ref={containerRef} className="w-full h-full">
      {isNearViewport ? (
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center text-xs text-[var(--text-on-deep-muted)]">
              {fallbackLabel}
            </div>
          }
        >
          <Canvas camera={camera} dpr={[1, 2]}>
            {children}
          </Canvas>
        </Suspense>
      ) : (
        <div className="w-full h-full flex items-center justify-center text-xs text-[var(--text-on-deep-muted)]">
          {fallbackLabel}
        </div>
      )}
    </div>
  );
}
