import { Link, useNavigate } from "react-router-dom";
import { LogIn, LogOut, MapPin, UserCircle, UserPlus } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span className="brand-mark"><MapPin size={18} /></span>
        Cari Spot
      </Link>

      <nav className="nav-links">
        <Link to="/">Explore</Link>

        {user ? (
          <>
            <Link to="/checkin">Check-in</Link>
            <Link to="/profile"><UserCircle size={17} /> {user.full_name}</Link>
            <button className="ghost-button" onClick={() => { logout(); navigate("/", { replace: true }); }}>
              <LogOut size={17} /> Keluar
            </button>
          </>
        ) : (
          <>
            <Link className="nav-login" to="/login"><LogIn size={16} /> Masuk</Link>
            <Link className="nav-cta" to="/register"><UserPlus size={16} /> Daftar</Link>
          </>
        )}
      </nav>
    </header>
  );
}
