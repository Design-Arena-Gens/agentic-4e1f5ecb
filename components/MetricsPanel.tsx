"use client";

import type { TargetingSegment } from "../types/targeting";
import { computeMetrics, formatCurrency } from "../lib/targeting";

interface MetricsPanelProps {
  segments: TargetingSegment[];
}

export function MetricsPanel({ segments }: MetricsPanelProps) {
  const metrics = computeMetrics(segments);

  return (
    <section className="card">
      <div className="section-title">
        <h2>Live Mix Health</h2>
        <span className="badge">
          <span>Auto-updating</span>
        </span>
      </div>
      <div className="metrics-grid">
        <div className="metric">
          <span>Potential Spend</span>
          <strong>{formatCurrency(metrics.estSpend)}</strong>
          <small>Aggregated across filtered segments</small>
        </div>
        <div className="metric">
          <span>Avg. CPI</span>
          <strong>${metrics.avgCpi.toFixed(2)}</strong>
          <small>Unweighted CPI for selected slices</small>
        </div>
        <div className="metric">
          <span>Weighted Retention</span>
          <strong>{metrics.weightedRetention}%</strong>
          <small>Bias toward stronger penetration pools</small>
        </div>
      </div>
    </section>
  );
}
