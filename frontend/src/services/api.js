const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

async function request(path, options = {}) {
  const token = localStorage.getItem("cari_spot_token");

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers
  });

  const payload = await response.json().catch(() => ({
    success: false,
    message: "Response server tidak valid"
  }));

  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || "Request gagal");
  }

  return payload.data;
}

export const api = {
  register: (data) => request("/auth/register", { method: "POST", body: JSON.stringify(data) }),
  login: (data) => request("/auth/login", { method: "POST", body: JSON.stringify(data) }),
  me: () => request("/auth/me"),

  places: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== "") qs.set(key, value);
    });
    return request(`/places?${qs.toString()}`);
  },

  place: (id) => request(`/places/${id}`),
  placeStatus: (id) => request(`/places/${id}/status`),

  activeCheckin: () => request("/checkins/active"),
  checkin: (placeId) => request("/checkins", {
    method: "POST",
    body: JSON.stringify({ placeId })
  }),
  checkout: (checkinId) => request(`/checkins/${checkinId}/checkout`, {
    method: "POST"
  }),

  report: (placeId, data) => request(`/reports/places/${placeId}/reports`, {
    method: "POST",
    body: JSON.stringify(data)
  }),

  points: () => request("/points"),
  pointHistory: () => request("/points/history")
};
