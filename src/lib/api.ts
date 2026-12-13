import { PlayingData, TopTracksResponse, TrackItem } from "@/app/types/api";

// Every route lives on dta32-site-backend (https://api.dta32.my.id). Bodies are {data, message};
// success or failure is the HTTP status code.
export const apiURL = process.env.NEXT_PUBLIC_API_URL ?? "https://api.dta32.my.id";

export class ApiError extends Error {
    constructor(public status: number, message: string) {
        super(message);
    }
}

export async function apiGet<T>(path: string, init?: RequestInit): Promise<T> {
    const res = await fetch(`${apiURL}${path}`, init);
    const body = await res.json().catch(() => null);
    if (!res.ok) throw new ApiError(res.status, body?.message ?? `HTTP ${res.status}`);
    return body.data as T;
}

type MusicTrack = {
    artist: string;
    title: string;
    album?: string;
    artwork_url: string | null;
    link_url?: string | null;
    duration_ms?: number | null;
};

type MusicNowPlaying = {
    is_playing: boolean;
    track: MusicTrack | null;
    started_at: string | null;
    progress_ms: number | null;
};

type MusicTop = {
    period: { label: string };
    items: (MusicTrack & { rank: number })[];
    pinned?: MusicTrack[];
};

const appleMusicSearch = (term: string) => `https://music.apple.com/id/search?term=${encodeURIComponent(term)}`;

// Now playing in the shape the existing components were written for.
export async function fetchNowPlaying(): Promise<PlayingData> {
    const np = await apiGet<MusicNowPlaying>("/v3/music/now-playing", { cache: "no-store" });
    if (!np.is_playing || !np.track) return { is_playing: false, playing_data: null };
    const t = np.track;
    const link = t.link_url ?? appleMusicSearch(`${t.artist} ${t.title}`);
    return {
        is_playing: true,
        playing_data: {
            timestamp: np.started_at ? Date.parse(np.started_at) : Date.now(),
            progress: np.progress_ms ?? 0,
            type: "track",
            item: {
                album: {
                    href: t.album ? appleMusicSearch(`${t.artist} ${t.album}`) : link,
                    imageUrl: t.artwork_url ?? "",
                    name: t.album ?? "",
                },
                artist: { href: appleMusicSearch(t.artist), name: t.artist },
                duration: t.duration_ms ?? 0,
                href: link,
                name: t.title,
            },
        },
    };
}

// Top tracks of this month, pinned songs first with rank 0 (as v2's topTracks did).
export async function fetchTopTracks(): Promise<TopTracksResponse> {
    const top = await apiGet<MusicTop>("/v3/music/top/tracks?period=this_month&limit=10", { cache: "no-store" });
    const toItem = (t: MusicTrack, rank: number): TrackItem => ({
        rank,
        imageUrl: t.artwork_url ?? "",
        title: t.title,
        artist: t.artist,
        link: t.link_url ?? appleMusicSearch(`${t.artist} ${t.title}`),
    });
    return {
        period: top.period.label,
        tracks: [...(top.pinned ?? []).map((t) => toItem(t, 0)), ...top.items.map((t) => toItem(t, t.rank))],
    };
}
