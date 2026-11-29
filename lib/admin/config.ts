/**
 * Shared admin configuration.
 *
 * Only reads `process.env` and uses no Node built-ins, so the same module can
 * be imported from Proxy, route handlers, server actions and server components.
 */

export const LOGIN_PATH = "/admin/login";
export const ADMIN_HOME = "/admin/seo";

const DEFAULT_TTL_HOURS = 12;
const MAX_TTL_HOURS = 24 * 30;

/** Session lifetime in seconds (default 12 hours, never more than 30 days). */
export function getSessionTtlSeconds(): number {
  const raw = Number(process.env.ADMIN_SESSION_TTL_HOURS);
  const hours =
    Number.isFinite(raw) && raw > 0 && raw <= MAX_TTL_HOURS ? raw : DEFAULT_TTL_HOURS;
  return Math.floor(hours * 3600);
}

/**
 * The administrator allowlist, from `ADMIN_ALLOWED_EMAILS` (comma separated).
 * Comparison is case-insensitive because Google may return a differently
 * cased address than the one typed into the environment.
 */
export function getAllowedEmails(): string[] {
  return (process.env.ADMIN_ALLOWED_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter((email) => email.includes("@") && email.length > 3);
}

export function isAllowedEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  if (!normalized) return false;
  return getAllowedEmails().includes(normalized);
}

/** True only when the OAuth client, secret and allowlist are all present. */
export function isAdminConfigured(): boolean {
  return Boolean(
    process.env.AUTH_GOOGLE_ID?.trim() &&
      process.env.AUTH_GOOGLE_SECRET?.trim() &&
      process.env.AUTH_SECRET?.trim() &&
      getAllowedEmails().length > 0
  );
}

/**
 * Auth.js marks its cookies `Secure` (and prefixes them `__Secure-`) only when
 * this is true. `AUTH_URL` wins where it is set so a plain-HTTP local
 * `next start` remains usable; production and preview deployments on Vercel are
 * always HTTPS.
 */
export function isSecureCookieContext(): boolean {
  const url = (process.env.AUTH_URL ?? process.env.NEXTAUTH_URL)?.trim();
  if (url) return url.toLowerCase().startsWith("https://");
  return process.env.NODE_ENV === "production" || process.env.VERCEL === "1";
}

/**
 * Only same-app admin destinations may be used as post-login redirect targets,
 * which blocks open-redirect attempts via `?next=`.
 */
export function isSafeNextPath(value: string | null | undefined): value is string {
  if (!value || typeof value !== "string") return false;
  if (!value.startsWith("/admin")) return false;
  if (value.startsWith("//") || value.includes("\\") || value.includes("://")) return false;
  if (/[\u0000-\u001f\u007f\s]/.test(value)) return false;
  if (
    value === LOGIN_PATH ||
    value.startsWith(`${LOGIN_PATH}/`) ||
    value.startsWith(`${LOGIN_PATH}?`)
  ) {
    return false;
  }
  return true;
}
