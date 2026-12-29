---
title: Streamyfin on a TV
description: Use Streamyfin with a remote on Apple TV and Android TV, choose the player, and set up what only exists on a TV.
---

The apps for Apple TV and Android TV have their own screens, made for a remote. To start, [install the app](./install.md), then [sign in with your phone](./sign-in-on-tv.md).

## Find something to watch

The tabs are at the top of the screen. **Settings** is one of them.

**Home** starts with a large carousel of what you are watching and what comes next. Press and hold the center button on a poster to mark it as watched or not watched.

The page of a movie or a show plays its theme music, if the server has it.

To change this, open **Settings**. Under **Appearance**:

- **Hero carousel** shows or hides the carousel.
- **Dynamic home backdrop** changes the background with the poster you are on.
- **Theme music** turns the music on or off.
- **Display size** makes texts and posters smaller or larger.

## Control the video

| Button | What it does |
| --- | --- |
| Left or right, controls hidden | Skips backward or forward |
| Left or right, controls shown | Goes from one button to the next. On the progress bar, moves through the video |
| Up or down | Shows the controls |
| Play/pause | Pauses or resumes, even with the controls hidden |
| Back | Hides the controls. Press it again to leave the video: the app asks first |

The quality, the audio and the subtitles are in the controls. You can also choose them before you play, on the page of the movie or the episode.

## Choose the player

In **Settings**, under **Video player**:

- On Android TV, you can choose between two engines. **MPV** is the default and shows every subtitle style, but it converts HDR to SDR. **ExoPlayer** plays HDR, but ignores the advanced styles of ASS subtitles.
- **Native player (experimental)** gives the player other controls. On Apple TV, it needs tvOS 26 and is on at first. On Android TV, it is off at first.

If something goes wrong during playback, changing one of these is a good first step.

## Resume from the home screen of the TV

What you are watching and your next episodes also appear outside the app:

- On Apple TV, above the apps, when Streamyfin is in the top row and selected.
- On Android TV, in a row of the home screen. If you do not see it, turn on the Streamyfin channel in the settings of that screen. Some devices do not show these rows.

The list is updated when you open **Home** in Streamyfin.

## Share the TV

- **Switch user on this server**, in **Settings**, changes account without signing in again. It works once [another account is saved](./sign-in-on-tv.md#use-several-accounts-on-the-tv) on the TV. If that account is protected, the app asks for its PIN or password.
- **Inactivity timeout**, under **Security**, signs you out when nobody has used the remote for the time you choose. It is off at first. With **Native player (experimental)** on, the time also runs while a video plays, so choose **4 hours** to finish a movie. With that player off, a video that is playing does not count.

## What the TV apps do not have

[Downloads](./downloads.md), [casting](./chromecast.md) and music are only in the apps for phones and tablets.
