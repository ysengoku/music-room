## Welcome

- Logo
- Short description
- nav buttons: login, sign up, continue with google 

## Main navigation (after login)

- Bottom tabs: Events, Playlists, (others TBD: Friends, Profile...)
- Landing tab: Events.
- Each tab is a list screen (filters, sort, infinite scroll).
- Web (Bonus#1): same structure. Wide screens: sidebar or top bar instead of bottom tabs (TBD).

## User

### Signup

- Email, username, password inputs
- Password strength while typing (zxcvbn: strength + warning / suggestions)

### Check your email

Code input + resend button (with countdown timer for rate limit).
Used after signup and after a login with an unverified email. The same code input is reused for change email (in the Email section of Settings).

### Login

- Email, password inputs
- "Forgot password" link
- Same generic error for wrong email or password

### Forgot password

Email input.

### Reset password

- Code input + resend button
- New password input, with password strength while typing (same as Signup)

### Choose username

First Google signup only.

### Settings

Fields:
- email:
  - New email input
  - Pending email (not verified yet): code input + resend. Entering another email replaces it.
- password
- google (link status, link/unlink button). Unlink is desactivated(refused) if the user has no email and password.
- username (text input)
- city (text input) + visibility (segmented control: private/friends only/public)
- Music preferences (multi-select) + visibility (segmented control: private/friends only/public)
- Friend list visibility (segmented control: private/friends only/public)
- Logout button

- Google-only users: email and password are deactivated

### Profile

Own profile and other users' profiles. On other users' profiles, fields hidden by their visibility settings are not shown.

Fields:
- avatar (initial of username for now)
- username
- city
- Music preferences
- Friend list

A Friend Button according to the relation (other users' profiles only):
- Add friend / Request sent / Accept request / Remove friend

### Friends

- 3 lists: received requests, sent requests, friends
- Includes user search.

## Music

### Music Player

### Playlist

### Playlist settings


### Event
https://www.songvote.club/

## Server settings

Dev only, later.
