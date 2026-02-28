export type Region = "gulf" | "levant" | "major_power" | "other";

export interface Nation {
  id: string;
  name: string;
  region: Region;
  flagEmoji: string;
  flagCode: string; // ISO 3166-1 alpha-2 lowercase for flagcdn.com
  description: string;
}

export const nations: Nation[] = [
  { id: "iran", name: "Iran", region: "gulf", flagEmoji: "🇮🇷", flagCode: "ir", description: "Islamic Republic. Regional power, OPEC member, under heavy Western sanctions." },
  { id: "israel", name: "Israel", region: "levant", flagEmoji: "🇮🇱", flagCode: "il", description: "Key US ally. Nuclear-armed. Abraham Accords signatory. Waging multi-front campaign in Gaza, Lebanon, and against Iran since October 2023." },
  { id: "usa", name: "United States", region: "major_power", flagEmoji: "🇺🇸", flagCode: "us", description: "Global superpower. Largest military spender. Major Middle East presence." },
  { id: "saudi", name: "Saudi Arabia", region: "gulf", flagEmoji: "🇸🇦", flagCode: "sa", description: "Largest oil exporter. OPEC leader. GCC founding member." },
  { id: "uae", name: "UAE", region: "gulf", flagEmoji: "🇦🇪", flagCode: "ae", description: "Gulf financial hub. Abraham Accords signatory. Major arms buyer." },
  { id: "qatar", name: "Qatar", region: "gulf", flagEmoji: "🇶🇦", flagCode: "qa", description: "Largest LNG exporter. Al Jazeera host. Mediator role." },
  { id: "bahrain", name: "Bahrain", region: "gulf", flagEmoji: "🇧🇭", flagCode: "bh", description: "US Fifth Fleet base. Abraham Accords signatory. Small Gulf state." },
  { id: "kuwait", name: "Kuwait", region: "gulf", flagEmoji: "🇰🇼", flagCode: "kw", description: "Oil-rich Gulf state. Liberated by US-led coalition in 1991." },
  { id: "oman", name: "Oman", region: "gulf", flagEmoji: "🇴🇲", flagCode: "om", description: "Neutral Gulf state. Back-channel diplomacy facilitator." },
  { id: "iraq", name: "Iraq", region: "levant", flagEmoji: "🇮🇶", flagCode: "iq", description: "Post-war reconstruction. Iranian-influenced government. OPEC member." },
  { id: "turkey", name: "Turkey", region: "other", flagEmoji: "🇹🇷", flagCode: "tr", description: "NATO member. Regional power. Complex relations with all sides." },
  { id: "jordan", name: "Jordan", region: "levant", flagEmoji: "🇯🇴", flagCode: "jo", description: "US ally. Peace treaty with Israel. Hosts large refugee population." },
  { id: "egypt", name: "Egypt", region: "other", flagEmoji: "🇪🇬", flagCode: "eg", description: "Most populous Arab state. Camp David Accords with Israel. Suez Canal." },
  { id: "russia", name: "Russia", region: "major_power", flagEmoji: "🇷🇺", flagCode: "ru", description: "Major arms exporter. Syrian intervention. OPEC+ partner." },
  { id: "china", name: "China", region: "major_power", flagEmoji: "🇨🇳", flagCode: "cn", description: "Largest oil importer. Belt & Road. Brokered Saudi-Iran détente." },
  { id: "uk", name: "United Kingdom", region: "major_power", flagEmoji: "🇬🇧", flagCode: "gb", description: "Historic colonial power in the region. Five Eyes. Permanent UNSC seat." },
  { id: "france", name: "France", region: "major_power", flagEmoji: "🇫🇷", flagCode: "fr", description: "Major arms exporter to Gulf. Military bases in UAE. Permanent UNSC seat." },
  { id: "india", name: "India", region: "major_power", flagEmoji: "🇮🇳", flagCode: "in", description: "Large Gulf diaspora. Major oil importer. Balancing act between all powers." },
  { id: "syria", name: "Syria", region: "levant", flagEmoji: "🇸🇾", flagCode: "sy", description: "Devastated by civil war since 2011. Iranian and Russian military presence. Assad regime collapsed in late 2024." },
  { id: "lebanon", name: "Lebanon", region: "levant", flagEmoji: "🇱🇧", flagCode: "lb", description: "Home of Hezbollah. Economic collapse since 2019. Iranian proxy battleground." },
  { id: "pakistan", name: "Pakistan", region: "other", flagEmoji: "🇵🇰", flagCode: "pk", description: "Nuclear-armed. Deep Saudi and Chinese ties. Strategic China-Pakistan Economic Corridor." },
  { id: "germany", name: "Germany", region: "major_power", flagEmoji: "🇩🇪", flagCode: "de", description: "Europe's largest economy. Key Iran-deal negotiator. Major Gulf trade partner." },
  { id: "yemen", name: "Yemen", region: "gulf", flagEmoji: "🇾🇪", flagCode: "ye", description: "Civil war since 2014. Iran-backed Houthis control north. Saudi-led coalition intervention." },
  { id: "greece", name: "Greece", region: "other", flagEmoji: "🇬🇷", flagCode: "gr", description: "NATO and EU member. Eastern Mediterranean energy disputes with Turkey. Growing Israel partnership." },
  { id: "cyprus", name: "Cyprus", region: "other", flagEmoji: "🇨🇾", flagCode: "cy", description: "Divided island — Turkish-occupied north since 1974. EU member. Eastern Mediterranean gas discoveries." },
  { id: "eu", name: "European Union", region: "major_power", flagEmoji: "🇪🇺", flagCode: "eu", description: "Political and economic union of 27 member states. Single market. Major trade bloc and regulatory superpower." },
  { id: "hamas", name: "Hamas", region: "levant", flagEmoji: "🇵🇸", flagCode: "ps", description: "Islamist militant group and former de-facto government of Gaza. Designated terrorist organization by the US, EU, and Israel. Launched the October 7, 2023 attack on Israel." },
  { id: "pa", name: "Palestinian Authority", region: "levant", flagEmoji: "🇵🇸", flagCode: "ps", description: "Interim self-governing body for parts of the West Bank. Led by Fatah/PLO under President Mahmoud Abbas. Weakened by Israeli military operations in the West Bank and sidelined from post-war Gaza planning." },];

export const nationMap = new Map(nations.map(n => [n.id, n]));
