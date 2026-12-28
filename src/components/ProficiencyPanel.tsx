import { ATTRIBUTES, type AttributeId } from "../rules/attributes";
import type { ProficiencyDraft, ProficiencyEntry, ProficiencyKind } from "../rules/proficiencies";

type ProficiencyPanelProps = {
    draft: ProficiencyDraft,
    entries: ProficiencyEntry[],
    currentCp: number,
    canAdd: boolean,
    onAdd: (draft: ProficiencyDraft) => void,
    onChangeAttribute: (attribute: AttributeId | null) => void,
    onChangeName: (name: string) => void,
    onChangeReason: (reason: string) => void,
    onChangeKind: (kind: ProficiencyKind | null) => void,
    flawsAllowed: boolean,
    disabled: boolean
};

export default function ProficiencyPanel({
    draft,
    entries,
    currentCp,
    canAdd,
    onAdd,
    onChangeAttribute,
    onChangeName,
    onChangeReason,
    onChangeKind,
    flawsAllowed,
    disabled
}: ProficiencyPanelProps) {
    return (
        <div>
            <h3>Proficiencies</h3>
            <p>Remaining CP: {currentCp}</p>

            <ul>
                {entries.map((e) => (
                    <li key={e.id}>{e.kind}: {e.name} ({e.attribute})</li>
                ))}
            </ul>

            {!disabled && <>
                <select value={draft.kind ?? ""}
                    onChange={(e) => onChangeKind(
                        e.target.value === "" ? null : e.target.value as ProficiencyKind

                    )}>
                    <option value="">Choose if proficiency or flaw</option>
                    <option value="proficiency">Proficiency</option>
                    {flawsAllowed && <option value="flaw">Flaw</option>}
                </select>

                <p>
                    <select value={draft.attribute ?? ""}
                        onChange={(e) => onChangeAttribute(e.target.value === "" ? null : e.target.value as AttributeId)}>
                        <option value="">Choose a proficiency/flaw attribute</option>
                        {ATTRIBUTES.map((a) => (
                            <option key={a.id} value={a.id}>{a.id}</option>
                        ))}
                    </select>

                    <input type="text"
                        placeholder="Name the proficiency/flaw!"
                        value={draft.name}
                        onChange={(e) => onChangeName(e.target.value)} />

                    <input type="text"
                        placeholder="Reason for proficiency/flaw"
                        value={draft.reason}
                        onChange={(e) => onChangeReason(e.target.value)} />
                </p>

                <button disabled={!canAdd}
                    onClick={() => onAdd(draft)}>
                    Add proficiency
                </button>
            </>}

        </div>
    );
} 