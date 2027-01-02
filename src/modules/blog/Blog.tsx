import BlogFrame from "./BlogFrame";
import BlogList from "./BlogList";
import Bookshelf from "./bookshelf/Bookshelf";
import { CategoryFilter } from "./CategoryFilter";
import OtherPlaces from "./OtherPlaces";
import TagFilter from "./TagFilter";
import Tagline from "./Tagline";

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
                        <Tagline />
                        <TagFilter inPlace={filterInPlace} />
                    </>
                }
            >
                <BlogList />
                <Bookshelf />
                <OtherPlaces />
            </BlogFrame>
        </CategoryFilter>
    );
}
