import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useEffect, useState } from "react";
import api from "../api/axios";
import L from "leaflet";

/* Fix marker icon bug */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function MapView() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    api.get("/complaints").then((res) => setComplaints(res.data));
  }, []);

  return (
    <div className="h-[90vh] w-full">
      <MapContainer
        center={[18.5204, 73.8567]}
        zoom={12}
        className="h-full w-full rounded-xl"
      >
        <TileLayer
          attribution="© OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* SAFE MARKERS */}
        {complaints
          .filter((c) => c.location?.lat && c.location?.lng)
          .map((c) => (
            <Marker
              key={c._id}
              position={[c.location.lat, c.location.lng]}
            >
              <Popup>
                <div className="space-y-1">
                  <h3 className="font-bold">{c.title}</h3>
                  <p>{c.description}</p>
                  <span className="text-xs text-gray-500">
                    Status: {c.status}
                  </span>
                </div>
              </Popup>
            </Marker>
          ))}
      </MapContainer>
    </div>
  );
}

export default MapView;
    