# Design System

This design system is based on [Radix Colors](https://www.radix-ui.com/colors). Every color is a 12-step Radix scale, and each step has the same job as in Radix (backgrounds, fills, borders, solids, text).

## Principles
 
1. **Dark first.** The theme follows the device (no in-app setting). Dark is designed first; light follows the same rules. Screens sit on `bg-page` ( #0b0610 in dark).
2. **Glow, not boxes.** Headers have no background of their own. Two fading gradients (`glow-violet-*`, `glow-magenta-*`) light the top of the page and melt into it. No colored header bars.   
The glow marks *places*: Welcome, Sign up, Log in, the Event and Playlist screens and their lists, and Profile. *Task* screens that you open from a place to get something done (verify a code, reset a password, choose a username, Settings, track search, invite, event or playlist settings, genre picker, friend search) have no glow, just `bg-page`.
3. **One loud thing per screen.** `gradient-action` goes on the single primary action (Suggest a track, Create, Sign up), the play button and the mini-player art. Other buttons are outline or text.
4. **Brand vs accent.** Violet is the brand (`brand`, `brand-text`): selection, the active tab, links, focus, progress. Magenta is the accent (`accent`, `accent-text`): votes and hot moments such as the voted heart and the Live badge.
5. **Quiet settings.** Visibility pickers, filters and labels use grays (`text-secondary`, `bg-subtle`), never the brand fill.
 
## Color
 
Themes: **Dark** and **Light**, chosen by the device setting (`useColorScheme()`). There is no theme setting in the app. Every color token has both values.
 
Scales (12 steps each, Radix-style): `violet`, `magenta`, `gray` (tinted toward violet), `red`, `green`, `amber`. The violet and magenta dark scales come from the Radix custom palette tool (violet 9 = #7c3aed, magenta 9 = #c620d3); the light scales and the grays are derived from them. Steps: 1–2 backgrounds, 3–5 subtle fills, 6–8 borders, 9 solid, 10 pressed, 11 colored text, 12 high-contrast text.
 
Use the semantic tokens in product code, not the raw steps:
 
| Token | Use |
|---|---|
| `bg-page` | Screen background |
| `bg-surface` | Grouped sections, sheets, tab bar |
| `bg-raised` | Inputs and cards on a surface |
| `bg-subtle` | Missing artwork, avatars, skeletons, segmented-control track |
| `bg-selected` | Selected rows, chips, the active web-sidebar item |
| `bg-danger`, `bg-warning` | Backgrounds of error and warning Notices |
| `text-primary` / `text-secondary` | Main and supporting text |
| `brand` / `brand-text` | Violet solid / violet text and icons |
| `accent` / `accent-text` | Magenta solid / magenta text and icons |
| `text-on-action` | White on the gradient and solid fills |
| `border-control` | Edges of inputs, outline buttons, checkboxes (≥3:1) |
| `border`, `border-subtle` | Decorative dividers and row hairlines |
| `danger`, `danger-text` | Errors, destructive actions, the new-items dot |
| `success-text`, `warning-text` | Met rules, warnings |

Contrast (checked in both themes)
- every text token passes 4.5:1 on `bg-page`, `bg-surface` and `bg-selected`;
- white passes on `brand` (5.7:1), `accent` (4.6:1) and across `gradient-action`. `red-9` with white text is only 3.9:1, so destructive buttons are outlined in `danger-text`, not filled.

Don't:
- put magenta on things that aren't actions or votes;
- fill a header with a solid color;
- use the gradient on more than one button per screen;
- tell states apart by hue alone (always add an icon or a word).

## Gradients
 
All gradients use React Native's `backgroundImage` style on a `View` (iOS, Android, web), with the CSS `linear-gradient()` values from the `gradient` token family. No extra package.

- **Action**: `gradient-action`, top-left to bottom-right.
- **Progress**: `gradient-progress`, left to right.
- **Glow**: two layers, absolutely positioned at the top, height `size-glow` (420px), behind the content. See the GlowBackground component. Put them in the list header so they scroll away; make a native large-title bar transparent.
 
## Typography
 
The OS font everywhere: San Francisco on iOS, Roboto on Android, the system font on the web (`--font-sans`). No font files. Sizes and line heights follow the iOS Dynamic Type text styles at the default size: `large-title` 34, `title-1` 28, `title-2` 22, `title-3` 20, `headline` 17 semibold, `body` 17, `callout` 16, `subheadline` 15, `footnote` 13, `caption` 12. Two project choices differ from iOS: the title styles are bold (iOS uses regular; `title-3` is semibold here), and `label-caps` (12 bold uppercase, for NOW PLAYING and UP NEXT) is our own. Support Dynamic Type: let these scale with the user's setting.

## Space, shape and size
 
- Spacing on a 4px grid: `space-1` 4 … `space-10` 40. Screen side padding `space-4` (16).
- Radius: `radius-sm` 6, `radius-md` 10 (artwork, inputs), `radius-lg` 14 (cards, groups), `radius-xl` 20 (sheets), `radius-pill` (buttons, chips, search).
- Sizes: every control at least `size-hit` (44px); buttons `size-button` (48px); artwork `size-artwork` (48) and `size-artwork-mini` (40).
 
## Iconography
 
Icons come from [Phosphor](https://phosphoricons.com), installed with the package manager (`phosphor-react-native` with `react-native-svg`; no icon files in the repo).
 
- Default weight `regular` (a 1.5px line at 24px, rounded ends). Set it once with `IconContext.Provider`.
- `fill` only for an "on" state: the active tab and the voted heart. Everything else stays `regular`. Don't use `thin`, `light`, `bold` or `duotone`.
- Sizes: `icon-size-md` (24) by default, `icon-size-sm` (22) in the tab bar, `icon-size-xxs` (18) inside buttons, `icon-size-label` (16) next to a label, `icon-size-inline` (14) inside a line of `footnote` text. All sizes: see Icon sizes.
- Color: pass the text color of the context (`text-primary`, `text-secondary`, `brand-text`, `accent-text`). Icons have no colors of their own.
- **No emoji**.
 
## Voice
 
UI copy is English, sentence case, short and direct: “Suggest a track”, “Add genre”, “You can’t vote here.” Use “you/your”. Errors say what happened and what to do next. No exclamation marks on system messages.

### Dates and times

Format them with the helpers in `utils/date.ts`, never by hand, so every screen shows them the same way.

- Day: "Today", "Tomorrow", otherwise "Fri 19 Dec". Add the year when it is not the current year: "Fri, 19 Dec 2027" (the format adds the comma).
- Time: 24-hour, "21:00".
- Day and time: "Today 21:00", "Fri 19 Dec 21:00".
- Range shorter than 24 hours: one day, then both times with an en dash: "Fri 19 Dec 23:00 – 02:00". An end time earlier than the start means the next day.
- Range of 24 hours or more: the day on both sides: "Fri 19 Dec 10:00 – Sun 21 Dec 18:00".
 
## Components
 
Previews and guidelines live under `components/`: Button, GlowBackground, TrackRow, MiniPlayer, TabBar, SegmentedControl, Chip, TextField (with the password checklist). The component guidelines are included below.
 
## Screens
 
The full set of mobile and web wireframes is in the Music Room wireframes canvas (auth, settings, profile, friends, events, playlists, player, web layouts).
 
---
 
# Token reference
 
Themes: `dark` and `light`, following the device. In code, keep these as a theme object and pick one with `useColorScheme()`. Set `"userInterfaceStyle": "automatic"` in app.json.
 
## Semantic colors
 
| Token | Dark | Light | Alias | Usage |
|---|---|---|---|---|
| `bg-page` | `#0b0610` | `#fcfcff` | `gray-1` | Screen background. |
| `bg-surface` | `#1a191d` | `#faf9fe` | `gray-2` | Grouped sections, sheets and the tab bar on the page. |
| `bg-raised` | `#232228` | `#fcfcff` | `gray-3`/`gray-1` | Cards and inputs that sit on bg-surface. |
| `bg-subtle` | `#232228` | `#f0eff8` | `gray-3` | Placeholder fills: missing artwork, avatars, skeletons. |
| `bg-selected` | `#291a4d` | `#f3f0ff` | `violet-3` | Selected rows and the active item in the web sidebar. |
| `bg-segment-selected` | `#3b3943` | `#fcfcff` | `gray-6`/`gray-1` | Selected segment of the SegmentedControl. |
| `bg-danger` | `#3b1219` | `#feebec` | `red-3` | Background of an error Notice. |
| `bg-warning` | `#302008` | `#fff7c2` | `amber-3` | Background of a warning Notice. |
| `border` | `#3b3943` | `#dad8e5` | `gray-6` | Dividers between groups and around cards (decorative, not a control edge). |
| `border-control` | `#6f6c7c` | `#8e8b9d` | `gray-9` | Edges of inputs, outline buttons and unchecked boxes (3:1 against the page). |
| `border-subtle` | `#2a2930` | `#e8e7f1` | `gray-4` | Hairlines between list rows. |
| `text-primary` | `#eeedf3` | `#201f29` | `gray-12` | Titles and body text on bg-page and bg-surface. |
| `text-secondary` | `#b4b2c1` | `#656271` | `gray-11` | Supporting text: artist names, helper text, timestamps, inactive tabs. |
| `text-on-action` | `#ffffff` | `#ffffff` | `white` | Text and icons on the action gradient, brand and accent fills. |
| `brand` | `#7c3aed` | `#7c3aed` | `violet-9` | Brand violet as a solid: the action gradient's first stop, progress, focus rings, the logo mark. |
| `brand-text` | `#bba4ff` | `#6d49be` | `violet-11` | Brand-colored text and icons: links, the active tab, selected filter tab. |
| `accent` | `#c620d3` | `#c620d3` | `magenta-9` | Accent magenta as a solid: the action gradient's second stop, Live badge. |
| `accent-text` | `#fc80ff` | `#9d33a5` | `magenta-11` | Accent-colored text and icons: the voted heart, highlight counts. |
| `focus-ring` | `#7c3aed` | `#7c3aed` | `violet-9` | Keyboard focus ring, 2px outside the control. |
| `danger` | `#e5484d` | `#e5484d` | `red-9` | Error fills and the new-items red dot on tabs. |
| `danger-text` | `#ff9592` | `#ce2c31` | `red-11` | Error messages, destructive outline buttons (Log out), unmet password rules. |
| `success-text` | `#3dd68c` | `#218358` | `green-11` | Success messages and met password rules. |
| `warning-text` | `#ffca16` | `#ab6400` | `amber-11` | Warnings, for example the remaining-time hint. |
 
## Color scales
 
Steps 1–2 backgrounds · 3–5 subtle fills · 6–8 borders · 9 solid · 10 pressed · 11 colored text · 12 high-contrast text.
 
### violet
 
Brand violet scale. 1–2 backgrounds, 3–5 subtle fills, 6–8 borders, 9 solid brand, 10 pressed, 11 brand text, 12 high-contrast text.
 
| Step | Dark | Light |
|---|---|---|
| 1 | `#120e1f` | `#fcfcff` |
| 2 | `#19142a` | `#f9f8ff` |
| 3 | `#291a4d` | `#f3f0ff` |
| 4 | `#361c68` | `#e9e5fe` |
| 5 | `#3f2477` | `#e0dafe` |
| 6 | `#4a2f87` | `#d3caff` |
| 7 | `#5a3d9e` | `#c2b3ff` |
| 8 | `#704cc5` | `#ac94fc` |
| 9 | `#7c3aed` | `#7c3aed` |
| 10 | `#6f26dd` | `#712cdd` |
| 11 | `#bba4ff` | `#6d49be` |
| 12 | `#e3dbff` | `#352261` |
 
### magenta
 
Accent magenta scale. 9 is the solid accent; 11 is accent text and the voted heart.
 
| Step | Dark | Light |
|---|---|---|
| 1 | `#160d17` | `#fffcff` |
| 2 | `#211023` | `#fef6ff` |
| 3 | `#38123b` | `#fee9ff` |
| 4 | `#4b0e50` | `#fddaff` |
| 5 | `#58155e` | `#faccfc` |
| 6 | `#67236c` | `#f3bbf6` |
| 7 | `#7e3284` | `#eaa3ef` |
| 8 | `#a141a9` | `#df82e5` |
| 9 | `#c620d3` | `#c620d3` |
| 10 | `#b700c5` | `#b708c4` |
| 11 | `#fc80ff` | `#9d33a5` |
| 12 | `#fbcffd` | `#580f5e` |
 
### gray
 
Neutral gray, tinted toward violet so it sits in the glow. Dark step 1 is the app base #0b0610.
 
| Step | Dark | Light |
|---|---|---|
| 1 | `#0b0610` | `#fcfcff` |
| 2 | `#1a191d` | `#faf9fe` |
| 3 | `#232228` | `#f0eff8` |
| 4 | `#2a2930` | `#e8e7f1` |
| 5 | `#313038` | `#e1dfeb` |
| 6 | `#3b3943` | `#dad8e5` |
| 7 | `#484752` | `#cfcddc` |
| 8 | `#615f6d` | `#bcb9cc` |
| 9 | `#6f6c7c` | `#8e8b9d` |
| 10 | `#7c7989` | `#848192` |
| 11 | `#b4b2c1` | `#656271` |
| 12 | `#eeedf3` | `#201f29` |
 
### red
 
Error and destructive actions. Text uses step 11; the red dot uses step 9.
 
| Step | Dark | Light |
|---|---|---|
| 1 | `#191111` | `#fffcfc` |
| 2 | `#201314` | `#fff7f7` |
| 3 | `#3b1219` | `#feebec` |
| 4 | `#500f1c` | `#ffdbdc` |
| 5 | `#611623` | `#ffcdce` |
| 6 | `#72232d` | `#fdbdbe` |
| 7 | `#8c333a` | `#f4a9aa` |
| 8 | `#b54548` | `#eb8e90` |
| 9 | `#e5484d` | `#e5484d` |
| 10 | `#ec5d5e` | `#dc3e42` |
| 11 | `#ff9592` | `#ce2c31` |
| 12 | `#ffd1d9` | `#641723` |
 
### green
 
Success (for example, a met password rule). Text uses step 11.
 
| Step | Dark | Light |
|---|---|---|
| 1 | `#0e1512` | `#fbfefc` |
| 2 | `#121b17` | `#f4fbf6` |
| 3 | `#132d21` | `#e6f6eb` |
| 4 | `#113b29` | `#d6f1df` |
| 5 | `#174933` | `#c4e8d1` |
| 6 | `#20573e` | `#adddc0` |
| 7 | `#28684a` | `#8eceaa` |
| 8 | `#2f7c57` | `#5bb98b` |
| 9 | `#30a46c` | `#30a46c` |
| 10 | `#33b074` | `#2b9a66` |
| 11 | `#3dd68c` | `#218358` |
| 12 | `#b1f1cb` | `#193b2d` |
 
### amber
 
Warnings. Text uses step 11; step 9 needs dark text on top.
 
| Step | Dark | Light |
|---|---|---|
| 1 | `#16120c` | `#fefdfb` |
| 2 | `#1d180f` | `#fefbe9` |
| 3 | `#302008` | `#fff7c2` |
| 4 | `#3f2700` | `#ffee9c` |
| 5 | `#4d3000` | `#fbe577` |
| 6 | `#5c3d05` | `#f3d673` |
| 7 | `#714f19` | `#e9c162` |
| 8 | `#8f6424` | `#e2a336` |
| 9 | `#ffc53d` | `#ffc53d` |
| 10 | `#ffd60a` | `#ffba18` |
| 11 | `#ffca16` | `#ab6400` |
| 12 | `#ffe7b3` | `#4f3422` |
 
## Gradients
 
| Token | Value | Usage |
|---|---|---|
| `gradient-action` | `linear-gradient(135deg, #7c3aed 0%, #c620d3 100%)` | The one primary action per screen, the play button and mini-player art. |
| `gradient-progress` | `linear-gradient(90deg, #7c3aed 0%, #c620d3 100%)` | Playback progress fill. |
| `glow-violet-dark` | `linear-gradient(170deg, rgba(124,58,237,0.80) 0%, rgba(124,58,237,0.32) 35%, rgba(124,58,237,0.10) 65%, rgba(124,58,237,0) 100%)` | Dark theme background glow, layer 1 (from top-left). |
| `glow-magenta-dark` | `linear-gradient(200deg, rgba(198,32,211,0.38) 0%, rgba(198,32,211,0.10) 35%, rgba(198,32,211,0) 60%)` | Dark theme background glow, layer 2 (from top-right). |
| `glow-violet-light` | `linear-gradient(170deg, rgba(124,58,237,0.26) 0%, rgba(124,58,237,0.11) 35%, rgba(124,58,237,0.04) 65%, rgba(124,58,237,0) 100%)` | Light theme glow, layer 1. |
| `glow-magenta-light` | `linear-gradient(200deg, rgba(198,32,211,0.16) 0%, rgba(198,32,211,0.05) 35%, rgba(198,32,211,0) 60%)` | Light theme glow, layer 2. |
 
## Typography
 
Font: `-apple-system, BlinkMacSystemFont, "SF Pro Text", Roboto, "Segoe UI", system-ui, sans-serif` (OS font, no files).
 
| Style | Size | Line height | Weight | Letter spacing | Usage |
|---|---|---|---|---|---|
| `large-title` | 34px | 41px | 700 | 0.01em | Top of a tab screen (Events, Playlists). |
| `title-1` | 28px | 34px | 700 |  | Event or playlist name in its header. |
| `title-2` | 22px | 28px | 700 |  | Sheet titles, the user name on Profile. |
| `title-3` | 20px | 25px | 600 |  | Screen titles in the navigation bar. |
| `headline` | 17px | 22px | 600 |  | Track titles, button labels, section titles in Settings. |
| `body` | 17px | 22px | 400 |  | Default text and input values. |
| `callout` | 16px | 21px | 400 |  | Longer helper paragraphs. |
| `subheadline` | 15px | 20px | 400 |  | Artist names, list secondary lines, input labels. |
| `footnote` | 13px | 18px | 400 |  | Helper text, password rules, timestamps. |
| `caption` | 12px | 16px | 500 |  | Tab labels, small metadata. |
| `label-caps` | 12px | 16px | 700 | 0.06em | Uppercase section labels: NOW PLAYING, UP NEXT, EVENT. |

### Font weights

Use these to change only the weight of a text style (for example, "label bold" or "semibold" in COMPONENTS.md).

| Token | Value |
|---|---|
| `font-weight-regular` | 400 |
| `font-weight-medium` | 500 |
| `font-weight-semibold` | 600 |
| `font-weight-bold` | 700 |

## Spacing
 
| Token | Value | Usage |
|---|---|---|
| `space-1` | 4px | Icon to label inside a chip. |
| `space-2` | 8px | Gap between chips and small buttons. |
| `space-3` | 12px | Gap between artwork and text in a row. |
| `space-4` | 16px | Screen side padding; row padding. |
| `space-5` | 20px | Padding inside grouped sections and sheets. |
| `space-6` | 24px | Gap between form fields. |
| `space-8` | 32px | Gap between major sections. |
| `space-10` | 40px | Top and bottom padding of empty states. |
 
## Radius
 
| Token | Value | Usage |
|---|---|---|
| `radius-sm` | 6px | Small thumbnails, checkboxes. |
| `radius-md` | 10px | Artwork in rows, inputs, segmented control items. |
| `radius-lg` | 14px | Cards, grouped sections, the segmented control track. |
| `radius-xl` | 20px | Sheets and dialogs. |
| `radius-pill` | 999px | Buttons, chips, search fields, the play button. |
 
## Sizes
 
| Token | Value | Usage |
|---|---|---|
| `size-chip` | 36px | Height of a Chip and a Tag. |
| `size-hit` | 44px | Minimum touch target for every control. |
| `size-button` | 48px | Height of primary and outline buttons. |
| `size-artwork` | 48px | Track artwork in list rows. |
| `size-artwork-mini` | 40px | Artwork in the mini player. |
| `size-glow` | 420px | Height of the background glow layers. |
| `size-column` | 680px | Max width of the centered column on the web (Auth, Settings, Profile). |
| `size-dialog` | 480px | Max width of a dialog that replaces a sheet at ≥ `breakpoint-md`. |
| `size-player-bar` | 72px | Height of the mini-player bar on the web. |
| `size-sidebar` | 240px | Width of the left sidebar at ≥ `breakpoint-md`. |

## Icon sizes

| Token | Value | Usage |
|---|---|---|
| `icon-size-inline` | 14px | Icons inside a line of `footnote` text: VisibilityLabel, the eye in an info Notice, the arrows in ActivityLine. |
| `icon-size-label` | 16px | Icons next to a label: PasswordChecklist rules, the eye in VisibilityControl, the × in a Chip, the check in StatusText, the type label in MediaHeader. |
| `icon-size-xxs` | 18px | Leading icon in buttons, the mini-player play button, the clear button in search fields. |
| `icon-size-xs` | 20px | Remove and decline buttons in rows, inline messages. |
| `icon-size-sm` | 22px | Tab bar, the search icon in search fields. |
| `icon-size-md` | 24px | Default (`IconContext`), header icon buttons, the vote heart. |
| `icon-size-lg` | 28px | The play button in the full player. |
| `icon-size-xl` | 48px | Placeholder icon on a 120 Artwork tile (about 40% of the tile). |
| `icon-size-xxl` | 120px | Placeholder icon on a 334 Artwork tile (Player without artwork). |

## Opacity

| Token | Value | Usage |
|---|---|---|
| `opacity-hovered` | 0.9 | The primary (gradient) button on web hover. |
| `opacity-pressed` | 0.7 | Any pressable while it is pressed (rows use a `bg-subtle` fill instead). |
| `opacity-disabled` | 0.4 | Disabled controls without a fill, such as IconButton. |

## Shadow
 
| Token | Dark | Light | Usage |
|---|---|---|---|
| `shadow-sheet` | `0 -8px 24px rgba(0,0,0,0.5)` | `0 -8px 24px rgba(32,31,41,0.12)` | Bottom sheets and the web player bar. |
 
---
 
# Components
 
## Button

Pill buttons, 48px tall, label in `headline` (17px semibold).
 
- **Primary**: `gradient-action` fill, `text-on-action` label. Use it for ONE main action per screen (Suggest a track, Create, Sign up). Every other button on the screen is outline or text.
- **Outline**: transparent with a 1.5px `border-control` edge and `text-primary` label (Invite, Change password).
- **Text**: no edge, `brand-text` label, for links such as Forgot password.
- **Destructive**: outline in `danger-text` (Log out, Remove).
- **Disabled**: `bg-subtle` fill with `text-secondary` label. Only where a rule is not met yet (Sign up until the password checklist passes); say why next to it.
 
Minimum touch target `size-hit` (44px). Icons are 18px, `space-1`–`space-2` from the label.
In React Native, draw the primary fill with the `backgroundImage` style, using the `gradient-action` value.
 
## GlowBackground

The soft light at the top of place screens (see Principles, 2). Task screens don't use it.

Build it from two layers with `backgroundImage`, absolutely positioned at the top (height `size-glow`, 420px), placed BEFORE the content so they sit behind it:

| Layer | Dark | Light |
|---|---|---|
| 1, violet, from top-left | `glow-violet-dark` | `glow-violet-light` |
| 2, magenta, from top-right | `glow-magenta-dark` | `glow-magenta-light` |

- Put the glow inside the list header so it scrolls away with the content.
- With a native large-title navigation bar, make the bar transparent so the glow shows under it.
- Text on the glow keeps `text-primary` / `text-secondary`; both pass 4.5:1 at the glow's strongest point.
 
## TrackRow

One track in a list: artwork (`size-artwork`, `radius-md`), title in `headline`, artist in `subheadline` / `text-secondary`, and a right-side slot.
 
Right-side slot by context:
- **Event**: heart vote. Not voted: outline heart in `text-secondary`. Voted: filled heart in `accent-text` and the count in `text-primary`. Can't vote: heart and count in `text-secondary` and the button disabled, with the reason shown above the list.
- **Playlist (editor)**: remove (trash) and drag handle, both `text-secondary`, each a 44px target.
- **Track search**: an outline “Add” button, or “In list” in `text-secondary` when already added.
 
Rows are separated by a `border-subtle` hairline. Missing artwork: `bg-subtle` square with a music icon.
 
## MiniPlayer

Shown at the bottom of Event and Playlist screens (above the tab bar on mobile, a full-width bar on wide web screens). Tapping it opens the Music player.
 
- First row: “Now playing” in `label-caps` / `text-secondary`.
- Second row: artwork (`size-artwork-mini`, `gradient-action` when there is no cover), title (`subheadline`, semibold), artist (`footnote`), progress bar (`gradient-progress` on a `border` track), and the play/pause button (44px disc, `gradient-action`, `text-on-action` icon).
- There is no separate “Now playing” block on the Event or Playlist screen; this is the one place the current track appears.
 
## TabBar

Bottom navigation with four tabs: Events, Playlists, Friends, Profile. Icon 22px over a `caption` label.
 
- Active tab: Phosphor `fill` icon, `brand-text`, bold label. Inactive: `regular` icon, `text-secondary`. The icon changes shape as well as color, so the active tab does not depend on hue alone.
- New items (an invite or a friend request): a 10px `danger` dot on the icon, ringed in `bg-page`. It is the only notification UI; there is no notifications screen. Inactive tabs only. Give the tab an accessible label such as “Playlists, new items”.
- On wide web screens the same tabs become a left sidebar (React Navigation `tabBarPosition: 'left'`, label beside the icon); the active item gets a `bg-selected` fill.
 
## SegmentedControl

Two quiet selectors.
 
- **Segmented control** (iOS style): a `bg-subtle` track, `radius-lg`; the selected item is a raised pill (`bg-segment-selected`, `text-primary`, semibold), the rest `text-secondary`. Used for visibility (Private / Friends only / Public) under each Settings field, labelled “Visible to”, and for Public / Private and license settings.
- **Filter tabs**: text tabs with a 2px `brand` underline on the selected one. Used on the Event and Playlist lists: All / Public / Mine / Invited.
 
Keep both low-key: they are settings, not actions. Each item is at least 36px tall inside a 44px row.
 
## Chip

Selected values shown as removable pills: `bg-selected` fill, `text-primary` label (`subheadline`), an × button (32px, `text-secondary`) to remove.
 
- Music preferences show only the selected genres. “Add genre” (dashed `border-control` pill) opens the Genre picker: an alphabetical checklist with a search field that filters it while typing (empty search shows all genres).
- The same chips show active filters in user search (genres).
 
## TextField

Label above (`subheadline`, semibold), 48px field, `radius-md`, `border-control` edge, `bg-raised` fill, value in `body`.
 
**Password checklist** (Signup, Reset password, Settings > Password) sits right under the new-password field. No strength bar.
- Rules: At least 8 characters · Doesn’t include your username or email · Not easy to guess (zxcvbn score ≥ 3).
- Met: check in `success-text`, text in `text-secondary`. Not met: × in `danger-text`, text `text-primary` semibold.
- Under “Not easy to guess”, while unmet, show zxcvbn’s warning and suggestion in `text-secondary`.
- The submit button stays disabled until every rule is met. The server re-checks with the same rules.
 
Verification codes use ONE field (`inputmode="numeric"`, `autocomplete="one-time-code"`, maxlength 6), not one box per digit.
 
---

## Web

The web build is the same app (React Native Web) with the same tokens and components. Only layout and pointer/keyboard states are added. **Design mobile first**. The web adds to it and does not rewrite it.

**Breakpoints** (read with `useWindowDimensions()`)

| Token | Width | Layout |
|---|---|---|
| — | < 768px | Mobile layout: bottom tab bar, one column. |
| `breakpoint-md` | ≥ 768px | Left sidebar (`size-sidebar`) instead of the tab bar. Sheets become dialogs. |
| `breakpoint-lg` | ≥ 1024px | Event and Playlist lists use the wide layout (see below). |

**Layouts**
- Auth, Settings, Profile: one centered column, max width `size-column` (680px). Empty space on the sides is fine.
- Event and Playlist lists: grid of cards (A) or list + detail side by side (B). Not decided yet. Build each screen from parts (header, track list, mini player) so the detail can sit in a right pane later.
- Mini player: a full-width bar at the bottom, height `size-player-bar` (72px), `bg-surface` with `shadow-sheet`.
- Sheets become centered dialogs ≥ `breakpoint-md`: max width `size-dialog` (480px), `radius-xl`, page dimmed behind.

**Pointer and keyboard states**
- Hover: rows, sidebar items, outline/text/destructive buttons and icon buttons get a `bg-subtle` fill. The primary (gradient) button goes to `opacity-hovered` (0.9). Track it with `onHoverIn` / `onHoverOut` of `Pressable` (the `style` callback only gets `pressed`).
- Cursor: `pointer` on everything you can press.
- Focus: on keyboard focus only (`:focus-visible`), a 2px `focus-ring` outline, 2px outside the control. Never remove it. This applies on mobile too (external keyboards, switch control).
- Keyboard: every control can be reached with Tab in reading order. Enter or Space presses; Escape closes dialogs and menus.

**Text size**
- No Dynamic Type on the web. Layouts must still work at 200% browser zoom: no fixed heights on text containers, let rows grow.

**Not on the web**
- Native large-title bar and swipe-back gesture. Use a plain page title (`large-title`) and a back link instead.

---
 
# Sources
 
What comes from outside, and what was decided or calculated for this project. Checked on 2026-12-14.
 
**Colors**
- Violet and magenta, dark theme, steps 1–12: generated by the team with the Radix Colors custom palette tool from #7c3aed and #c620d3. https://www.radix-ui.com/colors/custom
- Red, green and amber, both themes: Radix Colors scales `red`, `green`, `amber`, used as published in `@radix-ui/colors` 3.0.0 (values checked against the package). https://www.radix-ui.com/colors · https://www.npmjs.com/package/@radix-ui/colors
- Violet and magenta light theme, and the gray scale (both themes): calculated by Claude in OKLCH. The lightness and chroma of each step follow Radix `violet`, `plum` and `mauve` (from `@radix-ui/colors` 3.0.0); the hue is the project's (violet 293°). Gray dark step 1 is the app base #0b0610 chosen in the wireframe review.
- Semantic tokens (`bg-*`, `text-*`, `brand`, `accent`, `border-control`, …) and which scale step each uses: project decisions.
 
**Contrast**
- Text 4.5:1 and large text 3:1: WCAG 2.1, 1.4.3 Contrast (Minimum). https://www.w3.org/TR/WCAG21/#contrast-minimum
- Control edges and icons 3:1: WCAG 2.1, 1.4.11 Non-text Contrast. https://www.w3.org/TR/WCAG21/#non-text-contrast
- Ratios were computed with the WCAG relative-luminance formula for every pairing named in this book, in both themes.
 
**Typography and touch targets**
- Text style sizes and line heights: Apple Human Interface Guidelines, Typography (Dynamic Type, default size). https://developer.apple.com/design/human-interface-guidelines/typography
- Bold titles and `label-caps`: project choices (see Typography).
- 44 × 44 minimum target: Apple design tips, Hit Targets. https://developer.apple.com/design/tips/
 
**Gradients and navigation (implementation)**
- React Native `backgroundImage` style (`linear-gradient()`, iOS, Android, web; stable since it dropped the `experimental_` prefix): https://reactnative.dev/docs/view-style-props
- Tabs as a left sidebar on wide screens (`tabBarPosition`): React Navigation bottom tabs. https://reactnavigation.org/docs/bottom-tab-navigator/
- Gradient colors, alpha stops and directions: project decisions from the color review.
 
**Password rules**
- zxcvbn score 0–4 and its `feedback.warning` / `feedback.suggestions`: https://github.com/dropbox/zxcvbn · https://zxcvbn-ts.github.io/zxcvbn/guide/getting-started/
- Server check with the Go port: https://github.com/trustelem/zxcvbn
- “Score ≥ 3”, the 8-character minimum and the three-item checklist: project decisions.
 
**Icons**
- Icon set, weights (`regular`, `fill`) and `IconContext`: Phosphor. https://phosphoricons.com · https://www.npmjs.com/package/phosphor-react-native (community package for React Native, MIT)
- Regular for everything, fill only for the active tab and the voted heart, and the sizes: project decisions.
 
**Everything else**
- Principles, usage notes, component rules and voice were written by Claude from the decisions made in the Music Room wireframe review. They are not quoted from any outside source.
 