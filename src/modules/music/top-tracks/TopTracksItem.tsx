import Image from "next/image";
import { TrackItem } from "../types";

export default function TopTracksItem({ data }: { data: TrackItem }) {
    return (
        <a target="_blank" href={data.link} className="grid grid-cols-8 items-center py-2 gap-2 w-full h-full pr-4">
            <p className="text-lg text-center">
                {data.rank === 0 ? (
                    <span role="img" aria-label="Pinned">
                        ★
                    </span>
                ) : (
                    data.rank
                )}
            </p>
            {data.imageUrl ? (
                <Image src={data.imageUrl} alt="" width={48} height={48} unoptimized loading="lazy" />
            ) : (
                <div className="w-full max-w-12 aspect-square bg-gray-800" />
            )}
            <div className="flex flex-col col-span-6 min-w-0">
                <p className="text-xl truncate">{data.title}</p>
                <p>{data.artist}</p>
            </div>
        </a>
    );
}
