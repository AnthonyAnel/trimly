import "../styles/services.css"
import { Link } from "react-router-dom"

function Services() {

  return (

    <section className="services">

      {/* =========================
              TITULO
      ========================= */}
      <h1>Servicios</h1>

      <p className="services-subtitle">
        Algunos de nuestros servicios más populares.
      </p>


      {/* =========================
            SERVICES PREVIEW
      ========================= */}
      <div className="services-preview">

        {/* CARD 1 */}
        <div className="service-card">
          <h2>Corte clásico</h2>
          <span>$9</span>
          <p>
            Corte limpio y profesional.
          </p>

        </div>


        {/* CARD 2 */}
        <div className="service-card">
          <h2>Corte + Barba</h2>
          <span>$12</span>
          <p>
            Corte premium con perfilado de barba.
          </p>
        </div>
      </div>


      {/* =========================
            BOTON
      ========================= */}
      <Link to="/services">
        <button className="services-btn">
          Ver todos los  servicios
        </button>
      </Link>
    </section>

  )
}

export default Services