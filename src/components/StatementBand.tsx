import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { portfolioContent } from '@/src/data/content';

interface RevealWordProps {
  word: string;
  isAccent: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}

function RevealWord({ word, isAccent, progress, range }: RevealWordProps) {
  const opacity = useTransform(progress, range, [0.18, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.26em] ${
        isAccent ? 'italic text-[hsl(var(--lime))]' : 'text-white'
      }`}
    >
      {word}
    </motion.span>
  );
}

export function StatementBand() {
  const { statement } = portfolioContent;
  const prefersReducedMotion = useReducedMotion();
  const bandRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ['start 0.8', 'end 0.55'],
  });

  const total = statement.words.length;

  return (
    <section
      ref={bandRef}
      aria-label="Design philosophy"
      className="relative overflow-hidden border-t border-white/10 bg-[#0B0F14] py-[var(--section-space)] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-secondary/70 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-primary/25 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[hsl(var(--lime)/0.14)] blur-3xl" />
      </div>

      <div className="editorial-container relative z-10 flex flex-col items-center text-center">
        <p className="max-w-5xl font-display text-[clamp(2.25rem,5vw,5rem)] leading-[1.08] tracking-tight text-balance">
          {statement.words.map((word, index) => {
            const isAccent = statement.accentWordIndices.includes(index);
            if (prefersReducedMotion) {
              return (
                <span
                  key={`${word}-${index}`}
                  className={`inline-block mr-[0.26em] ${
                    isAccent ? 'italic text-[hsl(var(--lime))]' : 'text-white'
                  }`}
                >
                  {word}
                </span>
              );
            }

            const start = (index / total) * 0.78;
            const end = Math.min(1, start + 0.24);
            return (
              <RevealWord
                key={`${word}-${index}`}
                word={word}
                isAccent={isAccent}
                progress={scrollYProgress}
                range={[start, end]}
              />
            );
          })}
        </p>

        <p className="mt-8 max-w-xl font-mono text-[11px] uppercase tracking-[0.14em] text-white/75 md:text-[12px]">
          <span className="mr-2 text-[hsl(var(--lime))]" aria-hidden="true">
            ✦
          </span>
          {statement.caption}
        </p>
      </div>
    </section>
  );
}
