---
title: Set up the app for everyone
description: Propose a setting to everyone on your server or lock it, know when it arrives in the app, and what each choice changes for people.
---

The **Application** tab of the plugin has the settings of the app. What you choose there arrives on the phones, tablets and TVs of everyone on your server.

## Propose or lock a setting

1. Open the Jellyfin dashboard, then **Streamyfin**, then **Application**.
2. Find the setting, in its category or with **Search settings**.
3. Choose **Suggested** or **Locked**, then the value.
4. Choose **Save changes**.

![One setting on Suggested, in blue, and one on Locked, in orange](/img/shots/plugin/app-settings-1.webp)

| State | What people get |
| --- | --- |
| **Free** | You decide nothing. Each person chooses, starting from the value of the app. |
| **Suggested** | Your value is written once on each device. People can then change it. |
| **Locked** | Your value, always. The line is grayed out in the app and says **Disabled by admin**. |

A box with a dash means that the app decides. **Reset**, next to a value, puts back the one of the app.

The names here are not always those of the app. Turn on **Keys**, at the top, to see the key of each setting: the [settings reference](../app/settings.md) gives the same one.

## What to know before you choose

**Suggested** replaces what people had already chosen, once. After that, their changes stay. If you suggest another value later, it is written once again.

Going back from **Suggested** to **Free** does not take the value back: it stays on the devices that received it.

**Locked** does not erase anything. When you unlock a setting, people find their own choice again.

Two settings only work when they are locked:

- **Crash reporting**: the app never lets a suggestion change this choice.
- **Chromecast quality**: the page only offers **Locked**.

## When it arrives in the app

The app asks the server for its settings when it starts, when someone signs in, and each time it comes back to the screen. To get them at once:

- on a phone or a tablet, pull **Home** down;
- on any device, open **Settings**, then **Integrations**, and choose **Refresh settings from server**.

When the server does not answer, the app keeps the last settings it received.

## Settings that need a recent app

These settings need version 0.56.0 of the app. An older version ignores them.

- Home: **Upcoming episodes on home**.
- Playback: **Ask "Are you still watching?"**, **Player gestures**, **Chromecast quality**, **Cast receiver**, **Match display refresh rate** and **Confirm before stopping playback**.
- Automatic quality: **Share of the measured speed**, **Measure again after**, **Minimum in the server's network** and **Adapt during playback**.
- SyncPlay: **Don't wait for this device in SyncPlay**.
- Music: **Volume normalization**.
- Audiobooks: **Skip back**, **Skip forward**, **Playback speed**, **Rewind on resume** and **Cache the next part**.

The plugin says that no app reads **Player gestures** yet. That is no longer true: 0.56.0 does.

No app reads **Episodes to keep**, **Download over** and **Delete any watched download** yet. You can leave them alone.

## When two administrators change something

If someone else saved while your page was open, your save is refused. The page shows what the other person changed and keeps your own changes. Choose **Save changes** again to store both. If you both changed the same setting, yours replaces theirs.
