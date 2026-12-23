# Streamyfin documentation

The source of the [Streamyfin documentation](https://streamyfin.github.io/Streamyfin-documentation/), built with [Docusaurus](https://docusaurus.io/).

You need [bun](https://bun.sh/) and Node, at the versions in `.bun-version` and `.node-version`. An older bun may rewrite `bun.lock`.

```bash
bun install
bun run start   # local site, reloads as you edit
bun run build   # production build in build/, fails on a broken link
bun test        # checks the pages and their sources
```

[Write documentation](https://streamyfin.github.io/Streamyfin-documentation/contribute/documentation) explains how to add a page and note its sources.

Every merge to `main` puts the site online.
