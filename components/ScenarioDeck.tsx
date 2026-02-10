"use client";

import type { Scenario } from "../types/targeting";

interface ScenarioDeckProps {
  scenarios: Scenario[];
}

export function ScenarioDeck({ scenarios }: ScenarioDeckProps) {
  return (
    <section className="card grid" aria-label="Strategy scenarios">
      <div className="section-title">
        <h2>Activation Plays</h2>
        <span className="badge">Playbook-ready</span>
      </div>
      <div className="scenario-grid">
        {scenarios.map((scenario) => (
          <article key={scenario.id} className="scenario-card">
            <strong>{scenario.title}</strong>
            <p>{scenario.description}</p>
            <footer>
              <span className="plan-pill">
                <strong>{(scenario.uplift.conversion * 100).toFixed(0)}%</strong> Conv lift
              </span>
              <span className="plan-pill">
                <strong>{(scenario.uplift.retention * 100).toFixed(0)}%</strong> Ret lift
              </span>
            </footer>
            <div className="tags">
              <span className="tag">Best for: {scenario.bestFor}</span>
              {scenario.focus.map((focus) => (
                <span key={focus} className="tag">
                  {focus}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
