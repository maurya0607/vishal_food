import { useState } from 'react'
import { FaPaperPlane } from 'react-icons/fa'
import useReveal from '../hooks/useReveal'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState(null)
  const ref = useReveal()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setMsg({ text: '⚠️ Please enter a valid email address.', error: true })
      return
    }
    
    setMsg(null)
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: trimmed }),
      })
      const data = await response.json()
      
      if (response.ok) {
        setMsg({ text: `🎉 ${data.message}`, error: false })
        setEmail('')
      } else {
        setMsg({ text: `⚠️ ${data.message || 'Subscription failed.'}`, error: true })
      }
    } catch (error) {
      console.error('Newsletter submit error:', error)
      setMsg({ text: '⚠️ Network error. Please check your connection.', error: true })
    }
  }

  return (
    <section id="newsletter" className="py-20 bg-cream">
      <div ref={ref} className="max-w-2xl mx-auto px-6 text-center reveal">
        <span className="text-brand font-semibold text-sm tracking-widest uppercase">Special Offer</span>
        <h2 className="font-display font-bold text-3xl md:text-4xl text-dark mt-3 mb-3">
          Subscribe & get <span className="text-brand">25% off</span> your first order!
        </h2>
        <p className="text-dark/55 mb-8">
          Join our newsletter for exclusive deals, new recipes, and seasonal menus.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="newsletter-input flex-1 bg-white border border-dark/10 rounded-full px-5 py-3 text-dark placeholder-dark/35 text-sm focus:border-brand transition"
          />
          <button type="submit" className="btn-brand px-7 py-3 text-sm flex-shrink-0">
            Subscribe <FaPaperPlane />
          </button>
        </form>
        {msg && (
          <p className={`mt-4 font-semibold text-sm ${msg.error ? 'text-red-500' : 'text-green-600'}`}>
            {msg.text}
          </p>
        )}
      </div>
    </section>
  )
}
