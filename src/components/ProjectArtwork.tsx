import type { ProjectItem } from '@/src/data/content';

interface ProjectArtworkProps {
  motif: ProjectItem['motif'];
}

export function ProjectArtwork({ motif }: ProjectArtworkProps) {
  switch (motif) {
    case 'botanical':
      return (
        <svg
          viewBox="0 0 320 400"
          className="h-full w-full opacity-55"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="160"
            cy="190"
            r="96"
            stroke="currentColor"
            strokeWidth="0.75"
            className="text-foreground/25"
          />
          <circle
            cx="160"
            cy="190"
            r="64"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeDasharray="3 5"
            className="text-accent/50"
          />
          <path
            d="M160 72C160 140 120 185 160 300C200 185 160 140 160 72Z"
            stroke="currentColor"
            strokeWidth="1"
            className="text-foreground/35"
          />
          <line
            x1="48"
            y1="320"
            x2="272"
            y2="320"
            stroke="currentColor"
            strokeWidth="0.75"
            className="text-border"
          />
        </svg>
      );
    case 'grid':
      return (
        <svg
          viewBox="0 0 320 400"
          className="h-full w-full opacity-60"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="44"
            y="56"
            width="232"
            height="288"
            stroke="currentColor"
            strokeWidth="0.75"
            className="text-foreground/25"
          />
          <line
            x1="122"
            y1="56"
            x2="122"
            y2="344"
            stroke="currentColor"
            strokeWidth="0.75"
            className="text-primary/40"
          />
          <line
            x1="200"
            y1="56"
            x2="200"
            y2="344"
            stroke="currentColor"
            strokeWidth="0.75"
            className="text-foreground/20"
          />
          <line
            x1="44"
            y1="180"
            x2="276"
            y2="180"
            stroke="currentColor"
            strokeWidth="0.75"
            className="text-accent/45"
          />
          <rect
            x="136"
            y="196"
            width="124"
            height="132"
            stroke="currentColor"
            strokeWidth="0.75"
            className="text-foreground/30"
          />
        </svg>
      );
    case 'aurora':
      return (
        <svg
          viewBox="0 0 320 400"
          className="h-full w-full opacity-65"
          fill="none"
          aria-hidden="true"
        >
          <ellipse
            cx="160"
            cy="200"
            rx="84"
            ry="124"
            stroke="currentColor"
            strokeWidth="0.85"
            className="text-accent/45"
          />
          <ellipse
            cx="160"
            cy="200"
            rx="54"
            ry="88"
            transform="rotate(-14 160 200)"
            stroke="currentColor"
            strokeWidth="0.85"
            className="text-primary/55"
          />
          <circle
            cx="160"
            cy="200"
            r="14"
            stroke="currentColor"
            strokeWidth="1"
            className="text-foreground/45"
          />
        </svg>
      );
    case 'monolith':
      return (
        <svg
          viewBox="0 0 320 400"
          className="h-full w-full opacity-60"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="84"
            y="64"
            width="152"
            height="272"
            rx="8"
            stroke="currentColor"
            strokeWidth="0.9"
            className="text-foreground/30"
          />
          <circle
            cx="124"
            cy="128"
            r="18"
            stroke="currentColor"
            strokeWidth="0.9"
            className="text-accent/55"
          />
          <circle
            cx="196"
            cy="128"
            r="18"
            stroke="currentColor"
            strokeWidth="0.9"
            className="text-primary/55"
          />
          <line
            x1="108"
            y1="210"
            x2="212"
            y2="210"
            stroke="currentColor"
            strokeWidth="0.75"
            className="text-foreground/30"
          />
          <line
            x1="108"
            y1="242"
            x2="212"
            y2="242"
            stroke="currentColor"
            strokeWidth="0.75"
            className="text-foreground/25"
          />
          <line
            x1="108"
            y1="274"
            x2="212"
            y2="274"
            stroke="currentColor"
            strokeWidth="0.75"
            className="text-foreground/20"
          />
        </svg>
      );
    case 'cinema':
      return (
        <svg
          viewBox="0 0 320 400"
          className="h-full w-full opacity-60"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="48"
            y="84"
            width="224"
            height="148"
            stroke="currentColor"
            strokeWidth="0.9"
            className="text-foreground/35"
          />
          <line
            x1="48"
            y1="158"
            x2="272"
            y2="158"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeDasharray="4 4"
            className="text-accent/45"
          />
          <line
            x1="160"
            y1="84"
            x2="160"
            y2="232"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeDasharray="4 4"
            className="text-primary/45"
          />
          <circle
            cx="160"
            cy="288"
            r="28"
            stroke="currentColor"
            strokeWidth="0.8"
            className="text-foreground/25"
          />
        </svg>
      );
    case 'vessel':
      return (
        <svg
          viewBox="0 0 320 400"
          className="h-full w-full opacity-60"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="114"
            y="108"
            width="92"
            height="194"
            rx="46"
            stroke="currentColor"
            strokeWidth="0.9"
            className="text-foreground/35"
          />
          <rect
            x="138"
            y="80"
            width="44"
            height="28"
            rx="4"
            stroke="currentColor"
            strokeWidth="0.9"
            className="text-accent/55"
          />
          <line
            x1="114"
            y1="205"
            x2="206"
            y2="205"
            stroke="currentColor"
            strokeWidth="0.75"
            className="text-primary/50"
          />
        </svg>
      );
  }
}
