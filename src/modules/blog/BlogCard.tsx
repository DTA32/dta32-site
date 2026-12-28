import Heading from "@/components/Heading";
import { Preview } from "./types";
import Image from "next/image";
import Link from "next/link";

export default function BlogCard(props: Preview) {
    const imageSrc: string = props.image ? props.image : "https://static.dta32.my.id/personal/blogPlaceholder.jpg";

    return (
        <Link
            href={`/blog/${props.slug}`}
            className="w-full rounded-md hover:shadow-md flex flex-col bg-card dark:ring-1 dark:ring-border"
        >
            <Image
                src={imageSrc}
                alt="" // the title is right below, in the same link
                className="h-44 w-full bg-gray-500 rounded-t-md object-cover"
                width={320}
                height={240}
            />
            <div className="p-4 flex flex-col gap-3">
                <p>{props.category}</p>
                <Heading className="font-semibold text-xl">{props.title}</Heading>
                <p className="line-clamp-5 min-h-[5lh]">{props.description}</p>
            </div>
        </Link>
    );
}
