import { useState } from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { WIKI_PAGES, type WikiPageId } from "../wiki/pages";
import remarkLayout from "../wiki/remarkLayout";
import WikiHeader from "./WikiHeader";

// Own rendering for single Markdown elements: wide tables scroll inside their box
const MARKDOWN_COMPONENTS: Components = {
    table: ({ children }) => <div className="wiki-table"><table>{children}</table></div>
};

export default function RulesPage() {
    const [activePageId, setActivePageId] = useState<WikiPageId>("introduction");

    const activeIndex = WIKI_PAGES.findIndex((w) => w.id === activePageId);
    const activePage = WIKI_PAGES[activeIndex];
    const previousPage = WIKI_PAGES[activeIndex - 1];
    const nextPage = WIKI_PAGES[activeIndex + 1];

    const chapters = WIKI_PAGES.filter((w) => w.parentId === null);

    function turnPage(id: WikiPageId) {
        setActivePageId(id);
        window.scrollTo(0, 0);
    }

    function renderPageButton(page: (typeof WIKI_PAGES)[number]) {
        const isEmpty = page.content.trim() === "";

        return (
            <button
                className={isEmpty ? "empty" : ""}
                aria-current={page.id === activePageId ? "page" : undefined}
                onClick={() => setActivePageId(page.id)}>
                {page.displayName}
            </button>
        );
    }

    return (
        <div className="wiki theme-night">
            <nav aria-label="Rules">
                <ul>
                    {chapters.map((chapter) => (
                        <li key={chapter.id}>
                            {renderPageButton(chapter)}
                            <ul>
                                {WIKI_PAGES.filter((w) => w.parentId === chapter.id).map((subpage) => (
                                    <li key={subpage.id}>{renderPageButton(subpage)}</li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="wiki-page">
                <WikiHeader pageId={activePage.id} title={activePage.displayName} />

                <article>
                    {activePage.content.trim() === ""
                        ? <p className="wiki-empty">This page is still unwritten.</p>
                        : <Markdown remarkPlugins={[remarkGfm, remarkLayout]} components={MARKDOWN_COMPONENTS}>
                            {activePage.content}
                        </Markdown>}
                </article>

                <footer>
                    {previousPage !== undefined &&
                        <button onClick={() => turnPage(previousPage.id)}>← {previousPage.displayName}</button>}
                    {nextPage !== undefined &&
                        <button className="next" onClick={() => turnPage(nextPage.id)}>{nextPage.displayName} →</button>}
                </footer>
            </div>
        </div>
    );
}
