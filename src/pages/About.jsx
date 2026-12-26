import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Heart, Compass } from 'lucide-react'

function About() {
  return (
    <div className="about-page">

      <section className="page-hero">
        <span>GET TO KNOW US</span>
        <h1>About Ashara Guesthouse</h1>
        <p>A place to discover during your time in Hawassa.</p>
      </section>

      <section className="about-story section-padding">
       <div className="about-story-image">
  <img
    src="/images/gallery/photo_2026-12-25_16-51-28.jpg"
    alt="Garden walkway at Ashara Guesthouse"
  />
  <span>A glimpse of Ashara</span>
  </div>

        <div className="about-story-content">
          <span className="section-eyebrow">WELCOME TO ASHARA</span>
          <h2>A comfortable place to make your stay count.</h2>

          <p>
            Welcome to Ashara Guesthouse, located in Hawassa,
            Ethiopia. Whether you are visiting the city for work,
            travel, or personal reasons, we invite you to discover
            our accommodation and get in touch with our team.
          </p>

          <p>
            We believe finding the right place to stay should
            feel simple. Our website helps you explore the
            guesthouse, learn more about the available rooms,
            and contact us directly.
          </p>

          <Link to="/rooms" className="about-link">
            Explore Our Rooms <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="about-values">
        <div className="about-values-heading">
          <span className="section-eyebrow">THE ASHARA EXPERIENCE</span>
          <h2>Every stay starts with a welcome.</h2>
          <p>
            Explore Ashara Guesthouse and find the information
            you need before planning your visit.
          </p>
        </div>

        <div className="values-grid">
          <article className="value-card">
            <MapPin size={28} />
            <h3>A Hawassa Location</h3>
            <p>
              Discover our location and plan your visit to
              Hawassa, Ethiopia.
            </p>
          </article>

          <article className="value-card">
            <Heart size={28} />
            <h3>A Welcoming Experience</h3>
            <p>
              Get in touch with us to ask questions and learn
              more about your stay.
            </p>
          </article>

          <article className="value-card">
            <Compass size={28} />
            <h3>Easy to Explore</h3>
            <p>
              Browse accommodation information, photographs,
              and contact details in one place.
            </p>
          </article>
        </div>
      </section>

      <section className="about-cta">
        <span>PLANNING A VISIT?</span>
        <h2>We'd be happy to hear from you.</h2>
        <p>Contact Ashara Guesthouse to ask about your stay.</p>

        <Link to="/contact" className="button button-light">
          Get in Touch <ArrowRight size={17} />
        </Link>
      </section>

    </div>
  )
}

export default About