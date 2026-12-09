/** Auth.js session/JWT secret — required in every deployed environment (Vercel Production + Preview). */
export function resolveAuthSecret(): string | undefined {
  const value = process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET;
  const trimmed = value?.trim();
  return trimmed || undefined;
}