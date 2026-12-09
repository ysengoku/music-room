# Tech stack

| Layer        | Options | Decisions |
| ------------ | -------- | -------- |
| Mobile       | React Native/Expo, Flutter | React Native/Expo (TS) |
| Backend | Go (net/http, Gin, Echo, Chi), Node.js + TypeScript (Express, Fastify, NestJS, Hono) | Golang + Chi |
| Database     | PostgreSQL | PostgreSQL |
| Reverse proxy | nginx, Caddy, none | Start with nothing, add Caddy if needed|
| Auth         | JWT, sessions | Sessions |
| Social login | [Google SDK or Sign in with Google](https://developer.android.com/identity/sign-in/credential-manager-siwg-implementation), [Facebook SDK](https://developers.facebook.com/docs/android) or [Facebook Login](https://developers.facebook.com/documentation/facebook-login) | [Google SDK or Sign in with Google](https://developer.android.com/identity/sign-in/credential-manager-siwg-implementation) |
| API     | REST + JSON, Swagger(Doc) | REST + JSON and Swagger |
| Real-time    | WebSocket | WebSocket |
| Music source | Audius, Jamendo (see [MUSIC_RESOURCE.md](MUSIC_RESOURCE.md)) | **TODO** |
| Logging | Go: log/slog, zap, zerolog / Node.js: pino, winston. Store in files, PostgreSQL, or a log tool | slog |
| Load-testing tool | AB, Siege, Gatling, Tsung, JMeter (Only Gatling, Tsung and JMeter can test WebSockets.) | k6? |
| Tests        |   | Native golang testing lib,  Jest + jest-expo |
| Linting      |   | golangci-lint |
| CI           | GitHub Actions | linting + testing |
