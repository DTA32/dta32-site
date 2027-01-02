import { ExternalLink } from "lucide-react";
import { ReactNode } from "react";
import Heading from "@/components/Heading";
import { profiles } from "@/lib/profiles";

export default function BookshelfFrame({ children }: { children: ReactNode }) {
    return (
        <section aria-labelledby="bookshelf-heading" data-graffiti-avoid className="flex w-full flex-col gap-7">
            <header className="flex items-center justify-between gap-4">
                <Heading id="bookshelf-heading" className="text-2xl md:text-3xl">
                    Bookshelf
                </Heading>
                <a href={profiles.goodreads} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    Goodreads
                    <ExternalLink aria-hidden className="h-3.5 w-3.5" />
                </a>
            </header>
            {children}
        </section>
    );
}
