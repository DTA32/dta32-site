import type { MetadataRoute } from "next";
import { apiGet } from "@/lib/api";
import { siteURL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    // If the API is down, still serve the fixed pages.
    const posts = await apiGet<{ slug: string }[]>("/v3/blog", { next: { revalidate: 60 } }).catch(() => []);
    const pages = ["", "/blog", "/music", "/contact"];
    return [
        ...pages.map((path) => ({ url: `${siteURL}${path}` })),
        ...posts.map((post) => ({ url: `${siteURL}/blog/${encodeURIComponent(post.slug)}` })),
    ];
}
