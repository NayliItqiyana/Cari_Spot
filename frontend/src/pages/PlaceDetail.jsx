import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Clock3, MapPin, Users, Wifi, Zap } from "lucide-react";
import { api } from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { CrowdBadge, SocketBadge, WifiBadge } from "../components/StatusBadge.jsx";

export default function PlaceDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [active, setActive] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      const result = await api.place(id);
      setData(result);
      if (user) setActive(await api.activeCheckin());
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => {
    load();
    const interval = setInterval(load, 30000);
    return () => clearInterval(interval);
  }, [id, user]);

  async function checkin() {
    if (!user) return navigate("/login");
    setBusy(true);
    try {
      await api.checkin(Number(id));
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  if (error && !data) return <main className="content-section"><div className="state-card error">{error}</div></main>;
  if (!data) return <main className="content-section"><div className="state-card">Memuat...</div></main>;

  const { place, status } = data;
  const isActiveHere = active?.place_id === Number(id);

  return (
    <main className="content-section detail-page">
      <Link to="/" className="back-link"><ArrowLeft size={17} /> Kembali</Link>

      <div className="detail-hero">
        <div>
          <span className="category">{place.category_name}</span>
          <h1>{place.place_name}</h1>
          <p className="muted"><MapPin size={16} /> {place.address}</p>
          <p className="description">{place.description || "Tempat untuk nongkrong dan mengerjakan tugas."}</p>
        </div>

        <div className="detail-actions">
          {isActiveHere ? (
            <>
              <Link className="primary-button" to={`/places/${id}/report`}>Laporkan kondisi</Link>
              <Link className="secondary-button" to="/checkin">Kelola check-in</Link>
            </>
          ) : active ? (
            <div className="state-inline">Kamu sedang check-in di {active.place_name}.</div>
          ) : (
            <button className="primary-button" onClick={checkin} disabled={busy}>
              {busy ? "Memproses..." : "Check-in di sini"}
            </button>
          )}
        </div>
      </div>

      <section className="status-panel">
        <div className="status-header">
          <div>
            <p className="eyebrow">KONDISI TERKINI</p>
            <h2>{status ? "Berdasarkan laporan terbaru" : "Belum cukup data"}</h2>
          </div>
          {status && <span className="fresh"><Clock3 size={15} /> Maks. 30 menit</span>}
        </div>

        {status ? (
          <div className="status-grid">
            <Metric icon={<Users />} label="Keramaian" value={<CrowdBadge value={status.crowd_level} />} />
            <Metric icon={<Zap />} label="Colokan" value={<SocketBadge value={status.socket_available} />} />
            <Metric icon={<Wifi />} label="WiFi" value={<WifiBadge value={status.wifi_speed} mbps={status.average_wifi_mbps} />} />
            <Metric icon={<Users />} label="Pelapor" value={`${status.jumlah_pelapor} orang`} />
          </div>
        ) : (
          <div className="empty-status">
            Status belum ditampilkan karena database membutuhkan minimal 2 pelapor berbeda dengan laporan yang masih fresh.
          </div>
        )}
      </section>

      {error && <div className="form-error">{error}</div>}
    </main>
  );
}

function Metric({ icon, label, value }) {
  return <div className="metric">
    <div className="metric-icon">{icon}</div>
    <div><span>{label}</span><strong>{value}</strong></div>
  </div>;
}
