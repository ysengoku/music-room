# Work environment

## Node.js and pnpm (no sudo required)

The school machines have Node v12 (`/usr/bin/node`), which is too old for Expo/React Native, and we can't upgrade it without sudo.
Instead, we install nvm, Node and pnpm in our home directory.

**Rule:**   
**Use only `pnpm`** in this repo. **Don't run `npm install`**, because it creates a second lockfile.

**Check first**

```sh
ls -ld ~/.nvm && node -v && pnpm -v
```

If ~/.nvm is missing, or node -v shows v12, follow the steps below.

Install
```sh
# 1. nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
source ~/.zshrc

# 2. Node LTS
nvm install --lts
nvm alias default lts/*

# 3. pnpm
npm install -g pnpm

# Check
node -v && pnpm -v
```

Everything goes in ~/.nvm, so it stays on your machine until you remove it.

**Why pnpm, not npm**

- **Faster installs**: packages that are already in the store aren't downloaded again.
- **Stricter**: code can only import packages listed in its own `package.json`. With npm, code can import a package that is only there because another package depends on it. It works on your machine, then breaks later.
- **Less disk space**: pnpm keeps one copy of each package in a shared store and links it into every project. React Native project's `node_modules` takes several hundred MB, so this helps when we have several clones or projects.

Expo supports pnpm. If a React Native library has problems with pnpm's strict layout, add `node-linker=hoisted` to `.npmrc`. It gives an npm-style `node_modules` and keeps the other benefits.

## Android emulator (no Android Studio)

Setup scripts for the 42 Lyon cluster: [ysengoku/42-android-setup](https://github.com/ysengoku/42-android-setup).
Use `setup-android-expo.sh`, the Expo version (no Android Studio needed).

The SDK and emulators live in `/goinfre`, which is machine-local and wiped periodically.
So run the script at the start of each session: a few seconds if goinfre is still there, about 10 minutes after a wipe.

```sh
git clone https://github.com/ysengoku/42-android-setup.git ~/Documents/42-android-setup
cd ~/Documents/42-android-setup && ./setup-android-expo.sh
source ~/.zshrc
```

The script creates two emulators, `phone_1` and `phone_2`, to test real-time features with two users side by side.

Run the app:

```sh
emulator -avd phone_1 &
cd mobile && pnpm android   # = expo start --android, opens the app on the running emulator
```

### Development build

`pnpm android` runs the app inside Expo Go, which only includes Expo's own native modules.
When we add a library with its own native code, Expo Go can't run it.
Then we build our own app with `pnpm expo run:android` (a "development build"). It needs extra SDK packages:

```sh
WITH_NATIVE_BUILD=1 ./setup-android-expo.sh
```
