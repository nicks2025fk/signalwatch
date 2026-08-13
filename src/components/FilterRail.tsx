import type { RadarFilters, SignalType } from '../domain/types';

interface FilterRailProps {
  filters: RadarFilters;
  regions: string[];
  onChange: (filters: RadarFilters) => void;
}

export function FilterRail({ filters, regions, onChange }: FilterRailProps) {
  const update = (patch: Partial<RadarFilters>) => onChange({ ...filters, ...patch });

  return (
    <aside className="filter-rail" id="watchlists" aria-label="Radar filters">
      <div className="filter-rail__intro">
        <span className="section-label">Scope</span>
        <strong>Risk lens</strong>
      </div>
      <label>
        Region
        <select value={filters.region} onChange={(event) => update({ region: event.target.value })}>
          <option value="all">All regions</option>
          {regions.map((region) => <option key={region} value={region}>{region}</option>)}
        </select>
      </label>
      <label>
        Signal type
        <select value={filters.type} onChange={(event) => update({ type: event.target.value as RadarFilters['type'] })}>
          <option value="all">All signals</option>
          {(['policy', 'supply', 'logistics'] as SignalType[]).map((type) => (
            <option key={type} value={type}>{type[0].toUpperCase() + type.slice(1)}</option>
          ))}
        </select>
      </label>
      <label>
        Severity
        <select value={filters.severity} onChange={(event) => update({ severity: event.target.value as RadarFilters['severity'] })}>
          <option value="all">All severity</option>
          <option value="high">High & critical</option>
        </select>
      </label>
      <button className="text-button" type="button" onClick={() => onChange({ region: 'all', type: 'all', severity: 'all' })}>
        Reset filters
      </button>
      <div className="filter-rail__note">
        <span className="status-dot" />
        Synthetic demo data
      </div>
    </aside>
  );
}
