import { cached, prerenderData } from "@/lib/prerender";
import { fetchArticles } from "../api";
import PagedListClient from "./PagedListClient";

/** One page of all posts, or of one category. */
export default async function PagedList({ page, category }: { page: number; category?: string }) {
    const initial = await prerenderData(() => fetchArticles({ page, category }, cached));
    // The key starts over on another page, instead of keeping the posts of this one.
    return <PagedListClient key={`${category}-${page}`} initial={initial} page={page} category={category} />;
}
