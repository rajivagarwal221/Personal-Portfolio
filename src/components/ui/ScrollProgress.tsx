"use client";

import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin page-progress line pinned to the top edge of the viewport. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] bg-gradient-to-r from-primary/40 via-primary to-white pointer-events-none"
    />
  );
}
