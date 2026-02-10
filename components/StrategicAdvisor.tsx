"use client";

import type { TargetingSegment } from "../types/targeting";

interface StrategicAdvisorProps {
  segments: TargetingSegment[];
}

function buildNarrative(segments: TargetingSegment[]) {
  if (segments.length === 0) {
    return "No segments meet the current criteria. Loosen filters to discover viable arena slices.";
  }

  const byPlan = segments.reduce<Record<string, number>>((acc, segment) => {
    acc[segment.plan] = (acc[segment.plan] ?? 0) + segment.penetration;
    return acc;
  }, {});

  const topPlan = Object.entries(byPlan).sort((a, b) => b[1] - a[1])[0];

  const topTag = segments
    .flatMap((segment) => segment.tags)
    .reduce<Record<string, number>>((acc, tag) => {
      acc[tag] = (acc[tag] ?? 0) + 1;
      return acc;
    }, {});

  const mostCommonTag = Object.entries(topTag).sort((a, b) => b[1] - a[1])[0]?.[0];

  return [
    `Mix leans toward ${topPlan ? `${topPlan[0]} intent` : "balanced intent"} with ${(topPlan?.[1] ?? 0)
      .toFixed(2)
      .replace(/\.0+$/, "")} penetration.`,
    mostCommonTag ? `Creative hooks trending: ${mostCommonTag}.` : "",
    "Stack complementary daypart messaging to stabilize retention swing."
  ]
    .filter(Boolean)
    .join(" ");
}

export function StrategicAdvisor({ segments }: StrategicAdvisorProps) {
  return <div className="advisor-note">{buildNarrative(segments)}</div>;
}
