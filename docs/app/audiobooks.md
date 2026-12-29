---
title: Audiobooks
description: Listen to the audiobooks of your Jellyfin server on your phone or tablet, with chapters, bookmarks, speed and a sleep timer, online or offline.
---

If your server has a library of books, open it from **Library**, or [give it its own tab](./home-and-libraries.md#a-tab-for-one-library). Streamyfin plays the audiobooks in it. It does not show books to read. Audiobooks are in the apps for phones and tablets, not in the TV apps.

The library has three tabs:

- **Listen now** has the books you have started, the last ones added, and those on your phone.
- **Books** lists everything. Look for a title, an author or a narrator at the top. The button next to it changes the order, or shows only the books that are **Not started**, **In progress** or **Finished**.
- **Authors** has the books of each author.

The **Search** tab of the app does not look for audiobooks.

## Listen

Open a book and tap **Play**, or tap one of its **Chapters** to start there. The book goes on when you leave the app, and you can control it from the lock screen. In the app, tap the small bar at the bottom of the screen to open the player.

![The page of a book, with Play, the arrow that downloads it and its chapters](/img/shots/app/audiobooks-1.webp)

In the player:

- The line shows the current chapter. Two buttons go to the previous or the next one.
- Two others go back 15 seconds or forward 30. You can choose [other values](./settings.md#audiobookSkipBackSeconds).
- The speed goes from 0.5x to 3x, and stays the same for your next books.
- The moon stops the book after a time, from 5 to 90 minutes, or at the **End of chapter**. The sound fades out during the last seconds.

![The audiobook player, with the chapter, the speed, the moon and the button of the panel](/img/shots/app/audiobooks-2.webp)

After a pause of a minute or more, the book starts again a few seconds earlier, so that you can find your place. To stop that, turn off [**Rewind on resume**](./settings.md#audiobookAutoRewind).

### Mark a moment

Tap the bookmark in the player. Your bookmarks are on the page of the book, and in the panel of the player with the chapters. Tap one to listen from there.

Bookmarks stay on your phone. They are not on your other devices, and you lose them if you delete the app.

### Choose the next book

Press and hold a book, or tap the three dots on its page, then choose **Play next** or **Add to queue**. The panel of the player shows the books that follow.

## Go on from another device

The app tells your server where you stopped, so you can go on from another device. If you listened without a connection, it does so once it can reach the server again.

A book that you have heard to the end is **Finished**. You can change that in the menu of the book, with **Mark as finished** or **Mark as not finished**.

## Listen offline

On the page of a book, tap the arrow next to **Play**. A green check mark shows that the book is on your phone. You find it in **Listen now**, and in [**Downloads**](./downloads.md#watch-offline).

To delete it, tap the check mark. To delete them all, open **Settings**, then **Audiobooks**, and tap **Delete downloaded audiobooks**.

If there is no arrow, your account is not allowed to download from this server.

## On a Chromecast

You can send a book to [a Chromecast](./chromecast.md), except an M4B: that one plays on your phone.

## If you run the server

In Jellyfin, audiobooks go in a library of the type Books. When a book is in several files, the app puts them together:

- Put each book in its own folder. The files of a folder that have the same album tag make one book. Folders named CD 1 or Disc 2 inside it are part of the same book.
- The author comes from the album artist tag, and the narrator from the composer tag, unless Jellyfin knows them already.

If a book appears several times, its files have different albums, or they are at the root of the library without one.
