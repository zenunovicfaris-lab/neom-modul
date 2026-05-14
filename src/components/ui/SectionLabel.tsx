"use client";

import { motion } from "framer-motion";

interface SectionLabelProps {
  children: string;
  className?: string;
  light?: boolean;
}

export function SectionLabel({ children, className = "", light = false }: SectionLabelProps) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`text-[11px] font-body font-medium tracking-[0.25em] uppercase mb-6 ${
        light ? "text-white/60" : "text-[#8b7355]"
      } ${className}`}
    >
      {children}
    </motion.p>
  );
}
