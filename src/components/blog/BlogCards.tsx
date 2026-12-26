import BlogCard from "./BlogCard";
import { Preview } from "./types";

export default function BlogCards({ articles }: { articles: Preview[] }) {
    if (articles.length === 0) return <p className="w-full text-2xl text-center">No posts yet</p>;
    return (
        // "contents": the parent lays out the cards, the same way it does the skeleton's.
        // role: Safari drops list semantics from lists without bullets.
        <ul role="list" className="contents">
            {articles.map((article) => (
                <li key={article.slug} className="w-80 shrink-0 flex snap-start">
                    <BlogCard {...article} />
                </li>
            ))}
        </ul>
    );
}
