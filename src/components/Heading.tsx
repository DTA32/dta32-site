"use client";
import { ComponentProps, createContext, ReactNode, useContext } from "react";

const Level = createContext(1);

/** Headings inside are one level deeper. Wrap whatever sits under a heading. */
export function Subsection({ children }: { children: ReactNode }) {
    return <Level value={useContext(Level) + 1}>{children}</Level>;
}

/**
 * An h1–h6 picked by how many Subsections it's in, because the widgets are used at different depths:
 * "Blog" is the h1 of /blog, but an h2 on the home page.
 */
export default function Heading(props: ComponentProps<"h1">) {
    const Tag = `h${Math.min(useContext(Level), 6)}` as "h1";
    return <Tag {...props} />;
}
