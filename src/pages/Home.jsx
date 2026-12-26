import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  BedDouble,
  Heart,
} from 'lucide-react'

function Home() {
  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="hero-label">
            WELCOME TO ASHARA GUESTHOUSE
          </span>

          <h1>
            A place to pause.
            <br />
            A place to feel at home.
          </h1>

          <p>
            Discover a welcoming stay in the heart of Hawassa,
            Ethiopia.
          </p>

          <div className="hero-actions">
            <Link to="/rooms" className="button button-light">
              Explore Our Rooms <ArrowRight size={17} />
            </Link>

            <Link to="/contact" className="hero-text-link">
              Get in Touch <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className="hero-location">
          <MapPin size={15} />
          HAWASSA, ETHIOPIA
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section section-padding">
        <div className="intro-label">
          <span></span>
          A WARM WELCOME
        </div>

        <div className="intro-content">
          <h2>
            Your stay in Hawassa
            <br />
            starts with a warm welcome.
          </h2>

          <div className="intro-description">
            <p>
              Welcome to Ashara Guesthouse, a place to settle in,
              slow down, and enjoy your time in Hawassa.
            </p>

            <p>
              Whether you are visiting the city for a short stay
              or a longer visit, we invite you to discover our
              accommodation and get in touch with us.
            </p>

            <Link to="/about" className="text-link">
              Discover Ashara <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="highlights-section">
        <div className="highlights-container">
          <div className="highlight-item">
            <MapPin size={25} />
            <h3>Hawassa Location</h3>
            <p>Find us in Hawassa, Ethiopia.</p>
          </div>

          <div className="highlight-item">
            <BedDouble size={25} />
            <h3>Accommodation</h3>
            <p>Explore our available rooms.</p>
          </div>

          <div className="highlight-item">
            <Heart size={25} />
            <h3>Warm Welcome</h3>
            <p>We look forward to hearing from you.</p>
          </div>
        </div>
      </section>

      {/* ROOM PREVIEW */}
      <section className="rooms-preview section-padding">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">YOUR STAY</span>
            <h2>Find your space to unwind.</h2>
          </div>

          <Link to="/rooms" className="text-link">
            View All Rooms <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="room-preview-placeholder">
          <div className="placeholder-content">
            <span>ASHARA GUESTHOUSE</span>
            <h3>Rooms & Accommodation</h3>
            <p>
              Room photos and details will be added after
              confirmation from the guesthouse.
            </p>
            <Link to="/rooms" className="text-link">
              Explore Accommodation <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="home-cta">
        <span>PLAN YOUR VISIT</span>
        <h2>We'd love to welcome you.</h2>
        <p>
          Have a question or planning a stay? Get in touch
          with Ashara Guesthouse.
        </p>
        <Link to="/contact" className="button button-light">
          Contact Us <ArrowRight size={17} />
        </Link>
      </section>

    </div>
  )
}

export default Home