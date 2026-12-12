import { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Phone, RotateCcw } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { portfolioContent } from '@/src/data/content';
import { Magnetic } from '@/src/components/Magnetic';

interface ContactFooterProps {
  onReplayIntro: () => void;
}

export function ContactFooter({ onReplayIntro }: ContactFooterProps) {
  const { person, contact, footer } = portfolioContent;
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    if (!copiedPhone) return;
    const timer = window.setTimeout(() => setCopiedPhone(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copiedPhone]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(person.phone.replace(/\s+/g, ''));
      setCopiedPhone(true);
    } catch {
      setCopiedPhone(false);
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      {/* Full Contact Section */}
      <section
        id="contact"
        aria-label="Contact"
        className="relative overflow-hidden border-t border-border/50 bg-gradient-to-br from-[#EEF2FF] via-background to-[#EFFAD6]/75 py-[var(--section-space)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="aurora-glow-violet absolute left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-75" />
          <div className="aurora-glow-mint absolute bottom-0 right-[18%] h-[24rem] w-[24rem] rounded-full blur-3xl opacity-75" />
        </div>

        <div className="editorial-container relative z-10 flex flex-col items-center text-center">
          <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.14em] text-secondary md:text-[12px]">
            {contact.eyebrow}
          </p>

          <h2 className="max-w-4xl font-display text-[clamp(3rem,8vw,7.5rem)] leading-[0.95] tracking-tight text-foreground text-balance">
            {contact.titlePrefix}
            <span className="relative z-0 inline-block px-2 italic text-primary">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-2 -z-10 h-[32%] rounded-sm bg-[hsl(var(--lime))]"
              />
              {contact.titleAccent}
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {contact.subline}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Magnetic>
              <a
                href={`mailto:${person.email}`}
                className="group inline-flex min-h-[56px] items-center gap-3 whitespace-nowrap rounded-full bg-secondary px-8 py-4 font-display text-2xl tracking-tight text-secondary-foreground shadow-[0_18px_40px_-14px_rgba(11,26,92,0.48)] transition-colors duration-200 hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background md:text-3xl"
              >
                <span>{person.email}</span>
                <ArrowUpRight
                  className="h-5 w-5 text-[hsl(var(--lime))] transition-transform duration-200 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
              className="glass-pill inline-flex min-h-[56px] items-center gap-2 whitespace-nowrap rounded-full border px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors duration-200 hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-primary" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-medium text-primary">{contact.copiedEmailLabel}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-primary" strokeWidth={1.5} aria-hidden="true" />
                  <span>{contact.copyEmailLabel}</span>
                </>
              )}
            </button>
          </div>

          {/* Phone number & LinkedIn row */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <div className="glass-pill inline-flex items-center gap-2 rounded-full border pl-5 pr-2 py-1.5">
              <a
                href={`tel:${person.phone.replace(/\s+/g, '')}`}
                aria-label={`Call ${person.phone}`}
                className="group inline-flex min-h-[40px] items-center gap-2.5 whitespace-nowrap font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary tabular-nums"
              >
                <Phone
                  className="h-3.5 w-3.5 text-primary transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{person.phone}</span>
              </a>

              <span aria-hidden="true" className="h-4 w-px bg-border" />

              <button
                type="button"
                onClick={handleCopyPhone}
                aria-label={copiedPhone ? 'Phone number copied to clipboard' : 'Copy phone number'}
                className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full px-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {copiedPhone ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-primary" strokeWidth={1.75} aria-hidden="true" />
                    <span className="font-medium text-primary">{contact.copiedPhoneLabel}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>{contact.copyPhoneLabel}</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={person.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill group inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full border px-4 font-mono text-xs uppercase tracking-[0.14em] text-secondary transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>LinkedIn</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-primary transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Full Ink Footer */}
      <footer className="border-t border-white/10 bg-[#0B0F14] py-8 text-white">
        <div className="editorial-container flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="font-display text-2xl tracking-tight text-white">
              {person.monogram}
            </span>
            <span className="text-sm text-white/70">
              {footer.copyright}
            </span>
            <span aria-hidden="true" className="text-[hsl(var(--lime))]">
              ✦
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/70">
              {footer.craftedNote}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap px-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white/75 transition-colors duration-200 hover:text-[hsl(var(--lime))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>{footer.replayIntroLabel}</span>
            </button>

            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={handleBackToTop}
                className="glass-dark-pill inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-primary hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>{footer.backToTopLabel}</span>
                <ArrowUp className="h-3.5 w-3.5 text-[hsl(var(--lime))]" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </Magnetic>
          </div>
        </div>
      </footer>
    </>
  );
}
