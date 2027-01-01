---
title: Different settings for a group or one user
description: Give a group or one person other settings than everyone else, and know which one wins when several apply.
---

What you set in **Application** is for everyone. The **Targeting** tab gives other values to some people: a lower video quality for a group, a setting unlocked for one friend.

## Which one wins

The most precise one:

1. what you chose for one user;
2. then their group;
3. then everyone.

This is true for the value and for the lock together. A group can lock what is free for everyone, and it can also free what is locked for everyone.

When someone is in two groups that both set the same thing, the group with the higher **Priority** wins. Give two groups different priorities: with the same one, you cannot choose which wins.

## Make a group

1. Open the Jellyfin dashboard, then **Streamyfin**, then **Targeting**.
2. Choose **+ Group**, and give it a name and a priority.
3. Check its members.
4. Under **Current overrides**, choose a setting in the list, then **Add an override**.
5. Choose the value, then **Suggested** or **Locked**. They mean the same as [for everyone](./app-settings.md).
6. Choose **Save changes**.

![A setting locked on 15 for the group, with what everyone gets under it](/img/shots/plugin/targeting-1.webp)

A setting that is not in the list of the group follows what you chose for everyone.

To free a setting for the group when it is locked for everyone, add it and leave it on **Suggested**. **Chromecast quality** only has **Locked**: give the group another value instead.

## One user

Choose the person next to **One user**, then add settings the same way. Their list replaces nothing else: whatever is not in it follows their groups, then everyone.

## Their notifications

A group or a user can also receive other notifications than everyone. Under **What these people are told**, for each event, choose **Follows the level above**, **Send it to them** or **Do not send it**.

An event marked **names somebody else** contains the name of another account, and sometimes the address it came from. By default, only administrators receive it.

Before version 0.72, **Failed sign in**, **Scheduled task failed** and **Plugin changed** must also be on for everyone, in **Notifications**. Otherwise, **Send it to them** sends nothing.

For one user, the page also shows what they turned off themselves in the app. You cannot change that for them.

## Undo

- To remove one setting, use the cross on its line.
- To remove a group, choose **Delete this group**. Its members keep what their other groups and their own settings give them, and otherwise go back to what everyone has.
- For one user, the same button removes everything you chose for them. It asks first.

A locked value goes away at the next refresh of the app. A suggested value stays on the devices that received it, until the person changes it or you suggest another.

The app keeps its settings for the device, not for each account. If two people share a TV, a value suggested to the first is still there for the second. To avoid that, lock the setting.
