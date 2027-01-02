import Photos from "@/modules/photos/Photos";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
    title: "Photos",
    description: "Places, people, landscapes, memories, and random things.",
    path: "/photos",
});

export default function Page() {
    // The extra top padding clears the navbar, which floats over the page.
    return (
        <main>
            <Photos className="pt-20 md:pt-24" />
        </main>
    );
}
