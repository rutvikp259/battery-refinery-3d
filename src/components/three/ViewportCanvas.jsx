import { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { AlertTriangle, Power, RefreshCw } from 'lucide-react';
import OrbitalLoader from '../ui/OrbitalLoader';

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      if (this.props.minimal) {
        return <div className="w-full h-full" />;
      }
      return (
        <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-transparent text-[var(--text-main)]">
          <AlertTriangle className="w-6 h-6 text-[var(--accent)]" />
          <div className="text-xs font-semibold">3D WebGL view paused on this device</div>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="tactile-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-text)] text-xs font-bold cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Retry 3D</span>
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function ViewportCanvas({
  children,
  camera = { position: [0, 1, 4], fov: 42 },
  fallbackLabel = 'Interactive 3D view',
  rootMargin = '140px 0px 140px 0px',
  eager = true,
  immediate = false,
  minimal = false,
}) {
  const containerRef = useRef(null);
  const [isNearViewport, setIsNearViewport] = useState(immediate);
  const [activated, setActivated] = useState(eager);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    let settleTimer = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        clearTimeout(settleTimer);

        if (visible) {
          if (immediate) {
            setIsNearViewport(true);
            setActivated(true);
          } else {
            // Defer WebGL mount briefly so rapid top-to-bottom scrolling never compiles shaders mid-scroll
            settleTimer = setTimeout(() => {
              setIsNearViewport(true);
              setActivated(true);
            }, 110);
          }
        } else {
          setIsNearViewport(false);
          setCanvasReady(false);
        }
      },
      { rootMargin, threshold: 0 }
    );

    observer.observe(el);
    return () => {
      clearTimeout(settleTimer);
      observer.disconnect();
    };
  }, [rootMargin, immediate]);

  const cleanTitle = fallbackLabel
    ? fallbackLabel.replace(/^loading\s+/i, '').replace(/\.\.\.$/, '')
    : 'Interactive 3D Studio';

  const shouldMountCanvas = isNearViewport && (eager || activated);

  return (
    <div ref={containerRef} className="relative w-full h-full">
      {shouldMountCanvas ? (
        <CanvasErrorBoundary minimal={minimal}>
          <Suspense fallback={<OrbitalLoader mode="loading" label={cleanTitle} minimal={minimal} />}>
            <Canvas
              camera={camera}
              dpr={[1, 1.5]}
              gl={{ alpha: true, antialias: true, powerPreference: 'high-performance', toneMappingExposure: 1.0 }}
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
          {!immediate && !minimal && canvasReady && (
            <button
              type="button"
              onClick={() => {
                setCanvasReady(false);
                setActivated(false);
              }}
              title="Pause 3D model to save GPU power"
              className="glass-pill absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono opacity-80 hover:opacity-100 cursor-pointer transition-opacity"
            >
              <Power className="w-3 h-3 text-[var(--accent)]" />
              <span>Pause 3D</span>
            </button>
          )}
        </CanvasErrorBoundary>
      ) : (
        <OrbitalLoader
          mode={activated ? 'loading' : 'standby'}
          label={cleanTitle}
          minimal={minimal}
          onLaunch={() => {
            setIsNearViewport(true);
            setActivated(true);
          }}
        />
      )}
    </div>
  );
}
