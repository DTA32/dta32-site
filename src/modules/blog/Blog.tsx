import Link from "next/link";
import Heading, { Subsection } from "@/components/Heading";
import { cn } from "@/lib/utils";
import BlogList from "./BlogList";
import QuotesGraffiti from "./QuotesGraffiti";

export default function Blog({ className }: { className?: string }) {
    return (
        <section
            aria-labelledby="blog-heading"
            className={cn("min-h-screen h-full w-full bg-background relative flex", className)}
        >
            <QuotesGraffiti />
            <div className="flex-1 container z-20 flex flex-col items-center gap-16 py-8">
                <header data-graffiti-avoid className="flex flex-col space-y-2 text-center">
                    <Heading id="blog-heading" className="text-4xl">
                        <Link href="/blog">Blog</Link>
                    </Heading>
                    <p className="text-xl">tutorial, quotes, random story, rant, etc.</p>
                </header>
                <div className="z-10 flex flex-col md:flex-row gap-6 md:gap-12 overflow-x-auto w-full snap-x min-h-fit flex-1 items-center justify-center md:justify-start">
                    <Subsection>
                        <BlogList />
                    </Subsection>
                </div>
            </div>
        </section>
    );
}
