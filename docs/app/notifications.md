---
title: Choose your notifications
description: Pick what your server tells you about, follow only your shows, turn one show off, pause everything and find out why nothing arrives.
---

On a phone or a tablet, your server can tell you when an episode arrives, or when someone approves your request. The TV apps do not have notifications.

## What you need

- Your server has the [Streamyfin plugin](../plugin/index.md). You can choose your notifications from version 0.70 of the plugin. With an older one, the person who runs the server chooses for you.
- Your phone allows notifications for Streamyfin. The app asks once, the first time you open it.

The person who runs the server decides what it can announce. The app only shows what can reach you, so you may not see everything that is on this page.

## Choose what you receive

Open the **More** tab, then **Settings**, then **Notifications**. Your choices are saved at once and follow your account on all your devices.

- **New movies and episodes** tells you what arrives on the server. Under it, each library that the server announces and that you can open has its own switch.
- **Your favorite shows** and **Shows you started** tell you about new episodes of these shows. One episode that you have begun is enough for a show to count as started.
- **Your requests** tells you when a request you made in [Seerr](./seerr.md) is approved, declined or available.
- **A title you're waiting for arrives** is for the titles you chose on [their Seerr page](./seerr.md#know-when-a-title-arrives). They are listed further down in **Notifications**, where **Stop waiting** removes one.
- **Your account gets locked** tells you that Jellyfin has locked your account, for example after several wrong passwords.

## Hear only about your shows

Turn off **New movies and episodes**, and leave **Your favorite shows** or **Shows you started** on. You then receive only the new episodes of these shows, even if they are in a library that you turned off.

## Turn off one show

A notification about new episodes has a **Turn off for this show** button. On an iPhone or iPad, press and hold the notification to see it. On Android, expand the notification.

The show then stays silent, even if it is one of your favorites. To hear about it again, open **Notifications** in the settings and tap **Turn back on** next to it, under **Shows turned off**.

If you use several accounts or several servers, check which one the app is connected to before you tap a button in a notification. The button changes the choices of that account, even if the notification came from another one.

## Pause everything

Tap **Pause notifications** and choose **1 hour**, **8 hours**, **24 hours** or **Until I turn it back on**. Most notifications also have a **Pause for 8 hours** button. To end the pause sooner, choose **Off**.

What happens during a pause is not announced afterwards. There is one exception: if a title you are waiting for arrives, you are told when the pause ends.

The pause does not stop the notifications about [your downloads](./downloads.md): they come from the app, not from the server.

## Open a notification

Tap a notification about a movie or an episode to open its page. If it is about several episodes, it opens the show. On Android, it can also have a poster.

## Change the sound

On Android, tap **Sound and vibration**. The settings of your phone open, and you can change **New on the server**, **Your requests**, **Your account** and **Server alerts** separately.

On an iPhone or iPad, all the notifications of the app share the same sound settings, in the settings of the device.

## If you run the server

An administrator also has **Server alerts**:

- **New requests**: a Seerr request waits for approval, was approved automatically, or failed.
- **Someone signs in**
- **Someone starts playing**
- **A sign-in fails**
- **A scheduled task fails**
- **A plugin changes**

For an administrator, the icon of the app can also have a number: how many devices are playing something from the server. The phone updates it from time to time, so it can be late.

You choose what the server announces, and to whom, in the settings of [the plugin](../plugin/index.md).

## When nothing arrives

- **Notifications** is not in the settings: the server has no Streamyfin plugin, its version is older than 0.70, or the server did not answer. Ask the person who runs it.
- The page says "Notifications are off for Streamyfin": your phone blocks them. Tap **Open Settings** and allow them.
- A choice is not on the page: the server does not send this kind of notification to your account.
- **Pause notifications** does not say **Off**: a pause is still on.

To know which services a notification goes through, see [Notifications and your privacy](./privacy.md#notifications).
