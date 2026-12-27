import type { AttributeId } from "./attributes";
import type { Source } from "./source";

export type ProficiencyDraftBase = {
    attribute: AttributeId | null;
    name: string;
    reason: string
};

export const MAX_PROFICIENCY_LEVEL = 3;

export type ProficiencyKind = "proficiency" | "flaw";

export type ProficiencyDraft = ProficiencyDraftBase & {
    kind: ProficiencyKind | null
}

export const EMPTY_PROFICIENCY_DRAFT: ProficiencyDraft = {
    kind: null,
    attribute: null,
    name: "",
    reason: "",
};

export type ProficiencyEntry = {
    kind: ProficiencyKind;
    attribute: AttributeId;
    name: string;
    id: string;
    reason: string;
    source: Source;
}

export function isProficiencyDraftComplete(draft: ProficiencyDraft) {
    return (draft.kind !== null
        && draft.attribute !== null
        && !(draft.name.trim() === "")
    );
}

export function signForKind(kind: ProficiencyKind) : 1 | -1 {
    return kind === "flaw" ? -1 : 1; 
}

export function calculateRemainingCp(grantedCp: number, entries: ProficiencyEntry[]) : number {
    let spent = 0;
    const cpEntries = entries.filter((e) => e.source.type === "cp");
    for (const entry of cpEntries) {
        spent += signForKind(entry.kind);
    }

    return grantedCp - spent;
}

export function totalLevel(
    entries: ProficiencyEntry[],
    kind: ProficiencyKind,
    attribute: AttributeId,
    name: string
) : number {
    return entries.filter((e) => (e.kind === kind
            && e.attribute === attribute
            && normalizeName(e.name) === normalizeName(name))).length;
}

function normalizeName (name: string) : string {
    return name.trim().toLowerCase();
}

export type ProficiencyGroup = {
    kind: ProficiencyKind;
    attribute: AttributeId;
    name: string;
    entries: ProficiencyEntry[];
};

export function groupProficiencies(entries: ProficiencyEntry[]) : ProficiencyGroup[] {
    const groups: ProficiencyGroup[] = [];
    for (const entry of entries) {
        const found = groups.find((g) =>
            g.kind === entry.kind
            && g.attribute === entry.attribute
            && normalizeName(g.name) === normalizeName(entry.name)
        );

        if (found === undefined)
            groups.push({
                kind: entry.kind,
                attribute: entry.attribute,
                name: normalizeName(entry.name),
                entries: [entry]   
            });
        else
            found.entries.push(entry);
    }

    return groups;
}

export function canIncreaseProficiency(entries : ProficiencyEntry[], kind: ProficiencyKind, attribute: AttributeId, name: string, cap: number) : boolean {
    const profLevel = totalLevel(entries, kind, attribute, name);
    return (profLevel < cap);
}

export function canAffordProficiency(kind: ProficiencyKind, currentCp: number) : boolean{
    return currentCp - signForKind(kind) >= 0;
}