/**
 * Lightweight className joiner — replaces clsx + tailwind-merge.
 * Falsy values are skipped; strings are joined with a space.
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}
