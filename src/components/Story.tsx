import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { portfolioContent } from '@/src/data/content';
import { Magnetic } from '@/src/components/Magnetic';

export function Story() {
  const { story } = portfolioContent;
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    if (value < 0.33) {
      setActiveIndex(0);
    } else if (value < 0.67) {
      setActiveIndex(1);
    } else {
      setActiveIndex(2);
    }
  });

  // Background glow shifts subtly per chapter
  const violetGlowX = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ['-8%', '32%', '18%'],
  );
  const mintGlowX = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ['42%', '-10%', '28%'],
  );

  const jumpToChapter = (index: number) => {
    setActiveIndex(index);
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = Math.max(
      0,
      sectionRef.current.offsetHeight - window.innerHeight,
    );
    const ratios = [0.08, 0.5, 0.9];
    window.scrollTo({
      top: sectionTop + scrollable * ratios[index],
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleScrollToWork = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.querySelector(story.ctaHref);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const activeChapter = story.chapters[activeIndex] ?? story.chapters[0];

  if (prefersReducedMotion) {
    return (
      <section
        id="story"
        aria-label={story.sectionLabel}
        className="border-t border-white/10 bg-secondary py-[var(--section-space)] text-secondary-foreground"
      >
        <div className="editorial-container space-y-16">
          {story.chapters.map((chapter) => (
            <article key={chapter.number} className="grid gap-6 md:grid-cols-12">
              <div className="md:col-span-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[hsl(var(--lime))]">
                  {chapter.eyebrow}
                </p>
              </div>
              <div className="space-y-4 md:col-span-8">
                <h2 className="font-display text-[clamp(2.25rem,5vw,5rem)] leading-[1.02] tracking-tight text-white">
                  {chapter.titlePrefix}
                  <span className="italic text-[hsl(var(--lime))]">{chapter.titleAccent}</span>
                </h2>
                <p className="max-w-2xl text-base leading-[1.65] text-white/80 md:text-lg">
                  {chapter.body}
                </p>
              </div>
            </article>
          ))}
          <div className="pt-4">
            <a
              href={story.ctaHref}
              onClick={handleScrollToWork}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-white hover:text-[hsl(var(--lime))]"
            >
              <span>{story.ctaLabel}</span>
              <ArrowDownRight className="h-4 w-4 text-[hsl(var(--lime))]" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="story"
      ref={sectionRef}
      aria-label={story.sectionLabel}
      className="relative h-[280vh] border-t border-white/10 bg-secondary text-secondary-foreground"
    >
      <div className="sticky top-0 flex min-h-screen flex-col justify-between overflow-hidden py-24 md:py-28">
        {/* Shifting Navy/Royal/Lime glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <motion.div
            style={{ x: violetGlowX }}
            className="absolute left-[10%] top-[18%] h-[28rem] w-[28rem] rounded-full bg-primary/30 blur-3xl"
          />
          <motion.div
            style={{ x: mintGlowX }}
            className="absolute bottom-[14%] right-[12%] h-[24rem] w-[24rem] rounded-full bg-[hsl(var(--lime)/0.18)] blur-3xl"
          />
        </div>

        <div className="editorial-container relative z-10 flex flex-1 flex-col justify-center py-6">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left chapter index 01 02 03 */}
            <div className="flex flex-row items-center gap-6 lg:col-span-3 lg:flex-col lg:items-start lg:gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/65">
                {story.sectionLabel}
              </span>
              <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-3">
                {story.chapters.map((chapter, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <button
                      key={chapter.number}
                      type="button"
                      onClick={() => jumpToChapter(idx)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`group inline-flex min-h-[40px] items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--lime))] ${
                        isActive
                          ? 'text-[hsl(var(--lime))]'
                          : 'text-white/55 hover:text-white'
                      }`}
                    >
                      <span className="tabular-nums">{chapter.number}</span>
                      <span
                        aria-hidden="true"
                        className={`hidden h-[1.5px] transition-all duration-300 lg:inline-block ${
                          isActive
                            ? 'w-10 bg-[hsl(var(--lime))]'
                            : 'w-4 bg-white/25 group-hover:w-7'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right single active chapter — non-overlapping sequential fade */}
            <div className="lg:col-span-9">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeChapter.number}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{
                    duration: 0.35,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col justify-center"
                >
                  <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[hsl(var(--lime))] md:text-[12px]">
                    {activeChapter.eyebrow}
                  </p>
                  <h2 className="max-w-4xl font-display text-[clamp(2.25rem,5vw,5rem)] leading-[1.04] tracking-tight text-white text-balance">
                    {activeChapter.titlePrefix}
                    <span className="italic text-[hsl(var(--lime))]">
                      {activeChapter.titleAccent}
                    </span>
                  </h2>
                  <p className="mt-6 max-w-2xl text-base leading-[1.65] text-white/80 md:text-lg">
                    {activeChapter.body}
                  </p>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Bottom CTA to jump to Selected Work */}
        <div className="editorial-container relative z-10 flex items-center justify-between border-t border-white/15 pt-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/65 tabular-nums">
            Chapter {activeChapter.number} / 03
          </span>

          <Magnetic strength={0.2}>
            <a
              href={story.ctaHref}
              onClick={handleScrollToWork}
              className="glass-dark-pill group inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:text-[hsl(var(--lime))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--lime))]"
            >
              <span>{story.ctaLabel}</span>
              <ArrowDownRight
                className="h-4 w-4 text-[hsl(var(--lime))] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
