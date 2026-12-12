import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { portfolioContent } from '@/src/data/content';
import { Magnetic } from '@/src/components/Magnetic';
import { HeroBackgroundCanvas } from '@/src/components/HeroBackgroundCanvas';
import { Hero3DScene } from '@/src/components/Hero3DScene';

interface HeroProps {
  onPortraitReady: () => void;
}

export function Hero({ onPortraitReady }: HeroProps) {
  const { person, hero } = portfolioContent;
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const [activeDiscipline, setActiveDiscipline] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const ambientGlowY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 32],
  );

  // Pointer-driven ambient spotlight across Hero
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothCursorX = useSpring(cursorX, { stiffness: 120, damping: 24 });
  const smoothCursorY = useSpring(cursorY, { stiffness: 120, damping: 24 });

  useEffect(() => {
    onPortraitReady();
  }, [onPortraitReady]);

  const handleHeroMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    cursorX.set(relX * 72);
    cursorY.set(relY * 56);
  };

  const handleScrollTo = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      aria-label="Introduction"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-[#EEF2FF] via-background to-[#F1F9CF]/65 pt-28 pb-10 md:pt-32 md:pb-12"
    >
      {/* Interactive constellation & aurora wave background canvas */}
      <HeroBackgroundCanvas containerRef={heroRef} />

      {/* Background aurora atmosphere with gentle pointer drift */}
      <motion.div
        style={{ y: ambientGlowY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { x: smoothCursorX, y: smoothCursorY }
          }
          className="aurora-glow-violet absolute -top-28 right-[8%] h-[30rem] w-[30rem] rounded-full blur-3xl opacity-85"
        />
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { x: smoothCursorX, y: smoothCursorY }
          }
          className="aurora-glow-mint absolute bottom-[6%] right-[4%] h-[26rem] w-[26rem] rounded-full blur-3xl opacity-80"
        />
      </motion.div>

      <div className="editorial-container relative z-10 flex flex-1 flex-col justify-center">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.65,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mb-6 font-sans text-[16px] font-bold uppercase tracking-[0.14em] text-muted-foreground"
            >
              {hero.eyebrow}
            </motion.p>

            <h1 className="font-display text-[clamp(3.5rem,8.5vw,8.75rem)] leading-[1.08] tracking-tight text-foreground text-balance">
            <span className="block overflow-hidden pb-5 -mb-3">
              <motion.span
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: '100%' }
                }
                animate={{ opacity: 1, y: '0%' }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.8,
                  delay: prefersReducedMotion ? 0 : 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="block text-[116px] font-bold leading-[1.08]"
              >
                {hero.headlineLineOne}
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-5">
              <motion.span
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: '100%' }
                }
                animate={{ opacity: 1, y: '0%' }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.85,
                  delay: prefersReducedMotion ? 0 : 0.16,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="block text-[116px] font-bold leading-[1.08]"
              >
                {hero.headlineLineTwoPrefix}
                <span className="relative z-0 inline-block px-2 italic text-primary">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-3 -z-10 h-[34%] rounded-sm bg-[hsl(var(--lime))]"
                  />
                  {hero.headlineLineTwoAccent}
                </span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.7,
              delay: prefersReducedMotion ? 0 : 0.24,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-7 max-w-2xl text-base leading-[1.6] text-muted-foreground md:text-lg"
          >
            {hero.lead}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.7,
              delay: prefersReducedMotion ? 0 : 0.32,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-9 flex flex-wrap items-center gap-6"
          >
            <Magnetic>
              <a
                href={hero.primaryCtaHref}
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollTo(hero.primaryCtaHref);
                }}
                className="group inline-flex min-h-[48px] shrink-0 items-center gap-3 whitespace-nowrap rounded-full bg-secondary px-6 py-3 text-sm font-medium text-secondary-foreground shadow-[0_14px_30px_-10px_rgba(11,26,92,0.42)] transition-colors duration-200 hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowDownRight
                  className="h-4 w-4 text-[hsl(var(--lime))] transition-transform duration-200 ease-editorial group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </Magnetic>

              <span className="glass-pill rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-secondary">
                {person.tagline[0]} {person.tagline[1]}
              </span>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <Hero3DScene activeDiscipline={activeDiscipline} />
          </div>
        </div>
      </div>

      {/* Bottom strip: interactive disciplines + Dehradun location + Release the magic cue */}
      <div className="editorial-container relative z-10 mt-14 md:mt-16">
        <div className="flex flex-col justify-between gap-4 border-t border-border pt-6 md:flex-row md:items-start">
          <div className="space-y-2">
            <div
              className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] md:text-[12px]"
              role="tablist"
              aria-label="Design disciplines"
            >
              {hero.disciplines.map((discipline, idx) => {
                const isActive = activeDiscipline === idx;
                return (
                  <span key={discipline.name} className="inline-flex items-center gap-3">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveDiscipline(idx)}
                      onFocus={() => setActiveDiscipline(idx)}
                      onClick={() => setActiveDiscipline(idx)}
                      className={`inline-flex min-h-[32px] items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                        isActive
                          ? 'bg-[hsl(var(--lime))] font-medium text-foreground shadow-sm'
                          : 'text-muted-foreground hover:text-primary'
                      }`}
                    >
                      {isActive && (
                        <span aria-hidden="true" className="text-[10px] text-secondary">
                          ✦
                        </span>
                      )}
                      <span className={idx === 0 ? 'text-[12px] font-bold' : 'font-bold'}>
                        {discipline.name}
                      </span>
                    </button>
                    {idx < hero.disciplines.length - 1 && (
                      <span aria-hidden="true" className="text-border">
                        /
                      </span>
                    )}
                  </span>
                );
              })}
              <span aria-hidden="true" className="text-primary">
                ✦
              </span>
              <span className="font-bold text-secondary">{person.location}</span>
            </div>

            {/* Interactive 1-line discipline preview note */}
            <div className="min-h-[1.5rem]" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.p
                  key={hero.disciplines[activeDiscipline].name}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.22,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="text-sm text-muted-foreground"
                >
                  {hero.disciplines[activeDiscipline].summary}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={() => handleScrollTo('#work')}
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-3 self-start whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background md:self-auto"
            >
              <motion.span
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? { opacity: 0.9 }
                    : { opacity: [0.45, 1, 0.45], y: [0, 3, 0] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
                }
                className="text-accent"
              >
                ✦
              </motion.span>
              <span className="font-bold">{hero.scrollCueLabel}</span>
            </button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
