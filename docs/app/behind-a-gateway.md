---
title: A server behind a login gateway
description: Give Streamyfin the headers that Cloudflare Access, Pangolin or your own proxy asks for before it lets anyone reach Jellyfin.
---

Some servers sit behind a gateway, such as Cloudflare Access or Pangolin, that stops every visitor before Jellyfin. In a browser you go through its login page. An app cannot do that, so it has to send a key with each request instead, in HTTP headers.

If you do not run the server, ask the person who does for the names and values of these headers.

## Create the key on the gateway

- Cloudflare Access: create a [service token](https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/service-tokens/), then allow it in a policy of your Jellyfin application whose action is Service Auth. You get a Client ID and a Client Secret.
- Pangolin: create an [access token](https://docs.pangolin.net/manage/access-control/links) for your Jellyfin resource. You get a token ID and a token.
- Another proxy: choose a header name and a secret value, and have the proxy let requests through when they carry them.

## Enter it in the app

Do this before you connect for the first time, because even the first request has to carry the headers:

1. On the first screen, type the address of your server, starting with `https://`. Without it, the app tries `http` when `https` does not answer, and someone on the network could read your key.
2. Tap **Advanced: custom headers**.
3. Tap **Add preset** and choose Cloudflare Zero Trust or Pangolin. The header names are filled in. For another gateway, tap **Add header** and type the name yourself.
4. Enter the values, then tap **Done**.
5. Tap **Connect**, then [sign in](./connect.md#sign-in) as usual.

![The custom headers form, with the Cloudflare Zero Trust preset](/img/shots/app/behind-a-gateway-1.webp)

On a TV, **Advanced: custom headers** is on the screen where you type the address.

The app sends these headers with everything it asks your Jellyfin server, images and videos included. No other site gets them, unless you [share them with Seerr, Streamystats or Marlin](#seerr-streamystats-and-marlin). The values are kept in the secure storage of your device.

## Change it later

- Signed in: open **Settings**, then **Network**. The headers are under **Custom headers**, on a phone as on a TV.
- Signed out, for example because the key has changed: on the first screen, swipe your server to the left under **Previous servers** and tap the key.

## Seerr, Streamystats and Marlin

If these services are behind a gateway too, each has its own **Custom headers** choice in **Settings**, then **Integrations**, on a phone as on a TV:

- **Jellyfin** sends the same headers as for your server. Choose it only when the service is behind the same gateway.
- **Custom** sends headers of its own.
- **None** sends nothing. This is the default.

## What does not work

- A gateway that only offers a login page. The app never shows that page.
- **Log in with SSO / Passkey**. It opens your server in the browser, which does not send your headers. If the gateway has no login page to let the browser through, use your password, or [approve a Quick Connect code](./connect.md#with-quick-connect) on a device that is already signed in.
- The `Authorization` header. The app uses it to talk to Jellyfin, so it ignores yours. Pick another header name on your proxy.
- Chromecast. It fetches the video from your server by itself, without your headers, so the gateway stops it.

At home, a [local address](./connect.md#use-a-local-address-at-home) reaches the server without going through the gateway. The app sends no custom header to it.
