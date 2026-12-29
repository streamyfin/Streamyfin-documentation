---
title: Music
description: Play the music of your Jellyfin server on your phone or tablet, manage the queue, and keep songs for when you have no connection.
---

If your server has a music library, open it from **Library**. Music is in the apps for phones and tablets, not in the TV apps.

The library has four tabs: **Suggestions**, **Albums**, **Artists** and **Playlists**. To find a song, an album or an artist by name, use **Search**. A song you find there opens its album.

## Listen

Tap a song to play it, or use **Play** and **Shuffle** on the page of an album or a playlist. The page of an artist has **Play top songs**.

The music keeps playing when you leave the app, and you can control it from the lock screen. In the app, a small bar stays at the bottom of the screen:

- Tap it to open the player.
- Swipe it down to stop the music.

The player has shuffle, repeat and the volume. The heart adds the song to your favorites. You can also send the music to [a Chromecast](./chromecast.md#cast-music), or to an AirPlay speaker from an iPhone or iPad.

The app does not show lyrics.

## Change what comes next

In the player, open the queue next to **Now playing**:

- Tap a song to jump to it.
- Press and hold a song, then drag it to move it.
- Tap the cross to remove it.

To add a song, press and hold it in **Suggestions**, an album, a playlist or the page of an artist, or tap its three dots. **Play next** puts it right after the current song, **Add to queue** puts it at the end.

The app remembers the queue when you close it.

## Make a playlist

Tap the plus at the top of **Playlists**. To add a song, open its three dots and tap **Add to playlist**. Playlists are saved on your server, so your other Jellyfin apps have them too.

## Keep songs on your phone

- For one song, open its three dots and tap **Download**.
- For an album or a playlist, tap the arrow next to **Shuffle**.

A green check mark shows the songs you have downloaded. They stay in their album and do not appear in **Downloads**, which is for [videos](./downloads.md). To delete one, open its three dots and tap **Delete download**.

Without a connection, only the songs that are on your phone can be played.

## Settings

In **Settings**, then **Music**:

- **Prefer downloaded songs** plays the copy on your phone instead of the one on the server.
- **Enable look-ahead caching** loads the next songs early, so that a short loss of connection does not stop the music. You choose how many songs, and how much space they can take. The oldest ones are deleted first.
- **Clear music cache** deletes the songs loaded early. **Delete all downloaded songs** deletes the ones you chose to keep.
