---
title: What the plugin does
description: What the Streamyfin plugin adds to your Jellyfin server, what the app does without it, and which versions work together.
---

The [Streamyfin plugin](https://github.com/streamyfin/jellyfin-plugin-streamyfin) is for the person who runs the Jellyfin server. It sets up the app for everyone, and lets the server send notifications.

The app works without it. People can then sign in, watch, download and cast, and each of them chooses their own settings.

## What it adds

- The settings of the app, for everyone. You propose a value or you lock it, and it arrives on every device. See [Set up the app for everyone](./app-settings.md).
- Different settings for some people. A group, or one user, can have values of their own. See [Different settings for a group or one user](./targeting.md).
- Your own home screen. You choose the rows of **Home** in the app, and their order.
- Notifications. New movies and episodes, what people are watching, and alerts for administrators. People receive them [on a phone or a tablet](../app/notifications.md).
- Other services. You give the address of Seerr, Streamystats or Marlin once, and nobody has to type it.

The guides for the home screen, the notifications and the other services are not written yet. Until then, read [the notifications guide](https://github.com/streamyfin/jellyfin-plugin-streamyfin/blob/main/NOTIFICATIONS.md) and [the examples](https://github.com/streamyfin/jellyfin-plugin-streamyfin#configuration-examples) in its repository.

## What you need

- Jellyfin 10.11.9 or later, or Jellyfin 12.
- An administrator account on that server.
- The app in version 0.55.0 or later on the devices. Some settings need 0.56.0.

Then [install it](./install.md).

## Where it is

Open the Jellyfin dashboard. **Streamyfin** is in the menu on the left, under **Plugins**. It has six tabs:

| Tab | What it is for |
| --- | --- |
| **Application** | The settings of the app, for everyone |
| **Home** | The rows of the home screen |
| **Targeting** | Settings and notifications for a group or one user |
| **Notifications** | What the server announces, and to whom |
| **Other** | The tab that opens first, and the backup |
| **Yaml Editor** | The whole configuration as text |

These pages are in English only, whatever the language of your dashboard.
