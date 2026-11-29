import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ArrowRight, ShieldAlert, ShieldCheck } from "lucide-react";
import { signInWithGoogle } from "./actions";
import { getAdminSession, isAdminConfigured } from "@/lib/admin/auth";
import { ADMIN_HOME, isSafeNextPath } from "@/lib/admin/config";

export const metadata: Metadata = {
  title: "Administrator Sign In",
  robots: { index: false, follow: false, nocache: true },
};

export const dynamic = "force-dynamic";

const ERROR_MESSAGES: Record<string, string> = {
  AccessDenied:
    "That Google account is not authorised for this dashboard. Sign in with the administrator account configured for Glosprint.",
  OAuthAccountNotLinked:
    "This Google account cannot be linked to the administrator identity. Sign in with the administrator account.",
  Configuration:
    "Google sign-in is not configured correctly. Check AUTH_GOOGLE_ID, AUTH_GOOGLE_SECRET, AUTH_SECRET and ADMIN_ALLOWED_EMAILS.",
  Callback:
    "The sign-in response could not be verified. Please start again from this page.",
  Verification:
    "The sign-in link has expired or was already used. Please start again from this page.",
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const rawNext = Array.isArray(params.next) ? params.next[0] : params.next;
  const nextPath = isSafeNextPath(rawNext) ? rawNext : ADMIN_HOME;

  const rawError = Array.isArray(params.error) ? params.error[0] : params.error;
  const errorMessage =
    typeof rawError === "string"
      ? ERROR_MESSAGES[rawError] ?? "Sign-in failed. Please try again."
      : null;

  // Already signed in with an allowlisted account? Skip the form.
  if (await getAdminSession()) redirect(nextPath);

  const configured = isAdminConfigured();

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-16 bg-[#000000]">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
            GLOSPRINT
          </p>
          <h1 className="mt-3 text-2xl font-light text-white">Administrator Access</h1>
          <p className="mt-2 text-sm text-[#A1A1AA] font-light">
            Private SEO dashboard. Sign in with the authorised Google account.
          </p>
        </div>

        <div className="rounded-xs border border-[#27272A] bg-[#141416] p-6 sm:p-7 space-y-5">
          <div className="flex items-center gap-2 text-[#D4AF37]">
            {errorMessage ? <ShieldAlert className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
              {errorMessage ? "Access denied" : "Secure sign in"}
            </span>
          </div>

          {!configured && (
            <p className="rounded-xs border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-2 text-xs text-[#F3E5AB]">
              Administrator sign-in is not configured. Set <code>AUTH_GOOGLE_ID</code>,{" "}
              <code>AUTH_GOOGLE_SECRET</code>, <code>AUTH_SECRET</code> and{" "}
              <code>ADMIN_ALLOWED_EMAILS</code> in the environment, then redeploy.
            </p>
          )}

          {errorMessage && (
            <p
              role="alert"
              className="rounded-xs border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300"
            >
              {errorMessage}
            </p>
          )}

          <form action={signInWithGoogle} className="space-y-3">
            <input type="hidden" name="next" value={nextPath} />
            <button
              type="submit"
              disabled={!configured}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xs bg-[#D4AF37] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition-all hover:bg-[#F3E5AB] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              Continue with Google
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          <p className="text-[11px] leading-relaxed text-[#71717A]">
            Only the Google account on the administrator allowlist can sign in. There is
            no public registration, and every other account is rejected.
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-[#71717A]">
          Sessions are signed, HttpOnly and expire automatically. Unauthorised attempts
          are rejected by the server.
        </p>
      </div>
    </main>
  );
}
