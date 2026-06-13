import { FaArrowRight, FaCheck } from 'react-icons/fa'
import useReveal from '../hooks/useReveal'

export default function About() {
  const ref1 = useReveal()
  const ref2 = useReveal(0.15)
  const ref3 = useReveal()
  const ref4 = useReveal(0.15)

  return (
    <section id="about" className="py-20 bg-cream">
      <div className="max-w-6xl mx-auto px-6">
        {/* Row 1 */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div ref={ref1} className="reveal">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80"
                alt="Restaurant ambiance"
                className="rounded-2xl w-full object-cover h-80 md:h-96 shadow-xl"
              />
              <div className="absolute -bottom-5 -right-5 bg-brand text-white rounded-2xl px-5 py-4 shadow-lg">
                <p className="font-display font-bold text-2xl">15+</p>
                <p className="text-xs opacity-80">Years Experience</p>
              </div>
            </div>
          </div>
          <div ref={ref2} className="reveal">
            <span className="text-brand font-semibold text-sm tracking-widest uppercase">Our Story</span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-dark mt-3 mb-5 leading-snug">
              We pride ourselves on making real food from the best ingredients.
            </h2>
            <p className="text-dark/60 leading-relaxed mb-6">
              Every dish we prepare begins with a simple question: is this the best it can be? We
              partner with local farmers, source seasonal produce, and bake fresh every single morning.
            </p>
            <button className="btn-brand">
              Learn More <FaArrowRight />
            </button>
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div ref={ref3} className="order-2 md:order-1 reveal">
            <span className="text-brand font-semibold text-sm tracking-widest uppercase">Handcrafted</span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-dark mt-3 mb-5 leading-snug">
              We make everything by hand with the best possible ingredients
            </h2>
            <p className="text-dark/60 leading-relaxed mb-5">
              No shortcuts, no compromises. From our artisan breads to our slow-cooked sauces, every
              element is crafted with intention and care.
            </p>
            <ul className="space-y-2 mb-6">
              {[
                '100% fresh, locally sourced ingredients',
                'No preservatives or artificial flavours',
                'Prepared fresh every day by our chefs',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-dark/70">
                  <span className="w-5 h-5 bg-brand/15 text-brand rounded-full flex items-center justify-center text-xs">
                    <FaCheck />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <button className="btn-brand">
              Learn More <FaArrowRight />
            </button>
          </div>
          <div ref={ref4} className="order-1 md:order-2 reveal">
            <img
              src="https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=700&q=80"
              alt="Handcrafted food"
              className="rounded-2xl w-full object-cover h-80 md:h-96 shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
