import { Routes, Route } from "react-router-dom"
import BookingPage from "./pages/BookingPage"
import Home from "./pages/Home"
import ServicesPage from "./pages/ServicesPage"
import ScrollToTop from "./components/ScrollToTop"
import AdminPage from "./pages/AdminPage"
import AdminLoginPage from "./pages/AdminLoginPage"

function App() {
 return (

  <>

    <ScrollToTop />
    <Routes>
      <Route path="/admin-login" element={<AdminLoginPage />}/>
      <Route path="/admin" element={<AdminPage />} />
      <Route path="/" element={<Home />} />
      <Route path="/booking" element={<BookingPage />} />
      <Route path="/services" element={<ServicesPage />} />
    </Routes>
  </>

)
}

export default App