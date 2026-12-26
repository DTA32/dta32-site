# DTA32 Personal Website

All content in this site still temporary

some reference:

- [How to show Now Playing in Spotify with Next.js](https://theodorusclarence.com/blog/spotify-now-playing)

## API

The site has no API routes of its own. Everything it shows comes from
[dta32-site-backend](https://api.dta32.my.id) (`/v3`): blog, contacts, quotes, now playing and top tracks.
Responses are `{data, message}`; failures use HTTP status codes. The shared client is `src/lib/api.ts`.

Environment:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_API_URL` | `https://api.dta32.my.id` (the default when unset) |

## Project structure

```
src/
  app/                    routes only, plus code used by a single route
    layout.tsx            root layout (font, navbar, toaster), globals.css, favicon.ico
    (home)/               the home page (`/`)
      page.tsx
      _components/        one folder per section: hero, blog, music, contact
    blog/[slug]/          a blog post (`/blog/:slug`)
  components/             shared components (Navbar) and shadcn/ui (`ui/`)
  lib/                    shared helpers (`api.ts`, `utils.ts`)
```

Code used by one route lives next to that route, in a `_folder` so Next.js never treats it as a route.
Once a second route or the layout needs it, it moves to `src/components` or `src/lib`.
