export type SignalType = 'policy' | 'supply' | 'logistics';
export type RiskBand = 'low' | 'medium' | 'high' | 'critical';

export interface EvidenceItem {
  id: string;
  source: string;
  observedAt: string;
  confidence: number;
  excerpt: string;
  sourceKind: 'official' | 'industry' | 'operational';
}

export interface Signal {
  id: string;
  title: string;
  type: SignalType;
  region: string;
  country: string;
  coordinates: { x: number; y: number };
  observedAt: string;
  severity: 1 | 2 | 3 | 4 | 5;
  exposure: number;
  confidence: number;
  freshnessHours: number;
  thesis: string;
  recommendation: string;
  evidence: EvidenceItem[];
}

export interface RadarFilters {
  region: 'all' | string;
  type: 'all' | SignalType;
  severity: 'all' | 'high';
}

export interface ActionItem {
  id: string;
  signalId: string;
  owner: string;
  title: string;
  status: 'open';
  createdAt: string;
}
