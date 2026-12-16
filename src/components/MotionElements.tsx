import { ReactNode, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface RevealUpProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export function RevealUp({
  children,
  delay = 0,
  className = '',
  yOffset = 52,
}: RevealUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.85,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageFrameRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ImageFrameReveal({
  children,
  delay = 0.08,
  className = '',
}: ImageFrameRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.06, y: 36 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxColumnProps {
  children: ReactNode;
  offsetRange?: [number, number];
  className?: string;
}

export function ParallaxColumn({
  children,
  offsetRange = [34, -34],
  className = '',
}: ParallaxColumnProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], offsetRange);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

export function ArchitecturalLine({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`h-px w-full bg-white/10 ${className}`} />;
}
