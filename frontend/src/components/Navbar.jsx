import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext.js";
import { ItLogo, MenuIcon, CloseIcon } from "./Icons.jsx";
import "./Navbar.css";

export default function Navbar() {
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // remember on which path the mobile menu was opened, so navigating closes it
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === location.pathname;
  const setOpen = (v) => setOpenOn((typeof v === "function" ? v(open) : v) ? location.pathname : null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const linkClass = ({ isActive }) => "nav__link" + (isActive ? " nav__link--active" : "");

  const links = (
    <>
      <NavLink to="/search" className={linkClass}>
        Search
      </NavLink>
      {isLoggedIn ? (
        <>
          <NavLink to="/profile" className={linkClass}>
            Profil
          </NavLink>
          <button type="button" className="nav__link nav__link--button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <>
          <NavLink to="/login" className={linkClass}>
            Login
          </NavLink>
          <NavLink to="/register" className={linkClass}>
            Register
          </NavLink>
        </>
      )}
    </>
  );

  return (
    <header className="nav">
      <Link to="/" className="nav__brand" aria-label="IT Vlogs – acasa">
        <span>Vlog</span>
        <ItLogo color="#fff" className="nav__logo" />
      </Link>

      <nav className="nav__links" aria-label="Navigare principala">
        {links}
      </nav>

      <button
        type="button"
        className="nav__burger"
        aria-label={open ? "Inchide meniul" : "Deschide meniul"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      <div className={"nav__overlay" + (open ? " is-open" : "")} onClick={() => setOpen(false)} aria-hidden />
      <nav id="mobile-menu" className={"nav__drawer" + (open ? " is-open" : "")} aria-label="Meniu mobil" inert={!open}>
        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
        {links}
      </nav>
    </header>
  );
}
