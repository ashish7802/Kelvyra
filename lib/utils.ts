import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function estimateReadingTime(text: string): number {
  const wordsPerMinute = 225;
  const numberOfWords = text.split(/\s+/g).length;
  return Math.ceil(numberOfWords / wordsPerMinute);
}
