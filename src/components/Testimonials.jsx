import { useState, useEffect, useCallback } from 'react'
import { FaStar, FaStarHalfAlt, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import useReveal from '../hooks/useReveal'

const testimonials = [
  {
    name: 'Jonathan Doe',
    role: 'UX Designer',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    text: '"The food here is genuinely outstanding. Every dish feels like it was made just for me — fresh, flavourful, and delivered fast."',
    stars: [1, 1, 1, 1, 1],
  },
  {
    name: 'Maccy Doe',
    role: 'Front End Developer',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    text: '"I\'ve tried dozens of restaurants and Foodies stands apart. The vegetarian options are incredibly creative and satisfying."',
    stars: [1, 1, 1, 1, 0.5],
  },
  {
    name: 'Harry Marthan',
    role: 'Python Developer',
    image: 'https://randomuser.me/api/portraits/men/67.jpg',
    text: '"Ordered the French Toast on a whim — now it\'s a weekly ritual. The quality and warmth of service keeps bringing me back."',
    stars: [1, 1, 1, 1, 1],
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const ref = useReveal()

  const next = useCallback(() => setCurrent((c) => (c + 1) % testimonials.length), [])
  const prev = useCallback(() => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length), [])

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  const t = testimonials[current]

  return (
    <section id="testimonial" className="py-20 bg-cream">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <span className="text-brand font-semibold text-sm tracking-widest uppercase">Reviews</span>
        <h2 className="font-display font-bold text-3xl md:text-4xl text-dark mt-3 mb-12">
          What Our Customers Say
        </h2>

        <div ref={ref} className="relative min-h-[220px] reveal">
          <div key={current} className="animate-fade-up">
            <img
              src={t.image}
              alt={t.name}
              className="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-4 border-brand/20"
            />
            <p className="text-dark/70 text-lg italic leading-relaxed mb-4">{t.text}</p>
            <h5 className="font-display font-bold text-dark">
              {t.name} <span className="text-brand/60 font-normal text-sm">— {t.role}</span>
            </h5>
            <div className="flex justify-center gap-1 mt-2 text-brand">
              {t.stars.map((s, i) =>
                s === 1 ? (
                  <FaStar key={i} className="text-sm" />
                ) : (
                  <FaStarHalfAlt key={i} className="text-sm" />
                )
              )}
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                i === current ? 'bg-brand' : 'bg-brand/30'
              }`}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>

        {/* Arrows */}
        <div className="flex justify-center gap-4 mt-5">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border-2 border-brand/30 text-brand hover:bg-brand hover:text-white transition-all cursor-pointer"
          >
            <FaChevronLeft className="text-sm mx-auto" />
          </button>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border-2 border-brand/30 text-brand hover:bg-brand hover:text-white transition-all cursor-pointer"
          >
            <FaChevronRight className="text-sm mx-auto" />
          </button>
        </div>
      </div>
    </section>
  )
}
