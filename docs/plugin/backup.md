---
title: Back up and restore
description: Save everything you set in the Streamyfin plugin in one file, put it back, and know what the backup of Jellyfin leaves out.
---

One file holds everything you set in the plugin. Make one before you update the plugin, before you move your server, and before you try something you may want to undo.

## Make a backup

1. Open the Jellyfin dashboard, then **Streamyfin**, then **Other**.
2. Under **Backup**, choose **Download a backup**.

The file is called `streamyfin-`, then the name of your server and the date. It contains:

- the settings of the app, the home screen and the notifications you chose
- the groups with their members, and what you chose for one user
- what each person chose for their own notifications, and the titles they are waiting for

It also contains your keys, such as the one of Seerr, and anyone who opens the file can read them. Keep it in a safe place, and do not attach it to a bug report.

The text of the **Yaml Editor** tab is not a backup: it has neither the groups nor what concerns one person.

## The backup of Jellyfin is not enough

The one you make in the dashboard, under **Backups**, takes nothing from the plugin. The page of the plugin says that only the groups and the settings of one user are missing from it, but the rest is missing too.

If you copy the folders of Jellyfin yourself, the plugin keeps its data in `streamyfin.db`, in the `data` folder. Stop Jellyfin before you copy it.

## Restore

A restore replaces what is there, and does not mix the two. If you may want to come back to what you have now, download a backup of it first.

1. In **Other**, choose **Restore from a file**, and confirm.
2. Choose the file. The page says what it restored.
3. Reload the page.

The server checks the whole file before it changes anything. If it refuses the file, the page says why, and your settings stay as they were.

A backup made by an older version may not have what each person chose for their notifications, or the titles they are waiting for. The server then keeps the ones it has.

## On another server

Install the plugin there, then restore the file.

- People are recognized by their Jellyfin identifier, not by their name. If you created the accounts again, they are new people for the plugin: the groups come back without them, and what you chose for one user is left out. The page says how many are missing.
- The libraries can have other identifiers too. Check the hidden libraries, and the rows of **Home** that show a single library.
- The phones and tablets that receive the notifications are not in the file. Each one registers by itself the next time the app starts.
