# Components

Reusable components found in the Music Room mockups. Each one is built once and shared by every screen that uses it. Images of every component and state are on the mockup canvas, section "0. Components".

## Build order

1. **Tokens first.** Turn the Token reference in DESIGN_SYSTEM.md into a theme object (dark and light), picked with `useColorScheme()`. Nothing else is started before this exists.
2. Foundations: Screen, Icon, GlowBackground.
3. Basics: Button, IconButton, BackButton, ListRow, Avatar, Artwork, Divider.
4. Navigation: TabBar, NavBar, LargeTitleHeader, SectionHeader.
5. Inputs: TextField, PasswordField, PasswordChecklist, CodeField, SearchField, SegmentedControl, FilterTabs.
6. Composites: MiniPlayer, MediaHeader, Notice, InvitationCard, ConfirmDialog, HorizontalList, settings sections.

Building ListRow before the rows means TrackRow, UserRow, EventRow, PlaylistRow and InvitationRow are all assembled on top of it.

---

## How to build a component

These rules apply to every component below.

**Values**
- Every color, font size, spacing, radius and size comes from the theme. No hex codes or raw numbers in a component, except the few sizes listed in a component's spec that have no token (they are marked "fixed").
- Read colors from the current theme, so the component works in dark and light with no extra code.

**Variants and states**
- One component per purpose. Differences in look are a `variant` or `size` prop (Button primary / outline), and differences in state are props too (`disabled`, `selected`, `error`, `voted`).
- Make a separate component only when the structure is different (TrackRow vs UserRow). Build those on a shared base (ListRow) so spacing and dividers stay the same.
- Every pressable component has these states: default, pressed (`opacity-pressed`, or `bg-subtle` behind rows), disabled, and keyboard focus (2 px `focus-ring` outline, 2 px outside). On the web, add hover (see DESIGN_SYSTEM.md, Web).
- Build every pressable component on `PressableBase` (`src/components/primitives/PressableBase.tsx`). It adds `role="button"`, the cursor, the focus ring (keyboard focus only on the web), and the pressed and hover states. Choose them with `pressedEffect` and `hoveredEffect`: `"opacity"` or `"fill"` (`bg-subtle`). The defaults are pressed `"opacity"` and hover `"fill"`. Rows use `pressedEffect="fill"`; gradient buttons use `hoveredEffect="opacity"`.
- The component itself sets only its own look: shape, size, colors and the disabled look. `PressableBase` sets only the cursor when disabled.

**Layout**
- Components never set their own outer margin. The screen decides the space around them.
- Width: full width of the parent unless the spec says otherwise. Text never has a fixed height; let it wrap or truncate as specified.
- Long text: titles in rows truncate to one line with an ellipsis; secondary lines truncate to one line. Body text wraps.

**Accessibility**
- Hit area at least `size-hit` (44 × 44), even when the visible shape is smaller.
- Set the accessibility role (button, link, header, checkbox, tab) and a label for every icon-only control (for example "Back", "Remove Holocene").
- State goes into the accessibility state (`selected`, `checked`, `disabled`), not only into the color.
- Never tell states apart by color alone; the spec always adds a shape, icon or word.
- Support the user's text size: no fixed heights on text containers.

**Platform**
- Gradients: `backgroundImage` with the values from the `gradient` tokens.
- Icons: Phosphor through `IconContext` (see Icon).
- SVG images (for example generated avatars later): `react-native-svg`.

**Files**
- Put each component in the folder of its category: `src/components/{layout,navigation,buttons,inputs,display,feedback,composites}/`. `primitives/` holds bases for other components (`PressableBase`, `ListRow`, `Tile`); screens don't use them directly, so they are not exported from `index.ts`.
- Export it from `src/components/index.ts`. Screens import from `@/components`; components import each other by relative path (to avoid import cycles).

---

## 1. Foundations

<img src="img/components/foundations.webp" alt="Foundations" width="600">

### Theme
Provides the token values for the current color scheme (dark or light, from the device). Exposes colors, type styles, spacing, radius, sizes, gradients and shadow by token name.

