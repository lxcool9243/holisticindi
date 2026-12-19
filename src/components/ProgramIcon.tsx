import { Droplets, Flower2, HeartPulse, Leaf, Salad } from 'lucide-react';
import type { ProgramItem } from '../data/programs';

interface ProgramIconProps {
  name: ProgramItem['iconName'];
  className?: string;
}

export function ProgramIcon({ name, className = 'h-6 w-6' }: ProgramIconProps) {
  switch (name) {
    case 'flower':
      return <Flower2 className={className} aria-hidden="true" />;
    case 'salad':
      return <Salad className={className} aria-hidden="true" />;
    case 'leaf':
      return <Leaf className={className} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={className} aria-hidden="true" />;
    case 'heart-pulse':
      return <HeartPulse className={className} aria-hidden="true" />;
  }
}
