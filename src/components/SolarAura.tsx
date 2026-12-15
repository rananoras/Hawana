import { motion } from 'motion/react';

export function SolarAura() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Primary Drifting Golden Sun Orb */}
      <motion.div
        animate={{
          x: ['-8%', '10%', '-4%', '-8%'],
          y: ['-6%', '8%', '14%', '-6%'],
          scale: [1, 1.12, 0.96, 1],
          opacity: [0.38, 0.56, 0.42, 0.38],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-36 start-1/4 h-[560px] w-[560px] rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(227,200,139,0.22) 0%, rgba(201,158,76,0.09) 42%, rgba(7,9,7,0) 72%)',
        }}
      />

      {/* Rotating Delicate Sunbeam Halo */}
      <motion.div
        animate={{
          rotate: [0, 360],
          scale: [0.95, 1.05, 0.95],
        }}
        transition={{
          rotate: { duration: 72, repeat: Infinity, ease: 'linear' },
          scale: { duration: 16, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute top-[12%] end-[-12%] h-[680px] w-[680px] opacity-25 will-change-transform"
      >
        <svg viewBox="0 0 400 400" className="h-full w-full text-[#DFBE7B]" fill="none">
          <circle
            cx="200"
            cy="200"
            r="96"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeDasharray="3 9"
          />
          <circle
            cx="200"
            cy="200"
            r="142"
            stroke="currentColor"
            strokeWidth="0.5"
            strokeDasharray="2 12"
          />
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i * 360) / 16;
            return (
              <line
                key={i}
                x1="200"
                y1="26"
                x2="200"
                y2="68"
                stroke="currentColor"
                strokeWidth="0.7"
                opacity="0.55"
                transform={`rotate(${angle} 200 200)`}
              />
            );
          })}
        </svg>
      </motion.div>

      {/* Secondary Warm Horizon Glow */}
      <motion.div
        animate={{
          x: ['6%', '-8%', '4%', '6%'],
          y: ['4%', '-6%', '2%', '4%'],
          opacity: [0.22, 0.36, 0.25, 0.22],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-40 end-1/4 h-[520px] w-[520px] rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(201,158,76,0.18) 0%, rgba(122,42,26,0.08) 45%, rgba(7,9,7,0) 74%)',
        }}
      />
    </div>
  );
}
