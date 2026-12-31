// Adds two layouts to the wiki, marked with invisible comments in the .md files:
//   <!-- cards -->   ... <!-- /cards -->     every heading starts a new card
//   <!-- columns --> ... <!-- /columns -->   every paragraph starts a new column

type MarkdownNode = {
    type: string,
    value?: string,
    children?: MarkdownNode[],
    data?: { hName: string, hProperties: { className: string } }
};

const LAYOUTS = [
    { name: "cards", startsWith: "heading" },
    { name: "columns", startsWith: "paragraph" }
];

function box(className: string, children: MarkdownNode[]): MarkdownNode {
    return { type: "layoutBox", children, data: { hName: "div", hProperties: { className } } };
}

function isComment(node: MarkdownNode, text: string): boolean {
    return node.type === "html" && node.value?.trim() === `<!-- ${text} -->`;
}

// Splits the nodes into groups, a new group begins at every node of the given type
function splitIntoGroups(nodes: MarkdownNode[], startsWith: string): MarkdownNode[][] {
    const groups: MarkdownNode[][] = [];
    for (const node of nodes) {
        if (groups.length === 0 || node.type === startsWith)
            groups.push([]);

        groups[groups.length - 1].push(node);
    }

    return groups;
}

function applyLayouts(nodes: MarkdownNode[]): MarkdownNode[] {
    const result: MarkdownNode[] = [];

    for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const layout = LAYOUTS.find((l) => isComment(node, l.name));
        const end = layout === undefined
            ? -1
            : nodes.findIndex((n, index) => index > i && isComment(n, `/${layout.name}`));

        // No layout, or its closing comment is missing: keep the node as it is
        if (layout === undefined || end === -1) {
            result.push(node.children ? { ...node, children: applyLayouts(node.children) } : node);
            continue;
        }

        const groups = splitIntoGroups(applyLayouts(nodes.slice(i + 1, end)), layout.startsWith);
        result.push(box(`wiki-${layout.name}`, groups.map((group) => box("wiki-group", group))));
        i = end;
    }

    return result;
}

export default function remarkLayout() {
    return (tree: MarkdownNode) => {
        tree.children = applyLayouts(tree.children ?? []);
    };
}
