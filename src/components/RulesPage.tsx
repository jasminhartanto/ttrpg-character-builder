import { useState } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { WIKI_PAGES, type WikiPageId } from "../wiki/pages";

export default function RulesPage() {
    const [activePageId, setActivePageId] = useState<WikiPageId>("introduction");
    const activePage = WIKI_PAGES.find((w) => w.id === activePageId);

    return (
        <>
            {WIKI_PAGES.map((w) => (
                <button key={w.id}
                    onClick={() => setActivePageId(w.id)}>{w.displayName}</button>
            ))}
            <Markdown remarkPlugins={[remarkGfm]}>
                {activePage?.content}
            </Markdown>
        </>
    );
}