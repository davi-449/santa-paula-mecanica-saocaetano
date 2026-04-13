import type { ReactNode } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface BadgeProps {
  children: ReactNode;
  variant?: 'red' | 'yellow' | 'glass';
  className?: string;
}

export function Badge({ children, variant = 'red', className }: BadgeProps) {
  const variants = {
    red: 'bg-brand-red/10 text-brand-red border-brand-red/20',
    yellow: 'bg-brand-yellow/10 text-brand-yellow border-brand-yellow/20',
    glass: 'glass text-white border-white/10',
  };

  return (
    <span className={cn(
      'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border uppercase tracking-widest',
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
}
