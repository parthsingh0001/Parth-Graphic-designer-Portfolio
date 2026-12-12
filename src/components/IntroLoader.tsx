import { useEffect, useState, useCallback, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { portfolioContent } from '@/src/data/content';

interface IntroLoaderProps {
  fontsLoaded: boolean;
  heroVisualReady: boolean;
  replayTrigger: number;
  onComplete: () => void;
}

export function IntroLoader({
  fontsLoaded,
  heroVisualReady,
  replayTrigger,
  onComplete,
}: IntroLoaderProps) {
  const { introLoader } = portfolioContent;
  const prefersReducedMotion = useReducedMotion();

  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem(introLoader.sessionKey) !== 'true';
  });

  const [showTitle, setShowTitle] = useState(false);
  const completedRef = useRef(false);

  const loadedCount = (fontsLoaded ? 1 : 0) + (heroVisualReady ? 1 : 0);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    try {
      window.sessionStorage.setItem(introLoader.sessionKey, 'true');
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setIsVisible(false);
    onComplete();
  }, [introLoader.sessionKey, onComplete]);

  // Handle replay trigger from footer
  useEffect(() => {
    if (replayTrigger > 0) {
      completedRef.current = false;
      setShowTitle(false);
      setIsVisible(true);
    }
  }, [replayTrigger]);

  // Reveal italic-accent title once assets reach 2/2 or briefly after mount
  useEffect(() => {
    if (!isVisible) return;

    if (loadedCount === 2) {
      const titleTimer = window.setTimeout(() => setShowTitle(true), 220);
      return () => window.clearTimeout(titleTimer);
    }

    const fallbackTitleTimer = window.setTimeout(() => setShowTitle(true), 1200);
    return () => window.clearTimeout(fallbackTitleTimer);
  }, [isVisible, loadedCount]);

  // Auto-exit once title is shown, capped at maxDurationMs (3.5s)
  useEffect(() => {
    if (!isVisible) return;

    const maxCapTimer = window.setTimeout(() => {
      finishIntro();
    }, introLoader.maxDurationMs);

    return () => window.clearTimeout(maxCapTimer);
  }, [isVisible, introLoader.maxDurationMs, finishIntro]);

  useEffect(() => {
    if (!isVisible || !showTitle) return;

    const settleTimer = window.setTimeout(() => {
      finishIntro();
    }, 1150);

    return () => window.clearTimeout(settleTimer);
  }, [isVisible, showTitle, finishIntro]);

  const sparkles = [0, 1, 2, 3, 4];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="intro-loader"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio introduction"
          initial={{ y: 0, opacity: 1 }}
          animate={{ y: 0, opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.35 } }
              : {
                  y: '-100%',
                  transition: {
                    duration: 0.85,
                    ease: [0.16, 1, 0.3, 1],
                  },
                }
          }
          className="fixed inset-0 z-50 flex flex-col justify-between bg-gradient-to-br from-[#EEF2FF] via-background to-[#EFFAD6]/80 px-6 py-8 md:px-12 md:py-10"
        >
          {/* Ambient subtle aurora glow */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            aria-hidden="true"
          >
            <div className="aurora-glow-violet absolute -left-24 -top-24 h-96 w-96 rounded-full blur-3xl opacity-80" />
            <div className="aurora-glow-mint absolute -bottom-24 -right-24 h-96 w-96 rounded-full blur-3xl opacity-80" />
          </div>

          {/* Top bar with skip link */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              {portfolioContent.person.monogram}
            </span>
            <button
              type="button"
              onClick={finishIntro}
              className="inline-flex min-h-[44px] items-center px-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {introLoader.skipLabel}
            </button>
          </div>

          {/* Center loader choreography */}
          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
            <div
              className="mb-6 flex items-center gap-3 text-accent"
              aria-hidden="true"
            >
              {sparkles.map((index) => (
                <motion.span
                  key={index}
                  initial={prefersReducedMotion ? { opacity: 0.8 } : { opacity: 0.25, scale: 0.85 }}
                  animate={
                    prefersReducedMotion
                      ? { opacity: 0.8 }
                      : {
                          opacity: [0.3, 1, 0.3],
                          scale: [0.85, 1.1, 0.85],
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.2 }
                      : {
                          duration: 1.6,
                          repeat: Infinity,
                          delay: index * 0.14,
                          ease: 'easeInOut',
                        }
                  }
                  className="text-sm leading-none"
                >
                  ✦
                </motion.span>
              ))}
            </div>

            <div className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground md:text-[12px]">
              <span>{introLoader.label}</span>
              <span aria-hidden="true" className="text-border">
                /
              </span>
              <span className="rounded-full bg-[hsl(var(--lime))] px-2 py-0.5 font-medium tabular-nums text-foreground" aria-live="polite">
                {loadedCount}/2
              </span>
            </div>

            <div className="min-h-[4.5rem] flex items-center justify-center">
              <motion.p
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
                animate={
                  showTitle
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: prefersReducedMotion ? 0 : 12 }
                }
                transition={{
                  duration: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-display text-4xl tracking-tight text-foreground md:text-6xl"
              >
                {introLoader.titlePrefix}
                <span className="relative z-0 inline-block px-2 italic text-primary">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-1 -z-10 h-[34%] rounded-sm bg-[hsl(var(--lime))]"
                  />
                  {introLoader.titleAccent}
                </span>
              </motion.p>
            </div>
          </div>

          {/* Bottom spacer for vertical balance */}
          <div className="relative z-10 flex items-center justify-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground/70">
              {portfolioContent.person.location}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
