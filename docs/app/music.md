---
title: Music
description: Play the music of your Jellyfin server on your phone or tablet, manage the queue, and keep songs for when you have no connection.
---

If your server has a music library, open it from **Library**, or [give it its own tab](./home-and-libraries.md#a-tab-for-one-library). Music is in the apps for phones and tablets, not in the TV apps.

The library has six tabs:

- **Suggestions** opens first. It has shortcuts to what you played last, your recent playlists, and the music you added or play the most.
- **Albums**, **Artists**, **Playlists** and **Songs** list everything. The letters on the right take you to a part of the alphabet.
- **Folders** shows your music the way it is stored on the server.

To find a song, an album or an artist by name, use **Search**. A song you find there opens its album.

## Listen

Tap a song to play it, or play a whole page:

- An album or a playlist has **Play**, with a button to shuffle on its left.
- An artist has **Play top songs**.
- **Songs** and each folder have **Play all** and **Shuffle**. When a folder holds other folders, turn on **Include subfolders** to play their songs too.

The music keeps playing when you leave the app, and you can control it from the lock screen. In the app, a small bar stays at the bottom of the screen:

- Tap it, or swipe it up, to open the player.
- Swipe the title to the right for the next song, to the left for the previous one, or to start the song again.
- Swipe the bar down, or tap the cross, to stop the music.

The player has shuffle, repeat, and a heart that adds the song to your favorites. The three dots hold the rest: add the song to a playlist, download it, open its album or its artist.

You can also send the music to [a Chromecast](./chromecast.md#cast-music), or to an AirPlay speaker from an iPhone or iPad.

The app does not show lyrics.

### Stop the music after a while

In the player, tap the moon and choose a time, from 5 to 90 minutes, or **End of track**. The time left shows under the moon. To cancel, choose **Off**.

## Change what comes next

In the player, tap the list button to open the queue. It shows the current song and the ones after it:

- Tap a song to jump to it.
- Hold the lines at the end of a song, then drag it to move it.
- Tap the cross to remove it.

To add a song, press and hold it in a list, or tap its three dots. **Play next** puts it right after the current song, **Add to queue** puts it at the end.

The app remembers the queue when you close it.

While the music plays on a Chromecast, you cannot change the queue, shuffle it or set the moon, unless you use [the beta of the receiver](./chromecast.md#try-the-beta-of-the-receiver).

## Make a playlist

Tap the plus at the top of **Playlists**. To add a song, open its three dots and tap **Add to playlist**. Playlists are saved on your server, so your other Jellyfin apps have them too.

The list starts with the playlists you played last. Tap **Recently played** above it to choose another order, and the button on the right to see covers instead of a list. The letters only appear in alphabetical order.

To delete a playlist, open it, tap the three dots at the top, then **Delete playlist**. Your account must be allowed to delete it.

## Keep songs on your phone

- For one song, open its three dots and tap **Download**.
- For an album or a playlist, tap the arrow next to **Play**.

A green check mark shows the songs you have downloaded. They stay in their album and do not appear in **Downloads**, which is for [videos and audiobooks](./downloads.md). To delete one, open its three dots and tap **Delete download**.

Without a connection, only the songs that are on your phone can be played.

## Settings

In **Settings**, then **Music**:

- [**Prefer downloaded songs**](./settings.md#preferLocalAudio) plays the copy on your phone instead of the one on the server.
- [**Volume normalization**](./settings.md#musicNormalizationMode) plays songs at a similar loudness, so that you do not have to change the volume between two songs. It is off at first.
- [**Enable look-ahead caching**](./settings.md#audioLookaheadEnabled) loads the next songs early, so that a short loss of connection does not stop the music. You choose how many songs, and how much space they can take. The oldest ones are deleted first.
- **Clear music cache** deletes the songs loaded early. **Delete all downloaded songs** deletes the ones you chose to keep.
