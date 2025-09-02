import React, { useEffect, useState } from 'react'
import MapView from './components/MapView';
import magToColor from './utils/magToColor';

export default function App(){
  const [minMag, setMinMag] = useState(0)
  const [refreshKey, setRefreshKey] = useState(0)

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <header className="p-4 bg-white/60 dark:bg-slate-800/60 backdrop-blur sticky top-0 z-10 border-b">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-semibold">Earthquake Visualizer</h1>
          <div className="flex items-center gap-3">
            <label className="text-sm">Min magnitude:</label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="10"
              value={minMag}
              onChange={(e) => setMinMag(Number(e.target.value))}
              className="w-20 px-2 py-1 rounded border text-white"
              style={{ backgroundColor: magToColor(minMag) }}
            />
            <button
              onClick={() => setRefreshKey((k) => k + 1)}
              className="px-3 py-1 rounded bg-blue-600 text-white"
            >
              Refresh
            </button>
          </div>
        </div>
      </header>

      <main className="p-4 max-w-5xl mx-auto">
        <MapView minMag={minMag} refreshKey={refreshKey} />
        <footer className="mt-4 text-sm text-center text-slate-600 dark:text-slate-400">
          Data from USGS Earthquake API — last day feed.
        </footer>
      </main>
    </div>
  );
}
