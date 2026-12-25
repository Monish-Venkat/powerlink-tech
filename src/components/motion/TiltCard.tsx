import { useRef, type ReactNode } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

/**
 * A surface that responds to where the pointer actually is.
 *
 * Two things happen together and they have to agree, or the illusion breaks:
 * the card tilts a few degrees away from the cursor, and a specular highlight
 * tracks the cursor across it — as if a light source sat where the pointer is.
 * Tilt without the highlight reads as a cheap CSS trick; the highlight is what
 * makes it read as a physical surface catching light.
 *
 * Kept to ~7deg. Past that it stops being a material and starts being a toy.
 */
const TiltCard = ({
  children,
  className,
  intensity = 7,
  glare = true,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
  glare?: boolean;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const active = useMotionValue(0);

  const rotateX = useSpring(useMotionValue(0), { stiffness: 260, damping: 26 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 260, damping: 26 });
  const lift = useSpring(useMotionValue(0), { stiffness: 260, damping: 26 });

  const smoothX = useSpring(px, { stiffness: 300, damping: 30 });
  const smoothY = useSpring(py, { stiffness: 300, damping: 30 });
  const glareLeft = useTransform(smoothX, (v) => `${v * 100}%`);
  const glareTop = useTransform(smoothY, (v) => `${v * 100}%`);
  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${glareLeft} ${glareTop}, hsl(var(--accent-cyan) / 0.18), transparent 55%)`;
  const glareOpacity = useSpring(active, { stiffness: 200, damping: 30 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    px.set(nx);
    py.set(ny);
    rotateY.set((nx - 0.5) * intensity * 2);
    rotateX.set((0.5 - ny) * intensity * 2);
    lift.set(-8);
    active.set(1);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    lift.set(0);
    active.set(0);
    px.set(0.5);
    py.set(0.5);
  };

  if (reduce) {
    return (
      <div ref={ref} className={cn('relative', className)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ rotateX, rotateY, y: lift, transformPerspective: 1100, transformStyle: 'preserve-3d' }}
      className={cn('relative will-change-transform', className)}
    >
      {children}
      {glare && (
        <motion.span
          aria-hidden="true"
          style={{ backgroundImage: glareBg, opacity: glareOpacity }}
          className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] mix-blend-plus-lighter"
        />
      )}
    </motion.div>
  );
};

export default TiltCard;
