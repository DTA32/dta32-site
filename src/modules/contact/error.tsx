"use client";
import WidgetError from "@/components/WidgetError";

export default function ContactError({ onRetry }: { onRetry: () => void }) {
    return <WidgetError message="Couldn't load my contacts" onRetry={onRetry} />;
}
