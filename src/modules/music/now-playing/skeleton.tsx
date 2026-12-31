import NowPlayingFrame from "./NowPlayingFrame";
import Turntable from "./Turntable";

export default function NowPlayingSkeleton() {
    return (
        <NowPlayingFrame>
            <Turntable className="w-full max-w-72 md:w-80 md:max-w-none" />
            <div role="status" aria-label="Loading now playing" className="flex flex-col gap-4 animate-pulse">
                <div className="w-40 bg-slate-700 h-7 rounded" />
                <div className="w-52 bg-slate-700 h-10 rounded" />
                <div className="w-44 bg-slate-700 h-8 rounded" />
            </div>
        </NowPlayingFrame>
    );
}
