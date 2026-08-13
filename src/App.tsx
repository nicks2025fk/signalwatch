import { useEffect, useMemo, useState } from 'react';
import { EvidenceDrawer } from './components/EvidenceDrawer';
import { FilterRail } from './components/FilterRail';
import { RadarMap } from './components/RadarMap';
import { SignalTimeline } from './components/SignalTimeline';
import { syntheticSignals } from './data/synthetic-signals';
import { buildDecisionBrief } from './domain/actions';
import { filterSignals } from './domain/risk';
import type { ActionItem, RadarFilters } from './domain/types';

const defaultFilters: RadarFilters = { region: 'all', type: 'all', severity: 'all' };

function downloadText(filename: string, content: string) {
  const url = URL.createObjectURL(new Blob([content], { type: 'text/markdown;charset=utf-8' }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export default function App() {
  const [filters, setFilters] = useState<RadarFilters>(defaultFilters);
  const [selectedId, setSelectedId] = useState(syntheticSignals[0].id);
  const [actions, setActions] = useState<Record<string, ActionItem>>({});
  const regions = useMemo(() => [...new Set(syntheticSignals.map((signal) => signal.region))].sort(), []);
  const visibleSignals = useMemo(() => filterSignals(syntheticSignals, filters), [filters]);
  const selectedSignal = syntheticSignals.find((signal) => signal.id === selectedId);
  const visibleSelected = visibleSignals.some((signal) => signal.id === selectedId);
  const activeSignal = visibleSelected ? selectedSignal : visibleSignals[0];

  useEffect(() => {
    if (activeSignal && activeSignal.id !== selectedId) setSelectedId(activeSignal.id);
  }, [activeSignal, selectedId]);

  const exportBrief = () => {
    if (!activeSignal) return;
    downloadText(`signalwatch-${activeSignal.id}.md`, buildDecisionBrief(activeSignal, actions[activeSignal.id]));
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <a className="brand" href="#top" aria-label="SignalWatch home">
          <span className="brand-mark"><i /><i /><i /></span>
          <span>SignalWatch<small>Pharma intelligence</small></span>
        </a>
        <nav aria-label="Primary navigation">
          <a className="is-active" href="#radar">Radar</a>
          <a href="#timeline">Signals</a>
          <a href="#watchlists">Watchlists</a>
        </nav>
        <div className="header-actions">
          <span className="synthetic-disclosure"><i />Synthetic demo data</span>
          <button className="secondary-button" type="button" onClick={exportBrief} disabled={!activeSignal}>Export brief</button>
        </div>
      </header>
      <main id="top">
        <FilterRail filters={filters} regions={regions} onChange={setFilters} />
        <div className="radar-workspace" id="radar">
          <RadarMap signals={visibleSignals} selectedId={activeSignal?.id} onSelect={setSelectedId} />
          <SignalTimeline signals={visibleSignals} selectedId={activeSignal?.id} onSelect={setSelectedId} />
        </div>
        <EvidenceDrawer
          signal={activeSignal}
          action={activeSignal ? actions[activeSignal.id] : undefined}
          onCreateAction={(action) => setActions((current) => ({ ...current, [action.signalId]: action }))}
        />
      </main>
      <footer>
        <span>SignalWatch · Synthetic proof workspace</span>
        <a href="https://github.com/nicks2025fk/signalwatch">Source code · AGPL-3.0-only</a>
      </footer>
    </div>
  );
}
