---
title: Install and update
description: Add the Streamyfin plugin to Jellyfin, keep it up to date, try a test version, and go back to an older one.
---

You need Jellyfin 10.11.9 or later, or Jellyfin 12, and an administrator account. An older server refuses the plugin and keeps running without it.

## Install

1. Open the Jellyfin dashboard, then **Plugins**.
2. Choose **Manage Repositories**, then **New Repository**.
3. Give it a name, `Streamyfin` for example, and this address:

   ```
   https://raw.githubusercontent.com/streamyfin/jellyfin-plugin-streamyfin/main/manifest.json
   ```

4. Choose **Add**, and go back to **Plugins**.
5. The page only shows the plugins you already have. Choose **Available**, then **Streamyfin**.
6. Choose **Install**, and confirm. Jellyfin warns you, as it does for every plugin that is not its own.
7. Restart Jellyfin.

**Streamyfin** is now in the menu of the dashboard, under **Plugins**. If you do not see it, wait a minute and reload the page.

The same address works for Jellyfin 10.11 and for Jellyfin 12: your server takes the version made for it. You have nothing to change when you move from one to the other.

If your server cannot reach the internet, [install the plugin by hand](https://github.com/streamyfin/jellyfin-plugin-streamyfin#by-hand). Follow every step: without its `meta.json` file, the plugin works but never gets an update.

## Update

Jellyfin looks for updates when it starts and once a day, and installs them by itself. A new version is used after the next restart.

Before an update:

- Back up your Jellyfin server, as before any update.
- In the plugin, open **Other** and choose **Download a backup**: [the backup of Jellyfin takes nothing from the plugin](./backup.md). The file also contains your Seerr key: keep it in a safe place.
- Read the [notes of the new version](https://github.com/streamyfin/jellyfin-plugin-streamyfin/releases).

## Try a test version

Test versions come out before the real ones, and can break something that worked. Add this second address, the same way as the first:

```
https://raw.githubusercontent.com/streamyfin/jellyfin-plugin-streamyfin/main/manifest-unstable.json
```

To stop, remove that repository. You keep the test version until the next real one, which replaces it like any update.

## Go back to an older version

1. In the plugin, open **Other** and choose **Download a backup**.
2. If **Home** in the plugin has a row of upcoming episodes, remove it first. A version older than 0.71 cannot save a home screen that has one.
3. If you added the address of the test versions, remove it.
4. In **Plugins**, open **Streamyfin**, choose **Uninstall**, and restart Jellyfin.
5. Open **Streamyfin** again, under **Available**. In **Revision History**, open the version you want and choose **Install**. Recent versions are there twice, once for each version of Jellyfin: take either one, your server installs the right one.
6. In the `plugins` folder of Jellyfin, open the one of that version, then `meta.json`, and set `"autoUpdate": false`. Without this, Jellyfin installs the newest version again as soon as it starts.
7. Restart Jellyfin.

This version stays until you install another one yourself, from the same page.

Going back to 0.70 keeps your settings and your groups, except what only 0.71 knows: the **Audiobooks** settings, **Player gestures**, **Chromecast quality** and **Cast receiver**. Version 0.70 ignores them, and erases them the first time you save. Once you are back on 0.71, [restore your backup](./backup.md#restore) to find them again.

To know what you keep when you go back to 0.68, read [the instructions of the plugin](https://github.com/streamyfin/jellyfin-plugin-streamyfin#going-back-to-06810).
