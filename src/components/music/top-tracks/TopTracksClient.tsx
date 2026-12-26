"use client";
import AsyncWidget from "@/components/AsyncWidget";
import { fetchTopTracks } from "../api";
import { TopTracksResponse } from "../types";
import TopTracksError from "./error";
import TopTracksFrame from "./TopTracksFrame";
import TopTracksItem from "./TopTracksItem";
import TopTracksSkeleton from "./skeleton";

const load = () => fetchTopTracks();

export default function TopTracksClient({ initial }: { initial?: TopTracksResponse }) {
    return (
        <AsyncWidget
            initial={initial}
            load={load}
            skeleton={<TopTracksSkeleton />}
            error={(retry) => <TopTracksError onRetry={retry} />}
        >
            {(data) => (
                <TopTracksFrame period={<h2 className="text-lg">{data.period}</h2>}>
                    {data.tracks.length === 0 ? (
                        <p className="p-8 text-center">Nothing played yet this month</p>
                    ) : (
                        <div className="flex flex-col divide-y lg:overflow-y-auto">
                            {data.tracks.map((track, i) => (
                                <TopTracksItem key={i} data={track} />
                            ))}
                        </div>
                    )}
                </TopTracksFrame>
            )}
        </AsyncWidget>
    );
}
