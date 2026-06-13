import { useState } from 'react'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Counter from './components/Counter'
import About from './components/About'
import Story from './components/Story'
import FoodMenu from './components/FoodMenu'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import OrdersList from './components/OrdersList'
import Banner from './components/Banner'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import AuthModal from './components/AuthModal'
import CartDrawer from './components/CartDrawer'
import CartCheckoutModal from './components/CartCheckoutModal'

export default function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')) } catch { return null }
  })
  const [token, setToken] = useState(() => localStorage.getItem('token') || null)
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  const handleAuthSuccess = (userData, userToken) => {
    setUser(userData)
    setToken(userToken)
    localStorage.setItem('user', JSON.stringify(userData))
    localStorage.setItem('token', userToken)
  }

  const handleLogout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  return (
    <CartProvider>
      <Navbar user={user} onLogout={handleLogout} onOpenAuth={() => setIsAuthOpen(true)} />

      <Hero user={user} onOpenAuth={() => setIsAuthOpen(true)} />

      {user ? (
        <>
          <Counter />
          <About />
          <Story />
          <FoodMenu />
          <Testimonials />
          <FAQ />
          <OrdersList token={token} />
          <Banner />
          <Newsletter />
        </>
      ) : (
        <div className="bg-cream py-16 text-center px-6 border-t border-brand/5">
          <div className="max-w-md mx-auto">
            <h3 className="font-display font-bold text-2xl text-dark mb-3">Join the Foodies Community</h3>
            <p className="text-dark/55 mb-6 text-sm">
              Discover local fresh flavors, seasonal recipes, and swift delivery.
              Create a free account or log in to browse our menu and order.
            </p>
            <button onClick={() => setIsAuthOpen(true)} className="btn-brand text-sm px-6 py-2.5 cursor-pointer">
              Sign Up / Log In
            </button>
          </div>
        </div>
      )}

      <Footer onOpenAuth={() => setIsAuthOpen(true)} />
      <BackToTop />

      {/* Modals */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} onAuthSuccess={handleAuthSuccess} />

      {/* Cart Drawer + Checkout (only if logged in) */}
      {user && (
        <>
          <CartDrawer onCheckout={() => setIsCheckoutOpen(true)} />
          <CartCheckoutModal
            isOpen={isCheckoutOpen}
            onClose={() => setIsCheckoutOpen(false)}
            token={token}
          />
        </>
      )}
    </CartProvider>
  )
}
