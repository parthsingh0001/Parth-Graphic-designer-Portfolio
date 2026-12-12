import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { portfolioContent } from '@/src/data/content';
import { Magnetic } from '@/src/components/Magnetic';

const CONSTELLATION_NODES = [
  { id: 'n1', cx: 56, cy: 76, r: 3 },
  { id: 'n2', cx: 138, cy: 52, r: 2.5 },
  { id: 'n3', cx: 248, cy: 96, r: 3.5 },
  { id: 'n4', cx: 88, cy: 186, r: 2.5 },
  { id: 'n5', cx: 224, cy: 214, r: 3 },
  { id: 'n6', cx: 68, cy: 308, r: 3 },
  { id: 'n7', cx: 256, cy: 332, r: 2.5 },
];

const CONSTELLATION_EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [0, 3],
  [1, 4],
  [2, 4],
  [3, 5],
  [4, 6],
  [5, 6],
];

export function AboutSection() {
  const { about, services, person } = portfolioContent;
  const prefersReducedMotion = useReducedMotion();
  const [hoveredPillar, setHoveredPillar] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  const handleScrollToStory = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.querySelector('#story');
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section
      id="about"
      aria-label="About and Services"
      className="border-t border-border/50 py-[var(--section-space)]"
    >
      <div className="editorial-container">
        {/* Asymmetric About Split */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Portrait with animated constellation overlay */}
          <div className="lg:col-span-5">
            <div
              data-slot={about.portraitSlotName}
              className="aurora-card-frame group relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-2xl border border-primary/20 bg-card shadow-[0_24px_60px_-20px_rgba(11,26,92,0.22)]"
            >
              {!imgError ? (
                <img
                  src={about.portraitImageSrc}
                  alt={about.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full scale-[1.06] object-cover object-[50%_54%] brightness-100 contrast-[1.03] saturate-[0.98] transition-transform duration-700 ease-editorial group-hover:scale-[1.1]"
                />
              ) : (
                <div className="portrait-surface-mesh flex h-full w-full items-center justify-center p-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {person.name}
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="aurora-portrait-glaze pointer-events-none absolute inset-0"
              />

              {/* Animated SVG constellation overlay */}
              <svg
                viewBox="0 0 320 400"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                {CONSTELLATION_EDGES.map(([aIdx, bIdx], idx) => {
                  const a = CONSTELLATION_NODES[aIdx];
                  const b = CONSTELLATION_NODES[bIdx];
                  return (
                    <motion.line
                      key={`${a.id}-${b.id}`}
                      x1={a.cx}
                      y1={a.cy}
                      x2={b.cx}
                      y2={b.cy}
                      stroke="currentColor"
                      strokeWidth="0.85"
                      className="text-white/45 transition-colors duration-300 group-hover:text-[hsl(var(--lime)/0.85)]"
                      initial={prefersReducedMotion ? { opacity: 0.55 } : { pathLength: 0, opacity: 0.25 }}
                      whileInView={{ pathLength: 1, opacity: 0.65 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 1.1,
                        delay: prefersReducedMotion ? 0 : idx * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    />
                  );
                })}

                {CONSTELLATION_NODES.map((node, idx) => (
                  <motion.circle
                    key={node.id}
                    cx={node.cx}
                    cy={node.cy}
                    r={node.r}
                    fill="currentColor"
                    className="text-[hsl(var(--lime))]"
                    animate={
                      prefersReducedMotion
                        ? { opacity: 0.85 }
                        : {
                            opacity: [0.45, 1, 0.45],
                            scale: [0.9, 1.2, 0.9],
                          }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            duration: 3.2,
                            repeat: Infinity,
                            delay: idx * 0.35,
                            ease: 'easeInOut',
                          }
                    }
                  />
                ))}
              </svg>
            </div>
          </div>

          {/* Right: Bio + links */}
          <div className="space-y-7 lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground md:text-[12px]">
              {about.eyebrow}
            </p>

            <h2 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.03] tracking-tight text-foreground text-balance">
              {about.titleLineOne}
              <br />
              {about.titleLineTwoPrefix}
              <span className="relative z-0 inline-block px-1.5 italic text-primary">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 -z-10 h-[34%] rounded-sm bg-[hsl(var(--lime))]"
                />
                {about.titleLineTwoAccent}
              </span>
              <br />
              {about.titleLineThree}
            </h2>

            <div className="max-w-2xl space-y-5 text-base leading-[1.65] text-muted-foreground md:text-lg">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <Magnetic strength={0.2}>
                <a
                  href="#story"
                  onClick={handleScrollToStory}
                  className="group inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>{about.storyLinkLabel}</span>
                  <ArrowDownRight
                    className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </Magnetic>

              <Magnetic strength={0.2}>
                <a
                  href={person.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>{about.linkedinLinkLabel}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-accent transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>

        {/* Services Three Numbered Pillars */}
        <div id="services" className="mt-24 pt-16 border-t border-border/60 md:mt-32 md:pt-20">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground md:text-[12px]">
                {services.eyebrow}
              </p>
              <h3 className="font-display text-[clamp(2rem,4vw,3.75rem)] leading-[1.05] tracking-tight text-foreground">
                {services.titlePrefix}
                <span className="italic text-accent">{services.titleAccent}</span>
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {services.pillars.map((pillar, idx) => {
              const isHovered = hoveredPillar === pillar.number;
              const isNavyCard = idx === 1;
              const isPeriwinkleCard = idx === 2;
              return (
                <motion.article
                  key={pillar.number}
                  onMouseEnter={() => setHoveredPillar(pillar.number)}
                  onMouseLeave={() => setHoveredPillar(null)}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.6,
                    delay: prefersReducedMotion ? 0 : idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`aurora-card-frame flex flex-col justify-between rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-0.5 ${
                    isNavyCard
                      ? 'glass-surface-navy text-secondary-foreground'
                      : isPeriwinkleCard
                        ? 'glass-surface-tint text-foreground'
                        : 'glass-surface text-foreground'
                  }`}
                >
                  <div>
                    <div className="mb-8 flex items-center justify-between">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-medium uppercase tracking-[0.14em] tabular-nums ${
                          isNavyCard
                            ? 'bg-[hsl(var(--lime))] text-foreground'
                            : isPeriwinkleCard
                              ? 'bg-secondary text-secondary-foreground'
                              : 'bg-primary/10 text-primary'
                        }`}
                      >
                        {pillar.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`text-sm transition-transform duration-300 ${
                          isHovered
                            ? isNavyCard
                              ? 'rotate-45 text-[hsl(var(--lime))]'
                              : 'rotate-45 text-primary'
                            : isNavyCard
                              ? 'text-white/50'
                              : 'text-muted-foreground/50'
                        }`}
                      >
                        ✦
                      </span>
                    </div>

                    <h4
                      className={`font-display text-3xl tracking-tight ${
                        isNavyCard ? 'text-white' : 'text-foreground'
                      }`}
                    >
                      {pillar.title}
                    </h4>
                    <p
                      className={`mt-2 font-mono text-[11px] uppercase tracking-[0.14em] ${
                        isNavyCard ? 'text-[hsl(var(--lime))]' : 'text-primary'
                      }`}
                    >
                      {pillar.subtitle}
                    </p>
                  </div>

                  <p
                    className={`mt-6 border-t pt-5 text-sm leading-relaxed md:text-base ${
                      isNavyCard
                        ? 'border-white/15 text-white/80'
                        : 'border-border/70 text-muted-foreground'
                    }`}
                  >
                    {pillar.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
