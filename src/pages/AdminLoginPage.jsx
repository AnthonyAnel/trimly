import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "../styles/adminlogin.css"

function AdminLoginPage(){

  // =========================
  // ESTADOS
  // =========================
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  // =========================
  // LOGIN
  // =========================
  const handleLogin = () => {

    // CREDENCIALES
    if(
      username === "admin" &&
      password === "1234"
    ){

      // GUARDAR SESION
      localStorage.setItem(
        "isAdmin",
        "true"
      )

      // REDIRIGIR
      navigate("/admin")

    }else{

      alert("Datos incorrectos")

    }

  }

  return(

    <div className="admin-login-page">

      <div className="login-card">

        <h1>
          Panel de citas
        </h1>

        <p>
          Inicia sesión para continuar
        </p>

        {/* USUARIO */}
        <input
          type="text"
          placeholder="Usuario"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        {/* BOTON */}
        <button onClick={handleLogin}>
          Entrar
        </button>

      </div>

    </div>

  )

}

export default AdminLoginPage