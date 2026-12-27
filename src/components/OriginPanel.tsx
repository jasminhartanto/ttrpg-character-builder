import { availableAbilities } from "../rules/abilities";
import type { AttributeId } from "../rules/attributes";
import { ORIGINS } from "../rules/origins";

type OriginPanelProps = {
    originId: string | null,
    peopleId: string | null,
    boostChoices: (AttributeId | null)[],
    passiveAbilityId: string | null,
    activeAbilityId: string | null,
    disabled: boolean,
    onChangeOrigin: (newOrigin: string | null) => void,
    onChangePeople: (newPeople: string | null) => void,
    onChangeBoost: (index: number, attributeId: AttributeId | null) => void,
    onChangePassiveAbility: (newPassiveAbility: string | null) => void,
    onChangeActiveAbility: (newActiveAbility: string | null) => void,
};

export default function OriginPanel({
    originId,
    peopleId,
    boostChoices,
    passiveAbilityId,
    activeAbilityId,
    disabled,
    onChangeOrigin,
    onChangePeople,
    onChangeBoost,
    onChangePassiveAbility,
    onChangeActiveAbility
}: OriginPanelProps) {
    const origin = ORIGINS.find((o) => o.id === originId);
    const passiveAbilities = availableAbilities(originId, peopleId, "passive");
    const activeAbilities = availableAbilities(originId, peopleId, "active");

    return (
        <div>
            <select disabled={disabled} value={originId ?? ""} onChange={(e) => onChangeOrigin(e.target.value === "" ? null : e.target.value)}>
                <option value="">Choose an origin</option>
                {ORIGINS.map((o) => (
                    <option key={o.id} value={o.id}>{o.id}</option>
                ))}
            </select>

            {origin && (
                <select disabled={disabled} value={peopleId ?? ""} onChange={(e) => onChangePeople(e.target.value === "" ? null : e.target.value)}>
                    <option value="">Choose a people</option>
                    {origin.peoples.map((p) => (
                        <option key={p} value={p}>{p}</option>
                    ))}
                </select>
            )}


            {origin && origin.boosts.map((allowed, i) => (
                <select disabled={disabled} key={i} value={boostChoices[i] ?? ""} onChange={(e) => onChangeBoost(i, e.target.value === "" ? null : e.target.value as AttributeId)}>
                    <option value="">Choose stat boost {i + 1}</option>
                    {allowed.map((b) =>
                        <option key={b} value={b}>{b}</option>
                    )}
                </select>
            ))}

            {origin && (
                <select disabled={disabled} value={passiveAbilityId ?? ""} onChange={(e) => onChangePassiveAbility(e.target.value === "" ? null : e.target.value)}>
                    <option value="">Choose a passive ability</option>
                    {passiveAbilities.map((a) => (
                        <option key={a.id} value={a.id}>{a.id}</option>
                    ))}
                </select>
            )}

            {origin && (
                <select disabled={disabled} value={activeAbilityId ?? ""} onChange={(e) => onChangeActiveAbility(e.target.value === "" ? null : e.target.value)}>
                    <option value="">Choose an active ability</option>
                    {activeAbilities.map((a) => (
                        <option key={a.id} value={a.id}>{a.id}</option>
                    ))}
                </select>
            )}
        </div>
    );
}