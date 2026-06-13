import { FaQuoteLeft, FaArrowRight } from 'react-icons/fa'
import useReveal from '../hooks/useReveal'

export default function Story() {
  const ref = useReveal()

  return (
    <section id="story">
      <div className="story-section py-28 text-center relative">
        <div ref={ref} className="relative z-10 max-w-2xl mx-auto px-6 reveal">
          <FaQuoteLeft className="text-brand/50 text-5xl mb-6 mx-auto" />
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white leading-snug mb-5">
            "When a man's stomach is full, it makes no difference whether he is rich or poor."
          </h2>
          <p className="text-white/70 mb-8">
            Good food is the foundation of genuine happiness. Come share a meal with us.
          </p>
          <button className="btn-brand">
            Read Our Story <FaArrowRight />
          </button>
        </div>
      </div>
    </section>
  )
}
