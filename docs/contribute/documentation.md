---
title: Write documentation
description: How to run this site, write a page, note its sources and translate it into French.
---

This site lives in [its own repository](https://github.com/streamyfin/streamyfin-documentation). A page is a Markdown file in `docs/`, and its file name gives its address: `docs/app/connect.md` is served at `/app/connect`.

## Run the site

You need [bun](https://bun.sh/) and Node, at the versions written in `.bun-version` and `.node-version`.

```bash
bun install
bun run start
```

The site opens in your browser and reloads as you edit. It shows one language at a time. For French:

```bash
bun run start --locale fr
```

Before you open a pull request, run what CI runs:

```bash
bun run typecheck
bun test
bun run build
```

The build fails on a broken link. To read its result with the search and both languages, use `bun run serve`.

## Write a page

- The title says what the reader wants to do: "Sign in on a TV", not "TV authentication".
- Short sentences, and "you" for the reader.
- Bold is only for the names of buttons and menus, written as they are in the app.
- Describe the published versions, the ones at the bottom of every page. A feature that is only on `develop` waits for its release.
- If something does not exist on a platform, say so.
- In an example, the server is `https://jellyfin.example.com`.
- Link to another page by its file, such as `./install.md`, so the build can check it.
- Use plain Markdown, without HTML.

Add the page to `sidebars.ts` too, or nobody will find it.

## Note where the facts come from

`sources.yml` has one entry per page. It lists the files of the app or the plugin that the page was written from, and how it was checked:

```yaml
app/connect:
  app:
    - app/login.tsx
    - translations/en.json#login
  check: [code, build]
```

`#login` cites one part of a JSON file. The top of `sources.yml` explains each field.

The files are read at the versions in `pinned-versions.json`. `bun test` fails when a page has no entry, or when a file it cites does not exist in that version. The first run downloads both repositories, so it needs the network.

When a new version comes out, this lists the pages whose sources changed:

```bash
bun run impact app v0.56.0
```

Replace `v0.56.0` with the new tag, and `app` with `plugin` for the plugin. Review those pages, then change `pinned-versions.json`. For the plugin, also run `bun run sync-reference`: it copies the file shown in [Every setting, in YAML](../plugin/yaml-reference.mdx) from the new version.

A new version of the app can touch many pages. To review them in several pull requests, give each finished page its own version in `sources.yml`:

```yaml
app/connect:
  app-version: v0.56.0
```

The tests then read the app sources of that page at that tag, and `bun run impact app v0.56.0` no longer lists it. The plugin sources stay at the version in `pinned-versions.json`. The last pull request changes `pinned-versions.json` and removes every `app-version`.

Every Monday, a workflow looks for a new version of both, for cited files that left `develop`, and for links that no longer answer. It keeps one issue up to date with what it finds, under the label `watch`. This shows the text without touching the issue:

```bash
bun run watch --dry-run
```

It needs the [GitHub CLI](https://cli.github.com/), signed in. The links are only checked by the workflow.

## Translate into French

Pages about the app and the plugin exist in English and in French. The French page has the same path under `i18n/fr/docusaurus-plugin-content-docs/current/`, and it changes in the same pull request as the English one. `bun test` checks that it is there, with the same links, images and code blocks.

In French, type a normal space before `:`, `;`, `!` and `?`, and inside « ». The site keeps the two together at the end of a line.

The home page, the menus and the footer are translated in the JSON files of `i18n/fr/`. After changing one of those texts, add the new entries, then translate them:

```bash
bun run write-translations --locale fr
```

This section of the site is in English only.

## Add a screenshot

- Only when it replaces a paragraph.
- In English, taken on the published version. Both languages show the same image.
- Nothing private: no server address, no account name, no poster of a film that is under copyright. When a free film shows, credit it below the picture.
- WebP, 150 kB at most, in `static/img/shots/`, with a text that describes it: `![The sign-in screen](/img/shots/app/connect-1.webp)`.

## Keep addresses stable

The app, release notes and answers on Discord link to these pages. Once a page is online its address does not change. If you have to move one, leave a redirect at the old address.
