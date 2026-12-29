---
title: Sign in on a TV
description: Sign in on Apple TV or Android TV by approving a code on your phone, without typing a password with the remote.
---

You type the address of your server once, with the remote. After that, your phone does the rest: the TV shows a code, you approve it, and no password is typed or sent to the TV.

You need a device that is already signed in to the same server. The easiest is Streamyfin on your phone. The phone and the TV do not have to be on the same network.

## Show the code on the TV

1. Open Streamyfin on the TV and choose **Add server**.
2. Type the address of your server, such as `https://jellyfin.example.com`, and choose **Connect**. The TV apps do not search for local servers.
3. To keep the account on this TV, turn on **Save this account**.
4. Choose **Quick Connect**. If you save the account, the TV first asks how to protect it.

![The TV shows a QR code with a six-digit code below it](/img/shots/app/sign-in-on-tv-1.webp)

The code works for ten minutes. After that, choose **Get a new code**.

## Approve it on your phone

With Streamyfin on your phone:

1. Open the **More** tab, then **Settings**, tap your name at the top, then **Pair with TV**.
2. Scan the QR code. If you would rather not use the camera, tap **Enter code manually** and type the six digits.
3. Check the account name: the TV signs in with that account, the one your phone uses.
4. Tap **Authorize**.

The TV opens your home screen a moment later.

Without Streamyfin on your phone:

- Enter the six digits in the Quick Connect page of any Jellyfin app or web page where you are signed in.
- If the address of your server starts with `https://`, you can also scan the QR code with the camera of your phone. It opens the Quick Connect page of your server with the code filled in.

## Use several accounts on the TV

Saved accounts appear when you open the app signed out. When you are signed in, open **Settings**, choose **Account**, the first line, then **Switch user**. This line works once another account of the same server is saved on the TV.

## When it does not work

- "This code is not waiting on" your server: the code has expired, or your phone is signed in to another server than the TV. In the second case, first sign in to the TV's server on your phone. Then get a new code on the TV.
- "This TV is connecting to another server": sign in to that server on your phone, then scan again.
- "Quick Connect is turned off": the person who runs the server can turn it on in the Jellyfin dashboard. Until then, sign in on the TV with your username and password.
- "This TV runs an older version of Streamyfin": update the app on the TV.
