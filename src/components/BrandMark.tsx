import React from 'react';

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="14"
      y="14"
      width="36"
      height="36"
      stroke="currentColor"
      strokeWidth="2.2"
      className="text-[var(--accent-gold)]"
    />
    <rect
      x="14"
      y="14"
      width="36"
      height="36"
      transform="rotate(45 32 32)"
      stroke="currentColor"
      strokeWidth="2.2"
      className="text-[var(--accent-gold)]"
    />
    <path
      d="M35 21C28.9 21 24 25.9 24 32C24 38.1 28.9 43 35 43C37.8 43 40.3 41.9 42.2 40.1C39 40.9 35.6 39.1 34 36.1C32.4 33.1 33.1 29.2 35.8 27C37.4 25.6 39.5 25.1 41.5 25.4C39.8 22.8 37.6 21 35 21Z"
      fill="currentColor"
      className="text-[var(--text-primary)]"
    />
  </svg>
);
