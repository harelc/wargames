# Tangled Interests

Interactive geopolitical relationship map visualizing the complex web of military, economic, diplomatic, and energy ties between 28 nations and entities shaping the Middle East.

**[Live Demo](https://tangled-interests.netlify.app)**

## Features

**Graph Visualization**
- D3.js force-directed network graph with zoom and pan
- Nation nodes rendered as flag images, sized by geopolitical relevance
- Graph freezes after initial layout — right-click drag to unfreeze and rearrange
- Multi-edge ribbons: parallel colored stripes show multiple relationship layers between the same pair

**Relationship Layers**
- Military — alliances, bases, arms deals, active conflicts
- Economic — trade volume, sanctions, oil dependency
- Diplomatic — embassies, treaties, severed ties
- Energy — oil/gas pipelines, export routes, OPEC ties
- Toggle layers independently to explore specific dimensions

**Interactivity**
- Click a nation to highlight all its connections and view info panel
- Hover edges to see relationship details (when a nation is selected)
- Filter by sentiment (friendly / hostile / neutral) and minimum strength
- Right-click drag nodes to unfreeze the simulation and rearrange the layout

**Scenarios**
- Pre-built scenario views: Iran–Israel Shadow War, Gulf Energy Web, Abraham Accords Bloc, Sanctions & Lifelines, Proxy Battlegrounds, Eastern Mediterranean, China's Middle East Play, Red Sea Crisis
- Each scenario highlights relevant nations and layers

**Bilingual**
- Full English and Hebrew (RTL) support with language toggle
- Translated nation names, descriptions, relationship labels, and UI strings

**Data Table**
- Sortable nation data panel with population, GDP, defense spending, and land area
- Toggle visibility of individual nations on the graph

**28 Nations & Entities**
Iran, Israel, USA, Saudi Arabia, UAE, Qatar, Bahrain, Kuwait, Oman, Iraq, Turkey, Jordan, Egypt, Russia, China, UK, France, India, Syria, Lebanon, Pakistan, Germany, Yemen, Greece, Cyprus, EU, Hamas, Palestinian Authority

## Tech Stack

- React 18 + TypeScript + Vite
- D3.js (force simulation, zoom/pan, SVG rendering)
- Tailwind CSS v4

## Getting Started

```bash
npm install && npm run dev
```

## How It Works

Nations are displayed as flag-image nodes in a force-directed graph. Relationships are edges colored by layer (military, economic, diplomatic, energy) and styled by sentiment (solid = friendly, dashed = hostile, dotted = neutral). Edge thickness represents relationship strength (1–5 scale). Multiple edges between the same pair render as bundled colored ribbon stripes. The simulation runs synchronously to compute an optimal layout, then freezes — users can right-click drag nodes to trigger a live physics simulation that resettles and refreezes on release.

## Data Sources

Relationship data is hand-curated from public sources including SIPRI, EIA, World Bank trade data, and news reporting. Last updated February 2026.

## License

[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) — Harel Cain
