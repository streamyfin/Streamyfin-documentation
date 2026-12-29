---
title: Subtitles and audio
description: Choose the subtitles and the language, keep your choice for the next videos, change how subtitles look and find missing ones online.
---

## Choose while you watch

Tap the video, open the menu of the player and pick a track under **Subtitles** or **Audio**. You can also choose before you play, on the page of the movie or the episode.

If the subtitles come too early or too late, use **Subtitle sync**, in the subtitles menu of [the **Native** player](./player.md) or in the only menu of **Classic**: a positive value shows them later. For the sound, the audio menu of **Native** has **Audio sync**. **Classic** does not have it.

## Choose once for every video

Open **Settings**, then **Audio & subtitles**:

- **Audio language** and **Subtitle language** are the languages to look for first. **Original language**, for the audio, keeps the language the title was made in. It needs Jellyfin 12 or later.
- **Subtitle mode** says when subtitles come on by themselves:

| Mode | Subtitles |
| --- | --- |
| **Default** | Your language if there is one, otherwise what the server suggests |
| **Smart** | Only when the audio is not in your subtitle language, or when its language is not known. If you have not chosen a **Subtitle language**, they always come on |
| **Always** | Always, in your language if there is one |
| **Only forced** | Only the forced ones, such as the translation of a sign or a foreign line |
| **None** | Never |

Some files have two tracks in the same language: a full one, and a forced one for the foreign lines only. **Smart** and **Always** take the full one.

## Keep a choice from one episode to the next

A track you pick in the player is kept for the other episodes of the show, by language. Turning subtitles off is kept too. For that show, your choice comes before the subtitle mode, even **None**. This is what **Set audio track from previous item** and **Set subtitle track from previous item** do. Both are on at first. Turn them off if you want the languages of your settings every time.

## When the sound is off

If you mute the phone during a video that shows no subtitles, the app turns them on, and off again when the sound returns. **Subtitles when muted** controls this.

Some subtitles cannot come on without restarting playback. The app then leaves them off, unless you turn on **Allow restarting playback**.

## How subtitles look

Under **Subtitle appearance**, a preview shows each change: font, color, size, margin, alignment and background. The size can also be changed during playback.

These settings apply to plain text subtitles. Some files carry their own style, or are pictures, as on a Blu-ray: they may ignore a part of them.

## Find missing subtitles online

When a video has no subtitles in your language, the app can look for some. This works in the **Native** player, not in **Classic**:

1. During playback, open the subtitles menu and tap **Search subtitles**.
2. Choose the language, then a result. It starts right away.

The search goes through your server, which has to be ready for it:

- a subtitle provider is installed on the server, such as the Open Subtitles plugin of Jellyfin;
- your account is allowed to manage subtitles. Jellyfin does not allow it at first, except for administrators. Without this right, the app answers "Your account is not allowed to search for subtitles on this server".

A subtitle found this way is saved on the server, for everyone.

When your server has no such provider or finds nothing, or when your account is not allowed to search, the app can ask OpenSubtitles itself. Create a free API key on [opensubtitles.com](https://www.opensubtitles.com/en/consumers) and enter it at the bottom of **Audio & subtitles**. **Search OpenSubtitles**, just above, must stay on, as it is at first. Subtitles found this way are not saved on the server. On a phone or tablet, they only last until you close the video: next time, search again.
