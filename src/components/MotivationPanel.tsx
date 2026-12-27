import { ATTRIBUTES, type AttributeId } from "../rules/attributes";
import { motivationPassive, MOTIVATIONS } from "../rules/motivations";
import type { ProficiencyDraft } from "../rules/proficiencies";

type MotivationPanelProps = {
    motivationId: string | null,
    onChangeMotivation: (newMotivation: string | null) => void,
    draft: ProficiencyDraft,
    onChangeAttribute: (id: AttributeId | null) => void,
    onChangeName: (name: string) => void,
    onChangeReason: (reason: string) => void,
    disabled: boolean
};

export default function MotivationPanel({
    motivationId,
    onChangeMotivation,
    draft,
    onChangeAttribute,
    onChangeName,
    onChangeReason,
    disabled
}: MotivationPanelProps) {
    const motivation = MOTIVATIONS.find((m) => m.id === motivationId);
    const passive = motivationPassive(motivationId);

    return (
        <div>
            <h3>Character Motivation</h3>
            <select disabled={disabled} value={motivationId ?? ""} onChange={(e) => onChangeMotivation(e.target.value === "" ? null : e.target.value)}>
                <option value="">Choose a motivation</option>
                {MOTIVATIONS.map((m) => (
                    <option key={m.id} value={m.id}>{m.id}</option>
                ))}
            </select>

            {motivation &&
                <div>
                    <p>{motivation.description}</p>
                    Example proficiencies:
                    <ul>
                        {motivation.examples.map((example) => (
                            <li key={example.id}>
                                {example.id} (based on {example.attributes.join(" or ")})
                            </li>))}
                    </ul>

                    <select
                        disabled={disabled}
                        value={draft.attribute ?? ""}
                        onChange={(e) => onChangeAttribute(e.target.value === "" ? null : e.target.value as AttributeId)}>
                        <option value="">Choose a motivation proficiency attribute</option>
                        {ATTRIBUTES.map((a) => (
                            <option key={a.id} value={a.id}>{a.id}</option>
                        ))}
                    </select>

                    <input
                        disabled={disabled}
                        type="text"
                        placeholder="Name the proficiency!"
                        value={draft.name}
                        onChange={(e) => onChangeName(e.target.value)} />

                    <input
                        disabled={disabled}
                        type="text"
                        placeholder="Why does your character have this proficiency?"
                        value={draft.reason}
                        onChange={(e) => onChangeReason(e.target.value)} />


                    {passive &&
                        <p>Passive ability from motivation: {passive.id}</p>}

                </div>
            }

        </div>
    );
}