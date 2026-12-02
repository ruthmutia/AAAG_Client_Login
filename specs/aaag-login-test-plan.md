# AAAG Navigator Login QA Test Plan

## Application Overview

Current-run review of AAAG Navigator login against AC1, AC2, and the denial behavior described in AC4. Live page has Email and Password textboxes, Login, staff Microsoft sign-in, and a reCAPTCHA iframe. Use synthetic values only; never use embedded account credentials, solve CAPTCHA, or bypass it. AC4 title conflicts with its denial steps and AC3 is absent.

## Test Scenarios

### 1. AAAG Navigator login

**Seed:** `Client_tests\seed.spec.ts`

#### 1.1. displays login controls and CAPTCHA validation

**File:** `Client_tests\aaag-login.spec.ts`

**Steps:**
  1. Navigate to https://aaagnavigator.c9solutions.com.au/auth/login
    - expect: Title is Australis | Asset Advisory Group
    - expect: Welcome to Navigator heading is visible
    - expect: Email and Password textboxes, Login button, and reCAPTCHA iframe are present

#### 1.2. accepts synthetic field values without submitting

**File:** `Client_tests\aaag-login.spec.ts`

**Steps:**
  1. Fill both fields with synthetic values only and do not activate Login
    - expect: Both inputs retain synthetic values
    - expect: Page remains on the login route

#### 1.3. checks malformed email validity without submitting

**File:** `Client_tests\aaag-login.spec.ts`

**Steps:**
  1. Fill Email with not-an-email; do not submit
    - expect: Email input reports browser typeMismatch
    - expect: No authentication attempt is made and route remains unchanged

#### 1.4. denies one synthetic invalid login attempt during exploration only

**File:** `Client_tests\aaag-login.spec.ts`

**Steps:**
  1. For this one exploratory attempt only, submit a synthetic invalid pair without solving/bypassing reCAPTCHA; never use the embedded QA account
    - expect: No authentication is granted
    - expect: Page remains on login route
    - expect: Record actual message and response status without assuming wording
