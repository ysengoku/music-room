## [Feature / User settings & profile] Account settings screen skeleton

### Goal

Settings screen (current user only) is ready, so the other issues of this epic only add their parts.

### Tasks

- [ ] Open Settings from the main screen (or my profile screen) TBD
- [ ] Layout with sections, filled by later issues:
  - Account [always private]: Email (User#9), Password (User#10), Google (User#8)
  - Public Profile field:
    - Username (used for search and display)
  - Profile fields with visibility selector (Private / Friends only / Public):
    - Bio
    - Music preferences
  - Visibility selector:
    - Friend list
- [ ] Log out button (uses `POST /auth/logout` from #15)

### Notes

- Skeleton only: empty fields and selectors, no logic except logout yet (no API calls, no validation, no saving). Each later issue adds the logic for its part.
- First issue of this epic: other issues depend on it.
- Settings is only visible to the current user.

---

## [Feature / User settings & profile] Link Google to an email account

### Story ID

User#8

### Story

I want to connect my Google account to my Music Room one, so that I can also log in with it.

**User flow**
1. Logged in with email / password → Settings
2. "Link Google account" → Google sign-in → the app gets a Google ID token
3. The back end links the Google account → Settings shows "Google: linked"
4. Next time, the user can log in with email / password or with Google

### Acceptance criteria

- [ ] A logged-in user can link a Google account from Settings.
- [ ] The back end checks the Google ID token the same way as Google signup / login.
- [ ] The Google user ID (`sub`) is saved in `users.google_id` of the logged-in user. No new account is created.
- [ ] A Google account already linked to another user is refused with a clear error.
- [ ] A user who already has a Google account linked cannot link a second one.
- [ ] After linking, the user can log in with Google and gets the same account.
- [ ] Settings shows whether Google is linked.
- [ ] Unlink: TBD (if we allow it, a user without a password cannot unlink, or they lose access to the account).
- [ ] A user who has a password (email account) can unlink Google from Settings. After unlinking, Google login no longer works for this account.
- [ ] A user without a password (Google-only) cannot unlink: the option is not shown, and the back end refuses it.
- [ ] Linking sets the avatar URL from Google. Unlinking clears it.

### Tasks

backend
- [ ] `POST /me/google` (body: ID token, needs a session) → links the Google account
- [ ] `DELETE /me/google` (needs a session) → unlinks the Google account, refused if the user has no password
- [ ] Reuse the Google ID token verification from the Google signup / login issue
- [ ] Tests (Go `testing`)
  - Link: success, invalid token, not logged in (401)
  - Google account already linked to another user → error
  - User already linked → error
  - After linking: Google login returns the same user
  - Unlink: success with a password, refused without a password

mobile
- [ ] "Link Google account" in Settings
- [ ] Show the link status in Settings
- [ ] "Unlink Google account" in Settings, only for users with a password
- [ ] Error messages: already linked to another account, sign-in cancelled
- [ ] Tests: link flow, error cases

### Notes

- Depends on the Google signup / login issue (token verification, Google sign-in in the app) and the Settings screen.
- We still don't store the Google email: only `google_id`.

---

## [Feature / User settings & profile] Change email

### Story ID

User#9

### Story

As a logged-in user, I want to change my email address and verify the new one, so that my account stays linked to an email I own.

**User flow**
1. Settings → Email → the user enters a new email → a code is sent to the new email → redirect to code screen (same code input screen as #14)
2. The user types the code → email changed → back to Settings with a success message
3. If the code didn't arrive or expired → "Resend"
4. If the user leaves before verifying → the Email section of Settings shows the pending email → code input and resend from there, or enter another email to replace it
5. Until verification, the user still logs in with the current email

### Acceptance criteria

- [ ] The user enters a new email address.
- [ ] The new email must be valid, unique (case-insensitive) and different from the current one.
- [ ] The new email is converted to lowercase before it is saved (same as Signup).
- [ ] A verification code is sent to the new email. Same code rules as #14 (expiry, max attempts, resend).
- [ ] The email changes only after the code is verified. Until then, the current email stays and still works for login.
- [ ] If the user leaves before verifying, the Email section of Settings still shows the pending email, with code input and resend. The user can also enter another email: it replaces the pending email and the old code.
- [ ] When the code expires, the pending email is no longer shown (checked when reading `expires_at`, no background job).
- [ ] After the change, the user logs in with the new email.
- [ ] Users without an email (Google only) cannot use this feature: it is deactivated for them.

### Tasks

backend
- [ ] Request an email change: check the new email, save it as pending, send the code
- [ ] Verify the code: replace the email
- [ ] Reuse the code and mailer logic from #14
- [ ] Tests: success, email already used, same as current, wrong / expired code, old email still works before verification, new email works after, Google-only user refused

mobile
- [ ] Fill the Email section of Settings (made in the Account settings screen skeleton): new email, then code input with resend
- [ ] Deactivated for Google-only users
- [ ] Tests: success, error messages

### Notes

- Depends on the Account settings screen skeleton and Email verification (#14).
- `email_verifications.pending_email` in the ER diagram is for this feature.

---

## [Feature / User settings & profile] Change password

### Story ID

User#10

### Story

As a logged-in user, I want to change my password, so that I can keep my account safe. 

### Acceptance criteria

- [ ] The user enters the current password and a new password.
- [ ] Wrong current password → clear error, password not changed.
- [ ] The new password follows the same rules as signup (#13).
- [ ] After the change, the user can log in only with the new password.
- [ ] After the change, the user's other sessions (other devices) are logged out. The current session stays.
- [ ] Users without a password (Google only) cannot use this feature.

### Tasks

backend
- [ ] Change the password of the current user (check the current password, validate and hash the new one)
- [ ] Reuse the password validation from #13
- [ ] Tests: success, wrong current password, weak new password, Google-only user, old password no longer works, other sessions logged out

mobile
- [ ] Fill the Password section of Settings (made in the Account settings screen skeleton)
- [ ] Hide it for Google-only users
- [ ] Tests: success, error messages

### Notes

- Depends on #13.
- Forgot password (not logged in) is a different feature: Reset password (User#5).

---

## [Feature / User settings & profile] User profile information update

### Story ID 

User#11

### Story

As a logged-in user, I want to set and update my profile info and choose who can see each item (everyone, friends only, only me), so that only the users I allow can see it.

### Acceptance criteria

Username
- [ ] The user can change their username. Same rules as signup (#13): unique, same validation.
- [ ] Username is always public (no visibility choice).

Bio
- [ ] The user can set, change and clear a bio (free text, max 160 characters).
- [ ] The user can choose its visibility (Private / Friends only / Public). Default: Friends only.

Friend list
- [ ] The user can choose the visibility of their friend list (Private / Friends only / Public). Default: TBD.

Common
- [ ] A user can only change their own profile info.
- [ ] Saved values and visibilities are kept after restarting the app.

### Tasks

backend
- [ ] Update username, bio and visibilities of the current user
- [ ] Reuse the username validation from #13
- [ ] Tests: update each field, username already used, invalid values, visibility saved, another user's profile cannot be changed

mobile
- [ ] Fill the profile section of Settings (made in the Account settings screen skeleton)
- [ ] Tests: edit fields, change visibility, error messages

dev data
- [ ] Add bio and visibilities to the seed

### Notes

- Depends on the Account settings screen skeleton. Tables come from #6.
- Showing the info on profiles is done in the Profile screen issue.

---

## [Feature / User settings & profile] Music preferences

### Story ID

User#12

### Story

As a logged-in user, I want to set and update my music preferences, so that I can find people with the same music taste.

### Acceptance criteria

- [ ] In Settings, the user can choose one or more genres from the genre list, and change them later.
- [ ] The genre picker has a search field that filters the list while typing. Empty search shows all genres.
- [ ] Only genres from the list are accepted.
- [ ] The user can choose the visibility of their music preferences (Private / Friends only / Public). Default: Public.
- [ ] A user can only change their own music preferences.
- [ ] The saved preferences and visibility are kept after restarting the app.

### Tasks

backend
- [ ] Get the genre list
- [ ] Save the user's genres and their visibility
- [ ] Tests: save, unknown genre rejected, visibility saved, another user's preferences cannot be changed

mobile
- [ ] Fill the Music preferences section of Settings (made in the Account settings screen skeleton)
- [ ] Tests: choose genres, change visibility

dev data
- [ ] Add music preferences to the seed

### Notes

- Depends on the Account settings screen skeleton. Tables come from the DB schema issue (setup epic).
- Showing the preferences on profiles is done in the Profile screen issue.

- Start with a fixed genre list (Pop, Rock, Electronic, Jazz, Classic), replace it when the music source is chosen (Audius or Jamendo, see `docs/MUSIC_RESOURCE.md`): then the app keeps its own list (~20–30 genres), mapped to the music source's genres.

---

## [Feature / User settings & profile] Profile screen

### Goal

One screen shows my profile and other users' profiles, with only the info the viewer is allowed to see.

### Acceptance criteria

Display
- [ ] The same screen is used for my profile and for other users' profiles.
- [ ] Username and avatar (initials when empty) are always shown (both are always public).
- [ ] Bio and Music preferences are shown according to their visibility:
  - Public → every logged-in user
  - Friends only → friends and the user themselves (friend check added in User#14)
  - Private → only the user themselves
- [ ] Friend list (link to the list) is shown according to its visibility, like the fields above. Placeholder until User#14 (the list itself is made there).
- [ ] The user's playlists are shown. On another user's profile, only public ones and private ones I'm invited to (Playlist#7).
- [ ] A hidden field is not shown at all (no empty label).
- [ ] The profile is read-only: editing is done in Settings.

Security
- [ ] The back end sends only the fields the viewer is allowed to see. Hidden fields are never in the API response.
- [ ] Unknown user → "User not found" (404).
- [ ] Not logged in → 401.

### Tasks

backend
- [ ] `GET /users/{id}`: returns the profile, filtered by visibility:
  - viewer = the user → all fields
  - viewer = friend → public + friends-only fields
  - other users → public fields only
  - Friend list visibility is returned too, so the app knows if it can show the link
- [ ] Tests (Go `testing`): self / friend / other user, unknown user (404), not logged in (401)

dev data
- [ ] Add dummy data to the seed (`make seed`, set up in the first migration issue): users with Bio, Music preferences and Friend list set to each visibility, and some friendships

mobile
- [ ] Open my profile (own ID from `GET /me`) and other users' profiles
- [ ] Show: username + avatar with initials, Bio, Music preferences (only the fields returned by the back end)
- [ ] Friend list link: placeholder, shown according to its visibility (the list screen comes in User#14)
- [ ] "Add friend" button on other users' profiles: UI only, no request sent yet (logic in User#14)
- [ ] Tests: own profile, other user's profile with hidden fields

### Notes

- Filtering is done by the back end, never only hidden in the app (a user must not access another user's private data).
- Depends on profile data with visibility (User#11–User#12). User search (User#13) and Friend system (User#14) come after it.
- Until Friend system (User#14) is done, nobody is a friend yet: friends-only fields are shown only to the user themselves. User#14 adds the friend check.


Public
- username (unique, used for search and display)
- avatar

Private/Friends only/Public
- Bio
- Music preferences

---

## [Feature / User settings & profile] User search

### Story ID 

User#13

### Story

As a logged-in user, I want to search other users by username, so that I can see their profile and send them a friend request.

**User flow**
1. Friends screen → search form → type a username
2. Results appear while typing
3. Tap a result → open the profile

### Acceptance criteria

- [ ] Search by username, case-insensitive.
- [ ] Partial match (starts with, or contains).
- [ ] The search starts from a minimum number of characters (TBD, e.g. 2).
- [ ] Results show only public info: username + avatar with initials. No email, no private or friends-only info.
- [ ] The current user is not in the results.
- [ ] The number of results is limited (TBD, e.g. 20).
- [ ] No result → clear "No user found" message.
- [ ] Results include every registered user, whether they are online or not.
- [ ] The person who searches must be logged in (401 otherwise).
- [ ] Filter by music genres. The filter can be used with or without a username.
- [ ] Only preferences the searcher is allowed to see are used: **Public** values, and **Friends only** values when the searcher is a friend. Other users are not found by that filter.

### Tasks

backend
- [ ] `GET /users?search=&genres=` → list of users (ID + username only)
- [ ] Case-insensitive search on `username`, with an index so it stays fast
- [ ] Tests (Go `testing`)
  - Match: exact, partial, different case
  - Results don't include the current user, nor private fields
  - Query too short → error or empty list (TBD)
  - Limit on the number of results
  - Searcher not logged in → 401; offline users are found
  - Filter by genres: public value matched; friends-only value matched by a friend, not by a non-friend; private value never matched (create friendships directly in the DB)

mobile
- [ ] Create the Friends screen with the search form + results list (friend list and requests are added in User#14)
- [ ] Empty state ("No user found") and loading state
- [ ] Tests: search flow, empty state

### Notes

- Depends on the Profile screen (tap a result → open the profile).
- Comes before Friend system (User#14): users find each other with this search, then send a friend request from the profile.
- Endpoint name is a proposal.

---

## [Feature / User settings & profile] Friend system

### Story ID

User#14

### Story

As a logged-in user, I want to send friend requests to other users, accept or decline the requests I receive, and remove friends, so that I can choose who my friends are.

**User flow**
1. A opens B's profile (from User search) → "Add friend" → the button shows "Request sent"
2. B opens the Friends screen → "Received requests" → Accept or Decline
3. Accept → A and B are friends: each sees the other's friends-only fields and the other in their friend list
4. Decline → the request is removed, they are not friends

### Acceptance criteria

Send
- [ ] A user can send a friend request from another user's profile ("Add friend").
- [ ] No request to yourself, no second request while one is pending, no request if already friends.
- [ ] If B already sent a request to A, A's profile view of B shows "Accept request" instead of "Add friend"
- [ ] The button on a profile shows the current state: Add friend / Request sent / Accept request / Remove friend (when already friends).

Answer
- [ ] The Friends screen shows received requests and sent requests.
- [ ] The receiver can accept or decline. Only the receiver can answer.
- [ ] Accept → both users are friends (friendship goes both ways).
- [ ] Decline → the request is removed. The sender can send a new request later.
- [ ] Cancel a sent request: TBD.

Friend list
- [ ] The Friends screen shows my friends (username + avatar with initials). Tap → profile.
- [ ] Another user's friend list is shown according to its visibility (public / friends only / private).

Visibility
- [ ] Friends see each other's friends-only fields in `GET /users/{id}`. Other users don't.

Remove
- [ ] A user can remove a friend.
- [ ] After removing, both users are no longer friends: friends-only fields are hidden again for both.

### Tasks

db
- [ ] Friendships / friend requests tables from the DB schema issue (setup epic)

backend
- [ ] `POST /friends/requests` (body: user ID) → send a request
- [ ] `GET /friends/requests` → received and sent requests
- [ ] `POST /friends/requests/{id}/accept`, `POST /friends/requests/{id}/decline`
- [ ] `GET /users/{id}/friends` → friend list, according to its visibility
- [ ] Endpoint to remove a friend
- [ ] Friend check in `GET /users/{id}`: friends see friends-only fields
- [ ] Friendship state in `GET /users/{id}` (none / request sent / request received / friends), so the app can show the right button
- [ ] Tests (Go `testing`)
  - Send: success, to yourself, duplicate, already friends, unknown user
  - Answer: accept, decline, answer by someone else than the receiver (403)
  - Friend list: visibility public / friends only / private
  - Profile: friend sees friends-only fields, non-friend doesn't
  - Remove: success, not a friend (error), friends-only fields hidden after removing

mobile
- [ ] Add to the Friends screen (created in User search, User#13): my friends, received requests (Accept / Decline), sent requests
- [ ] Make the "Add friend" button on other users' profiles work (button made in the Profile screen issue), with its states
- [ ] Friend list link on profiles opens the list (link made in the Profile screen issue)
- [ ] Remove a friend from the app
- [ ] Tests: send, accept, decline, remove, button states

dev data
- [ ] Add friend requests to the seed (friendships are already there)

### Notes

- Last issue of this epic: depends on the Profile screen and User search (User#13).
- Endpoint names are proposals.
- Later, other features use the friend list (invite friends to a private event or playlist).

