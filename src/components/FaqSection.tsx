import { ArrowDownRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { portfolioContent } from '@/src/data/content';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/src/components/ui/accordion';
import { Magnetic } from '@/src/components/Magnetic';

export function FaqSection() {
  const { faq } = portfolioContent;
  const prefersReducedMotion = useReducedMotion();

  const handleScrollToContact = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.querySelector('#contact');
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="border-t border-border/50 py-[var(--section-space)]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-secondary md:text-[12px]">
              {faq.eyebrow}
            </p>
            <h2 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.02] tracking-tight text-foreground">
              {faq.titlePrefix}
              <span className="relative z-0 inline-block px-1.5 italic text-primary">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 -z-10 h-[34%] rounded-sm bg-[hsl(var(--lime))]"
                />
                {faq.titleAccent}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-8">
            <Accordion type="single" collapsible className="border-t border-border">
              {faq.items.map((item) => (
                <AccordionItem key={item.id} value={item.id}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <span className="text-base text-muted-foreground">
                {faq.closingPrompt}
              </span>
              <Magnetic strength={0.2}>
                <a
                  href="#contact"
                  onClick={handleScrollToContact}
                  className="group inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-secondary px-5 py-2 text-sm font-medium text-secondary-foreground shadow-sm transition-colors hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>{faq.closingCtaLabel}</span>
                  <ArrowDownRight
                    className="h-4 w-4 text-[hsl(var(--lime))] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
