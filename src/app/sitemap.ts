import type { MetadataRoute } from "next";
import { apiGet } from "@/lib/api";
import { siteURL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    // If the API is down, still serve the fixed pages. Only posts written here: the copies from Medium and
    // DEV name the original as canonical.
    const posts = await apiGet<{ slug: string }[]>("/v3/blog?source=site&limit=50", { next: { revalidate: 60 } }).catch(() => []);
    const pages = ["", "/blog", "/blog/tags", "/music", "/photos", "/movies", "/contact"];
    return [
        ...pages.map((path) => ({ url: `${siteURL}${path}` })),
        ...posts.map((post) => ({ url: `${siteURL}/blog/${encodeURIComponent(post.slug)}` })),
    ];
}
