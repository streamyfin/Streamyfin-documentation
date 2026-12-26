---
title: The video player
description: The buttons and gestures of the player on a phone or tablet, the quality, the speed, the chapters and the technical details.
---

This page is about phones and tablets. The TV apps have their own player, made for a remote.

## Two sets of controls

The app has two players. They read the same files with the same engine, MPV, and only their controls differ:

- **Native (recommended)** is the default on iPhone and iPad.
- **Classic** is the default on Android.

To change, open **Settings**, then **Playback & controls**, and choose under **Video player**. If something goes wrong during playback, trying the other one is a good first step.

**Classic** has its three dots at the top left:

![The Classic player, with one menu at the top left](/img/shots/app/player-1.webp)

**Native** has a row of buttons at the top right:

![The Native player, with its buttons at the top right](/img/shots/app/player-2.webp)

Pictures from [Tears of Steel](https://mango.blender.org/), (CC) Blender Foundation, under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Buttons

Tap the video to show the controls, and tap again to hide them. In the middle: play or pause, and skip backward or forward. At the bottom: the timeline, which you can drag.

Around them, both players have buttons for picture in picture, for filling the screen, and for the list of episodes when you watch a show.

The other choices are in menus:

- In **Classic**, one button with three dots holds them all: **Quality**, **Subtitles**, **Subtitle scale**, **Audio** and **Speed**.
- In **Native**, speed, audio and subtitles have a button each, and the button with three dots holds the rest. When you hold the phone upright, the speed button disappears. On iPhone, **Speed** is then in the menu with three dots. On Android, turn the phone sideways to get it back.

**Native** also has a few options that **Classic** does not:

- **Sleep timer** closes the player after the time you choose.
- **Lock controls** ignores touches until you unlock.
- **Volume boost**, **Dialogue boost** and **Mono audio**, in the audio menu.
- **Subtitle sync** and **Audio sync**, for [subtitles or sound that come too early or too late](./subtitles-and-audio.md).

## Gestures

| Gesture | In **Classic** | In **Native** |
| --- | --- | --- |
| Swipe left or right | Skip backward or forward, with the controls hidden | Move through the video |
| Slide up or down on the left side | Change the brightness | Change the brightness |
| Slide up or down on the right side | Change the volume | Change the volume |
| Press and hold | Play faster until you let go | Play faster until you let go |
| Pinch | | Fill the screen, or fit the whole picture |
| Double tap on a side | | Skip backward or forward, once turned on |

The choices are in **Settings**, then **Playback & controls**, under **Gesture controls**. **Hold speed** sets how fast the long press plays, twice the normal speed at first. **Pinch to zoom** and **Double tap to seek** are listed only when **Native** is your player, and the double tap is off at first. Turning off the swipe, the brightness or the volume gesture only works in **Classic**.

A skip goes 30 seconds forward or 10 seconds back. To change that, use **Forward skip length** and **Rewind length** on the same page. On Android, the buttons of **Native** always show 10, but they follow your choice.

## Quality

**Quality** limits how much data the video uses. With **Max**, there is no limit: you get the file as it is, unless your device cannot play it. With a lower value, the server converts the videos that go over it as you watch, which uses less data but makes the server work more.

You can choose before playing, on the page of the movie or the episode, or while you watch. **Default quality**, in **Settings**, then **Playback & controls**, sets where every video starts. A downloaded video has no quality menu.

If a video stops often to load, try a lower quality.

## Speed

**Speed** goes from 0.25x to 3x in **Classic** and to 2x in **Native**. The speed you choose stays for the next videos. It is the same setting as **Default playback speed** in **Settings**, then **Playback & controls**.

## Chapters

When the file has chapters, small marks show them on the timeline. In **Classic**, the button above the timeline opens the list. In **Native**, open the button with three dots, then **Chapters**.

## The next episode

Near the end of an episode, **Next episode** appears and the next one starts by itself. After three episodes that started by themselves, the app waits at the end of the next one and asks whether you are still watching.

Both are in **Settings**, then **Playback & controls**: **Auto-play next episode** and **Max auto-play episode count**.

## Technical details

**Show technical info**, at the end of the menu, displays what is being played: the video and audio formats, the bitrate, the buffer and the dropped frames. Include it when you report a playback problem.

In **Classic**, the first line says whether the server sends the file as it is ("Direct Play" or "Direct Stream") or converts it ("Transcoding"), with the reason. **Native** says it on iPhone and iPad, but not on Android: switch to **Classic** to find out.
