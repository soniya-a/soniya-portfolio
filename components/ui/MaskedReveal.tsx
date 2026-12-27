"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";

export const EDITORIAL_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

interface MaskedRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  immediate?: boolean;
}

export function MaskedReveal({
  children,
  delay = 0,
  duration = 0.75,
  className = "",
  immediate = false,
}: MaskedRevealProps) {
  if (immediate) {
    return (
      <div className={`overflow-hidden pb-1.5 -mb-1.5 ${className}`}>
        <motion.div
          initial={{ y: "28%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration, delay, ease: EDITORIAL_EASE }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
