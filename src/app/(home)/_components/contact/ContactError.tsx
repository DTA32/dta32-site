"use client";
import WidgetError from "../WidgetError";

export default function ContactError({ onRetry }: { onRetry: () => void }) {
    return <WidgetError message="Couldn't load my contacts" onRetry={onRetry} />;
}
