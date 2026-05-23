import { useNavigate } from "react-router-dom"
import {useEffect, useState, useRef} from "react"
import { supabase } from "../lib/supabase"
import "../styles/adminpage.css"

function AdminPage(){

const dateInputRef = useRef(null)
  // =========================
// CERRAR SESION
// =========================
const handleLogout = () => {
  localStorage.removeItem("isAdmin")
  navigate("/admin-login")

}

  // =========================
  // ESTADO RESERVAS
  // =========================
  const [bookings, setBookings] = useState([])
  const today =
    new Date()
      .toISOString()
      .split("T")[0]

const [selectedDate, setSelectedDate] =
  useState(today) 


  const navigate = useNavigate()

  // =========================
  // CARGAR RESERVAS
  // =========================
const fetchBookings = async () => {

  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .eq("booking_date", selectedDate)
    .order("booking_time", {
      ascending: true
    })

  if(error){
    console.log(error)
    return
  }

  setBookings(data)

}

  // =========================
  // ELIMINAR RESERVA
  // =========================
  const deleteBooking = async (id) => {

    const confirmDelete =
      window.confirm(
        "¿Eliminar esta reserva?"
      )

    if(!confirmDelete){
      return
    }

    const { error } = await supabase
      .from("bookings")
      .delete()
      .eq("id", id)

    if(error){
      console.log(error)
      alert("Error al eliminar")
      return
    }

    // RECARGAR RESERVAS
    fetchBookings()
  }

  // =========================
  // EJECUTAR AL CARGAR
  // =========================
useEffect(() => {

  const isAdmin =
    localStorage.getItem("isAdmin")

  if(isAdmin !== "true"){

    navigate("/admin-login")
    return

  }

  fetchBookings()

}, [selectedDate])

  // =========================
  // FORMATO 24H → 12H
  // =========================
  const formatTime = (time) => {

    const [hour, minute] = time.split(":")

    let hourNumber = parseInt(hour)

    const suffix =
      hourNumber >= 12 ? "PM" : "AM"

    hourNumber =
      hourNumber % 12 || 12

    return `${hourNumber}:${minute} ${suffix}`
  }

  return(

    <div className="admin-page">

      <h1 className="admin-title">
        Panel  de citas
      </h1>
      <div className="admin-topbar">
        <button
        className="refresh-btn"
        onClick={fetchBookings}
      >
        ↻
      </button>
       <input
          type="date"
          value={selectedDate}
          ref={dateInputRef}
          onChange={(e) =>
            setSelectedDate(e.target.value)
          }
          onClick={() =>
            dateInputRef.current.showPicker()
          }
          className="admin-date-input"
        />

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Cerrar sesión
        </button>

      </div>

      <div className="admin-bookings">

        {bookings.map((booking) => (

          <div
  key={booking.id}
  className="admin-card"
>

  <div className="admin-info">

    <h3>
      {booking.customer_name}
    </h3>

    <p>
      Fecha: {booking.booking_date}
    </p>

    <p>
      Hora: {formatTime(booking.booking_time)}
    </p>

  </div>

  <button
    className="delete-btn"
    onClick={() =>
      deleteBooking(booking.id)
    }
  >
    Eliminar
  </button>

</div>

        ))}

      </div>

    </div>

  )

}

export default AdminPage