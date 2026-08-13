import { deriveRiskScore, riskBand } from '../domain/risk';
import type { Signal } from '../domain/types';

interface SignalTimelineProps {
  signals: Signal[];
  selectedId?: string;
  onSelect: (id: string) => void;
}

export function SignalTimeline({ signals, selectedId, onSelect }: SignalTimelineProps) {
  return (
    <section className="signal-timeline" id="timeline" aria-label="Signal timeline">
      <div className="timeline-heading">
        <span className="section-label">Recent signals</span>
        <span>{signals.length} in scope</span>
      </div>
      <div className="timeline-list">
        {signals.map((signal) => {
          const score = deriveRiskScore(signal);
          return (
            <button
              key={signal.id}
              className={signal.id === selectedId ? 'is-selected' : ''}
              type="button"
              onClick={() => onSelect(signal.id)}
              aria-label={`${signal.title}, score ${score}`}
            >
              <i className={`timeline-type timeline-type--${signal.type}`} />
              <span><strong>{signal.title}</strong><small>{signal.country} · {signal.type}</small></span>
              <b className={`timeline-score timeline-score--${riskBand(score)}`}>{score}</b>
            </button>
          );
        })}
        {signals.length === 0 && <p className="timeline-empty">No signals match the current filters.</p>}
      </div>
    </section>
  );
}
