---
title: Download and watch offline
description: Download movies and episodes to your phone or tablet, choose their quality, watch them without a connection and free up the space.
---

You can keep movies and episodes on your phone or tablet and watch them without a connection. The TV apps do not have downloads.

## Download a video

1. Open the page of the movie or the episode and tap the arrow at the top.
2. Choose the **Quality**. You can also choose the audio and the subtitles.
3. Tap **Download**.

For a whole show, use the arrow at the top of its page. For one season, use the arrow next to the name of the season. Turn on **Unwatched only** to leave out the episodes you have already seen. The audio and the subtitles then follow your settings.

![The sheet that downloads a season, with its quality and the Unwatched only switch](/img/shots/app/downloads-1.webp)

Videos download one at a time, and the others wait for their turn. The arrow at the top of **Home** opens **Downloads**, where you can see the speed and the time left. Tap the cross to cancel a download. **Waiting for data** means that nothing has come from the server for 15 seconds.

A notification tells you when a download has finished or failed. An iPhone also shows the progress on its lock screen: **Live Activity**, in **Settings**, then **Downloads**, controls this.

The app does not wait for Wi-Fi. On mobile data, a download counts against your plan.

## If you leave the app

You can use other apps or lock the screen: the downloads go on. If you close the app:

- On Android, they go on. From Android 14, they also start again by themselves after the phone restarts.
- On an iPhone or iPad, they stop. Open the app again and they start again, the current video from the beginning.

## Choose the quality

The sheet starts with the quality from your settings, and with **Max** if that is **Auto**.

- **Max** downloads the file as it is on the server, unless your device cannot play it. It takes as much space as the original.
- A lower quality makes a smaller file. The server converts the video while you download it, which takes longer. The size shown is then an estimate, and the file only has the audio track you chose.

Before you tap **Download**, the sheet says what you will get: **Direct download, original file**, or **Will be transcoded** with the reason. For several episodes, it counts both. Tap the count to see which ones the server converts.

The original file keeps all its subtitles. A converted video comes with the text subtitles. Some subtitles are pictures, as on a Blu-ray: to have them in a converted video, choose them before you download, and the server draws them into the picture.

## Watch offline

Without a connection, or when your server does not answer, **Home** shows a **Go to Downloads** button. The rest of the time, the arrow at the top of **Home** opens the same list. The [audiobooks you have downloaded](./audiobooks.md#listen-offline) are there too. The songs are not: they stay in [their album](./music.md).

If you are connected and play a downloaded video from **Home** or your libraries, the app asks whether to play the downloaded file or to stream it. From **Downloads**, it always plays the file.

The app remembers where you stopped and tells the server by itself once it can reach it again. If you have watched the same video on another device since, the most recent position wins.

The buttons that [skip intros and credits](./skip-segments.md) work offline too, if the server knew these passages when you downloaded.

## Free up space

In **Downloads**:

- Press and hold a movie to delete it, or a show to delete all its downloaded episodes.
- To delete one episode, open the show, press and hold the episode, then tap **Delete download**.
- Tap the size at the top to find **Delete all movies**, **Delete all series** and **Delete all**.

The app asks before it deletes a movie, a show or everything.

**Settings**, then **Storage and cache**, shows how much space the app uses. **Delete all downloaded files** is there too.

The files are stored inside the app, so uninstalling it deletes them. On an iPhone or iPad, the Files app also shows them. On Android, other apps cannot see them.

## When it does not work

- "You are not allowed to download files": your account does not have this right. The person who runs the server can give it to you in the Jellyfin dashboard.
- "This item cannot be downloaded": it is not a video. This happens with a folder or a photo.
- "Download failed": the message says why. The app deletes the unfinished file, so start the download again.
  - The connection to the server dropped. Get closer to your Wi-Fi, or try again later.
  - The server could not convert the video. Try again, or choose **Max**.
  - There is not enough free space on your device.
  - The server refused to send the video. The number in the message helps the person who runs it.
