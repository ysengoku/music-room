# Available music providers (API)

## [Audius](https://docs.audius.co/)

- API key gives higher limits (bearer token in backend)
- 10 requests/second, 500,000 requests/month
- Carries artists who upload their own music, so no big-label artists
- Genres: the SDK has a list of 51 known genres ([Genre.ts](https://github.com/AudiusProject/audius-protocol/blob/main/packages/sdk/src/sdk/types/Genre.ts)), but a track's genre can be any string. We can use the list for our genre choices.

## [Jamendo](https://developer.jamendo.com/v3.0)

- Call REST API with `client_id` in the query string.
- Up to 35,000 requests a month for non-commercial apps
- Carries artists who upload their own music, so no big-label artists
- Genres: no fixed list. Genres are free tags (`tags` parameter), the docs only suggest a few (rock, pop, jazz, electronic...). We would need to make our own list.

## Other providers

- [Deezer](https://developers.deezer.com/): New app creation is closed
- [Spotify](https://developer.spotify.com/blog/2026-02-06-update-on-developer-access-and-platform-security): Need a premium account
- [Apple Music](https://developer.apple.com/documentation/applemusicapi): Need Apple Developer Program + Apple Music subscription
- [TIDAL](https://developer.tidal.com/): big-label music, search from back-end is OK. But playback only with TIDAL's own Player SDK (no React Native version), full tracks need the user's TIDAL login, and developers report only 30-second previews for third-party apps.
- [YouTube](https://developers.google.com/youtube/v3): big-label music for free, but visible player only (no background play), back-end cannot relay audio, ads may play, ~100 searches/day
