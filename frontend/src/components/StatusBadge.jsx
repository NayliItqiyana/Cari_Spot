export function CrowdBadge({ value }) {
  const cls = value === "SEPI" ? "green" : value === "RAMAI" ? "red" : "yellow";
  return <span className={`badge ${cls}`}>{value || "BELUM ADA DATA"}</span>;
}

export function SocketBadge({ value }) {
  return <span className={`badge ${value === "Y" ? "green" : "red"}`}>
    {value === "Y" ? "Colokan tersedia" : value === "N" ? "Colokan terbatas" : "Belum ada data"}
  </span>;
}

export function WifiBadge({ value, mbps }) {
  return <span className="badge blue">{value || "Belum ada data"}{mbps != null ? ` · ${mbps} Mbps` : ""}</span>;
}
