import type { Metadata } from "next";
import { postsPath } from "@/modules/blog/api";
import Blog from "@/modules/blog/Blog";
import { pageMetadata } from "@/lib/site";
import { pageNumber, PageParams } from "./page-number";

type PageProps = { searchParams: PageParams };

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
    const page = await pageNumber(searchParams);
    return pageMetadata({
        title: page === 1 ? "Blog" : `Blog, page ${page}`,
        description: "Tutorials, quotes, random stories, rants, etc.",
        path: postsPath(page),
    });
}

export default async function Page({ searchParams }: PageProps) {
    // The extra top padding clears the navbar, which floats over the page.
    return (
        <main>
            <Blog className="pt-14" page={await pageNumber(searchParams)} />
        </main>
    );
}
