"use client";

import { useMemo } from "react";
import { useFilters } from "../hooks/useFilters";
import type { FiltersState } from "../types/targeting";

const arenaOptions: FiltersState["arena"][] = ["All", "Skyreach", "Neon Clash", "Mythic Rift"];
const regionOptions: FiltersState["region"][] = ["All", "North America", "Europe", "SEA", "LATAM"];
const deviceOptions: FiltersState["device"][] = [
  "All",
  "Android High",
  "Android Mid",
  "iOS Flagship",
  "iOS Legacy"
];
const skillOptions: FiltersState["skill"][] = ["All", "Bronze", "Silver", "Gold", "Platinum", "Mythic"];
const planOptions: FiltersState["plan"][] = ["All", "Scale", "Stabilize", "Explore"];

export function FilterControls() {
  const { filters, update, reset } = useFilters();

  const minPenetrationPercent = useMemo(() => Math.round(filters.minPenetration * 100), [filters]);

  return (
    <section className="card grid" aria-label="Targeting filters">
      <div className="section-title">
        <h2>Segment Filters</h2>
        <button className="toggle active" type="button" onClick={reset}>
          Reset
        </button>
      </div>
      <div className="filters">
        <label>
          Arena
          <select
            value={filters.arena}
            onChange={(event) => update("arena", event.target.value as FiltersState["arena"])}
          >
            {arenaOptions.map((arena) => (
              <option key={arena} value={arena}>
                {arena}
              </option>
            ))}
          </select>
        </label>
        <label>
          Region
          <select
            value={filters.region}
            onChange={(event) => update("region", event.target.value as FiltersState["region"])}
          >
            {regionOptions.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
        </label>
        <label>
          Device Profile
          <select
            value={filters.device}
            onChange={(event) => update("device", event.target.value as FiltersState["device"])}
          >
            {deviceOptions.map((device) => (
              <option key={device} value={device}>
                {device}
              </option>
            ))}
          </select>
        </label>
        <label>
          Skill Tier
          <select
            value={filters.skill}
            onChange={(event) => update("skill", event.target.value as FiltersState["skill"])}
          >
            {skillOptions.map((skill) => (
              <option key={skill} value={skill}>
                {skill}
              </option>
            ))}
          </select>
        </label>
        <label>
          Plan Intent
          <select
            value={filters.plan}
            onChange={(event) => update("plan", event.target.value as FiltersState["plan"])}
          >
            {planOptions.map((plan) => (
              <option key={plan} value={plan}>
                {plan}
              </option>
            ))}
          </select>
        </label>
        <label>
          Minimum Penetration: {minPenetrationPercent}%
          <input
            type="range"
            min={5}
            max={60}
            step={1}
            value={minPenetrationPercent}
            onChange={(event) => update("minPenetration", Number(event.target.value) / 100)}
          />
        </label>
      </div>
    </section>
  );
}
