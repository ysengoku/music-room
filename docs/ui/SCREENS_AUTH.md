# Screens: 1. Welcome & Auth

What each screen is for, where it leads, which components it uses, how it behaves, and how the parts are spaced. The shared components in COMPONENTS.md already exist, so their own look (sizes, colors, states) is not repeated here; only the variant to use and screen-specific values are.

- Tokens and rules: [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)
- Components: [COMPONENTS.md](COMPONENTS.md)
- Images: `img/auth/`, exported from the mockup canvas (Share › Export).

Screens are either **place** screens (with the GlowBackground) or **task** screens (plain `bg-page`). See Principles, 2 in DESIGN_SYSTEM.md.

| Screen | Type |
|---|---|
| [Welcome](#welcome) | place |
| [Sign up](#sign-up) | place |
| [Check your email](#check-your-email) | task |
| [Choose a username](#choose-a-username) | task |
| [Log in](#log-in) | place |
| [Forgot password](#forgot-password) | task |
| [Reset password](#reset-password) | task |

## Shared layout

All auth screens except Welcome use the same frame:

| Part | Spec |
|---|---|
| Top | Safe area, then a back IconButton. No title bar. |
| Side padding | `space-5` (20) |
| Title | `large-title`, `text-primary`. Space below: `space-6` (24); `space-2` (8) when a lead text follows. |
| Lead text | `body`, `text-secondary`, space below `space-6` (24) |
| Between fields | `space-5` (20) |
| Fields | TextField / PasswordField, full width |
| Main action | Button primary, full width. One per screen. |
| Bottom | Safe area. Links at the bottom sit in a 44 px tall row. |

---

## Welcome

<div valign="top">
  <img src="img/auth/Welcome.webp" alt="Welcome, dark" width="300" valign="top">
  <img src="img/auth/Welcome-light.webp" alt="Welcome, light" width="300" valign="top">
</div>

**Type:** place (GlowBackground, taller than usual: 560 px)

The first screen for someone who is not signed in. It says what the app is and offers the three ways in.

### Navigation

| Action | Goes to |
|---|---|
| Sign up | [Sign up](#sign-up) |
| Log in | [Log in](#log-in) |
| Continue with Google | Google sign-in, then: [Choose a username](#choose-a-username) (first time) or the Events tab (returning user) |
| Terms | The terms page |

### Components

GlowBackground, Button (primary, outline ×2), logo mark.

### Behavior

- Shown only when signed out. A signed-in user opens straight into the app.
- Google sign-in saves the profile picture URL as the avatar (see the Profile screen notes).

### Layout and tokens

| Part | Type | Color | Spacing / size |
|---|---|---|---|
| Logo mark | — | `brand` background, white equalizer bars | 104 px square, corner radius 28 px (logo only, not a token) |
| App name "Music Room" | `large-title` | `text-primary` | `space-5` (20) below the logo |
| Tagline | `body` | `text-secondary` | max width 300 px, centered |
| Sign up | Button primary | — | full width |
| Log in, Continue with Google | Button outline | — | full width, `space-3` (12) between buttons |
| Terms line | `footnote` | `text-secondary`, link in `brand-text` | `space-5` (20) above |

The logo block is centered vertically in the space above the buttons. Side padding `space-6` (24).

### Copy

- Music Room
- Pick the music together. Vote at parties, build playlists with friends.
- Sign up · Log in · Continue with Google
- By continuing you agree to the Terms.

---

## Sign up

<div valign="top">
  <img src="img/auth/Sign-up.webp" alt="Sign up, dark" width="300" valign="top">
  <img src="img/auth/Sign-up-light.webp" alt="Sign up, light" width="300" valign="top">
</div>

**Type:** place (GlowBackground)

Create an account with email, username and password.

### Navigation

| Action | Goes to |
|---|---|
| Back | [Welcome](#welcome) |
| Sign up | [Check your email](#check-your-email) |
| Continue with Google | Google sign-in, then: [Choose a username](#choose-a-username) (first time) or the Events tab (returning user) |
| Log in | [Log in](#log-in) |

### Components

TextField ×2, PasswordField, PasswordChecklist, Button (primary, outline), Divider ("or").

### Behavior

- **Password checklist** under the password field, updated as you type:
  1. At least 8 characters
  2. Doesn't include your username or email
  3. Not easy to guess (zxcvbn score ≥ 3, checked by the server through the password-check endpoint)
- The zxcvbn warning or suggestion appears under "Not easy to guess" while it is unmet and the field is not empty.
- **Sign up stays disabled** until all three rules are met and email and username are filled. The server checks the same rules again on submit.
- Email or username already taken: show the error under that field (wording to confirm).

### Layout and tokens

Uses the [shared auth layout](#shared-layout).

| Part | Type | Color | Spacing / size |
|---|---|---|---|
| Title "Create account" | `large-title` | `text-primary` | `space-6` below |
| PasswordChecklist | — | — | 4 px below the password field |
| Sign up | Button primary (disabled state until valid) | — | full width |
| Divider "or" | — | — | `space-3` (12) above and below |
| Continue with Google | Button outline | — | full width |
| "Already have an account? Log in" | `subheadline` | `text-secondary`, link `brand-text` semibold | pinned to the bottom |

### Copy

- Create account
- Email · Username · Password
- At least 8 characters · Doesn't include your username or email · Not easy to guess
- Sign up · or · Continue with Google
- Already have an account? Log in

---

## Check your email

<img src="img/auth/Check-your-email.webp" alt="Check your email" width="300">

**Type:** task (no glow)

Verify the email address with a 6-digit code after sign-up. The same code entry is reused in Settings › Email for a new address.

### Navigation

| Action | Goes to |
|---|---|
| Back | [Sign up](#sign-up) |
| Verify (correct code) | The Events tab, signed in |

### Components

CodeField, Button (primary), StatusText (resend countdown).

### Behavior

- "Resend in m:ss" counts down and is disabled until it reaches zero, then becomes "Resend". The countdown length is set by the backend.
- Wrong or expired code: show the error under the field (wording to confirm).

### Layout and tokens

Uses the [shared auth layout](#shared-layout).

| Part | Type | Color | Spacing / size |
|---|---|---|---|
| Title | `large-title` | `text-primary` | `space-2` below |
| Lead text | `body` | `text-secondary`, the email in `text-primary` semibold | `space-6` below |
| CodeField | — | — | — |
| Resend line (StatusText) | — | — | `space-2` below the field |
| Verify | Button primary | — | `space-4` (16) above |

### Copy

- Check your email
- We sent a 6-digit code to {email}. Enter it below to verify your email.
- Verification code · 6-digit code
- Didn't get it? Resend in {m:ss}
- Verify

---

## Choose a username

<img src="img/auth/Choose-a-username.webp" alt="Choose a username" width="300">

**Type:** task (no glow)

Shown once, after the first Google sign-in, because a Google account has no username yet.

### Navigation

| Action | Goes to |
|---|---|
| Back | [Welcome](#welcome) (signs out of the half-finished sign-up) |
| Continue | The Events tab, signed in |

### Components

Info row (Google account), TextField, StatusText (availability), Button (primary).

### Behavior

- The username is checked while typing (after a short pause). Available: green check and "Available". Taken: red × and an error message (wording to confirm).
- Continue is disabled until the username is available.
- The avatar URL from Google is saved at this point (see the Profile notes).

### Layout and tokens

Uses the [shared auth layout](#shared-layout).

| Part | Type | Color | Spacing / size |
|---|---|---|---|
| Title | `large-title` | `text-primary` | `space-2` below |
| Lead text | `body` | `text-secondary` | `space-6` below |
| Google account row | `subheadline` | `text-secondary`, email in `text-primary` semibold; row `bg-surface` | padding 12 / 14 px, `radius-md`, `space-5` below |
| Availability (StatusText, success) | — | — | 2 px below the field |
| Continue | Button primary | — | `space-6` above |

### Copy

- Choose a username
- This is how friends will find you. You only choose it once.
- Signed in with Google as {email}
- Username · Available
- Continue

---

## Log in

<img src="img/auth/Log-in.webp" alt="Log in, with error" width="300">

**Type:** place (GlowBackground)

Sign in with email and password, or with Google. The mockup shows the error state.

### Navigation

| Action | Goes to |
|---|---|
| Back | [Welcome](#welcome) |
| Log in (success) | The Events tab |
| Forgot password? | [Forgot password](#forgot-password) |
| Continue with Google | Google sign-in, then: [Choose a username](#choose-a-username) (first time) or the Events tab (returning user) |
| Create an account | [Sign up](#sign-up) |

### Components

Notice (error), TextField, PasswordField, Button (primary, text, outline), Divider ("or").

### Behavior

- Failed login shows one message, "Incorrect email or password." It never says which field was wrong.
- The error stays until the next attempt.

### Layout and tokens

Uses the [shared auth layout](#shared-layout).

| Part | Type | Color | Spacing / size |
|---|---|---|---|
| Notice (error) | — | — | `space-5` below |
| Forgot password? | `subheadline` semibold | `brand-text` | right-aligned under the password field, 44 px row |
| Log in | Button primary | — | full width |
| Divider "or", Continue with Google | as in [Sign up](#sign-up) | | |
| "New here? Create an account" | `subheadline` | `text-secondary`, link `brand-text` semibold | pinned to the bottom |


### Copy

- Log in
- Incorrect email or password.
- Email · Password · Forgot password?
- Log in · or · Continue with Google
- New here? Create an account

---

## Forgot password

<img src="img/auth/Forgot-password.webp" alt="Forgot password" width="300">

**Type:** task (no glow)

Ask for a code to set a new password.

### Navigation

| Action | Goes to |
|---|---|
| Back | [Log in](#log-in) |
| Send code | [Reset password](#reset-password) |

### Components

TextField, Button (primary).

### Behavior

- Always moves on to Reset password after Send code, even if no account uses that email, so the screen does not reveal which emails are registered.

### Layout and tokens

Uses the [shared auth layout](#shared-layout).

| Part | Type | Color | Spacing / size |
|---|---|---|---|
| Title | `large-title` | `text-primary` | `space-2` below |
| Lead text | `body` | `text-secondary` | `space-6` below |
| Send code | Button primary | — | `space-6` above |

### Copy

- Forgot password
- Enter the email of your account. We'll send you a code to set a new password.
- Email
- Send code

---

## Reset password

<img src="img/auth/Reset-password.webp" alt="Reset password" width="300">

**Type:** task (no glow)

Enter the emailed code and choose a new password. The mockup shows every rule met.

### Navigation

| Action | Goes to |
|---|---|
| Back | [Forgot password](#forgot-password) |
| Reset password | [Log in](#log-in), with a short confirmation (wording to confirm) |

### Components

CodeField, StatusText (resend countdown), PasswordField, PasswordChecklist, Button (primary).

### Behavior

- Code field and resend countdown work as on [Check your email](#check-your-email).
- New password uses the same checklist and rules as [Sign up](#sign-up).
- Reset password stays disabled until the code has 6 digits and all three rules are met.

### Layout and tokens

Uses the [shared auth layout](#shared-layout).

| Part | Type | Color | Spacing / size |
|---|---|---|---|
| Title | `large-title` | `text-primary` | `space-2` below |
| Lead text | `body` | `text-secondary`, email in `text-primary` semibold | `space-6` below |
| Code block (field + resend) | as on Check your email | | `space-5` below |
| PasswordChecklist | — | — | as on Sign up |
| Reset password | Button primary | — | `space-6` above |

### Copy

- Reset password
- Enter the code sent to {email} and choose a new password.
- Verification code · Didn't get it? Resend in {m:ss}
- New password
- Reset password
