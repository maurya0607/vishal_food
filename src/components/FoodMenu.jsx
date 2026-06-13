import { useState, useEffect } from 'react'
import { FaClock, FaUser, FaExclamationTriangle, FaRedo, FaShoppingCart, FaCheck } from 'react-icons/fa'
import useReveal from '../hooks/useReveal'
import { useCart } from '../context/CartContext'

export default function FoodMenu() {
  const headerRef = useReveal()
  const [menuItems, setMenuItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { addToCart } = useCart()

  const fetchMenu = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/menu')
      if (!response.ok) throw new Error('Failed to fetch menu items.')
      const data = await response.json()
      setMenuItems(data)
    } catch (err) {
      setError('Could not load the menu. Please check your connection.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchMenu() }, [])

  return (
    <section id="explore-food" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={headerRef} className="text-center max-w-xl mx-auto mb-14 reveal">
          <span className="text-brand font-semibold text-sm tracking-widest uppercase">Menu Highlights</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-dark mt-3 mb-4">
            Explore Our Food
          </h2>
          <p className="text-dark/55">
            Handpicked favourites from our ever-evolving seasonal menu — made fresh, served hot.
          </p>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-cream/40 border border-dark/5 rounded-2xl overflow-hidden p-5 space-y-4 animate-pulse">
                <div className="h-48 bg-dark/10 rounded-xl w-full" />
                <div className="h-6 bg-dark/10 rounded w-3/4" />
                <div className="h-4 bg-dark/10 rounded w-1/2" />
                <div className="flex justify-between items-center pt-2">
                  <div className="h-6 bg-dark/10 rounded w-1/3" />
                  <div className="h-8 bg-dark/10 rounded-full w-28" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12 max-w-md mx-auto bg-cream/35 border border-brand/10 rounded-3xl p-6">
            <FaExclamationTriangle className="text-brand text-4xl mx-auto mb-4" />
            <h3 className="font-display font-bold text-xl text-dark mb-2">Oops! Something went wrong</h3>
            <p className="text-dark/65 text-sm mb-6">{error}</p>
            <button onClick={fetchMenu} className="btn-brand text-sm px-6 py-2.5">
              Try Again <FaRedo className="ml-1" />
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems.map((item, i) => (
              <FoodCard key={item._id || item.name} item={item} delay={i * 0.1} onAddToCart={addToCart} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function FoodCard({ item, delay, onAddToCart }) {
  const ref = useReveal(delay)
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    onAddToCart(item)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <div ref={ref} className="food-card reveal" style={{ transitionDelay: `${delay}s` }}>
      <div className="overflow-hidden">
        <img src={item.image} alt={item.name} />
      </div>
      <div className="p-5">
        <h4 className="font-display font-bold text-xl mb-1">{item.name}</h4>
        <p className="text-dark/45 text-sm mb-3 flex items-center gap-2">
          <FaClock className="inline mr-1" />
          {item.time}&nbsp;|&nbsp;<FaUser className="inline mr-1" />
          {item.serves}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-brand font-bold text-lg">
            {item.price}{' '}
            {item.oldPrice && <del className="text-dark/30 text-sm font-normal ml-1">{item.oldPrice}</del>}
          </span>
          <button
            onClick={handleAdd}
            className={`text-sm px-4 py-2 rounded-full font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              added
                ? 'bg-green-500 text-white scale-95'
                : 'btn-brand'
            }`}
          >
            {added ? <><FaCheck size={12} /> Added!</> : <><FaShoppingCart size={12} /> Add to Cart</>}
          </button>
        </div>
      </div>
    </div>
  )
}
