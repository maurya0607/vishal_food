import { useState, useEffect } from 'react'
import {
  FaShoppingBag, FaClock, FaPhoneAlt, FaMapMarkerAlt, FaRedo,
  FaSpinner, FaUtensils, FaMotorcycle, FaHome, FaAngleDown, FaAngleUp,
  FaCheck, FaExclamationTriangle, FaStar
} from 'react-icons/fa'
import useReveal from '../hooks/useReveal'

const trackingSteps = [
  { status: 'Pending', label: 'Order Placed', desc: 'Order received & confirmed', Icon: FaShoppingBag },
  { status: 'Preparing', label: 'In Kitchen', desc: 'Chefs are cooking fresh', Icon: FaUtensils },
  { status: 'Out for Delivery', label: 'On The Way', desc: 'Rider is heading to you', Icon: FaMotorcycle },
  { status: 'Delivered', label: 'Delivered', desc: 'Food arrived at your door', Icon: FaHome },
]

export default function OrdersList({ token }) {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [trackingOrderId, setTrackingOrderId] = useState(null)
  const [simulatingId, setSimulatingId] = useState(null)
  const ref = useReveal()

  const fetchOrders = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/orders/my-orders', { headers: { Authorization: `Bearer ${token}` } })
      if (!res.ok) throw new Error('Fetch failed')
      setOrders(await res.json())
    } catch {
      setError('Could not load your orders. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { if (token) fetchOrders() }, [token])

  const formatDate = (d) =>
    new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })

  const getStatusStyle = (s) => ({
    Preparing: 'bg-blue-100 text-blue-800 border-blue-200',
    'Out for Delivery': 'bg-indigo-100 text-indigo-800 border-indigo-200',
    Delivered: 'bg-green-100 text-green-800 border-green-200',
    Cancelled: 'bg-red-100 text-red-800 border-red-200',
  }[s] || 'bg-amber-100 text-amber-800 border-amber-200')

  const handleSimulate = async (order) => {
    const idx = trackingSteps.findIndex((s) => s.status === order.status)
    if (idx < 0 || idx >= trackingSteps.length - 1) return
    const nextStatus = trackingSteps[idx + 1].status
    setSimulatingId(order._id)
    try {
      const res = await fetch(`/api/orders/${order._id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status: nextStatus }),
      })
      if (res.ok) {
        setOrders((prev) =>
          prev.map((o) =>
            o._id === order._id
              ? { ...o, status: nextStatus, paymentStatus: nextStatus === 'Delivered' && o.paymentMethod === 'Cash on Delivery' ? 'Paid' : o.paymentStatus }
              : o
          )
        )
      }
    } catch { /* silent */ }
    finally { setSimulatingId(null) }
  }

  const handleFeedbackSubmitted = (orderId, rating, feedbackText) => {
    setOrders((prev) => prev.map((o) => o._id === orderId ? { ...o, rating, feedbackText } : o))
  }

  return (
    <section id="my-orders" className="py-20 bg-cream">
      <div className="max-w-4xl mx-auto px-6">
        <div ref={ref} className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12 reveal">
          <div>
            <span className="text-brand font-semibold text-sm tracking-widest uppercase">Order History</span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-dark mt-2">My Orders & Live Tracking</h2>
          </div>
          <button onClick={fetchOrders} disabled={loading} className="btn-outline text-sm py-2.5 px-5 flex items-center gap-2 cursor-pointer disabled:opacity-50">
            Refresh <FaRedo className={loading ? 'animate-spin' : ''} />
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-16"><FaSpinner size={32} className="animate-spin text-brand" /></div>
        ) : error ? (
          <div className="text-center py-12 bg-white rounded-3xl border border-brand/10 p-6">
            <p className="text-red-500 font-semibold mb-4">⚠️ {error}</p>
            <button onClick={fetchOrders} className="btn-brand text-sm px-6 py-2.5">Retry</button>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-brand/5 p-8 shadow-sm">
            <div className="w-16 h-16 bg-brand/10 text-brand rounded-full flex items-center justify-center mx-auto mb-4">
              <FaShoppingBag size={24} />
            </div>
            <h3 className="font-display font-bold text-xl text-dark mb-2">No orders yet</h3>
            <p className="text-dark/55 mb-6 max-w-sm mx-auto">Head over to the menu, add items to your cart and place your first order!</p>
            <a href="#explore-food" className="btn-brand text-sm px-6 py-3">Explore Menu</a>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const isOpen = trackingOrderId === order._id
              const idx = trackingSteps.findIndex((s) => s.status === order.status)

              return (
                <div key={order._id} className="bg-white rounded-3xl p-6 shadow-sm border border-brand/5 hover:border-brand/20 transition-all flex flex-col gap-5">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
                    <div className="flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-display font-bold text-xl text-dark">
                          {order.items?.length > 1 ? `${order.items.length} items` : order.items?.[0]?.itemName || 'Order'}
                        </span>
                        <span className={`text-xs font-bold px-3 py-1 rounded-full border ${getStatusStyle(order.status)}`}>
                          {order.status}
                        </span>
                      </div>
                      <div className="text-xs text-dark/45 flex items-center gap-1.5 font-medium">
                        <FaClock /> {formatDate(order.createdAt)}
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-xs text-dark/45 font-medium">{order.items?.length} item{order.items?.length !== 1 ? 's' : ''}</span>
                      <span className="font-display font-black text-2xl text-brand">${order.totalAmount?.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Items list */}
                  {order.items && order.items.length > 0 && (
                    <div className="bg-cream/50 rounded-2xl p-3 border border-dark/5 space-y-1.5">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex justify-between text-sm text-dark/75">
                          <span className="truncate max-w-[230px]">{item.itemName} × {item.quantity}</span>
                          <span className="font-bold text-dark">${item.subtotal?.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="h-px bg-dark/5" />

                  {/* Delivery + Payment */}
                  <div className="grid sm:grid-cols-3 gap-4 text-sm text-dark/75">
                    <div className="flex items-start gap-2">
                      <FaMapMarkerAlt className="text-brand mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="block font-semibold text-[10px] uppercase tracking-wider text-dark/45 mb-0.5">Address</span>
                        <span>{order.address}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <FaPhoneAlt className="text-brand mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="block font-semibold text-[10px] uppercase tracking-wider text-dark/45 mb-0.5">Phone</span>
                        <span>{order.phone}</span>
                      </div>
                    </div>
                    <div>
                      <span className="block font-semibold text-[10px] uppercase tracking-wider text-dark/45 mb-0.5">Payment</span>
                      <div className="text-dark font-medium text-xs">{order.paymentMethod}</div>
                      <div className="text-xs mt-0.5">
                        <strong className={order.paymentStatus === 'Paid' ? 'text-green-600' : 'text-amber-500'}>
                          {order.paymentStatus}
                        </strong>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3 items-center justify-between border-t border-dark/5 pt-4">
                    <button
                      onClick={() => setTrackingOrderId(isOpen ? null : order._id)}
                      className="text-brand font-bold text-sm flex items-center gap-1 hover:underline cursor-pointer"
                    >
                      {isOpen ? <>Hide Status <FaAngleUp /></> : <>Track Live Status <FaAngleDown /></>}
                    </button>
                    {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
                      <button
                        onClick={() => handleSimulate(order)}
                        disabled={simulatingId === order._id}
                        className="btn-outline text-xs py-1.5 px-3 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                      >
                        {simulatingId === order._id ? <>Simulating... <FaSpinner className="animate-spin" /></> : <>Simulate Next Stage →</>}
                      </button>
                    )}
                  </div>

                  {/* Feedback Form for Delivered Orders */}
                  {order.status === 'Delivered' && (
                    <FeedbackForm order={order} token={token} onSubmitted={handleFeedbackSubmitted} />
                  )}

                  {/* Tracking Stepper */}
                  {isOpen && (
                    <div className="bg-cream/40 rounded-2xl p-6 border border-brand/5 animate-fade-up">
                      {order.status === 'Cancelled' ? (
                        <div className="flex items-center gap-3 text-red-600 bg-red-50 p-4 rounded-xl border border-red-100">
                          <FaExclamationTriangle size={22} />
                          <div>
                            <h4 className="font-bold text-sm">Order Cancelled</h4>
                            <p className="text-xs text-red-500/80">This order cannot be tracked further.</p>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="mb-5 flex justify-between items-center">
                            <span className="text-[10px] uppercase font-bold text-dark/45 tracking-widest">Live Delivery Status</span>
                            <span className="text-xs bg-brand/10 text-brand font-bold px-2 py-0.5 rounded-full animate-pulse">{order.status}</span>
                          </div>
                          <div className="grid grid-cols-4 gap-2 relative">
                            <div className="absolute top-[22px] left-8 right-8 h-1 bg-dark/5 z-0 rounded-full hidden sm:block">
                              <div
                                className="h-full bg-brand rounded-full transition-all duration-700"
                                style={{ width: `${(idx / (trackingSteps.length - 1)) * 100}%` }}
                              />
                            </div>
                            {trackingSteps.map((step, i) => {
                              const completed = i < idx
                              const active = i === idx
                              return (
                                <div key={step.status} className="flex flex-col items-center text-center z-10">
                                  <div className={`w-11 h-11 rounded-full flex items-center justify-center border-2 transition-all duration-300 shadow-sm ${
                                    completed ? 'bg-brand border-brand text-white'
                                      : active ? 'bg-white border-brand text-brand ring-4 ring-brand/15 animate-bounce'
                                      : 'bg-white border-dark/10 text-dark/30'
                                  }`}>
                                    {completed ? <FaCheck size={14} /> : <step.Icon size={15} />}
                                  </div>
                                  <h5 className={`font-bold text-xs mt-3 mb-1 ${active ? 'text-brand' : completed ? 'text-dark' : 'text-dark/40'}`}>
                                    {step.label}
                                  </h5>
                                  <p className="text-[10px] text-dark/45 leading-tight max-w-[80px] hidden md:block">{step.desc}</p>
                                </div>
                              )
                            })}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

function FeedbackForm({ order, token, onSubmitted }) {
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [text, setText] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (order.rating) {
    return (
      <div className="mt-2 p-4 bg-brand/5 rounded-2xl border border-brand/10">
        <h5 className="font-bold text-sm text-dark mb-2">Your Feedback</h5>
        <div className="flex text-brand text-sm mb-2 gap-1">
          {[1, 2, 3, 4, 5].map(star => (
            <span key={star} className={star <= order.rating ? 'text-brand' : 'text-brand/30'}><FaStar /></span>
          ))}
        </div>
        {order.feedbackText && <p className="text-xs text-dark/70 italic">"{order.feedbackText}"</p>}
      </div>
    )
  }

  const handleSubmit = async () => {
    if (!rating) return
    setSubmitting(true)
    try {
      const res = await fetch(`/api/orders/${order._id}/feedback`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ rating, feedbackText: text })
      })
      if (res.ok) {
        onSubmitted(order._id, rating, text)
      }
    } catch {} finally { setSubmitting(false) }
  }

  return (
    <div className="mt-2 p-4 bg-cream/50 rounded-2xl border border-dark/5">
      <h5 className="font-bold text-sm text-dark mb-3">How was your food?</h5>
      <div className="flex gap-2 text-xl text-dark/20 mb-4 cursor-pointer">
        {[1, 2, 3, 4, 5].map(star => (
          <span 
            key={star} 
            className={(hoverRating || rating) >= star ? 'text-brand transition-colors' : 'transition-colors'}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            onClick={() => setRating(star)}
          >
            <FaStar />
          </span>
        ))}
      </div>
      <textarea 
        value={text} 
        onChange={e => setText(e.target.value)} 
        placeholder="Any comments? (optional)"
        className="w-full text-sm p-3 rounded-xl border border-dark/10 bg-white resize-none outline-none focus:border-brand mb-3"
        rows="2"
      />
      <button 
        disabled={!rating || submitting} 
        onClick={handleSubmit}
        className="btn-brand text-xs px-5 py-2 disabled:opacity-50"
      >
        {submitting ? 'Submitting...' : 'Submit Feedback'}
      </button>
    </div>
  )
}
