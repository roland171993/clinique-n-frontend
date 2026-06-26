import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Fusion intelligente de classes Tailwind CSS */
export function cn(...entrees: ClassValue[]): string {
  return twMerge(clsx(entrees));
}
