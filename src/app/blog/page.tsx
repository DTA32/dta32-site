import Blog from "@/components/blog/Blog";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Blog", "Tutorials, quotes, random stories, rants, etc.", "/blog");

export default function Page() {
    // The extra top padding clears the navbar, which floats over the page.
    return (
        <main>
            <Blog className="pt-14" />
        </main>
    );
}
