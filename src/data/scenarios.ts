import { Layer } from "./relationships";

export interface Scenario {
  id: string;
  title: string;
  subtitle: string;
  focusNodes: string[];
  layers: Layer[];
}

export const scenarios: Scenario[] = [
  {
    id: "iran-israel",
    title: "Iran–Israel Shadow War",
    subtitle: "Proxy networks, nuclear tensions, and the allies drawn in on each side",
    focusNodes: ["iran", "israel", "usa", "russia", "iraq", "saudi", "syria", "lebanon", "yemen", "hamas"],
    layers: ["military", "diplomatic"],
  },
  {
    id: "gulf-energy",
    title: "Gulf Energy Web",
    subtitle: "Who fuels whom — oil and gas flows from the Gulf to Asia and Europe",
    focusNodes: ["saudi", "uae", "qatar", "iran", "iraq", "kuwait", "china", "india", "russia", "germany"],
    layers: ["energy"],
  },
  {
    id: "abraham-accords",
    title: "Abraham Accords Bloc",
    subtitle: "The normalization network — Israel's new Gulf partnerships vs. holdouts",
    focusNodes: ["israel", "uae", "bahrain", "usa", "saudi", "egypt", "jordan", "germany"],
    layers: ["diplomatic", "military", "economic"],
  },
  {
    id: "sanctions",
    title: "Sanctions & Lifelines",
    subtitle: "How Iran survives Western sanctions through Eastern partners",
    focusNodes: ["iran", "usa", "china", "india", "russia", "iraq", "pakistan"],
    layers: ["economic", "energy"],
  },
  {
    id: "proxy-wars",
    title: "Proxy Battlegrounds",
    subtitle: "Syria, Lebanon, Yemen — where great-power rivalries play out through local forces",
    focusNodes: ["iran", "israel", "usa", "russia", "turkey", "saudi", "uae", "syria", "lebanon", "yemen", "hamas"],
    layers: ["military"],
  },
  {
    id: "east-med",
    title: "Eastern Mediterranean",
    subtitle: "Gas, borders, and naval rivalries — Greece, Cyprus, Turkey, Israel, and Egypt compete for control",
    focusNodes: ["greece", "cyprus", "turkey", "israel", "egypt", "france", "uk", "usa", "lebanon"],
    layers: ["military", "energy", "diplomatic"],
  },
  {
    id: "china-belt-road",
    title: "China's Middle East Play",
    subtitle: "Beijing's expanding footprint — oil imports, arms deals, infrastructure, and the Saudi-Iran détente",
    focusNodes: ["china", "saudi", "iran", "uae", "pakistan", "iraq", "qatar", "kuwait", "india"],
    layers: ["economic", "energy", "diplomatic"],
  },
  {
    id: "red-sea",
    title: "Red Sea Crisis",
    subtitle: "Houthi attacks on global shipping and the military response reshaping maritime security",
    focusNodes: ["yemen", "iran", "usa", "uk", "saudi", "uae", "egypt", "oman"],
    layers: ["military", "energy"],
  },
  {
    id: "all",
    title: "Full Map",
    subtitle: "All nations, all layers — the complete picture",
    focusNodes: [],
    layers: ["military", "economic", "diplomatic", "energy"],
  },
];
