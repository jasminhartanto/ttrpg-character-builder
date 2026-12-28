import introduction from "../wiki/introduction.md?raw";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function RulesPage() {
    return (
        <Markdown remarkPlugins={[remarkGfm]}>
            {introduction}
        </Markdown>
    );
}