"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin rouge bar that tracks reading progress down the case study. */
export default function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-rouge via-rouge-soft to-rouge"
    />
  );
}
