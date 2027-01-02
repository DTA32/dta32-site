import type { Metadata } from "next";

export const siteURL = "https://dta32.my.id";

type PageMetadata = {
    title: string;
    description: string;
    /** From the root, like "/blog". */
    path: string;
};

/** Metadata for a fixed page. A page's openGraph replaces the root's, so the share image is set again here. */
export function pageMetadata({ title, description, path }: PageMetadata): Metadata {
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
