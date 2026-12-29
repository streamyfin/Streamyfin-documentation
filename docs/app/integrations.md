---
title: Streamystats, Marlin and other add-ons
description: What Streamystats, Marlin, KefinTweaks and Jellysearch add to Streamyfin, and where to turn them on.
---

Streamyfin works without any of these. They are separate projects that the person who runs the server installs, and Streamyfin can use them once they are there. For Seerr, see [Request movies and shows](./seerr.md).

On a phone or a tablet, they are in **Settings**, then **Plugins**. If a line says **Disabled by admin**, the person who runs the server has made the choice for everyone.

## Streamystats

[Streamystats](https://github.com/fredrikburmester/streamystats) keeps statistics about what is watched on a Jellyfin server. In Streamyfin, it adds:

- movies and shows recommended for you, on **Home**
- a **Watchlists** tab, for lists of things to watch that you can keep to yourself or share
- the lists that the server puts forward, on **Home**
- another search engine for movies and shows

Open **Streamystats**, enter its **URL**, turn on what you want and tap **Save**. The **Watchlists** tab appears as soon as the address is saved. **Hide watchlists tab** removes it.

## Marlin

[Marlin](https://github.com/fredrikburmester/marlin-search) is a search engine for a Jellyfin library. It also looks in the descriptions, the actors and the studios, not only in the titles.

Open **Marlin Search**, turn on **Enable Marlin search**, enter its **URL** and tap **Save**. You cannot use it at the same time as Streamystats: its switch stays off while the app has a Streamystats address.

Marlin reads your library from time to time, so something just added to the server can take a while to appear.

## KefinTweaks

[KefinTweaks](https://github.com/ranaldsgift/KefinTweaks) changes the Jellyfin website, and has a watchlist of its own. Turn on **Enable watchlist integration** to find it in the app: open a library, then choose **Watchlist** in **Filter by**.

## Jellysearch

[Jellysearch](https://gitlab.com/DomiStyle/jellysearch) replaces the search of the server itself. There is nothing to turn on in the app.

## On a TV

The TV apps have no page for these add-ons. The rows of Streamystats and the **Watchlists** tab appear if the server gives the address, with the [Streamyfin plugin](../plugin/index.md).

## When it does not work

- **Search** finds nothing any more: the search engine you chose does not answer. To go back to the search of Jellyfin, turn off **Enable Marlin search**, or turn off **Use for search** in **Streamystats** and tap **Save**. Songs, albums and artists always use the search of Jellyfin.
- The person who runs the server has just changed something: tap **Refresh settings from server** at the bottom of **Plugins**.
- The service is behind a login page: see [A server behind a login gateway](./behind-a-gateway.md#seerr-streamystats-and-marlin).
