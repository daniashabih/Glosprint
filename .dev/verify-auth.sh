#!/usr/bin/env bash
# Local verification only — deleted after the run.
set -u
BASE="http://127.0.0.1:3100"
COOKIE="authjs.session-token"
PASS=0; FAIL=0
ok()   { PASS=$((PASS+1)); printf 'PASS  %s\n' "$1"; }
bad()  { FAIL=$((FAIL+1)); printf 'FAIL  %s\n     %s\n' "$1" "${2:-}"; }
code() { curl -s -o /dev/null -w '%{http_code}' "$@"; }

ADMIN_COOKIE=$(node .dev/make-session-cookie.mjs admin@glosprint.net "$AUTH_SECRET" "$COOKIE")
INTRUDER_COOKIE=$(node .dev/make-session-cookie.mjs intruder@gmail.com "$AUTH_SECRET" "$COOKIE")
FORGED_COOKIE=$(node .dev/make-session-cookie.mjs admin@glosprint.net "wrong-secret-wrong-secret-wrong-secret" "$COOKIE")

echo "== 1. logged-out dashboard page redirects with a safe next target"
H=$(curl -s -D - -o /dev/null "$BASE/admin/seo")
LOC=$(printf '%s' "$H" | grep -i '^location:' | tr -d '\r')
if printf '%s' "$H" | head -1 | grep -q ' 307' && printf '%s' "$LOC" | grep -q '/admin/login?next=%2Fadmin%2Fseo'; then
  ok "unauth /admin/seo -> $(printf '%s' "$LOC" | cut -d' ' -f2-)"
else bad "unauth /admin/seo" "$(printf '%s' "$H" | head -1) $LOC"; fi

echo "== 2. logged-out /admin root redirects"
[ "$(code "$BASE/admin")" = "307" ] && ok "unauth /admin -> 307" || bad "unauth /admin" "$(code "$BASE/admin")"

echo "== 3. login page is public, noindex and free of public-site scripts"
curl -s -D /tmp/gp-login-h.txt -o /tmp/gp-login.html "$BASE/admin/login?next=%2Fadmin%2Fseo"
LCODE=$(head -1 /tmp/gp-login-h.txt | awk '{print $2}')
LBTN=$(grep -o 'Continue with Google' /tmp/gp-login.html | wc -l | tr -d ' ')
LMETA=$(grep -o 'name="robots" content="noindex, nofollow, nocache"' /tmp/gp-login.html | wc -l | tr -d ' ')
LHDR=$(grep -ci 'x-robots-tag: noindex, nofollow' /tmp/gp-login-h.txt)
LGTM=$(grep -o 'googletagmanager' /tmp/gp-login.html | wc -l | tr -d ' ')
if [ "$LCODE" = "200" ] && [ "$LBTN" -ge 1 ] && [ "$LMETA" -ge 1 ] && [ "$LHDR" -ge 1 ] && [ "$LGTM" -eq 0 ]; then
  ok "login 200, Google button, noindex meta + header, no GTM"
else bad "login page" "code=$LCODE btn=$LBTN meta=$LMETA hdr=$LHDR gtm=$LGTM"; fi

echo "== 4. login page reports an unauthorized Google account"
curl -s "$BASE/admin/login?error=AccessDenied" | grep -q 'not authorised' \
  && ok "AccessDenied message rendered" || bad "AccessDenied message"

echo "== 5. logged-out protected API is 401 JSON + no-store"
AH=$(curl -s -D - -o /tmp/gp-api.txt "$BASE/api/admin/session")
if printf '%s' "$AH" | head -1 | grep -q ' 401' && grep -q '"Unauthorized"' /tmp/gp-api.txt \
   && printf '%s' "$AH" | grep -qi 'cache-control: no-store'; then
  ok "unauth /api/admin/session -> 401 no-store"
else bad "unauth /api/admin/session" "$(printf '%s' "$AH" | head -1)"; fi

echo "== 6. unknown nested admin API is gated before routing"
[ "$(code "$BASE/api/admin/gsc?x=1")" = "401" ] && ok "unauth /api/admin/gsc -> 401" \
  || bad "unauth nested admin api" "$(code "$BASE/api/admin/gsc?x=1")"

echo "== 7. authorized account reaches the dashboard"
curl -s -D /tmp/gp-seo-h.txt -o /tmp/gp-seo.html -H "Cookie: $COOKIE=$ADMIN_COOKIE" "$BASE/admin/seo"
ACODE=$(head -1 /tmp/gp-seo-h.txt | awk '{print $2}')
AEMAIL=$(grep -o 'admin@glosprint.net' /tmp/gp-seo.html | wc -l | tr -d ' ')
AROB=$(grep -ci 'x-robots-tag: noindex, nofollow' /tmp/gp-seo-h.txt)
ACACHE=$(grep -ci 'cache-control: no-store' /tmp/gp-seo-h.txt)
if [ "$ACODE" = "200" ] && [ "$AEMAIL" -ge 1 ] && [ "$AROB" -ge 1 ] && [ "$ACACHE" -ge 1 ]; then
  ok "authorized /admin/seo -> 200, email shown, noindex + no-store"
else bad "authorized /admin/seo" "code=$ACODE email=$AEMAIL rob=$AROB cache=$ACACHE"; fi

