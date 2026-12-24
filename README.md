# TSP — Village Telecom Survey

Initial PHP/MySQL account gateway. This repository is now a clean PHP website foundation; GitHub Pages and survey-collection workflows have been removed.

## Included
- Responsive futuristic login/signup page.
- Signup fields: mobile, email, password and confirmation.
- Password minimum 9 characters, one uppercase, one lowercase and one special character; no ordering requirement.
- Email OTP verification with 10-minute expiry, hashed OTP storage and five-attempt cap.
- PDO prepared statements, password hashing, CSRF validation, secure session settings and security headers.

## Setup
1. Create a MySQL database and import database/schema.sql.
2. Create private-config.php outside the public web directory where supported. Define TSP_DB_HOST, TSP_DB_NAME, TSP_DB_USER, TSP_DB_PASS and TSP_MAIL_FROM.
3. Confirm PHP PDO MySQL and outbound email support with your host.
4. Configure a supported authenticated SMTP provider before production. Starter signup uses PHP mail() and fails closed if delivery is unavailable.
5. Upload to PHP hosting, enable HTTPS and test email delivery before enabling real users.

Never commit database credentials, encryption keys or real personal data.

This is a starter authentication foundation, not a claim of complete or bulletproof security. Before production, add tested SMTP, rate limiting, password recovery, account recovery, administrator RBAC, complete access audit logging, identity-data encryption/key management, consent flows and independent security testing.