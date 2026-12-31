import { ReactNode } from "react";

/**
 * The shelf: `children` are list items whose first 150 or 180 px stand on the board, with room for a
 * label under it. The board spans the whole width, or everything there is to scroll to if that's more.
 */
export default function Board({ children }: { children: ReactNode }) {
    return (
        <div className="-mr-8 overflow-x-auto md:mr-0">
            <div className="relative w-max min-w-full pb-2">
                <div
                    aria-hidden
                    className="absolute inset-x-0 top-[150px] h-4 bg-[url('/shelf.webp')] bg-cover shadow-[0_6px_12px_rgb(0_0_0/0.35)] md:top-[180px]"
                />
                <ul role="list" className="relative flex gap-[18px] px-2 md:gap-6 md:px-6">
                    {children}
                </ul>
            </div>
        </div>
    );
}
