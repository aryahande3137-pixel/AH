 import { serviceItems } from '../data'

function Services({ openBooking }) {
  return (
    <section className="form-section">
      <p className="eyebrow">OUR SERVICES</p>
      <h2>Choose Your Occasion</h2>

      <div className="service-grid">
        {serviceItems.map((service) => (
          <div className="service-card image-service-card" key={service.type}>
            <img src={service.image} alt={service.title} />
            <div className="service-card-content">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <button onClick={() => openBooking(service.type)}>
                Book Now →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services