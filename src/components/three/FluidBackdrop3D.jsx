import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import ViewportCanvas from './ViewportCanvas';
import { useApp } from '../../hooks/useApp';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// 21st.dev + Scrolltide inspired flowing 3D liquid silk folds & caustic highlights
const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec3 uBaseColor;
  uniform vec3 uDeepColor;
  uniform vec3 uAccentColor;
  uniform float uIsDark;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float silkHeight(vec2 p, float t, vec2 mouse) {
    vec2 q = p;
    float d = length(q - mouse);
    q += normalize(q - mouse + 0.0001) * exp(-d * 3.2) * 0.14 * sin(d * 8.0 - t * 2.0);

    float w1 = sin(q.x * 2.8 + q.y * 1.9 - t * 0.42 + noise(q * 1.7 + t * 0.09) * 2.4);
    float w2 = cos(q.x * 1.7 - q.y * 3.1 + t * 0.35 + noise(q * 2.3 - t * 0.07) * 1.8);
    float w3 = sin((q.x + q.y) * 4.2 + t * 0.28) * 0.35;
    return (w1 * 0.52 + w2 * 0.42 + w3) * 0.5 + 0.5;
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime;

    float h0 = silkHeight(uv, t, uMouse);
    float hx = silkHeight(uv + vec2(0.012, 0.0), t, uMouse);
    float hy = silkHeight(uv + vec2(0.0, 0.012), t, uMouse);

    // Fake 3D surface normal from liquid wave heightfield for glossy silk specular sheen
    vec3 normal = normalize(vec3((h0 - hx) * 7.5, (h0 - hy) * 7.5, 1.0));
    vec3 lightDir = normalize(vec3(0.45 + (uMouse.x - 0.5) * 0.5, 0.65 + (uMouse.y - 0.5) * 0.4, 1.0));
    float spec = pow(max(dot(normal, lightDir), 0.0), 14.0);
    float fold = smoothstep(0.28, 0.85, h0);

    // Dynamic colors matched safely to active 60-30-10 theme
    float deepAmt = mix(0.16, 0.48, uIsDark);
    float accentAmt = mix(0.20, 0.32, uIsDark);
    float specAmt = mix(0.28, 0.36, uIsDark);

    vec3 col = uBaseColor;
    col = mix(col, uDeepColor, fold * deepAmt);
    col = mix(col, uAccentColor, smoothstep(0.55, 0.98, h0) * accentAmt);
    col += mix(vec3(1.0), uAccentColor, 0.35) * spec * specAmt;

    // Fine atmospheric grain
    float grain = (hash(uv * 850.0 + fract(t)) - 0.5) * 0.018;
    col += grain;

    // Gentle contrast halo behind Hero headline so text always stays ultra-readable
    float textHalo = smoothstep(0.12, 0.72, distance(uv, vec2(0.25, 0.58)));
    col = mix(uBaseColor, col, mix(0.32, 1.0, max(textHalo, uIsDark * 0.48)));

    gl_FragColor = vec4(col, 1.0);
  }
`;

function SilkPlane({ swatches, isDark, reducedMotion }) {
  const matRef = useRef(null);
  const mouseTarget = useRef(new THREE.Vector2(0.68, 0.55));
  const mouseSmooth = useRef(new THREE.Vector2(0.68, 0.55));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.68, 0.55) },
      uBaseColor: { value: new THREE.Color('#F3EFE4') },
      uDeepColor: { value: new THREE.Color('#164228') },
      uAccentColor: { value: new THREE.Color('#E84A33') },
      uIsDark: { value: 0.0 },
    }),
    []
  );

  useEffect(() => {
    if (reducedMotion) return undefined;
    const onMove = (e) => {
      mouseTarget.current.set(
        e.clientX / Math.max(1, window.innerWidth),
        1 - e.clientY / Math.max(1, window.innerHeight)
      );
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reducedMotion]);

  useEffect(() => {
    if (!matRef.current) return;
    matRef.current.uniforms.uBaseColor.value.set(swatches?.[0] || '#F3EFE4');
    matRef.current.uniforms.uDeepColor.value.set(swatches?.[1] || '#164228');
    matRef.current.uniforms.uAccentColor.value.set(swatches?.[2] || '#E84A33');
    matRef.current.uniforms.uIsDark.value = isDark ? 1.0 : 0.0;
  }, [swatches, isDark]);

  useFrame((_, delta) => {
    if (!matRef.current || reducedMotion) return;
    matRef.current.uniforms.uTime.value += delta;
    mouseSmooth.current.lerp(mouseTarget.current, Math.min(1, delta * 3.5));
    matRef.current.uniforms.uMouse.value.copy(mouseSmooth.current);
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

export default function FluidBackdrop3D() {
  const { activeTheme } = useApp();
  const reducedMotion = usePrefersReducedMotion();
  const swatches = activeTheme?.swatches || ['#F3EFE4', '#164228', '#E84A33'];
  const isDark = Boolean(activeTheme?.isDark);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <ViewportCanvas
        camera={{ position: [0, 0, 1], fov: 45 }}
        fallbackLabel=""
        rootMargin="180px 0px 180px 0px"
        eager={true}
        immediate={true}
        minimal={true}
      >
        <SilkPlane swatches={swatches} isDark={isDark} reducedMotion={reducedMotion} />
      </ViewportCanvas>
    </div>
  );
}
