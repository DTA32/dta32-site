import Image from "next/image";
import { TrackItem } from "../types";

export default function TopTracksItem({ data }: { data: TrackItem }) {
    return (
        <a target="_blank" href={data.link} className="grid grid-cols-8 items-center py-2 gap-2 w-full h-full pr-4">
            <p className="text-lg text-center">{data.rank === 0 ? "★" : data.rank.toString()}</p>
            {data.imageUrl ? (
                <Image src={data.imageUrl} alt={data.title} width={48} height={48} unoptimized loading="lazy" />
            ) : (
                <div className="w-full max-w-12 aspect-square bg-gray-800" />
            )}
            <div className="flex flex-col col-span-6">
                <h4 className="text-xl truncate">{data.title}</h4>
                <h6>{data.artist}</h6>
            </div>
        </a>
    );
}
