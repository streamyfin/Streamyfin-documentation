---
title: Live TV
description: Watch the TV channels of your Jellyfin server, read the guide, and know what the app cannot do yet.
---

If your server has live TV, open it from **Library**, like any other library. The channels come from your server: Streamyfin does not provide any. If you do not see live TV, the person who runs the server has not set it up, or your account does not have access to it.

## On a phone or a tablet

The first tab shows what is **On now**, then the next shows, movies, sports, programs for children and news. Tap a program to open its page, then play it.

The **guide** tab shows the channels in rows, with the programs until midnight. **Next** and **Previous** change the channels, 20 at a time. Tap a program to open its page.

The **channels** tab is only a list. To watch a channel, open one of its programs from another tab.

## On a TV

- **Programs** has the same rows as on a phone.
- **Guide** shows the channels in rows. Choose a program to watch its channel.
- **Channels** shows every channel. Choose one to watch it.

## Good to know

- A program always plays its channel live. If you choose a program that has not started, you see what the channel shows now.
- The player says **LIVE** instead of showing a timeline: you cannot go back or forward.
- You cannot watch live TV in a [SyncPlay group](./syncplay.md).
- The guide is the one of your server. If it is empty, the person who runs the server can refresh it in the Jellyfin dashboard.

## If a channel does not play

Update the app first. Before version 0.56.0, many channels loaded without end or stopped with an error, even when they worked in other Jellyfin apps.

If the channel still does not play, choose a lower **Quality** before you start it, so that your server converts it:

- On a phone or a tablet, open the page of a program and use the button next to the play button.
- On a TV, choose a program in **Programs**. On its page, **Quality** is below the play button. **Guide** and **Channels** start the channel right away, without this choice.

## What the app cannot do yet

You cannot schedule a recording, and the recordings tab only says **Coming soon**. On a TV, **Schedule** and **Series** say the same. Use the Jellyfin website of your server to record a program.
