import { ReactNode } from "react";

/** The card and header, the same while loading, loaded and failed. */
export default function TopTracksFrame({ period, children }: { period?: ReactNode; children: ReactNode }) {
    return (
        <div className="rounded-xl bg-gray-500/50 flex flex-col w-1/2 min-w-fit h-fit lg:h-auto text-zinc-200 backdrop-blur-md">
            <div className="rounded-t-xl bg-gray-600/50 w-full flex flex-col items-center p-2 backdrop-blur-md">
                <h1 className="text-3xl">Top tracks</h1>
                {period}
            </div>
            {children}
        </div>
    );
}
