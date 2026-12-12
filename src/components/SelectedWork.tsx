import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Grid2X2 } from 'lucide-react';
import { portfolioContent, type ProjectItem } from '@/src/data/content';
import { ProjectArtwork } from '@/src/components/ProjectArtwork';
import { Magnetic } from '@/src/components/Magnetic';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/src/components/ui/dialog';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  exploreLabel: string;
}

function ProjectCard({ project, onSelect, exploreLabel }: ProjectCardProps) {
  return (
    <article
      data-slot={project.slotName}
      data-cursor="explore"
      className="aurora-card-frame group relative flex w-[82vw] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[0_14px_40px_-18px_rgba(11,26,92,0.16)] transition-all duration-300 hover:shadow-[0_22px_50px_-16px_rgba(47,91,255,0.22)] sm:w-[360px] md:w-[400px]"
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Explore ${project.title} case study`}
        className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
      >
        {/* 4:5 editorial cover */}
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          {project.coverImageSrc ? (
            <div className={`${project.meshClass} relative h-full w-full`}>
              <img
                src={project.coverImageSrc}
                alt={project.coverImageAlt ?? project.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
              />
            </div>
          ) : (
            <div
              className={`${project.meshClass} h-full w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.04]`}
            >
              <div className="flex h-full w-full flex-col justify-between p-5">
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl leading-none text-foreground/85 tabular-nums">
                    {project.index}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                    {project.year}
                  </span>
                </div>

                <div className="my-auto h-56 w-full">
                  <ProjectArtwork motif={project.motif} />
                </div>

                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  <span>{project.client}</span>
                  <span className="text-accent" aria-hidden="true">
                    ✦
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Hover glass "Explore project" reveal */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center bg-secondary/20 opacity-0 backdrop-blur-[3px] transition-opacity duration-300 ease-editorial group-hover:opacity-100"
          >
            <span className="glass-surface-navy inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-secondary-foreground">
              <span>{exploreLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[hsl(var(--lime))]" strokeWidth={1.75} />
            </span>
          </div>
        </div>

        {/* Metadata footer */}
        <div className="flex flex-1 flex-col justify-between gap-3 border-t border-border/70 p-5">
          <div className="space-y-2">
            {project.coverImageSrc && (
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <span className="rounded-full bg-[hsl(var(--lime))] px-2 py-0.5 font-medium text-foreground tabular-nums">
                    {project.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-secondary">{project.client}</span>
                </span>
                <span className="tabular-nums">{project.year}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              {project.categories.map((cat, idx) => (
                <span key={cat} className="inline-flex items-center gap-2">
                  <span>{cat}</span>
                  {idx < project.categories.length - 1 && (
                    <span aria-hidden="true" className="text-accent/80">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-2xl leading-tight tracking-tight text-foreground transition-colors group-hover:text-accent">
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {project.tagline}
            </p>
          </div>
        </div>
      </button>
    </article>
  );
}

export function SelectedWork() {
  const { work } = portfolioContent;
  const prefersReducedMotion = useReducedMotion();
  const trackWrapperRef = useRef<HTMLDivElement>(null);

  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showAllGrid, setShowAllGrid] = useState(false);

  const { scrollYProgress } = useScroll({
    target: trackWrapperRef,
    offset: ['start start', 'end end'],
  });

  const horizontalX = useTransform(scrollYProgress, [0, 1], ['0%', '-62%']);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      work.projects.length - 1,
      Math.max(0, Math.round(latest * (work.projects.length - 1))),
    );
    setActiveCardIndex(idx);
  });

  const selectedIndex = selectedProject
    ? work.projects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const handleStepProject = (direction: -1 | 1) => {
    if (selectedIndex === -1) return;
    const nextIdx =
      (selectedIndex + direction + work.projects.length) % work.projects.length;
    setSelectedProject(work.projects[nextIdx]);
  };

  return (
    <section
      id="work"
      aria-label="Selected Work"
      className="relative border-t border-border/50 bg-gradient-to-b from-background via-[#EEF2FF]/75 to-background pt-[var(--section-space)]"
    >
      {/* Section Header */}
      <div className="editorial-container pb-10 md:pb-12">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-secondary md:text-[12px]">
              {work.eyebrow}
            </p>
            <h2 className="font-display text-[clamp(2.25rem,5vw,5rem)] leading-[1.0] tracking-tight text-foreground text-balance">
              {work.titlePrefix}
              <span className="relative z-0 inline-block px-1.5 italic text-primary">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 -z-10 h-[34%] rounded-sm bg-[hsl(var(--lime))]"
                />
                {work.titleAccent}
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md text-base leading-relaxed text-muted-foreground">
              {work.subline}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Toggle: Grid Index vs Pinned Horizontal Gallery */}
      {showAllGrid ? (
        <div className="editorial-container pb-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {work.projects.map((project) => (
              <div key={project.id} className="flex justify-center">
                <ProjectCard
                  project={project}
                  onSelect={setSelectedProject}
                  exploreLabel={work.exploreLabel}
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Mobile & Reduced Motion: Swipeable snap-x scroller */}
          <div
            className={`${
              prefersReducedMotion ? 'block' : 'block lg:hidden'
            } pb-12`}
          >
            <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4">
              {work.projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                  exploreLabel={work.exploreLabel}
                />
              ))}
            </div>
          </div>

          {/* Desktop: Pinned horizontal gallery */}
          {!prefersReducedMotion && (
            <div ref={trackWrapperRef} className="relative hidden h-[300vh] lg:block">
              <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
                <div className="editorial-container mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    <span className="rounded-full bg-[hsl(var(--lime))] px-2.5 py-0.5 font-medium text-foreground tabular-nums">
                      {String(activeCardIndex + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span className="font-medium text-secondary tabular-nums">
                      {String(work.projects.length).padStart(2, '0')}
                    </span>
                  </div>

                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    <span className="mr-2 text-accent" aria-hidden="true">
                      ✦
                    </span>
                    {work.scrollHint}
                  </span>
                </div>

                <div className="pl-12">
                  <motion.div
                    style={{ x: horizontalX }}
                    className="flex w-max gap-8 pr-24"
                  >
                    {work.projects.map((project) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        onSelect={setSelectedProject}
                        exploreLabel={work.exploreLabel}
                      />
                    ))}
                  </motion.div>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* Below gallery: View all 06 projects toggle */}
      <div className="editorial-container pb-[var(--section-space)] pt-4">
        <div className="flex items-center justify-between border-t border-border/60 pt-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            Click any card to inspect full case study
          </span>

          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={() => setShowAllGrid((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-secondary px-5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-secondary-foreground shadow-sm transition-colors hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Grid2X2 className="h-3.5 w-3.5 text-[hsl(var(--lime))]" strokeWidth={1.75} aria-hidden="true" />
              <span>{showAllGrid ? work.closeIndexLabel : work.viewAllLabel}</span>
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Case Study Modal */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent>
          {selectedProject && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center gap-3 pr-12 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <span className="text-accent tabular-nums">
                  {selectedProject.index}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.client}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedProject.year}</span>
              </div>

              <div>
                <DialogTitle>{selectedProject.title}</DialogTitle>
                <DialogDescription className="mt-3 max-w-2xl">
                  {selectedProject.tagline}
                </DialogDescription>
              </div>

              {/* Wide case study visual showcase */}
              <div
                className={`${selectedProject.meshClass} relative flex ${
                  selectedProject.coverImageSrc ? 'h-80 md:h-[26rem]' : 'h-64 md:h-80'
                } w-full items-center justify-center overflow-hidden rounded-xl border border-border p-6`}
              >
                {selectedProject.coverImageSrc ? (
                  <img
                    src={selectedProject.coverImageSrc}
                    alt={selectedProject.coverImageAlt ?? selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="h-full max-h-full w-auto rounded-lg object-contain shadow-lg"
                  />
                ) : (
                  <div className="h-full w-64">
                    <ProjectArtwork motif={selectedProject.motif} />
                  </div>
                )}
                <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-foreground">
                  <span className="glass-pill rounded-full border px-3 py-1">
                    {selectedProject.role}
                  </span>
                  <span className="glass-pill rounded-full border px-3 py-1">
                    {selectedProject.typefacePair}
                  </span>
                </div>
              </div>

              {/* Brief & Approach */}
              <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-2">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    The Brief
                  </h4>
                  <p className="text-sm leading-relaxed text-foreground/90 md:text-base">
                    {selectedProject.brief}
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    Craft & Direction
                  </h4>
                  <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                    {selectedProject.approach}
                  </p>
                </div>
              </div>

              {/* Deliverables & Palette Notes */}
              <div className="grid gap-6 border-t border-border pt-6 md:grid-cols-2">
                <div className="space-y-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    Deliverables
                  </span>
                  <p className="text-sm text-foreground">
                    {selectedProject.deliverables.join(' · ')}
                  </p>
                </div>
                <div className="space-y-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    Visual System Notes
                  </span>
                  <p className="text-sm text-foreground">
                    {selectedProject.paletteLabels.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Previous / Next Case Study Footer */}
              <div className="flex items-center justify-between border-t border-border pt-5">
                <button
                  type="button"
                  onClick={() => handleStepProject(-1)}
                  className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleStepProject(1)}
                  className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>Next project</span>
                  <ArrowRight className="h-4 w-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
