# DTA32 Personal Website

All content in this site still temporary

some reference:

- [How to show Now Playing in Spotify with Next.js](https://theodorusclarence.com/blog/spotify-now-playing)

## API

The site has no API routes of its own. Everything it shows comes from
[dta32-site-backend](https://api.dta32.my.id) (`/v3`): blog, books, music, vinyls, photos, movies, contacts and quotes.
Responses are `{data, message}`; failures use HTTP status codes. The shared client is `src/lib/api.ts`.

Environment:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_API_URL` | `https://api.dta32.my.id` (the default when unset) |

## Project structure

```
src/
  app/          routes
  modules/      features: blog, contact, movies, music, photos
  components/   shared components and shadcn/ui (`ui/`)
  lib/          shared helpers
```

The conventions for structure, data loading, markup and adding pages are in [AGENTS.md](AGENTS.md).
