import { ReactNode } from "react";
import Desk from "./Desk";

/** The post lies on a desk, also while it loads or when it can't be found. */
export default function Layout({ children }: { children: ReactNode }) {
    return (
        <>
            <Desk />
            {children}
        </>
    );
}
