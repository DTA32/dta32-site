import BlogFrame from "./BlogFrame";
import BlogList from "./BlogList";
import Books from "./books/Books";
import OtherPlaces from "./OtherPlaces";
import TagFilter from "./TagFilter";

export default function Blog({ className }: { className?: string }) {
    return (
        <BlogFrame
            className={className}
            intro={
                <>
                    <p className="mb-4 text-xl">tutorial, quotes, random story, rant, etc.</p>
                    <TagFilter />
                </>
            }
        >
            <BlogList />
            <Books />
            <OtherPlaces />
        </BlogFrame>
    );
}
