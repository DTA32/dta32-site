import type { MetadataRoute } from "next";
import { cached } from "@/lib/prerender";
import { siteURL } from "@/lib/site";
import { fetchArticles } from "@/modules/blog/api";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    // If the API is down, still serve the fixed pages. Only posts written here: the copies from Medium and
    // DEV name the original as canonical.
    const posts = await fetchArticles({ source: "site", limit: 50 }, cached)
        .then(({ items }) => items)
        .catch(() => []);
    const pages = ["", "/blog", "/music", "/photos", "/movies", "/contact"];
    return [
        ...pages.map((path) => ({ url: `${siteURL}${path}` })),
        ...posts.map((post) => ({ url: `${siteURL}/blog/${encodeURIComponent(post.slug!)}` })),
    ];
}
