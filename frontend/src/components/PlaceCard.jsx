import { Link } from "react-router-dom";
import { MapPin, Users, Zap, Wifi } from "lucide-react";
import { CrowdBadge, SocketBadge, WifiBadge } from "./StatusBadge.jsx";

export default function PlaceCard({ place }) {
  return (
    <Link to={`/places/${place.place_id}`} className="place-card">
      <div className="place-top">
        <span className="category">{place.category_name}</span>
        <CrowdBadge value={place.crowd_level} />
      </div>

      
      <h3>{place.place_name}</h3>
      <p className="muted"><MapPin size={15} /> {place.address}</p>

      
      <div className="status-row">
        <span><Users size={15} /> {place.jumlah_pelapor ? `${place.jumlah_pelapor} pelapor` : "Belum ada status"}</span>
        <SocketBadge value={place.socket_available} />
      </div>

      
      <div className="status-row">
        <span><Wifi size={15} /> WiFi</span>
        <WifiBadge value={place.wifi_speed} mbps={place.average_wifi_mbps} />
      </div>

      <div className="card-arrow">Lihat detail →</div>
    </Link>
  );
}
