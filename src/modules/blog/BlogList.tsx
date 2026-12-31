import { cached, prerenderData } from "@/lib/prerender";
import { fetchArticles } from "./api";
import BlogListClient from "./BlogListClient";

type BlogListProps = {
    /** Only posts of this category. */
    category?: string;
    limit?: number;
    layout?: "row" | "grid";
};

export default async function BlogList({ category, limit, layout = "row" }: BlogListProps) {
    const initial = await prerenderData(() => fetchArticles(category, limit, cached));
    return <BlogListClient initial={initial} category={category} limit={limit} layout={layout} />;
}
