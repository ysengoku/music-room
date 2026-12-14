# Features & user/technical stories

## User

| ID | Feature | Persona | Story |
| -- | ------- | ------- | ----- |
| 1  | Account required on first launch | new user | I want to be asked to create an account when I first open the app, so that I can start using it. |
| 2  | Signup (email/password) | new user | I want to create an account with my email and a password, so that I can use the app. |
| 3  | Email verification | user who signed up with email | I want to verify my email address, so that my account is linked to an email I own. |
| 4  | Login | user | I want to log in with my email and password, so that I can use the app. |
| 5  | Reset password | user who forgot my password | I want to set a new password, so that I can use my account again. |
| 6  | Social signup (Google) | new user | I want to sign up with Google account, so that I don't need a new password. |
| 7  | Social login | user | I want to log in with my Google account, so that I can use the app. |
| 8  | Link social account | logged-in user | I want to connect my Google account to my Music Room one, so that I can also log in with it. |
| 9  | Change email | logged-in user | I want to change my email address and verify the new one, so that my account stays linked to an email I own. |
| 10 | Change password | logged-in user | I want to change my password, so that I can keep my account safe. |
| 11 | Profile: info & visibility | logged-in user | I want to set and update my profile info and choose who can see each item (everyone, friends only, only me), so that only the users I allow can see it. |
| 12 | Profile: music preferences | logged-in user | I want to set and update my music preferences, so that I can find people with the same music taste. |
| 13 | Search users | logged-in user | I want to search other users by username, so that I can see their profile and send them a friend request. |
| 14 | Friends | logged-in user | I want to send friend requests to other users, accept or decline the requests I receive, and remove friends, so that I can choose who my friends are. |

## Services (Choose 2)

### Common (used by every service)

| ID | Feature | Persona | Story |
| -- | ------- | ------- | ----- |
| 1  | Search music | logged-in user | I want to search tracks from the music source, so that I can suggest them at an event or add them to a playlist. |
| 2  | Music player | logged-in user | I want to play and pause a track and see what is playing (title, artist, artwork), so that I can listen to the music and know what it is. |
| 3  | Invite users | event / playlist owner | I want to invite users to my event or playlist, so that they can join it. |
| 4  | Notification badges | logged-in user | I want a red dot on the Events, Playlists and Friends tabs when I have new invites or friend requests, so that I don't miss them. |

### Music Track Vote

| ID | Feature | Persona | Story |
| -- | ------- | ------- | ----- |
| 1  | Create an event | logged-in user | I want to create an event, so that people at my party can choose the music together |
| 2  | Visibility: public / private | event owner | I want to make my event public or private (only invited users can see it, see Common#3), so that I control who can see it |
| 3  | Find events | logged-in user | I want to see public events, my events and the private ones I'm invited to, so that I can join them and vote |
| 4  | Suggest a track + handle "competition" | guest | I want to suggest a track, and the same track suggested by several people at the same time must not be duplicated, so that it can be played at the event |
| 5  | Vote for a track + handle "competition" | guest | I want to vote for the next track, and votes must be counted correctly when several people vote at the same time, so that the tracks people like most play earlier and the order is fair |
| 6  | Track order by votes | guest | I want to see the track order change with the votes, the top track play when the current one ends, and played tracks removed from the list, so that I know what plays next |
| 7  | License: invited users only | event owner | I want only invited users to vote, so that only my guests choose the music |
| 8  | License: place and time | event owner | I want only users in a specific place at a specific time to vote, so that only people at the event choose the music |
### Music Control Delegation

Seems the most complex

| ID | Feature | Persona | Story |
| -- | ------- | ------- | ----- |
| 1  | Give control to friends | logged-in user | I want to give music control to different friends, so that they can control the music |
| 2  | License per device | logged-in user | I want to set a license for each device linked to my account, so that ... |

### Music Playlist Editor

| ID | Feature | Persona | Story |
| -- | ------- | ------- | ----- |
| 1  | Create a playlist | logged-in user | I want to create a playlist (public and editable by everyone by default) and add, move and remove its tracks, so that I can build it with others |
| 2  | Visibility: public / private | playlist owner | I want to make my playlist public or private (only invited users can see it, see Common#3), so that I control who can see it |
| 3  | Find playlists | logged-in user | I want to see public playlists, my playlists and the private ones I'm invited to, so that I can open them |
| 4  | License: everyone / invited only | playlist owner | I want to choose if everyone or only invited users can edit my playlist, so that I control who can change it |
| 5  | Edit in real time + handle "competition" | playlist editor | I want to see others' changes in real time, and the playlist must stay correct when several people edit the same or different tracks at the same time, so that we can build it together without losing changes |
| 6  | Play a playlist | logged-in user | I want to play a playlist I can access, track by track in its order, so that I can listen to it |
| 7  | Playlists on the profile | logged-in user | I want to see a user's playlists on their profile (on another user's profile, only the public ones and the private ones I'm invited to), so that I can find and open their playlists |

## Platform

| ID | Feature | Persona | Story |
| -- | ------- | ------- | ----- |
| 1  | Configurable back-end address | developer | I want to set the back-end address in the app, so that the app can reach the back-end on any network. |

## Bonus (we will choose some?)

| ID | Feature | Persona | Story |
| -- | ------- | ------- | ----- |
| 1  | Multi-platform support | user | I want to use the service in a web browser on any screen size, so that I can use it without the mobile app. |
| 2  | IoT (e.g. iBeacon) | user near a public event | I want to automatically get info about the event (how to get there, kind of music), so that I can join it easily. |
| 3  | Free vs. paid plans | logged-in user | I want to choose and switch between a free plan and a paid plan, so that I can get more features when I need them. |
| 4  | Offline mode & Offline sync | user without mobile network and user back online | I want to use the app offline, so that I can still use some features. I want my offline changes to sync with the back-end, so that nothing is lost.(Beware, sync mechanisms carry their lot of problems!) |

## Technical stories

| ID | Feature | Persona | Story |
| -- | ------- | ------- | ----- |
| 1 | API docs (Swagger) | developer | I want API docs that show methods, inputs and outputs, so that any developer can use the API easily. |
| 2 | Protections | developer | I want to protect the app against attacks (e.g. brute force, session theft) with rate limiting, password hashing, short-lived tokens, HTTPS and input validation, so that users and their data stay safe. |
| 3 | Find other risks and explain | developer | I want to list other risks and explain how we protect against them, so that we know our weak points and can explain them. |
| 4 | Action logs | developer | I want every action in the app to be logged on the back-end with platform, device and app version, so that we can track and debug problems. |
| 5 | Load test + server specs | developer | I want to measure how many users can use the services at the same time and write the server specs, so that we know and can justify the back-end's limits. |
| 6 | Test for each layer | developer | I want specific tests for each layer, so that we find bugs early and can change code safely. |
| 7 | Dependency install (Makefile) | developer | I want a Makefile (or similar) that downloads all dependencies from a fresh clone of the repo, so that anyone can set up the project without committed libraries. |

## Constraint

- API: REST + JSON
- All features can be used from the mobile app
- The app is only a “remote control”
- Show agility, question decisions
