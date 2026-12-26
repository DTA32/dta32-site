"use client";
import { ReactNode, useEffect, useState } from "react";
import { useNear } from "./LazySection";

type AsyncWidgetProps<T> = {
    /** Data from the server render, if it had any. */
    initial?: T;
    /** Whether `initial` may stay on screen when refreshing it fails. */
    keepStale?: boolean;
    /** Must be stable between renders: a new function means a new fetch. */
    load: () => Promise<T>;
    skeleton: ReactNode;
    error: (retry: () => void) => ReactNode;
    children: (data: T) => ReactNode;
};

/**
 * With `initial`: shows it at once (so it's in the HTML), then swaps in fresh data from the browser.
 * Without: skeleton while the browser loads the data, error UI with a working retry if that fails.
 * In a LazySection, the browser only starts loading once the section is close.
 */
export default function AsyncWidget<T>({ initial, keepStale = true, load, skeleton, error, children }: AsyncWidgetProps<T>) {
    const near = useNear();
    const [data, setData] = useState(initial);
    const [failed, setFailed] = useState(false);
    const [attempt, setAttempt] = useState(0);

    // Fetch here, not while rendering with `use`: React can discard a render that never got shown and
    // start over, which sent the request again each time, hundreds of times with a fast API.
    useEffect(() => {
        if (!near) return;
        let active = true;
        load().then(
            (fresh) => active && setData(fresh),
            () => {
                if (!active) return;
                if (!keepStale) setData(undefined);
                setFailed(true);
            },
        );
        return () => {
            active = false;
        };
    }, [attempt, keepStale, load, near]);

    const retry = () => {
        setFailed(false);
        setAttempt((n) => n + 1);
    };

    if (data !== undefined) return children(data);
    return failed ? error(retry) : skeleton;
}
