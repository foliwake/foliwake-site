---
id: home
path: /
title: Foliwake — publish exactly the preview you approved
description: >-
  Foliwake takes content from where you write it, shows you a preview and publishes a fast website that keeps
  running without your CMS. Open source, self-hosted, early beta.
lang: en
authoring: blocks-v3
---

:::section-metadata

style: masthead

:::

![Foliwake](./images/foliwake-logo.png)

[Docs](https://docs.foliwake.org/) [SDK](https://sdk.foliwake.org/) [GitHub](https://github.com/foliwake/foliwake)

---

:::section-metadata

style: hero

:::

# Publish exactly the preview you approved

Foliwake takes content from where you write it, shows you a preview and publishes a fast website that keeps
running without your CMS. It is not a CMS: keep yours. Foliwake reads Drupal, Google Docs, Google Drive and Git
today, and any other source through a
[connector plugin](https://github.com/foliwake/foliwake/blob/main/docs/contracts/content-source-plugins.md).

[Try it locally](#try) [Why Foliwake, in the docs](https://docs.foliwake.org/guide/why-foliwake)

Open source, Apache-2.0. One Docker container on your computer.

:::stamp

## Early beta

Commands, settings and storage formats still change between versions, sometimes without a migration.
Try it and tell us what breaks; do not run production sites on it yet.

:::

[Feature status](https://docs.foliwake.org/reference/status) [Current limitations](https://docs.foliwake.org/reference/limitations) [Report a problem](https://github.com/foliwake/foliwake/issues)

---

:::section-metadata

style: how
id: how

:::

:::flow

## How it works

- **Sources.** Authors write where they already write: Drupal, Google Docs, Markdown in Git or in a Google Drive
  folder, or any other source through a connector plugin. Developers keep the site's blocks (the parts of a page
  they design, such as a note, a quiz, a list of steps) and styles in Git.
- **Preview.** Foliwake collects the content, checks it against the site's blocks and builds the pages with the
  site's code at a protected preview address.
- **Publish.** Choose the pages that are ready. They go live as finished, unchangeable versions in your own
  storage; unfinished pages stay drafts. The site's code is released separately, and a code release changes
  every page.
- **Delivery.** A small delivery service reads only those versions and serves them through your CDN or cache.

Nothing goes live without a preview. One command rolls the whole site back a step.

:::

---

:::section-metadata

style: why
id: why

:::

:::features

## Why Foliwake

- **Preview is what goes live.** A publication is bound to the preview someone reviewed, byte for byte. If anything
  changed since, publishing refuses.
- **Your site does not depend on your CMS.** The delivery service reads only the published releases, never the
  source. Update, move or switch off your CMS for a day: the site keeps working.
- **Plain HTML, CSS and JavaScript.** Blocks are semantic HTML from the engine plus your own CSS and JavaScript.
  No framework is required; you can embed pages in a React or Next.js app.
- **Bring your own source.** Any other source works through a connector plugin you write or install.
- **Self-hosted.** One Docker container for the dashboard, API, preview and live site. Your storage, your CDN.

:::

---

:::section-metadata

style: not

:::

## What it is not

- **Not an editor or a CMS.** Authors keep their editor.
- **Not a CDN.** It works behind the CDN or cache you have.
- **Not a static site generator.** Publishing is per page, after a preview, and the site's code is released
  separately from its content.

---

:::section-metadata

style: try
id: try

:::

## Try it on your computer

About 20 minutes, all on your computer: no cloud account and no S3 bucket. You need Docker 23 or newer with
Compose 2.24, Node.js 22.22 or newer, and Git.

:::try

- `npm install -g foliwake`
- `foliwake docker install`
- `foliwake create my-site      # your site's name: pick any`
- `cd my-site && foliwake preview && foliwake publish`

Your site is then live at `http://my-site.live.localhost:8080/`.

:::

The [quickstart](https://docs.foliwake.org/guide/quickstart) walks through each step, then a change and a rollback.

---

:::section-metadata

style: colophon

:::

![](./images/foliwake-logo.png)

[Documentation](https://docs.foliwake.org/) [SDK for blocks and apps](https://sdk.foliwake.org/) [Source on GitHub](https://github.com/foliwake/foliwake)

This page is built with Foliwake: Markdown, four blocks and one stylesheet. Foliwake is open source under the
Apache License 2.0.
