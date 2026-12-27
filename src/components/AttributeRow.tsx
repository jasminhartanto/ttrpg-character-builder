type AttributeRowProps = {
    code: string;
    value: number;
    boost: number;
    canIncrease: boolean;
    canDecrease: boolean;
    onIncrease: () => void;
    onDecrease: () => void;
};

export default function AttributeRow({ code, value, boost, canIncrease, canDecrease, onIncrease, onDecrease } : AttributeRowProps) {
    const total = value + boost;
    return (
        <li>
            {code} : {total} {boost > 0 && <span>(+{boost} from origin)</span>}
            <button disabled={!canIncrease} onClick={onIncrease}>
              +
            </button>
            <button disabled={!canDecrease} onClick={onDecrease}>
              -
            </button>
        </li>
    );
}
