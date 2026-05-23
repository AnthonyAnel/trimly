import Navbar from "../components/Navbar"
import "../styles/bookingpage.css"
import { useState, useRef, useEffect } from "react"
import Footer from "../components/Footer"
import { supabase } from "../lib/supabase"

function BookingPage(){

  // =========================
  // ESTADOS
  // =========================
  const [selectedTime, setSelectedTime] = useState("")
  const [bookingConfirmed, setBookingConfirmed] = useState(false)
  const [confirmedBooking, setConfirmedBooking] = useState(null)

  const [name, setName] = useState("")
  const [date, setDate] = useState("")

  const [bookedTimes, setBookedTimes] = useState([])

  // =========================
  // REFERENCIA CALENDARIO
  // =========================
  const dateInputRef = useRef(null)

  // =========================
  // FECHA ACTUAL
  // =========================
  const today = new Date().toISOString().split("T")[0]

  // =========================
  // HORA ACTUAL
  // =========================
  const currentHour =
    new Date().getHours()

  // =========================
  // HORARIOS DISPONIBLES
  // =========================
  const times = [
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
  ]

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

  // =========================
  // BLOQUEAR HORAS PASADAS
  // =========================
  const isPastTime = (time) => {

    // SI NO ES HOY
    if(date !== today){
      return false
    }

    const [hour] = time.split(":")

    const bookingHour =
      parseInt(hour)

    return bookingHour < currentHour
  }

  // =========================
  // CARGAR RESERVAS
  // =========================
  const fetchBookings = async (selectedDate) => {

    const { data, error } = await supabase
      .from("bookings")
      .select("*")

    if(error){
      console.log(error)
      return
    }

    // FILTRAR FECHAS
    const formattedBookings = data
      .filter((booking) => {

        const bookingDate =
          new Date(booking.booking_date)
            .toISOString()
            .split("T")[0]

        return bookingDate === selectedDate
      })

      .map((booking) => ({

          date:
            new Date(booking.booking_date)
              .toISOString()
              .split("T")[0],

          time:
            booking.booking_time
              .toString()
              .trim(),

        }))

    setBookedTimes(formattedBookings)
  }

  // =========================
  // ACTUALIZAR RESERVAS
  // =========================
  useEffect(() => {

    if(date){
      fetchBookings(date)
    }

    // REFRESH AUTOMATICO
    const interval = setInterval(() => {

      if(date){
        fetchBookings(date)
      }

    }, 2000)

    return () => clearInterval(interval)

  }, [date])

  // =========================
  // RESERVAR CITA
  // =========================
  const handleBooking = async () => {

    // VALIDAR CAMPOS
    if(!name || !date || !selectedTime){
      alert("Completa todos los campos")
      return
    }

    // =========================
    // VERIFICAR DUPLICADO
    // =========================
    const { data: existingBooking } = await supabase
      .from("bookings")
      .select("*")
      .eq("booking_date", date)
      .eq("booking_time", selectedTime)

    if(existingBooking.length > 0){
      alert("Esta hora ya está reservada")
      return
    }

    // =========================
    // GUARDAR RESERVA
    // =========================
    const { error } = await supabase
      .from("bookings")
      .insert([
        {
          customer_name: name,
          booking_date: date,
          booking_time: selectedTime,
        }
      ])

    if(error){
      console.log(error)
      alert("Error al guardar")
      return
    }

    // RECARGAR RESERVAS
    await fetchBookings(date)

    // CONFIRMACION
    setConfirmedBooking({
      name: name,
      date: date,
      time: selectedTime
    })

    setBookingConfirmed(true)
  }

  // =========================
  // NUEVA RESERVA
  // =========================
  const resetBooking = () => {

    setName("")
    setDate("")
    setSelectedTime("")

    setBookingConfirmed(false)
    setConfirmedBooking(null)
  }

  return(
    <>

      {/* =========================
              NAVBAR
      ========================= */}
      <Navbar
        showButton={false}
        bookingMode={true}
      />

      {/* =========================
              HERO
      ========================= */}
      <section className="booking-hero">

        <h1>Reserva tu cita</h1>

        <p>
          Elige tu fecha y hora en segundos.
        </p>

      </section>

      {/* =========================
            CONTENEDOR
      ========================= */}
      <section className="booking-container">

        <div className="booking-card">

          {!bookingConfirmed ? (

            <>

              <h2>Reserva tu cita</h2>

              {/* =========================
                    NOMBRE
              ========================= */}
              <div className="form-group">

                <label>Nombre</label>

                <input
                  type="text"
                  placeholder="Escribe tu nombre"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

              </div>

              {/* =========================
                    FECHA
              ========================= */}
              <div className="form-group">

                <label>Fecha</label>

                <input
                  type="date"
                  min={today}
                  ref={dateInputRef}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  onClick={() => dateInputRef.current.showPicker()}
                />

              </div>

              {/* =========================
                    HORARIOS
              ========================= */}
              <div className="form-group">

                <label>Hora</label>

                <div className="time-grid">

                  {times.map((time) => (

                    <button
                      key={time}

                      className={
                        bookedTimes.some(
                          (booking) =>
                            booking.date === date &&
                            booking.time.trim() === time.trim()
                        )
                        ||
                        isPastTime(time)
                          ? "booked-time"
                          : selectedTime === time
                          ? "active-time"
                          : ""
                      }

                      onClick={() => setSelectedTime(time)}

                      disabled={
                        bookedTimes.some(
                          (booking) =>
                            booking.date === date &&
                            booking.time.trim() === time.trim()
                        )
                        ||
                        isPastTime(time)
                      }
                    >
                      {formatTime(time)}
                    </button>

                  ))}

                </div>

              </div>

              {/* =========================
                    BOTON RESERVAR
              ========================= */}
              <button
                className="reserve-btn"
                onClick={handleBooking}
              >
                Reservar mi cita
              </button>

            </>

          ) : (

            <div className="premium-confirmation">

              <h2>✅ Reserva confirmada</h2>

              <p>
                Tu cita fue reservada correctamente.
              </p>

              {/* =========================
                    DETALLES
              ========================= */}
              <div className="confirmation-details">

                <div className="confirmation-item">
                  <span>Nombre</span>
                  <strong>{confirmedBooking.name}</strong>
                </div>

                <div className="confirmation-item">
                  <span>Fecha</span>
                  <strong>{confirmedBooking.date}</strong>
                </div>

                <div className="confirmation-item">
                  <span>Hora</span>
                  <strong>{formatTime(confirmedBooking.time)}</strong>
                </div>

              </div>

              {/* =========================
                    NUEVA RESERVA
              ========================= */}
              <button
                className="new-booking-btn"
                onClick={resetBooking}
              >
                Nueva reserva
              </button>

            </div>

          )}

        </div>

      </section>

      <Footer compact />

    </>
  )
}

export default BookingPage