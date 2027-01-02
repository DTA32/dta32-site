import { cached, prerenderData } from "@/lib/prerender";
import { fetchArticles } from "./api";
import BlogListClient from "./BlogListClient";

/** A row with the latest posts, filtered by the category picked in a CategoryFilter. */
export default async function BlogList() {
    return <BlogListClient initial={await prerenderData(() => fetchArticles({ preview: true }, cached))} />;
}
