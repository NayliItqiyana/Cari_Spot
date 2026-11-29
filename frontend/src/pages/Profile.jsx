import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../services/api.js";

export default function Profile() {
  const { user } = useAuth();
  const [points, setPoints] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.points(), api.pointHistory()])
      .then(([p, h]) => { setPoints(p); setHistory(h); })
      .catch((e) => setError(e.message));
  }, []);

  return (
    <main className="content-section narrow">
      <div className="profile-header">
        <div className="avatar">{user?.full_name?.slice(0, 1).toUpperCase()}</div>
        <div><p className="eyebrow">PROFILE</p><h1>{user?.full_name}</h1><p className="muted">{user?.email}</p></div>
      </div>

      {error && <div className="form-error">{error}</div>}

      <div className="points-card">
        <span>Total poin</span>
        <strong>{points?.points ?? "—"}</strong>
        <small>Poin dihitung oleh database melalui POINT_LOG dan trigger.</small>
      </div>

      <div className="form-card">
        <p className="eyebrow">POINT HISTORY</p>
        <h2>Riwayat poin</h2>
        {history.length === 0 ? <div className="empty-status">Belum ada riwayat poin.</div> : (
          <div className="history">
            {history.map((item) => (
              <div className="history-row" key={item.point_log_id}>
                <div><strong>+{item.points_change} poin</strong><span>{item.description}</span></div>
                <time>{new Date(item.created_at).toLocaleString("id-ID")}</time>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
