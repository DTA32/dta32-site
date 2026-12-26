"use client";

import dynamic from "next/dynamic";
import { ErrorBoundary } from "react-error-boundary";
import ContactError from "./ContactError";
import ContactSkeleton from "./ContactSkeleton";

// Client-only: the list fetches when it mounts, and the icon pack is too heavy for the first load.
const ContactList = dynamic(() => import("./ContactList"), { ssr: false, loading: () => <ContactSkeleton /> });

export default function Contact() {
    return (
        <div className="flex flex-col w-full text-zinc-200 items-center gap-8 min-h-screen pt-8 pb-64 md:pb-16 md:py-16 px-4 md:px-0 bg-[url('https://static.dta32.my.id/personal/background/contact.jpg')] bg-no-repeat bg-cover bg-right-bottom bg-scroll">
            <div className="flex flex-col space-y-2 text-center">
                <h1 className="text-4xl">Contact</h1>
                <p className="text-zinc-200/75">and links</p>
            </div>
            <div className="container mx-auto flex justify-center">
                {/* The list handles its own fetch errors; this catches its code failing to load. */}
                <ErrorBoundary fallback={<ContactError onRetry={() => window.location.reload()} />}>
                    <ContactList />
                </ErrorBoundary>
            </div>
        </div>
    );
}