### Screen
Outer frame of every screen.
- Background `bg-page`; safe-area padding top and bottom (no bottom padding inside the tabs: the TabBar has it).
- Prop `glow`: when true, renders GlowBackground behind the content (place screens only; see DESIGN_SYSTEM.md, Principles, 2).
- Scrolling content scrolls under a transparent top area; the glow scrolls away with the content.
  - Prop `scroll`: the whole screen scrolls (ScrollView). The glow and the padding scroll with the content. Taps on buttons reach them while the keyboard is open (`keyboardShouldPersistTaps="handled"`).
  - Prop `list`: the child is a FlatList or SectionList that scrolls by itself. Screen adds no padding. Put ListHeader in `ListHeaderComponent`, and `paddingBottom` from `useScreenPadding` in `contentContainerStyle`. `glow` and `scroll` can't be used with `list`. If the screen has an input, also set `keyboardShouldPersistTaps="handled"` on the list, or the first tap on a button only closes the keyboard.
  - Prop `header`: a fixed top bar such as NavBar. It stays in place while the content scrolls, and takes the top safe-area padding. Works with `scroll` and `list` (ListHeader then adds no top padding).
  - Prop `miniPlayer`: shows the MiniPlayer under the content (Event and Playlist screens). It stays in place while the content scrolls; on mobile it sits right above the TabBar.

### ListHeader
Top of a FlatList or SectionList on a `list` screen. Adds the top safe-area padding, and GlowBackground when `glow` is true, so they scroll away with the list.

### GlowBackground
Two gradient layers at the top of a place screen, height `size-glow` (420), behind the content. Values and directions: DESIGN_SYSTEM.md, GlowBackground. Not pressable, hidden from accessibility.

### Icon
- Phosphor, set once with `IconContext`: weight `regular`, color from the context.
- Sizes: 24 default, 22 in the TabBar, 18 inside buttons, 16 inside small labels.
- Weight `fill` only for an "on" state: the active tab, the voted heart.
- Decorative icons are hidden from accessibility; icon-only controls get a label on the control.

## 2. Navigation

<img src="img/components/navigation.webp" alt="Navigation" width="600">

### TabBar
- Four tabs: Events, Playlists, Friends, Profile. Background `bg-page`, top hairline `border-subtle`, safe area below.
- Tab: icon 22 over a `caption` label, at least 48 tall. Inactive: `regular` icon, `text-secondary`. Active: `fill` icon, `brand-text`, label bold.
- New items: 10 px `danger` dot at the icon's top right, ringed 2 px in `bg-page`; only on inactive tabs. Accessibility label adds ", new items".
- Role `tab`, selected state on the active tab.
- Wide web: becomes a left sidebar (DESIGN_SYSTEM.md, Web).

### NavBar
- Used on task screens. Height 44 below the safe area.
- Left: IconButton back (or close). Right: optional action (IconButton, or a text Button such as "Done"), else an empty 44 px space so the title stays centered.
- Title `title-3`, centered, one line with ellipsis. Optional subtitle `footnote`, `text-secondary`, under the title.
- No background (transparent over the page).

### LargeTitleHeader
- Used on tab screens. Title `large-title`, left-aligned, side padding `space-4`.
- Optional right action: Button primary size 36 (for example "Create" with a plus icon).
- Title has the `header` role.

### SectionHeader
- Label: `label-caps`, `text-secondary`, left padding `space-4`, right padding `space-2` (8; the right element adds its own 8), row at least 44 tall when it has a link.
- Optional right element: a text Button ("See all") in `brand-text` semibold, or a caption in `footnote` `text-secondary`.
- "See all" appears only when there are more items than the section shows.

## 3. Buttons

<img src="img/components/buttons.webp" alt="Buttons" width="600">

### Button
- Pill (`radius-pill`), label `headline` (`subheadline` semibold at size 36). Optional leading icon 18, `space-1`–`space-2` from the label.
- Sizes: 48 (`size-button`, default, full width on forms), 44 (in cards and sheets), 40 (Play on the playlist header; hit area still 44), 36 (in rows and headers; hit area still 44).
- Variants:
  - `primary`: `gradient-action` fill, `text-on-action` label. One per screen.
  - `outline`: transparent, 1.5 px `border-control`, `text-primary` label.
  - `text`: no border, `brand-text` label (links like "Forgot password?", "Add genre").
  - `destructive`: transparent, 1.5 px border and label in `danger-text` (Log out).
- Side padding `space-4` (16) at every size; `space-2` (8) for `text` (no border or fill, so the label lines up with other trailing text).
- Disabled (any variant): `bg-subtle` fill, `text-secondary` label, no border. Explain why next to it when the reason is not obvious.
- Pressed: `opacity-pressed`.

