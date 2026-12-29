---
title: Home, libraries and search
description: Find something to watch from the home screen, your libraries, the search and your favorites, and choose what they show.
---

The app opens on **Home**. On a phone or a tablet, the other tabs are **Library**, **Search** and **More**, which holds [everything else](#more-tabs). You can [give one library a tab of its own](#a-tab-for-one-library).

On a TV, the tabs are at the top of the screen, and [some pages work differently](./tv.md).

## Home

The home screen shows, from top to bottom:

- a carousel of titles to start or resume;
- **Continue watching**: what you started and did not finish;
- **Next up**: the next episode of the shows you follow;
- one row per library with its latest additions;
- **Suggested movies**.

Pull the screen down to refresh it. The person who runs the server can replace these rows with others, with [the Streamyfin plugin](../plugin/index.md).

On a phone or a tablet, the arrow at the top of the screen opens [your downloads](./downloads.md). On the other side, one button [plays on another device](./chromecast.md), and the **SyncPlay** button starts or joins a group that [watches together](./syncplay.md). The person who runs the server decides which accounts can use SyncPlay.

### Change what it shows

On a phone or a tablet, open the **More** tab, then **Settings**, then **Home**. On a TV, open **Settings**, then **Home**.

- **Hero carousel** shows or hides the large carousel. On a phone or a tablet, the two lines below it leave out some rows, or movies or TV shows.
- **Merge Continue watching & Next up** makes one row out of the two.
- **Upcoming episodes on home** adds a row with the episodes about to air. It is off at first.

To remove a library from the home screen and from the **Library** tab, open **Settings**, then **Interface**, then **Hide libraries**. This changes this device only.

## Libraries

**Library** lists the libraries your account can open. The button at the top of the list changes how they look: **Row** or **List**, **Poster** or **Cover**, with or without titles and counts.

If a library is missing, check **Hide libraries** first. If it is not hidden there, your account has no access to it: ask the person who runs the server.

### Sort and filter

The buttons above the posters sort and filter the library:

- The first one shows how the list is sorted. Tap it to choose another order. Tap the same order again to reverse it.
- **Genres**, **Years**, **Tags** and **Official ratings** accept several choices at once.
- **Audio languages** and **Subtitle languages** only appear with Jellyfin 12 or later.
- **Filter by** keeps what you have not watched, or your favorites, for example.

The cross that appears next to them removes the filters.

When the list is sorted by name, the letters on the right take you to a part of the alphabet. They do not appear if your server runs Jellyfin 10.11.0, 10.11.1 or 10.11.2.

### Play a whole library

In a library of movies or videos, the two buttons at the top play everything or shuffle it. They follow the filters you set.

In a library of TV shows, **Upcoming** lists the episodes about to air.

### Collections and playlists

With Jellyfin 12 or later, a library that has collections or playlists shows them in tabs above the posters.

### A tab for one library {#a-tab-for-one-library}

In the **Library** tab, press and hold a library, then tap **Show in tab bar**. It gets its own tab, next to **Library**. Only one library can have one: choosing another replaces it. To remove it, press and hold the library again.

The same choice is in **Settings**, then **Interface**, under **Library in the tab bar**. The TV apps do not have it.

## Search

Type a few letters: results come as you type, grouped by movies, series, episodes, collections, actors, studios, artists, albums, songs and playlists. The button above them sorts the results.

If your server is connected to [Seerr](./seerr.md), two buttons let you choose where to search: **Library** for what is on the server, **Discover** for what you can request.

## Favorites

Tap the heart on the page of a movie, a show or an episode to add it to **Favorites**, in the **More** tab. On a TV, **Favorites** is a tab at the top.

Favorites belong to your Jellyfin account, so you find them on your other devices too.

## What the More tab holds {#more-tabs}

- **Favorites**.
- **Watchlists**, which needs [Streamystats](./integrations.md), a separate service that the person who runs the server installs. It appears once its address is set in the app, unless **Hide watchlists** is on in **Settings**, then **Interface**. On a TV, it is a tab at the top.
- **Custom links**: the links that the server adds to the menu of the Jellyfin web page. They appear if you turn on **Show custom menu links** in **Settings**, then **Interface**. The TV apps do not have them.
- **Sessions**: who is watching on the server. Only administrators see it.
- **Settings**.
