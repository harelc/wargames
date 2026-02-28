import { UIStrings, NationStrings, RelationshipStrings, ScenarioStrings } from "./types";

export const ui: UIStrings = {
  title: "Alliance Web",
  defaultSubtitle: "Explore the web of military, economic, diplomatic, and energy ties between 25 nations shaping the Middle East.",
  searchPlaceholder: "Search nation...",
  legendTitle: "Legend",
  legendCooperative: "Cooperative",
  legendHostile: "Hostile / Sanctioned",
  legendActiveConflict: "Active conflict",
  activeCurrentEvents: "Active / Current events",
  sentimentCooperative: "Cooperative",
  sentimentHostile: "Hostile",
  sentimentNeutral: "Neutral",
  strength: "Strength",
  layerMilitary: "Military",
  layerEconomic: "Economic",
  layerDiplomatic: "Diplomatic",
  layerEnergy: "Energy",
  visits: "visits",
  sourceCode: "Source Code",
  buyMeACoffee: "Buy me a coffee",
};

export const nations: Record<string, NationStrings> = {
  iran: { name: "Iran", description: "Islamic Republic. Regional power, OPEC member, under heavy Western sanctions." },
  israel: { name: "Israel", description: "Key US ally in the Middle East. Nuclear-armed. Abraham Accords signatory." },
  usa: { name: "United States", description: "Global superpower. Largest military spender. Major Middle East presence." },
  saudi: { name: "Saudi Arabia", description: "Largest oil exporter. OPEC leader. GCC founding member." },
  uae: { name: "UAE", description: "Gulf financial hub. Abraham Accords signatory. Major arms buyer." },
  qatar: { name: "Qatar", description: "Largest LNG exporter. Al Jazeera host. Mediator role." },
  bahrain: { name: "Bahrain", description: "US Fifth Fleet base. Abraham Accords signatory. Small Gulf state." },
  kuwait: { name: "Kuwait", description: "Oil-rich Gulf state. Liberated by US-led coalition in 1991." },
  oman: { name: "Oman", description: "Neutral Gulf state. Back-channel diplomacy facilitator." },
  iraq: { name: "Iraq", description: "Post-war reconstruction. Iranian-influenced government. OPEC member." },
  turkey: { name: "Turkey", description: "NATO member. Regional power. Complex relations with all sides." },
  jordan: { name: "Jordan", description: "US ally. Peace treaty with Israel. Hosts large refugee population." },
  egypt: { name: "Egypt", description: "Most populous Arab state. Camp David Accords with Israel. Suez Canal." },
  russia: { name: "Russia", description: "Major arms exporter. Syrian intervention. OPEC+ partner." },
  china: { name: "China", description: "Largest oil importer. Belt & Road. Brokered Saudi-Iran détente." },
  uk: { name: "United Kingdom", description: "Historic colonial power in the region. Five Eyes. Permanent UNSC seat." },
  france: { name: "France", description: "Major arms exporter to Gulf. Military bases in UAE. Permanent UNSC seat." },
  india: { name: "India", description: "Large Gulf diaspora. Major oil importer. Balancing act between all powers." },
  syria: { name: "Syria", description: "Devastated by civil war since 2011. Iranian and Russian military presence. Assad regime collapsed in late 2024." },
  lebanon: { name: "Lebanon", description: "Home of Hezbollah. Economic collapse since 2019. Iranian proxy battleground." },
  pakistan: { name: "Pakistan", description: "Nuclear-armed. Deep Saudi and Chinese ties. Strategic China-Pakistan Economic Corridor." },
  germany: { name: "Germany", description: "Europe's largest economy. Key Iran-deal negotiator. Major Gulf trade partner." },
  yemen: { name: "Yemen", description: "Civil war since 2014. Iran-backed Houthis control north. Saudi-led coalition intervention." },
  greece: { name: "Greece", description: "NATO and EU member. Eastern Mediterranean energy disputes with Turkey. Growing Israel partnership." },
  cyprus: { name: "Cyprus", description: "Divided island — Turkish-occupied north since 1974. EU member. Eastern Mediterranean gas discoveries." },
};

// Relationship strings are keyed by "source:target:layer"
export const relationships: Record<string, RelationshipStrings> = {};
// English relationships use the data file directly — no override needed

export const scenarios: Record<string, ScenarioStrings> = {
  "iran-israel": { title: "Iran–Israel Shadow War", subtitle: "Proxy networks, nuclear tensions, and the allies drawn in on each side" },
  "gulf-energy": { title: "Gulf Energy Web", subtitle: "Who fuels whom — oil and gas flows from the Gulf to Asia and Europe" },
  "abraham-accords": { title: "Abraham Accords Bloc", subtitle: "The normalization network — Israel's new Gulf partnerships vs. holdouts" },
  "sanctions": { title: "Sanctions & Lifelines", subtitle: "How Iran survives Western sanctions through Eastern partners" },
  "proxy-wars": { title: "Proxy Battlegrounds", subtitle: "Syria, Lebanon, Yemen — where great-power rivalries play out through local forces" },
  "east-med": { title: "Eastern Mediterranean", subtitle: "Gas, borders, and naval rivalries — Greece, Cyprus, Turkey, Israel, and Egypt compete for control" },
  "china-belt-road": { title: "China's Middle East Play", subtitle: "Beijing's expanding footprint — oil imports, arms deals, infrastructure, and the Saudi-Iran détente" },
  "red-sea": { title: "Red Sea Crisis", subtitle: "Houthi attacks on global shipping and the military response reshaping maritime security" },
  "all": { title: "Full Map", subtitle: "All nations, all layers — the complete picture" },
};
