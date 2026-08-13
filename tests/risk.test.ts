import { describe, expect, it } from 'vitest';
import { deriveRiskScore, filterSignals, riskBand } from '../src/domain/risk';
import type { Signal } from '../src/domain/types';

const baseSignal: Signal = {
  id: 'sig-base',
  title: 'Synthetic API review',
  type: 'policy',
  region: 'Asia',
  country: 'India',
  coordinates: { x: 68, y: 54 },
  observedAt: '2026-08-11T02:00:00.000Z',
  severity: 4,
  exposure: 60,
  confidence: 0.8,
  freshnessHours: 2,
  thesis: 'Synthetic thesis.',
  recommendation: 'Synthetic recommendation.',
  evidence: [],
};

describe('deriveRiskScore', () => {
  it('combines severity, exposure, confidence, and freshness using the public scoring contract', () => {
    expect(deriveRiskScore(baseSignal)).toBe(74);
  });

  it('clamps an extreme score to 100', () => {
    expect(deriveRiskScore({
      ...baseSignal,
      severity: 5,
      exposure: 100,
      confidence: 1,
      freshnessHours: 0,
    })).toBe(100);
  });

  it('maps score thresholds to stable risk bands', () => {
    expect([44, 45, 64, 65, 79, 80].map(riskBand)).toEqual([
      'low',
      'medium',
      'medium',
      'high',
      'high',
      'critical',
    ]);
  });
});

describe('filterSignals', () => {
  const signals: Signal[] = [
    baseSignal,
    {
      ...baseSignal,
      id: 'sig-europe',
      title: 'Synthetic port delay',
      type: 'logistics',
      region: 'Europe',
      country: 'Netherlands',
      severity: 2,
      exposure: 20,
      confidence: 0.7,
    },
    {
      ...baseSignal,
      id: 'sig-asia-supply',
      title: 'Synthetic excipient outage',
      type: 'supply',
      region: 'Asia',
      country: 'Singapore',
      severity: 5,
      exposure: 90,
      confidence: 0.9,
    },
  ];

  it('applies region and type together', () => {
    expect(filterSignals(signals, { region: 'Asia', type: 'supply', severity: 'all' })
      .map((signal) => signal.id)).toEqual(['sig-asia-supply']);
  });

  it('keeps only high or critical signals for the high severity filter', () => {
    expect(filterSignals(signals, { region: 'all', type: 'all', severity: 'high' })
      .map((signal) => signal.id)).toEqual(['sig-asia-supply', 'sig-base']);
  });
});
