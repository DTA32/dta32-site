/** Markdown as plain text, for previews. Also handles links and code blocks cut off halfway. */
export function plainText(markdown: string) {
    return markdown
        .replace(/```[\s\S]*?(```|$)/g, " ")
        .replace(/!\[[^\]]*(\]\([^)]*(\)|$)|$)/g, " ")
        .replace(/\[([^\]]*)\]\([^)]*(\)|$)/g, "$1")
        .replace(/^\s*(#{1,6}|>|[-*+]|\d+\.|-{3,})(\s+|$)/gm, "")
        .replace(/[*`]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}
