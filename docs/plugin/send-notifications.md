---
title: Send your own notifications
description: Send a message to the Streamyfin app from a script, from Seerr or from another service, to everyone or to one person.
---

A script or another service can send a message to the phones and tablets that use Streamyfin on your server.

## Before you start

Create an API key: open the Jellyfin dashboard, then **API Keys**, and add one. Give each service its own key, so you can remove one without breaking the others.

This key gives full control over your Jellyfin server. Do not share it, and use an `https` address: with `http`, anyone who can watch the network can read the key, at home too.

## Send a message

```bash
curl -X POST "https://jellyfin.example.com/Streamyfin/v1/notifications" \
  -H 'Authorization: MediaBrowser Token="YOUR_API_KEY"' \
  -H "Content-Type: application/json" \
  -d '[{"title": "Maintenance", "body": "The server restarts at 10 pm."}]'
```

The square brackets matter: you send a list, even for one message.

| Field | What it does |
| --- | --- |
| `body` | The text. Required. |
| `title` | The title |
| `subtitle` | A second title line, on iPhone and iPad only |
| `username` | Sends only to this Jellyfin user. Write the name exactly, with its capitals. |
| `userId` | The same, with the identifier of the user |
| `isAdmin` | With `true`, sends to administrators |
| `image` | The `http` or `https` address of an image, shown on Android. The phone must be able to open it without signing in. |

Without `username`, `userId` or `isAdmin`, everyone receives the message. With a person and `isAdmin`, the person and the administrators receive it.

People cannot turn these messages off in the app, and a pause does not stop them. Send few.

## What the server answers

| Code | What it means |
| --- | --- |
| 200 | The message left |
| 202 | Nobody to send it to: no device, a name that does not exist, or no `body` |
| 401 or 403 | The key is missing or wrong, or belongs to an account that is not an administrator |
| 502 | Expo, the service that delivers the messages, did not take it. The log of the server says why. |

## Seerr

The plugin understands the messages of Seerr and sends each one to the right person.

1. In Seerr, open **Settings**, then **Notifications**, then **Webhook**, and turn on **Enable Agent**.
2. In **Webhook URL**, enter `https://jellyfin.example.com/Streamyfin/v1/notifications/seerr`.
3. In **Authorization Header**, enter `MediaBrowser Token="YOUR_API_KEY"`.
4. Leave **JSON Payload** as it is.
5. Choose the types of the table below, and save.

| In Seerr | Who receives it |
| --- | --- |
| **Request Pending Approval**, **Request Automatically Approved**, **Request Processing Failed** | Administrators |
| **Request Approved**, **Request Declined**, **Request Available** | The person who made the request |

The person must sign in to Seerr with their Jellyfin account. An account that exists only in Seerr receives nothing.

The types about issues are not sent by this address. Seerr has only one webhook, so you have to choose. To receive the issues, enter the address `https://jellyfin.example.com/Streamyfin/v1/notifications` instead, replace the **JSON Payload** with this one, choose the types about issues too, and save. Every message then goes to the administrators, and the person who made a request is no longer told.

```json
[
  {
    "title": "{{event}}",
    "body": "{{subject}}: {{message}}",
    "isAdmin": true
  }
]
```

## The Webhook plugin of Jellyfin

For an event that [the plugin does not announce](./notifications.md), the [Webhook plugin](https://github.com/jellyfin/jellyfin-plugin-webhook) of Jellyfin can call the same address as [your own messages](#send-a-message). Add a generic destination, with the same two headers and a template that writes the list.
