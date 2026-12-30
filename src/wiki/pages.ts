import introduction from "./introduction.md?raw";
import character from "./character.md?raw";
import attributes from "./attributes.md?raw";
import proficiencies from "./proficiencies.md?raw";
import origins from "./origins.md?raw";
import motivations from "./motivations.md?raw";
import combat from "./combat.md?raw";
import combatActions from "./combatActions.md?raw";
import combatFlow from "./combatFlow.md?raw";
import testPage from "./testPage.md?raw";

export type WikiPage = {
    id: string,
    displayName: string,
    parentId: string | null, // null = chapter, otherwise the id of the chapter it belongs to
    content: string
};

// Keep subpages right below their chapter: the previous/next buttons follow this order.
export const WIKI_PAGES = [
    {
        id: "introduction",
        displayName: "Introduction",
        parentId: null,
        content: introduction
    },
    {
        id: "character",
        displayName: "Character",
        parentId: null,
        content: character
    },
    {
        id: "attributes",
        displayName: "Attributes",
        parentId: "character",
        content: attributes
    },
    {
        id: "proficiencies",
        displayName: "Proficiencies & Flaws",
        parentId: "character",
        content: proficiencies
    },
    {
        id: "origins",
        displayName: "Origins",
        parentId: "character",
        content: origins
    },
    {
        id: "motivations",
        displayName: "Motivations",
        parentId: "character",
        content: motivations
    },
    {
        id: "combat",
        displayName: "Combat",
        parentId: null,
        content: combat
    },
    {
        id: "combatActions",
        displayName: "Combat Actions",
        parentId: "combat",
        content: combatActions
    },
    {
        id: "combatFlow",
        displayName: "Combat Flow",
        parentId: "combat",
        content: combatFlow
    },
    {
        id: "testPage",
        displayName: "Test Page",
        parentId: null,
        content: testPage
    }
] as const satisfies WikiPage[];

export type WikiPageId = (typeof WIKI_PAGES)[number]["id"];
