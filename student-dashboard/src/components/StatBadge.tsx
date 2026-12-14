export interface StatBadgeProps {
    statName: string;
    statValue: number | string;
}
export default function StatBadge({statName, statValue}: StatBadgeProps){
    return (
        <div className="stat-badge">
            <span className="stat-label">{statName}</span>
            <span className="stat-value">{statValue}</span>
        </div>
    );
}