### IconButton
- Round, icon centered. Variants: `header` (44, icon 24, `text-primary`), `row` (44, icon 20, `text-secondary`; remove / decline in rows), `chip` (32 visible with a 44 hit area, icon `icon-size-label` 16, `text-secondary`; the × in a Chip).
- Always has an accessibility label.
- Disabled: `opacity-disabled`.
- Hover (web): `bg-subtle` circle behind the icon.

### BackButton
- IconButton with a caret-left icon and the label "Back". Goes back one screen.
- Used inside NavBar, and alone on screens without a NavBar (event and playlist details, another user's profile).

### PlayButton
- Circle with `gradient-action`, icon in `text-on-action` (filled play / pause glyph).
- Sizes: 44 (MiniPlayer, icon 18), 72 (Player, icon 28).
- Label "Play" or "Pause" by state.

### VoteButton
- Heart icon 24 and the vote count `subheadline` semibold, right-aligned, min width 64, height 48.
- States: not voted (outline heart, `text-secondary`, count `text-secondary`); voted (`fill` heart in `accent-text`, count `text-primary`); disabled (as not voted, not pressable).
- Label "Vote, 12 votes" / "Remove vote, 12 votes"; pressed state in accessibility.

### ResendButton
- Resend link for a verification code: "Resend in m:ss" while it counts down, then "Resend". Text `footnote` semibold, `text-secondary` while counting (disabled), `brand-text` when it can be pressed. Hit area 44 tall (`hitSlop`).
- Optional `message` before it, `footnote` `text-secondary`: "Didn't get it?" on the auth screens, none in Settings. Only the "Resend" part is pressable.
- Takes `availableAt` (a `Date` from the backend) and counts down to it once a second, so the time stays right after the app was in the background. The time is formatted by `formatCountdown` in `utils/date.ts`.
- Calls `onResend`; the screen sends the request and passes the new `availableAt`. The backend also rejects requests that come too early.
- Not a live region: it changes every second.

## 4. Inputs

<img src="img/components/inputs.webp" alt="Inputs" width="600">

### TextField
- Label above (`subheadline` semibold, `text-primary`), `space-1`–`space-2` (6) gap.
- Field: height `size-button` (48), `radius-md`, 1.5 px `border-control`, fill `bg-raised`, value `body` `text-primary`, placeholder `text-secondary`, horizontal padding 14 (fixed).
- Focused: `focus-ring` outline 2 px, 2 px outside the field.
- Error: border `danger-text`; message under the field in `footnote` `danger-text`, linked to the field for screen readers.
- Multiline variant (Bio): same look, 3 lines tall, padding 12 / 14, with a character counter "52/160" under it, right-aligned, `footnote` `text-secondary`.

### PasswordField
- TextField with an IconButton at the right inside the field (eye / eye-slash, `text-secondary`); value padding leaves room for it.
- Hidden by default. Label "Show password" / "Hide password".

### PasswordChecklist
- List under the new-password field, 4 px below it, 6 px between rows.
- Rule row: icon `icon-size-label` (16) + text `footnote`. Met: check in `success-text`, text `text-secondary`. Not met: × in `danger-text`, text `text-primary` semibold. Each row also reads "(done)" / "(not yet)" for screen readers.
- Hint: zxcvbn warning or suggestion in `footnote` `text-secondary`, only under "Not easy to guess", only while it is unmet and the field is not empty.
- Updates as the user types; the list is a polite live region.

### CodeField
- One field for the whole code, not one box per digit. Numeric keyboard, one-time-code autofill, max 6 digits.
- Height 56 (fixed), value `title-2` semibold, letter spacing 0.2em. Otherwise as TextField.

### SearchField
- Pill (`radius-pill`), height `size-hit` (44), fill `bg-raised`, 1.5 px `border-control`.
- Search icon 22 at the left (`text-secondary`); a clear IconButton (× 16) at the right when it has a value.
- Placeholder says what is searched ("Search genres", "Search users by username").

### Switch
- On / off for a whole group of settings (for example "Limit voting to a place and time").
- Row at least 44 tall: label `body` `text-primary` on the left, switch on the right. Tapping the label toggles it too.
- Switch: 51 × 31 pill with a 27 px white knob. On: `brand` track, knob right. Off: `border-control` track (3:1 against the page), knob left.
- Role switch with the checked state; the row label is its label.

### SegmentedControl
- Track `bg-subtle`, `radius-lg`, padding 3. Segments share the width equally, height 36.
- Selected segment: `bg-segment-selected` fill, `text-primary` semibold. Others: `text-secondary`.
- Text `subheadline` (2 segments) or `footnote` (3 segments, so "Friends only" fits).
- Role: radio group; selected state on the selected segment.

### VisibilityControl
- Used only on the Settings screen, so it lives in `features/profile/`, not in `components/`. Placed under the field it controls: [SCREENS_SETTINGS_PROFILE.md, Settings](SCREENS_SETTINGS_PROFILE.md#settings), Layout.
- "Visible to" label with an eye icon `icon-size-label` (16) (`footnote`, `text-secondary`), then a 3-segment SegmentedControl: Private / Friends only / Public.

### FilterTabs
- Text tabs in one row, `space-5` (20) apart, 44 tall, text `subheadline`. No hairline of its own: the row it sits in has one (see [SCREENS_EVENTS.md, Events, Layout](SCREENS_EVENTS.md#layout)).
- Selected: `text-primary` semibold with a 2 px `brand` underline at the bottom of the row. Others: `text-secondary`.
- Role tablist; each tab has role tab with the selected state.

### SortButton
- Current sort ("Recent") in `subheadline` `text-secondary` with a caret 16. Opens a menu of sort options.
- The menu lists the options with a check on the current one; choosing one closes the menu and reloads the list from the top.

### FilterButton
- Pill, height 40 (hit area 44), 1.5 px `border-control`, label `subheadline` semibold with a caret 16.
- Active (a filter is set): border `brand`, fill `bg-selected`, label shows the count ("Genres · 2").

### CheckboxRow
- Row at least 48 tall, padding `space-4`, hairline below. Box 22, `radius-sm`; text `body`.
- Unchecked: 1.5 px `border-control`. Checked: `brand` fill, white check.
- The whole row is the checkbox (role checkbox, checked state).

### Slider, DateTimeField
- Platform controls. Slider uses `brand` as the active color. DateTimeField looks like TextField and opens the platform picker.

## 5. Rows and images

<img src="img/components/rows-and-images.webp" alt="Rows and images" width="600">

### ListRow
- Base of every row. Leading slot, a text block (title + optional subtitle), trailing slot, hairline `border-subtle` below.
- Padding: left `space-4` (16), top and bottom 8, right 8 (trailing controls carry their own 44 hit area). Gap between parts `space-3` (12). Min height 64 with a 48 leading image, 60 with a 40 avatar.
- Title `headline` `text-primary`, one line. Subtitle `subheadline` `text-secondary`, one line.
- The subtitle can also be a component (EventRow, PlaylistRow, InvitationRow); that component styles its own text.
- Optional `highlighted` background `bg-selected` (used for "just moved").
- When the whole row opens something, it is one pressable with a chevron 18 in `text-secondary` as trailing.
- Optional `badge` (LiveBadge) right after the title, `space-2` apart. A long title is cut with "…" first, so the badge stays visible.

### TrackRow
- ListRow with Artwork 48.
- Trailing by context: VoteButton (Event); remove IconButton (trash) + drag handle (Playlist editor); Button outline 36 "Add" or "In list" with a check in `text-secondary` (Add track); nothing (view only).
- Drag handle: not an IconButton. A PressableBase `space-1` after the trash button, with a 44 hit area and `DotsSixVertical` `icon-size-xs` in `text-secondary`; the drag starts when it is pressed (`onPressIn`), and the list moves the row.
- "In list": a check `icon-size-xxs` and the words in `subheadline` `text-secondary`, right padding `space-2`. Not pressable.
- Labels: "Remove {track}", "Reorder {track}", "Add {track}".
- Highlighted while it was just moved by someone else.

### UserRow
- ListRow with Avatar 40.
- Trailing by context: chevron (opens the profile); Button outline 36 "Accept" + IconButton decline; text Button "Cancel"; Button outline 36 "Invite"; status text "Pending" / "Guest" / "Collaborator" in `subheadline` `text-secondary`; IconButton remove.

### EventRow, PlaylistRow
- ListRow with a 48 tile (EventRow: calendar icon tile; PlaylistRow: Artwork of the first track, or the playlist tile).
- EventRow text: name (+ LiveBadge in `badge` when live); "{start} – {end} · {place}" in `subheadline`, with the dates and times from `formatDateTimeRange` ("Today 21:00 – 01:00 · Rooftop, Paris"); "by host · VisibilityLabel" in `footnote`. Start, end and place come together (one switch in Event settings): an event without them has no second line. Both lines go in ListRow's `subtitle`, `space-1` below the name, so the row grows taller than 64.
- PlaylistRow: name, "N tracks · by owner · VisibilityLabel" in `footnote` ("1 track" for one), right under the name.
- Lines below the name are `text-secondary`, one line each. The owner or host name is cut with "…" first so VisibilityLabel stays visible; a long place is cut at the end.
- Trailing chevron; the row opens the event or playlist.

### InvitationRow
- ListRow with a 48 Tile in the `brand` tone: calendar icon for an event, list icon for a playlist.
- Text: name, then in `footnote` `text-secondary`: the date, then "{user} invited you" on the next line (event), or "{user} invited you to edit" (playlist, no date). One line each, `space-1` below the name, so the row grows taller than 64 for an event.
- Trailing: Button outline 36 "Accept" + IconButton decline. Labels "Accept invitation to {name}", "Decline invitation to {name}".

### Artwork
- Square, sizes 40 (`size-artwork-mini`), 48 (`size-artwork`), 120, 334. Radius `radius-md` up to 48, `radius-lg` at 120, `radius-xl` at 334.
- With an image: the image, cover-cropped. Without: `bg-subtle` tile with a music-note icon in `text-secondary`, icon `icon-size-xxs` at 40, `icon-size-xs` at 48, `icon-size-xl` at 120, `icon-size-xxl` at 334. Playlist tile (no artwork): list icon.
- Decorative in rows (hidden from accessibility); labelled on the Player.
- Built on Tile (`primitives/`): the square with the size rules above and a centered icon, in a `tone`: `default` (`bg-subtle` / `text-secondary`), `brand` (`bg-selected` / `brand-text`, InvitationRow) or `action` (`gradient-action` / `text-on-action`, MiniPlayer). Artwork puts its image inside the Tile; EventRow and InvitationRow use the Tile directly.

### Avatar
- Circle, sizes 26, 40, 56, 96.
- With a picture URL (Google): the picture. Without: `bg-selected` circle with the first letter in `brand-text` bold (font about 0.4 × size).
- If the picture fails to load, fall back to initials.
- Decorative (hidden from accessibility): the name is always shown next to it.

### HorizontalList
- Horizontally scrolling row, side padding `space-4`, `space-3` between tiles, no visible scroll bar. Shows at most 10 items. Takes any tile through `data`, `renderItem` and `keyExtractor`.
- FriendTile: Avatar 56, name `footnote` `text-primary` under it (`space-1` gap), width 64, one line. Pressable (opens the profile); hover goes to `opacity-hovered`.
- PlaylistCard: Artwork 120 (playlist tile when there is no image), name `subheadline` semibold `text-primary` (one line), "N tracks" ("1 track" for one) `footnote` `text-secondary`, `space-1` gap, width 120. Pressable (opens the playlist); hover goes to `opacity-hovered`.

## 6. Chips and small labels

<img src="img/components/chips-and-small-labels.webp" alt="Chips and small labels" width="600">

### Chip
- Removable value. Height 36, pill, fill `bg-selected`, label `subheadline` `text-primary`, IconButton × `icon-size-label` (16; 32 visible, 44 hit) at the right in `text-secondary`. Label "Remove {value}".

### Tag
- Read-only value. Height 36, pill, fill `bg-subtle`, label `subheadline` `text-primary`.

### Add genre
- Not a separate component: Button `text` with a plus icon ("Add genre"). The icon is `icon-size-xxs` (18), like every icon in a Button.

### LiveBadge
- Height 20, pill, fill `accent`, a 6 px white dot and "Live" in `caption` bold, `text-on-action`.

### VisibilityLabel
- Globe (Public) or lock (Private) icon `icon-size-inline` (14) with the word (`space-1` gap), `footnote` `text-secondary`. Inline in secondary lines.

## 7. Feedback

<img src="img/components/feedback.webp" alt="Feedback" width="600">

### Notice
- Inline message: icon + text, `space-2` (8) between them. The text wraps under itself, not under the icon.
- `error` and `warning`: `WarningCircle` icon `icon-size-xs` (20), text `subheadline` with a bold lead sentence, then the optional explanation. Padding `space-3` / `space-4` (12 / 16), `radius-md`. `error`: `danger-text` on `bg-danger`. `warning`: `warning-text` on `bg-warning`.
- `info`: no background and no padding, so it lines up with the content around it. Eye icon `icon-size-inline` (14), one sentence in `footnote` `text-secondary`.
- Content by `kind`: `{ kind: "error" | "warning"; lead; explanation? }` or `{ kind: "info"; lead }`.
- Error uses the alert role; warning and info are plain text.

### InvitationCard
- Card `bg-surface`, `radius-lg`, padding `space-4` (16). Text `subheadline`: inviter's name semibold, then what accepting allows.
- Two buttons side by side, size 44, each half the width, `space-4` apart: primary "Accept", outline "Decline".

### ConfirmDialog
- Our own modal, used on iOS, Android and web alike (not the platform alert or `window.confirm()`), so it looks and behaves the same everywhere.
- Built on React Native's `Modal` (transparent, fade animation), which also works on the web.
- Backdrop: full screen, black at 60% opacity. Tapping the backdrop or pressing Escape (web) is the same as the cancel button.
- Card: centered, width 320 on every platform, `bg-surface`, `radius-xl`, padding `space-6` (24), `shadow-sheet`.
- Title `title-3` `text-primary`; message `subheadline` `text-secondary`, `space-3` (12) below it.
- Two buttons side by side, size 44, each half the width, `space-2` (8) between them and `space-4` (16) below the message: cancel as Button outline (left), confirm on the right as Button destructive for destructive actions, otherwise Button primary.
- Keep both labels short (two words at most, like "Keep editing" / "Discard"): longer labels wrap onto two lines.
- Role alertdialog, labelled by the title; screen readers read the message next. Focus moves into the dialog when it opens (web: to the cancel button; iOS and Android screen readers: to the title) and returns to where it was when it closes; focus stays inside while it is open. `Modal` does the focus handling; the backdrop is hidden from focus and screen readers.

### StatusText
- One line in `footnote` `text-secondary`: result count, "Loading more…", empty state.
- Success variant ("Available"): check icon `icon-size-label` (16) + `success-text`.
- Result counts and "Loading more…" are a status live region.
- The "Resend countdown" sample in the image above is not a StatusText: see [ResendButton](#resendbutton).

### ActivityLine
- Used only on the Playlist screen, so it lives in `features/playlists/`, not in `components/`. Spec: [SCREENS_PLAYLISTS.md, Playlist](SCREENS_PLAYLISTS.md#playlist), Behavior.

### Divider
- Hairline: 1 px `border-subtle`.
- With text: two 1 px `border` lines with "or" in `footnote` `text-secondary` between, `space-3` gaps.

## 8. Composites

<img src="img/components/composites.webp" alt="Composites" width="600">

### MediaHeader
- Header of Event and Playlist screens. Transparent; the screen's GlowBackground shows behind it.
- Type label: icon `icon-size-label` (16) + `label-caps` `text-secondary` ("Event" with a calendar icon, "Playlist" with a list icon); LiveBadge next to it when live.
- Name `title-1`. Info line `subheadline` semibold `text-primary` (Event: date · time · place; Playlist: N tracks · duration). Owner line `subheadline` `text-secondary`.
- Playlist variant: Artwork 120 (or the playlist tile) at the left, text at the right; a Button outline "Play" (height 40) below.

### MiniPlayer
- Bar above the TabBar on Event and Playlist; fill `bg-surface`, top hairline `border-subtle`, padding 10 / 16 / 12.
- Row 1: "Now playing" `label-caps` `text-secondary`.
- Row 2: Artwork 40 (`gradient-action` tile when there is no artwork), title `subheadline` semibold, artist `footnote` `text-secondary`, ProgressBar (thin) under the text, PlayButton 44 at the right.
- Tapping the bar (outside the PlayButton) opens the Player.

### ProgressBar
- Track `border`, fill `gradient-progress`, fully rounded. Thin: 3 px (MiniPlayer). Regular: 4 px (Player), with elapsed and total time under it in `footnote` `text-secondary`, tabular numbers.
- Role progressbar with min, max and current value.

### SettingsGroup
- Used only on Settings. Section label `label-caps` `text-secondary` (padding-left 4), then a group on `bg-surface`, `radius-lg`, padding `space-5`, `space-4` between items, hairlines `border-subtle` between sub-items.

### SettingsSection
- Used on Event settings and Playlist settings. Same section label, content directly on the page (no surface), `space-3`–`space-4` between items.

### LinkRow
- Row at least 44 tall: label `body`, value `subheadline` `text-secondary`, chevron 18. Opens another screen.

### MapPreview
- 180 tall, full width, `radius-md`. Shows the event location pin (`accent`) and the radius as a circle (`brand` outline, translucent `brand` fill). Labelled with the place and radius.
