# Earthquake Visualizer

A small React + Vite app that visualizes recent earthquakes using the USGS GeoJSON feed and react-leaflet.

## Features
- Interactive world map with markers for earthquakes (last day).
- Popup with magnitude, place, and time.
- Filter by minimum magnitude.
- Responsive design with Tailwind CSS.

## How to run locally
1. Ensure you have **Node.js (v16+)** and **npm** or **pnpm** installed.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the dev server:
   ```bash
   npm run dev
   ```
5. Open the printed local address in your browser (e.g. http://localhost:5173).

## Notes
- The app fetches data from: https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson
- If markers don't appear immediately, check console/network for fetch errors.

Good luck with your submission!
