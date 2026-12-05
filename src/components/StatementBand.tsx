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
        isAccent ? 'italic text-accent' : 'text-foreground'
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
      className="relative border-t border-border/50 py-[var(--section-space)]"
    >
      <div className="editorial-container flex flex-col items-center text-center">
        <p className="max-w-5xl font-display text-[clamp(2.25rem,5vw,5rem)] leading-[1.08] tracking-tight text-balance">
          {statement.words.map((word, index) => {
            const isAccent = statement.accentWordIndices.includes(index);
            if (prefersReducedMotion) {
              return (
                <span
                  key={`${word}-${index}`}
                  className={`inline-block mr-[0.26em] ${
                    isAccent ? 'italic text-accent' : 'text-foreground'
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

        <p className="mt-8 max-w-xl font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground md:text-[12px]">
          <span className="mr-2 text-accent" aria-hidden="true">
            ✦
          </span>
          {statement.caption}
        </p>
      </div>
    </section>
  );
}
