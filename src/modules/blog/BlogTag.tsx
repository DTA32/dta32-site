import { cached, prerenderData } from "@/lib/prerender";
import { fetchCategoryDescription } from "./api";
import BlogFrame from "./BlogFrame";
import PagedList from "./paged-list/PagedList";
import TagFilter from "./TagFilter";

type BlogTagProps = { className?: string; category: string; page: number };

/** The posts of one category. */
export default async function BlogTag({ className, category, page }: BlogTagProps) {
    const description = await prerenderData(() => fetchCategoryDescription(category, cached));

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
            <PagedList page={page} category={category} />
        </BlogFrame>
    );
}
