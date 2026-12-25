"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

/**
 * Card that tilts in 3D towards the mouse and drifts gently when idle.
 * Touch devices and visitors who prefer reduced motion get a static card.
 */
export default function TiltCard({
  children,
  className = "",
  driftDelay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  driftDelay?: number;
}) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 180, damping: 18, mass: 0.6 };
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), spring);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), spring);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() {
    px.set(0);
    py.set(0);
  }

  return (
    <div
      className={reduce ? "" : "drift"}
      style={reduce ? undefined : { animationDelay: `${driftDelay}s` }}
    >
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
        whileHover={reduce ? undefined : { scale: 1.02 }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}
