import { useEffect, useState } from "react";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { api } from "../services/api.js";
import PlaceCard from "../components/PlaceCard.jsx";

export default function Home() {
  const [places, setPlaces] = useState([]);
  const [search, setSearch] = useState("");
  const [available, setAvailable] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      setPlaces(await api.places({ search, available: available ? "true" : undefined }));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(load, 250);
    return () => clearTimeout(timer);
  }, [search, available]);

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={15} /> LIVE CONDITION</div>
          <h1>Cari tempat yang pas,<br /><span>sebelum berangkat.</span></h1>
          <p>
            Cek kondisi warkop dan kafe di sekitar kampus berdasarkan laporan
            pengunjung yang sedang berada di lokasi.
          </p>

          <div className="search-box">
            <Search size={19} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama tempat atau alamat..."
            />
          </div>

          <label className="filter-check">
            <input type="checkbox" checked={available} onChange={(e) => setAvailable(e.target.checked)} />
            <span>Hanya tampilkan tempat sepi + ada colokan</span>
          </label>
        </div>

        <div className="hero-card">
          <div className="live-dot">LIVE</div>
          <div className="hero-stat">30 <small>menit</small></div>
          <p>Masa berlaku laporan</p>
          <div className="divider" />
          <div className="hero-stat">2+ <small>orang</small></div>
          <p>Minimal pelapor berbeda</p>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPLORE</p>
            <h2>Tempat di sekitar kamu</h2>
          </div>
          <span className="muted"><SlidersHorizontal size={16} /> Status diperbarui berkala</span>
        </div>

        {loading && <div className="state-card">Memuat data tempat...</div>}
        {error && <div className="state-card error">{error}</div>}

        {!loading && !error && places.length === 0 && (
          <div className="state-card">Tidak ada tempat yang cocok dengan filter.</div>
        )}

        <div className="place-grid">
          {places.map((place) => <PlaceCard key={place.place_id} place={place} />)}
        </div>
      </section>
    </main>
  );
}
