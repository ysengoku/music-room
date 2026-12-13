# Music Room

<!-- Add image or use below -->
<!-- <img src="https://capsule-render.vercel.app/api?type=venom&height=300&color=0:61baf8,100:256082&text={{PROJECT_NAME}}&fontColor=ae3855&animation=fadeIn&textBg=false&stroke=e995a4&strokeWidth=1&desc=Short%20description&descSize=18&descAlignY=66" width="100%" /> -->
<img src="" width="100%" />

<div align="center">
  <!-- <img src="https://img.shields.io/badge/validated-125/100-brightgreen?style=for-the-badge&logo=cachet" /> -->
  <br />
  <em>  
    This project was created as part of the 42 curriculum by <a href="https://github.com/ysengoku">yusengok</a>.
  </em> 
  <br /><br /><br />
  <img src="https://img.shields.io/github/commit-activity/t/ysengoku/music-room?style=flat-square&color=9D9E0A" />
  <img src="https://img.shields.io/github/created-at/ysengoku/music-room?style=flat-square&color=9D9E0A" />
  <img src="https://img.shields.io/github/issues/ysengoku/music-room?style=flat-square&color=9D9E0A" />
</div>

## Table of Contents

<details>
<summary>Click to Show / Hide</summary>

- [About](#about)
- [Objectives](#objectives)
- [Features](#features)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Technical Restrictions](#technical-restrictions)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Usage](#usage)
- [Development](#development)
  - [Workflow](#workflow)
  - [Linting & Formatting](#linting--formatting)
  - [Testing](#testing)
- [Notes](#notes)
- [Resources](#resources)
- [AI Usage](#ai-usage)
- [Authors](#authors)
- [License](#license)

</details>

## About

Music Room is a mobile app for listening to music together.
People at a party can vote for the next track, and friends can build playlists together in real time.

## Objectives

- Build a complete mobile product: a mobile app, a back-end and an API between them
- Handle real-time collaboration and concurrent actions (many users voting or editing at the same time)
- Protect users and their data, and measure how many users the back-end can handle
- Work as a team with agile methods, tests and CI (see [CONTRIBUTING.md](CONTRIBUTING.md))

## Features

**User**
- Sign up and log in with email/password or Google
- Email verification and password reset
- Link a Google account to an existing account
- Profile with visibility per item (public, friends only, private) and music preferences
- Search users by username, city or music genres
- Send, accept or decline friend requests, and remove friends

**Music Track Vote**: live music queue with votes
- Create an event, suggest tracks and vote for the next one
- The most voted tracks play first
- Public or private events
- Licenses: everyone can vote, only invited users, or only users at a given place and time

**Music Playlist Editor**: real-time collaborative playlists  
- Create a playlist and edit it with others in real time
- Public or private playlists
- Licenses: everyone can edit, or only invited users

**Multi-platform**
- The services can also be used in a web browser, with a responsive layout for any screen size

## Architecture

## Project Structure

## Tech Stack

**Mobile:**   

<div>
  <img src="https://img.shields.io/badge/TypeScript-333333?style=for-the-badge&logo=typescript&logoColor=3178C6" />
  <img src="https://img.shields.io/badge/React_Native-333333?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Expo-333333?style=for-the-badge&logo=expo&logoColor=FFFFFF" />
</div>
<br />

**Backend:**   

<div>
  <img src="https://img.shields.io/badge/Go-333333?style=for-the-badge&logo=go&logoColor=00ADD8" />
  <img src="https://img.shields.io/badge/Chi-333333?style=for-the-badge&logo=go&logoColor=00ADD8" />
  <img src="https://img.shields.io/badge/REST_API-333333?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Swagger-333333?style=for-the-badge&logo=swagger&logoColor=85EA2D" />
</div>
<br />

**Database:**   

<div>
  <img src="https://img.shields.io/badge/PostgreSQL-333333?style=for-the-badge&logo=postgresql&logoColor=4169E1" />
</div>
<br />

**Music Source:**   

<div>
  <!-- TODO-->
</div>
<br />

**Tools:**   
<div>
  <img src="https://img.shields.io/badge/GitHub_Actions-333333?style=for-the-badge&logo=github-actions&logoColor=2088FF" />
  <img src="https://img.shields.io/badge/golangci--lint-333333?style=for-the-badge&logo=go&logoColor=00ADD8" />
  <img src="https://img.shields.io/badge/ESLint-333333?style=for-the-badge&logo=eslint&logoColor=4B32C3" />
  <img src="https://img.shields.io/badge/Prettier-333333?style=for-the-badge&logo=prettier&logoColor=F7B93E" />
  <img src="https://img.shields.io/badge/pnpm-333333?style=for-the-badge&logo=pnpm&logoColor=F69220" />
  <!-- TBD: load-testing tool (k6?) -->
</div>
<br />

**Infrastructure:**   
<div>
  <img src="https://img.shields.io/badge/Docker-333333?style=for-the-badge&logo=docker&logoColor=2496ED" />
  <!-- Reverse proxy: none for now, add Caddy if needed -->
</div>
<br />

**Development Environment:**   
<div>
  <img src="https://img.shields.io/badge/Android_Emulator-333333?style=for-the-badge&logo=androidstudio&logoColor=3DDC84" />
</div>

## Technical Restrictions

- The back-end is the single source of truth: all data is stored there.
- The mobile app is only a "remote control" of the back-end. The back-end address is configurable in the app.
- The app runs on Android or iOS.
- The API is documented (methods, inputs, outputs).
- Every action in the app is logged on the back-end with platform, device and app version.
- No third-party library is committed: all dependencies are downloaded from a fresh clone with the Makefile.
- Credentials, API keys and env variables are kept in a local `.env` file, ignored by git.
- External SDKs must not do our work.

## Getting Started

### Prerequisites

### Installation

### Usage

## Development

### Workflow

### Linting & Formatting

### Testing

## Notes

## Resources

## AI Usage

## Authors

<div valign="top">
  <img src="https://wsrv.nl/?url=github.com/emuminov.png?w=48&h=48&mask=circle&fit=cover&maxage=1w" height="30px" valign="middle" />
  &nbsp emuminov &nbsp&nbsp (<a href="https://github.com/emuminov">GitHub @emuminov</a>)
</div>
<br />
<div valign="top">
  <img src="https://wsrv.nl/?url=github.com/melobern.png?w=48&h=48&mask=circle&fit=cover&maxage=1w" height="30px" valign="middle" />
  &nbsp mbernard &nbsp&nbsp (<a href="https://github.com/emuminov">GitHub @melobern</a>)
</div>
<br />
<div valign="top">
  <img src="https://wsrv.nl/?url=github.com/ysengoku.png?w=64&h=64&mask=circle&fit=cover&maxage=1w" height="30px" valign="middle" />
  &nbsp Yuko SENGOKU &nbsp&nbsp (<a href="https://github.com/ysengoku">GitHub @ysengoku</a>)
</div>

## License

This project is for educational purposes.
