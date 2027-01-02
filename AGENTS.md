<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# dta32-site

Personal "diary" site at https://dta32.my.id: blog and books, music and vinyls, photos, movies and contacts. Next.js App Router, React, Tailwind 3 and TypeScript, with npm. All data comes from `https://api.dta32.my.id/v3`; there are no API routes here.

## Checks

```
npx tsc --noEmit
npm run lint
npm run build
```

There are no tests. For anything visual, also look at the page itself, on desktop and mobile.

## Where code goes

```
src/
  app/          routes only: page, layout, loading, error, metadata files
    (home)/     `/`, plus the hero files only it uses
  modules/      one folder per feature: blog, contact, movies, music, photos
  components/   only what several modules or pages reuse; shadcn/ui in ui/
  lib/          helpers and hooks with no UI
```

- **Used by one route:** next to that route's `page.tsx`.
- **A feature:** `src/modules/<name>/`. Each one renders on the home page and on its own route.
- **Reused by several modules or pages:** `src/components`, or `src/lib` if it has no UI.
- Pages stay thin: `<main>`, the module and its metadata.

## Inside a module

`contact` is a good one to copy.

| File | Role |
|---|---|
| `Contact.tsx` | The whole section. Takes a `className`, so its page can add space for the navbar |
| `ContactList.tsx` | Server Component: fetches the initial data |
| `ContactListClient.tsx` | Client Component: shows that data, then refreshes it |
| `api.ts`, `types.ts` | Fetchers and types |
| `skeleton.tsx`, `error.tsx` | Loading and error UI |

`skeleton.tsx` and `error.tsx` are ordinary imports here; Next.js only treats such names specially inside `src/app`. A module with several widgets gives each its own folder, like `music/now-playing` and `music/top-tracks`, so they load and fail separately.

## Data

Content is in the HTML for SEO, then refreshed in the browser, because a cached page can be old when nobody has visited for a while.

- Call the API through `apiGet` (`src/lib/api.ts`).
- On the server, use `prerenderData(() => fetchX(cached))` from `src/lib/prerender.ts`. If the API is down during a build, it returns `undefined` and the browser loads the data. On the live site it throws, so Next.js keeps the last good page. Don't catch that error to render a fallback: the fallback would replace the good page.
- In the client, pass the result to `AsyncWidget` as `initial`. It handles the refresh, skeleton, error and retry. Use `keepStale={false}` when old data would be misleading, as with now playing.
- On the home page, sections below Blog go in a `LazySection` and pass `lazy` to the module: no server data, and nothing is fetched (background images included) until the section is within half a screen. The module's own page stays server-rendered.
- Fetch in effects, never while rendering: React can discard and restart a render, which repeats the request.
- Endless lists (photos, all movies) load page 1 through `AsyncWidget` and the rest with `usePages` (`src/lib/use-pages.ts`).
- `/blog` and the tag pages are paginated with `?page=2`. Reading that renders them on every visit, unlike the other pages, but what they fetch is still cached.
- The API's dates mean a day, not a moment. Show them with `src/lib/date.ts`, which reads them in UTC.
- Covers, posters and photos can be an empty string. Show a placeholder.
- Give every widget a loading, an error and an empty state.
- The first client render must match the server's HTML. For locale, time zone or anything else only the browser knows, use `useIsClient`.
- Don't wrap prerendered content in `<Suspense>`: React may leave it hidden behind the skeleton until JavaScript runs.

## HTML and accessibility

- Use `Heading` from `src/components/Heading.tsx` in modules, never a fixed `h1`–`h6`, and wrap what sits under a heading in `Subsection`. "Blog" is the `h1` on `/blog` but an `h2` on the home page.
- One `h1` and one `<main>` per page. If the design shows no heading, add one with `sr-only`.
- Headings are for structure, not text size. Use `<p>` for taglines, song titles and artists.
- Use `ul`/`ol` for lists, with `role="list"` (Safari drops list semantics when there are no bullets), and `button` for actions.
- Give icon-only links an `aria-label`. Use `alt=""` for decorative images and `aria-hidden` for other decoration.

## Theme

- Dark mode is the `dark` class on `<html>`, set by `src/lib/theme.ts`: the saved choice, or the device's setting without one.
- Use the color tokens (`bg-card`, `text-foreground`, `border-border`) and both themes work. Add `dark:` only where a token doesn't fit.
- The hero, Movies and Contact are dark in both themes. Don't give the hero a light version.
- The server doesn't know the theme. Show the difference with `dark:` classes, not with state.

## Adding a page

1. Create `src/app/<name>/page.tsx` with `metadata = pageMetadata(...)` from `src/lib/site.ts`, which also sets the share image.
2. Add top padding: the navbar floats over the page.
3. Add the path to `src/app/sitemap.ts`.

## Performance

- Import Font Awesome brand icons from their own file (`@fortawesome/free-brands-svg-icons/faSpotify`). Importing from the package root in client code can put the whole pack, about 500 KB, in the first load.
- No `backdrop-blur` or CSS `filter` over something that moves below `md`: it's redone every frame, which is slow on older phones. See `NowPlayingFrame`.
- Prefer CSS over a library for decorative animation, and respect `prefers-reduced-motion`. The hero is the example.

## Known quirk

If `next dev` keeps failing with `ENOENT` for a file that was renamed or deleted, save any small change to `src/app/globals.css`. If that doesn't help, stop the server and delete `.next/dev/cache`.
