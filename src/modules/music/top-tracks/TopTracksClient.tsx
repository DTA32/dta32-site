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
                <TopTracksFrame period={<p className="text-lg">{data.period}</p>}>
                    {data.tracks.length === 0 ? (
                        <p className="p-8 text-center">Nothing played yet this month</p>
                    ) : (
                        <ol role="list" className="flex flex-col divide-y lg:overflow-y-auto">
                            {data.tracks.map((track, i) => (
                                <li key={i}>
                                    <TopTracksItem data={track} />
                                </li>
                            ))}
                        </ol>
                    )}
                </TopTracksFrame>
            )}
        </AsyncWidget>
    );
}
