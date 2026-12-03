# Product

<!-- impeccable:product-schema 1 -->

Written for the Impeccable design pass of the foliwake.org landing page (2026-12-03). No interview was possible
in this run: facts below come from the Foliwake docs (`README.md`, `website/` of foliwake/foliwake) and the owner's
brief. Inferred facts are marked *(inferred)*.

## Platform

web

## Stack

Foliwake itself: Markdown pages in `content/`, blocks in `components/` (JSON fields + CSS + optional JS),
`styles/styles.css`. The engine renders the HTML; no framework, no build step (owner's brief).

## Users

- Developers and technical leads of content sites evaluating a publishing and delivery layer: teams on Drupal,
  AEM, Google Docs or Git who want the public site not to depend on the CMS. *(inferred from the docs' audience)*
- Open-source contributors who want to try an early beta and report what breaks.

## Product Purpose

Foliwake publishes websites from where authors already write — Drupal, Google Docs, Google Drive or Git — as fast,
finished pages that keep running without the CMS. Success for this page: a visitor understands the model in one
screen and runs the quickstart.

## Positioning

Not a CMS and not a static site generator. Content is read, checked against the site's blocks, previewed, and
published per page as immutable releases in the operator's own S3-compatible storage; a small delivery service
reads only those releases. Publication is bound to the preview someone reviewed, byte for byte.

## Capabilities and Constraints

- Early beta: commands, settings and storage formats change between versions; not for production yet.
- Self-hosted: one Docker container (dashboard, API, preview, live), your storage, your CDN.
- Sources today: local Markdown, Git (GitHub, GitLab), Google Docs (mapped), Google Drive Markdown (off by
  default), Drupal (published articles).
- No visual editor, no sign-in for visitors, no published performance benchmark.

## Brand Commitments

- Name: Foliwake (lowercase in the wordmark). Logo: leaf sprig + wordmark, deep green `#0B603C` family
  (`website/public/brand/foliwake-logo.png`).
- Voice: plain English, short sentences, no hype, every claim traceable to the docs.

## Evidence on Hand

- Docs: docs.foliwake.org, SDK docs: sdk.foliwake.org, code: github.com/foliwake/foliwake (Apache-2.0).
- No testimonials, customer logos, numbers or benchmarks exist. Never invent them.

## Product Principles

1. Say what it does, then what it is not.
2. Show the honest status (early beta) next to the call to action, not hidden.
3. The page itself is built with Foliwake: what it shows is what the product does.
