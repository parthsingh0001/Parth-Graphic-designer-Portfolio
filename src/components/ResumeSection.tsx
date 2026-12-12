import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Plus,
  Printer,
} from 'lucide-react';
import { portfolioContent } from '@/src/data/content';
import { Magnetic } from '@/src/components/Magnetic';
import { ToolIcon } from '@/src/components/ToolIcon';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/src/components/ui/dialog';

export function ResumeSection() {
  const { person, resume } = portfolioContent;
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const [selectedRoleIndex, setSelectedRoleIndex] = useState(0);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [expandedAward, setExpandedAward] = useState<string | null>(
    resume.awards[0]?.title ?? null,
  );
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const activeRole =
    resume.experience[selectedRoleIndex] ?? resume.experience[0];

  const matchingRolesForSkill = useMemo(() => {
    if (!activeSkill) return [];
    return resume.experience
      .map((exp, index) => ({ exp, index }))
      .filter(({ exp }) => exp.skillsUsed.includes(activeSkill));
  }, [activeSkill, resume.experience]);

  const handleSelectRoleById = (experienceId: string) => {
    const idx = resume.experience.findIndex((item) => item.id === experienceId);
    if (idx !== -1) {
      setSelectedRoleIndex(idx);
      stageRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
      });
    }
  };

  const handleCopyCvSummary = async () => {
    const plainText = [
      `${person.name} — ${resume.roleLine}`,
      `${person.location} · ${person.email} · ${person.phone}`,
      `LinkedIn: ${person.linkedinUrl}`,
      '',
      'PROFILE',
      resume.profile,
      '',
      'EXPERIENCE',
      ...resume.experience.map(
        (job) =>
          `${job.role}, ${job.company} (${job.context}, ${job.location})\n${job.highlights
            .map((h) => `- ${h}`)
            .join('\n')}`,
      ),
      '',
      `EDUCATION: ${resume.education.degree}, ${resume.education.institution} (${resume.education.period})`,
      '',
      'AWARDS & CERTIFICATIONS',
      ...resume.awards.map((a) => `- ${a.title}, ${a.issuer} (${a.year})`),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(plainText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <section
      id="resume"
      aria-label="Resume and Experience"
      className="border-t border-border/50 bg-[#EEF2FF]/55 py-[var(--section-space)]"
    >
      <div className="editorial-container">
        {/* Top Section Header + Interactive Actions */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-border pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-secondary md:text-[12px]">
              {resume.eyebrow}
            </p>
            <h2 className="font-display text-[clamp(2.25rem,5vw,4.75rem)] leading-[1.02] tracking-tight text-foreground">
              {resume.titlePrefix}
              <span className="relative z-0 inline-block px-1.5 italic text-primary">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 -z-10 h-[34%] rounded-sm bg-[hsl(var(--lime))]"
                />
                {resume.titleAccent}
              </span>
            </h2>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              {person.name} · {resume.roleLine}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={() => setCvModalOpen(true)}
                className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-secondary px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-secondary-foreground shadow-sm transition-colors hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <FileText className="h-4 w-4 text-[hsl(var(--lime))]" strokeWidth={1.75} aria-hidden="true" />
                <span>Formatted CV</span>
              </button>
            </Magnetic>

            <Magnetic>
              <a
                href={resume.fileUrl}
                download="Parth_Singh_Karki_Resume.txt"
                className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-primary px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-primary-foreground shadow-sm transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Download className="h-4 w-4 text-[hsl(var(--lime))]" strokeWidth={1.75} aria-hidden="true" />
                <span>{resume.downloadLabel}</span>
              </a>
            </Magnetic>
          </div>
        </div>

        {/* 1. Interactive Experience Deck */}
        <div
          ref={stageRef}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left Role Selector Rail */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Experience Deck
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                {activeRole.index} / 0{resume.experience.length}
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Select work experience"
              className="flex flex-col gap-3"
            >
              {resume.experience.map((job, idx) => {
                const isSelected = selectedRoleIndex === idx;
                const matchesSkill =
                  activeSkill !== null && job.skillsUsed.includes(activeSkill);

                return (
                  <button
                    key={job.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedRoleIndex(idx)}
                    className={`group relative flex w-full flex-col gap-1.5 rounded-2xl border p-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isSelected
                        ? 'glass-surface-navy text-secondary-foreground'
                        : matchesSkill
                          ? 'glass-surface-tint border-primary/45'
                          : 'glass-surface hover:border-primary/40'
                    }`}
                  >
                    {isSelected && !prefersReducedMotion && (
                      <motion.span
                        layoutId="resume-active-role-glow"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-2xl border border-[hsl(var(--lime)/0.55)]"
                        transition={{
                          duration: 0.35,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      />
                    )}

                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
                      <span
                        className={`tabular-nums ${
                          isSelected ? 'text-[hsl(var(--lime))]' : 'text-muted-foreground'
                        }`}
                      >
                        {job.index} · {job.location}
                      </span>
                      {matchesSkill && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                            isSelected
                              ? 'bg-[hsl(var(--lime))] text-foreground'
                              : 'bg-primary/10 text-primary'
                          }`}
                        >
                          ✦ {activeSkill}
                        </span>
                      )}
                    </div>

                    <span
                      className={`font-display text-2xl tracking-tight ${
                        isSelected ? 'text-white' : 'text-foreground'
                      }`}
                    >
                      {job.company}
                    </span>
                    <span
                      className={`text-sm ${
                        isSelected ? 'text-white/75' : 'text-muted-foreground'
                      }`}
                    >
                      {job.role} · {job.context}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Live Role Spotlight Panel */}
          <div className="lg:col-span-8">
            <div className="aurora-card-frame glass-surface relative flex h-full flex-col justify-between rounded-2xl border p-7 md:p-10">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeRole.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -10 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.28,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex h-full flex-col justify-between gap-8"
                >
                  <div>
                    {/* Top row: Role title & Outcome highlight */}
                    <div className="flex flex-col justify-between gap-6 border-b border-border/70 pb-7 md:flex-row md:items-end">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                          {activeRole.context} · {activeRole.location}
                        </p>
                        <h3 className="mt-2 font-display text-3xl tracking-tight text-foreground md:text-5xl">
                          {activeRole.role}{' '}
                          <span className="italic text-accent">
                            at {activeRole.company}
                          </span>
                        </h3>
                      </div>

                      <div className="glass-surface-tint shrink-0 rounded-xl border px-4 py-3 md:px-5">
                        <p className="font-display text-3xl tracking-tight text-secondary tabular-nums md:text-4xl">
                          {activeRole.impactMetric}
                        </p>
                        <p className="mt-1 max-w-[14rem] font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                          {activeRole.impactLabel}
                        </p>
                      </div>
                    </div>

                    {/* Role Highlights */}
                    <ul className="mt-7 space-y-3.5 text-sm leading-relaxed text-muted-foreground md:text-base">
                      {activeRole.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 shrink-0 text-[10px] text-accent"
                          >
                            ✦
                          </span>
                          <span className="text-foreground/90">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Interactive Applied Skills Footer */}
                  <div className="border-t border-border/70 pt-5">
                    <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                      Applied Craft & Tools (click to cross-filter)
                    </p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm">
                      {activeRole.skillsUsed.map((skill, sIdx) => {
                        const isPicked = activeSkill === skill;
                        return (
                          <span key={skill} className="inline-flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                setActiveSkill((prev) =>
                                  prev === skill ? null : skill,
                                )
                              }
                              className={`font-mono text-[11px] uppercase tracking-[0.12em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                                isPicked
                                  ? 'text-accent underline underline-offset-4'
                                  : 'text-muted-foreground hover:text-foreground'
                              }`}
                            >
                              {skill}
                            </button>
                            {sIdx < activeRole.skillsUsed.length - 1 && (
                              <span aria-hidden="true" className="text-border">
                                ·
                              </span>
                            )}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* 2. Interactive Toolkit & Education / Profile Matrix */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-border/60 pt-14 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Skill Matrix */}
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Interactive Toolkit & Craft
              </h3>
              {activeSkill ? (
                <button
                  type="button"
                  onClick={() => setActiveSkill(null)}
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Clear filter ({activeSkill})
                </button>
              ) : (
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  Select any skill to trace experience
                </span>
              )}
            </div>

            <div className="space-y-7">
              {(() => {
                const orderedGroups = [...resume.skills].sort((a, b) => {
                  if (a.label === 'Tools') return -1;
                  if (b.label === 'Tools') return 1;
                  return 0;
                });

                const toolMeta: Record<
                  string,
                  { displayName: string; focus: string; accentGlow: string }
                > = {
                  'Adobe Illustrator': {
                    displayName: 'Adobe Illustrator',
                    focus: 'Vector & Brand Marks',
                    accentGlow: 'group-hover:border-[#FF9A00]/55',
                  },
                  Figma: {
                    displayName: 'Figma',
                    focus: 'UI Systems & Prototypes',
                    accentGlow: 'group-hover:border-[#A259FF]/55',
                  },
                  Framer: {
                    displayName: 'Framer',
                    focus: 'Interactive Web & Motion',
                    accentGlow: 'group-hover:border-foreground/45',
                  },
                  Affinity: {
                    displayName: 'Affinity',
                    focus: 'Print & Packaging Craft',
                    accentGlow: 'group-hover:border-[#38BDF8]/60',
                  },
                  'Canva (Brand Certified)': {
                    displayName: 'Canva',
                    focus: 'Brand Certified Templates',
                    accentGlow: 'group-hover:border-[#00C4CC]/60',
                  },
                };

                return orderedGroups.map((group) => {
                  if (group.label === 'Tools') {
                    return (
                      <div key={group.label} className="space-y-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-secondary">
                            Software & Creative Tools
                          </h4>
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                            0{group.items.length} core apps
                          </span>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {group.items.map((skill, idx) => {
                            const isSelected = activeSkill === skill;
                            const meta = toolMeta[skill] ?? {
                              displayName: skill,
                              focus: 'Studio Workflow',
                              accentGlow: 'group-hover:border-primary/50',
                            };
                            const roleCount = resume.experience.filter((exp) =>
                              exp.skillsUsed.includes(skill),
                            ).length;
                            const isLastWide =
                              group.items.length % 2 === 1 &&
                              idx === group.items.length - 1;

                            return (
                              <button
                                key={skill}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() =>
                                  setActiveSkill((prev) =>
                                    prev === skill ? null : skill,
                                  )
                                }
                                className={`group relative flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all duration-200 ease-editorial hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                                  isLastWide ? 'sm:col-span-2' : ''
                                } ${
                                  isSelected
                                    ? 'glass-surface-navy border-[hsl(var(--lime)/0.7)] text-white shadow-[0_16px_34px_-14px_rgba(11,26,92,0.5)]'
                                    : `glass-surface text-foreground ${meta.accentGlow}`
                                }`}
                              >
                                <div
                                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-[0_6px_16px_-6px_rgba(11,15,20,0.22)] ring-1 transition-transform duration-200 ease-editorial group-hover:scale-105 ${
                                    isSelected
                                      ? 'bg-white ring-white/25'
                                      : 'bg-white/90 ring-black/5'
                                  }`}
                                >
                                  <ToolIcon name={skill} className="h-7 w-7" />
                                </div>

                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-2">
                                    <span
                                      className={`truncate text-sm font-semibold tracking-tight ${
                                        isSelected ? 'text-white' : 'text-foreground'
                                      }`}
                                    >
                                      {meta.displayName}
                                    </span>
                                  </div>
                                  <p
                                    className={`mt-0.5 truncate text-xs ${
                                      isSelected
                                        ? 'text-white/75'
                                        : 'text-muted-foreground'
                                    }`}
                                  >
                                    <span>{meta.focus}</span>
                                    <span aria-hidden="true"> · </span>
                                    <span
                                      className={`tabular-nums ${
                                        isSelected
                                          ? 'font-medium text-[hsl(var(--lime))]'
                                          : 'text-secondary/80'
                                      }`}
                                    >
                                      {roleCount} {roleCount === 1 ? 'role' : 'roles'}
                                    </span>
                                  </p>
                                </div>

                                <span
                                  aria-hidden="true"
                                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                                    isSelected
                                      ? 'bg-[hsl(var(--lime))] text-foreground'
                                      : 'text-muted-foreground/70 group-hover:bg-primary/10 group-hover:text-primary'
                                  }`}
                                >
                                  {isSelected ? (
                                    <Check className="h-3.5 w-3.5" strokeWidth={2.25} />
                                  ) : (
                                    <ArrowUpRight
                                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                      strokeWidth={1.75}
                                    />
                                  )}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={group.label}
                      className="space-y-2.5 border-t border-border/50 pt-5"
                    >
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                        {group.label}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill) => {
                          const isSelected = activeSkill === skill;
                          return (
                            <button
                              key={skill}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() =>
                                setActiveSkill((prev) =>
                                  prev === skill ? null : skill,
                                )
                              }
                              className={`inline-flex min-h-[38px] items-center whitespace-nowrap shrink-0 rounded-lg border px-3.5 py-1.5 text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                                isSelected
                                  ? 'border-foreground/25 bg-[hsl(var(--lime))] font-medium text-foreground shadow-sm'
                                  : 'border-border bg-card/65 text-foreground/90 hover:border-primary/60 hover:bg-card'
                              }`}
                            >
                              {skill}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                });
              })()}
            </div>

            {/* Live Skill Trace Readout */}
            <AnimatePresence mode="wait">
              {activeSkill && (
                <motion.div
                  key={activeSkill}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                  className="glass-surface-tint flex flex-wrap items-center justify-between gap-4 rounded-xl border px-5 py-4"
                >
                  <div className="space-y-0.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                      Applied across {matchingRolesForSkill.length} role
                      {matchingRolesForSkill.length === 1 ? '' : 's'}
                    </p>
                    <p className="text-sm text-foreground">
                      {matchingRolesForSkill.length > 0
                        ? matchingRolesForSkill
                            .map(({ exp }) => exp.company)
                            .join(' · ')
                        : 'Core studio practice & academic foundation'}
                    </p>
                  </div>

                  {matchingRolesForSkill.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {matchingRolesForSkill.map(({ exp, index }) => (
                        <button
                          key={exp.id}
                          type="button"
                          onClick={() => {
                            setSelectedRoleIndex(index);
                            stageRef.current?.scrollIntoView({
                              behavior: prefersReducedMotion ? 'auto' : 'smooth',
                              block: 'nearest',
                            });
                          }}
                          className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent underline underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          Inspect {exp.company} →
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Profile Statement, Education & Contact */}
          <div className="glass-surface space-y-8 rounded-2xl border p-7 lg:col-span-5">
            <div className="space-y-3">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Designer Profile
              </h3>
              <p className="text-sm leading-[1.7] text-muted-foreground md:text-base">
                {resume.profile}
              </p>
            </div>

            <div className="space-y-2 border-t border-border/60 pt-6">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Education
              </h3>
              <p className="font-display text-2xl tracking-tight text-foreground">
                {resume.education.degree}
              </p>
              <p className="text-sm text-muted-foreground">
                {resume.education.institution} ·{' '}
                <span className="font-mono text-xs tabular-nums">
                  {resume.education.period}
                </span>
              </p>
            </div>

            <div className="space-y-2 border-t border-border/60 pt-6 text-sm text-muted-foreground">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Direct Contact
              </p>
              <p>
                {person.location} ·{' '}
                <span className="tabular-nums">{person.phone}</span>
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={`mailto:${person.email}`}
                  className="text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {person.email}
                </a>
                <a
                  href={person.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Interactive Client Highlights (linked to Experience Deck) */}
        <div className="mt-16 space-y-6 border-t border-border/60 pt-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Client Highlights
            </h3>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              Click any card to inspect role details
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {resume.selectedProjects.map((project) => {
              const isLinkedActive = activeRole.id === project.experienceId;
              return (
                <button
                  key={project.title}
                  type="button"
                  onClick={() => handleSelectRoleById(project.experienceId)}
                  className={`aurora-card-frame group flex flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isLinkedActive
                      ? 'glass-surface-tint border-primary/55'
                      : 'glass-surface'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                        {project.focus}
                      </p>
                      <ArrowUpRight
                        className="h-4 w-4 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                    <h4 className="mt-2 font-display text-2xl tracking-tight text-foreground group-hover:text-accent">
                      {project.title}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {project.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Interactive Expandable Awards & Certifications */}
        <div className="mt-16 space-y-6 border-t border-border/60 pt-14">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
            Awards & Certifications
          </h3>

          <div className="divide-y divide-border border-y border-border">
            {resume.awards.map((award) => {
              const isOpen = expandedAward === award.title;
              return (
                <div key={`${award.title}-${award.year}`}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setExpandedAward((prev) =>
                        prev === award.title ? null : award.title,
                      )
                    }
                    className="group flex w-full flex-col justify-between gap-2 py-5 text-left transition-colors hover:bg-card/40 sm:flex-row sm:items-center sm:px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-display text-xl tracking-tight text-foreground transition-colors group-hover:text-accent md:text-2xl">
                        {award.title}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                        {award.issuer}
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent tabular-nums">
                        {award.year}
                      </span>
                      <Plus
                        className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ease-editorial ${
                          isOpen ? 'rotate-45 text-accent' : ''
                        }`}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { height: 'auto', opacity: 1 }
                        }
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.24,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm leading-relaxed text-muted-foreground sm:px-3">
                          {award.note}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Formatted Printable CV Modal */}
      <Dialog open={cvModalOpen} onOpenChange={setCvModalOpen}>
        <DialogContent className="max-w-3xl">
          <div className="space-y-8">
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 pr-10 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  Curriculum Vitae
                </p>
                <DialogTitle className="mt-1">{person.name}</DialogTitle>
                <DialogDescription className="mt-1">
                  {resume.roleLine} · {person.location} · {person.phone}
                </DialogDescription>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyCvSummary}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                      <span className="text-accent">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>Copy text</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="aurora-border-pill inline-flex min-h-[40px] items-center gap-2 rounded-full bg-background px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Printer className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                  <span>Print / PDF</span>
                </button>
              </div>
            </div>

            <div className="space-y-6 text-sm leading-relaxed">
              <div>
                <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  Profile
                </h4>
                <p className="text-muted-foreground">{resume.profile}</p>
              </div>

              <div className="space-y-4">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  Experience
                </h4>
                {resume.experience.map((job) => (
                  <div key={job.id} className="space-y-1.5 border-t border-border/60 pt-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-display text-xl text-foreground">
                        {job.role} — {job.company}
                      </p>
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                        {job.context} · {job.location}
                      </span>
                    </div>
                    <ul className="space-y-1 text-muted-foreground">
                      {job.highlights.map((h) => (
                        <li key={h}>• {h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="grid gap-6 border-t border-border/60 pt-5 md:grid-cols-2">
                <div>
                  <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    Education
                  </h4>
                  <p className="text-foreground">{resume.education.degree}</p>
                  <p className="text-muted-foreground">
                    {resume.education.institution} ({resume.education.period})
                  </p>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    Awards & Certifications
                  </h4>
                  <ul className="space-y-1 text-muted-foreground">
                    {resume.awards.map((a) => (
                      <li key={a.title}>
                        {a.title} · {a.issuer} ({a.year})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
