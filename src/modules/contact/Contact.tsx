import Link from "next/link";
import Heading from "@/components/Heading";
import { cn } from "@/lib/utils";
import ContactList from "./ContactList";

type ContactProps = {
    className?: string;
    /** Inside a LazySection: load the list and background only once scrolled to. */
    lazy?: boolean;
};

export default function Contact({ className, lazy = false }: ContactProps) {
    return (
        <section
            aria-labelledby="contact-heading"
            className={cn(
                "flex flex-col w-full text-zinc-200 items-center gap-8 min-h-screen pt-8 pb-64 md:pb-16 md:py-16 px-4 md:px-0 bg-[url('https://static.dta32.my.id/personal/background/contact.jpg')] bg-no-repeat bg-cover bg-right-bottom bg-scroll",
                "[[data-near=false]_&]:bg-none",
                className,
            )}
        >
            <header className="flex flex-col space-y-2 text-center">
                <Heading id="contact-heading" className="text-4xl">
                    <Link href="/contact">Contact</Link>
                </Heading>
                <p className="text-zinc-200/75">and links</p>
            </header>
            <div className="container mx-auto flex justify-center">
                <ContactList lazy={lazy} />
            </div>
        </section>
    );
}
