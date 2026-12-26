import {
  Phone,
  MessageCircle,
  MapPin,
  Mail,
  ArrowUpRight,
} from 'lucide-react'

function Contact() {
  const phone = '+251985454400'

  return (
    <main>
      <section className="page-hero">
        <span>WE'RE HERE TO HELP</span>
        <h1>Get in Touch</h1>
        <p>Have a question or planning a stay? We'd love to hear from you.</p>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <span className="eyebrow">CONTACT ASHARA</span>
              <h2>Let's make your stay memorable.</h2>
              <p>
                Have questions about accommodation or your visit?
                Contact Ashara Guesthouse directly.
              </p>

              <div className="contact-method">
                <div className="contact-icon">
                  <Phone size={20} />
                </div>
                <div>
                  <h3>Call Us</h3>
                  <p>Speak with us directly.</p>
                  <a href="tel:+251985454400">
                    +251 98 545 4400
                  </a>
                </div>
              </div>

              <div className="contact-method">
                <div className="contact-icon">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <h3>WhatsApp</h3>
                  <p>Send us an enquiry about your stay.</p>
                  <a
                    href="https://wa.me/251985454400"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Message us on WhatsApp
                  </a>
                </div>
              </div>

              <div className="contact-method">
                <div className="contact-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <h3>Email</h3>
                  <p>Send us your questions by email.</p>
                  <a href="mailto:nteklewold@gmail.com">
                    nteklewold@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-method">
                <div className="contact-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3>Our Location</h3>
                  <p>S.O.S. Herman Gmeiner School Street</p>
                  <span>Hawassa, Ethiopia</span>
                </div>
              </div>
            </div>

            <div className="contact-card">
              <span className="eyebrow">PLAN YOUR VISIT</span>
              <h2>A peaceful stay awaits.</h2>
              <p>
                Get in touch with Ashara Guesthouse to ask about
                rooms, availability and your preferred dates.
              </p>

              <div className="contact-card-divider"></div>

              <div className="contact-card-detail">
                <MapPin size={19} />
                <span>Hawassa, Sidama Region, Ethiopia</span>
              </div>

              <div className="contact-card-detail">
                <Phone size={19} />
                <span>+251 98 545 4400</span>
              </div>

              <a
                href="https://wa.me/251985454400"
                target="_blank"
                rel="noreferrer"
                className="button"
                style={{
                  background: 'var(--color-olive)',
                  color: 'white',
                  marginTop: '20px',
                }}
              >
                Send an Enquiry <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding contact-location">
        <span className="eyebrow">FIND US</span>
        <h2>Visit Ashara Guesthouse</h2>
        <p>
          Find us on S.O.S. Herman Gmeiner School Street,
          Hawassa, Ethiopia.
        </p>

        <a
          href="https://www.google.com/maps/search/?api=1&query=Ashara+Guesthouse+3FJJ%2B786+Hawassa+Ethiopia"
          target="_blank"
          rel="noreferrer"
          className="btn"
        >
          Get Directions <ArrowUpRight size={18} />
        </a>
      </section>
    </main>
  )
}

export default Contact