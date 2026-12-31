"use client";
import AsyncWidget from "@/components/AsyncWidget";
import { useIsClient } from "@/lib/use-is-client";
import { fetchNowPlaying } from "../api";
import NowPlayingError from "./error";
import NowPlayingFrame from "./NowPlayingFrame";
import NowPlayingSkeleton from "./skeleton";
import Turntable from "./Turntable";
import { PlayingData } from "../types";

const load = () => fetchNowPlaying();

export default function NowPlayingClient({ initial }: { initial?: PlayingData }) {
    return (
        <AsyncWidget
            initial={initial}
            // An old song passed off as "now playing" is worse than an error.
            keepStale={false}
            load={load}
            skeleton={<NowPlayingSkeleton />}
            error={(retry) => <NowPlayingError onRetry={retry} />}
        >
            {(data) => <NowPlayingCard data={data} />}
        </AsyncWidget>
    );
}

function NowPlayingCard({ data }: { data: PlayingData }) {
    const isClient = useIsClient();
    const playing = data.playing_data;
    const track = playing?.type === "track" ? playing.item : null;

    return (
        <NowPlayingFrame
            active={playing !== null}
            // The time depends on the visitor's locale and time zone, which the server doesn't know.
            title={playing ? (isClient ? `Last updated ${new Date(playing.timestamp).toLocaleString()}` : undefined) : "Offline"}
        >
            <Turntable
                className="w-full max-w-72 md:w-80 md:max-w-none"
                art={track?.album.imageUrl}
                alt={track ? `${track.album.name} album art` : ""}
                spinning={data.is_playing}
            />
            <div className="flex flex-col gap-4">
                {track ? (
                    <>
                        <a target="_blank" href={track.artist.href} className="text-xl">
                            {track.artist.name}
                        </a>
                        <a target="_blank" href={track.href} className="text-4xl">
                            {track.name}
                        </a>
                        <a target="_blank" href={track.album.href} className="text-2xl">
                            {track.album.name}
                        </a>
                    </>
                ) : playing ? (
                    <>
                        <p className="text-4xl">Either an ad or podcast</p>
                        <p className="text-[80%]">spotify api couldn&apos;t return data for this one</p>
                    </>
                ) : (
                    <>
                        <p className="text-4xl">Currently offline</p>
                        <p className="text-2xl">Check again later?</p>
                    </>
                )}
            </div>
        </NowPlayingFrame>
    );
}
