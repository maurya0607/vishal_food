import { useState, useEffect } from 'react'
import { FaTimes, FaSpinner, FaEye, FaEyeSlash } from 'react-icons/fa'

export default function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState(null)

  // Reset inputs when modal toggles open/close
  useEffect(() => {
    if (isOpen) {
      setName('')
      setEmail('')
      setPassword('')
      setShowPassword(false)
      setErrorMsg(null)
    }
  }, [isOpen, isLogin])

  if (!isOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg(null)

    // Validations
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return setErrorMsg('Please enter a valid email address.')
    }
    if (!password || password.length < 6) {
      return setErrorMsg('Password must be at least 6 characters long.')
    }
    if (!isLogin && !name.trim()) {
      return setErrorMsg('Name is required for signup.')
    }

    setLoading(true)
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/signup'
    const body = isLogin 
      ? { email: email.trim(), password }
      : { name: name.trim(), email: email.trim(), password }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await response.json()

      if (response.ok) {
        onAuthSuccess(data.user, data.token)
        onClose()
      } else {
        setErrorMsg(data.message || 'Authentication failed. Please try again.')
      }
    } catch (err) {
      console.error('Auth error:', err)
      setErrorMsg('Network error. Please check your connection.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-dark/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      ></div>

      {/* Modal Card */}
      <div className="relative bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl z-10 animate-fade-up border border-brand/5">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-dark/5 bg-cream">
          <h3 className="font-display font-bold text-xl text-dark">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h3>
          <button 
            onClick={onClose} 
            className="text-dark/40 hover:text-brand transition-colors p-1 rounded-full hover:bg-dark/5 cursor-pointer"
            aria-label="Close modal"
          >
            <FaTimes size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Tabs */}
          <div className="flex bg-dark/5 rounded-full p-1 mb-6 border border-dark/5">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 text-center py-2 text-sm font-semibold rounded-full transition-all cursor-pointer ${
                isLogin ? 'bg-white text-brand shadow-sm' : 'text-dark/60 hover:text-dark'
              }`}
            >
              Log In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 text-center py-2 text-sm font-semibold rounded-full transition-all cursor-pointer ${
                !isLogin ? 'bg-white text-brand shadow-sm' : 'text-dark/60 hover:text-dark'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name field (Signup only) */}
            {!isLogin && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-dark/60 mb-1" htmlFor="auth-name">
                  Full Name
                </label>
                <input
                  type="text"
                  id="auth-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-cream/30 border border-dark/10 rounded-2xl px-4 py-3 text-dark text-sm placeholder-dark/30 focus:border-brand focus:outline-none transition"
                  required
                />
              </div>
            )}

            {/* Email field */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-dark/60 mb-1" htmlFor="auth-email">
                Email Address
              </label>
              <input
                type="email"
                id="auth-email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-cream/30 border border-dark/10 rounded-2xl px-4 py-3 text-dark text-sm placeholder-dark/30 focus:border-brand focus:outline-none transition"
                required
              />
            </div>

            {/* Password field */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-dark/60 mb-1" htmlFor="auth-password">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="auth-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-cream/30 border border-dark/10 rounded-2xl pl-4 pr-11 py-3 text-dark text-sm placeholder-dark/30 focus:border-brand focus:outline-none transition"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-dark/40 hover:text-brand transition-colors cursor-pointer"
                >
                  {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                </button>
              </div>
            </div>

            {errorMsg && (
              <p className="text-red-500 text-sm font-semibold text-center bg-red-50 p-2.5 rounded-2xl border border-red-100">
                ⚠️ {errorMsg}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn-brand w-full justify-center py-3.5 text-base cursor-pointer mt-4"
            >
              {loading ? (
                <>
                  Processing... <FaSpinner className="animate-spin ml-2" />
                </>
              ) : isLogin ? (
                'Log In'
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          {/* Footer toggle */}
          <p className="text-center text-xs text-dark/50 mt-6">
            {isLogin ? "Don't have an account?" : 'Already have an account?'} &nbsp;
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-brand font-bold hover:underline cursor-pointer"
            >
              {isLogin ? 'Sign Up' : 'Log In'}
            </button>
          </p>
        </div>

      </div>
    </div>
  )
}
