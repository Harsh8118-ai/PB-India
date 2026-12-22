import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** "Magazine Photo Booth" → "Magazine" style helper for card headings. */
export function stripPhotoBooth(name: string) {
  return name.replace(/\s*Photo Booth$/i, '').trim() || name
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso))
}
