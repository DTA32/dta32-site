import Turntable from "./Turntable";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpotify } from "@fortawesome/free-brands-svg-icons";
import { use } from "react";
import { fetchNowPlaying } from "@/lib/api";


const promise = fetchNowPlaying();

export default function NowPlayingFull() {
    const fetchedData = use(promise);

    const isOffline = fetchedData.is_playing === false && fetchedData.playing_data === null;
    const isNotTrack = fetchedData.playing_data?.type !== "track";

    const vinyl = (
        <Turntable
            className="w-72 md:w-80"
            art={isOffline || isNotTrack ? undefined : fetchedData.playing_data?.item?.album.imageUrl}
            alt={`${fetchedData.playing_data?.item?.album.name} album art`}
            spinning={fetchedData.is_playing}
        />
    );

    const details = (
        <div className="flex flex-col gap-4">
            {isOffline ? (
                <>
                    <h2 className="text-4xl">Currently offline</h2>
                    <h4 className="text-2xl">Check again later?</h4>
                </>
            ) : isNotTrack ? (
                <>
                    <h2 className="text-4xl">Either an ad or podcast</h2>
                    <small>spotify api couldn&apos;t return data for this one</small>
                </>
            ) : (
                <>
                    <a target="_blank" href={fetchedData.playing_data!.item!.artist.href} className="text-xl">
                        {fetchedData.playing_data!.item!.artist.name}
                    </a>
                    <a target="_blank" href={fetchedData.playing_data!.item!.href} className="text-4xl">
                        {fetchedData.playing_data!.item!.name}
                    </a>
                    <a target="_blank" href={fetchedData.playing_data!.item!.album.href} className="text-2xl">
                        {fetchedData.playing_data!.item!.album.name}
                    </a>
                </>
            )}
        </div>
    );

    const lastUpdated: string = !isOffline ? new Date(fetchedData.playing_data!.timestamp).toLocaleString() : "unknown";

    return (
        <>
            <div>
                <a
                    title="Click to go to my profile"
                    target="_blank"
                    href="https://open.spotify.com/user/t56tgotgnyyhud9rkhvbabz7a"
                >
                    <FontAwesomeIcon
                        icon={faSpotify}
                        className={`text-6xl ${isOffline ? "text-slate-500" : "text-green-500"} `}
                    />
                </a>
            </div>
            <div className="flex flex-col justify-center w-full max-w-3xl h-full self-center items-center">
                <div className="flex flex-col gap-6 justify-center p-8 rounded-xl bg-gray-500/50 text-zinc-200 backdrop-blur-md w-fit">
                    <h3
                        title={fetchedData.playing_data ? `Last updated ${lastUpdated}` : "Offline"}
                        className="text-2xl text-center"
                    >
                        Now Playing
                    </h3>
                    <div className="flex flex-col md:flex-row justify-center md:items-center gap-8">
                        {vinyl}
                        {details}
                    </div>
                </div>
            </div>
        </>
    );
}
