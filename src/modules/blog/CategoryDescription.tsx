import { cached } from "@/lib/prerender";
import { fetchCategories, fetchCategoryDescription } from "./api";
import { PickedDescription } from "./CategoryFilter";

/** The description of the category picked in a CategoryFilter. All of them come along, so it shows at once. */
export default async function CategoryDescription() {
    // The posts can do without the descriptions.
    const categories = await fetchCategories(cached).catch(() => []);
    const descriptions = await Promise.all(
        categories.map(async (category) => [category, await fetchCategoryDescription(category, cached).catch(() => "")]),
    );
    return <PickedDescription descriptions={Object.fromEntries(descriptions)} />;
}
