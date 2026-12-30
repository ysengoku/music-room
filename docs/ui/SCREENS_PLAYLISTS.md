# Screens: 4. Playlists – Music Playlist Editor

What each screen is for, where it leads, which components it uses, how it behaves, and how the parts are spaced. The shared components in COMPONENTS.md already exist, so their own look (sizes, colors, states) is not repeated here; only the variant to use and screen-specific values are.

- Tokens and rules: [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)
- Components: [COMPONENTS.md](COMPONENTS.md)
- Images: `img/playlists/`

Screens are either **place** screens (with the GlowBackground) or **task** screens (plain `bg-page`). See Principles, 2 in DESIGN_SYSTEM.md.

Playlist screens follow the Event screens closely. Where a rule is the same as in [SCREENS_EVENTS.md](SCREENS_EVENTS.md), this file says so instead of repeating it.

| Screen | Type |
|---|---|
| [Playlists](#playlists) | place (tab) |
| [New playlist](#new-playlist) | task |
| [Playlist](#playlist) (+ no artwork, view only, invited) | place |
| [Add track](#add-track) | task |
| [Playlist settings](#playlist-settings) | task |
| [Invite users](#invite-users) | task |
| [Player](#player) | place |

## Shared rules

| Topic | Rule |
|---|---|
| Roles | **Owner:** created the playlist; only the owner sees the settings button and can open Playlist settings and Invite users. **Collaborator:** invited and accepted. **Invitee:** invited, not answered yet. **Visitor:** anyone else who can see the playlist (public playlists). |
| Who can edit | Set by the owner: **Everyone** (anyone who can see the playlist) or **Invited only** (owner and collaborators). Editing means adding, removing and reordering tracks. |
| Cover | The playlist's cover is the artwork of its first track. With no artwork (or no tracks), an icon tile is shown instead (`bg-subtle` fill, list icon). The cover changes when the first track changes. |
| Real time | The track list and its order update for everyone without reloading. |
| Tab bar | Playlists is active on every screen in this section except the Player. The red dot on a tab means there are unanswered invitations in that tab. |
| Side padding | `space-4` (16) |

---

## Playlists

<img src="img/playlists/playlists.webp" alt="Playlists" width="300">

**Type:** place (GlowBackground), Playlists tab.

Invitations waiting for an answer, then the list of playlists the user can see.

### Navigation

| Action | Goes to |
|---|---|
| Create | [New playlist](#new-playlist) |
| Playlist row | [Playlist](#playlist) |
| Accept on an invitation | Stays here; the playlist moves into the list |

### Components

LargeTitleHeader (action: Button primary 36 "Create"), SectionHeader, InvitationRow, FilterTabs, SortButton, PlaylistRow (cover tile 48), StatusText ("Loading more…"), TabBar.

### Behavior

- **Invitations** (only when there are any): Accept makes the user a collaborator; × declines and removes the row. The section disappears when empty.
- **Filters:** All (everything the user can see), Public, Mine (owner), Invited (collaborator).
- **Sort:** Recent (newest first) only.
- **Infinite scroll:** more playlists load at the end of the list; "Loading more…" while loading.
- Empty list: a short line and the Create action (wording to confirm).

### Layout

Same as [Events](SCREENS_EVENTS.md#events), with PlaylistRow in place of EventRow.

### Copy

- Playlists · Create · Invitations · {n} · {user} invited you to edit · Accept
- All · Public · Mine · Invited · Recent
- {n} tracks · by {user} · Public / Private · Loading more…

---

## New playlist

<img src="img/playlists/new-playlist.webp" alt="New playlist" width="300">

**Type:** task (no glow), presented as a full-screen modal.

### Navigation

| Action | Goes to |
|---|---|
| Close (×) | Back to [Playlists](#playlists), nothing created |
| Create playlist | The new, empty [Playlist](#playlist), as owner |

### Components

NavBar (left: close, title "New playlist"), TextField, Button primary.

### Behavior

- Only the name is needed. Create playlist stays disabled while the name is empty.
- New playlists are Public, and everyone can edit them (set by the subject). The owner changes these in Playlist settings.

### Layout

Same as [New event](SCREENS_EVENTS.md#new-event).

### Copy

- New playlist · Name · By default, your playlist is public and everyone can edit it. You can change visibility, editing and invites later in the playlist settings. · Create playlist

---

## Playlist

<div valign="top">
  <img src="img/playlists/playlist-with-artwork.webp" alt="Playlist" width="300" valign="top">
  <img src="img/playlists/playlist-no-artwork.webp" alt="Playlist, no artwork" width="300" valign="top">
</div>
<div valign="top">
  <img src="img/playlists/playlist-view-only.webp" alt="Playlist, view only" width="300" valign="top">
  <img src="img/playlists/playlist-invited.webp" alt="Playlist, invited" width="300" valign="top">
</div>

**Type:** place (GlowBackground).

The playlist's tracks in their order. People who can edit add, remove and drag tracks; everyone sees changes as they happen.

### Navigation

| Action | Goes to |
|---|---|
| Back | [Playlists](#playlists) |
| Settings (owner only; shown in playlist.png and playlist-no-artwork.png) | [Playlist settings](#playlist-settings) |
| Add track | [Add track](#add-track) |
| Play | Starts the playlist from the first track; the MiniPlayer shows it |
| MiniPlayer | [Player](#player) |

### Components

IconButton (back, settings), MediaHeader (playlist variant, with Button outline 40 "Play"), SectionHeader, ActivityLine, TrackRow (remove IconButton + drag handle), Button primary ("Add track"), Notice (info), InvitationCard, MiniPlayer, TabBar.

### Behavior

- **Order:** the order the editors set. There is no sorting.
- **Reorder:** drag a row by its handle. The new order is saved when the row is dropped and appears for everyone.
- **Remove:** the trash button removes the track at once (to confirm: ask first with ConfirmDialog, or not).
- **Add track:** opens Add track. New tracks go to the end of the list.
- **Someone else's change:**
  - ActivityLine (this screen only, `features/playlists/ActivityLine.tsx`): arrows icon `icon-size-inline` (14) + "{track} moved by {user} just now", `footnote` `brand-text`. Live region (polite).
  - The moved row is highlighted with `bg-selected` for 3 seconds.
  - If the user is dragging when a change arrives, their drop is applied to the updated list.
- **Header info:** "{n} tracks · {duration}" updates with the list.
- **Settings button:** owner only. Others see no button there.

#### State: no artwork

- When the first track has no artwork, the header shows the icon tile instead of the cover. Everything else is the same.

#### State: view only

- When the user can't edit (a public playlist with Who can edit set to Invited only, and they are not invited), an info Notice under "Tracks" says so.
- Rows have no remove button and no drag handle. There is no "Drag to reorder" caption and no Add track button.
- Play and the MiniPlayer still work.

#### State: invited (not answered yet)

- An InvitationCard sits under the header: Accept makes the user a collaborator and turns on editing; Decline removes the invitation and goes back to Playlists.
- Until they accept, the screen is view only (no Notice; the card explains it).

### Layout

| Part | Component / variant | Spacing |
|---|---|---|
| Top bar | IconButton back (left), IconButton settings (right, owner only), below the safe area | — |
| Header | MediaHeader (playlist): cover 120 left, text right; Play below | `space-2` (8) above; Play `space-4` (16) above |
| InvitationCard (invited) | InvitationCard | `space-5` (20) above, inset `space-4` |
| "Tracks" | SectionHeader with caption "Drag to reorder" (editors only) | `space-5` (20) above |
| Activity / view only | ActivityLine (editors), or Notice info (view only) | 6 px below (Notice: 8) |
| Track list | TrackRow, scrolls | — |
| Add track | Button primary, full width | `space-3` (12) above and below |
| Bottom | MiniPlayer, TabBar | — |

### Copy

- Playlist · {n} tracks · {duration} · by {owner} · Public / Private · Play
- Tracks · Drag to reorder · {track} moved by {user} just now · Add track · Now playing
- View only. You can’t edit this playlist.
- {owner} invited you to edit this playlist. Accept to add and reorder tracks. · Accept · Decline

---

## Add track

<img src="img/playlists/add-track.webp" alt="Add track" width="300">

**Type:** task (no glow).

Search the music source and add a track to the playlist.

### Navigation

| Action | Goes to |
|---|---|
| Back | [Playlist](#playlist) |
| Add | Stays here; the track is added to the end of the playlist |

### Components

NavBar (title "Add track", subtitle "Add to {playlist}"), SearchField, TrackRow (trailing: Button outline 36 "Add" or "In list"), StatusText.

### Behavior

Same as [Add track](SCREENS_EVENTS.md#add-track) for events: results as you type, "In list" for tracks already there, one copy of a track per playlist (enforced by the server), and the user can keep adding.

### Layout

Same as [Add track](SCREENS_EVENTS.md#add-track) for events.

### Copy

- Add track · Add to {playlist} · Search tracks · Add · In list · A track can be in the list only once.

---

## Playlist settings

<img src="img/playlists/playlist-settings.webp" alt="Playlist settings" width="300">

**Type:** task (no glow). Owner only.

### Navigation

| Action | Goes to |
|---|---|
| Back | [Playlist](#playlist) (unsaved changes: ConfirmDialog, as on Settings) |
| Invite users | [Invite users](#invite-users) |
| Save | Saves everything and goes back to [Playlist](#playlist) |

### Components

NavBar (title "Playlist settings", subtitle the playlist name), SettingsSection ×3, TextField, SegmentedControl ×2, LinkRow, Button primary ("Save"), ConfirmDialog.

### Behavior

- **Name:** required.
- **Visibility:** Public (anyone can find and open it) or Private (only invited people see it).
- **Who can edit:** Everyone, or Invited only. The Invite users row shows how many people are invited (pending + collaborators).
- **Save** saves the whole screen at once and is disabled until something changed or while a value is invalid.

### Layout

Same as [Event settings](SCREENS_EVENTS.md#event-settings), with three sections (Name / Visibility / Who can edit) and no Place and time.

### Copy

- Playlist settings · Name · Visibility · Public · Private · Private playlists are visible only to invited users.
- Who can edit · Everyone · Invited only · Invite users · {n} invited · Save

---

## Invite users

<img src="img/playlists/invite-users.webp" alt="Invite users" width="300">

**Type:** task (no glow). Owner only.

### Navigation

| Action | Goes to |
|---|---|
| Back | [Playlist settings](#playlist-settings) |

### Components

Same as [Invite users](SCREENS_EVENTS.md#invite-users) for events, with "Collaborator" in place of "Guest".

### Behavior

- Same as for events. Invitations appear in the invitee's Playlists list and on the Playlist screen.
- Removing a collaborator takes away their editing rights on "Invited only" playlists.

### Layout

Same as [Invite users](SCREENS_EVENTS.md#invite-users) for events.

### Copy

- Invite users · {playlist} · Search users to invite · {n} users match “{text}”
- Invite · Pending · Collaborator · Cancel · Pending · {n} · Collaborators · {n}

---

## Player

<img src="img/playlists/player.webp" alt="Player" width="300">

**Type:** place (GlowBackground), presented as a full-screen modal over the screen it was opened from. No TabBar.

The track that is playing, with its progress. Opened from the MiniPlayer on Event and Playlist screens.

### Navigation

| Action | Goes to |
|---|---|
| Close (caret down) | Back to the screen it was opened from |

### Components

IconButton (close), Artwork (full width, radius 20), ProgressBar (regular), PlayButton 72.

### Behavior

- **Playing from:** the name of the playlist or event the track comes from.
- **Play / Pause:** the only control. There is no skip, previous or seeking.
- **Next:** the track that will play after this one. In a playlist, the next track in the list; in an event, the track with the most votes.
- **Progress:** elapsed and total time; it moves while playing.
- The title, artist and artwork change when the next track starts.

### Layout

| Part | Component / variant | Spacing |
|---|---|---|
| Top bar | IconButton close (left), "Playing from {name}" centered | below the safe area |
| Artwork | Artwork, full content width, square | `space-6` (24) above |
| Title, artist | `title-1`, then `body` `text-secondary` | `space-6` (24) above |
| Progress | ProgressBar regular, times under it | `space-6` (24) above |
| Play / Pause | PlayButton 72, centered | `space-6` (24) above |
| Next | `subheadline` `text-secondary`, track title in `text-primary`, pinned to the bottom | `space-10` (40) below |

Side padding on this screen is 28.

### Copy

- Playing from {name} · {title} · {artist} · {elapsed} · {total} · Next: {title} · {artist}