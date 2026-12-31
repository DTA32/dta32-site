"use client";
import { ExternalLink } from "lucide-react";
import AsyncWidget from "@/components/AsyncWidget";
import WidgetError from "@/components/WidgetError";
import { profiles } from "@/lib/profiles";
import { fetchVinyls } from "../api";
import { VinylCollection } from "../types";
import Record, { Records } from "./Record";
import VinylsSkeleton from "./skeleton";
import VinylsFrame from "./VinylsFrame";

const load = () => fetchVinyls();

export default function VinylsClient({ initial }: { initial?: VinylCollection }) {
    return (
        <AsyncWidget
            initial={initial}
            load={load}
            skeleton={<VinylsSkeleton />}
            error={(retry) => (
                <VinylsFrame>
                    <WidgetError message="Couldn't load my vinyls" onRetry={retry} />
                </VinylsFrame>
            )}
        >
            {({ total, items }) => (
                <VinylsFrame
                    summary={
                        <a
                            href={profiles.discogs}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 md:text-lg"
                        >
                            {total} {total === 1 ? "record" : "records"} on Discogs
                            <ExternalLink aria-hidden className="h-3 w-3" />
                        </a>
                    }
                >
                    {items.length === 0 ? (
                        <p className="p-8 text-center">No records yet</p>
                    ) : (
                        <Records>
                            {items.map((vinyl) => (
                                <Record key={vinyl.id} vinyl={vinyl} />
                            ))}
                        </Records>
                    )}
                </VinylsFrame>
            )}
        </AsyncWidget>
    );
}
