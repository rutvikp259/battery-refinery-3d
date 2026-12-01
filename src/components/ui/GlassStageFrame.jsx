import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

/**
 * Interactive 3D perspective wrapper with spring-damped cursor tilt and fluid specular sheen.
 * Set frameless={true} when 3D scene floats openly without any card borders.
 */
export default function GlassStageFrame({
  children,
  className = '',
  tiltStrength = 2.8,
  frameless = false,
}) {
  const prefersReduced = useReducedMotion();
  const isDragging = useRef(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 24, mass: 0.5 });

  const rotateY = useTransform(smoothX, [0, 1], [-tiltStrength, tiltStrength]);
  const rotateX = useTransform(smoothY, [0, 1], [tiltStrength, -tiltStrength]);

  const sheenX = useTransform(smoothX, [0, 1], ['15%', '85%']);
  const sheenY = useTransform(smoothY, [0, 1], ['10%', '90%']);
  const specularBg = useMotionTemplate`radial-gradient(380px circle at ${sheenX} ${sheenY}, rgba(255,255,255,0.12), color-mix(in srgb, var(--accent) 10%, transparent) 44%, transparent 74%)`;

  const handlePointerMove = (e) => {
    if (prefersReduced || isDragging.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePointerLeave = () => {
    isDragging.current = false;
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerDown={() => {
        isDragging.current = true;
      }}
      onPointerUp={() => {
        isDragging.current = false;
      }}
      onPointerCancel={handlePointerLeave}
      onPointerLeave={handlePointerLeave}
      style={
        prefersReduced
          ? undefined
          : {
              transformPerspective: 1150,
              rotateX,
              rotateY,
            }
      }
      className={`relative hover:will-change-transform ${className}`}
    >
      {!frameless && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-80 transition-opacity duration-300"
          style={{ background: specularBg }}
        />
      )}

      {children}
    </motion.div>
  );
}
