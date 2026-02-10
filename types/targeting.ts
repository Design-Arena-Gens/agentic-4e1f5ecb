export type Arena = "Skyreach" | "Neon Clash" | "Mythic Rift";
export type Region = "North America" | "Europe" | "SEA" | "LATAM";
export type DeviceClass = "Android High" | "Android Mid" | "iOS Flagship" | "iOS Legacy";
export type SkillLevel = "Bronze" | "Silver" | "Gold" | "Platinum" | "Mythic";

export interface TargetingSegment {
  id: string;
  arena: Arena;
  region: Region;
  device: DeviceClass;
  skill: SkillLevel;
  activeHours: "Morning" | "Midday" | "Evening" | "Late Night";
  preferredMode: "Ranked" | "Scrims" | "Tournament Qualifiers" | "Arcade";
  supplyScore: number;
  conversionScore: number;
  retentionScore: number;
  cpi: number;
  estSpend: number;
  penetration: number;
  tags: string[];
  insights: string;
  plan: "Scale" | "Stabilize" | "Explore";
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  focus: string[];
  bestFor: string;
  uplift: {
    conversion: number;
    retention: number;
  };
}

export interface FiltersState {
  arena: Arena | "All";
  region: Region | "All";
  device: DeviceClass | "All";
  skill: SkillLevel | "All";
  plan: "All" | TargetingSegment["plan"];
  minPenetration: number;
}
