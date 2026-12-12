import { useState, useEffect } from 'react';
import {
  motion,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';
import { Menu, X } from 'lucide-react';
import { portfolioContent } from '@/src/data/content';
import { Magnetic } from '@/src/components/Magnetic';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from '@/src/components/ui/sheet';

export function Navbar() {
  const { person, navigation } = portfolioContent;
  const prefersReducedMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setIsScrolled(latest > 36);

    if (mobileOpen) {
      setIsHidden(false);
      return;
    }

    if (latest > 110 && latest > previous) {
      setIsHidden(true);
    } else if (latest < previous || latest <= 80) {
      setIsHidden(false);
    }
  });

  useEffect(() => {
    if (mobileOpen) {
      setIsHidden(false);
    }
  }, [mobileOpen]);

  const scrollToTop = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    closeSheet = false,
  ) => {
    if (closeSheet) {
      setMobileOpen(false);
    }
    if (href.startsWith('#')) {
      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    }
  };

  return (
    <>
      {/* Keyboard skip link */}
      <a
        href="#work"
        onClick={(e) => handleAnchorClick(e, '#work')}
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-4 focus:z-[60] focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-full focus:bg-card focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.14em] focus:text-foreground focus:ring-2 focus:ring-primary"
      >
        {navigation.skipToWorkLabel}
      </a>

      <motion.header
        initial={false}
        animate={{ y: isHidden ? '-100%' : '0%' }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.32,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`fixed inset-x-0 top-0 z-30 transition-colors duration-300 ${
          isScrolled
            ? 'glass-surface border-b'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        {/* 3px aurora scroll progress line */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="h-[3px] w-full origin-left bg-aurora"
        />

        <div className="editorial-container flex h-20 items-center justify-between gap-8">
          {/* Zone 1: Brand monogram / logo */}
          <a
            href="#top"
            onClick={scrollToTop}
            aria-label={`${person.name} — Back to top`}
            className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap font-display text-2xl tracking-tight text-foreground transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span className="text-[30px] font-bold">{person.monogram}</span>
            <span
              aria-hidden="true"
              className="text-xs text-accent opacity-0 transition-all duration-300 ease-editorial group-hover:rotate-45 group-hover:opacity-100"
            >
              ✦
            </span>
          </a>

          {/* Zone 2: Desktop links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {navigation.links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="group relative inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap text-sm font-normal text-foreground/90 transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span className="text-[16px]">{item.label}</span>
                {typeof item.count === 'number' && (
                  <span
                    className="ml-1.5 rounded-full bg-[hsl(var(--lime))] px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none tabular-nums text-foreground"
                    aria-label={`${item.count} projects`}
                  >
                    {String(item.count).padStart(2, '0')}
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className="absolute bottom-2 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-primary transition-transform duration-300 ease-editorial group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary CTA + Mobile Sheet Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden md:block">
              <Magnetic>
                <a
                  href={navigation.ctaHref}
                  onClick={(e) => handleAnchorClick(e, navigation.ctaHref)}
                  className="inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors duration-200 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {navigation.ctaLabel}
                </a>
              </Magnetic>
            </div>

            {/* Mobile Hamburger + shadcn Sheet */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label="Open navigation menu"
                  aria-expanded={mobileOpen}
                  className="glass-pill inline-flex h-11 w-11 items-center justify-center rounded-full border text-foreground transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background md:hidden"
                >
                  <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </SheetTrigger>

              <SheetContent
                side="full"
                hideDefaultClose
                className="flex flex-col justify-between bg-background px-6 py-8"
              >
                <SheetHeader className="sr-only">
                  <SheetTitle>Navigation Menu</SheetTitle>
                  <SheetDescription>
                    Site sections and contact link for Parth Singh Karki
                  </SheetDescription>
                </SheetHeader>

                {/* Sheet top row */}
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl tracking-tight text-foreground">
                    {person.monogram}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>

                {/* Staggered large serif links */}
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-4 py-8"
                >
                  {navigation.links.map((item, idx) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleAnchorClick(e, item.href, true)}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 18 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.45,
                        delay: prefersReducedMotion ? 0 : 0.08 + idx * 0.07,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="group flex min-h-[52px] items-baseline justify-between border-b border-border/60 py-2 font-display text-4xl tracking-tight text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <span>{item.label}</span>
                      {typeof item.count === 'number' ? (
                        <span className="rounded-full bg-[hsl(var(--lime))] px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-foreground">
                          {String(item.count).padStart(2, '0')}
                        </span>
                      ) : (
                        <span className="font-mono text-xs text-muted-foreground">
                          0{idx + 1}
                        </span>
                      )}
                    </motion.a>
                  ))}

                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 18 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.45,
                      delay: prefersReducedMotion
                        ? 0
                        : 0.08 + navigation.links.length * 0.07,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="pt-6"
                  >
                    <a
                      href={navigation.ctaHref}
                      onClick={(e) =>
                        handleAnchorClick(e, navigation.ctaHref, true)
                      }
                      className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-primary px-6 py-3 font-sans text-base font-medium text-primary-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {navigation.ctaLabel}
                    </a>
                  </motion.div>
                </nav>

                {/* Sheet footer metadata */}
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  <span>{person.location}</span>
                  <span>{person.role}</span>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </motion.header>
    </>
  );
}
