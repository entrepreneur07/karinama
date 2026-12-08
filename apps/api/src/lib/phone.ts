/** Digits only; strips leading 91 for 12-digit Indian numbers. */
export function normalizeIndianPhone(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  return digits;
}

export function phonesMatch(a: string, b: string): boolean {
  return normalizeIndianPhone(a) === normalizeIndianPhone(b);
}