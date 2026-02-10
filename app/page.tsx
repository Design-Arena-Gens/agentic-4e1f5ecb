"use client";

import { FilterControls } from "../components/FilterControls";
import { MetricsPanel } from "../components/MetricsPanel";
import { ScenarioDeck } from "../components/ScenarioDeck";
import { SegmentsTable } from "../components/SegmentsTable";
import { StrategicAdvisor } from "../components/StrategicAdvisor";
import { useFilters } from "../hooks/useFilters";
import { scenarios, segments } from "../data/segments";
import { filterSegments, rankSegments } from "../lib/targeting";

export default function Page() {
  const { filters } = useFilters();
  const filteredSegments = filterSegments(segments, filters);
  const rankedSegments = rankSegments(filteredSegments);

  return (
    <div className="app-shell">
      <main className="app-main grid">
        <section className="hero card">
          <span className="badge">
            <span>Mobile Arena Targeting Lab</span>
          </span>
          <h1>Stress test your arena mix before you burn spend</h1>
          <p>
            Slice your mobile arena audiences, tune penetration thresholds, and stack activation plays that balance CPI,
            supply and retention in real-time. Perfect for qualifier run-ups, live-ops events, or new arena releases.
          </p>
          <StrategicAdvisor segments={filteredSegments} />
        </section>

        <div className="controls-grid">
          <FilterControls />
          <MetricsPanel segments={filteredSegments} />
        </div>

        <SegmentsTable segments={rankedSegments} />
        <ScenarioDeck scenarios={scenarios} />

        <div className="cta-bar">
          <strong>Export this mix to your UA cockpit</strong>
          <span>
            Ship the current configuration to your ad routing stack or share with product for synchronized live-ops planning.
          </span>
          <button type="button">Push to routing</button>
        </div>
      </main>
    </div>
  );
}
