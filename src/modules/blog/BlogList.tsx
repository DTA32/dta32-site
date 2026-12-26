import { cached, prerenderData } from "@/lib/prerender";
import { fetchArticles } from "./api";
import BlogListClient from "./BlogListClient";

export default async function BlogList() {
    return <BlogListClient initial={await prerenderData(() => fetchArticles(cached))} />;
}
