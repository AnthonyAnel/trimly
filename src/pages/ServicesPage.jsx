import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import "../styles/servicespage.css"
import { Link } from "react-router-dom"

function ServicesPage(){

  return(

        <>
        
        <Navbar />
        <section className="services-page">

  {/* =========================
          HERO
  ========================= */}
  <div className="services-hero">

    <h1>Servicios</h1>

    <p>
      Elige el servicio perfecto para tu próximo look.
    </p>

  </div>


  {/* =========================
        SERVICES GRID
  ========================= */}
  <div className="services-grid">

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


    {/* CARD 3 */}
    <div className="service-card">
      <h2>Diseño</h2>
      <span>+$2</span>
      <p>
        Diseños personalizados y líneas definidas.
      </p>
    </div>


    {/* CARD 4 */}
    <div className="service-card">
      <h2>Mechas</h2>
      <span>+$5</span>
      <p>
        Cambio de estilo con acabado moderno.
      </p>
    </div>
  </div>


  {/* =========================
          CTA
========================= */}
<div className="services-cta">
  <h2>
    ¿Listo para tu próximo corte?
  </h2>
  <p>
    Reserva tu cita en segundos.
  </p>

  <Link to="/booking">
    <button>
      Agendar ahora
    </button>
  </Link>
</div>


</section>
        <Footer />
        </>

  )

}

export default ServicesPage