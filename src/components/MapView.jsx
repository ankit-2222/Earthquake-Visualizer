import React, { useEffect, useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

function magToColor(m){
  if(m >= 6) return '#7e0023'
  if(m >= 5) return '#ff0000'
  if(m >= 4) return '#ff8c00'
  if(m >= 3) return '#ffd700'
  return '#9acd32'
}

export default function MapView({ minMag = 0, refreshKey = 0 }){
  const [quakes, setQuakes] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(()=>{
    setLoading(true)
    setError(null)
    fetch('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson')
      .then(res=>{
        if(!res.ok) throw new Error('Network response was not ok')
        return res.json()
      })
      .then(data=>{
        setQuakes(data.features || [])
      })
      .catch(err=>{
        setError(err.message)
      })
      .finally(()=>setLoading(false))
  }, [refreshKey])

  if(loading) return <div className="p-4">Loading latest earthquakes...</div>
  if(error) return <div className="p-4 text-red-600">Error: {error}</div>
  if(!quakes) return null

  const filtered = quakes.filter(q => (q.properties.mag || 0) >= minMag)

  return (
    <div className="h-[70vh] rounded-lg overflow-hidden border">
      <MapContainer center={[20,0]} zoom={2} className="h-full w-full">
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {filtered.map(q=>{
          const [lon, lat, depth] = q.geometry.coordinates
          const mag = q.properties.mag || 0
          const time = new Date(q.properties.time).toLocaleString()
          return (
            <CircleMarker
              key={q.id}
              center={[lat, lon]}
              radius={Math.max(4, mag * 3)}
              pathOptions={{ color: magToColor(mag), fillColor: magToColor(mag), fillOpacity: 0.7 }}
            >
              <Popup>
                <div className="text-sm">
                  <div><strong>{q.properties.place}</strong></div>
                  <div>Magnitude: {mag}</div>
                  <div>Depth: {depth} km</div>
                  <div>Time: {time}</div>
                  <div><a href={q.properties.url} target="_blank" rel="noreferrer" className="text-blue-600">USGS detail</a></div>
                </div>
              </Popup>
            </CircleMarker>
          )
        })}
      </MapContainer>
    </div>
  )
}
