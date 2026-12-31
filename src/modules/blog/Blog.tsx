import BlogFrame from "./BlogFrame";
import BlogList from "./BlogList";
import Books from "./books/Books";
import { CategoryFilter } from "./CategoryFilter";
import OtherPlaces from "./OtherPlaces";
import TagFilter from "./TagFilter";

type BlogProps = {
    className?: string;
    /** The tags filter the posts right here, as on the home page. Otherwise they link to the tag pages. */
    filterInPlace?: boolean;
};

export default function Blog({ className, filterInPlace }: BlogProps) {
    return (
        <CategoryFilter>
            <BlogFrame
                className={className}
                intro={
                    <>
                        <p className="mb-4 text-xl">tutorial, quotes, random story, rant, etc.</p>
                        <TagFilter inPlace={filterInPlace} />
                    </>
                }
            >
                <BlogList />
                <Books />
                <OtherPlaces />
            </BlogFrame>
        </CategoryFilter>
    );
}
