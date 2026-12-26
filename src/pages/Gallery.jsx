
import { useEffect, useState } from 'react'
import '../styles/Gallery.css'

const photos = [
  {
    src: '/images/gallery/photo_2026-12-25_16-50-55.jpg',
    title: 'Guest Room',
    category: 'Rooms',
  },
  {
    src: '/images/gallery/photo_2026-12-25_16-51-14.jpg',
    title: 'Comfortable Bedroom',
    category: 'Rooms',
  },
  {
    src: '/images/gallery/photo_2026-12-25_16-51-28.jpg',
    title: 'Garden at Dusk',
    category: 'Outdoors',
  },
  {
    src: '/images/gallery/photo_2026-12-25_16-51-35.jpg',
    title: 'Evening Ambience',
    category: 'Outdoors',
  },
  {
    src: '/images/gallery/photo_2026-12-25_16-51-42.jpg',
    title: 'Green Garden',
    category: 'Outdoors',
  },
  {
    src: '/images/gallery/photo_2026-12-25_16-51-48.jpg',
    title: 'Garden Walkway',
    category: 'Outdoors',
  },
  {
    src: '/images/gallery/photo_2026-12-25_16-51-54.jpg',
    title: 'Guest Bathroom',
    category: 'Rooms',
  },
]

function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedIndex, setSelectedIndex] = useState(null)

  const categories = ['All', 'Rooms', 'Outdoors']

  const filteredPhotos =
    activeCategory === 'All'
      ? photos
      : photos.filter((photo) => photo.category === activeCategory)

  const selectedPhoto =
    selectedIndex !== null ? filteredPhotos[selectedIndex] : null
    useEffect(() => {
  if (selectedIndex === null) return

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      setSelectedIndex((current) =>
        (current + 1) % filteredPhotos.length
      )
    }

    if (event.key === 'ArrowLeft') {
      setSelectedIndex((current) =>
        (current - 1 + filteredPhotos.length) % filteredPhotos.length
      )
    }

    if (event.key === 'Escape') {
      setSelectedIndex(null)
    }
  }

  window.addEventListener('keydown', handleKeyDown)

  return () => {
    window.removeEventListener('keydown', handleKeyDown)
  }
}, [selectedIndex, filteredPhotos.length])

  const showNext = () => {
    setSelectedIndex((current) =>
      (current + 1) % filteredPhotos.length
    )
  }

  const showPrevious = () => {
    setSelectedIndex((current) =>
      (current - 1 + filteredPhotos.length) % filteredPhotos.length
    )
  }

  return (
    <main className="gallery-page">
      <section className="gallery-intro">
        <span className="gallery-eyebrow">A GLIMPSE OF ASHARA</span>
        <h1>Moments at Ashara</h1>
        <p>
          Explore our rooms, peaceful surroundings, and welcoming spaces.
          Discover the little details that make your stay special.
        </p>
      </section>

      <section className="gallery-content">
        <div className="gallery-heading">
          <div>
            <span className="gallery-small-label">EXPLORE OUR SPACES</span>
            <h2>Photo Gallery</h2>
          </div>

          <span className="gallery-count">
            {filteredPhotos.length} Photos
          </span>
        </div>

        <div className="gallery-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`gallery-filter ${
                activeCategory === category ? 'active' : ''
              }`}
              onClick={() => {
                setActiveCategory(category)
                setSelectedIndex(null)
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredPhotos.map((photo, index) => (
            <button
              className="gallery-card"
              key={photo.src}
              onClick={() => setSelectedIndex(index)}
              aria-label={`View ${photo.title}`}
            >
              <img src={photo.src} alt={photo.title} loading="lazy" />

              <div className="gallery-card-overlay">
                <span>{photo.category}</span>
                <h3>{photo.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      {selectedPhoto && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            className="gallery-close"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close image"
          >
            &times;
          </button>

          <button
            className="gallery-nav gallery-prev"
            onClick={(event) => {
              event.stopPropagation()
              showPrevious()
            }}
            aria-label="Previous image"
          >
            &#10094;
          </button>

          <img
            className="gallery-lightbox-image"
            src={selectedPhoto.src}
            alt={selectedPhoto.title}
            onClick={(event) => event.stopPropagation()}
          />

          <button
            className="gallery-nav gallery-next"
            onClick={(event) => {
              event.stopPropagation()
              showNext()
            }}
            aria-label="Next image"
          >
            &#10095;
          </button>

          <div className="gallery-lightbox-caption">
            <p>{selectedPhoto.title}</p>
            <span>
              {selectedIndex + 1} / {filteredPhotos.length}
            </span>
          </div>
        </div>
      )}
    </main>
  )
}

export default Gallery
