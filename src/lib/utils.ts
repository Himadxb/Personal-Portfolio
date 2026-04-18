import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Attach spotlight mouse tracking to a container element */
export function attachSpotlight(el: HTMLElement | null) {
  if (!el) return () => {};
  const handler = (e: MouseEvent) => {
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };
  el.addEventListener('mousemove', handler);
  return () => el.removeEventListener('mousemove', handler);
}
