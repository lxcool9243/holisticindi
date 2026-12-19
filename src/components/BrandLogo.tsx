import { siteConfig } from '../data/siteConfig';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
}

export function BrandLogo({ variant = 'dark' }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <div className="flex items-center gap-3">
      <svg
        viewBox="0 0 48 48"
        className="h-10 w-10 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="24"
          cy="24"
          r="22"
          fill={isLight ? '#E8DFD1' : '#1B4D3E'}
        />
        <path
          d="M24 10C17 16.5 14.5 23.5 17.5 31C20 35.8 24 38 24 38C24 38 28 35.8 30.5 31C33.5 23.5 31 16.5 24 10Z"
          fill={isLight ? '#1B4D3E' : '#E8DFD1'}
          fillOpacity="0.18"
          stroke={isLight ? '#1B4D3E' : '#E8DFD1'}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M24 15V37"
          stroke={isLight ? '#1B4D3E' : '#E8DFD1'}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M24 23.5L18.5 19.5"
          stroke={isLight ? '#1B4D3E' : '#E8DFD1'}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M24 28.5L29.5 24.5"
          stroke={isLight ? '#1B4D3E' : '#E8DFD1'}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>

      <div className="leading-tight">
        <span
          className={`block font-display text-xl font-semibold tracking-tight ${
            isLight ? 'text-white' : 'text-pine'
          }`}
        >
          {siteConfig.brandName}
        </span>
        <span
          className={`block text-[11px] font-medium tracking-wide uppercase ${
            isLight ? 'text-sand/80' : 'text-pine/75'
          }`}
        >
          {siteConfig.tagline}
        </span>
      </div>
    </div>
  );
}
