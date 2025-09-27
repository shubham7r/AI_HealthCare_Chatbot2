// MedicalStoresPage.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  Circle,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

/* Fix Leaflet marker icon paths */
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Smooth fly-to helper
function FlyTo({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo(position, 15, { duration: 0.7 });
    }
  }, [position, map]);
  return null;
}

// haversine distance in km
function haversineDistance([lat1, lon1], [lat2, lon2]) {
  const toRad = (v) => (v * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function MedicalStoresPage() {
  // Example dataset (replace with API later)
  const initialStores = useMemo(
    () => [
      {
        id: 1,
        name: "CarePlus Pharmacy",
        address: "12 MG Road, Central City",
        phone: "+91 98765 43210",
        coords: [28.6139, 77.209],
        hours: "8:00 AM - 10:00 PM",
        services: ["Medicines", "OTC", "Home Delivery"],
      },
      {
        id: 2,
        name: "HealthMart Medical Store",
        address: "45 Elm Street, Westside",
        phone: "+91 91234 56789",
        coords: [28.6216, 77.2083],
        hours: "9:00 AM - 9:00 PM",
        services: ["Medicines", "Diagnostics Kit"],
      },
      {
        id: 3,
        name: "MediCare Pharmacy",
        address: "1 Lakeview Ave, North Park",
        phone: "+91 90000 11111",
        coords: [28.607, 77.22],
        hours: "24 hours",
        services: ["Medicines", "Emergency Supplies"],
      },
      {
        id: 4,
        name: "Family Pharmacy",
        address: "91 High St, Old Town",
        phone: "+91 80000 22222",
        coords: [28.6155, 77.2],
        hours: "7:30 AM - 11:00 PM",
        services: ["Medicines", "Home Delivery", "Vaccines"],
      },
    ],
    []
  );

  const [stores] = useState(initialStores);
  const [query, setQuery] = useState("");
  const [selectedStoreId, setSelectedStoreId] = useState(null);
  const [center, setCenter] = useState([28.6139, 77.209]); // default center (Delhi)
  const [zoom, setZoom] = useState(13);
  const [userLocation, setUserLocation] = useState(null);
  const mapRef = useRef(null);

  // try to get user location
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords = [pos.coords.latitude, pos.coords.longitude];
          setUserLocation(coords);
          setCenter(coords);
          setZoom(14);
        },
        (err) => console.warn("Geolocation unavailable:", err.message),
        { timeout: 7000 }
      );
    }
  }, []);

  // filter + sort
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stores
      .map((s) => ({
        ...s,
        distanceKm: userLocation
          ? haversineDistance(userLocation, s.coords)
          : null,
      }))
      .filter(
        (s) =>
          !q ||
          s.name.toLowerCase().includes(q) ||
          s.address.toLowerCase().includes(q) ||
          (s.services || []).some((svc) => svc.toLowerCase().includes(q))
      )
      .sort((a, b) => {
        if (userLocation) {
          return (a.distanceKm ?? 999) - (b.distanceKm ?? 999);
        }
        return a.name.localeCompare(b.name);
      });
  }, [stores, query, userLocation]);

  const selectedStore = stores.find((s) => s.id === selectedStoreId);

  const handleSelectStore = (store) => {
    setSelectedStoreId(store.id);
    setCenter(store.coords);
    setZoom(15);
  };

  const getDirectionsLink = (coords) =>
    `https://www.google.com/maps/dir/?api=1&destination=${coords[0]},${coords[1]}`;

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <div className="max-w-7xl mx-auto grid gap-6 md:grid-cols-3">
        {/* Left column: Search + List */}
        <div className="md:col-span-1 bg-slate-800 rounded-xl p-4 shadow-lg">
          <h2 className="text-2xl font-semibold mb-3">Medical Stores</h2>

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, address, service..."
            className="w-full p-2 rounded-md bg-slate-700 text-white outline-none text-sm mb-3"
          />

          <div className="overflow-y-auto max-h-[65vh] pr-2">
            {filtered.length === 0 && (
              <p className="text-sm text-slate-300">No stores match.</p>
            )}
            <ul className="space-y-3">
              {filtered.map((s) => (
                <li
                  key={s.id}
                  onClick={() => handleSelectStore(s)}
                  className={`p-3 rounded-lg cursor-pointer transition border ${
                    s.id === selectedStoreId
                      ? "bg-indigo-600 border-indigo-400 shadow-lg"
                      : "bg-slate-700 border-slate-600 hover:shadow-md"
                  }`}
                >
                  <h3 className="font-semibold">{s.name}</h3>
                  <p className="text-sm text-slate-300">{s.address}</p>
                  <p className="text-xs text-slate-300 mt-1">
                    {s.hours} • {s.services.join(", ")}
                  </p>
                  {s.distanceKm != null && (
                    <p className="text-xs text-slate-200 mt-1">
                      {s.distanceKm.toFixed(1)} km away
                    </p>
                  )}
                  <a
                    href={getDirectionsLink(s.coords)}
                    target="_blank"
                    rel="noreferrer"
                    className="block mt-1 text-xs text-indigo-100 underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Directions
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right column: Map */}
        <div className="md:col-span-2 bg-slate-800 rounded-xl shadow-lg overflow-hidden">
          <MapContainer
            center={center}
            zoom={zoom}
            style={{ height: "75vh", width: "100%" }}
            whenCreated={(map) => (mapRef.current = map)}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* User location marker */}
            {userLocation && (
              <>
                <Marker position={userLocation}>
                  <Popup>You are here</Popup>
                </Marker>
                <Circle
                  center={userLocation}
                  radius={500}
                  pathOptions={{ color: "cyan", opacity: 0.4 }}
                />
              </>
            )}

            {/* Store markers */}
            {stores.map((s) => (
              <Marker
                key={s.id}
                position={s.coords}
                eventHandlers={{ click: () => handleSelectStore(s) }}
              >
                <Popup>
                  <strong>{s.name}</strong>
                  <br />
                  {s.address}
                  <br />
                  {s.hours}
                  <br />
                  <a
                    href={getDirectionsLink(s.coords)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Directions
                  </a>
                </Popup>
              </Marker>
            ))}

            {selectedStore && <FlyTo position={selectedStore.coords} />}
          </MapContainer>

          {/* Footer panel */}
          <div className="p-3 border-t border-slate-700 bg-slate-900">
            {selectedStore ? (
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{selectedStore.name}</div>
                  <div className="text-sm text-slate-300">
                    {selectedStore.address}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${selectedStore.phone}`}
                    className="px-3 py-1 bg-slate-700 rounded text-sm"
                  >
                    Call
                  </a>
                  <a
                    href={getDirectionsLink(selectedStore.coords)}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1 bg-indigo-600 rounded text-sm"
                  >
                    Directions
                  </a>
                  <button
                    onClick={() => setSelectedStoreId(null)}
                    className="px-3 py-1 bg-slate-600 rounded text-sm"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-slate-400 text-sm">
                Select a store from the list or click a marker to view details.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
