 import { foodItems } from '../data'

function Gallery() {
  return (
    <section className="gallery-section">
      <div className="section-heading">
        <p className="eyebrow">A TASTE OF ROYALTY</p>
        <h2>Our Food Gallery</h2>
        <p>Beautiful food. Beautifully presented.</p>
      </div>

      <div className="gallery-grid">
        {foodItems.map((item) => (
          <div className="gallery-item" key={item.title}>
            <img src={item.image} alt={item.title} />
            <div className="gallery-caption">
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Gallery