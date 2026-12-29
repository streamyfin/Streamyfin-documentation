---
title: Connect Seerr, Streamystats and Marlin
description: Give the app the addresses of Seerr, Streamystats and Marlin once for everyone, test them, and know who receives the Seerr key.
---

These three services are separate projects that you install yourself. Once you give their address to the plugin, nobody has to type it in the app.

## Give an address

1. Open the Jellyfin dashboard, then **Streamyfin**, then **Application**.
2. In **Plugins**, find the service and enter its address.
3. Choose **Test**. The server tries the address and says what answered.
4. Choose **Suggested** or **Locked**. They mean the same as [for the other settings](./app-settings.md).
5. Choose **Save changes**.

The test runs from the server, but the app calls the service from the phone. Enter an address that also works from outside if people use the app away from home, not `localhost`.

## Seerr

With [Seerr](https://github.com/seerr-team/seerr), people [request movies and shows](../app/seerr.md) in the app. Fill in **Seerr server URL**. In Seerr, sign-in with Jellyfin accounts must be on.

This is the only way to have Seerr on a TV: the TV apps have no field for its address.

The app signs people in by itself. To let them do it, turn off **Sign in to Seerr automatically**.

### The API key of Seerr

You can leave **Seerr API key** empty. This key gives full control over Seerr.

Since version 0.70, the plugin sends it to administrators only. It signs them in to Seerr without a password, and changes nothing for the others. The text next to the field says that every user can read the key: that was true before 0.70.

If you filled it in with an older version, the devices of your users may have kept it. Create a new key in Seerr, under **Settings**, then **General**. Then enter it in **Seerr API key**, or empty that field.

To send the messages of Seerr to the app, see [Send your own notifications](./send-notifications.md#seerr).

## Streamystats

[Streamystats](https://github.com/fredrikburmester/streamystats) suggests movies and shows from what each person has watched. Fill in **Streamystats server URL**, then turn on what you want on **Home**:

- **Streamystats movie recommendations**
- **Streamystats series recommendations**
- **Streamystats promoted watchlists**

The address also adds the **Watchlists** tab to the app. To remove it, turn on **Hide watchlists tab**.

## Marlin

[Marlin](https://github.com/fredrikburmester/marlin-search) is a search engine for your library. Fill in **Marlin server URL**, then choose it in **Default search engine**.

An address alone does not change the search. In the other direction, if you choose Marlin or Streamystats without giving its address, the app uses the search of Jellyfin.
