import type { Metadata } from "next";

export const siteURL = "https://dta32.my.id";

/** Metadata for a fixed page. A page's openGraph replaces the root's, so the share image is set again here. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            title,
            description,
            type: "website",
            url: path,
            images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "DTA32" }],
        },
        twitter: { card: "summary_large_image" },
    };
}
