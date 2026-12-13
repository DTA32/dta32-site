import BlogCard from "./BlogCard";
import { Preview } from "@/app/types/Blog";
import { use } from "react";
import { apiGet } from "@/lib/api";

function fetchArticles() {
    return apiGet<Preview[]>("/v3/blog");
}
const promise = fetchArticles();
export default function BlogList() {
    const articles = use(promise);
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