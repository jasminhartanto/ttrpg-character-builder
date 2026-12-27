import { ATTRIBUTES, type AttributeId, type Stats } from "../rules/attributes";
import AttributeRow from "./AttributeRow";

type AttributePanelProps = {
    stats: Stats,
    boosts: Stats,
    currentAp: number,
    canIncrease: (id: AttributeId) => boolean,
    canDecrease: (id: AttributeId) => boolean,
    onStatIncrease: (id: AttributeId) => void,
    onStatDecrease: (id: AttributeId) => void
};

export default function AttributePanel({ stats, boosts, currentAp, canIncrease, canDecrease, onStatIncrease, onStatDecrease }: AttributePanelProps) {
    return (
        <div>
            <p>Available AP: {currentAp}</p>
            <ul>
                {ATTRIBUTES.map((attribute) => (
                    <AttributeRow key={attribute.id}
                        code={attribute.code}
                        value={stats[attribute.id]}
                        boost={boosts[attribute.id]}
                        canIncrease={canIncrease(attribute.id)}
                        canDecrease={canDecrease(attribute.id)}
                        onIncrease={() => onStatIncrease(attribute.id)}
                        onDecrease={() => onStatDecrease(attribute.id)} />
                ))}
            </ul>
        </div>
    );
}