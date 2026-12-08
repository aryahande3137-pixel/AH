function CustomerPages({
  type, message, loggedInEmail, bookings,
  formData, loginData, bookingData,
  handleChange, handleRegister, handleLogin,
  handleBookingChange, handleBooking,
  openBooking, loadBookings, handleLogout,
  setLoginData, goTo
}) {
  if (type === 'register') return (
    <section className="form-section">
      <p className="eyebrow">JOIN ROYAL CATERING</p>
      <h2>Create Your Account</h2>
      <form onSubmit={handleRegister}>
        {['fullName', 'mobileNumber', 'email', 'password'].map(name => (
          <input key={name} name={name}
            type={name === 'email' ? 'email' : name === 'password' ? 'password' : 'text'}
            placeholder={name} value={formData[name]}
            onChange={handleChange} required />
        ))}
        <button className="primary-btn">Register Now</button>
      </form>
      <p className="form-message">{message}</p>
      <button className="text-btn" onClick={() => goTo('/login')}>Login Here</button>
    </section>
  )

  if (type === 'login') return (
    <section className="form-section">
      <p className="eyebrow">WELCOME BACK</p>
      <h2>Customer Login</h2>
      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email Address"
          value={loginData.email}
          onChange={e => setLoginData({...loginData, email: e.target.value})}
          required />
        <input type="password" placeholder="Password"
          value={loginData.password}
          onChange={e => setLoginData({...loginData, password: e.target.value})}
          required />
        <button className="primary-btn">Login</button>
      </form>
      <p className="form-message">{message}</p>
      <button className="text-btn" onClick={() => goTo('/register')}>Create Account</button>
    </section>
  )

  if (type === 'dashboard') return (
    <section className="form-section">
      <p className="eyebrow">ROYAL CUSTOMER</p>
      <h2>Welcome to Royal Catering!</h2>
      <p>Logged in as: {loggedInEmail}</p>
      <button className="primary-btn" onClick={() => openBooking()}>Book an Event</button>
      <button className="outline-btn" onClick={loadBookings}>My Bookings</button>
      <button className="text-btn" onClick={handleLogout}>Logout</button>
      <p className="form-message">{message}</p>
    </section>
  )

  if (type === 'booking') return (
    <section className="form-section">
      <p className="eyebrow">MAKE YOUR OCCASION SPECIAL</p>
      <h2>Book Your Event</h2>
      <form onSubmit={handleBooking}>
        <select name="eventType" value={bookingData.eventType}
          onChange={handleBookingChange} required>
          <option value="">Select Event Type</option>
          {['Wedding', 'Birthday Party', 'Corporate Event', 'Engagement', 'Other'].map(x => <option key={x}>{x}</option>)}
        </select>
        <label>Event Date</label>
        <input type="date" name="eventDate" min={new Date().toISOString().split('T')[0]}
          value={bookingData.eventDate} onChange={handleBookingChange} required />
        <label>Event Time</label>
        <input type="time" name="eventTime" value={bookingData.eventTime}
          onChange={handleBookingChange} required />
        <input type="number" name="numberOfGuests" placeholder="Number of Guests"
          min="1" value={bookingData.numberOfGuests} onChange={handleBookingChange} required />
        <input name="eventLocation" placeholder="Event Location"
          value={bookingData.eventLocation} onChange={handleBookingChange} required />
        <select name="foodPreference" value={bookingData.foodPreference}
          onChange={handleBookingChange} required>
          <option value="">Select Food Preference</option>
          {['Vegetarian', 'Non-Vegetarian', 'Both'].map(x => <option key={x}>{x}</option>)}
        </select>
        <button className="primary-btn">Submit Booking</button>
      </form>
      <p className="form-message">{message}</p>
      <button className="text-btn" onClick={() => goTo('/dashboard')}>Back to Dashboard</button>
    </section>
  )

  if (type === 'bookings') return (
    <section className="form-section">
      <p className="eyebrow">YOUR ACCOUNT</p>
      <h2>My Bookings</h2>
      {bookings.length === 0 ? <p>You have no bookings yet.</p> :
        <div className="service-grid">
          {bookings.map(b => (
            <div className="service-card" key={b.id}>
              <h3>{b.eventType}</h3>
              <p>Booking ID: {b.id}</p>
              <p>Date: {b.eventDate}</p>
              <p>Time: {b.eventTime}</p>
              <p>Guests: {b.numberOfGuests}</p>
              <p>Location: {b.eventLocation}</p>
              <p>Food: {b.foodPreference}</p>
              <p>Status: {b.bookingStatus}</p>
            </div>
          ))}
        </div>
      }
      <button className="primary-btn" onClick={() => openBooking()}>Book Another Event</button>
      <button className="outline-btn" onClick={() => goTo('/dashboard')}>Back to Dashboard</button>
      <p className="form-message">{message}</p>
    </section>
  )

  return null
}

export default CustomerPages