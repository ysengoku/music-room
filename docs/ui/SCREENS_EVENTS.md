# Screens: 3. Events – Music Track Vote

What each screen is for, where it leads, which components it uses, how it behaves, and how the parts are spaced. The shared components in COMPONENTS.md already exist, so their own look (sizes, colors, states) is not repeated here; only the variant to use and screen-specific values are.

- Tokens and rules: [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)
- Components: [COMPONENTS.md](COMPONENTS.md)
- Images: `img/evets/`

Screens are either **place** screens (with the GlowBackground) or **task** screens (plain `bg-page`). See Principles, 2 in DESIGN_SYSTEM.md.

| Screen | Type |
|---|---|
| [Events](#events) | place (tab) |
| [New event](#new-event) | task |
| [Event](#event) (+ can't vote, invited) | place |
| [Add track](#add-track) | task |
| [Event settings](#event-settings) | task |
| [Invite users](#invite-users) | task |

## Shared rules

| Topic | Rule |
|---|---|
| Roles | **Owner:** created the event; only the owner sees the settings button and can open Event settings and Invite users. **Guest:** invited and accepted. **Invitee:** invited, not answered yet. **Visitor:** anyone else who can see the event (public events). |
| Who can vote | Set by the owner: **Everyone** or **Invited only** (owner and guests). If a place and time are set, a vote also counts only within the radius and the time window. |
| Live | An event is live between its start and end time. Live events show the LiveBadge. |
| People count | Private events show the number of people in the header ("{n} people"): the owner and the guests who accepted. Public events show no count. |
| Real time | The track list, vote counts and order update for everyone without reloading. |
| Tab bar | Events is active on every screen in this section. The red dot on Events means there are unanswered invitations. |
| Side padding | `space-4` (16) |

---

## Events

<img src="img/events/events.webp" alt="Event list" width="300">

**Type:** place (GlowBackground), Events tab.

Invitations waiting for an answer, then the list of events the user can see.

### Navigation

| Action | Goes to |
|---|---|
| Create | [New event](#new-event) |
| Event row | [Event](#event) |
| Accept on an invitation | Stays here; the event moves into the list |

### Components

LargeTitleHeader (action: Button primary 36 "Create"), SectionHeader, InvitationRow, FilterTabs, SortButton, EventRow, StatusText ("Loading more…"), TabBar.

### Behavior

- **Invitations** (only when there are any): Accept makes the user a guest; × declines and removes the row. The section disappears when empty.
- **Filters:** All (everything the user can see), Public, Mine (owner), Invited (guest).
- **Sort:** two options in the SortButton menu; the button shows the current one.
  - Recent (default): newest events first, by creation time.
  - Starting soon: live events first, then upcoming events by start time, soonest first. Events with no place and time come after them, newest first.
- **Ended events** are not shown in the list, whatever the filter or sort.
- **Infinite scroll:** more events load at the end of the list; "Loading more…" while loading.
- Empty list: a short line and the Create action (wording to confirm).

### Layout

| Part | Component / variant | Spacing |
|---|---|---|
| Title + Create | LargeTitleHeader | — |
| Invitations | SectionHeader + InvitationRows, hairline above the first row | `space-3` (12) above |
| Filters + sort | FilterTabs left, SortButton right, one row with a hairline below | `space-2` (8) above |
| List | EventRow | — |
| Loading | StatusText, centered | `space-4` (16) padding |

### Copy

- Events · Create · Invitations · {n} · {user} invited you · {date} · Accept
- All · Public · Mine · Invited · Recent · Starting soon
- by {user} · Public / Private · Loading more…

---

## New event

<img src="img/events/new-event.webp" alt="New event" width="300">

**Type:** task (no glow), presented as a full-screen modal.

### Navigation

| Action | Goes to |
|---|---|
| Close (×) | Back to [Events](#events), nothing created |
| Create event | The new [Event](#event), as owner |

### Components

NavBar (left: close, title "New event"), TextField, Button primary.

### Behavior

- Only the name is needed. Create event stays disabled while the name is empty.
- New events are Public, with place and time off. Who can vote starts as Everyone. The owner changes these in Event settings.

### Layout

| Part | Component / variant | Spacing |
|---|---|---|
| Name | TextField | `space-4` (16) below the NavBar |
| Help text | `subheadline` `text-secondary` | `space-5` (20) |
| Create event | Button primary, full width | `space-5` (20) above |

### Copy

- New event · Name · By default, your event is public. You can change visibility, voting and invites later in the event settings. · Create event

---

## Event

<div valign="top">
  <img src="img/events/event.webp" alt="Event" width="300" valign="top">
  <img src="img/events/event-light.webp" alt="Event" width="300" valign="top">
</div>
<div valign="top">
  <img src="img/events/event-cant-vote.webp" alt="Event can't vote" width="300" valign="top">
  <img src="img/events/event-private.webp" alt="Private event" width="300" valign="top">
  <img src="img/events/event-invited.webp" alt="Invited event" width="300" valign="top">
</div>

**Type:** place (GlowBackground).

The event's track list, sorted by votes. People vote for the tracks they want to hear next and suggest new ones.

### Navigation

| Action | Goes to |
|---|---|
| Back | [Events](#events) |
| Settings (owner only; shown in event.png, event-light.png and event-private.png) | [Event settings](#event-settings) |
| Suggest a track | [Add track](#add-track) |
| MiniPlayer | Player (see Playlists section) |

### Components

IconButton (back, settings), MediaHeader (event), SectionHeader, TrackRow with VoteButton, Button primary ("Suggest a track"), Notice (warning), InvitationCard, MiniPlayer, TabBar.

### Behavior

- **Order:** most votes first. Ties: the track suggested earlier comes first. Order and counts update live; a row moves when its count changes.
- **Voting:** one vote per person per track. Tap the heart to vote, tap again to remove the vote.
- **Suggest a track:** opens Add track. A new track starts with 0 votes.
- **Now playing:** only in the MiniPlayer; there is no separate "now playing" block on this screen.
- **Settings button:** owner only. Others see no button there.
- **People count:** private events only: the owner and the guests who accepted. Pending invitations are not counted. Public events show no count.

#### State: can't vote

- When the user is not allowed to vote (not invited on an "Invited only" event, outside the place, or outside the time window), a warning Notice explains why, above "Up next".
- VoteButtons are disabled and "Suggest a track" is disabled.
- Reason text by case (wording to confirm):
  - Place and time: "You can't vote here. Votes count only within {radius} of the venue, {start} – {end}."
  - Invited only: "You can't vote here. Only invited people can vote."

#### State: invited (not answered yet)

- An InvitationCard sits under the header: Accept makes the user a guest and enables voting; Decline removes the invitation and goes back to Events.
- Until they accept, they can see the event (track list and MiniPlayer) but can't vote or suggest tracks.

### Layout

| Part | Component / variant | Spacing |
|---|---|---|
| Top bar | IconButton back (left), IconButton settings (right, owner only), below the safe area | — |
| Header | MediaHeader (event) | `space-2` (8) above |
| Notice / InvitationCard (states) | Notice warning, or InvitationCard | `space-5` (20) above, inset `space-4` |
| "Up next" | SectionHeader with caption "Sorted by votes" | `space-6` (24) above (`space-4` after a Notice or card) |
| Track list | TrackRow + VoteButton, scrolls | — |
| Suggest a track | Button primary, full width | `space-3` (12) above and below |
| Bottom | MiniPlayer, TabBar | — |

### Copy

- Event · Live · {date} · {start} – {end} · {place} · by {owner} · Public / Private · {n} people (private only)
- Up next · Sorted by votes · Suggest a track · Now playing
- You can't vote here. … (see the states)
- {owner} invited you to this event. Accept to vote and suggest tracks. · Accept · Decline

---

## Add track

<img src="img/events/add-track.webp" alt="Add track" width="300">

**Type:** task (no glow).

Search the music source and suggest a track for the event.

### Navigation

| Action | Goes to |
|---|---|
| Back | [Event](#event) |
| Add | Stays here; the track is added to the event |

### Components

NavBar (title "Add track", subtitle "Suggest to {event}"), SearchField, TrackRow (trailing: Button outline 36 "Add" or "In list"), StatusText.

### Behavior

- Results update as you type (after a short pause).
- Tracks already in the event show "In list" instead of Add.
- A track can be in the list only once. The server enforces this, even if several people add the same track at the same moment; the later request is ignored and the row shows "In list".
- After Add, the row changes to "In list"; the user can keep adding.

### Layout

| Part | Component / variant | Spacing |
|---|---|---|
| SearchField | full width | `space-2` (8) above, `space-3` (12) below |
| Results | TrackRow, hairline above the first row | — |
| Note | `footnote` `text-secondary` | `space-4` (16) padding |

### Copy

- Add track · Suggest to {event} · Search tracks · Add · In list · A track can be in the list only once.

---

## Event settings

<div valign="top">
  <img src="img/events/event-settings.webp" alt="Event settings" width="300" valign="top">
  <img src="img/events/event-settings-off.webp" alt="Event settings" width="300" valign="top">
</div>

**Type:** task (no glow). Owner only. A long, scrolling screen.

### Navigation

| Action | Goes to |
|---|---|
| Back | [Event](#event) (unsaved changes: ConfirmDialog, as on Settings) |
| Invite users | [Invite users](#invite-users) |
| Save | Saves everything and goes back to [Event](#event) |

### Components

NavBar (title "Event settings", subtitle the event name), SettingsSection ×4, TextField, SegmentedControl ×2, LinkRow, Switch, MapPreview, Button outline ("Use my current location"), Slider, DateTimeField ×2, Button primary ("Save"), ConfirmDialog.

### Behavior

- **Name:** required.
- **Visibility:** Public (anyone can find and open it) or Private (only invited people see it).
- **Who can vote:** Everyone, or Invited only. The Invite users row shows how many people are invited (pending + guests).
- **Place and time:** a Switch, "Limit voting to a place and time", off by default.
  - Off: only the switch and the help text "Anyone who can vote can vote from anywhere, at any time." The rest of the form is hidden.
  - On: the help text changes and the form appears: map, "Use my current location" (asks for location permission), radius 50–1000 m in steps of 50, Starts and Ends. Ends must be after Starts.
  - Turning it off keeps the values entered, so turning it back on restores them; only the switch decides whether the limit applies.
- **Save** saves the whole screen at once and is disabled until something changed or while a value is invalid.

### Layout

| Part | Component / variant | Spacing |
|---|---|---|
| Sections | Name / Visibility / Who can vote / Place and time, each a SettingsSection | `space-5` (20) between sections |
| Help texts | `footnote` `text-secondary` | inside the section |
| Place and time switch | Switch row (label `body`), first item of the section, help text under it | `space-3` (12) |
| Radius | label + value ("200 m", `subheadline` `text-secondary`) on one row, Slider below | 8 px |
| Starts, Ends | DateTimeField, stacked | `space-4` (16) |
| Save | Button primary, full width | `space-5` (20) above, `space-10` (40) below |

### Copy

- Event settings · Name · Visibility · Public · Private · Private events are visible only to invited users.
- Who can vote · Everyone · Invited only · Invite users · {n} invited
- Place and time · Limit voting to a place and time · Only people at the place, during the time window, can vote. · Anyone who can vote can vote from anywhere, at any time. · Use my current location · Radius · {n} m · Starts · Ends
- Save

---

## Invite users

<img src="img/events/invite-users.webp" alt="Invite users" width="300" valign="top">

**Type:** task (no glow). Owner only.

### Navigation

| Action | Goes to |
|---|---|
| Back | [Event settings](#event-settings) |

### Components

NavBar (title "Invite users", subtitle the event name), SearchField, StatusText, UserRow (trailing: Button outline 36 "Invite" / "Pending" / "Guest"; text Button "Cancel"; IconButton remove), SectionHeader ×2.

### Behavior

- **Search results:** users matching the username. Trailing shows "Invite", or "Pending" / "Guest" for people already invited.
- **Invite** sends an invitation; the person moves to Pending and gets the invitation in their Events list and on the Event screen.
- **Pending:** "Cancel" withdraws the invitation.
- **Guests:** × removes the guest from the event (they lose voting rights on "Invited only" events).
- Changes apply at once (no Save on this screen).

### Layout

| Part | Component / variant | Spacing |
|---|---|---|
| SearchField | full width | `space-2` (8) above |
| Result count | StatusText | `space-3` (12) above |
| Results | UserRow, hairline above the first row | — |
| Pending, Guests | SectionHeader + UserRows | `space-5` (20) above each section |

### Copy

- Invite users · {event} · Search users to invite · {n} users match “{text}”
- Invite · Pending · Guest · Cancel · Pending · {n} · Guests · {n}