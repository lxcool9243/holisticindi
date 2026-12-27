import { Leaf } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface PhysicianBadgeProps {
  size?: 'sm' | 'lg';
}

export function PhysicianBadge({ size = 'lg' }: PhysicianBadgeProps) {
  const isLarge = size === 'lg';

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full border border-pine/20 bg-pine text-sand shadow-sm ${
        isLarge ? 'h-24 w-24' : 'h-11 w-11'
      }`}
      aria-hidden="true"
    >
      <div
        className={`relative h-full w-full overflow-hidden rounded-full border border-sand/30`}
      >
        <img
          src={siteConfig.leadPhysician.imageUrl}
          alt={siteConfig.leadPhysician.name}
          className="h-full w-full object-cover object-top"
        />
      </div>
      <span
        className={`absolute flex items-center justify-center rounded-full bg-herbal text-white shadow ${
          isLarge ? '-right-1 -bottom-1 h-8 w-8' : '-right-0.5 -bottom-0.5 h-4 w-4'
        }`}
      >
        <Leaf className={isLarge ? 'h-4 w-4' : 'h-2.5 w-2.5'} />
      </span>
    </div>
  );
}
