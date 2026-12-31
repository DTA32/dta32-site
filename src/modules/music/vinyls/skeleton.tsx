import { Records } from "./Record";
import VinylsFrame from "./VinylsFrame";

export default function VinylsSkeleton() {
    return (
        <VinylsFrame summary={<div className="w-44 h-5 my-0.5 md:my-1 rounded bg-slate-700 animate-pulse" />}>
            <div role="status" aria-label="Loading vinyls">
                <Records>
                    {Array.from({ length: 3 }, (_, i) => (
                        <li key={i} className="w-56 shrink-0 animate-pulse">
                            <div className="h-[168px] w-[168px] rounded-sm bg-slate-700" />
                            <div className="mt-[30px] h-4 w-36 rounded bg-slate-700" />
                            <div className="mt-2 h-4 w-24 rounded bg-slate-700" />
                        </li>
                    ))}
                </Records>
            </div>
        </VinylsFrame>
    );
}
