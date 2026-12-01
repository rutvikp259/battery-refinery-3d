/*!
 * SPDX-License-Identifier: Apache-2.0
 * Author: Rutvik Patel (https://github.com/rutvikp259/battery-refinery-3d)
 */
import { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { AlertTriangle, Maximize2, Minimize2, Play, Power, RefreshCw } from 'lucide-react';
import OrbitalLoader from '../ui/OrbitalLoader';
import { isPageActivelyScrolling, subscribeScrollSettled } from '../../utils/scrollActivity';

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
          <AlertTriangle className="w-6 h-6 text-[var(--accent-ink)]" />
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
  rootMargin = '60px 0px 60px 0px',
  eager = true,
  immediate = false,
  minimal = false,
}) {
  const containerRef = useRef(null);
  const inViewRef = useRef(immediate);
  const [isInView, setIsInView] = useState(immediate);
  const [isMounted, setIsMounted] = useState(immediate);
  const [activated, setActivated] = useState(eager);
  const [canvasReady, setCanvasReady] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    let unmountTimer = null;
    let rafHandle = 0;

    const mountWhenReady = () => {
      cancelAnimationFrame(rafHandle);
      if (!inViewRef.current || !activated) return;
      if (immediate) {
        setIsMounted(true);
        return;
      }
      if (!isPageActivelyScrolling()) {
        rafHandle = requestAnimationFrame(() => {
          if (inViewRef.current && !isPageActivelyScrolling()) {
            setIsMounted(true);
          }
        });
      }
    };

    const unsubscribeScroll = subscribeScrollSettled(() => {
      if (inViewRef.current && activated) {
        mountWhenReady();
      }
    });

    const sectionEl = el.closest('section');
    const onWake = () => {
      inViewRef.current = true;
      setIsInView(true);
      setActivated(true);
      setIsMounted(true);
    };
    sectionEl?.addEventListener('battery:wake-3d', onWake);

    const onFullscreenChange = () => {
      const fsEl = document.fullscreenElement;
      setIsFullscreen(Boolean(fsEl && (fsEl === el || el.contains(fsEl) || fsEl.contains(el))));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        inViewRef.current = visible;
        setIsInView(visible);

        if (visible) {
          clearTimeout(unmountTimer);
          unmountTimer = null;
          mountWhenReady();
        } else {
          cancelAnimationFrame(rafHandle);
          unmountTimer = setTimeout(() => {
            if (!inViewRef.current && !document.fullscreenElement) {
              setIsMounted(false);
              setCanvasReady(false);
            }
          }, immediate ? 2000 : 1400);
        }
      },
      { rootMargin, threshold: 0 }
    );

    observer.observe(el);
    return () => {
      clearTimeout(unmountTimer);
      cancelAnimationFrame(rafHandle);
      unsubscribeScroll();
      sectionEl?.removeEventListener('battery:wake-3d', onWake);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      observer.disconnect();
    };
  }, [rootMargin, immediate, activated]);

  const wake3D = () => {
    inViewRef.current = true;
    setIsInView(true);
    setActivated(true);
    setIsMounted(true);
  };

  const pause3D = () => {
    setCanvasReady(false);
    setIsMounted(false);
    setActivated(false);
  };

  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el || typeof document === 'undefined') return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        wake3D();
        await el.requestFullscreen();
      }
    } catch {
      // ignore fullscreen restrictions on embedded contexts
    }
  };

  const cleanTitle = fallbackLabel
    ? fallbackLabel.replace(/^loading\s+/i, '').replace(/\.\.\.$/, '')
    : 'Interactive 3D Studio';

  const shouldMountCanvas = isMounted && activated;

  return (
    <div ref={containerRef} className="stage-host relative w-full h-full">
      {!immediate && !minimal && (
        <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
          {shouldMountCanvas && canvasReady ? (
            <button
              type="button"
              onClick={pause3D}
              title="Pause 3D view"
              aria-label="Pause 3D view"
              className="glass-pill inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono opacity-85 hover:opacity-100 cursor-pointer transition-opacity"
            >
              <Power className="w-3 h-3 text-[var(--accent-ink)]" />
              <span>Pause 3D</span>
            </button>
          ) : !activated ? (
            <button
              type="button"
              onClick={wake3D}
              title="Play 3D view"
              aria-label="Play 3D view"
              className="glass-pill inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono opacity-90 hover:opacity-100 cursor-pointer transition-opacity"
            >
              <Play className="w-3 h-3 fill-current text-[var(--accent-ink)]" />
              <span>Play 3D</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Exit Full View' : 'Full View 3D'}
            aria-label={isFullscreen ? 'Exit Full View' : 'Full View 3D'}
            aria-pressed={isFullscreen}
            className="glass-pill w-7 h-7 rounded-full inline-flex items-center justify-center opacity-85 hover:opacity-100 cursor-pointer transition-opacity"
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5 text-[var(--text-main)]" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5 text-[var(--text-main)]" />
            )}
          </button>
        </div>
      )}

      {shouldMountCanvas ? (
        <CanvasErrorBoundary minimal={minimal}>
          <div
            className={`w-full h-full transition-opacity duration-300 ${
              canvasReady || minimal ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Suspense fallback={<OrbitalLoader mode="loading" label={cleanTitle} minimal={minimal} animate={isInView} />}>
              <Canvas
                camera={camera}
                frameloop={isInView ? 'always' : 'never'}
                dpr={minimal ? [1, 1.15] : [1, 1.35]}
                resize={{ scroll: false }}
                fallback={
                  <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs text-[var(--text-muted)]">
                    3D preview requires WebGL. Interactive controls and telemetry remain active.
                  </div>
                }
                gl={{
                  alpha: true,
                  antialias: !minimal,
                  powerPreference: 'high-performance',
                  toneMappingExposure: 1.0,
                }}
                onCreated={() => {
                  requestAnimationFrame(() => setCanvasReady(true));
                }}
              >
                {children}
              </Canvas>
            </Suspense>
          </div>

          {!canvasReady && !minimal && (
            <div className="pointer-events-none absolute inset-0 z-10">
              <OrbitalLoader mode="loading" label={cleanTitle} animate={isInView} />
            </div>
          )}
        </CanvasErrorBoundary>
      ) : (
        <OrbitalLoader
          mode={activated ? 'waiting' : 'standby'}
          label={cleanTitle}
          minimal={minimal}
          animate={true}
          onLaunch={wake3D}
        />
      )}
    </div>
  );
}
