export interface NationStats {
  population: number;    // millions
  gdp: number;           // billions USD
  defenseSpending: number; // billions USD
  landArea: number;      // thousands sq km
}

export const nationStats: Record<string, NationStats> = {
  iran: {
    population: 88,
    gdp: 400,
    defenseSpending: 25,
    landArea: 1648,
  },
  israel: {
    population: 9.8,
    gdp: 525,
    defenseSpending: 27.5,
    landArea: 22,
  },
  usa: {
    population: 335,
    gdp: 28500,
    defenseSpending: 886,
    landArea: 9834,
  },
  saudi: {
    population: 37,
    gdp: 1100,
    defenseSpending: 75,
    landArea: 2150,
  },
  uae: {
    population: 10,
    gdp: 510,
    defenseSpending: 26,
    landArea: 84,
  },
  qatar: {
    population: 2.7,
    gdp: 220,
    defenseSpending: 15,
    landArea: 12,
  },
  bahrain: {
    population: 1.5,
    gdp: 44,
    defenseSpending: 1.5,
    landArea: 0.8,
  },
  kuwait: {
    population: 4.3,
    gdp: 160,
    defenseSpending: 9,
    landArea: 18,
  },
  oman: {
    population: 4.6,
    gdp: 105,
    defenseSpending: 12,
    landArea: 310,
  },
  iraq: {
    population: 44,
    gdp: 270,
    defenseSpending: 7.5,
    landArea: 438,
  },
  turkey: {
    population: 86,
    gdp: 1110,
    defenseSpending: 22,
    landArea: 784,
  },
  jordan: {
    population: 11.5,
    gdp: 50,
    defenseSpending: 2.5,
    landArea: 89,
  },
  egypt: {
    population: 106,
    gdp: 400,
    defenseSpending: 5,
    landArea: 1001,
  },
  russia: {
    population: 144,
    gdp: 2100,
    defenseSpending: 110,
    landArea: 17098,
  },
  china: {
    population: 1410,
    gdp: 18500,
    defenseSpending: 296,
    landArea: 9597,
  },
  uk: {
    population: 68,
    gdp: 3400,
    defenseSpending: 75,
    landArea: 243,
  },
  france: {
    population: 68,
    gdp: 3100,
    defenseSpending: 56,
    landArea: 640,
  },
  india: {
    population: 1440,
    gdp: 3900,
    defenseSpending: 83,
    landArea: 3287,
  },
  syria: {
    population: 23,
    gdp: 12,
    defenseSpending: 1.8,
    landArea: 185,
  },
  lebanon: {
    population: 5.5,
    gdp: 20,
    defenseSpending: 2.5,
    landArea: 10,
  },
  pakistan: {
    population: 240,
    gdp: 375,
    defenseSpending: 10,
    landArea: 881,
  },
  germany: {
    population: 84,
    gdp: 4500,
    defenseSpending: 75,
    landArea: 357,
  },
  yemen: {
    population: 34,
    gdp: 22,
    defenseSpending: 1.5,
    landArea: 528,
  },
  greece: {
    population: 10.4,
    gdp: 240,
    defenseSpending: 8.5,
    landArea: 132,
  },
  cyprus: {
    population: 1.3,
    gdp: 32,
    defenseSpending: 0.5,
    landArea: 9.3,
  },
  eu: {
    population: 450,
    gdp: 18000,
    defenseSpending: 300,
    landArea: 4233,
  },
  hamas: {
    population: 2.1,
    gdp: 0,
    defenseSpending: 0.3,
    landArea: 0.365,
  },
  pa: {
    population: 3.2,
    gdp: 18,
    defenseSpending: 0.4,
    landArea: 5.6,
  },};
