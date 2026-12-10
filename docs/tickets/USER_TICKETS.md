# User tickets (draft)

Proposed tickets for the **User** section of [STORIES.md](STORIES.md), in the Feature issue template format (Story / Acceptance criteria / Tasks / Notes).

We go step by step. **Step 1: email/password auth with email verification**, in the order of STORIES.md: Signup → Email verification → Login.

## Decisions

| Topic | Decision |
| ----- | -------- |
| How the session is sent | Opaque token in the `Authorization: Bearer <token>` header. The DB stores only a hash of the token. |
| After signup | Show a message asking the user to check their email (no automatic login). |
| Email verification | Its own ticket (B), done before Login. Verification by code typed in the app (same for password reset). A new request replaces the old code. |
| Unverified email | The user cannot log in until the email is verified. |

---

## A. Signup (STORIES #2)

### Story ID

User#2

### Story

As a new user, I want to create an account with my email and a password, so that I can use the app.

### Acceptance criteria

- [ ] Signup takes email, password and username.
- [ ] Email must be valid and unique (case-insensitive).
- Username:
    - [ ] Unique (case-insensitive: TBD).
    - [ ] Length: TBD (max 50, the DB limit).
    - [ ] Allowed characters: TBD (e.g. letters, numbers, `_`, `-`, `.`).
