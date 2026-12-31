import { cached } from "@/lib/prerender";
import { fetchCategories, fetchCategoryDescription } from "./api";
import { CategoryDescription } from "./CategoryFilter";

/** The line under the title. Inside a CategoryFilter it changes to the picked category's description. */
export default async function Tagline() {
    // Without the descriptions, the line just stays the same.
    const categories = await fetchCategories(cached).catch(() => []);
    const descriptions = await Promise.all(
        categories.map(async (category) => [category, await fetchCategoryDescription(category, cached).catch(() => "")]),
    );

    return (
        <p aria-live="polite" className="mb-4 text-xl">
            <CategoryDescription descriptions={Object.fromEntries(descriptions)}>
                tutorial, quotes, random story, rant, etc.
            </CategoryDescription>
        </p>
    );
}
