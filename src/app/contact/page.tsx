import Footer from "@/components/Footer";
import Contact from "@/modules/contact/Contact";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
    title: "Contact",
    description: "My contacts and links.",
    path: "/contact",
});

export default function Page() {
    // The extra top padding clears the navbar, which floats over the page.
    return (
        <div className="relative">
            <main>
                <Contact className="pt-20 md:pt-20" />
            </main>
            <Footer />
        </div>
    );
}
