# Navigator Super Administrator Login QA Test Plan

## Application Overview

Verify the public Navigator login page and safe pre-authentication behavior for the Super Administrator login story. Authentication, CAPTCHA completion, and protected-page access are not exercised because they require credentials to be sent to a third-party browser service and a human CAPTCHA interaction.

## Test Scenarios

### 1. Super Administrator Login

**Seed:** `AAAG_login_tests/seed.spec.ts`

#### 1.1. Displays all required login controls

**File:** `AAAG_login_tests/aaag-login-controls.spec.ts`

**Steps:**
  1. Navigate to https://aaagnavigator.c9solutions.com.au/auth/login.
    - expect: The page title is Australis | Asset Advisory Group.
    - expect: The Welcome to Navigator heading is visible.
  2. Inspect the login form without entering credentials.
    - expect: Email and Password textboxes are visible.
    - expect: The Login button is visible.
    - expect: The reCAPTCHA widget is present.

#### 1.2. Accepts input without submitting authentication

**File:** `AAAG_login_tests/aaag-login-input.spec.ts`

**Steps:**
  1. Enter synthetic, non-account values in the Email and Password fields.
    - expect: Both fields accept the entered values.
  2. Do not submit the form.
    - expect: The browser remains on the login page; authentication is not submitted.

#### 1.3. Empty submission does not grant access

**File:** `AAAG_login_tests/aaag-login-empty-submit.spec.ts`

**Steps:**
  1. With both fields empty, click Login once.
    - expect: The user remains on the login page.
    - expect: No authenticated or protected page becomes available.

#### 1.4. CAPTCHA gates authentication

**Execution:** Manual only; no automated test generated.

**Steps:**
  1. After credentials are entered, complete the CAPTCHA using the normal user interaction and submit once.
    - expect: Authentication is not processed until CAPTCHA completion.
  2. Do not automate or bypass CAPTCHA; execute this case manually with an authorized QA account.
    - expect: Record the observed challenge and whether authentication is correctly gated.

#### 1.5. Invalid credentials are denied

**Execution:** Manual only; no automated test generated.

**Steps:**
  1. Using a disposable authorized QA account and user-entered CAPTCHA, submit one deliberately invalid credential pair.
    - expect: The system displays an invalid-credentials message.
    - expect: The browser remains on the login page and no protected page is accessible.
  2. Run manually only; do not use or automate account credentials in this generated suite.
    - expect: Capture the result for AC4 without repeated login attempts.
