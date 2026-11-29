"use server";

import { signIn } from "@/auth";
import { ADMIN_HOME, isSafeNextPath } from "@/lib/admin/config";

/**
 * Starts the Google OAuth flow. Auth.js validates the returned Google account
 * against ADMIN_ALLOWED_EMAILS in the `signIn` callback and bounces anything
 * else to /admin/login?error=AccessDenied.
 */
export async function signInWithGoogle(formData: FormData) {
  const rawNext = formData.get("next");
  const nextPath = typeof rawNext === "string" && isSafeNextPath(rawNext) ? rawNext : ADMIN_HOME;

  await signIn("google", { redirectTo: nextPath });
}
