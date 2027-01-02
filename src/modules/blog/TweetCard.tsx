import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTwitter } from "@fortawesome/free-brands-svg-icons/faTwitter";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { formatDay } from "@/lib/date";
import { cn } from "@/lib/utils";
import { Preview } from "./types";

/** A tweet has no page here, so its card opens the original. */
export default function TweetCard({ description, image, date_created, source_url }: Preview) {
    // https://x.com/<handle>/status/<id>
    const handle = source_url.split("/")[3];

    return (
        <a
            href={source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[25.25rem] rounded-md hover:shadow-md flex flex-col gap-3.5 p-4 bg-card dark:ring-1 dark:ring-border"
        >
            <div className={cn("flex flex-1 flex-col", image ? "gap-3.5" : "gap-5")}>
                <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1d9bf0] text-white">
                        <FontAwesomeIcon icon={faTwitter} className="h-4" />
                    </span>
                    <span>@{handle}</span>
                    <ExternalLink aria-label="Opens on X in a new tab" className="ml-auto h-4 w-4" />
                </div>
                {description && (
                    <p
                        className={cn(
                            "whitespace-pre-line break-words text-xl",
                            image ? "line-clamp-4" : "line-clamp-[10]",
                        )}
                    >
                        {description}
                    </p>
                )}
                {image && (
                    // Takes the height that the text leaves, so the card stays as tall as the others.
                    <div className="relative flex-1 overflow-hidden rounded-lg bg-gray-500 dark:bg-muted">
                        <Image
                            src={image}
                            alt="Photo in the tweet"
                            fill
                            sizes="(min-width: 768px) 320px, 100vw"
                            className="object-cover"
                        />
                    </div>
                )}
            </div>
            <time dateTime={date_created.slice(0, 10)} className="text-sm text-foreground/65">
                {formatDay(date_created)}
            </time>
        </a>
    );
}
