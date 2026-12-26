import { cached, prerenderData } from "@/lib/prerender";
import { fetchTopTracks } from "../api";
import TopTracksClient from "./TopTracksClient";

export default async function TopTracks() {
    return <TopTracksClient initial={await prerenderData(() => fetchTopTracks(cached))} />;
}
