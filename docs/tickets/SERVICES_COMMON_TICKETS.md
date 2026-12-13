## [Feature / Services Common] Music source connection

### Story ID

N/A

### Story

N/A (technical). The back end gets music (search, track info, audio) from an external music source.

### Acceptance criteria

- [ ] The music source is chosen (Audius or Jamendo, see `docs/MUSIC_RESOURCE.md`) and written in `docs/TECH_STACK.md`.
- [ ] Only the back end talks to the music source API. The app talks only to our back end.
- [ ] The API key / client ID is read from `.env.dev` / `.env.prod`, never committed.
- [ ] Errors from the music source (down, timeout, rate limit) give a clear error to the app, never a crash.
- [ ] How the app gets the audio: TBD (stream URL from the music source given by our back end, or audio relayed by our back end).

### Tasks

backend
- [ ] Music source client (search, track info, audio URL)
- [ ] Settings in `.env.example`
- [ ] Tests (Go `testing`) with a fake music source (no real network calls in tests): success, source error, timeout

### Notes

- First issue of this epic: Search music and Music player depend on it.
- Check the music source's limits (requests per second / month) and terms of use.
- Be ready to explain during the evaluation why the app is still a "remote control" of the back end.

---

## [Feature / Services Common] Search music

### Story ID

Services Common#1

### Story

As a logged-in user, I want to search tracks from the music source, so that I can suggest them at an event or add them to a playlist.

### Acceptance criteria

- [ ] A logged-in user can search tracks by text (title, artist).
- [ ] Each result shows at least title, artist and artwork.
- [ ] The search goes through our back end, never directly to the music source.
- [ ] No results → a clear message. Music source error → a clear error message.
- [ ] Minimum characters and number of results: TBD.
- [ ] The search can be reused by other screens (suggest a track at an event, add a track to a playlist).

### Tasks

backend
- [ ] Search tracks through the music source client
- [ ] Tests: results, no results, music source error, not logged in (401)

mobile
- [ ] Reusable search field + results list
- [ ] Tests: results, no results, error

### Notes

- Depends on Music source connection.
- Where it is used is done in each service (Track Vote#4, Playlist Editor#2).

---

## [Feature / Services Common] Music player

### Story ID

Services Common#2

### Story

As a logged-in user, I want to play and pause a track and see what is playing (title, artist, artwork), so that I can listen to the music and know what it is.

### Acceptance criteria

- [ ] The user can play and pause a track.
- [ ] The player shows title, artist and artwork of the current track.
- [ ] A mini player at the bottom shows the current track ("Now playing"). Tapping it opens the Music player screen.
- [ ] Only one track plays at a time.
- [ ] The player tells the screen when a track ends, so each service can play the next one (Track Vote#6, Playlist Editor#7).
- [ ] A track that cannot be played → a clear error message.
- [ ] Progress bar / seek, background play: TBD.
- [ ] Player actions (play, pause, error) are logged on the back-end (Tech#4), because they don't call the API.

### Tasks

mobile
- [ ] Choose a playback library and write it in `docs/TECH_STACK.md`
- [ ] Reusable player (play, pause, current track info, end of track)
- [ ] Mini player at the bottom: "Now playing" on the first row, then artwork, title, artist. Tap → Music player screen
- [ ] Send player actions with the action log helper (`POST /logs`, from the logging base issue)
- [ ] Tests: play / pause, end of track, error, action log sent

### Notes

- Depends on Music source connection (audio) and Search music (to get a track to play).
- What plays next is decided by each service, not by the player.

---

## [Feature / Services Common] WebSocket connection

### Story ID

N/A

### Story

N/A (technical). Real-time base for both services: the back end can push updates to the app.

### Acceptance criteria

- [ ] The app connects with its session token. No token, invalid or expired token → refused.
- [ ] When the session ends (logout, expiry), the connection is closed.
- [ ] The back end can send a message to the users of one group (e.g. one event or one playlist).
- [ ] The app joins a group when it opens an event / playlist, and leaves it when it closes it.
- [ ] Joining is refused if the user cannot access the event / playlist (e.g. private and not invited). The access check itself comes from each service.
- [ ] Dead connections are detected and cleaned up.
- [ ] The app reconnects after a network loss.
- [ ] Connections, disconnections and messages from the app are logged, with platform / device / app version (Tech#4).

### Tasks

backend
- [ ] Choose a WebSocket library and write it in `docs/TECH_STACK.md`
- [ ] Connection with session auth, groups, send to a group
- [ ] Read platform / device / app version at connection, add them to every log of this connection
- [ ] Tests: connect with a valid token, refused without / with a bad token, message received by the group only

mobile
- [ ] Connection with the session token and platform / device / app version, reconnect
- [ ] Tests: connect, reconnect

### Notes

- Not used by the other issues of this epic: check it with a test client until the first real-time service issue (Track Vote#6, Playlist Editor#5).
- WSS (secure) is in the HTTPS and WSS setup issue.

---

Not in Common Epic

## [Feature / Services] Invite users

### Story ID

Services Common#3

### Story

As an event / playlist owner, I want to invite users to my event or playlist, so that they can join it.

### Acceptance criteria

- [ ] Only the owner can invite users.
- [ ] The owner chooses users from their friends or with user search.
- [ ] The owner cannot invite themselves or a user already invited.
- [ ] Invited users can find and access the private event / playlist.
- [ ] Users who are not invited cannot access a private event / playlist.
- [ ] Accept / decline an invitation, remove an invitation: TBD.

### Tasks

backend
- [ ] Invitations for events and playlists
- [ ] Tests: invite, owner only, already invited, access with / without invitation

mobile
- [ ] User picker (friends / search) on the event and playlist screens
- [ ] Tests: invite flow, errors

### Notes

- Depends on Track Vote#1 and Playlist Editor#1 (events and playlists exist) and User#13, User#14 (user search, friends).
- Base for invites, reused by Track Vote#3 and Playlist Editor#3 (they come after this issue).

---

## [Feature / Services] Notification badges

### Story ID

Services Common#4

### Story

As a logged-in user, I want a red dot on the Events, Playlists and Friends tabs when I have new invites or friend requests, so that I don't miss them.

### Acceptance criteria

- [ ] Friends tab: red dot while I have received friend requests not answered yet.
- [ ] Events / Playlists tab: red dot while I have invites I haven't opened yet (opening the event / playlist marks the invite as seen).
- [ ] The dots update when the app comes back to the foreground and when the user changes tab.
- [ ] Only my own counts are returned.

### Tasks

backend
- [ ] `GET /me/badges` → `{ "events": n, "playlists": n, "friends": n }`
- [ ] When the invited user opens the event / playlist, set `seen_at` on the invitation in the DB if it is NULL (`event_invitations` / `playlist_invitations`)
- [ ] Tests: each count, seen invite not counted, answered request not counted, not logged in → 401

mobile
- [ ] Red dot on the 3 tabs
- [ ] Call `GET /me/badges` at startup, when the app comes back to the foreground, and on tab change
- [ ] Tests: dot shown / hidden

### Notes

- Depends on Invite users (#40) and Friend system (#31).
- Later (optional): send a WebSocket message to the user when a count changes (user group in #39), so the dots update at once.
- If accept / decline of invites is added in #40, "seen" can be replaced by "not answered yet".
