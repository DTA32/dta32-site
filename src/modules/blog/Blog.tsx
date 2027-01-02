import BlogFrame from "./BlogFrame";
import BlogList from "./BlogList";
import Bookshelf from "./bookshelf/Bookshelf";
import CategoryDescription from "./CategoryDescription";
import { CategoryFilter, WithoutCategory } from "./CategoryFilter";
import OtherPlaces from "./OtherPlaces";
import PagedList from "./paged-list/PagedList";
import TagFilter from "./TagFilter";

type BlogProps = {
    className?: string;
    /** The tags filter the posts right here, as on the home page. Otherwise they link to the tag pages. */
    filterClientSide?: boolean;
    /** Show this page of all the posts, instead of a row with the latest. */
    page?: number;
};

export default function Blog({ className, filterClientSide, page }: BlogProps) {
    return (
        <CategoryFilter>
            <BlogFrame
                className={className}
                intro={
                    <>
                        <WithoutCategory>
                            <p className="mb-4 text-xl">tutorial, quotes, random story, rant, etc.</p>
                        </WithoutCategory>
                        <TagFilter clientSide={filterClientSide} />
                        {filterClientSide && <CategoryDescription />}
                    </>
                }
            >
                {page ? <PagedList page={page} /> : <BlogList />}
                <Bookshelf />
                <OtherPlaces />
            </BlogFrame>
        </CategoryFilter>
    );
}
