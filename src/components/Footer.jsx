import "../styles/footer.css"
import { Link } from "react-router-dom"

function Footer({ compact = false }) {

  return (

    <footer
      className={
        compact
          ? "footer compact-footer"
          : "footer"
      }
    >

      {/* =========================
            FOOTER LEFT
      ========================= */}
      <div className="footer-left">

        <Link to="/" className="footer-logo-link">
        
          <div className="footer-brand">
            <div className="footer-logo"></div>
            <div className="footer-line"></div>
            <h2>Trimly</h2>
          </div>
        </Link>
      </div>


      {/* =========================
            FOOTER CENTER
      ========================= */}
      {!compact && (

        <div className="footer-center">

          <button
            className="scroll-top-btn"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
          >
            ↑
          </button>
        </div>

      )}


      {/* =========================
            FOOTER RIGHT
      ========================= */}
      <div className="footer-right">

        <span>Instagram</span>
        <span>WhatsApp</span>
        <span>TikTok</span>

      </div>


      {/* =========================
            FOOTER BOTTOM
      ========================= */}
      <div className="footer-bottom">
        <p>
          © 2026 Trimly
        </p>
      </div>
    </footer>

  )
}

export default Footer