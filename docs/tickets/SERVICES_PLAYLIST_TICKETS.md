## [Feature / Services Playlist] Playlist screens skeleton

### Goal

Playlist screens are ready, so the other issues of this epic only add their parts.

### Tasks

- [ ] Playlists: playlist list with filters, filled by later issues:
  - All (default)
  - Public playlists
  - Private playlists I'm invited to
  - My playlists
- [ ] "Create playlist" button on the Playlists → creation modal (name input) → Go to single playlist screen
- [ ] Single playlist screen, filled by later issues:
  - Track list
  - Track search (music source) to add tracks: shown only to users who can edit
  - Edit actions (move / remove tracks): shown only to users who can edit
  - Play button
  - Settings button (owner only) → Playlist settings screen
- [ ] Playlist settings screen (owner only), filled by later issues:
  - Visibility (public / private)
  - License (everyone / invited only)
  - Invited users (search and invite, list, remove)

### Notes

- Skeleton only: empty lists and buttons, no logic yet (no API calls, no real time). Each later issue adds the logic for its part.
- First issue of this epic: other issues depend on it.
- Default when a playlist is created: visibility public, license public (everyone can edit).

---

## [Feature / Services Playlist] Create a playlist

### Story ID

Playlist#1

### Story

As a logged-in user, I want to create a playlist (public and editable by everyone by default) and add, move and remove its tracks, so that I can build it with others.

### Acceptance criteria

Create
- [ ] A logged-in user can create a playlist with a name.
- [ ] Name: required, max length 100.
- [ ] The creator is the owner of the playlist.
- [ ] A new playlist is public and editable by everyone.
- [ ] After creation, the app opens the new (empty) playlist.

