import { deriveRiskScore, riskBand } from '../domain/risk';
import type { Signal } from '../domain/types';

interface RadarMapProps {
  signals: Signal[];
  selectedId?: string;
  onSelect: (id: string) => void;
}

export function RadarMap({ signals, selectedId, onSelect }: RadarMapProps) {
  return (
    <section className="radar-map" aria-label="Synthetic risk map">
      <div className="radar-map__heading">
        <div>
          <span className="section-label">Live workspace</span>
          <h1>Pharma policy & supply radar</h1>
        </div>
        <div className="map-legend" aria-label="Map legend">
          <span><i className="legend-policy" />Policy</span>
          <span><i className="legend-supply" />Supply</span>
          <span><i className="legend-logistics" />Logistics</span>
        </div>
      </div>
      <div className="map-stage">
        <svg className="world-shape" viewBox="0 0 1000 520" role="img" aria-label="Simplified world logistics map without political boundaries">
          <g className="grid-lines">
            {[100, 200, 300, 400].map((y) => <path key={`h-${y}`} d={`M0 ${y}H1000`} />)}
            {[125, 250, 375, 500, 625, 750, 875].map((x) => <path key={`v-${x}`} d={`M${x} 0V520`} />)}
          </g>
          <g className="landmass">
            <path d="M60 95L132 56l114 18 76 57-31 61-72 13-34 86-68-27-16-69-63-42z" />
            <path d="M285 286l54 28 34 91-35 82-38-68-28-70z" />
            <path d="M425 103l63-42 92 20 35 44 110-27 151 45 47 68-76 48-103-19-49 39-82-18-47-53-80-10-61-44z" />
            <path d="M495 225l73 9 48 70-34 126-67-55-36-100z" />
            <path d="M799 345l81-34 67 51-22 68-91 18-55-45z" />
          </g>
          <g className="route-lines">
            <path d="M184 223Q485 84 680 281" />
            <path d="M680 281Q548 130 490 181" />
            <path d="M490 181Q364 239 344 365" />
          </g>
        </svg>
        <div className="map-sweep" aria-hidden="true" />
        {signals.map((signal) => {
          const score = deriveRiskScore(signal);
          const selected = signal.id === selectedId;
          return (
            <button
              className={`map-marker map-marker--${signal.type}${selected ? ' is-selected' : ''}`}
              key={signal.id}
              type="button"
              style={{ left: `${signal.coordinates.x}%`, top: `${signal.coordinates.y}%` }}
              aria-label={`${signal.title}, ${riskBand(score)} risk ${score}`}
              onClick={() => onSelect(signal.id)}
            >
              <span className="map-marker__pulse" />
              <span className="map-marker__core" />
              {selected && <span className="map-marker__label">{signal.country}<b>{score}</b></span>}
            </button>
          );
        })}
        {signals.length === 0 && (
          <div className="map-empty">
            <strong>No signals in this view</strong>
            <span>Reset filters to restore the synthetic radar.</span>
          </div>
        )}
        <div className="map-controls" aria-label="Map controls">
          <button type="button" aria-label="Zoom in">+</button>
          <button type="button" aria-label="Zoom out">−</button>
        </div>
      </div>
    </section>
  );
}
