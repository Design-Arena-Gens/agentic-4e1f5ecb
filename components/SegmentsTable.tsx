"use client";

import { clsx } from "clsx";
import type { TargetingSegment } from "../types/targeting";

interface SegmentsTableProps {
  segments: (TargetingSegment & { heatScore: number })[];
}

function formatHeatbarWidth(value: number) {
  return `${Math.min(100, Math.max(0, Math.round(value)))}%`;
}

export function SegmentsTable({ segments }: SegmentsTableProps) {
  return (
    <section className="card grid" aria-label="Ranked segment table">
      <div className="section-title">
        <h2>Segments</h2>
        <span className="badge">
          <span>{segments.length} in focus</span>
        </span>
      </div>
      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th align="left">Segment</th>
              <th align="left">Penetration</th>
              <th align="left">Momentum</th>
              <th align="left">Plan</th>
              <th align="left">Notes</th>
            </tr>
          </thead>
          <tbody>
            {segments.map((segment) => (
              <tr key={segment.id} className={clsx({ "row-highlight": segment.plan === "Scale" })}>
                <td>
                  <strong>{segment.arena}</strong>
                  <div className="tags">
                    <span className="tag">{segment.region}</span>
                    <span className="tag">{segment.device}</span>
                    <span className="tag">{segment.skill}</span>
                    <span className="tag">{segment.preferredMode}</span>
                  </div>
                </td>
                <td>
                  <strong>{(segment.penetration * 100).toFixed(0)}%</strong>
                  <div className="heatbar">
                    <div className="heatbar-fill" style={{ width: formatHeatbarWidth(segment.penetration * 100) }} />
                  </div>
                  <small>{segment.estSpend.toLocaleString("en-US")} USD potential</small>
                </td>
                <td>
                  <strong>{segment.heatScore}</strong>
                  <div className="heatbar">
                    <div className="heatbar-fill" style={{ width: formatHeatbarWidth(segment.heatScore) }} />
                  </div>
                  <small>
                    Conv {segment.conversionScore} · Ret {segment.retentionScore} · Supply {segment.supplyScore}
                  </small>
                </td>
                <td>
                  <span className="plan-pill">
                    <strong>{segment.plan}</strong>
                    <span>· ${segment.cpi.toFixed(2)} CPI</span>
                  </span>
                </td>
                <td>
                  <p style={{ marginTop: 0, marginBottom: 0.4 }}>
                    {segment.insights}
                  </p>
                  <div className="tags">
                    {segment.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
