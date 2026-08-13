import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../src/App';

describe('SignalWatch app', () => {
  it('discloses synthetic data and opens the highest-ranked signal by default', () => {
    render(<App />);

    expect(screen.getAllByText(/Synthetic demo data/i)[0]).toBeVisible();
    expect(screen.getByRole('heading', { name: 'India API export review' })).toBeVisible();
    expect(screen.getByText('Synthetic regulator consultation notice')).toBeVisible();
  });

  it('filters the shared map and timeline by signal type', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Signal type'), { target: { value: 'supply' } });

    const timeline = screen.getByLabelText('Signal timeline');
    expect(within(timeline).getByRole('button', { name: /Vietnam excipient outage/i })).toBeVisible();
    expect(within(timeline).queryByRole('button', { name: /India API export review/i })).not.toBeInTheDocument();
  });

  it('uses the timeline to update the selected evidence drawer', () => {
    render(<App />);

    fireEvent.click(within(screen.getByLabelText('Signal timeline'))
      .getByRole('button', { name: /Vietnam excipient outage/i }));

    expect(screen.getByRole('heading', { name: 'Vietnam excipient outage' })).toBeVisible();
    expect(screen.getByText('Synthetic supplier operations note')).toBeVisible();
  });

  it('creates an owned action for the selected signal', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Action owner'), { target: { value: 'Alice' } });
    fireEvent.click(screen.getByRole('button', { name: 'Create action' }));

    expect(screen.getByText('Open · Alice')).toBeVisible();
  });

  it('offers the corresponding source repository from the product UI', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: 'Source code · AGPL-3.0-only' }))
      .toHaveAttribute('href', 'https://github.com/nicks2025fk/signalwatch');
  });
});
