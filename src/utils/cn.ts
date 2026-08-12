import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Junta classes e resolve conflitos do Tailwind, deixando a última vencer. */
export function cn(...classes: ClassValue[]) {
  return twMerge(clsx(classes))
}
