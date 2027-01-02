import { notFound } from "next/navigation";
import { cached } from "@/lib/prerender";
import { fetchArticles } from "@/modules/blog/api";

export type PageParams = Promise<{ page?: string | string[] }>;

/** The number in `?page=2`, or 1 without it. A page without posts is a 404, except the first. */
export async function pageNumber(searchParams: PageParams, category?: string) {
    const { page: param = "1" } = await searchParams;
    if (typeof param !== "string" || !/^[1-9]\d{0,3}$/.test(param)) notFound();
    const page = Number(param);
    if (page > 1 && (await fetchArticles({ page, category }, cached)).items.length === 0) notFound();
    return page;
}