- Password strength: 
    - [ ] 16–64 characters, no character-type rules.
    - [ ] Check on the back end with [zxcvbn](https://github.com/trustelem/zxcvbn) (score ≥ 3), using email and username as user inputs.
- [ ] Errors are clear ("email already used", "username already used", "password too short", etc.).
- [ ] The user is created with `email_verified_at = NULL` (not verified).
- [ ] After signup, the app shows a message asking the user to check their email.

### Tasks

db:
- [ ] `users` table as in [er-diagram.dbml](er-diagram.dbml)

backend:
- [ ] `POST /auth/signup` (input validation, password hashing with argon2id or bcrypt)
- [ ] tests
  - Valid signup → user created with  `email_verified_at = NULL` 
  - Password is stored hashed, never in plain text
  - Invalid email format → error
  - Email already used, also with different case (`Foo@x.com` / `foo@x.com`) → error
  - Username already used → error
  - Username too short / too long / with characters not allowed → error
  - Missing field (email, password or username) → error
  - Password length: 15 → error, 16 → OK, 64 → OK, 65 → error
  - Weak password (zxcvbn score < 3) → error
  - Password containing the email or username → error
 
mobile: 
- [ ] Signup screen with form validation
- [ ] Tests for the form validation


---

## B. Email verification (STORIES #3)

### Story ID

User#3

### Story

As a user who signed up with email, I want to verify my email address, so that my account is linked to an email I own.

**User flow**   
1. The user signs up (#17) → "Check your email" screen
2. The user gets an email with a code
3. The user types the code in the app → email verified → Login screen
4. If the code didn't arrive or expired → "Resend" → a new email with a new code

### Acceptance criteria

Code
- [ ] After signup, an email with a verification code is sent to the user's email address.
- [ ] The code is a random numeric code (length TBD, e.g. 6 digits), generated with a secure random source.
- [ ] The DB stores only a hash of the code, never the code itself.
- [ ] The code expires after a set time (TBD, e.g. 15 minutes).
- [ ] After too many wrong attempts (TBD, e.g. 5), the code is invalidated and the user must ask for a new one.

Verify
- [ ] Typing a valid code in the app sets email_verified_at to the current time and deletes the code.
- [ ] A wrong code gives a clear error and counts as one attempt.
- [ ] An expired or invalidated code gives a clear error that asks the user to resend.
- [ ] After a successful verification, the app goes to the Login screen with a success message.

Resend
- [ ] The user can ask for a new code from the "Check your email" screen.
- [ ] The new code replaces the old one (the old one no longer works).
- [ ] Resend is limited (TBD, e.g. once per 60 seconds).
- [ ] Resend for an already verified email does nothing.

Email
- [ ] The email has a clear subject, the code, and how long it is valid.
- [ ] Dev: emails go to Mailpit, nothing is sent outside.
- [ ] Prod: emails are really delivered (Mailtrap Sending, our own domain).
- [ ] The same code works for both. Only `.env.dev` / `.env.prod` changes.

### Tasks

db
- [ ] `email_verifications` table as in [er-diagram.dbml](er-diagram.dbml)

backend
- [ ] Mailer with Go standard library `net/smtp`, settings from `.env.dev` / `.env.prod`:
      `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`
  - No auth when `SMTP_USER` is empty (Mailpit), STARTTLS + auth otherwise (Mailtrap, port 587)
- [ ] Code generation (`crypto/rand`) + hashing (SHA-256)
- [ ] Send the email when a user signs up (hook into `POST /auth/signup` from #17)
- [ ] `POST /auth/verify-email` (body: email + code)
- [ ] `POST /auth/resend-verification` (body: email)
- [ ] Tests: valid code, wrong code, expired code, too many attempts, resend replaces the old code

infra
- [ ] Mailpit service in docker compose (SMTP on 1025, web UI on 8025)
- [ ] SMTP variables in `.env.example` (Mailpit values by default)

mobile
- [ ] "Check your email" screen: code input, "Verify" button, "Resend" button (disabled during the cooldown)
- [ ] Error messages: wrong code, expired code, too many attempts
- [ ] After success: go to Login with a success message

### Notes

- Depends on #13 

---

## C. Login / Logout / Stay logged in (STORIES #4 + #1)

### Story ID

User#4 + User#1

### Story

As a user, I want to log in with my email and password and stay logged in, so that I can use the app without logging in every time.

### Acceptance criteria

- [ ] A correct email and password create a session and open Home.
- [ ] A wrong email or wrong password gives the same generic error.
- [ ] A user with an unverified email cannot log in and is told to verify the email.
- [ ] When the app restarts with a valid session, it opens Home directly.
- [ ] Without a valid session, the app shows Welcome (Sign up / Log in) and no other screen can be used.
- [ ] If an API call returns 401, the stored token is deleted and the app goes back to Welcome.
- [ ] Logout deletes the session on the server and the token on the device.
- Session expiry:
    - [ ] A session expires after a set time (TBD, e.g. 30 days), stored in `sessions.expires_at`.
    - [ ] Expiry is renewed when the session is used (sliding expiry): TBD.
    - [ ] An expired session is rejected (401) and the user must log in again.

### Tasks

- [ ] db: `sessions` table as in [er-diagram.dbml](er-diagram.dbml)
- [ ] backend: `POST /auth/login` (returns the token), `POST /auth/logout`, `GET /me`
- [ ] backend: auth middleware (reads `Authorization: Bearer`, attaches the user, returns 401 otherwise)
- [ ] backend: tests (Go `testing`)
  - Login: success, wrong credentials, unverified email
  - Session: token stored hashed, expired session rejected
  - Middleware: valid / missing / invalid / expired token
  - Logout: session deleted, token no longer works
- [ ] mobile: Welcome and Login screens
- [ ] mobile: store the token in `expo-secure-store`; send it in the `Authorization` header; check `GET /me` at startup; handle 401

### Notes

- Depends on #13  and #14  (to test both verified and unverified users).
- Sessions are stored in PostgreSQL only (no Redis for now). Keep all session logic (create / get / delete) behind one interface (e.g. `SessionStore`), so the middleware and handlers don't use SQL directly. If we need Redis later, we only add a new implementation of this interface.

---

## D. Reset password (STORIES #5)

### Story ID

User#5

### Story

As a user who forgot my password, I want to set a new password, so that I can use my account again.

**User flow**
1. Login screen → "Forgot password"
2. The user enters their email → "Check your email" screen
3. The user gets an email with a code
4. The user types the code and a new password → password changed → Login screen
5. If the code didn't arrive or expired → "Resend" → a new email with a new code


### Acceptance criteria

Request
- [ ] The user can ask for a reset code from the Login screen by entering their email.
- [ ] The answer is always the same, whether the email has an account or not: "If this email has an account, we sent a code".

Code (same rules as #14)
- [ ] Random numeric code, generated with a secure random source, stored only as a hash.
- [ ] Expiry, max wrong attempts and resend limit: same values as #14.
- [ ] A new request replaces the old code.

Reset
- [ ] A valid code + a new password changes the password and deletes the code.
- [ ] The new password follows the same rules as signup (#13).
- [ ] A wrong, expired or invalidated code gives a clear error.
- [ ] After a successful reset, the app goes to the Login screen with a success message.
- [ ] After a successful reset, all existing sessions of the user are deleted (logged out on every device).
- [ ] If the email was not verified yet, a successful reset also sets `email_verified_at` to the current time.

### Tasks

db
- [ ] `password_reset` table as in [er-diagram.dbml](er-diagram.dbml)

backend
- [ ] Reuse the mailer and the code generation/hashing from #14
- [ ] `POST /auth/password/forgot` (body: email)
- [ ] `POST /auth/password/reset` (body: email + code + new password)
- [ ] Reuse the password validation from #13 
- [ ] Tests (Go `testing`)
  - Request: existing / unknown email, same answer for both
  - Code: valid, wrong, expired, too many attempts, new request replaces the old code
  - Reset: password changed, old password no longer works, weak new password rejected
  - Sessions: all sessions deleted after a reset
  - Unverified email: reset works and sets `email_verified_at`

mobile
- [ ] "Forgot password" link on the Login screen
- [ ] Screen to enter the email
- [ ] Screen to enter the code and the new password, with "Resend"
- [ ] Error messages: wrong code, expired code, too many attempts, weak password
- [ ] Tests: form validation, navigation after success

### Notes

- Depends on #14 (mailer, code logic) and #15 (Login screen).
- The user is not logged in, so forgot and reset identify the user by email.
- Google-only users have no email in our DB, so the email they type matches no account: same answer as an unknown email, no code sent. No special case needed.
- A user with an unverified email can reset the password. Receiving the code proves they own the email, so a successful reset also sets `email_verified_at` to the current time.

---

## E. Signup & login with Google (STORIES #6 + #7)

### Story ID

User#6 + User#7

### Story

As a user, I want to sign up and log in with my Google account, so that I don't need a password.

**User flow**

First time (signup)
1. Welcome screen → "Continue with Google"
2. Google sign-in → the app gets a Google ID token
3. The back end checks the token, finds no account → "Choose a username" screen
4. The user chooses a username → account created → Home

Next times (login)
1. Welcome screen → "Continue with Google"
2. Google sign-in → the back end finds the account → Home

### Acceptance criteria

Google sign-in
- [ ] "Continue with Google" is on the Welcome screen.
- [ ] The app asks Google only for the user ID (`openid` scope). We don't get or store the Google email.
- [ ] If the user cancels the Google sign-in, the app stays on the same screen without error.

Back end
- [ ] The back end checks the Google ID token: signature (Google public keys), issuer, audience (our client ID), expiry.
- [ ] An invalid or expired token is rejected (401).
- [ ] The Google user ID (`sub`) is stored in `users.google_id`.
- [ ] Known `google_id` → a session is created (same session as #15).
- [ ] Unknown `google_id` → the user chooses a username before the account is created (same as signup with email in #13).
- [ ] The username follows the same rules as #13: unique, same validation.
- [ ] Google-only users have no email and no password. The "unverified email cannot log in" rule from #15 does not apply to them.

### Tasks

db
- [ ] `users.google_id` as in [er-diagram.dbml](er-diagram.dbml) (no change expected)

mobile
- [ ] Google sign-in in the app (method TBD: Google SDK or browser OAuth, see Notes)
- [ ] "Continue with Google" button on Welcome
- [ ] "Choose a username" screen
- [ ] Store the session token like #15 
- [ ] Tests (test tool set up in the project setup epic): button flow, username screen, cancel case

backend
- [ ] `POST /auth/google` (body: ID token) → session token, or "username needed"
- [ ] `POST /auth/google/signup` (body: ID token + username) → creates the user and returns a session token
- [ ] Reuse the username validation from #13 
- [ ] Google ID token verification (Google public keys, issuer, audience, expiry)
- [ ] Google client IDs in `.env.dev` / `.env.prod` (never committed), added to `.env.example` with empty values
- [ ] Tests (Go `testing`)
  - Token: valid, invalid signature, wrong audience, expired
  - Login: known `google_id` → session
  - Signup: unknown `google_id` → username needed; with a valid username → user created; username already used → error
  - Google-only user can log in without email / password

infra
- [ ] Google Cloud project: OAuth client IDs (Android + the one used as audience by the back end)

### Notes

- Depends on #15 (sessions, Welcome and Login screens).
- **To decide**: Google SDK in the app (e.g. `@react-native-google-signin/google-signin`, needs an Expo dev build) or browser OAuth (e.g. `expo-auth-session`). The SDK is a clear "external SDK" integration for the subject.
- The SDK only gets the ID token. Verification, user creation and sessions are our own code (the subject warns that the SDK must not do our work), so no Firebase Auth / Auth0 / Supabase Auth.
- Endpoint names are proposals.
- Google users choose their username at signup, like email users (#13 ). Username stays unique (simpler for search). Changing it is part of the Profile / Settings group.
- Linking Google to an existing email account (User#8) is in the Profile / Settings group, not here.

Web (Bonus: multi-platform): the back end works the same for every platform (it only checks the ID token; add the web OAuth client ID to the accepted audiences). Only getting the token in the app differs:
  - The native Google SDK may not support web (check its docs). If we use it, add a web-only version of the Google button (`GoogleButton.web.tsx`) with Google Identity Services or `expo-auth-session`. Both send the ID token to the same `POST /auth/google`.
  - `expo-auth-session` alone works on Android and web with one code, but opens a browser on Android too and is not a Google SDK integration.
---

## Later steps (not now)

- Back-end address setting on the Welcome screen (Platform #1)
- Device/app-version headers for action logs (Tech #4)
- Rate limiting on login (Tech #2)
- User settings & profile epic (User #8–#15): link Google account (#8), change email (#9), change password (#10), friends (#11), profile info (#12–#14), music preferences (#15)

5. 未認証のユーザーがコード入力画面に戻る方法がありません。 登録したあとアプリを閉じると、C で「メールを確認してください」と言われるだけで、コードを入力したり再送したりする画面に行けません。C か B に「未認証でログインしようとしたら、コード入力画面（再送あり）に進む」が必要だと思います。

決めたことと合っていないもの
8. A のテスト「パスワードにメールアドレスやユーザー名が含まれていたらエラー」（54）：前に話したとおり、zxcvbn はスコアを下げるだけなので、このテストは失敗する可能性があります。確実にエラーにするなら、受け入れ条件に別のルールとして追加する必要があります。

er-diagram.dbml
12. email の一意制約が大文字小文字を区別します：A では「case-insensitive」としていますが、unique だけだと Foo@x.com と foo@x.com を別々に登録できてしまいます。マイグレーションで lower(email) の一意インデックスにするか、保存する前に小文字に変換する必要があります。
13. 外部キーが delete: no action：このままだと、セッションやコードが残っているユーザーは削除できません。意図したものなら問題ありません。
14. **「新しいリクエストで古いコードを置き換える」**と決めましたが、email_verifications と password_reset の user_id に unique がありません。消してから追加する、という処理で実現するなら、このままでも大丈夫です。
