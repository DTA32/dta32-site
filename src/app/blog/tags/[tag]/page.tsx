import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categorySlug, fetchArticles, fetchCategories, postsPath } from "@/modules/blog/api";
import BlogTag from "@/modules/blog/BlogTag";
import { cached } from "@/lib/prerender";
import { pageMetadata } from "@/lib/site";
import { pageNumber, PageParams } from "../../page-number";

type PageProps = { params: Promise<{ tag: string }>; searchParams: PageParams };

/** The category as the API spells it. Posts can also have one that isn't in the list. */
async function findCategory(tag: string) {
    const slug = categorySlug(decodeURIComponent(tag));
    const listed = (await fetchCategories(cached)).find((category) => categorySlug(category) === slug);
    if (listed) return listed;
    const { items } = await fetchArticles({ category: decodeURIComponent(tag).replace(/-/g, " "), limit: 1 }, cached);
    return items[0]?.category ?? notFound();
}

async function load({ params, searchParams }: PageProps) {
    const category = await findCategory((await params).tag);
    return { category, page: await pageNumber(searchParams, category) };
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
    const { category, page } = await load(props);
    return pageMetadata({
        title: page === 1 ? category : `${category}, page ${page}`,
        description: `Posts about ${category.toLowerCase()}.`,
        path: postsPath(page, category),
    });
}

export default async function Page(props: PageProps) {
    return (
        <main>
            <BlogTag className="pt-14" {...await load(props)} />
        </main>
    );
}
