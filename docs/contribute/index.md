---
title: Where to start
description: The ways to help Streamyfin with code, translations or documentation, and where each project lives.
---

Streamyfin is written by volunteers, and you do not have to be a developer to help.

## Pick what suits you

- **Translate.** The app and the plugin are translated in your browser, with nothing to install: [translate Streamyfin](./translate.md).
- **Write documentation.** Fix a sentence on this site or add a page: [write documentation](./documentation.md).
- **Write code.** [Work on the app](./app.md) if you know TypeScript and React, or [work on the plugin](./plugin.md) if you know C# and Jellyfin.

A good bug report helps too. Use the [issue form](https://github.com/streamyfin/streamyfin/issues/new/choose) of the app, and look for an existing report first.

## Where things live

| Repository | What it holds |
| --- | --- |
| [streamyfin](https://github.com/streamyfin/streamyfin) | The app, for phones, tablets and TVs |
| [jellyfin-plugin-streamyfin](https://github.com/streamyfin/jellyfin-plugin-streamyfin) | The plugin for the Jellyfin server |
| [streamyfin-cast](https://github.com/streamyfin/streamyfin-cast) | The page a Chromecast opens when the app casts to it |
| [Streamyfin-documentation](https://github.com/streamyfin/Streamyfin-documentation) | This site |

## Rules shared by the app and the plugin

- Talk about a big change before you write it, in an issue or on [Discord](https://discord.streamyfin.app).
- Branch from `develop`, and open your pull request against `develop`.
- Give the pull request a [Conventional Commits](https://www.conventionalcommits.org) title, such as `fix(player): keep the resume point when exiting`.
- Remove passwords, tokens and server addresses from logs, screenshots and recordings before you share them.
- Report a security problem in private, as the [security policy](https://github.com/streamyfin/streamyfin/blob/develop/SECURITY.md) explains.

The pages of this section describe `develop`, the code being worked on. The rest of the site describes the published versions.
