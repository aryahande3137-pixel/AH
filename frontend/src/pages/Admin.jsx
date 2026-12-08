 import { useEffect, useState } from 'react'

function Admin({
  type,
  adminData,
  setAdminData,
  handleAdminLogin,
  message,
  handleAdminLogout,
  adminBookings = [],
  loadAdminBookings,
  handleUpdateBookingStatus
}) {
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    if (type === 'dashboard') {
      loadAdminBookings()
    }
  }, [type])

  if (type === 'login') {
    return (
      <section className="form-section">
        <p className="eyebrow">ROYAL CATERING</p>
        <h2>Admin Login</h2>

        <form onSubmit={handleAdminLogin}>
          <input
            type="email"
            placeholder="Admin Email"
            value={adminData.email}
            onChange={e =>
              setAdminData({ ...adminData, email: e.target.value })
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={adminData.password}
            onChange={e =>
              setAdminData({ ...adminData, password: e.target.value })
            }
            required
          />

          <button className="primary-btn">Login as Admin</button>
        </form>

        <p className="form-message">{message}</p>
      </section>
    )
  }

  if (type === 'dashboard') {
    const pending = adminBookings.filter(
      b => b.bookingStatus === 'Pending'
    ).length

    const approved = adminBookings.filter(
      b => b.bookingStatus === 'Approved'
    ).length

    const rejected = adminBookings.filter(
      b => b.bookingStatus === 'Rejected'
    ).length

    const filteredBookings = filter === 'All'
      ? adminBookings
      : adminBookings.filter(b => b.bookingStatus === filter)

    return (
      <section className="form-section admin-dashboard">
        <p className="eyebrow">ROYAL CATERING ADMIN</p>
        <h2>Admin Dashboard</h2>
        <p>Welcome, Administrator!</p>

        <div className="admin-stats">
          <div>
            <h3>{adminBookings.length}</h3>
            <p>Total Bookings</p>
          </div>

          <div>
            <h3>{pending}</h3>
            <p>Pending</p>
          </div>

          <div>
            <h3>{approved}</h3>
            <p>Approved</p>
          </div>

          <div>
            <h3>{rejected}</h3>
            <p>Rejected</p>
          </div>
        </div>

        <h3>Customer Bookings</h3>

        <div className="admin-filters">
          {['All', 'Pending', 'Approved', 'Rejected'].map(status => (
            <button
              key={status}
              type="button"
              className={filter === status ? 'primary-btn' : 'text-btn'}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="text-btn"
          onClick={loadAdminBookings}
        >
          Refresh Bookings
        </button>

        <p className="form-message">{message}</p>

        {filteredBookings.length === 0 ? (
          <p>No {filter === 'All' ? '' : filter.toLowerCase()} bookings found.</p>
        ) : (
          <div className="admin-booking-list">
            {filteredBookings.map(booking => (
              <div className="admin-booking-card" key={booking.id}>
                <h3>Booking #{booking.id}</h3>

                <p><strong>Customer Email:</strong> {booking.customerEmail}</p>
                <p><strong>Event:</strong> {booking.eventType}</p>
                <p><strong>Date:</strong> {booking.eventDate}</p>
                <p><strong>Time:</strong> {booking.eventTime}</p>
                <p><strong>Guests:</strong> {booking.numberOfGuests}</p>
                <p><strong>Location:</strong> {booking.eventLocation}</p>
                <p><strong>Food:</strong> {booking.foodPreference}</p>
                <p><strong>Status:</strong> {booking.bookingStatus}</p>

                {booking.bookingStatus === 'Pending' && (
                  <div>
                    <button
                      type="button"
                      className="primary-btn"
                      onClick={() =>
                        handleUpdateBookingStatus(booking.id, 'Approved')
                      }
                    >
                      Approve
                    </button>

                    <button
                      type="button"
                      className="text-btn"
                      onClick={() =>
                        handleUpdateBookingStatus(booking.id, 'Rejected')
                      }
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <button
          type="button"
          className="text-btn"
          onClick={handleAdminLogout}
        >
          Logout
        </button>
      </section>
    )
  }

  return null
}

export default Admin