Edit tracks
- [ ] A user can add a track from the track search #37.
- [ ] A user can move a track to another position.
- [ ] A user can remove a track.
- [ ] A track can be in a playlist only once. Adding it again gives a clear message.
- [ ] A playlist has at most 100 tracks. Adding more gives a clear message.
- [ ] Changes by other users are seen after reopening the playlist (real time comes in #46).

### Tasks

backend
- [ ] Create a playlist
- [ ] Add / move / remove a track
- [ ] Tests: create (success, missing / too long name, not logged in), each track action

mobile
- [ ] Creation modal (made in the screens skeleton): name input, create, then open the playlist
- [ ] Track list with add (search), move (e.g. drag and drop), remove
- [ ] Tests: form validation, navigation after success, each track action

### Notes

- Depends on #41.

---

## [Feature / Services Playlist] Visibility management

### Story ID

Playlist#2

### Story

As a playlist owner, I want to make my playlist public or private (only invited users can see it, see Common#3), so that I control who can see it.

### Acceptance criteria

- [ ] Only the owner can change the visibility, from the Playlist settings screen.
- [ ] Public: every logged-in user can see and open the playlist.
- [ ] Private: only the owner and invited users can see and open it.
- [ ] A user who is not allowed gets "not found" (the playlist's existence is not shown).
- [ ] The owner can invite users and remove invitations from the Playlist settings screen (do #40 before if not done yet).
- [ ] When a playlist becomes private, users who are not invited lose access, also if they have it open: TBD how the app reacts.

### Tasks

backend
- [ ] Change visibility (owner only)
- [ ] Access check reused by every playlist action (open, edit, play, WebSocket group)
- [ ] Tests: owner / not owner, public / private, invited / not invited

mobile
- [ ] Visibility and Invited users sections of the Playlist settings screen
- [ ] Tests: change visibility, invite flow

### Notes

- Depends on Create a playlist and Invite users (Common#3).

---

## [Feature / Services Playlist] Find playlists

### Story ID

Playlist#3

### Story

As a logged-in user, I want to see public playlists, my playlists and the private ones I'm invited to, so that I can open them.

### Acceptance criteria

- [ ] The Playlists screen shows the playlist list with 4 filters: all (default: public + invited private + mine), public, invited private, mine.
- [ ] Each item shows at least the name and the owner.
- [ ] Cover: the first track's artwork. No cover upload.
- [ ] Private playlists appear only for the owner and invited users.
- [ ] Tapping a playlist opens it.
- [ ] Empty list → a clear message.
- [ ] Order: newest first by default. The user can sort by oldest first, A–Z, Z–A.
- [ ] Pagination: infinite scroll.

### Tasks

backend
- [ ] List playlists with the 4 filters
- [ ] Tests: each filter, private playlist not shown to other users

mobile
- [ ] Playlist list on the Playlists tab with filters (made in the screens skeleton)
- [ ] Tests: filters, empty list

### Notes

- Depends on #43.

---

## [Feature / Services Playlist] Edition License management

### Story ID

Playlist#4

### Story

As a playlist owner, I want to choose if everyone or only invited users can edit my playlist, so that I control who can change it.

### Acceptance criteria

- [ ] Only the owner can change the license, from the Playlist settings screen.
- [ ] Everyone: every user who can see the playlist can edit it.
- [ ] Invited only: only the owner and invited users can edit it. Others can still see and play it (if they can see it).
- [ ] The owner can always edit.
- [ ] An edit from a user who is not allowed is refused by the back end (403).
- [ ] Users who cannot edit don't see the edit actions and the track search.

### Tasks

db
- [ ] License on `playlists`

backend
- [ ] Change license (owner only)
- [ ] Edit permission check, reused by every edit action
- [ ] Tests: owner / invited / not invited, for each license

mobile
- [ ] License section of the Playlist settings screen
- [ ] Hide edit actions and track search for users who cannot edit
- [ ] Tests: change license, edit actions shown / hidden

### Notes

- Depends on Visibility management (invitations).
- Visibility and license are independent: e.g. a public playlist that only invited users can edit.

---

## [Feature / Services Playlist] Edit in real time + handle "competition"

### Story ID

Playlist#5

### Story

As a playlist editor, I want to see others' changes in real time, and the playlist must stay correct when several people edit the same or different tracks at the same time, so that we can build it together without losing changes.

### Acceptance criteria

Real time
- [ ] Every user who has the playlist open sees the changes of others without reloading.
- [ ] After a network loss, the app gets the current playlist again.
- [ ] A move update includes the user who moved the track. No "who is editing now" indicator (out of scope).

Competition
- [ ] The back end is the only source of truth: changes are applied one after the other.
- [ ] Two users move different tracks at the same time → both moves are kept.
- [ ] Two users move or remove the same track at the same time → the playlist stays correct (no lost or duplicated track), and every user sees the same final order.
- [ ] A change based on an old version of the playlist is refused or adapted, and the app gets the current version. Strategy: TBD, for example: Version number, Row lock + relative moves (changes run one by one)

### Tasks

backend
- [ ] Send each track change (from Playlist#1) to the playlist's WebSocket group
- [ ] Choose the Competition strategy (e.g. version number, row lock + relative moves) and write it in the docs
- [ ] Competition handling on add / move / remove
- [ ] Tests: concurrent moves / removes (same and different tracks), change on an old version

mobile
- [ ] Update the list from WebSocket messages
- [ ] Tests: list updated by a message from another user

### Notes

- Depends on Create a playlist and Edition License management.
- Write the chosen strategy for competition in the docs: we must explain it during the evaluation.

---

## [Feature / Services Playlist] Play a playlist

### Story ID

Playlist#6

### Story

As a logged-in user, I want to play a playlist I can access, track by track in its order, so that I can listen to it.

### Acceptance criteria

- [ ] Every user who can see the playlist can play it.
- [ ] Tracks play one after the other, in the playlist order.
- [ ] If the playlist changes while playing, the next track follows the new order.
- [ ] If the current track is removed by another user: TBD (finish it or skip).
- [ ] Playback is on the user's own device only (each user plays independently).

### Tasks

mobile
- [ ] Play button on the single playlist screen, using the Music player (Common#2)
- [ ] Play the next track when the current one ends
- [ ] Tests: play in order, next track after a change of order

### Notes

- Depends on Music player (Common#2) and Edit in real time.
