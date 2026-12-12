import { useId } from 'react';

interface ToolIconProps {
  name: string;
  className?: string;
}

export function ToolIcon({ name, className = 'h-5 w-5 shrink-0' }: ToolIconProps) {
  const canvaGradId = useId();
  const key = name.toLowerCase();

  if (key.includes('illustrator')) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <rect
          x="1.5"
          y="1.5"
          width="21"
          height="21"
          rx="5"
          fill="#330000"
          stroke="#FF9A00"
          strokeWidth="1.25"
        />
        <path
          d="M9.75 7.4L6.3 16.6H8.35L9.08 14.45H12.22L12.95 16.6H15.05L11.58 7.4H9.75ZM9.62 12.82L10.65 9.65L11.68 12.82H9.62Z"
          fill="#FF9A00"
        />
        <rect x="16" y="10.1" width="1.8" height="6.5" rx="0.4" fill="#FF9A00" />
        <circle cx="16.9" cy="8.15" r="1.05" fill="#FF9A00" />
      </svg>
    );
  }

  if (key.includes('figma')) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="#1E1E24" />
        <path
          d="M9.6 5.5H12V9.8H9.6A2.15 2.15 0 1 1 9.6 5.5Z"
          fill="#F24E1E"
        />
        <path
          d="M12 5.5H14.4A2.15 2.15 0 1 1 14.4 9.8H12V5.5Z"
          fill="#FF7262"
        />
        <path
          d="M9.6 9.8H12V14.1H9.6A2.15 2.15 0 1 1 9.6 9.8Z"
          fill="#A259FF"
        />
        <circle cx="14.15" cy="11.95" r="2.15" fill="#1ABCFE" />
        <path
          d="M9.6 14.1H12V16.25A2.15 2.15 0 1 1 9.6 14.1Z"
          fill="#0ACF83"
        />
      </svg>
    );
  }

  if (key.includes('framer')) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="#0B0F14" />
        <path
          d="M7 5.5H17V10H12L7 5.5ZM7 10H12L17 14.5H7V10ZM7 14.5H12V19L7 14.5Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key.includes('affinity')) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="#182235" />
        <path d="M12 5.2L17.9 15.8H13.6L10.3 9.7L12 5.2Z" fill="#38BDF8" />
        <path d="M10.3 9.7L13.6 15.8H9.2L7.7 13.1L10.3 9.7Z" fill="#6366F1" />
        <path d="M12 5.2L6.1 15.8L9.2 15.8L12 5.2Z" fill="#22D3EE" />
        <path d="M6.8 16.9H17.2L18.1 18.4H5.9L6.8 16.9Z" fill="#E0F2FE" />
      </svg>
    );
  }

  if (key.includes('canva')) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <defs>
          <linearGradient id={canvaGradId} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00C4CC" />
            <stop offset="55%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#7D2AE8" />
          </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="10.5" fill={`url(#${canvaGradId})`} />
        <path
          d="M15.4 14.55C14.7 15.7 13.55 16.45 12.15 16.45C9.95 16.45 8.5 14.75 8.5 12.25C8.5 9.5 10.25 7.45 12.65 7.45C14.1 7.45 15.15 8.2 15.35 9.2C15.5 9.9 14.95 10.5 14.25 10.45C13.65 10.4 13.35 9.95 13.25 9.45C13.15 8.95 12.9 8.75 12.45 8.75C11.2 8.75 10.25 10.2 10.25 12.2C10.25 13.9 11.15 15.05 12.45 15.05C13.4 15.05 14.05 14.55 14.55 13.85C14.85 13.45 15.35 13.45 15.55 13.85C15.7 14.1 15.6 14.3 15.4 14.55Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  return null;
}
