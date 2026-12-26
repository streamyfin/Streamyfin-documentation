<p align="center">
  <a href="https://streamyfin.github.io/Streamyfin-documentation/"><img src="https://raw.githubusercontent.com/streamyfin/.github/refs/heads/main/streamyfin-github-banner.png" alt="Streamyfin" width="100%"></a>
</p>

<h1 align="center">Documentation</h1>

<p align="center">
  The source of the <a href="https://streamyfin.github.io/Streamyfin-documentation/">Streamyfin documentation</a>, for people who use the app, run the plugin or contribute.
</p>

<p align="center">
  <a href="https://streamyfin.github.io/Streamyfin-documentation/"><img alt="Read the documentation" src="https://img.shields.io/badge/Documentation-read-9334E9?style=flat-square"></a>
  <a href="https://discord.streamyfin.app"><img alt="Discord" src="https://img.shields.io/badge/Discord-join-5865F2?style=flat-square&logo=discord&logoColor=white"></a>
</p>

## What is here

The site is built with [Docusaurus](https://docusaurus.io/), in English and French.

| Path | What it holds |
| --- | --- |
| `docs/` | The pages in English: the app, the plugin, and how to contribute |
| `blog/` | One post per big release of the app or the plugin, in English |
| `i18n/fr/` | The French pages, menus and home page |
| `sources.yml` | The files of the app or the plugin that each page was written from |
| `src/` | The home page, the theme and the colors |
| `static/img/` | The logo, the icons and the screenshots |

The logo, the icons and the share image come from the [brand guide](https://github.com/streamyfin/.github/tree/main/brand).

## Run it

You need [bun](https://bun.sh/) and [Node.js](https://nodejs.org/), at the versions in `.bun-version` and `.node-version`. An older bun may rewrite `bun.lock`.

```bash
bun install
bun run start
```

The site opens in your browser and reloads as you edit.

| Command | What it does |
| --- | --- |
| `bun run start` | Local site in English. Add `--locale fr` for French |
| `bun run build` | Production build in `build/`, fails on a broken link |
| `bun run serve` | Serves the production build, with the search and both languages |
| `bun run typecheck` | Checks the types |
| `bun test` | Checks the pages and their sources. The first run needs the network |

## Contribute

[Write documentation](https://streamyfin.github.io/Streamyfin-documentation/contribute/documentation) explains how to add a page, note its sources and translate it.

Every merge to `main` puts the site online.

## Questions and bugs

[Open an issue](https://github.com/streamyfin/Streamyfin-documentation/issues) here for the documentation. For the app, use the [Streamyfin repository](https://github.com/streamyfin/streamyfin/issues).
