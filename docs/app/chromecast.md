---
title: Cast to a TV
description: Send a movie, an episode or music from your phone to a Chromecast, and know what works and what does not.
---

From a phone or a tablet, Streamyfin can play a movie, an episode or music on a Chromecast, or on a TV with Google Cast built in. If your TV runs Apple TV or Android TV, [the app for TVs](./tv.md) does more.

## Cast a video

1. Connect your phone to the same network as the Chromecast.
2. Tap the cast button at the top of **Home**, or of the page of a movie or an episode, and choose your device.
3. Open the page of what you want to watch. Choose the quality, the audio and the subtitles now: to change the quality or the audio later, you have to start again.
4. Tap the play button, then **Chromecast**. **Device** plays on your phone instead.

While it plays, the cast button opens the controls.

## Cast music

Open the song that is playing and tap the cast button there. The queue goes with it, but only its first 100 songs. If yours comes later in the queue, the 100th song plays instead.

## What to expect

- Where you stop is not saved. A video starts where you left it, but what you watch on the Chromecast does not count: **Continue watching** stays as it was.
- The next episode does not start by itself, and there is no button to skip intros or credits.
- The quality goes up to 16 Mb/s.
- Your server converts most files for the Chromecast. Only MP4 files in H.264, with sound in AAC, MP3, Opus or Vorbis, can be sent as they are. A lower quality, or subtitles that are images, as on a Blu-ray, can make your server convert these too. Converted sound is in stereo.
- A video that you have downloaded cannot be sent from the phone. The Chromecast always reads it from your server.

If your Chromecast can play H.265, turn on **Enable H265 for Chromecast** in **Settings**, then **Playback & controls**. MP4 files in H.265, with the same kinds of sound, can then be sent as they are too, so your server has less to convert.

## When it does not work

- No device appears. The cast button only finds Google Cast devices, not other Jellyfin apps. Check that the phone and the Chromecast are on the same network, and not on a guest network. On an iPhone, the app also needs access to the local network, in the settings of the iPhone.
- The video does not start. The Chromecast fetches it from your server by itself, so it has to reach the address you use in the app. An address that only works on your phone, through a VPN for example, does not work, and neither does [a login gateway](./behind-a-gateway.md).
- "Chromecast could not play this stream". If you have turned on **Enable H265 for Chromecast**, turn it off, then try a lower quality.
- There is a picture but no sound. This is [a known problem](https://github.com/streamyfin/streamyfin/issues/1085) with files whose sound is in AAC 5.1.
