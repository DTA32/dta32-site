import { ReactNode } from "react";
import Heading from "@/components/Heading";

/** The card and header, the same while loading, loaded and failed. */
export default function TopTracksFrame({ period, children }: { period?: ReactNode; children: ReactNode }) {
    return (
        <section
            aria-labelledby="top-tracks-heading"
            className="rounded-xl bg-gray-500/50 dark:bg-card/70 flex flex-col w-1/2 min-w-fit h-fit lg:h-auto text-zinc-200 backdrop-blur-md"
        >
            <header className="rounded-t-xl bg-gray-600/50 dark:bg-background/50 w-full flex flex-col items-center p-2 backdrop-blur-md">
                <Heading id="top-tracks-heading" className="text-3xl">
                    Top tracks
                </Heading>
                {period}
            </header>
            {children}
        </section>
    );
}
