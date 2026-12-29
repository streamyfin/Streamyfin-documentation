---
title: Streamystats, Marlin and other add-ons
description: What Streamystats, Marlin, KefinTweaks and Jellysearch add to Streamyfin, and where to turn them on.
---

Streamyfin works without any of these. They are separate projects that the person who runs the server installs, and Streamyfin can use them once they are there. For Seerr, see [Request movies and shows](./seerr.md).

They are all on one page. On a phone or a tablet, open the **More** tab, then **Settings**, then **Integrations**. On a TV, open **Settings**, then **Integrations**. There is no button to save: a choice applies right away, and an address once you have finished typing it.

If a line says **Disabled by admin**, the person who runs the server has made the choice for everyone.

## Streamystats

[Streamystats](https://github.com/fredrikburmester/streamystats) keeps statistics about what is watched on a Jellyfin server. In Streamyfin, it adds:

- movies and shows recommended for you, on **Home**
- **Watchlists**, for lists of things to watch that you can keep to yourself or share
- the lists that the server puts forward, on **Home**
- another search engine for movies and shows

Under **Streamystats**, enter its **URL**. Then turn on what you want on **Home**: **Movie recommendations**, **Series recommendations** or **Promoted watchlists**. These lines stay grayed out while there is no address.

**Watchlists** appears as soon as the address is saved, in the **More** tab on a phone and in a tab of its own on a TV. To remove it, turn on **Hide watchlists** in **Settings**, then **Interface**.

**Disable Streamystats** clears the address, turns off what depends on it and gives the search back to Jellyfin.

## Marlin

[Marlin](https://github.com/fredrikburmester/marlin-search) is a search engine for a Jellyfin library. It also looks in the descriptions, the actors and the studios, not only in the titles.

Under **Marlin**, enter its **URL**, then choose it as the [search engine](#choose-the-search-engine).

Marlin reads your library from time to time, so something just added to the server can take a while to appear.

## Choose the search engine

**Search engine**, under **Marlin**, sets what answers when you use **Search**: **Jellyfin**, **Marlin** or **Streamystats**. You can choose the last two once their address is filled in. An address alone does not change the search: you still have to choose.

Songs, albums and artists always use the search of Jellyfin.

## KefinTweaks

[KefinTweaks](https://github.com/ranaldsgift/KefinTweaks) changes the Jellyfin website, and has a watchlist of its own. Turn on **Enable watchlist integration** to find it in the app: open a library, then choose **Watchlist** in **Filter by**.

## Jellysearch

[Jellysearch](https://gitlab.com/DomiStyle/jellysearch) replaces the search of the server itself. There is nothing to turn on in the app.

## When it does not work

- **Search** finds nothing any more: the search engine you chose does not answer. To go back to the search of Jellyfin, choose **Jellyfin** in **Search engine**.
- "Couldn't load your watchlists": the app cannot reach Streamystats. Check its address, and that the service is running.
- The person who runs the server has just changed something: choose **Refresh settings from server** at the bottom of **Integrations**.
- The service is behind a login page: see [A server behind a login gateway](./behind-a-gateway.md#seerr-streamystats-and-marlin).
