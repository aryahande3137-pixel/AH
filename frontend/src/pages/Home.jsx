 import { images } from '../data'

function Home({ openBooking }) {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">EXCEPTIONAL FOOD · UNFORGETTABLE EVENTS</p>
          <h1>Making Every <span>Celebration</span> Special.</h1>
          <p className="hero-description">
            From intimate gatherings to grand celebrations,
            we bring unforgettable flavours and elegant catering experiences.
          </p>
          <div className="hero-buttons">
            <button className="primary-btn"
              onClick={() => window.location.href = '/services'}>
              Explore Services →
            </button>
            <button className="outline-btn" onClick={() => openBooking()}>
              Book Your Event
            </button>
          </div>
          <div className="hero-note">
            ✦ Crafted with passion. Served with elegance.
          </div>
        </div>

        <div className="hero-image">
          <img src={images.hero} alt="Elegant celebration venue" />
          <div className="image-label">
            <span>ROYAL EXPERIENCE</span>
            <p>Every plate tells a story.</p>
          </div>
        </div>
      </section>

      <section className="features">
        <div><span>01</span><h3>Quality Food</h3><p>Fresh ingredients and delicious menus.</p></div>
        <div><span>02</span><h3>Expert Service</h3><p>Professional event catering support.</p></div>
        <div><span>03</span><h3>Special Moments</h3><p>Making your celebrations memorable.</p></div>
      </section>

      <section className="booking-banner">
        <p className="eyebrow">YOUR SPECIAL DAY STARTS HERE</p>
        <h2>Let's Make It Unforgettable.</h2>
        <button className="light-btn" onClick={() => openBooking()}>
          Get Started →
        </button>
      </section>
    </>
  )
}

export default Home