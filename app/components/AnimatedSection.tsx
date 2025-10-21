'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';

export default function AnimatedSection({ children, className = '' }: {
  children: React.ReactNode;
  className?: string;
}) {
  const sectionRef = useRef(null);

  return (
    <motion.section
      ref={sectionRef}
      className={className}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      {children}
    </motion.section>
  );
} 