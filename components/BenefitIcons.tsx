type IconProps = {
  className?: string;
};

const STROKE = "currentColor";

export function LeafShieldIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke={STROKE}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M24 6c5 3 9 4.5 14 4.5v12c0 9-6 16-14 19.5C16 38.5 10 31.5 10 22.5v-12c5 0 9-1.5 14-4.5Z" />
      <path d="M24 18c-2.5 1.5-4.5 4-4.5 7.5 0 3.5 2 6.5 4.5 7.5 2.5-1 4.5-4 4.5-7.5 0-3.5-2-6-4.5-7.5Z" />
      <path d="M24 18v15" />
    </svg>
  );
}

export function PawIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke={STROKE}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <ellipse cx="14" cy="18" rx="3.2" ry="4.2" />
      <ellipse cx="34" cy="18" rx="3.2" ry="4.2" />
      <ellipse cx="20" cy="11" rx="2.8" ry="3.8" />
      <ellipse cx="28" cy="11" rx="2.8" ry="3.8" />
      <path d="M24 24c-4.5 0-9 4-9 9 0 4 3.5 6 7 6 1.5 0 2-.8 2-1.8s.5-1.8 2-1.8 2 .8 2 1.8.5 1.8 2 1.8c3.5 0 7-2 7-6 0-5-4.5-9-9-9Z" />
    </svg>
  );
}

export function BubbleIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke={STROKE}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <circle cx="18" cy="30" r="9" />
      <circle cx="32" cy="22" r="6" />
      <circle cx="34" cy="34" r="4" />
      <circle cx="14" cy="14" r="2.5" />
      <path d="M14.5 28.5c.5-2 2-3.5 4-4" opacity="0.6" />
    </svg>
  );
}

export function HeartPawIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke={STROKE}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M24 41s-13-7.5-13-19a8 8 0 0 1 8-8c2.4 0 4 1 5 2.8C25 15 26.6 14 29 14a8 8 0 0 1 8 8c0 11.5-13 19-13 19Z" />
      <ellipse cx="20" cy="22.5" rx="1.4" ry="1.9" fill={STROKE} stroke="none" />
      <ellipse cx="28" cy="22.5" rx="1.4" ry="1.9" fill={STROKE} stroke="none" />
      <ellipse cx="17" cy="25.5" rx="1.1" ry="1.5" fill={STROKE} stroke="none" />
      <ellipse cx="31" cy="25.5" rx="1.1" ry="1.5" fill={STROKE} stroke="none" />
      <path
        d="M24 26.5c-2.4 0-4.3 1.7-4.3 3.9 0 1.2.9 1.9 1.9 1.9.7 0 1.1-.5 1.1-1 0-.6.4-1.1 1.3-1.1s1.3.5 1.3 1.1c0 .5.4 1 1.1 1 1 0 1.9-.7 1.9-1.9 0-2.2-1.9-3.9-4.3-3.9Z"
        fill={STROKE}
        stroke="none"
      />
    </svg>
  );
}

export function ScentWaveIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke={STROKE}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect x="18" y="28" width="12" height="14" rx="2" />
      <path d="M20 28v-4h8v4" />
      <path d="M22 24v-3" />
      <path d="M26 24v-3" />
      <path d="M14 16c2-1 2-3 0-4M14 10c2-1 2-3 0-4" opacity="0.7" />
      <path d="M24 14c2-1 2-3 0-4M24 8c2-1 2-3 0-4" opacity="0.9" />
      <path d="M34 16c2-1 2-3 0-4M34 10c2-1 2-3 0-4" opacity="0.7" />
    </svg>
  );
}
