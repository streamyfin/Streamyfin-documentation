---
title: What the app sends, and to whom
description: What leaves your device when you use Streamyfin, who receives it, and how to turn each thing off.
---

Streamyfin has no accounts and no server of its own. It talks to your Jellyfin server and to the services you add. A few other services receive something too. This page lists them, with what they receive and how to stop it. It was written from the [source code](https://github.com/streamyfin/streamyfin) of the app.

## Your Jellyfin server

Your server receives your username and your password when you sign in, the name of your device, the version of the app, what you play and where you stop. The person who runs the server can see what you play.

When you log out, the app also asks your server to end the session, so its key stops working. If your server does not answer at that moment, the key stays valid there. The app keeps the session only for an account saved with **No protection** or with a **PIN code**, to sign you in again with it.

## The services you add

These receive something only when their address is in the app. You enter it, or the person who runs your server does it for everyone:

- [Seerr](./seerr.md) receives your searches and your requests. It also receives your Jellyfin username and password, unless the app signs in without them, with Quick Connect or an API key.
- The pictures in **Discover** come from [TMDB](https://www.themoviedb.org), which then sees your IP address, unless the person who runs Seerr made it keep a copy of them.
- [Streamystats](./integrations.md#streamystats) receives the key of your Jellyfin session, and what you type in **Search** if you chose it as the search engine.
- [Marlin](./integrations.md#marlin) receives what you type in **Search**, if you chose it as the search engine.

## The other services

### Crash reports

When the app crashes or meets an error, it sends a report to its developers through [Sentry](https://sentry.io), on servers in Germany. The report contains:

- the error, and the last technical messages of the app
- the model of your device, the version of its system and the version of the app
- sometimes, the identifier that your server gives to a video
- if you opened a notification just before, its title, where some servers put the name of the movie or the show

The app takes out the address of your server, the access keys and the names of media files. It does not record your screen or the buttons you tap.

Sentry also receives a signal when you use the app, which says whether it crashed. The developers use it to know how many sessions go well.

This is on at first. Turn off **Crash reports**, in **Settings**, then **Logs and diagnostics**, to stop both. The welcome screen of the app has the same switch. If it says **Disabled by admin**, the person who runs the server has made this choice for everyone.

### Awards

On the page of a movie or a show, the app asks [Wikidata](https://www.wikidata.org) for its awards. It sends the IMDb number of the title. Like any website, Wikidata also sees your IP address.

This is on at first. Turn off **Awards from Wikidata**, in **Settings**, then **Integrations**, to stop it.

### Notifications

On a phone or a tablet, if you allow notifications, the app asks [Expo](https://expo.dev), the service that delivers them, for an address for your device. It then gives this address to your Jellyfin server, with the language of the app. It does so even if your server never sends a notification.

If your server has [the Streamyfin plugin](../plugin/index.md), its notifications go through Expo, then through Apple or Google. Their text can contain the title of a movie or the name of an account. A poster in a notification also gives them the address of your server, unless you reach it with [custom headers](./behind-a-gateway.md).

To receive fewer of them, [choose the ones you want](./notifications.md). To stop them all, refuse notifications for Streamyfin in the settings of your phone. If you had allowed them before, this only hides them: your server keeps the address and can still send their text to Expo. To have the address removed too, close the app completely, open it again and sign out. The app then asks your server to forget it, which works only if the server answers at that moment. You can sign in again afterwards.

### OpenSubtitles

This concerns you only if the app has [an API key](./settings.md#openSubtitlesApiKey): the one you entered, or one that the person who runs the server gives to everyone with the plugin. When your server cannot find subtitles, the app asks OpenSubtitles directly. It sends the key, the language, and the IMDb number of the title, or its name and its year. For an episode, it also sends the season and episode numbers.

Turn off **Search OpenSubtitles**, in **Settings**, then **Audio & subtitles**, to stop it. The key stays in the app.

### Chromecast

When you [cast a video or a song](./chromecast.md), the app gives the Chromecast its title, its summary if it has one, a picture, and its address on your server with the key that opens it. The Chromecast then fetches it from your server.

### Trailers and links

A trailer opens outside the app, on YouTube for example. The links that your server adds under **Custom links** open their own website, in the browser.

## What stays on your device

- Your location. The app asks for it only to read the name of your Wi-Fi network, when you use [a local address at home](./connect.md#use-a-local-address-at-home).
- The camera. The app opens it only to scan the code of [a TV that signs in](./sign-in-on-tv.md), and keeps no picture.
- The [logs](./troubleshooting.md#get-the-logs), until you export them. Only their last messages go with a crash report, cleaned as described above.

## Report a security problem

Do not open a public report. Write to [developer@streamyfin.app](mailto:developer@streamyfin.app). The [security policy](https://github.com/streamyfin/streamyfin/security/policy) says what to put in the message.
