---
title: Cast to a TV
description: Send a movie, an episode or music from your phone to a Chromecast, control it from the phone, and know what works and what does not.
---

From a phone or a tablet, Streamyfin can play a movie, an episode or music on a Chromecast, or on a TV with Google Cast built in. Your phone becomes the remote. If your TV runs Apple TV or Android TV, [the app for TVs](./tv.md) does more.

## Cast a video

1. Connect your phone to the same network as the Chromecast.
2. Tap the cast button at the top of **Home**, or of the page of a movie, a show or an episode. In **Play on**, choose your TV.
3. Open the page of what you want to watch. The play button now shows the name of the TV: tap it. To play on your phone instead, hold it.

If the video already plays on your phone, tap the cast button in the player and choose the TV. The TV goes on at the same second.

## Control the TV from your phone

The remote opens when the video starts. You can pause, move in the video, choose the audio, the subtitles, the quality or another episode, and skip an intro or the credits when your server marks them.

You can close the remote or lock your phone: the TV goes on. To open the remote again, tap the cast button, then **Remote**. The same place has:

- the volume of the TV,
- **Change**, to move to another TV or back to your phone. In the list, the line of your phone says **Continue here**,
- **Stop playback**.

## Cast music

Tap the cast button in the music player, or at the top of an album, an artist or a playlist. The queue goes with the song.

The TV takes 100 songs at a time. With a longer queue, open the app now and then so that it can send the rest.

## What to expect

- Where you stop is saved, as on your phone. You find the video in **Continue watching** on all your devices.
- The next episode starts by itself if [**Auto-play next episode**](./settings.md#autoPlayNextEpisode) is on. The TV cannot ask **Are you still watching?**, so it stops where [the app would have asked](./settings.md#stillWatchingPreset): start the next one yourself.
- The quality is **Auto**: it follows the speed that your phone measures with your server. On a Chromecast stick, it stays at 7 Mb/s or less, because the stick freezes on heavier videos. To choose it yourself, for every Chromecast or for a single one, open **Settings**, **Quality**, then [**Remote playback quality**](./settings.md#remotePlaybackQuality). The quality chosen on the page of a movie is for your phone only.
- Streamyfin asks the Chromecast what it can play. Your server converts the rest, and always converts or repackages an MKV file. The sound is in stereo, except Dolby Digital when your device accepts it.
- A video that you have downloaded plays on your phone. To cast it, open its page while you are connected to your server.
- You cannot cast while you are in a [SyncPlay group](./syncplay.md).
- An audiobook in M4B plays on your phone, not on the TV.
- On an iPhone or iPad, **AirPlay…** in the same list sends only the sound of a video. For the picture, use the screen mirroring of the device.

## Try the beta of the receiver

What runs on the TV is a small Streamyfin app, the receiver. Its beta version adds changes to the queue on the TV, the playback speed of audiobooks and a sleep timer that goes on without the phone. It gets every change first and can break. To use it, open **Settings**, **Quality**, then choose **Beta** in [**Cast receiver**](./settings.md#castReceiverChannel).

## When it does not work

- No device appears. The list only has Google Cast devices, not other Jellyfin apps. Check that the phone and the Chromecast are on the same network, and not on a guest network. On an iPhone, the app also needs access to the local network, in the settings of the iPhone. On Android, casting needs Google Play services.
- "The Chromecast did not start playing". The Chromecast fetches the video from your server by itself, so it has to reach the address you use in the app. An address that only works on your phone, through a VPN for example, does not work, and neither does [a login gateway](./behind-a-gateway.md).
- "Chromecast could not play this stream". Choose a lower **Remote playback quality**.
- Nothing plays, and you run the server. If you limited the allowed origins (CORS) in Jellyfin, add `https://streamyfin.github.io`, where the receiver is hosted. By default, Jellyfin accepts every origin.
