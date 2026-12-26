---
title: Work on the app
description: Set up the Streamyfin app on your computer, run it on a phone or a TV, and open a pull request.
---

The app is written in TypeScript with React Native and Expo. One code base makes the apps for iPhone, iPad, Android, Apple TV and Android TV.

## What you need

- [Bun](https://bun.sh/), for the dependencies and the scripts. The repository does not use npm or yarn.
- Node 22 or later.
- Android Studio to run the app on Android or Android TV.
- A Mac with Xcode to run it on an iPhone, an iPad or an Apple TV.
- Python 3.11 or later, for one part of the tests.
- A Jellyfin server to connect to.

Expo Go cannot open Streamyfin, because the app has native code of its own. You build a development version instead.

## Get the code

Fork [the repository](https://github.com/streamyfin/streamyfin), clone your fork, then start from the latest `develop`:

```bash
git remote add upstream https://github.com/streamyfin/streamyfin.git
git fetch upstream
git switch -c fix/my-change upstream/develop
bun install
```

## Run it

First create the native projects, then build the app and start it on your device or simulator.

On a phone or a tablet:

```bash
bun run prebuild
bun run android
```

On a TV:

```bash
bun run prebuild:tv
bun run android:tv
```

For Apple devices, the second command is `bun run ios` or `bun run ios:tv`.

Run the matching `prebuild` again each time you switch between phone and TV: both use the same folders. If the iOS build stops on `missing Metal Toolchain`, run `bun run ios:install-metal-toolchain` once.

After that, a change in TypeScript shows as soon as you save. A change in native code needs a new build.

## Find the right place

[Find your way in the code](./app-code-map.md) says which folder holds what. The repository also has a [short document per subject](https://github.com/streamyfin/streamyfin/tree/develop/docs/conventions): settings, tests, TV, images and more. Read the one about what you touch before you write code.

Two of those rules surprise most people:

- A change of behavior has to work on phones and on TVs, in the same pull request.
- A bug fix comes with a test that fails without it.

## Before you open a pull request

```bash
bun run test
bun run check
```

`bun run test` checks the types, the tests, the format and the translations. It can reformat your files, so look at what changed afterwards. To run the unit tests alone, use `bun run test:unit`.

Then open the pull request against `develop` and fill in every part of the form. If the interface changes, add images of before and after, on iOS and on Android. If an AI tool helped you, say so, and test the result yourself on each platform it touches.

The [contributing guide](https://github.com/streamyfin/streamyfin/blob/develop/CONTRIBUTING.md) has the full rules, and what happens after you open the pull request.
