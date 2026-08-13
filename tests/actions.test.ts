import { describe, expect, it } from 'vitest';
import { buildDecisionBrief, createAction } from '../src/domain/actions';
import type { Signal } from '../src/domain/types';

const signal: Signal = {
  id: 'sig-india-api',
  title: 'India API export review',
  type: 'policy',
  region: 'Asia',
  country: 'India',
  coordinates: { x: 68, y: 54 },
  observedAt: '2026-08-11T02:00:00.000Z',
  severity: 4,
  exposure: 70,
  confidence: 0.9,
  freshnessHours: 2,
  thesis: 'Synthetic review may change lead-time assumptions.',
  recommendation: 'Qualify an alternate API supplier.',
  evidence: [{
    id: 'ev-1',
    source: 'Synthetic regulator bulletin',
    observedAt: '2026-08-11T02:00:00.000Z',
    confidence: 0.94,
    excerpt: 'Fictional consultation window opened for selected ingredients.',
    sourceKind: 'official',
  }],
};

describe('createAction', () => {
  it('normalizes unsafe owner markup and creates an open action for the signal', () => {
    expect(createAction(signal, '  <b>Alice</b>  ', new Date('2026-08-11T03:00:00.000Z'))).toEqual({
      id: 'action-sig-india-api-alice',
      signalId: 'sig-india-api',
      owner: 'Alice',
      title: 'Qualify an alternate API supplier.',
      status: 'open',
      createdAt: '2026-08-11T03:00:00.000Z',
    });
  });

  it('rejects an owner that is blank after normalization', () => {
    expect(() => createAction(signal, '<>')).toThrowError('Owner is required');
  });
});

describe('buildDecisionBrief', () => {
  it('includes the decision context, evidence, and synthetic-data disclosure', () => {
    const action = createAction(signal, 'Alice', new Date('2026-08-11T03:00:00.000Z'));
    const brief = buildDecisionBrief(signal, action);

    expect(brief).toContain('# SignalWatch decision brief');
    expect(brief).toContain('India API export review');
    expect(brief).toContain('Synthetic regulator bulletin');
    expect(brief).toContain('Owner: Alice');
    expect(brief).toContain('SYNTHETIC DEMO DATA');
  });
});
