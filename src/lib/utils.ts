import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function buildCanonical(pathname: string): string {
  const base = 'https://rwagh.ir'
  if (!pathname) return base
  return `${base}${pathname.startsWith('/') ? pathname : `/${pathname}`}`
}

export const openGraphImage = 'https://rwagh.ir/openGraph.webp'