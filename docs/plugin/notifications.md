---
title: Choose what your server announces
description: Pick the events that send a notification, know who receives each one and in which language, and write the messages your own way.
---

The plugin can tell people when a movie arrives, and tell administrators when something goes wrong. The messages arrive in the app, on phones and tablets. The TV apps do not have notifications.

## Choose the events

1. Open the Jellyfin dashboard, then **Streamyfin**, then **Notifications**.
2. For each event, turn **Enabled** on or off.
3. Choose **Save changes**.

| Event | Who receives it |
| --- | --- |
| **Item added**: a movie or episodes arrive | Everyone who can open the library |
| **Awaited title**: a title someone was waiting for arrives | The people who asked for it, [in the app](../app/seerr.md#know-when-a-title-arrives) |
| **User locked out**: Jellyfin locks an account | Administrators, and the person |
| **Session started**: someone signs in | Administrators |
| **Playback started**: someone starts playing | Administrators |
| **Failed sign in**: a sign-in is refused | Administrators |
| **Scheduled task failed** | Administrators |
| **Plugin changed**: installed, updated or removed | Administrators |

On a new installation, they are all on. If you installed the plugin before the last three existed, those are off until you turn them on.

To send an event to other people, or to spare someone, use [Targeting](./targeting.md#their-notifications).

## What people can change

Each person chooses in the app [what they want to receive](../app/notifications.md), among what you send them. They can turn off a library or a show, or pause everything. They cannot turn on what you do not send.

## New movies and episodes

- **Enabled libraries** limits the messages to some libraries. Leave it empty for all of them.
- A message leaves one minute after the title arrives. For a season, each new episode starts that minute again: episodes less than a minute apart make one message.
- A file replaced by a better one is announced as updated, not as added.
- **Copies of a title within** avoids a second message when the same movie arrives in another library, in 4K for example. It is one hour at first.
- **Wait for the title's id** can delay a message, by ten minutes at most at first. It only happens when someone is waiting for a title, or was told about one recently, so that they do not receive two messages about it. With `0`, nothing waits.

## Too many messages

**Recent event threshold** is the time, in seconds, before the same event can send another message. It is there for five events: **Session started**, **Playback started**, **Scheduled task failed**, **Plugin changed** and **Failed sign in**. Without a value, it is 5 seconds, and 5 minutes for each address that fails to sign in.

## The language

Each device receives its messages in its own language. The plugin is translated into 29 languages besides English. A sentence that is not translated yet arrives in English.

## Write a message your own way

1. Under **Wording**, choose the sentence in the list, then **Write it differently**.
2. Enter the code of a language, such as `fr`, or leave it empty for all of them.
3. Write yours over the old one. Before version 0.72, the field loses the cursor after each letter: write the sentence in another window, then paste it. Keep the marks in braces, such as `{0}`: the plugin puts the name of the movie or the person there.
4. Choose **Save changes**.

## When nothing arrives

- The person has never opened the app on a phone or a tablet, or their phone blocks its notifications.
- They turned this event off, or paused everything. [Targeting](./targeting.md#their-notifications) shows what one person turned off.
- The server cannot reach the internet. The messages go through Expo, then through Apple or Google: see [Notifications and your privacy](../app/privacy.md#notifications).

If none of this explains it, [the log of the server says what left](./troubleshooting.md#a-notification-does-not-arrive).

To send your own messages, see [Send your own notifications](./send-notifications.md).
