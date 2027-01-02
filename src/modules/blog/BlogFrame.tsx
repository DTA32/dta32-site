import Link from "next/link";
import { ReactNode } from "react";
import Heading, { Subsection } from "@/components/Heading";
import { cn } from "@/lib/utils";
import QuotesGraffiti from "./QuotesGraffiti";

type BlogFrameProps = {
    className?: string;
    /** What sits under the title. */
    intro: ReactNode;
    children: ReactNode;
};

/** The background, graffiti and title that the blog and its tag pages share. */
export default function BlogFrame({ className, intro, children }: BlogFrameProps) {
    return (
        <section
            aria-labelledby="blog-heading"
            className={cn("min-h-screen h-full w-full bg-background relative flex", className)}
        >
            <QuotesGraffiti />
            {/* Roomier on phones: there the quotes only fit between the rows, not beside them. */}
            <div className="flex-1 min-w-0 container z-10 flex flex-col items-center gap-20 pt-16 pb-24 md:gap-16 md:pt-8 md:pb-16">
                <header data-graffiti-avoid className="flex flex-col self-stretch md:self-center md:max-w-full items-center gap-2 text-center">
                    <Heading id="blog-heading" className="text-4xl">
                        <Link href="/blog">Blog</Link>
                    </Heading>
                    {intro}
                </header>
                <Subsection>{children}</Subsection>
            </div>
        </section>
    );
}
