---
title: Request movies and shows
description: Connect Streamyfin to Seerr to request a movie or a show that is not on your server, follow your request and report a problem.
---

[Seerr](https://github.com/seerr-team/seerr) is a separate service where you ask for a movie or a show that is not on the server yet. If the person who runs your server has installed it, you can use it without leaving Streamyfin.

## Connect to Seerr

Some servers give the app the address of Seerr, and it signs you in by itself. Open **Search**: if you see **Discover** next to **Library**, you are ready.

Otherwise, on a phone or a tablet:

1. Open **Settings**, then **Plugins**, then **Seerr**.
2. Enter the **Server URL** that the person who runs the server gave you.
3. If the app asks for a password, enter the one of your Jellyfin account. It does not ask when the server has Quick Connect.
4. Tap **Login**. With a Seerr older than 3.4, this first try can fail, and the app then asks for the password: enter it and tap **Login** again.

The page then shows how many requests you have made and your limits, if you have any.

The app also accepts the **API key** of Seerr instead of a password. This key gives full control over Seerr, so do not share it between users.

The TV apps have no page for this. **Discover** appears there only if the server gives the address, with the [Streamyfin plugin](../plugin/index.md).

## Request something

In **Search**, tap **Discover**. Look for a title, or browse the rows such as **Trending** and **Popular movies**. Open the title, then:

- For a movie, tap **Request**.
- For a show, tap **Request** and choose the seasons, or use the button next to a season. Some servers only take whole shows.

If your account is allowed to, you can also choose the **Quality profile**, the **Root folder** and the **Tags** before you send the request.

## Follow your request

The **Recent requests** row, in **Discover**, shows the last requests and where they are:

- **Pending**: someone has to approve it.
- **Requested**: it is approved, and the server is looking for it.
- **Processing**: it is downloading to the server.
- **Partially available**: some of the episodes are on the server.
- **Available**: you can watch it.
- **Declined**: it was refused.

If you manage the requests, **Approve** and **Decline** are on the page of the title.

## Report a problem

You can report a title that is already on the server, for example when the sound is missing:

1. Open its page from **Discover**.
2. Tap the warning sign next to **Play**.
3. Choose what is wrong, describe it, then tap **Submit**.

The people who manage Seerr receive it there.

## When it does not work

- "Failed to log in": check the address and the password. The app needs Seerr 2.0.0 or later.
- **Discover** has disappeared: you are no longer signed in to Seerr. Go back to **Settings**, **Plugins**, **Seerr**. With **Sign in automatically** on, the app signs you in each time it starts.
- Seerr is behind a login page: see [A server behind a login gateway](./behind-a-gateway.md#seerr-streamystats-and-marlin).
