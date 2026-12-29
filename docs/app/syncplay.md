---
title: Watch together
description: Watch the same video at the same moment on several devices with SyncPlay. Start or join a group, share a queue, leave and come back.
---

With SyncPlay, several people watch the same video at the same moment, each on their own device. When someone pauses or skips forward, it happens for everyone.

SyncPlay is a feature of Jellyfin. The others can use Streamyfin on a phone, a tablet or a TV, or Jellyfin in a browser.

## What you need

- Everyone uses the same Jellyfin server.
- Your account is allowed to use SyncPlay. The person who runs the server decides, for each account, in the Jellyfin dashboard. Some accounts can only join the groups of others.
- An Apple TV needs tvOS 26 or later. With an older version, the app does not show SyncPlay.

## Start a group

On a phone or a tablet, the **SyncPlay** button shows two people. It is at the top of **Home**, and at the top of the page of a movie, an episode or a show.

1. Open the page of what you want to watch, and tap the button.
2. Tap **New group**. The video goes in the queue of the group, or all the episodes if you are on the page of a show. Nothing plays yet.
3. When everyone has joined, tap **Play for everyone**.

![The window of a group, with Play for everyone and the shared queue](/img/shots/app/syncplay-1.webp)

Poster from [Tears of Steel](https://mango.blender.org/), (CC) Blender Foundation, under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

On a TV, the same button is next to the play buttons, on the page of a movie or an episode.

## Join a group

Open SyncPlay. **Groups on this server** shows each group with the people in it. Choose **Join**, or the name of the group on a TV. If the group is already watching something, the video opens at the same moment as the others.

## While you watch

- Everyone in the group can pause, resume, go forward or back, and change the video. It does the same for all.
- In a group, **Play** on any video plays it for everyone. If the video is not in the queue, it replaces the queue.
- The speed stays normal.
- When a device is not ready, the others wait. If yours is slow, turn on **Don't wait for this device**: the group then starts and resumes without it. This lasts until you leave the group. To have it every time, turn it on [in the settings](./settings.md#syncPlayIgnoreWait).

## Share a queue

On a phone or a tablet, once you are in a group, the page of a movie or an episode has a button with a list and a plus sign. Seasons have it too. Tap it, then choose **Play next** or **Add to queue**.

To see the **Shared queue**, open SyncPlay again. Drag a video to move it, tap it to play it, or tap its cross to remove it. **Repeat** and **Shuffle** are below. While a video plays, a button in the player opens the queue too. It shows two people on an iPhone or iPad, and a list on Android.

On a TV, you cannot add to the queue: **Play** replaces it. The queue is in the player, not in the SyncPlay window.

## Leave and come back

- If you close the player, you stay in the group, and the others go on without you. Open SyncPlay and choose **Watch** to come back.
- If you go to another app, you leave the group, unless the video goes on in a small window. Come back within 30 minutes, and the app joins the group again by itself.
- **Leave group** takes you out for good.
- **Switch to another group** takes you to one of the others.

**Stop for everyone** ends the video for the whole group, but keeps the group.

## What a group cannot play

A group plays the videos of the server. It cannot play [downloaded videos](./downloads.md), [live TV](./live-tv.md) or [music](./music.md), and you cannot [cast](./chromecast.md) while you are in one.

## When it does not work

- "SyncPlay is unavailable for this account": ask the person who runs the server to allow it.
- There is no **New group**: your account can only join groups.
- "This account does not have access to the video selected by the group": the video is in a library that your account cannot open.
- "This group is no longer available": the group has ended. Start a new one.
