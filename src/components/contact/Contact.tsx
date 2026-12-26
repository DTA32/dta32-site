import Link from "next/link";
import { cn } from "@/lib/utils";
import ContactList from "./ContactList";

export default function Contact({ className }: { className?: string }) {
    return (
        <div
            className={cn(
                "flex flex-col w-full text-zinc-200 items-center gap-8 min-h-screen pt-8 pb-64 md:pb-16 md:py-16 px-4 md:px-0 bg-[url('https://static.dta32.my.id/personal/background/contact.jpg')] bg-no-repeat bg-cover bg-right-bottom bg-scroll",
                className,
            )}
        >
            <div className="flex flex-col space-y-2 text-center">
                <h1 className="text-4xl">
                    <Link href="/contact">Contact</Link>
                </h1>
                <p className="text-zinc-200/75">and links</p>
            </div>
            <div className="container mx-auto flex justify-center">
                <ContactList />
            </div>
        </div>
    );
}
