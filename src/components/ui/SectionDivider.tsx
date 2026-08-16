'use client';
import { motion } from 'framer-motion';

export function SectionDivider() {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      className="h-px bg-gradient-to-r from-transparent via-dark-border to-transparent my-4"
    />
  );
}
