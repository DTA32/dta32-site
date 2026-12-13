import BlogCard from "./BlogCard";
import { Preview } from "@/app/types/Blog";
import { apiGet } from "@/lib/api";

// Server Component: fetched per request (cached 60 s), so the list never goes stale.
export default async function BlogList() {
    const articles = await apiGet<Preview[]>("/v3/blog", { next: { revalidate: 60 } }).catch(() => [] as Preview[]);
    // NOTE: temporary error handling
    if (articles.length === 0) return <div className="text-2xl text-center">Whoops, blog data not found</div>;
    return (
        <>
            {articles.map((article) => {
                return <BlogCard key={article.slug} {...article} />;
            })}
        </>
    );
}