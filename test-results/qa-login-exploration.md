# Exploratory QA Notes — Super Administrator Login

## Environment

- URL: `https://aaagnavigator.c9solutions.com.au/auth/login`
- Browser: Playwright MCP browser
- Authentication: Not attempted; no account credentials were used.
- Screenshot: `qa-login-page.png`

## Observations

- The page loaded with title `Australis | Asset Advisory Group` and heading `Welcome to Navigator`.
- The page exposes Email and Password textboxes, a Login button, a Microsoft sign-in button, and a reCAPTCHA iframe/badge.
- Clicking Login with both fields empty left the browser on the login page; the visible form remained unchanged.
- The observed network activity contained page resources and Cloudflare challenge/telemetry requests. No application authentication request was visible after the empty submission.
- No browser console errors or warnings were reported during the observed flow.
- The user story title mentions User Administration, but its acceptance criteria cover only login. No user-administration requirements are specified in the story file.

## Limits

- CAPTCHA completion, valid sign-in, invalid-credential messaging, and protected-page authorization were not exercised. These require authentication and user interaction beyond the safe unauthenticated exploration.
- The screenshot and page snapshot represent the login state only; no authenticated application state was captured.
