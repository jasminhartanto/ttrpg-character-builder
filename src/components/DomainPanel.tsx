import { DOMAINS, type DomainId } from "../rules/domains";

export type DomainPanelProps = {
    domainId: DomainId | null,
    disabled: boolean,
    onChangeDomain: (newId: DomainId | null) => void
};

export default function DomainPanel({
    domainId,
    disabled,
    onChangeDomain
}: DomainPanelProps) {
    return (
        <div>
            <h3>Magic Domain Spark</h3>
            <select disabled={disabled} value={domainId ?? ""} onChange={(e) => onChangeDomain(
                e.target.value === "" ? null : e.target.value as DomainId
            )}>
                <option value="">Choose a domain</option>
                {DOMAINS.map((d) => (
                    <option key={d.id} value={d.id}>{d.id}</option>
                ))}
            </select>
        </div>
    );
}