echo "== 8. authorized account reaches the protected API"
curl -s -H "Cookie: $COOKIE=$ADMIN_COOKIE" "$BASE/api/admin/session" | grep -q '"email":"admin@glosprint.net"' \
  && ok "/api/admin/session returns the admin email" || bad "/api/admin/session body"

echo "== 9. non-allowlisted Google account is rejected"
NC=$(curl -s -D - -o /dev/null -H "Cookie: $COOKIE=$INTRUDER_COOKIE" "$BASE/admin/seo")
if printf '%s' "$NC" | head -1 | grep -q ' 307' && printf '%s' "$NC" | grep -qi 'location: .*/admin/login'; then
  ok "non-allowlisted session -> /admin/login"
else bad "non-allowlisted page" "$(printf '%s' "$NC" | head -1)"; fi
[ "$(code -H "Cookie: $COOKIE=$INTRUDER_COOKIE" "$BASE/api/admin/session")" = "401" ] \
  && ok "non-allowlisted API -> 401" || bad "non-allowlisted API"

echo "== 10. forged or tampered session cookie is rejected"
[ "$(code -H "Cookie: $COOKIE=$FORGED_COOKIE" "$BASE/api/admin/session")" = "401" ] \
  && ok "wrong-secret cookie -> 401" || bad "forged cookie"
[ "$(code -H "Cookie: $COOKIE=not-a-jwt" "$BASE/api/admin/session")" = "401" ] \
  && ok "garbage cookie -> 401" || bad "garbage cookie"

echo "== 11. OAuth start redirects to Google with the registered callback and PKCE"
CSRF=$(curl -s -c /tmp/gp-jar.txt "$BASE/api/auth/csrf" | sed -E 's/.*"csrfToken":"([^"]+)".*/\1/')
SLOC=$(curl -s -D - -o /dev/null -b /tmp/gp-jar.txt \
  -X POST "$BASE/api/auth/signin/google" \
  --data-urlencode "csrfToken=$CSRF" \
  --data-urlencode "callbackUrl=$BASE/admin/seo" \
  -H "Content-Type: application/x-www-form-urlencoded" | grep -i '^location:' | tr -d '\r' | cut -d' ' -f2-)
if printf '%s' "$SLOC" | grep -q 'accounts.google.com/o/oauth2' \
   && printf '%s' "$SLOC" | grep -q 'client_id=123456789012-test' \
   && printf '%s' "$SLOC" | grep -q 'redirect_uri=http%3A%2F%2Flocalhost%3A3100%2Fapi%2Fauth%2Fcallback%2Fgoogle' \
   && printf '%s' "$SLOC" | grep -q 'code_challenge=' \
   && printf '%s' "$SLOC" | grep -q 'state=' \
   && printf '%s' "$SLOC" | grep -q 'prompt=select_account'; then
  ok "signin/google -> Google consent, callback, PKCE and state"
else bad "OAuth start" "$SLOC"; fi

echo "== 12. OAuth start without a CSRF token is refused"
[ "$(code -X POST "$BASE/api/auth/signin/google" -d 'callbackUrl=/admin/seo' -H 'Content-Type: application/x-www-form-urlencoded')" != "302" ] \
  && ok "no-CSRF signin attempt rejected" || bad "no-CSRF signin"

echo "== 13. logout clears the session cookie"
LO=$(curl -s -D - -o /dev/null -X POST "$BASE/api/admin/logout" \
  -H "Cookie: $COOKIE=$ADMIN_COOKIE" -H "Origin: $BASE" -H "Content-Type: application/json")
if [ "$(printf '%s' "$LO" | head -1 | awk '{print $2}')" = "200" ] \
   && printf '%s' "$LO" | grep -qi "set-cookie: $COOKIE=;" \
   && printf '%s' "$LO" | grep -qi 'max-age=0'; then
  ok "POST /api/admin/logout -> 200 + expired cookie"
else bad "logout" "$(printf '%s' "$LO" | grep -i 'set-cookie' | tr -d '\r')"; fi

echo "== 14. cross-site logout is refused"
[ "$(code -X POST "$BASE/api/admin/logout" -H "Origin: https://evil.example" -H "Content-Type: application/json")" = "403" ] \
  && ok "cross-origin logout -> 403" || bad "cross-origin logout"

echo "== 15. public site is untouched"
HOME_H=$(curl -s -D - -o /tmp/gp-home.html "$BASE/")
G=$(grep -o 'googletagmanager' /tmp/gp-home.html | wc -l | tr -d ' ')
J=$(grep -o 'application/ld+json' /tmp/gp-home.html | wc -l | tr -d ' ')
[ "$(printf '%s' "$HOME_H" | head -1 | awk '{print $2}')" = "200" ] && [ "$G" -ge 1 ] && [ "$J" = "8" ] \
  && ok "home 200, GTM present, $J JSON-LD blocks" || bad "public home" "gtm=$G jsonld=$J"
[ "$(curl -s "$BASE/robots.txt" | grep -c '^Disallow: /admin')" -ge 1 ] \
  && ok "robots.txt still disallows /admin" || bad "robots.txt"
[ "$(code "$BASE/definitely-not-a-page")" = "404" ] && ok "unknown URL -> 404" || bad "unknown URL"

echo
echo "RESULT: $PASS passed, $FAIL failed"
[ "$FAIL" -eq 0 ]
