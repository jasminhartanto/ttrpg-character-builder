import introduction from "./introduction.md?raw";
import attributes from "./attributes.md?raw";

export type WikiPage = {
    id: string,
    displayName: string,
    content: string
};

export const WIKI_PAGES = [
    {
        id: "introduction",
        displayName: "Introduction",
        content: introduction
    },
    {
        id: "attributes",
        displayName: "Attributes",
        content: attributes
    }
] as const satisfies WikiPage[];

export type WikiPageId = (typeof WIKI_PAGES)[number]["id"];