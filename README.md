# Dubskool Voice OS — Dashboard v3

Dubskool’s local-first operating workspace for voices, artists, pen names,
partners, opportunities and finance. It preserves the console typography and warm
studio visual language while adding the workflows needed for repeat daily use.

[Open the live Cloudflare Worker](https://dubskool-v3.narula-prashant.workers.dev)

![Dubskool Voice OS dashboard](./preview.jpg)

## Everyday workflows

- Overview, Stats, Tasks, Voices, Artists, Pipeline, Grow, Activity and Finance
- Create, edit and archive flows for voices, artists, pipeline records and Grow briefs
- A daily task queue with owners, due dates, priorities and completion state
- Inbox, approvals, team roles, job history, notifications and saved views
- Browser autosave after every material change
- Full JSON workspace backup/restore plus CSV exports
- Universal search independent from each page’s scoped search
- Clickable metric summaries with detailed visual views
- Entity-specific UICs for Voice, Pen Name, Artist and Partner
- Voice OS Dictionary v1.1 human-opinion flow
- Artist-only Consent workflow
- Voice → Pen Name → Artist → Partner relationship context
- Colored L0, L1 and L2 role chips
- Masked environment-key metadata for L0 users
- Light/dark theme, table density, record-ID preferences and keyboard shortcuts
- Background-job progress, offline status and empty/error/loading states

Voice samples are controlled only through circular avatars. A voice without a
public sample URL reports that clearly; it does not simulate playback. Avatars
contain no initials.

## Run locally

```sh
npm start
```

Then open [http://127.0.0.1:4174](http://127.0.0.1:4174).

## Deploy

The site is packaged into `dist/` and deployed as an isolated Cloudflare Worker
named `dubskool-v3`.

```sh
npm install
npm run deploy
```

## Data and security boundary

Starter records are fictional and can be replaced through the product’s create,
edit, import and reset flows. Workspace changes persist in the current browser
only. Export a JSON backup to move work between browsers.

The repository contains no production credentials or production data. Real
multi-user accounts, server-enforced L0/L1/L2 access, shared cloud sync and
provider execution require an authenticated API. Raw provider keys are discarded
by this build; only masked metadata is retained locally.

Copyright © 2026 Dubskool. All rights reserved.
