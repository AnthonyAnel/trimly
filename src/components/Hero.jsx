import "../styles/hero.css"
import { Link } from "react-router-dom"

function Hero() {
  return (
    <section className="hero">

      <div className="hero-text">

        <h1>
          Reserva tu cita
          en segundos
        </h1>

        <p>
          Sin llamadas.
          Sin esperas.
          Agenda rápido y fácil.
        </p>

          <Link to="/booking">
            <button>
            Agendar ahora
            </button>
          </Link>

      </div>

      <div className="hero-image">

        <img
          src="https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?q=80&w=1200&auto=format&fit=crop"
          alt="Barbería"
        />

      </div>

    </section>
  )
}

export default Hero