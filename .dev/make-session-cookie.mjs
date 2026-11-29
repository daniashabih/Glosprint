// Local verification helper only — not imported by the app.
// Mints an Auth.js JWT session cookie for a given email so the route gate can be
// exercised without a real Google round-trip.
import { encode } from "next-auth/jwt";

const [email, secret, salt = "authjs.session-token"] = process.argv.slice(2);
if (!email || !secret) {
  console.error("usage: node .dev/make-session-cookie.mjs <email> <secret> [cookieName]");
  process.exit(1);
}

const token = await encode({
  token: { sub: "test-subject", email, name: "Test Admin" },
  secret,
  salt,
  maxAge: 3600,
});

process.stdout.write(token);
