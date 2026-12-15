import { motion } from 'motion/react';

interface GoldenDividerProps {
  surface?: 'black' | 'charcoal';
}

export function GoldenDivider({ surface = 'black' }: GoldenDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden py-1.5 ${
        surface === 'charcoal' ? 'bg-[#0C0D0B]' : 'bg-[#060706]'
      }`}
    >
      <div className="relative mx-auto flex max-w-7xl items-center justify-center px-6 lg:px-10">
        {/* Base Hairline */}
        <div className="relative h-px w-full overflow-hidden bg-[#DFBE7B]/30">
          {/* Shimmering Moving Light Sweep */}
          <motion.div
            animate={{ x: ['-40%', '140%'] }}
            transition={{
              duration: 3.4,
              repeat: Infinity,
              ease: [0.4, 0, 0.2, 1],
              repeatDelay: 0.7,
            }}
            className="absolute inset-y-0 w-1/3 will-change-transform"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(245, 224, 158, 0.98) 50%, transparent 100%)',
            }}
          />
        </div>

        {/* Center Shimmering Diamond Crest */}
        <motion.div
          animate={{ scale: [0.9, 1.18, 0.9], opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute flex h-5 w-5 items-center justify-center"
        >
          <span className="h-2.5 w-2.5 rotate-45 border border-[#DFBE7B] bg-[#F0D999] shadow-[0_0_14px_rgba(223,190,123,0.75)]" />
        </motion.div>
      </div>
    </div>
  );
}
