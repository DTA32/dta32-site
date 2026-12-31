import BlogTag from "@/modules/blog/BlogTag";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("All posts", "Every post, from here, Medium, DEV and Twitter.", "/blog/tags");

export default function Page() {
    return (
        <main>
            <BlogTag className="pt-14" />
        </main>
    );
}
