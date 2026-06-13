import { FaShoppingBasket, FaAngleRight } from 'react-icons/fa'

export default function Hero({ user, onOpenAuth }) {
  const handleOrderClick = (e) => {
    if (!user) {
      e.preventDefault()
      onOpenAuth()
    }
  }

  return (
    <section id="home" className="hero-bg flex items-center pt-24 pb-16 min-h-screen">
      <div className="hero-blob"></div>
      <div className="hero-blob-left"></div>
      <div className="hero-img-wrap">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80"
          alt="Delicious food spread"
          className="animate-float"
        />
      </div>
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="max-w-lg">
          <span className="inline-block text-brand font-semibold text-sm tracking-widest uppercase mb-4 animate-slide-in">
            Fresh Daily · Made with Love
          </span>
          <h1
            className="font-display font-black text-5xl md:text-6xl leading-tight text-transparent bg-clip-text text-gradient mb-5 animate-fade-up"
            style={{ animationDelay: '0.1s' }}
          >
            Good food choices are good investments
          </h1>
          <p
            className="text-dark/60 text-lg leading-relaxed mb-8 animate-fade-up"
            style={{ animationDelay: '0.25s' }}
          >
            We source the finest ingredients and craft every dish by hand — because you deserve food
            that truly nourishes body and soul.
          </p>
          <div className="flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <a 
              href="#explore-food" 
              onClick={handleOrderClick}
              className="btn-brand text-base px-7 py-3 cursor-pointer"
            >
              Order Now <FaShoppingBasket />
            </a>
            {user ? (
              <a href="#about" className="btn-outline text-base px-7 py-3 cursor-pointer">
                Our Story <FaAngleRight />
              </a>
            ) : (
              <button 
                onClick={onOpenAuth} 
                className="btn-outline text-base px-7 py-3 cursor-pointer"
              >
                Get Started <FaAngleRight />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
