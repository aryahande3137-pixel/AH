 import { useState } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import './App.css'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Services from './pages/Services'
import Gallery from './pages/Gallery'
import About from './pages/About'
import Contact from './pages/Contact'
import CustomerPages from './pages/CustomerPages'
import Admin from './pages/Admin'

function App() {
  const navigate = useNavigate()

  const [message, setMessage] = useState('')
  const [loggedInEmail, setLoggedInEmail] = useState('')
  const [adminLoggedIn, setAdminLoggedIn] = useState(false)
  const [bookings, setBookings] = useState([])
  const [adminBookings, setAdminBookings] = useState([])

  const [formData, setFormData] = useState({
    fullName: '', mobileNumber: '', email: '', password: ''
  })

  const [loginData, setLoginData] = useState({
    email: '', password: ''
  })

  const [adminData, setAdminData] = useState({
    email: '', password: ''
  })

  const [bookingData, setBookingData] = useState({
    eventType: '', eventDate: '', eventTime: '',
    numberOfGuests: '', eventLocation: '', foodPreference: ''
  })

  const goTo = (path) => {
    setMessage('')
    navigate(path)
  }

  const openBooking = (eventType = '') => {
    if (!loggedInEmail) {
      setMessage('Please login first to book your event.')
      navigate('/login')
      return
    }

    setBookingData(prev => ({ ...prev, eventType }))
    goTo('/booking')
  }

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleRegister = async e => {
    e.preventDefault()
    setMessage('Creating your account...')

    try {
      const response = await fetch('http://localhost:8080/api/customers/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (!response.ok) throw new Error()

      setMessage('Registration Successful! Please Login.')
      setFormData({ fullName: '', mobileNumber: '', email: '', password: '' })
    } catch {
      setMessage('Registration Failed! Please try again.')
    }
  }

  const handleLogin = async e => {
    e.preventDefault()
    setMessage('Logging in...')

    try {
      const response = await fetch('http://localhost:8080/api/customers/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData)
      })

      if (!response.ok) throw new Error()

      setLoggedInEmail(loginData.email)
      setMessage('')
      navigate('/dashboard')
    } catch {
      setMessage('Login Failed! Check your email and password.')
    }
  }

  const handleBookingChange = e => {
    setBookingData({ ...bookingData, [e.target.name]: e.target.value })
  }

  const handleBooking = async e => {
    e.preventDefault()
    setMessage('Submitting your booking...')

    const booking = {
      ...bookingData,
      customerEmail: loggedInEmail,
      numberOfGuests: Number(bookingData.numberOfGuests)
    }

    try {
      const response = await fetch('http://localhost:8080/api/bookings/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(booking)
      })

      if (!response.ok) throw new Error()

      setMessage('Your event booking has been submitted successfully!')
      setBookingData({
        eventType: '', eventDate: '', eventTime: '',
        numberOfGuests: '', eventLocation: '', foodPreference: ''
      })
      navigate('/dashboard')
    } catch {
      setMessage('Booking Failed! Please check your details and try again.')
    }
  }

  const loadBookings = async () => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/bookings/${encodeURIComponent(loggedInEmail)}`
      )

      if (!response.ok) throw new Error()

      setBookings(await response.json())
      setMessage('')
      navigate('/my-bookings')
    } catch {
      setMessage('Unable to load bookings. Please try again.')
    }
  }

  const handleLogout = () => {
    setLoggedInEmail('')
    setLoginData({ email: '', password: '' })
    setMessage('')
    navigate('/')
  }

  const handleAdminLogin = async e => {
    e.preventDefault()
    setMessage('Admin login in progress...')

    try {
      const response = await fetch('http://localhost:8080/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(adminData)
      })

      if (!response.ok) throw new Error()

      setAdminLoggedIn(true)
      setMessage('')
      navigate('/admin/dashboard')
    } catch {
      setMessage('Admin Login Failed! Check your email and password.')
    }
  }

  // Load all customer bookings for Admin
  const loadAdminBookings = async () => {
    try {
      const response = await fetch(
        'http://localhost:8080/api/bookings/admin/all'
      )

      if (!response.ok) throw new Error()

      const data = await response.json()
      setAdminBookings(data)
      setMessage('')
    } catch {
      setMessage('Unable to load customer bookings.')
    }
  }

  // Approve or Reject booking
  const handleUpdateBookingStatus = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/bookings/admin/status/${id}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status })
        }
      )

      if (!response.ok) throw new Error()

      const updatedBooking = await response.json()

      setAdminBookings(prev =>
        prev.map(booking =>
          booking.id === id ? updatedBooking : booking
        )
      )

      setMessage(`Booking ${status} successfully!`)
    } catch {
      setMessage('Unable to update booking status.')
    }
  }

  const handleAdminLogout = () => {
    setAdminLoggedIn(false)
    setAdminData({ email: '', password: '' })
    setAdminBookings([])
    setMessage('')
    navigate('/admin/login')
  }

  const customerProps = {
    message, loggedInEmail, bookings, formData, loginData,
    bookingData, handleChange, handleRegister, handleLogin,
    handleBookingChange, handleBooking, openBooking,
    loadBookings, handleLogout, setLoginData, goTo
  }

  return (
    <div className="app">
      <Navbar loggedInEmail={loggedInEmail} />

      <Routes>
        <Route path="/" element={<Home openBooking={openBooking} />} />
        <Route path="/services" element={<Services openBooking={openBooking} />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/login" element={<CustomerPages type="login" {...customerProps} />} />
        <Route path="/register" element={<CustomerPages type="register" {...customerProps} />} />

        <Route path="/dashboard" element={
          loggedInEmail
            ? <CustomerPages type="dashboard" {...customerProps} />
            : <Navigate to="/login" replace />
        } />

        <Route path="/booking" element={
          loggedInEmail
            ? <CustomerPages type="booking" {...customerProps} />
            : <Navigate to="/login" replace />
        } />

        <Route path="/my-bookings" element={
          loggedInEmail
            ? <CustomerPages type="bookings" {...customerProps} />
            : <Navigate to="/login" replace />
        } />

        <Route path="/admin/login" element={
          <Admin
            type="login"
            adminData={adminData}
            setAdminData={setAdminData}
            handleAdminLogin={handleAdminLogin}
            message={message}
          />
        } />

        <Route path="/admin/dashboard" element={
          adminLoggedIn
            ? <Admin
                type="dashboard"
                adminBookings={adminBookings}
                loadAdminBookings={loadAdminBookings}
                handleUpdateBookingStatus={handleUpdateBookingStatus}
                handleAdminLogout={handleAdminLogout}
                message={message}
              />
            : <Navigate to="/admin/login" replace />
        } />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App