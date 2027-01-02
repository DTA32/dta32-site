import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categoryPath, categorySlug, fetchArticles, fetchCategories } from "@/modules/blog/api";
import BlogTag from "@/modules/blog/BlogTag";
import { cached } from "@/lib/prerender";
import { pageMetadata } from "@/lib/site";

type PageProps = { params: Promise<{ tag: string }> };

// Pages are made on the first visit, then cached like the others.
export const generateStaticParams = () => [];

/** The category as the API spells it. Posts can also have one that isn't in the list. */
async function findCategory(params: PageProps["params"]) {
    const { tag } = await params;
    const slug = categorySlug(decodeURIComponent(tag));
    const listed = (await fetchCategories(cached)).find((category) => categorySlug(category) === slug);
    if (listed) return listed;
    const [article] = await fetchArticles(decodeURIComponent(tag).replace(/-/g, " "), 1, cached);
    return article?.category ?? notFound();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const category = await findCategory(params);
    return pageMetadata({
        title: category,
        description: `Posts about ${category.toLowerCase()}.`,
        path: categoryPath(category),
    });
}

export default async function Page({ params }: PageProps) {
    return (
        <main>
            <BlogTag className="pt-14" category={await findCategory(params)} />
        </main>
    );
}
