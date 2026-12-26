---
title: Translate Streamyfin
description: How to translate the app, the plugin and this site, and when your work reaches the people who use them.
---

The app and the plugin are translated on Crowdin, a website where you type the translation next to the English text. You do not need to know how to code.

## The app and the plugin

1. Open [the Streamyfin project](https://translate.streamyfin.app) and sign in to Crowdin. An account is free.
2. Choose your language.
3. Open a file and start with the texts that have no translation yet. The app is `en.json`, in the `translations` folder. The plugin is in the `jellyfin-plugin-streamyfin` folder.

If your language is not in the list, ask for it on [Discord](https://discord.streamyfin.app).

A few things to know:

- Keep what is between braces as it is. In `{{count}} accounts`, the app replaces `{{count}}` with a number.
- Keep it short. Most of these texts are buttons and menus on a small screen.
- Do not translate the names Streamyfin, Jellyfin, Seerr or Chromecast.
- A text without a translation is shown in English.

Your work comes back to the code every week, and people get it with the next version of the app or the plugin.

Do not edit the translated files in the repositories: Crowdin would replace your change.

## This site

This site does not use Crowdin. It exists in English and in French, and both are changed in a pull request: [write documentation](./documentation.md#translate-into-french) explains how.
