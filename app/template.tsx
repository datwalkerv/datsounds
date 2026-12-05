"use client";
import { motion } from "motion/react";
import { easeOut } from "@/lib/motion";

/** Next re-mounts templates on navigation, so every route change gets a short fade-up. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, ease: easeOut }}>
      {children}
    </motion.div>
  );
}
