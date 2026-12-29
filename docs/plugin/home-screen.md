---
title: Build the home screen
description: Choose the rows of the app's home screen for everyone on your server, put them in order, and add a row of libraries or of suggestions.
---

The **Home** tab of the plugin decides which rows people see when they open the app, and in which order. As long as you set nothing there, the app shows [its own home screen](../app/home-and-libraries.md).

Your rows replace those of the app. If you still want **Continue watching** and **Next up**, put them in your list.

## Start from an example

1. Open the Jellyfin dashboard, then **Streamyfin**, then **Home**.
2. Under **Start from an example**, choose one, then **Load it**.
3. Change what you want. **How the app draws it** shows the result.
4. Choose **Save changes**. Nothing reaches the app before that.

![The rows of the Libraries first example, with How the app draws it on the right](/img/shots/plugin/home-screen-1.webp)

| Example | Its rows |
| --- | --- |
| **Watching, then new** | What people have started, the next episodes, the latest movies, the latest episodes |
| **Libraries first** | The libraries, what people have started, the latest movies, the latest episodes |
| **A movie night** | Movies not watched yet, suggestions, favorites |

## Add a row

Choose what fills it, then **Add a section**:

| Kind | What it shows |
| --- | --- |
| **Items you choose** | Movies, shows or episodes, with the type, the filters and the order you want |
| **Next up** | The next episode of each show that someone is watching |
| **Recently added** | What arrived last |
| **Upcoming episodes** | The episodes about to air. The app reads it from version 0.56.0. |
| **An endpoint** | What an address of the server answers. See [the two ready-made rows](#two-ready-made-rows). |

Then give it a title, and choose **Shape of the cards**: **Posters (portrait)** or **Wide (16:9)**.

To move a row, drag it by its handle or use its arrows. The cross removes it.

## Two ready-made rows

The plugin has two rows that Jellyfin does not have. Add **An endpoint**, then type the address in **Endpoint**:

- `/streamyfin/v1/my-media` shows the libraries that the person can open.
- `/streamyfin/v1/for-you` suggests movies and shows close to what the person watched lately. If you have [Streamystats](./integrations.md#streamystats), use its suggestions instead: they look at everything the person has watched.

"For you" starts from the last 12 things watched. To change that, save the row, then open [**Yaml Editor**](/plugin/yaml-reference.mdx). Find the row under `home`, then `sections`, and add `query` and `seeds` to it. Leave the other rows as they are. The row then looks like this:

```yaml
- title: For you
  orientation: vertical
  custom:
    endpoint: /streamyfin/v1/for-you
    query:
      seeds: "25"
```

## What each person sees

Everyone gets the same rows, filled for their own account.

If you choose a **Library** for a row, it only shows what comes from there, and people who cannot open that library do not see the row. **Next up** and **Recently added** follow this choice from version 0.56.0 of the app, even if the plugin says that they do not. An older app shows what comes from every library.

People cannot change your rows in the app. Three things can still be around them:

- the large banner at the top. To remove it, turn off **Show the hero carousel** in **Application**.
- the episodes about to air, after your rows, for someone who turned on **Upcoming episodes on home** in the app.
- the rows of Streamystats, at the very bottom, when they are on.

A group or one person can have a home screen of their own, but the dashboard cannot build it yet.

## When it arrives in the app

At the next start of the app, or when it comes back to the screen. To see it at once, pull **Home** down on a phone or a tablet.

## Go back to the home screen of the app

Remove all the rows, then choose **Save changes**.
