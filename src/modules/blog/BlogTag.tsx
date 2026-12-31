import { cached, prerenderData } from "@/lib/prerender";
import { fetchCategoryDescription } from "./api";
import BlogFrame from "./BlogFrame";
import BlogList from "./BlogList";
import TagFilter from "./TagFilter";

/** Every post of one category, or of all of them. */
export default async function BlogTag({ className, category }: { className?: string; category?: string }) {
    const description = category
        ? await prerenderData(() => fetchCategoryDescription(category, cached))
        : "tutorial, quotes, random story, rant, etc.";

    return (
        <BlogFrame
            className={className}
            intro={
                <>
                    <TagFilter current={category} />
                    {description && <p className="mt-2 text-xl">{description}</p>}
                </>
            }
        >
            {/* 50 is the most the API returns at once. */}
            <BlogList category={category} limit={50} layout="grid" />
        </BlogFrame>
    );
}
