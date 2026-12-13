## [Feature / Services Track Vote] Music Track Vote screens skeleton

### Goal

Track Vote screens are ready, so the other issues of this epic only add their parts.

### Tasks

- [ ] Events: events list with filters, filled by later issues:
  - All (default)
  - Public events
  - Private events I'm invited to
  - My events
- [ ] Events: "Create event" button → creation modal (name input) → Go to single event screen
- [ ] Single event screen, filled by later issues:
  - Track list (pic, title, artist, vote button with current votes)
  - Track search (music source) to suggest tracks: shown only to users who can vote (license)
  - Event start / end buttons: owner only
  - Settings button (owner only) → Event settings screen
- [ ] Event settings screen (owner only), filled by later issues:
  - Visibility (public / private)
  - License (everyone / invited only / users in a specific place at a specific time)
  - Invited users (search and invite, list, remove)

### Notes

- Skeleton only: empty lists and buttons, no logic yet (no API calls, no real time). Each later issue adds the logic for its part.
- First issue of this epic: other issues depend on it.
- Default when an event is created: visibility public, license everyone.
- No "Now playing" block on the event screen: the mini player (Music player, Common#2) shows it.

---

## [Feature / Services Track Vote] Create an event

### Story ID

Track Vote#1

### Story

As a logged-in user, I want to create an event, so that people at my party can choose the music together.

### Acceptance criteria

- [ ] A logged-in user can create an event with a name.
- [ ] Name: required, max length 100.
- [ ] The creator is the owner of the event.
- [ ] A new event is public and everyone can vote.
- [ ] After creation, the app opens the new (empty) event.
- [ ] An event has a status: not started → live → ended. Only the owner changes it (start / end buttons).
- [ ] Start: the top track starts to play. The music plays only on the owner's device.
- [ ] End: playback stops, nobody can suggest or vote anymore.
- [ ] Ended events in the list (hidden or shown as ended): TBD.

### Tasks

backend
- [ ] Create an event
- [ ] Start / end an event (owner only)
- [ ] Tests: create (success, missing / too long name, not logged in), start / end (owner / not owner), suggest or vote after end refused

mobile
- [ ] Creation modal (made in the screens skeleton): name input, create, then open the event
- [ ] Event start / end buttons (owner only)
- [ ] Tests: form validation, navigation after success, start / end

### Notes

- Depends on Music Track Vote screens skeleton.

---

## [Feature / Services Track Vote] Visibility: public / private

### Story ID

Track Vote#2

### Story

As an event owner, I want to make my event public or private (only invited users can see it, see Common#3), so that I control who can see it.

### Acceptance criteria

- [ ] Only the owner can change the visibility, from the Event settings screen.
- [ ] Public: every logged-in user can see and open the event.
- [ ] Private: only the owner and invited users can see and open it.
- [ ] A user who is not allowed gets "not found" (the event's existence is not shown).
- [ ] The owner can invite users and remove invitations from the Event settings screen (uses Common#3).
- [ ] When an event becomes private, users who are not invited lose access, also if they have it open: TBD how the app reacts.

### Tasks

backend
- [ ] Change visibility (owner only)
- [ ] Access check reused by every event action (open, suggest, vote, WebSocket group)
- [ ] Tests: owner / not owner, public / private, invited / not invited

mobile
- [ ] Visibility and Invited users sections of the Event settings screen
- [ ] Tests: change visibility, invite flow

### Notes

- Depends on Create an event and Invite users (Common#3).

---

## [Feature / Services Track Vote] Find events

### Story ID

Track Vote#3

### Story

As a logged-in user, I want to see public events, my events and the private ones I'm invited to, so that I can join them and vote.

### Acceptance criteria

- [ ] The Events screen shows the event list with 4 filters: all (default: public + invited private + mine), public, invited private, mine.
- [ ] Each item shows at least the name and the owner, and the place and time if the event has the place and time license (Track Vote#8).
- [ ] Private events appear only for the owner and invited users.
- [ ] Tapping an event opens it.
- [ ] Empty list → a clear message.
- [ ] Order: newest first by default. The user can sort by oldest first, A–Z, Z–A.
- [ ] Pagination: infinite scroll.

### Tasks

backend
- [ ] List events with the 4 filters
- [ ] Tests: each filter, private event not shown to other users

mobile
- [ ] Event list on the Events tab with filters (made in the screens skeleton)
- [ ] Tests: filters, empty list

### Notes

- Depends on Visibility: public / private.

---

## [Feature / Services Track Vote] Suggest a track

### Story ID

Track Vote#4

### Story

As a guest, I want to suggest a track, and the same track suggested by several people at the same time must not be duplicated, so that it can be played at the event.

### Acceptance criteria

- [ ] A user who can vote (license) can suggest a track from the track search (Common#1).
- [ ] A suggested track is added to the event's track list with 0 votes.
- [ ] A track can be in the list only once. Suggesting it again gives a clear message.
- [ ] Two users suggest the same track at the same time → it is added only once.
- [ ] A track that was already played can be suggested again (it starts again at 0 votes).
- [ ] The list has at most 50 tracks. Suggesting more gives a clear message.

### Tasks

backend
- [ ] Suggest a track (unique per event, also with concurrent requests)
- [ ] Tests: success, already in the list, concurrent suggestions of the same track, suggest again after played

mobile
- [ ] Track search on the single event screen to suggest a track
- [ ] Tests: suggest, already in the list

### Notes

- Depends on Create an event.

---

## [Feature / Services Track Vote] Vote for a track

### Story ID

Track Vote#5

### Story

As a guest, I want to vote for the next track, and votes must be counted correctly when several people vote at the same time, so that the tracks people like most play earlier and the order is fair.

### Acceptance criteria

- [ ] A user who can vote (license) can vote for a track in the list.
- [ ] One vote per user per track.
- [ ] A vote cannot be removed, and there is no vote down.
- [ ] The currently playing track cannot be voted.
- [ ] Many users vote at the same time → every vote is counted, none lost or counted twice.

### Tasks

backend
- [ ] Vote for a track (one per user per track, counted atomically)
- [ ] Tests: vote, vote twice, concurrent votes on the same and different tracks

mobile
- [ ] Vote button with the current votes on each track
- [ ] Tests: vote, vote twice

### Notes

- Depends on Suggest a track.

---

## [Feature / Services Track Vote] Track order by votes

### Story ID

Track Vote#6

### Story

As a guest, I want to see the track order change with the votes, the top track play when the current one ends, and played tracks removed from the list, so that I know what plays next.

### Acceptance criteria

- [ ] The track list is sorted by votes (most first). Same number of votes → the earliest suggested first.
- [ ] Every user who has the event open sees new tracks, votes and order changes in real time.
- [ ] When the current track ends, the top track plays next.
- [ ] A played track is removed from the list.
- [ ] Empty list when the current track ends → playback pauses, and starts again when a track is suggested.
- [ ] After a network loss, the app gets the current list again.

### Tasks

backend
- [ ] Send each change (suggest, vote, now playing) to the event's WebSocket group
- [ ] Next track: take the top track, remove it from the list
- [ ] Tests: order by votes, tie, next track, played track removed

mobile
- [ ] Update the list and the mini player (Now playing) from WebSocket messages
- [ ] Owner's device: play the next track when the current one ends, using the Music player (Common#2)
- [ ] Tests: list updated by a message from another user, next track

### Notes

- Depends on Vote for a track.

---

## [Feature / Services Track Vote] License: invited users only

### Story ID

Track Vote#7

### Story

As an event owner, I want only invited users to vote, so that only my guests choose the music.

### Acceptance criteria

- [ ] Only the owner can change the license, from the Event settings screen.
- [ ] Everyone: every user who can see the event can suggest and vote.
- [ ] Invited only: only the owner and invited users can suggest and vote. Others can still see the event (if they can see it).
- [ ] A suggestion or vote from a user who is not allowed is refused by the back end (403).
- [ ] Users who cannot vote don't see the vote buttons and the track search.

### Tasks

backend
- [ ] Change license (owner only)
- [ ] Vote permission check, reused by suggest and vote
- [ ] Tests: owner / invited / not invited, for each license

mobile
- [ ] License section of the Event settings screen
- [ ] Hide vote buttons and track search for users who cannot vote
- [ ] Tests: change license, buttons shown / hidden

### Notes

- Depends on Visibility: public / private (invitations).
- Visibility and license are independent: e.g. a public event where only invited users can vote.

---

## [Feature / Services Track Vote] License: place and time

### Story ID

Track Vote#8

### Story

As an event owner, I want only users in a specific place at a specific time to vote, so that only people at the event choose the music.

### Acceptance criteria

- [ ] The owner can choose this license and set a place (location + radius) and a time window.
- [ ] Only users inside the place during the time window can suggest and vote. Others get a clear message.
- [ ] The app asks for location permission only when it is needed. Permission refused → a clear message, the user cannot vote.
- [ ] The back end checks the place and the time, not only the app.

### Tasks

backend
- [ ] Place and time settings on the event
- [ ] Add the place and time check to the vote permission check (Track Vote#7)
- [ ] Tests: inside / outside the place, before / during / after the time window

mobile
- [ ] Place and time inputs in the License section of the Event settings screen (how to choose the place: TBD, e.g. current location or map)
- [ ] Send the device location with suggest and vote
- [ ] Tests: permission refused, outside the place

### Notes

- Depends on License: invited users only.
- The location comes from the device, so it can be faked. Be ready to explain this limit during the evaluation.
