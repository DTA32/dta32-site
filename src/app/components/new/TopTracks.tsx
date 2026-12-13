import TopTracksItem from "./TopTracksItem";
import { use } from "react";
import { fetchTopTracks } from "@/lib/api";


const promise = fetchTopTracks();

export default function TopTracks() {
    const data = use(promise);
    return (
        <div className="rounded-xl bg-gray-500/50 flex flex-col w-1/2 min-w-fit h-fit lg:h-auto text-zinc-200 backdrop-blur-md">
            <div className="rounded-t-xl bg-gray-600/50 w-full flex flex-col items-center p-2 backdrop-blur-md">
                <h1 className="text-3xl">Top tracks</h1>
                <h2 className="text-lg">{data.period}</h2>
            </div>
            <div className="flex flex-col divide-y lg:overflow-y-auto">
                {data.tracks.map((track, i) => {
                    return <TopTracksItem key={i} data={track} />;
                })}
            </div>
        </div>
    );
}
