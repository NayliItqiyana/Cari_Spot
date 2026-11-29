import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Clock3, MapPin } from "lucide-react";
import { api } from "../services/api.js";

export default function Checkin() {
  const [active, setActive] = useState(undefined);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      setActive(await api.activeCheckin());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function checkout() {
    if (!active) return;
    if (!window.confirm("Yakin ingin checkout?")) return;
    setBusy(true);
    setError("");
    try {
      await api.checkout(active.checkin_id);
      setActive(null);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <main className="content-section"><div className="state-card">Memuat check-in...</div></main>;

  return (
    <main className="content-section narrow">
      <div className="form-card">
        <p className="eyebrow">CHECK-IN</p>
        <h1>Check-in aktif</h1>

        {error && <div className="form-error">{error}</div>}

        {!active ? (
          <div className="empty-status">
            Tidak ada check-in aktif. <Link to="/">Cari tempat untuk check-in.</Link>
          </div>
        ) : (
          <div className="checkin-active">
            <span className="live-dot">AKTIF</span>
            <h2>{active.place_name}</h2>
            <p className="muted"><MapPin size={15} /> {active.address}</p>
            <p className="muted"><Clock3 size={15} /> Check-in: {new Date(active.checked_in_at).toLocaleString("id-ID")}</p>
            <div className="actions">
              <Link className="primary-button" to={`/places/${active.place_id}/report`}>Laporkan kondisi</Link>
              <button className="secondary-button danger-button" onClick={checkout} disabled={busy}>
                {busy ? "Memproses..." : "Checkout"}
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
