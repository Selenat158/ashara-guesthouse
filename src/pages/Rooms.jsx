import { Link } from 'react-router-dom'
import { ArrowRight, BedDouble, CheckCircle } from 'lucide-react'

const rooms = [
  {
    id: 1,
    name: 'Classic Double Room',
    type: 'Garden View',
    description:
      'Explore this room and contact Ashara to confirm availability and details.',
    image: '/images/rooms/photo_2026-12-25_16-50-55.jpg',
  },
  {
    id: 2,
    name: 'Classic Room',
    type: 'Guest Accommodation',
    description:
      'Discover the accommodation and ask us about your preferred dates.',
    image: '/images/rooms/photo_2026-12-25_16-51-14.jpg',
  },
  {
    id: 3,
    name: 'Double Room',
    type: 'Accommodation',
    description:
      'Get in touch to learn more about the available room options.',
    image: '/images/rooms/photo_2026-12-25_16-51-22.jpg',
  },
]

function Rooms() {
  return (
    <div className="rooms-page">
      <section className="page-hero">
        <span>YOUR STAY AT ASHARA</span>
        <h1>Rooms & Accommodation</h1>
        <p>Find a welcoming space for your time in Hawassa.</p>
      </section>

      <section className="rooms-intro section-padding">
        <span className="section-eyebrow">EXPLORE YOUR OPTIONS</span>
        <h2>Discover a place to settle in.</h2>
        <p>
          Explore our accommodation and contact us to ask about
          available rooms, facilities, and rates.
        </p>
      </section>

      <section className="rooms-grid-section">
        <div className="rooms-grid">
          {rooms.map((room) => (
            <article className="room-card" key={room.id}>
              <div className="room-image">
                <img src={room.image} alt="Room at Ashara Guesthouse" />
              </div>

              <div className="room-card-content">
                <span className="room-type">{room.type}</span>
                <h3>{room.name}</h3>
                <p>{room.description}</p>

                <div className="room-features">
                  <span>
                    <BedDouble size={16} />
                    Room details pending
                  </span>
                  <span>
                    <CheckCircle size={16} />
                    Ask for availability
                  </span>
                </div>

                <Link to="/contact" className="room-link">
                  Enquire About This Room <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rooms-cta">
        <div>
          <span>NEED MORE INFORMATION?</span>
          <h2>Let's help you plan your stay.</h2>
          <p>
            Contact us directly to ask about available accommodation
            and rates.
          </p>
        </div>

        <Link to="/contact" className="button button-light">
          Contact Us <ArrowRight size={17} />
        </Link>
      </section>
    </div>
  )
}

export default Rooms