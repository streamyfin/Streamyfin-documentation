---
title: Connect to your server
description: Enter your server address, sign in with a password, Quick Connect, SSO or a passkey, keep several accounts and use a local address at home.
---

This page is about phones and tablets. For a TV, see [Sign in on a TV](./sign-in-on-tv.md).

## Enter the address of your server

![The first screen of the app, with a server address typed in](/img/shots/app/connect-1.webp)

1. Type the address you use to open Jellyfin in a browser, such as `https://jellyfin.example.com`. Add the port if there is one, as in `http://192.168.1.100:8096`.
2. Tap **Connect**.

Without `https://` or `http://`, the app tries `https` first, then `http`.

At home, you can tap **Search for local servers** instead and pick your server from the list. This finds servers on the same network that answer on port 8096. If yours is missing, type its address.

If your server asks for a login page or an extra header before Jellyfin, read [A server behind a login gateway](./behind-a-gateway.md) before you connect, and type the address with `https://`.

## Sign in

### With a password

Enter your username and your password, then tap **Log in**.

### With Quick Connect

There is no password to type, but you need another device that is already signed in to the server:

1. Tap the button with a phone and a lock, next to **Log in**. A six-digit code appears.
2. On the other device, approve the code. In Streamyfin, open the **More** tab, then **Settings**, tap your name at the top, then **Authorize Quick Connect**, and enter it. In the Jellyfin web page, open your user menu, then Quick Connect.
3. The app signs in by itself, with the account that approved the code.

An administrator who approves a code in Streamyfin can sign in someone else: **User**, above the code, sets whose account it is. The code then does not go by itself: tap **Authorize**.

Quick Connect is a setting of the server. If it is turned off, ask the person who runs the server to turn it on.

### With SSO or a passkey

If your server lets you sign in with another service or with a passkey, use its own web page:

1. Tap **Log in with SSO / Passkey**. The page of your server opens in the browser.
2. Sign in there as you usually do, then approve the code, which is already filled in.
3. Go back to the app if the browser does not close by itself. You are signed in.

If you land on the Jellyfin home page after signing in, close the browser: the app opens the page with the code again.

This goes through Quick Connect too, so it has to be turned on on the server. The TV apps do not have this button: there, [your phone approves the code](./sign-in-on-tv.md).

## Keep several accounts

Turn on **Save this account** before you sign in, whichever way you choose. The app then asks how to protect the account:

- **No protection**: one tap signs you in.
- **PIN code**: you choose four digits, asked each time.
- **Re-enter password**: your Jellyfin password is asked each time.

![Choosing an account on a saved server](/img/shots/app/connect-2.webp)

To change account, open the **More** tab, then **Settings**, tap your name at the top, then **Log out**. Your server is now under **Previous servers**: tap it, then choose an account or tap **Add account**.

If you forget the PIN, tap **Forgot PIN?**. It removes the saved account from this device, and you sign in again as you did the first time.

## Use a local address at home

If your server has one address for home and another for outside, the app can switch between them:

1. Sign in with the outside address.
2. Open the **More** tab, then **Settings**, then **Network**, and turn on **Auto-switch when at home**. The app asks for your location: phones only give the name of a Wi-Fi network to apps that have it.
3. Under **Local URL**, enter the home address, such as `http://192.168.1.100:8096`.
4. While on your home Wi-Fi, tap the button that adds its name.

On that Wi-Fi the app now uses the home address, and it goes back to the outside one when you leave. The change can take up to twenty seconds. **Active URL**, at the top of the same page, shows the address in use.

The TV apps do not have this setting.

## Send a link to your server

If you run the server, you can spare people from typing its address. Send them a link like this one, with your own address after `server=`:

```text
streamyfin://login?server=https://jellyfin.example.com
```

On a device where the app is installed, the link opens it, connects to your server and leaves only the sign-in. It changes nothing for someone who is already signed in.

If your address starts with `https://`, keep it in the link. Without it, the app falls back to `http://`, which is not encrypted, when `https://` fails.

## When it does not connect

- "Could not connect to the server": open the same address in the browser of the same device. If it fails there too, the problem is the address, the network or the server.
- "Unsupported Jellyfin server discovered": the server is older than Jellyfin 10.10 and has to be updated.
- "This address answered over https, but not as a Jellyfin server": something else answered, often a [login gateway](./behind-a-gateway.md) that refused your custom headers. Check the address and the headers.
- "Quick Connect is turned off": the person who runs the server can turn it on in the Jellyfin dashboard. Until then, use your password.
- "Invalid username or password": the server answered, only the account is wrong.
