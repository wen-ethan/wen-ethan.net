import { useRef, useState } from 'react'

export default function Carousel({ slides }) {
  const [current, setCurrent] = useState(0)
  const root = useRef(null)
  const total = slides.length

  // Hidden slides are display:none, but a video that was playing keeps
  // playing (and keeps its sound) after you move away from it, so pause
  // everything before switching.
  const go = (i) => {
    root.current?.querySelectorAll('video').forEach((v) => v.pause())
    setCurrent(i)
  }
  const prev = () => go((current - 1 + total) % total)
  const next = () => go((current + 1) % total)

  return (
    <div
      ref={root}
      className="project-carousel media-box"
      role="region"
      aria-roledescription="carousel"
      aria-label="Project pictures and videos"
    >
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`carousel-slide${i === current ? ' active' : ''}`}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${total}`}
        >
          {slide.type === 'video' ? (
            <video controls playsInline loop poster={slide.poster} aria-label={slide.alt}>
              <source src={slide.src} type={slide.mimeType || 'video/mp4'} />
            </video>
          ) : (
            <img src={slide.src} alt={slide.alt || ''} />
          )}
        </div>
      ))}

      <div className="carousel-indicators">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`indicator${i === current ? ' active' : ''}`}
            onClick={() => go(i)}
            aria-label={`Show slide ${i + 1} of ${total}`}
            aria-current={i === current ? 'true' : undefined}
          />
        ))}
      </div>

      <button type="button" className="carousel-prev" onClick={prev} aria-label="Previous slide">
        <span aria-hidden="true">←</span>
      </button>
      <button type="button" className="carousel-next" onClick={next} aria-label="Next slide">
        <span aria-hidden="true">→</span>
      </button>
    </div>
  )
}
