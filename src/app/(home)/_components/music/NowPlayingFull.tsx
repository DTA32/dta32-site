"use client";
import AsyncWidget from "../AsyncWidget";
import { fetchNowPlaying } from "./api";
import NowPlayingError from "./NowPlayingError";
import NowPlayingFrame from "./NowPlayingFrame";
import NowPlayingSkeleton from "./NowPlayingSkeleton";
import Turntable from "./Turntable";
import { PlayingData } from "./types";

export default function NowPlayingFull() {
    return (
        <AsyncWidget
            load={fetchNowPlaying}
            skeleton={<NowPlayingSkeleton />}
            error={(retry) => <NowPlayingError onRetry={retry} />}
        >
            {(data) => <NowPlayingCard data={data} />}
        </AsyncWidget>
    );
}

function NowPlayingCard({ data }: { data: PlayingData }) {
    const playing = data.playing_data;
    const track = playing?.type === "track" ? playing.item : null;

    return (
        <NowPlayingFrame
            active={playing !== null}
            title={playing ? `Last updated ${new Date(playing.timestamp).toLocaleString()}` : "Offline"}
        >
            <Turntable
                className="w-72 md:w-80"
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
                        <h2 className="text-4xl">Either an ad or podcast</h2>
                        <small>spotify api couldn&apos;t return data for this one</small>
                    </>
                ) : (
                    <>
                        <h2 className="text-4xl">Currently offline</h2>
                        <h4 className="text-2xl">Check again later?</h4>
                    </>
                )}
            </div>
        </NowPlayingFrame>
    );
}
