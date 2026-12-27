import type { Ability } from "../rules/abilities";
import { formatBonus, ATTRIBUTES, type Stats } from "../rules/attributes";
import { additionalSparks, armorClass, defenseDie, evasionValue, inventorySlots, magicItemSlots, maxHp, maxWp, mentalResistance, weaponDie } from "../rules/derived";
import { dieForValue, formatDie } from "../rules/dice";
import type { Effect } from "../rules/effects";
import { calculateRemainingSparks, characterLevel, type SkillNode } from "../rules/nodes";
import { groupProficiencies, signForKind, type ProficiencyEntry } from "../rules/proficiencies";
import { WEAPON_CATEGORIES } from "../rules/weapons";

type CharacterSheetProps = {
    totalStats: Stats,
    originId: string | null,
    peopleId: string | null,
    domainId: string | null,
    chosenAbilities: Ability[],
    effects: Effect[],
    chosenIds: string[],
    allNodes: SkillNode[],
    proficiencies: ProficiencyEntry[],
    earnedSparks: number
};

export default function CharacterSheet({
    totalStats,
    originId,
    peopleId,
    domainId,
    chosenAbilities,
    effects,
    chosenIds,
    allNodes,
    proficiencies,
    earnedSparks
}: CharacterSheetProps) {
    const proficiencyGroups = groupProficiencies(proficiencies);
    const remainingSparks = calculateRemainingSparks(allNodes, chosenIds, additionalSparks(effects, earnedSparks));
    const parryDie = defenseDie(effects, "armorClass");
    const evasionDie = defenseDie(effects, "evasion");
    const mentalResistanceDie = defenseDie(effects, "mentalResistance");

    return (
        <div>
            <h1>Wyrdbound</h1>
            <h2>Character Sheet</h2>
            <div className="sheet-grid">
                <section>
                    <h3>Character</h3>
                    <p>Origin: {peopleId} ({originId})</p>
                    <p>
                        {ATTRIBUTES.map((a) =>
                            <span key={a.id}>{a.code}&nbsp;{formatBonus(totalStats[a.id])} </span>
                        )}
                    </p>
                    <p>Character Level: {characterLevel(chosenIds, allNodes)}</p>
                    <p>Remaining sparks: {remainingSparks}</p>
                    <p>Earned sparks: {earnedSparks}</p>
                </section>

                <section>
                    <h3>Resources</h3>
                    <p>Max. Hit Points (HP): {maxHp(effects)}</p>
                    <p>Max. Willpower (WP): {maxWp(effects)}</p>
                    <p>Inventory slots: {inventorySlots(totalStats)}</p>
                    <p>Magic item slots: {magicItemSlots(totalStats)}</p>
                </section>

                <section>
                    <h3>Defenses</h3>
                    <p>Rüstungsklasse (RK): {armorClass(totalStats, effects)}{parryDie && <span> (Parieren: 1{parryDie})</span>}</p>
                    <p>Ausweichwert (AW): {evasionValue(totalStats, effects)}{evasionDie && <span> (Ausweichen: 1{evasionDie})</span>}</p>
                    <p>Mentale Resistenz (MR): {mentalResistance(totalStats, effects)}{mentalResistanceDie && <span> (Widerstehen: 1{mentalResistanceDie})</span>}</p>
                </section>

                <section>
                    <h3>Abilities</h3>
                    <ul>
                        {chosenAbilities.map((a) => (
                            <li key={a.id}>{a.id}</li>
                        ))}
                    </ul>
                </section>

                <section>
                    <h3>Proficiencies</h3>
                    <ul>
                        {proficiencyGroups.map((g) => (
                            <li key={`${g.kind} | ${g.attribute} | ${g.name}`}>
                                {g.name} ({g.attribute}, {formatDie(dieForValue(g.entries.length), signForKind(g.kind))})
                                <ul>
                                    {g.entries.map((e) => (
                                        <li key={e.id}>
                                            - {e.source.type}{e.reason !== "" && <span>: {e.reason}</span>}
                                        </li>
                                    ))}
                                </ul>
                            </li>))}
                    </ul>
                </section>

                <section>
                    <h3>Weapons and Magic</h3>
                    <ul>
                        {WEAPON_CATEGORIES.map((w) =>
                            <li key={w.id}>{w.id}: 1{weaponDie(effects, w.id)}</li>
                        )}
                        {domainId && <li>Magic Domain Spark: {domainId}</li>}
                    </ul>
                </section>
            </div>
        </div>
    );
}