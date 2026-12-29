---
title: When something goes wrong
description: What to check first, where to find help for each part of the app, how to get the logs and how to report a bug.
---

## Check this first

1. Update the app. Bugs are fixed in the latest version only. **App version** is in **Settings**, then **About**.
2. Open the address of your server in the browser of the same device. If Jellyfin does not answer there either, the problem is the network or the server, not the app.
3. If only the video is wrong, try the other player, [on a phone or a tablet](./player.md#two-sets-of-controls) or [on a TV](./tv.md#choose-the-player). Then try a lower [quality](./player.md#quality).

## Find your problem

- The app does not connect to your server: [Connect to your server](./connect.md#when-it-does-not-connect), or [A server behind a login gateway](./behind-a-gateway.md#what-does-not-work).
- "Your saved session has expired": your server no longer accepts the account saved on this device. Sign in again.
- The TV does not sign in: [Sign in on a TV](./sign-in-on-tv.md#when-it-does-not-work).
- A library is missing: [Libraries](./home-and-libraries.md#libraries).
- There is no button to skip the intro: [Skip intros and credits](./skip-segments.md#when-the-button-does-not-appear).
- There are no subtitles in your language: [Find missing subtitles online](./subtitles-and-audio.md#find-missing-subtitles-online).
- A download fails or disappears: [Download and watch offline](./downloads.md#when-it-does-not-work).
- A video that comes from another server does not play, from a `.strm` file for example: the player refuses an https address whose certificate your device does not trust. The person who runs that server has to fix the certificate.
- The Chromecast does not appear or does not play: [Cast to a TV](./chromecast.md#when-it-does-not-work).
- A request to Seerr fails: [Request movies and shows](./seerr.md#when-it-does-not-work).
- The search finds nothing: [Streamystats, Marlin and other add-ons](./integrations.md#when-it-does-not-work).
- A setting says **Disabled by admin**: the person who runs the server has made this choice for everyone. Ask them to change it.

## Get the logs

The app writes down what it does and keeps the last 250 entries on your device. Get them right after the problem, before new entries replace them.

On a phone or a tablet:

1. Open the **More** tab, then **Settings**, then **Logs and diagnostics**, then **Logs**.
2. Tap **Export logs** at the top, then choose where to send the file. It is called `logs.txt`.

The file contains what the list shows, so leave every **Level** selected. To take a single entry, tap it, then tap **Copy**. Only the entries with more details open.

Read the file before you share it. The app removes the access keys, and the passwords written inside an address, but the addresses stay in it: the one of your server, and those of other services, such as Seerr or Streamystats, when your server gives them to the app. The name of your server can be there too.

On a TV, the logs are in the same place, in **Settings**, then **Logs and diagnostics**. You can read them there but not export them: take a photo of the entries that matter.

On an iPhone, an iPad or an Apple TV, the logs also contain the messages of the player. On Android they do not, so a playback problem needs the [technical details](./player.md#technical-details) too.

## Report a bug

1. For a question or some help, ask on [Discord](https://discord.streamyfin.app). GitHub is for bugs.
2. Look for your bug in the [reports that are already there](https://github.com/streamyfin/streamyfin/issues). If you find it, add what you know.
3. If it is not there, fill in [the bug report form](https://github.com/streamyfin/streamyfin/issues/new?template=issue_report.yml). It needs a GitHub account. Write one report per bug.

The form asks for:

- what happened, and what you expected
- the steps that make it happen again
- your device and the version of its system
- the version of Streamyfin
- the version of Jellyfin, and how you reach your server: at home, from outside or through a VPN
- a screenshot or a video, and the logs, if you have them

Everything you send is public. Remove the address of your server, the keys and the usernames. The top of **Settings** shows your name and the address of your server, so leave it out of your screenshots. Never share what **Copy token** copies: it gives access to your account.

A security problem is not reported there: see [how to do it](./privacy.md#report-a-security-problem).
