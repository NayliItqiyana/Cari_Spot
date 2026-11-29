import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../services/api.js";

export default function Report() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    crowdLevel: "SEPI",
    socketAvailable: "Y",
    wifiSpeed: "CEPAT",
    wifiMbps: "25"
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.report(id, { ...form, wifiMbps: Number(form.wifiMbps) });
      navigate(`/places/${id}`);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="content-section narrow">
      <div className="form-card">
        <p className="eyebrow">LIVE REPORT</p>
        <h1>Bagaimana kondisi tempat ini?</h1>
        <p className="muted">Laporan hanya dapat dikirim saat kamu punya check-in aktif.</p>

        <form onSubmit={submit} className="form">
          <Select label="Keramaian" value={form.crowdLevel} options={["SEPI", "SEDANG", "RAMAI"]} onChange={(v) => setForm({ ...form, crowdLevel: v })} />
          <Select label="Ketersediaan colokan" value={form.socketAvailable} options={["Y", "N"]} optionLabels={["Tersedia", "Tidak tersedia"]} onChange={(v) => setForm({ ...form, socketAvailable: v })} />
          <Select label="Kecepatan WiFi" value={form.wifiSpeed} options={["LAMBAT", "SEDANG", "CEPAT"]} onChange={(v) => setForm({ ...form, wifiSpeed: v })} />
          <label className="field">
            <span>Estimasi WiFi (Mbps)</span>
            <input type="number" min="0" step="0.01" value={form.wifiMbps} onChange={(e) => setForm({ ...form, wifiMbps: e.target.value })} required />
          </label>

          {error && <div className="form-error">{error}</div>}
          <button className="primary-button" disabled={loading}>{loading ? "Mengirim..." : "Kirim laporan"}</button>
        </form>
      </div>
    </main>
  );
}

function Select({ label, value, options, optionLabels = options, onChange }) {
  return <label className="field">
    <span>{label}</span>
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map((x, i) => <option key={x} value={x}>{optionLabels[i]}</option>)}
    </select>
  </label>;
}
