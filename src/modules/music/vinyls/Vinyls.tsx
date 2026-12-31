import { cached, prerenderData } from "@/lib/prerender";
import { fetchVinyls } from "../api";
import VinylsClient from "./VinylsClient";

export default async function Vinyls({ lazy }: { lazy: boolean }) {
    if (lazy) return <VinylsClient />;
    return <VinylsClient initial={await prerenderData(() => fetchVinyls(cached))} />;
}
