import type { Transition, Variants } from "motion/react";

/** One feel for the whole app (same values as datstorage): snappy UI spring, softer spring for big surfaces. */
export const spring: Transition = { type: "spring", stiffness: 520, damping: 38, mass: 0.8 };
export const soft: Transition = { type: "spring", stiffness: 300, damping: 32 };
export const easeOut = [0.23, 1, 0.32, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.32, ease: easeOut } },
};
