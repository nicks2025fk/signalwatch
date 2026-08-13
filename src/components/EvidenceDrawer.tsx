import { useEffect, useState } from 'react';
import { createAction } from '../domain/actions';
import { deriveRiskScore, riskBand } from '../domain/risk';
import type { ActionItem, Signal } from '../domain/types';

interface EvidenceDrawerProps {
  signal?: Signal;
  action?: ActionItem;
  onCreateAction: (action: ActionItem) => void;
}

export function EvidenceDrawer({ signal, action, onCreateAction }: EvidenceDrawerProps) {
  const [owner, setOwner] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setOwner('');
    setError('');
  }, [signal?.id]);

  if (!signal) {
    return (
      <aside className="evidence-drawer evidence-drawer--empty">
        <span className="section-label">Evidence</span>
        <h2>No signal selected</h2>
        <p>Adjust the filters or select a signal from the radar.</p>
      </aside>
    );
  }

  const score = deriveRiskScore(signal);
  const submit = () => {
    try {
      onCreateAction(createAction(signal, owner));
      setError('');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to create action');
    }
  };

  return (
    <aside className="evidence-drawer" aria-label="Evidence and action drawer">
      <div className="evidence-drawer__topline">
        <span className="section-label">Decision evidence</span>
        <span className={`risk-band risk-band--${riskBand(score)}`}>{riskBand(score)} · {score}</span>
      </div>
      <h2>{signal.title}</h2>
      <p className="signal-meta">{signal.country} · Observed {new Date(signal.observedAt).toLocaleString('en-GB', { month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit', timeZone: 'UTC' })} UTC</p>
      <p className="signal-thesis">{signal.thesis}</p>
      <div className="score-strip" aria-label="Risk score components">
        <div><span>Severity</span><b>{signal.severity}/5</b></div>
        <div><span>Exposure</span><b>{signal.exposure}%</b></div>
        <div><span>Confidence</span><b>{Math.round(signal.confidence * 100)}%</b></div>
      </div>
      <section className="evidence-list" aria-labelledby="evidence-heading">
        <div className="section-heading-row">
          <h3 id="evidence-heading">Evidence</h3>
          <span>{signal.evidence.length} sources</span>
        </div>
        {signal.evidence.map((item) => (
          <article key={item.id}>
            <div><strong>{item.source}</strong><span>{Math.round(item.confidence * 100)}%</span></div>
            <p>{item.excerpt}</p>
            <small>{item.sourceKind} · synthetic</small>
          </article>
        ))}
      </section>
      <section className="action-panel" aria-labelledby="action-heading">
        <span className="section-label">Recommended response</span>
        <h3 id="action-heading">{signal.recommendation}</h3>
        {action ? (
          <div className="action-created"><span className="status-dot" />Open · {action.owner}</div>
        ) : (
          <>
            <label>
              Action owner
              <input value={owner} onChange={(event) => setOwner(event.target.value)} placeholder="Name or team" maxLength={64} />
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="primary-button" type="button" onClick={submit}>Create action</button>
          </>
        )}
      </section>
    </aside>
  );
}
