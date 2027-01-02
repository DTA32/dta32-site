import BlogTag from "@/modules/blog/BlogTag";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
    title: "All posts",
    description: "Every post, from here, Medium, DEV and Twitter.",
    path: "/blog/tags",
});

export default function Page() {
    return (
        <main>
            <BlogTag className="pt-14" />
        </main>
    );
}
