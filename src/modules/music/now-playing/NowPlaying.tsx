import { cached } from "@/lib/prerender";
import { fetchNowPlaying } from "../api";
import NowPlayingClient from "./NowPlayingClient";

export default async function NowPlaying({ lazy }: { lazy: boolean }) {
    if (lazy) return <NowPlayingClient />;
    // Not prerenderData: this one isn't worth holding back the rest of the page for.
    return <NowPlayingClient initial={await fetchNowPlaying(cached).catch(() => undefined)} />;
}
