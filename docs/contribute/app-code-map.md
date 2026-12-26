---
title: Find your way in the code
description: Which folder of the Streamyfin app holds what, and where to look to change a given feature.
---

This page helps you find the first file to open. The full map is [`CLAUDE.md`](https://github.com/streamyfin/streamyfin/blob/develop/CLAUDE.md), at the root of the repository: it is written for people and AI tools alike, and it changes with the code.

## The main folders

| Folder | What it holds |
| --- | --- |
| `app/` | The screens. The path of a file is the address of its screen, as [Expo Router](https://docs.expo.dev/router/introduction/) does it |
| `components/` | What the screens are made of, with one folder per feature |
| `providers/` | What the whole app shares: the session, the downloads, the music player |
| `hooks/`, `utils/` | Shared logic, without interface |
| `constants/` | Values that more than one file uses, or that someone may want to adjust |
| `modules/` | Native code, in Swift and Kotlin |
| `translations/` | The texts. Only `en.json` is edited by hand |
| `docs/` | The rules to follow, and longer explanations |

A test sits next to the file it checks: `Login.test.tsx` is beside `Login.tsx`.

## Where to look for a feature

| To change | Start with |
| --- | --- |
| Signing in | `components/login/`, `providers/JellyfinProvider.tsx` |
| The home screen | `components/home/` |
| The page of a movie or an episode | `components/ItemContent.tsx`, and `ItemContent.tv.tsx` for TVs |
| Search | `components/search/` |
| The video player | `app/(auth)/player/direct-player.tsx`, `components/video-player/` |
| How a video is decoded | `modules/mpv-player/`, `modules/exoplayer-player/` |
| Chromecast | `components/cast/`, `modules/mpv-player/`, and the [receiver](https://github.com/streamyfin/streamyfin-cast) for what the TV shows |
| Downloads | `providers/Downloads/`, `modules/background-downloader/` |
| Music and audiobooks | `components/music/`, `components/audiobooks/`, `services/` |
| Live TV | `components/livetv/` |
| Seerr | `components/seerr/`, `utils/seerr/` |
| Watching together | `components/syncplay/`, `providers/SyncPlayProvider.tsx` |
| A setting | `utils/settings/registry.ts`, after the [settings rules](https://github.com/streamyfin/streamyfin/blob/develop/docs/conventions/settings.md) |

## Phones and TVs

Both share the code, but not always the screens. A file that ends in `.tv.tsx`, or whose name starts with `TV`, is for Apple TV and Android TV. The code picks it with `Platform.isTV`.

A TV has no touch screen: everything must be reachable with the arrows of a remote. The [TV rules](https://github.com/streamyfin/streamyfin/blob/develop/docs/conventions/tv.md) explain how.

## Three habits of this code

- To change screen, use `useAppRouter`, never the router of Expo. Give it an object, as in `router.push({ pathname, params })`: it then keeps the offline mode from one screen to the next, which it cannot do with an address written as text.
- For an image that comes from the server, use `Image` from `components/common/ServerImage`. It sends the [headers of the user's gateway](https://github.com/streamyfin/streamyfin/blob/develop/docs/custom-headers.md).
- To talk to Jellyfin, use the functions of `@jellyfin/sdk` rather than a request written by hand. They do not know the addresses of the Streamyfin plugin: for those, use `api.pluginGet` and the functions next to it, in `augmentations/api.ts`.
