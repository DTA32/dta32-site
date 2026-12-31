import { apiGet } from "@/lib/api";
import { PlayingData, TopTracksResponse, TrackItem, VinylCollection } from "./types";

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
export async function fetchNowPlaying(init: RequestInit = { cache: "no-store" }): Promise<PlayingData> {
    const np = await apiGet<MusicNowPlaying>("/music/now-playing", init);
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
export async function fetchTopTracks(init: RequestInit = { cache: "no-store" }): Promise<TopTracksResponse> {
    const top = await apiGet<MusicTop>("/music/top/tracks?period=this_month&limit=10", init);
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

export const fetchVinyls = (init: RequestInit = { cache: "no-store" }) => apiGet<VinylCollection>("/v3/vinyls", init);
