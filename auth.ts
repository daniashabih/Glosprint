import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

/**
 * The single Auth.js instance for the private dashboard.
 *
 * - `handlers` serves the OAuth callback at /api/auth/*.
 * - `auth()` validates the encrypted, HttpOnly session cookie server-side.
 * - `signIn()` / `signOut()` are called only from server code.
 */
export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);
