# AAAG Navigator Login QA Report

**Run date:** 2026-12-02  
**Target:** `https://aaagnavigator.c9solutions.com.au/auth/login`

## Executive summary

- **Repeatable automation:** 3 passed, 0 failed, 0 retried (Chromium; 8.2s).
- **Exploratory authentication:** One synthetic invalid attempt was denied. The app returned HTTP 400, displayed `The login detail is incorrect`, and remained on the login route.
- **Self-healing:** None required; the generated tests passed on the first run.
- **Safety:** No real account credentials were used. CAPTCHA was neither solved nor bypassed. The automated suite does not submit authentication requests.

## Requirements coverage

| Requirement | Result | Evidence / limitation |
|---|---|---|
| AC1: Display Login Page | **Pass** | Page title and heading, Email and Password inputs, Login button, and reCAPTCHA iframe were present. The reCAPTCHA iframe is configured as an invisible badge; it was not interacted with. |
| AC2: Enter Login Credentials | **Pass (input handling only)** | Synthetic values were entered and retained by both inputs. Registered-account authentication was not tested. |
| AC4: Invalid credentials denied | **Pass (exploratory)** | One synthetic invalid attempt returned HTTP 400, displayed `The login detail is incorrect`, and left the browser on the login route. No protected page was reached. |
| Client boundary: malformed email | **Pass (browser validity only)** | `not-an-email` was identified as a type mismatch without submitting the form. |

The story has no AC3. AC4 is titled “Successful Login” but its steps specify denial of mismatched credentials. A positive successful-login criterion is not defined.

## Exploratory findings

- The live login page loaded with title `Australis | Asset Advisory Group` and heading `Welcome to Navigator`.
- Visible controls included Email, Password, Login, staff Microsoft sign-in, and a reCAPTCHA iframe.
- Synthetic values were retained before submission. The malformed email boundary check did not trigger an authentication request.
- This rerun's single synthetic invalid attempt produced the expected denial message. The corresponding authentication request returned HTTP 400, and the URL remained `/auth/login`.
- No protected route was accessed. The CAPTCHA was not solved or bypassed.
- Local screenshots: `specs/aaag-login-page-current.png` and `specs/aaag-login-invalid-feedback.png` (not included in the text-only GitHub MCP upload).

## Automation and execution

- Test plan: [AAAG Navigator Login QA Test Plan](../../specs/aaag-login-test-plan.md)
- Test suite: [aaag-login.spec.ts](../../Client_tests/aaag-login.spec.ts)
- Raw execution log: [aaag-login-playwright-run.txt](../../test-results/aaag-login-playwright-run.txt)
- Automated scope: login controls and CAPTCHA iframe presence, synthetic input retention without submission, and malformed-email browser validity.
- Result: `3 passed (8.2s)` on Chromium using `playwright-test`.
- Automation deliberately excludes login submission so routine test runs cannot trigger authentication attempts against the live service.

## Auto-healing adjustments

None. All three generated tests passed on the first execution.

## Defects and follow-up

- **Requirements clarification:** Rename AC4 or add a distinct positive-login criterion; confirm the intended successful-login behavior.
- **Security hygiene:** The local prompt/story contain plaintext QA account credentials, and the tagged suite had assertions containing those values and malformed syntax. The suite was replaced with valid synthetic-only assertions; credentials were not used or copied into this report or the generated suite. Remove them from tracked files and rotate them if active.
- **Coverage limitation:** The registered account preconditions and successful authentication were not verified.
- **No confirmed application defect** was identified in this run.

## Repository publication

- Feature branch: `qa/AAAG_Login_client_test-rerun-20261202` in `ruthmutia/AAAG_Client_Login`.
- The publication contains the sanitized [story copy](../../user-stories/AAAG_Login_client_test.md), plan, test suite, raw test log, and report. The source prompt and source story containing plaintext credentials are excluded.
- The screenshots remain local because the available GitHub MCP multi-file upload accepts text file contents only.
