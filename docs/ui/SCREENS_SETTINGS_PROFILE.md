# Screens: 2. Settings & Profile

What each screen is for, where it leads, which components it uses, how it behaves, and how the parts are spaced. The shared components in COMPONENTS.md already exist, so their own look (sizes, colors, states) is not repeated here; only the variant to use and screen-specific values are.

- Tokens and rules: [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)
- Components: [COMPONENTS.md](COMPONENTS.md)
- Images: `img/settings-profile/`, exported from the mockup canvas (Share › Export).

Screens are either **place** screens (with the GlowBackground) or **task** screens (plain `bg-page`). See Principles, 2 in DESIGN_SYSTEM.md.

| Screen | Type |
|---|---|
| [Settings](#settings) | task |
| [Profile](#profile) | place |
| [Profile – other user](#profile--other-user) | place |
| [Friends](#friends) | place (tab) |
| [Find users](#find-users) | task |
| [Music preferences](#music-preferences) | task |

## Shared rules

| Topic | Rule |
|---|---|
| Tab bar | Shown on Profile, Profile – other user, Friends and Find users. Profile is active on Profile; Friends is active on the others. |
| Side padding | `space-4` (16) |
| Visibility | Bio, music preferences and friend list each have a visibility setting (Private / Friends only / Public). Another user's profile shows a part only if its setting allows the viewer to see it; otherwise the part is left out, with no placeholder. |
| Avatar | Google users: the picture from their Google profile URL. Everyone else: initials for now. |
| "See all" | Only when there are more than 10 items. Opens the same screen as the full list (Friends list, Playlists list), showing that user's items. |

---

## Settings

<div valign="top">
  <img src="img/settings-profile/settings.webp" alt="Settings" width="300" valign="top">
  <img src="img/settings-profile/settings-discard-changes.webp" alt="Settings, discard changes" width="300" valign="top">
</div>


**Type:** task (no glow). A long, scrolling screen.

Change the account (email, password, Google link) and the profile (username, bio, music preferences, visibility).

### Navigation

| Action | Goes to |
|---|---|
| Back | [Profile](#profile) |
| Add genre | [Music preferences](#music-preferences) |
| Log out | [Welcome](SCREENS_AUTH.md#welcome), signed out |

### Components

NavBar (title "Settings"), SettingsGroup ×4, ConfirmDialog, TextField, CodeField, PasswordField, PasswordChecklist, TextField (multiline, Bio), VisibilityControl ×3, Chip, Button (outline, text, destructive, disabled), StatusText (resend countdown).

### Behavior

- **Email**
  - "Send code" sends a code to the new address. The new address is then "pending" and shown with the code entry under it, in the same group (no nested card).
  - Verify with the code. Until then the current email stays in use.
  - Entering another new email replaces the pending one.
  - Resend works as on [Check your email](SCREENS_AUTH.md#check-your-email).
- **Password**
  - Needs the current password. The new password uses the same checklist and rules as [Sign up](SCREENS_AUTH.md#sign-up).
  - "Change password" stays disabled until all rules are met.
- **Google account**
  - Not linked: "Link" starts Google sign-in and links the account.
  - Linked: shows the Google email and "Unlink". Unlink is not available if the account has no email and password (it would lock the user out).
  - Unlinking clears the avatar picture (back to initials).
- **Profile**
  - Username: must be unique; checked like on [Choose a username](SCREENS_AUTH.md#choose-a-username).
  - Bio: free text, max 160 characters, with a counter. Visibility default: Friends only.
  - Music preferences: the selected genres as Chips (× removes one). "Add genre" opens Music preferences. Visibility default: Public.
  - Friend list: only a visibility setting. Default: Friends only.
  - **Save profile** saves the whole Profile section at once (username, bio, music preferences, the three visibility settings). Disabled until something in the section changed. Leaving the screen with unsaved changes opens a ConfirmDialog (see image `settings-discard.png`): Keep editing stays on Settings; Discard drops the changes and leaves.
- **Other sections save on their own:** email with Send code / Verify, password with Change password, Google with Link / Unlink.
- **Log out:** signs out on this device and goes to Welcome.

### Layout

| Part | Component / variant | Spacing |
|---|---|---|
| Section labels (Email, Password, Google account, Profile) | SettingsGroup label | `space-3` (12) above each group, `space-6` (24) between groups |
| Inside a group | — | `space-4` (16) between items |
| Current email line | `subheadline` `text-secondary`, email in `text-primary` semibold | — |
| New email + Send code | TextField + Button outline 44 in one row | `space-2` (8) between |
| Pending block | hairline above, then text, CodeField, Verify (Button outline 44) + resend (StatusText) in one row, note `footnote` `text-secondary` | `space-3` (12) between parts |
| Change password | Button, full width (disabled until valid) | — |
| Google row | "G" mark 32, status `body` + help `footnote` `text-secondary`, Button outline 44 "Link" | `space-3` (12) |
| Profile items | Username / Bio + VisibilityControl / Music preferences + VisibilityControl / Friend list + VisibilityControl, with hairlines between | `space-5` (20) between items, 10 px between a field and its VisibilityControl |
| Save profile | Button outline, full width (disabled state until something changed), last item of the Profile group, hairline above | `space-5` (20) above |
| Log out | Button destructive, full width | `space-5` (20) above, `space-10` (40) below |

### Copy

- Settings
- Email · Current: {email} · New email · name@mail.com · Send code
- You have a pending email: {email}. Enter the code we sent to verify it.
- Verification code · 6-digit code · Verify · Resend in {m:ss} · Entering another email replaces this one.
- Password · Current password · New password · Change password
- Google account · Not linked · Link to also log in with Google. · Link
- Profile · Username · Bio · {n}/160 · Visible to · Private · Friends only · Public
- Music preferences · Add genre · Friend list · Save profile
- Discard changes? · You have unsaved changes to your profile. · Keep editing · Discard
- Log out

---

## Profile

<img src="img/settings-profile/profile.webp" alt="Profile" width="300">

**Type:** place (GlowBackground), Profile tab.

The signed-in user's own profile, as others see it (with everything they set to visible).

### Navigation

| Action | Goes to |
|---|---|
| Settings (top right) | [Settings](#settings) |
| Friend tile | [Profile – other user](#profile--other-user) |
| Friends "See all" | [Friends](#friends) |
| Playlist card | The playlist (see Playlists section) |
| Playlists "See all" | The Playlists list, showing this user's playlists |

### Components

IconButton (settings), Avatar 96, Tag, SectionHeader ×3, HorizontalList (FriendTile, PlaylistCard), TabBar.

### Behavior

- Shows the user's own data in full; the visibility settings only affect what others see.
- Empty states: no music preferences, no friends or no playlists hide that section's row and show a short line instead (wording to confirm).

### Layout

| Part | Component / variant | Spacing |
|---|---|---|
| Top | Safe area, IconButton settings at the right | — |
| Avatar | Avatar 96 with a 4 px `bg-page` ring and a 1.5 px violet-7 outer ring | centered |
| Name | `title-2` | `space-2` (8) above |
| Bio | `subheadline` `text-secondary`, centered, max width 300 | 6 px above |
| Sections | Music preferences (Tags, wrapping), Friends (HorizontalList), Playlists (HorizontalList) | `space-5` (20) between sections |

### Copy

- Music preferences · Friends · {n} · Playlists · {n} · See all · {n} tracks

---

## Profile – other user

<img src="img/settings-profile/profile-other-user.webp" alt="Profile – other user" width="300">

**Type:** place (GlowBackground). Opened from a friend, a search result or a list.

### Navigation

| Action | Goes to |
|---|---|
| Back | Where it was opened from |
| Add friend | Sends a friend request; the button changes to "Request sent" (to confirm) |
| Friend tile / "See all" / playlist | As on [Profile](#profile) |

### Components

IconButton (back), Avatar 96, Button primary 44 ("Add friend"), Tag, SectionHeader, HorizontalList, TabBar (Friends active).

### Behavior

- Same layout as Profile, with Back instead of Settings and an action button under the bio.
- Action button by relationship: not friends → "Add friend" (primary); request sent → "Request sent" (disabled) or Cancel; request received → Accept / Decline; already friends → no button, or "Friends" (to confirm).
- Bio, music preferences and friend list appear only if their visibility allows this viewer. Playlists: only public ones or ones the viewer is invited to.

### Layout

Same as [Profile](#profile), plus:

| Part | Component / variant | Spacing |
|---|---|---|
| Add friend | Button primary, size 44, auto width, user-plus icon | 6 px above |

### Copy

- Add friend · Music preferences · Friends · {n} · Playlists · {n} · See all

---

## Friends

<img src="img/settings-profile/friends.webp" alt="Friends" width="300">

**Type:** place (GlowBackground), Friends tab.

Friend requests and the friend list.

### Navigation

| Action | Goes to |
|---|---|
| Find users | [Find users](#find-users) |
| Friend row | [Profile – other user](#profile--other-user) |

### Components

LargeTitleHeader (no action), a search entry styled like SearchField (it is a button, not an input), SectionHeader ×3, UserRow (Accept + decline / Cancel / chevron), TabBar.

### Behavior

- **Requests:** Accept adds the friend (row moves to Friends). × declines (row disappears). Sections with no items are hidden.
- **Sent:** Cancel withdraws the request.
- **Friends:** sorted by name (to confirm). Tapping a row opens the profile.
- The red dot on the Friends tab means there are unanswered requests.

### Layout

| Part | Component / variant | Spacing |
|---|---|---|
| Title | LargeTitleHeader | — |
| Find users entry | pill, 44 tall, search icon + "Find users" in `text-secondary` | `space-3` (12) above |
| Sections | SectionHeader + UserRows | `space-5` (20) above each section |

Rows show the username only (no city).

### Copy

- Friends · Find users · Requests · {n} · Accept · Sent · {n} · Request sent · Cancel · Friends · {n}

---

## Find users

<img src="img/settings-profile/find-users.webp" alt="Find users" width="300">

**Type:** task (no glow).

Search users by username and filter by music genres.

### Navigation

| Action | Goes to |
|---|---|
| Back | [Friends](#friends) |
| Genres | Genre filter (same list as [Music preferences](#music-preferences), selection used as a filter) |
| Result row | [Profile – other user](#profile--other-user) |

### Components

NavBar (title "Find users"), SearchField, FilterButton ("Genres"), StatusText (result count), UserRow (chevron), TabBar (Friends active).

### Behavior

- Results update as you type (after a short pause). Search matches usernames.
- Genres filter: shows users who have at least one of the chosen genres in their visible music preferences. Active filter shows the count ("Genres · 2").
- No city filter.
- Empty query and no filter: shows nothing but a short hint (wording to confirm). No results: "No users found" (to confirm).

### Layout

| Part | Component / variant | Spacing |
|---|---|---|
| SearchField | full width | 4 px below the NavBar |
| FilterButton | left-aligned | `space-2` (8) below the SearchField |
| Result count | StatusText | `space-4` (16) above |
| Results | UserRow with chevron, hairline above the first row | — |

Rows show the username only (no city).

### Copy

- Find users · Search users by username · Genres · Genres · {n} · {n} results

---

## Music preferences

<div valign="top">
  <img src="img/settings-profile/music-preferences-all.webp" alt="Music preferences, all" width="300" valign="top">
  <img src="img/settings-profile/music-preferences-filtered.webp" alt="Music preferences, filtered" width="300" valign="top">
</div>

**Type:** task (no glow).

Choose the genres for the profile. The list comes from the music source (44 genres).

### Navigation

| Action | Goes to |
|---|---|
| Back or Done | [Settings](#settings), with the selection saved |

### Components

NavBar (title "Music preferences", right: Button text "Done"), StatusText, Button text ("Clear all"), Chip, SearchField, CheckboxRow.

### Behavior

- **Selected:** "{n} selected" and the chosen genres as Chips at the top. × on a Chip unchecks that genre. "Clear all" unchecks everything.
- **Search:** the SearchField filters the list as you type (case-insensitive, matches anywhere in the name).
  - Empty: the full alphabetical list with letter headings, and "{n} genres from the music source".
  - With text: only matching genres, no letter headings, and "{n} genres match “{text}”" (one: "1 genre matches").
  - No match: "No genres match “{text}”".
- Checking or unchecking a row updates the Chips and the count at once.
- The selection is saved when leaving the screen (Back or Done).

### Layout

| Part | Component / variant | Spacing |
|---|---|---|
| Selection area | "{n} selected" `subheadline` semibold + "Clear all" on one row; Chips (wrapping) | 10 px between, hairline `border-subtle` below the area |
| SearchField | full width | `space-3` (12) above, 4 px below |
| Status line | StatusText | 8 px above |
| Letter headings | `label-caps` `text-secondary` | `space-4` (16) above, 4 px below |
| Rows | CheckboxRow | — |

### Copy

- Music preferences · Done · {n} selected · Clear all · Search genres
- {n} genres from the music source · {n} genres match “{text}” · 1 genre matches “{text}” · No genres match “{text}”
