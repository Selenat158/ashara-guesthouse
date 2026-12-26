import { Link } from 'react-router-dom'
import { MapPin, Phone, ArrowUpRight } from 'lucide-react'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              ASHARA
            </Link>

            <p className="footer-tagline">
              A welcoming place to stay and experience Hawassa.
            </p>
          </div>

          <div className="footer-column">
            <h3>Explore</h3>
            <Link to="/">Home</Link>
            <Link to="/rooms">Our Rooms</Link>
            <Link to="/about">About Us</Link>
            <Link to="/gallery">Gallery</Link>
          </div>

          <div className="footer-column">
            <h3>Get in Touch</h3>

            <a href="tel:+251985454400">
              <Phone size={15} />
              +251 98 545 4400
            </a>

            <p>
              <MapPin size={15} />
              Hawassa, Ethiopia
            </p>

            <Link to="/contact">
              Contact Us <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Ashara Guesthouse. All rights reserved.</p>
          <p>Hawassa, Ethiopia</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer