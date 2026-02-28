# Alliance Web

Interactive geopolitical relationship graph visualizing the complex web of alliances, rivalries, trade dependencies, and diplomatic ties between 18 nations.

**[Live Demo](https://alliance-web.netlify.app)**

## Features

**Graph Visualization**
- D3.js force-directed network graph with zoom and pan
- Nation flag emoji nodes sized by geopolitical relevance
- Drag nodes to rearrange the layout

**Relationship Layers**
- Military — alliances, bases, arms deals, active conflicts
- Economic — trade volume, sanctions, oil dependency
- Diplomatic — embassies, treaties, severed ties
- Energy — oil/gas pipelines, export routes, OPEC ties
- Toggle layers independently to explore specific dimensions

**Interactivity**
- Click a nation to highlight all its connections and view info sidebar
- Click an edge to see relationship details and brief history
- Search bar to find and focus on a specific nation
- Active conflict edges pulse to show current hotspots

**18 Nations**
Iran, Israel, USA, Saudi Arabia, UAE, Qatar, Bahrain, Kuwait, Oman, Iraq, Turkey, Jordan, Egypt, Russia, China, UK, France, India

## Tech Stack

- React 18 + TypeScript + Vite
- D3.js (force simulation, zoom/pan)
- Tailwind CSS v4

## Getting Started

```bash
npm install && npm run dev
```

## How It Works

Nations are displayed as nodes in a force-directed graph. Relationships between nations are edges, colored by layer (military, economic, diplomatic, energy) and styled by sentiment (solid = cooperative, dashed = hostile/sanctioned). Edge thickness represents relationship strength (1-5 scale). The graph uses D3's force simulation with link, charge, center, and collision forces to find an organic layout.

## Data Sources

Relationship data is hand-curated from public sources including SIPRI, EIA, World Bank trade data, and news reporting. Last updated February 2025.

## License

[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) — Harel Cain
