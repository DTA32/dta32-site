import { cn } from "@/lib/utils";

export const pillStyle = (selected: boolean) =>
    cn(
        "block rounded-full border px-4 py-2",
        selected ? "border-foreground bg-foreground text-background" : "bg-card hover:border-foreground/40",
    );
