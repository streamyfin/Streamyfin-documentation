---
title: Work on the plugin
description: Build and test the Streamyfin plugin for Jellyfin, try it on your server, and find the addresses it answers.
---

The plugin is written in C#, with a few pages in JavaScript for the Jellyfin dashboard. The same code gives two builds: `jf12` for Jellyfin 12 and `jf11` for Jellyfin 10.11, from 10.11.9 on.

## What you need

- The [.NET SDK](https://dotnet.microsoft.com/download) 10, and .NET 9 to test the build for Jellyfin 10.11.
- [Bun](https://bun.sh/), for the tests of the dashboard pages.
- Node, which `make` uses to work out the version number.

## Build and test

Fork [the repository](https://github.com/streamyfin/jellyfin-plugin-streamyfin), clone your fork, and start from `develop`. Then:

```bash
dotnet build Jellyfin.Plugin.Streamyfin
dotnet build Jellyfin.Plugin.Streamyfin -p:JellyfinTarget=jf11
```

The first command builds for Jellyfin 12, the second for Jellyfin 10.11. Test both:

```bash
make test JELLYFIN_TARGET=jf12
make test JELLYFIN_TARGET=jf11
```

And the dashboard pages:

```bash
bun install
bun test
```

## Try it on your server

Use a test server rather than the one your family watches. This script builds the plugin and copies it to the server:

```bash
./local.sh
```

The first time, it only creates a file named `env.local`. Set `PLUGIN_PATH` in it to the `plugins` folder of your Jellyfin server, and `JELLYFIN_TARGET` to `jf12` or `jf11`, depending on its version. Run the script again, then restart Jellyfin.

You can also open a draft pull request, which is built for both versions of Jellyfin. The files are at the bottom of the page of its Build run, in the Actions tab, for seven days.

## Find the right place

Everything is in `Jellyfin.Plugin.Streamyfin/`:

| Folder | What it holds |
| --- | --- |
| `Api/` | The addresses the plugin answers |
| `Configuration/` | The settings an administrator can choose or lock |
| `Pages/` | The pages of the dashboard |
| `PushNotifications/` | Which notification goes to whom, and how it is sent |
| `Recommendations/` | The "For you" row |
| `Integrations/` | The check that Seerr, Streamystats and Marlin answer |
| `Db/`, `Migrations/` | The database |
| `Resources/` | The texts and their translations |
| `Compat/` | Everything that differs between Jellyfin 10.11 and Jellyfin 12. A test refuses such code anywhere else |

Most settings of the plugin mirror one of the app. If a change to the app needs one here, a comment on the pull request of the app says so.

## The addresses it answers

They all start with `/streamyfin/v1/` on your Jellyfin server, and take the same sign-in as the rest of Jellyfin. An API key of Jellyfin counts as an administrator.

For anyone who is signed in:

- `GET config`: the whole configuration for an administrator, their own settings for anyone else. `GET config/yaml` gives the same in YAML, as explained below.
- `GET config/resolved`: the settings that apply to the caller, once those of their groups and their own are taken into account.
- `GET config/default`: the settings of a new installation, in YAML.
- `POST devices` and `DELETE devices/{deviceId}`: register a device for notifications, or remove it.
- `GET integrations/health`: whether the integrations answer.

For a user about themselves. An API key is refused here, because it belongs to nobody:

- `GET my-media`: the libraries they can open, as a row.
- `GET for-you`: recommendations from what they watched.
- `GET notifications/mine` and `PUT notifications/mine`: which notifications they receive.
- `POST notifications/mine/pause` and `DELETE notifications/mine/pause`: pause them all, or start again.
- `POST notifications/mine/shows/{seriesId}/mute` and `DELETE notifications/mine/shows/{seriesId}/mute`: mute a series, or hear about it again.
- `GET notifications/mine/awaited` and `POST notifications/mine/awaited`: the titles they wait for.
- `DELETE notifications/mine/awaited/{mediaType}/{tmdbId}`: stop waiting for one.

For administrators:

- `POST config/yaml`: replaces the configuration, as explained below.
- `GET backup` and `POST backup`: save everything an administrator set, or put it back.
- `GET groups` and `POST groups`: list the groups of users, or create one.
- `PUT groups/{id}` and `DELETE groups/{id}`: change or delete a group.
- `PUT groups/{id}/members`: choose who is in it.
- `GET users/{userId}/settings`, `PUT users/{userId}/settings` and `DELETE users/{userId}/settings`: the settings of one user.
- `POST notifications`: sends a notification.
- `POST notifications/seerr`: receives the webhook of Seerr.
- `POST integrations/probe`: tries an address before it is saved.
- `GET settings/form`, `GET texts`, `GET notifications/form`, `GET notifications/events` and `GET notifications/sentences`: what the pages of the dashboard show.

The YAML does not travel alone: `GET config/yaml` and `GET config/default` answer in JSON, with the text in `Value`. For an administrator, `GET config/yaml` also gives a `Version`. Send both back to `POST config/yaml`: if somebody saved in between, it answers 409 and changes nothing.

`GET config/schema` needs no sign-in. It describes the configuration, for an editor that checks YAML as you type.

An address that was published once keeps working. Some also answer without `v1/`, or under an older name such as `device`: they are there for old versions of the app, so do not use them in something new. A test fails if one disappears.

If you add an address, add its line to `scripts/trial/routes.json`, with the answer you expect for each kind of account. Every pull request checks that table on a real server, on each version of Jellyfin the plugin supports.

## Open a pull request

Open it against `develop`, with a [Conventional Commits](https://www.conventionalcommits.org) title: it becomes the message of the commit. The [Development section](https://github.com/streamyfin/jellyfin-plugin-streamyfin#development) of the README has the rest.
