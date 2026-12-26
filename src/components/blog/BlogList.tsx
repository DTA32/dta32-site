import { apiGet } from "@/lib/api";
import BlogCards from "./BlogCards";
import BlogListFallback from "./BlogListFallback";
import { Preview } from "./types";

// `next start` or the host refreshing the cached page, as opposed to `next build` or `next dev`.
const isLiveRefresh = process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build";

// Server Component, refetched at most every 60 s.
export default async function BlogList() {
    let articles: Preview[];
    try {
        articles = await apiGet<Preview[]>("/v3/blog", { next: { revalidate: 60 } });
    } catch (error) {
        // Throwing makes Next.js keep the last good page; rendering a fallback would replace it.
        if (isLiveRefresh) throw error;
        // There is no earlier page to keep, and an API outage shouldn't block a deploy.
        return <BlogListFallback />;
    }
    return <BlogCards articles={articles} />;
}
