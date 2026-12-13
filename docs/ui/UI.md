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

### Signup Screen

- Email, username, password inputs
- Password strength while typing (zxcvbn: strength + warning / suggestions)

### Check your email Screen

Code input + resend button (with countdown timer for rate limit).
Used after signup and after a login with an unverified email. The same code input is reused for change email (in the Email section of Settings).

### Login Screen

- Email, password inputs
- "Forgot password" link
- Same generic error for wrong email or password

### Forgot password Screen

Email input.

### Reset password Screen

- Code input + resend button
- New password input, with password strength while typing (same as Signup)

### Choose username Screen

First Google signup only.

### Settings Screen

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

### Profile Screen

Own profile and other users' profiles. On other users' profiles, fields hidden by their visibility settings are not shown.

Fields:
- avatar (initial of username for now)
- username
- city
- Music preferences
- Friend list

A Friend Button according to the relation (other users' profiles only):
- Add friend / Request sent / Accept request / Remove friend

### Friend List Screen

- 3 lists: received requests, sent requests, friends
- Includes user search:
  - Username input (results while typing)
  - Filters: city (text input), music genres (multi-select). Can be used with or without a username.
  - Results: username + avatar. Tap → Profile
  - "No user found" message

## Music

Events and Playlists share most components. Each one only adds its own parts.
Give them a different look (e.g. color or icon) so the user knows where they are.

### Shared

#### List Screen (Event List, Playlist List)
- Cards: name, owner, public / private icon
- Filters: all public / mine / invited (TBD), sort, infinite scroll
- "Create" button → name input → opens the Event / Playlist Screen

#### Event / Playlist Screen (base)
- Header: name, owner, visibility
- Track list (Track row below)
- "Add track" button → Track search
- Settings button (owner only)

#### Track row
- Artwork, title, artist
- Right side: slot for the Event or Playlist part

#### Settings Screen (base, owner only)
- Visibility: public / private
- License: everyone / invited users only
- Invite users

#### Track search
- Search input, results as Track rows, "Add" button on each

#### Invite users
- User search, list of invited users, remove an invite

#### Music Player Screen
- Artwork, title, artist, play / pause
- Mini player at the bottom (TBD)

### Event only

Event Screen
- "Now playing" block above the track list
- Track row: vote count + vote button (voted state, disabled for the playing track)
- List order changes live with votes
- Message when the user cannot vote (not invited, outside the place or time, location permission refused)
- 参考 https://www.songvote.club/

Event settings Screen
- Extra license: place and time (location + radius, time window)

### Playlist only

Playlist Screen
- "Play" button
- Track row: drag handle to move, delete button (only for users who can edit)
- Changes from other users appear live
- Read-only view for users who cannot edit

## Server settings

Dev only, later.
