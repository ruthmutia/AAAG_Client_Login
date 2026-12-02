# AAAG Navigator Login QA Test Plan

## Application Overview

Repeat QA against AAAG Navigator login. AC1 covers displayed email/password, CAPTCHA, and Login controls; AC2 covers accepted input; AC4's steps specify denial of invalid credentials despite the title saying Successful Login. There is no AC3. The live page exposes Email, Password, Login, staff Microsoft sign-in, and a reCAPTCHA iframe. Use synthetic values only for exploration. Any positive-authentication test is opt-in via local environment variables and will not be executed by this workflow.

## Test Scenarios

### 1. AAAG Navigator login

**Seed:** `Client_tests\\seed.spec.ts`

#### 1.1. displays login controls and includes CAPTCHA frame

**File:** `Client_tests\\aaag-login.spec.ts`

**Steps:**
  1. Navigate to https://aaagnavigator.c9solutions.com.au/auth/login
    - expect: Title is Australis | Asset Advisory Group
    - expect: Welcome to Navigator is visible
    - expect: Email and Password textboxes, Login button, and reCAPTCHA iframe are present

#### 1.2. accepts synthetic values without submitting

**File:** `Client_tests\\aaag-login.spec.ts`

**Steps:**
  1. Fill the Email and Password inputs with synthetic values only, then do not submit
    - expect: Both inputs retain their values
    - expect: The route remains the login page

#### 1.3. checks malformed email validity without submitting

**File:** `Client_tests\\aaag-login.spec.ts`

**Steps:**
  1. Fill Email with not-an-email, without submitting
    - expect: Browser typeMismatch validity is true
    - expect: No authentication request is made

#### 1.4. denies one synthetic invalid login attempt during exploration

**File:** `Client_tests\\aaag-login.spec.ts`

**Steps:**
  1. Submit one synthetic invalid pair without solving or bypassing CAPTCHA
    - expect: Authentication is denied
    - expect: The error message and response status are recorded
    - expect: The page remains on the login route

#### 1.5. optional QA account login smoke

**File:** `Client_tests\\aaag-login.spec.ts`

**Steps:**
  1. Only when explicitly opted in locally, fill credentials from QA_USERNAME and QA_PASSWORD environment variables and submit in Chromium
    - expect: Successful authentication leaves the login route

## Exploratory Findings (2026-12-02)

- The page loaded with title `Australis | Asset Advisory Group` and heading `Welcome to Navigator`.
- Email, Password, Login, staff Microsoft sign-in, and a reCAPTCHA iframe were present. CAPTCHA was not solved or bypassed.
- Synthetic values were retained by both inputs.
- One synthetic invalid attempt displayed `The login detail is incorrect`, returned HTTP 400, and remained on `/auth/login`. No protected page was reached.
- Screenshots: `aaag-login-page-current.png` and `aaag-login-invalid-feedback.png`.
- The optional environment-based successful-login test was not executed.
