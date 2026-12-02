# User Story: Administrator Access to User Administration

## User Story

As an AAAG Client,  
I want to securely access the Navigator System using my registered credentials,  
so that I can manage my projects and perform Asset Valuations.

## Pre-conditions

- The client has been registered in the Navigator System by an Administrator.
- The client has received login credentials and has successfully set their password through the account activation process.
- The client has access to the registered email address associated with their account.

## AC1: Display Login Page

- Given the client navigates to the Navigator login page
- When the page loads successfully
- Then the following fields and controls are displayed:
  - Email Address
  - Password
  - CAPTCHA validation
  - Login button

## AC2: Enter Login Credentials

- Given the login page is displayed
- When the client enters their registered email address and password
- Then the system accepts the input for validation.

## AC4: Successful Login

- Given the client enters an email address and/or password that does not match the records in the Navigator System
- When the client clicks the Login button
- Then the system denies access
- And displays an error message indicating that the login credentials are invalid
- And the client remains on the Login page.

## Business Rules

1. The email address used for login must be the registered email associated with the client's account.
2. Access to Navigator is restricted to authenticated users with valid credentials.
3. Failed authentication attempts must not grant access to protected pages.

## QA Notes

- The source story included account credential values; they are intentionally omitted from this shareable copy.
- AC4's title says “Successful Login” while its acceptance steps describe denial of invalid credentials. No AC3 is defined.
