"use client";

import { MotionConfig, motion, useReducedMotion } from "framer-motion";

export function PageMotion({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={reducedMotion ? false : { y: 8 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.32, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
