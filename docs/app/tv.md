---
title: Streamyfin on a TV
description: Use Streamyfin with a remote on Apple TV and Android TV, choose the player, and set up what only exists on a TV.
---

The apps for Apple TV and Android TV have their own screens, made for a remote. To start, [install the app](./install.md), then [sign in with your phone](./sign-in-on-tv.md).

## Find something to watch

The tabs are at the top of the screen: **Home**, **Search**, **Favorites**, **Library** and **Settings**. **Watchlists** joins them if [Streamystats](./integrations.md) is set up.

**Home** starts with a large carousel of what you are watching and what comes next. Press and hold the center button on a poster to mark it as watched or not watched.

In a library, the buttons at the top open the filters and the sort order. **A–Z** goes to a letter when the list is sorted by name. In a library of movies or videos, **Play all** and **Shuffle** play what is listed. In a library of TV shows, **Upcoming** lists the episodes about to air.

The page of a movie or a show plays its theme music, if the server has it.

### Change what you see

Open **Settings**. In **Home**:

- **Hero carousel** shows or hides the carousel.
- **Dynamic home backdrop** changes the background with the poster you are on. It only shows without the carousel.
- **Upcoming episodes on home** adds a row with the episodes about to air.

In **Interface**:

- **Display size** makes texts and posters smaller or larger.
- **Theme music** turns the music on or off.
- **Hide libraries** removes a library from **Home** and **Library**.

## Control the video

| Button | What it does |
| --- | --- |
| Left or right, controls hidden | Skips backward or forward |
| Left or right, controls shown | Goes from one button to the next. On the progress bar, moves through the video |
| Up or down | Shows the controls |
| Play/pause | Pauses or resumes, even with the controls hidden |
| Back | Hides the controls. With the controls hidden, leaves the video |

To be asked before the video stops, turn on **Confirm before stopping playback** in **Settings**, then **Playback**.

The quality, the audio and the subtitles are in the controls. You can also choose them before you play, on the page of the movie or the episode.

## Choose the player

In **Settings**, then **Video player**:

- On Android TV, **Playback engine** gives you two choices. **MPV** is the default and shows every subtitle style, but it converts HDR to SDR. **ExoPlayer** plays HDR, but ignores the advanced styles of ASS subtitles.
- On Android TV, **Native player (experimental)** gives the player other controls. It is off at first. With it on, **Match display refresh rate** sets the TV to a rate that suits the video.
- On Apple TV, **Native player** is on at first. It needs tvOS 26: before that, the app uses the previous player.

If something goes wrong during playback, changing one of these is a good first step.

## Resume from the home screen of the TV

What you are watching and your next episodes also appear outside the app:

- On Apple TV, above the apps, when Streamyfin is in the top row and selected.
- On Android TV, in a row of the home screen. If you do not see it, turn on the Streamyfin channel in the settings of that screen. Some devices do not show these rows.

The list is updated when you open **Home** in Streamyfin.

## Share the TV

Open **Settings**, then **Account**, the first line:

- **Switch user** changes account without signing in again. It works once [another account is saved](./sign-in-on-tv.md#use-several-accounts-on-the-tv) on the TV. If that account is protected, the app asks for its PIN or password.
- **Inactivity timeout** signs you out when nobody has used the remote for the time you choose. It is off at first. A video that is playing does not count, a paused one does.

## What the TV apps do not have

[Downloads](./downloads.md), [casting](./chromecast.md), music and audiobooks are only in the apps for phones and tablets.
