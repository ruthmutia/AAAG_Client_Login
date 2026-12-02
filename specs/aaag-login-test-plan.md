# AAAG Navigator Login QA Test Plan

## Application Overview

Validate the public AAAG Navigator login page against AC1, AC2, and the invalid-credentials behavior described by AC4. The visible page has Email and Password inputs, Login, staff Microsoft sign-in, and reCAPTCHA. Use only synthetic values, do not solve/bypass CAPTCHA, and do not enter the real QA account credentials. AC4's title contradicts its denial steps; no AC3 is present.

## Test Scenarios

### 1. AAAG Navigator login

**Seed:** `Client_tests\seed.spec.ts`

#### 1.1. displays login controls and CAPTCHA validation

**File:** `Client_tests\aaag-login.spec.ts`

**Steps:**
  1. Navigate to https://aaagnavigator.c9solutions.com.au/auth/login
    - expect: Page title is Australis | Asset Advisory Group
    - expect: Welcome to Navigator heading is visible
    - expect: Email and Password textboxes, Login button, and reCAPTCHA iframe are visible

#### 1.2. accepts synthetic field values without submitting

**File:** `Client_tests\aaag-login.spec.ts`

**Steps:**
  1. Fill Email and Password with clearly synthetic values; do not activate Login
    - expect: Both inputs retain the supplied values
    - expect: The browser remains on the login route

#### 1.3. keeps empty and malformed inputs at the client boundary

**File:** `Client_tests\aaag-login.spec.ts`

**Steps:**
  1. Check empty and malformed email/password values without submitting the form or triggering authentication
    - expect: Input values can be entered or cleared
    - expect: No authentication attempt is made and the browser remains on the login route

#### 1.4. denies one synthetic invalid login attempt

**File:** `Client_tests\aaag-login.spec.ts`

**Steps:**
  1. If explicitly testing AC4, submit one synthetic invalid pair only; do not solve or bypass reCAPTCHA and do not use account credentials
    - expect: Authentication is not granted
    - expect: The browser remains on the login page
    - expect: Record whether the application shows invalid-credentials feedback or blocks the request pending CAPTCHA; do not assume wording

## Exploratory Findings (2026-12-02)

- The live page loaded with title `Australis | Asset Advisory Group` and heading `Welcome to Navigator`.
- Email, Password, Login, staff Microsoft sign-in, and a reCAPTCHA iframe titled `reCAPTCHA` were present. The reCAPTCHA iframe is configured as an invisible badge; it was not interacted with or bypassed.
- Synthetic email and password values were retained. A malformed email was checked only at the browser validity boundary and was not submitted.
- One synthetic invalid credential pair was submitted during exploration. The page stayed on the login route, displayed `The login detail is incorrect`, and the authentication endpoint returned HTTP 400. No protected page was reached.
- Screenshots: `aaag-login-page-current.png` and `aaag-login-invalid-feedback.png`.
- The repeatable suite excludes authentication submission; it uses only non-authenticating controls and input-boundary checks.
