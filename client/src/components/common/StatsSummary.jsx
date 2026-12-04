export function StatsSummary({ icon, label, value, subtext = '' }) {
  return (
    <div className="bg-bg-surface border border-border-light rounded-lg p-6">
      <div className="flex items-center gap-4">
        <div className="text-3xl">{icon}</div>
        <div>
          <p className="text-text-secondary text-sm font-medium">{label}</p>
          <p className="text-2xl font-bold text-text-primary mt-1">{value}</p>
          {subtext && <p className="text-text-secondary text-xs mt-1">{subtext}</p>}
        </div>
      </div>
    </div>
  );
}

export default StatsSummary;
