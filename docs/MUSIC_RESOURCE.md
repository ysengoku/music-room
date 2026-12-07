# Available music providers (API)

## [Audius](https://docs.audius.co/)

- API key gives higher limits (bearer token in backend)
- 10 requests/second, 500,000 requests/month
- Carries artists who upload their own music, so no big-label artists

## [Jamendo](https://developer.jamendo.com/v3.0)

- Call REST API with `client_id` in the query string.
- Up to 35,000 requests a month for non-commercial apps
- Carries artists who upload their own music, so no big-label artists

## Other providers

- [Deezer](https://developers.deezer.com/): New app creation is closed
- [Spotify](https://developer.spotify.com/blog/2026-02-06-update-on-developer-access-and-platform-security): Need a premium account
- [Apple Music](https://developer.apple.com/documentation/applemusicapi): Need Apple Developer Program + Apple Music subscription
- [TIDAL](https://developer.tidal.com/): big-label music, search from back-end is OK. But playback only with TIDAL's own Player SDK (no React Native version), full tracks need the user's TIDAL login, and developers report only 30-second previews for third-party apps.
- [YouTube](https://developers.google.com/youtube/v3): big-label music for free, but visible player only (no background play), back-end cannot relay audio, ads may play, ~100 searches/day
