# Dubskool Voice OS — Dashboard v3

A public, mock-data implementation of Dubskool’s operating dashboard. It keeps the
current console’s typography and warm studio visual language while making the full
workspace easy to evaluate without production access.

[Open the live Cloudflare Worker](https://dubskool-v3.narula-prashant.workers.dev)

![Dubskool Voice OS dashboard](./preview.jpg)

## Included

- Overview and Stats
- Voices and Artists
- Pipeline and Grow
- Activity and Finance
- Universal search, independent from each page’s scoped search
- Clickable metric summaries with detailed visual views
- Entity-specific Universal Inspector Cards for Voice, Pen Name, Artist and Partner
- Voice OS Dictionary v1.1 human-opinion flow
- Artist-only Consent workflow
- Persistent Voice → Pen Name → Artist → Partner relationship trail
- Role separation with colored L0, L1 and L2 chips
- L0 Environment Keys flow with masked, session-only demo values

Voice samples are controlled only through circular avatars. Avatars contain no
initials and use a static selected ring while a sample is active.

## Run

```sh
npm start
```

Then open [http://127.0.0.1:4174](http://127.0.0.1:4174).

## Deploy

The public site is packaged into `dist/` and deployed as an isolated Cloudflare
Worker named `dubskool-v3`.

```sh
npm install
npm run deploy
```

## Production notes

The repository contains no production credentials or production data. All records,
usage, payouts and actions are mock data.

For production, provider keys should be submitted once to an authenticated API,
encrypted server-side, and returned to the browser only as provider, scope, budget,
audit metadata and a masked suffix. Long-running work should run asynchronously and
report queued, running, completed and failed states without blocking page data.

Copyright © 2026 Dubskool. All rights reserved.
