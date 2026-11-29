import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import CafeBackground from "./components/CafeBackground.jsx";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import PlaceDetail from "./pages/PlaceDetail.jsx";
import Report from "./pages/Report.jsx";
import Checkin from "./pages/Checkin.jsx";
import Profile from "./pages/Profile.jsx";

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="page-loading">Memuat...</div>;
  return user ? children : <Navigate to="/login" replace />;
}

function AppInner() {
  const location = useLocation();
  const hideNavbar = location.pathname === "/login" || location.pathname === "/register";

  return (
    <div className="app-shell">
      <CafeBackground />
      {!hideNavbar && <Navbar />}
      <div className="app-content">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Public: user boleh explore dan melihat detail tanpa login. */}
          <Route path="/" element={<Home />} />
          <Route path="/places/:id" element={<PlaceDetail />} />

          {/* Protected: aksi yang mengubah data wajib login. */}
          <Route path="/places/:id/report" element={<Protected><Report /></Protected>} />
          <Route path="/checkin" element={<Protected><Checkin /></Protected>} />
          <Route path="/profile" element={<Protected><Profile /></Protected>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  );
}
