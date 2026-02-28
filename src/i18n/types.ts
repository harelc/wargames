export type Locale = "en" | "he";

export interface UIStrings {
  title: string;
  defaultSubtitle: string;
  searchPlaceholder: string;
  legendTitle: string;
  legendCooperative: string;
  legendHostile: string;
  legendActiveConflict: string;
  activeCurrentEvents: string;
  sentimentCooperative: string;
  sentimentHostile: string;
  sentimentNeutral: string;
  strength: string;
  layerMilitary: string;
  layerEconomic: string;
  layerDiplomatic: string;
  layerEnergy: string;
  regionGulf: string;
  regionLevant: string;
  regionMajorPower: string;
  regionOther: string;
  tableTitle: string;
  colNation: string;
  colPop: string;
  colGdp: string;
  colDef: string;
  colArea: string;
  visits: string;
  sourceCode: string;
  buyMeACoffee: string;
  copyright: string;
}

export interface NationStrings {
  name: string;
  description: string;
}

export interface RelationshipStrings {
  label: string;
  description: string;
}

export interface ScenarioStrings {
  title: string;
  subtitle: string;
}
