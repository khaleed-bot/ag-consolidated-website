"use client";

import { motion, useReducedMotion } from "framer-motion";

// Softly fades content in the first time it scrolls into view. `scale` lets
// photos settle from slightly zoomed-in instead of sliding up.
export default function Reveal({ children, delay = 0, y = 28, scale = 1, className = "", as = "div" }) {
  const reduce = useReducedMotion();
  const Component = motion[as] ?? motion.div;
  return (
    <Component
      data-reveal=""
      className={className}
      initial={reduce ? false : { opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
