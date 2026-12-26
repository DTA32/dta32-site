import { cached, prerenderData } from "@/lib/prerender";
import { fetchTopTracks } from "../api";
import TopTracksClient from "./TopTracksClient";

export default async function TopTracks({ lazy }: { lazy: boolean }) {
    if (lazy) return <TopTracksClient />;
    return <TopTracksClient initial={await prerenderData(() => fetchTopTracks(cached))} />;
}
