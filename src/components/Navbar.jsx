import "../styles/navbar.css"
import { Link } from "react-router-dom"
import { useState } from "react"

function Navbar({
  showButton = true,
  bookingMode = false
}) {

  // =========================
  // MENU HAMBURGUESA
  // =========================
  const [menuOpen, setMenuOpen] = useState(false)

  // =========================
  // VERIFICAR ADMIN
  // =========================
  const isAdmin =
    localStorage.getItem("isAdmin")

  return (

    <nav
      className={
        bookingMode
          ? "booking-navbar"
          : ""
      }
    >

      {/* =========================
              LOGO
      ========================= */}
      <Link
        to="/"
        className="logo-link"
      >
        <h2>TRIMLY</h2>
      </Link>

      {/* =========================
          MENU HAMBURGUESA
      ========================= */}
      <div
        className="menu-toggle"
        onClick={() =>
          setMenuOpen(!menuOpen)
        }
      >
        ☰
      </div>

      {/* =========================
              LINKS
      ========================= */}
      <ul
        className={`
          nav-links
          ${bookingMode ? "booking-links" : ""}
          ${menuOpen ? "active-menu" : ""}
        `}
      >

        <li>
          <Link to="/services">
            Servicios
          </Link>
        </li>

        <li>
          <Link to="/">
            Contacto
          </Link>
        </li>

        {/* =========================
            ADMIN MOBILE
        ========================= */}
        <li className="mobile-admin-item">

          <Link
            to={
              isAdmin === "true"
                ? "/admin"
                : "/admin-login"
            }
            onClick={() => setMenuOpen(false)}
          >
            {
              isAdmin === "true"
                ? "Panel Admin"
                : "Iniciar sesión"
            }
          </Link>

        </li>


      </ul>

      {/* =========================
            RIGHT ACTIONS
      ========================= */}
      <div className="nav-actions">

        {/* =========================
            ADMIN DESKTOP
        ========================= */}
        <Link
          to={
            isAdmin === "true"
              ? "/admin"
              : "/admin-login"
          }
          className="admin-nav-btn"
        >
          {
            isAdmin === "true"
              ? "Panel Admin"
              : "Iniciar sesión"
          }
        </Link>

        {/* =========================
            AGENDAR DESKTOP
        ========================= */}
        {showButton && (

          <Link to="/booking">

            <button>
              Agendar ahora
            </button>

          </Link>

        )}

      </div>

    </nav>

  )
}

export default Navbar