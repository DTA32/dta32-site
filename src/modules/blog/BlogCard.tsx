import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import Heading from "@/components/Heading";
import { plainText } from "./plain-text";
import { sources } from "./sources";
import { Preview } from "./types";

export default function BlogCard(props: Preview) {
    const imageSrc: string = props.image ? props.image : "https://static.dta32.my.id/personal/blogPlaceholder.jpg";
    const source = sources[props.source];

    return (
        <Link
            href={`/blog/${props.slug}`}
            className="relative w-full rounded-md hover:shadow-md flex flex-col bg-card dark:ring-1 dark:ring-border"
        >
            <Image
                src={imageSrc}
                alt="" // the title is right below, in the same link
                className="h-44 w-full bg-gray-500 rounded-t-md object-cover"
                width={400}
                height={240}
            />
            {source && (
                <span className="absolute left-3 top-3 flex items-center gap-2 rounded-2xl border border-white/20 bg-[#0d1117]/80 py-1.5 pl-2.5 pr-3 text-sm text-white">
                    <FontAwesomeIcon icon={source.icon} className="h-4" />
                    <span className="sr-only">From </span>
                    {source.name}
                </span>
            )}
            <div className="p-4 flex flex-col gap-3">
                <p>{props.category}</p>
                <Heading className="font-semibold text-xl">{props.title}</Heading>
                <p className="line-clamp-5 min-h-[5lh]">{plainText(props.description)}</p>
            </div>
        </Link>
    );
}
