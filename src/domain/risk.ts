import type { RadarFilters, RiskBand, Signal } from './types';

export function deriveRiskScore(signal: Signal): number {
  const raw = signal.severity * 12
    + signal.exposure * 0.25
    + signal.confidence * 15
    - Math.min(Math.max(signal.freshnessHours, 0), 24) * 0.5;

  return Math.round(Math.min(100, Math.max(0, raw)));
}

export function riskBand(score: number): RiskBand {
  if (score >= 80) return 'critical';
  if (score >= 65) return 'high';
  if (score >= 45) return 'medium';
  return 'low';
}

export function filterSignals(signals: Signal[], filters: RadarFilters): Signal[] {
  return signals
    .filter((signal) => filters.region === 'all' || signal.region === filters.region)
    .filter((signal) => filters.type === 'all' || signal.type === filters.type)
    .filter((signal) => filters.severity === 'all' || deriveRiskScore(signal) >= 65)
    .sort((left, right) => deriveRiskScore(right) - deriveRiskScore(left));
}
