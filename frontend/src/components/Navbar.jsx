import { Link, useNavigate } from 'react-router-dom'

function Navbar({ loggedInEmail }) {
  const navigate = useNavigate()

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon">R</span>
        <div>
          <h2>ROYAL</h2>
          <p>CATERING SERVICES</p>
        </div>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="nav-buttons">
        {loggedInEmail ? (
          <button className="register-btn" onClick={() => navigate('/dashboard')}>
            Dashboard
          </button>
        ) : (
          <>
            <button className="login-btn" onClick={() => navigate('/login')}>
              Login
            </button>
            <button className="register-btn" onClick={() => navigate('/register')}>
              Register
            </button>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar