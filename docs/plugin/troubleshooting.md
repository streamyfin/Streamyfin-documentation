---
title: When the plugin misbehaves
description: What to check when the Streamyfin plugin does not load, when a setting does not reach the app or when a notification does not arrive.
---

## The plugin does not load

### It is not in the list of plugins to install

Your server is older than Jellyfin 10.11.9, and the list hides what it cannot run. Update Jellyfin first.

### It is installed, but not in the menu of the dashboard

Open **Plugins**, then **Streamyfin**, and look at **Status**:

| Status | What to do |
| --- | --- |
| `Restart` | Restart Jellyfin. |
| `Disabled` | Turn on **Enable plugin**, and restart Jellyfin. |
| `NotSupported` | This version of the plugin needs a more recent Jellyfin. If you installed it by hand, check that you took the file made for your version. |
| `Malfunctioned` | It stopped while starting. [The log](#get-the-log) says why: look for `Streamyfin`. |

### Jellyfin no longer starts

The log of Jellyfin stops in the middle of the plugins it loads. Version 0.70 could do this after a start that was interrupted. Version 0.71 fixes it:

1. Stop Jellyfin.
2. Move the folder whose name starts with `Streamyfin_` out of the `plugins` folder of Jellyfin.
3. Start Jellyfin, and [install the plugin again](./install.md#install).

Your settings are not in that folder, so you find them again.

## A page of the plugin does not open

"The settings could not be loaded" is followed by the reason:

- A number from 500 up: the log of the server says more.
- "the browser could not read a script or an answer": update your browser, or try another one. If you go through a reverse proxy, open the dashboard with the local address of the server.
- Anything else: open the console of your browser, with F12 on most of them. The lines in red say what is missing.

## "Nothing was saved"

The rest of the message says why:

- "the Yaml cannot be read at line": look at that line in **Yaml Editor**. Most of the time, it does not start under the one above, or the same key is there twice.
- "the configuration was changed": someone else saved, or you did in another tab. Your changes are still on the page, and [you can save again](./app-settings.md#when-two-administrators-change-something). In **Yaml Editor**, saving again replaces what the other person did.
- "the configuration could not be read from the server": reload the page.

## A setting does not reach the app

1. In the plugin, check that the bottom of the page says "Nothing to save".
2. In the app, open **Settings**, then **Integrations**, and choose **Refresh settings from server**.
3. Look at its state. **Free** sends nothing. **Suggested** is written once, and what the person chose after that stays. Only **Locked** keeps your value in place. See [What to know before you choose](./app-settings.md#what-to-know-before-you-choose).
4. Look in **Targeting**: what you chose for a group or for one user [goes before what you chose for everyone](./targeting.md#which-one-wins).
5. Check the version of the app. [Some settings need 0.56.0](./app-settings.md#settings-that-need-a-recent-app).

## A notification does not arrive

Start with [the usual reasons](./notifications.md#when-nothing-arrives). Then make the event happen again, and look for one of these lines in the log:

| In the log | What it means |
| --- | --- |
| `currently disabled` | The event is off in the plugin, for everyone and in **Targeting**. When **Item added** is off, the log says nothing. |
| `are off` | **Failed sign in**, **Scheduled task failed** or **Plugin changed** is off in the plugin, for everyone and in **Targeting**. Before version 0.72, [turning them on in **Targeting** is not enough](./targeting.md#their-notifications). |
| `currently not enabled for notifications` | The new title is in a library you did not choose. |
| `Nobody is to be told about` | Nobody who should receive it has opened the app on a phone or a tablet, or they turned it off, or [**Targeting** says not to send it to them](./targeting.md#their-notifications). |
| `Sending 1 notification(s) to 1 device(s)` | The message left your server. If there is no error after it, look at the settings of the phone. |
| `Expo refused the request` | The service that delivers the messages did not take it. The end of the line says why. |

To test without waiting for an event, [send a message yourself](./send-notifications.md#send-a-message). [The answer](./send-notifications.md#what-the-server-answers) says whether it left.

## Get the log

Open the Jellyfin dashboard, then **Logs**, and open the most recent file whose name starts with `log_`. Get it right after the problem: the lines that matter are around that time.

## Report a problem

If the dashboard is right and only the app is wrong, see [When something goes wrong](../app/troubleshooting.md) in the app.

1. For a question, ask on [Discord](https://discord.streamyfin.app).
2. Look for your problem in the [reports that are already there](https://github.com/streamyfin/jellyfin-plugin-streamyfin/issues?q=is%3Aissue).
3. If it is not there, fill in [the bug report form](https://github.com/streamyfin/jellyfin-plugin-streamyfin/issues/new?template=bug.yml). It needs a GitHub account.

The form asks for the version of the plugin and the one of Jellyfin, how Jellyfin runs, the lines of the log and your other plugins. A plugin can break another one, so list them all.

What you send is public. Remove the names of your users, the addresses and the keys.
