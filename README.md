# Click counter

A minimal Effect UI app with a Pleat-styled counter button and a native checkbox.

```sh
npm install
npm run dev
```

`npm test` checks incrementing, disabling, and re-enabling. `npm run build` type-checks and builds the app; `npm run preview` serves that build.

The count starts at zero and resets on reload. No backend or persistence is needed.

## Preview dependencies

Effect UI is pinned to the snapshot used by Pleat. Pleat is not published on npm, so `vendor/core` and `vendor/ui` contain its upstream source from commit `ebd6f5a55659be15e38d0ce8d24dcf1075f1998d` of https://github.com/Manzanita-Research/pleat (MIT; see `vendor/LICENSE`). Their package manifests resolve local source; upstream tests and monorepo TypeScript configs are omitted. Pleat 0.2's Effect UI adapter is `@pleat/ui`, replacing the older `@pleat/foldkit` shown on the deployed documentation site.
