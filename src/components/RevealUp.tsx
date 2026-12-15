import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface RevealUpProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function RevealUp({ children, delay = 0, className = '' }: RevealUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
