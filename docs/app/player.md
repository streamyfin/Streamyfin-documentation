---
title: The video player
description: The buttons and gestures of the player on a phone or tablet, the quality, the speed, the chapters and the technical details.
---

This page is about phones and tablets. The TV apps have their own player, made for a remote.

## Two sets of controls

The app has two players. They read the same files with the same engine, MPV, and mostly differ by their controls:

- **Native (recommended)** is the default on iPhone and iPad.
- **Classic** is the default on Android.

To change, open **Settings**, then **Video player**, and choose on the line **Video player**. If something goes wrong during playback, trying the other one is a good first step.

**Classic** has its three dots at the top left:

![The Classic player, with one menu at the top left](/img/shots/app/player-1.webp)

**Native** has a row of buttons at the top right:

![The Native player, with its buttons at the top right](/img/shots/app/player-2.webp)

Pictures from [Tears of Steel](https://mango.blender.org/), (CC) Blender Foundation, under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Buttons

Tap the video to show the controls, and tap again to hide them. In the middle: play or pause, and skip backward or forward. At the bottom: the timeline, which you can drag.

Around them, both players have buttons for picture in picture and for filling the screen. When you watch a show, they also have the list of episodes, the previous episode and the next one.

The other choices are in menus:

- In **Classic**, one button with three dots holds them all: **Quality**, **Subtitles**, **Subtitle scale**, **Subtitle sync**, **Audio** and **Speed**.
- In **Native**, speed, audio and subtitles have a button each, and the button with three dots holds the rest. When you hold the phone upright, there is less room: **Zoom to fill** moves to the menu with three dots, and so does **Speed** on an iPhone. On Android, turn the phone sideways to get the speed button back.

**Native** also has a few options that **Classic** does not:

- The cast button sends the video to [a Chromecast](./chromecast.md).
- **Sleep timer** closes the player after the time you choose.
- **Lock controls** ignores touches until you unlock.
- **Volume boost**, **Dialogue boost** and **Mono audio**, in the audio menu.
- **Audio sync**, in the same menu, for [sound that comes too early or too late](./subtitles-and-audio.md).
- On an iPhone or iPad connected to a screen over USB-C, the video shows alone on that screen, and the controls stay on your device.

## Gestures

| Gesture | In **Classic** | In **Native** |
| --- | --- | --- |
| Swipe left or right | Skip backward or forward, with the controls hidden | Move through the video |
| Slide up or down on the left side | Change the brightness | Change the brightness |
| Slide up or down on the right side | Change the volume | Change the volume |
| Press and hold | Play faster until you let go | Play faster until you let go |
| Pinch | | Fill the screen, or fit the whole picture |
| Double tap on a side | | Skip backward or forward, once turned on |

Each gesture has its own switch in **Settings**, then **Gestures and controls**. **Player gestures**, at the top, turns them all off at once: a tap still shows the controls. **Hold speed** sets how fast the long press plays, twice the normal speed at first. **Pinch to zoom** and **Double tap to seek** are listed only when **Native** is your player, and the double tap is off at first.

A skip goes 30 seconds forward or 10 seconds back. To change that, use **Forward skip length** and **Rewind length** in **Settings**, then **Playback**.

## Quality

**Quality** limits how much data the video uses:

- **Auto**, the choice at first, measures your connection to the server before the video starts and asks for a quality that fits. In **Native**, it also goes down when the video stops to load, and back up once the connection allows.
- **Max** sets no limit: you get the file as it is, unless your device cannot play it.
- With the others, from 8 Mb/s to 250 Kb/s, the server converts the videos that go over the limit as you watch. This uses less data but makes the server work more.

You can choose before playing, on the page of the movie or the episode, or while you watch. **Default quality**, in **Settings**, then **Quality**, sets where every video starts, and the lines below it [change how **Auto** works](./settings.md#defaultBitrate). A downloaded video has no quality menu.

Before version 0.56.0, **Max** was the choice at first. The update moved it to **Auto** once. If you want **Max**, choose it again and it stays.

If a video still stops often to load, try a lower quality.

## Speed

**Speed** goes from 0.25x to 3x in **Classic** and to 2x in **Native**. The speed you choose stays for the next videos. It is the same setting as **Default playback speed** in **Settings**, then **Playback**.

## Chapters

When the file has chapters, small marks show them on the timeline. In **Classic**, the button above the timeline opens the list. In **Native**, open the button with three dots, then **Chapters**.

## The next episode

Near the end of an episode, the player announces the next one, which starts by itself after ten seconds. If your server has marked the credits and nothing follows them, **Native** does this as soon as they start. **Classic** then shows **Next episode**, which you can tap, but waits for the last ten seconds to go on by itself.

After an hour and a half and three episodes that started by themselves, the app asks **Are you still watching?** instead.

Both are in **Settings**, then **Playback**: [**Auto-play next episode**](./settings.md#autoPlayNextEpisode), and the line below it, [which sets when the app asks](./settings.md#stillWatchingPreset).

## When you leave the app

If you go to another app while a video plays, it goes on in a small window, in picture in picture. On Android, the sound also goes on when you lock the phone.

## Technical details

**Show technical info**, at the end of the menu with three dots, displays what is being played: the video and audio formats, the bitrate, the buffer and the dropped frames. With **Auto**, it also shows the limit that the app asked for. Include it when you report a playback problem.

In **Classic**, the first line says whether the server sends the file as it is ("Direct Play" or "Direct Stream") or converts it ("Transcoding"), with the reason. **Native** says it on iPhone and iPad, but not on Android: switch to **Classic** to find out.
