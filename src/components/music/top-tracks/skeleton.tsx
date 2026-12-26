import TopTracksFrame from "./TopTracksFrame";

// Same grid and line heights as TopTracksItem, so nothing jumps when the tracks arrive.
export default function TopTracksSkeleton() {
    return (
        <TopTracksFrame period={<div className="w-36 h-5 my-1 rounded bg-slate-700 animate-pulse" />}>
            <div role="status" aria-label="Loading top tracks" className="flex flex-col divide-y lg:overflow-y-auto">
                {Array.from({ length: 10 }, (_, i) => (
                    <div key={i} className="grid grid-cols-8 items-center py-2 gap-2 w-full pr-4 animate-pulse">
                        <div className="w-4 h-4 rounded bg-slate-700 justify-self-center" />
                        <div className="w-full max-w-12 aspect-square rounded bg-slate-700" />
                        <div className="flex flex-col col-span-6 w-56 lg:w-80">
                            <div className="w-40 h-5 my-1 rounded bg-slate-700" />
                            <div className="w-28 h-4 my-1 rounded bg-slate-700" />
                        </div>
                    </div>
                ))}
            </div>
        </TopTracksFrame>
    );
}
