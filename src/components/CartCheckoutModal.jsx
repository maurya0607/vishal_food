import { useState, useEffect } from 'react'
import {
  FaTimes, FaCheckCircle, FaSpinner, FaQrcode, FaCreditCard,
  FaMoneyBillWave, FaArrowLeft, FaShieldAlt,
} from 'react-icons/fa'
import { useCart } from '../context/CartContext'

export default function CartCheckoutModal({ isOpen, onClose, token }) {
  const { cartItems, cartTotal, clearCart } = useCart()

  const [step, setStep] = useState(1) // 1: Delivery, 2: Payment, 3: Processing, 4: Success
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery')
  const [upiId, setUpiId] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCvv, setCardCvv] = useState('')
  const [processingText, setProcessingText] = useState('')
  const [errorMsg, setErrorMsg] = useState(null)
  const [placedOrder, setPlacedOrder] = useState(null)

  useEffect(() => {
    if (isOpen) {
      setStep(1)
      setName('')
      setPhone('')
      setAddress('')
      setPaymentMethod('Cash on Delivery')
      setUpiId('')
      setCardNumber('')
      setCardExpiry('')
      setCardCvv('')
      setErrorMsg(null)
      setPlacedOrder(null)
    }
  }, [isOpen])

  if (!isOpen) return null

  // Step 1 → 2
  const handleDeliveryNext = (e) => {
    e.preventDefault()
    setErrorMsg(null)
    if (!name.trim()) return setErrorMsg('Name is required.')
    if (!phone.trim() || phone.trim().length < 10) return setErrorMsg('Please enter a valid 10-digit phone number.')
    if (!address.trim()) return setErrorMsg('Delivery address is required.')
    setStep(2)
  }

  // Step 2 → processing → success
  const handleConfirmPayment = async (e) => {
    e.preventDefault()
    setErrorMsg(null)

    if (paymentMethod === 'UPI (Google Pay / PhonePe)' && (!upiId.trim() || !upiId.includes('@'))) {
      return setErrorMsg('Please enter a valid UPI ID (e.g., name@upi).')
    }
    if (paymentMethod === 'Card Payment') {
      if (cardNumber.replace(/\s/g, '').length < 16) return setErrorMsg('Please enter a valid 16-digit card number.')
      if (!cardExpiry.includes('/')) return setErrorMsg('Expiry date should be MM/YY format.')
      if (cardCvv.length < 3) return setErrorMsg('CVV must be 3 or 4 digits.')
    }

    setStep(3)

    // Simulated gateway messages
    const messages = [
      'Connecting to secured payment gateway...',
      paymentMethod !== 'Cash on Delivery' ? 'Authorizing transaction with your bank...' : 'Verifying cash on delivery request...',
      'Payment confirmed! Placing your order...',
    ]
    for (const msg of messages) {
      setProcessingText(msg)
      await new Promise((r) => setTimeout(r, 900))
    }

    // Build items payload
    const items = cartItems.map((item) => ({
      itemName: item.name,
      image: item.image,
      price: item.price,
      quantity: item.quantity,
      subtotal: parseFloat((parseFloat(String(item.price).replace(/[^0-9.]/g, '')) * item.quantity).toFixed(2)),
    }))

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          address: address.trim(),
          items,
          paymentMethod,
          paymentStatus: paymentMethod === 'Cash on Delivery' ? 'Pending' : 'Paid',
        }),
      })
      const data = await res.json()
      if (res.ok) {
        setPlacedOrder(data.order)
        clearCart()
        setStep(4)
      } else {
        setStep(2)
        setErrorMsg(data.message || 'Order placement failed. Please try again.')
      }
    } catch {
      setStep(2)
      setErrorMsg('Network error. Please check your connection.')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-dark/60 backdrop-blur-sm" onClick={step !== 3 ? onClose : undefined} />
      <div className="relative bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl z-10 animate-fade-up border border-brand/5 max-h-[95vh] flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-dark/5 bg-cream flex-shrink-0">
          <div className="flex items-center gap-2">
            {step === 2 && (
              <button type="button" onClick={() => setStep(1)} className="text-dark/60 hover:text-brand p-1.5 rounded-full hover:bg-dark/5 cursor-pointer">
                <FaArrowLeft size={14} />
              </button>
            )}
            <h3 className="font-display font-bold text-xl text-dark">
              {step === 1 && 'Delivery Details'}
              {step === 2 && 'Select Payment'}
              {step === 3 && 'Processing Order'}
              {step === 4 && 'Order Confirmed!'}
            </h3>
          </div>
          {step !== 3 && (
            <button onClick={onClose} className="text-dark/40 hover:text-brand p-1 rounded-full hover:bg-dark/5 cursor-pointer">
              <FaTimes size={18} />
            </button>
          )}
        </div>

        {/* Step Indicator */}
        {step < 4 && (
          <div className="flex items-center gap-0 px-6 py-3 border-b border-dark/5 bg-cream/40 flex-shrink-0">
            {['Details', 'Payment', 'Processing'].map((label, idx) => (
              <div key={label} className="flex items-center flex-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  step > idx + 1 ? 'bg-brand text-white' : step === idx + 1 ? 'bg-brand text-white ring-4 ring-brand/20' : 'bg-dark/10 text-dark/40'
                }`}>
                  {step > idx + 1 ? '✓' : idx + 1}
                </div>
                <span className={`ml-1.5 text-xs font-semibold ${step === idx + 1 ? 'text-brand' : 'text-dark/40'}`}>{label}</span>
                {idx < 2 && <div className={`flex-1 h-0.5 mx-2 rounded-full ${step > idx + 1 ? 'bg-brand' : 'bg-dark/10'}`} />}
              </div>
            ))}
          </div>
        )}

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1">

          {/* ─── STEP 1: Delivery ─── */}
          {step === 1 && (
            <form onSubmit={handleDeliveryNext} className="space-y-4">
              {/* Cart Summary */}
              <div className="bg-cream rounded-2xl p-4 border border-brand/5 space-y-2 mb-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-dark/45 mb-3">Order Summary ({cartItems.length} item{cartItems.length !== 1 ? 's' : ''})</h4>
                {cartItems.map((item) => {
                  const price = parseFloat(String(item.price).replace(/[^0-9.]/g, '')) || 0
                  return (
                    <div key={item._id} className="flex justify-between items-center text-sm">
                      <span className="text-dark/80 truncate max-w-[200px]">{item.name} × {item.quantity}</span>
                      <span className="font-bold text-dark">${(price * item.quantity).toFixed(2)}</span>
                    </div>
                  )
                })}
                <div className="border-t border-dark/5 pt-2 flex justify-between font-bold text-brand">
                  <span>Total</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-dark/60 mb-1" htmlFor="cco-name">Recipient Name</label>
                <input id="cco-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your full name"
                  className="w-full bg-cream/30 border border-dark/10 rounded-2xl px-4 py-3 text-dark text-sm placeholder-dark/30 focus:border-brand focus:outline-none transition" required />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-dark/60 mb-1" htmlFor="cco-phone">Phone Number</label>
                <input id="cco-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile number"
                  className="w-full bg-cream/30 border border-dark/10 rounded-2xl px-4 py-3 text-dark text-sm placeholder-dark/30 focus:border-brand focus:outline-none transition" required />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-dark/60 mb-1" htmlFor="cco-address">Delivery Address</label>
                <textarea id="cco-address" rows="3" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Complete address with landmark"
                  className="w-full bg-cream/30 border border-dark/10 rounded-2xl px-4 py-3 text-dark text-sm placeholder-dark/30 focus:border-brand focus:outline-none transition resize-none" required />
              </div>

              {errorMsg && <p className="text-red-500 text-sm font-semibold text-center bg-red-50 p-2.5 rounded-xl border border-red-100">⚠️ {errorMsg}</p>}

              <div className="pt-2 flex justify-between items-center gap-4">
                <div>
                  <span className="text-xs text-dark/45">Grand Total</span>
                  <div className="font-display font-black text-2xl text-brand">${cartTotal.toFixed(2)}</div>
                </div>
                <button type="submit" className="btn-brand px-8 py-3.5 text-base cursor-pointer">Select Payment</button>
              </div>
            </form>
          )}

          {/* ─── STEP 2: Payment ─── */}
          {step === 2 && (
            <form onSubmit={handleConfirmPayment} className="space-y-5">
              <div className="bg-cream rounded-2xl p-4 text-center border border-brand/10">
                <span className="text-xs text-dark/45 uppercase tracking-wider font-semibold block mb-0.5">Amount Payable</span>
                <span className="font-display font-black text-3xl text-brand">${cartTotal.toFixed(2)}</span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'Cash on Delivery', label: 'Cash / COD', Icon: FaMoneyBillWave },
                  { id: 'UPI (Google Pay / PhonePe)', label: 'UPI / Scan', Icon: FaQrcode },
                  { id: 'Card Payment', label: 'Credit Card', Icon: FaCreditCard },
                ].map(({ id, label, Icon }) => (
                  <button key={id} type="button" onClick={() => { setPaymentMethod(id); setErrorMsg(null) }}
                    className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                      paymentMethod === id ? 'border-brand bg-brand/5 text-brand shadow-sm font-bold' : 'border-dark/10 bg-white text-dark/60 hover:text-dark hover:border-dark/20'
                    }`}>
                    <Icon size={24} className="mb-2" />
                    <span className="text-xs">{label}</span>
                  </button>
                ))}
              </div>

              <div className="bg-cream/40 rounded-2xl p-4 border border-dark/5 min-h-[130px] flex flex-col justify-center">
                {paymentMethod === 'Cash on Delivery' && (
                  <div className="text-center space-y-1.5 p-2">
                    <p className="font-semibold text-dark text-sm">Pay cash upon food delivery</p>
                    <p className="text-xs text-dark/50 max-w-xs mx-auto">Ensure you have the exact change ready for the delivery executive.</p>
                  </div>
                )}
                {paymentMethod === 'UPI (Google Pay / PhonePe)' && (
                  <div className="space-y-3">
                    <div className="text-center">
                      <svg className="w-20 h-20 mx-auto bg-white p-2 rounded-xl border border-dark/10 shadow-sm mb-2" viewBox="0 0 24 24" fill="none" stroke="#e8410a" strokeWidth="2.2">
                        <path d="M3 3h4v4H3zM3 17h4v4H3zM17 3h4v4h-4zM13 3h1M10 3h1v2h-1zM3 11h2M8 8h1v3M17 13h2v2h-2zM20 17h1v4h-1zM13 18h2M10 17h1" strokeLinecap="round" />
                      </svg>
                      <p className="text-[10px] text-dark/45 uppercase tracking-widest font-semibold">Scan with GPay, PhonePe or Paytm</p>
                    </div>
                    <div className="h-px bg-dark/5" />
                    <div>
                      <label htmlFor="upi-id" className="block text-xs font-semibold uppercase tracking-wider text-dark/60 mb-1">Or enter UPI ID</label>
                      <input id="upi-id" type="text" value={upiId} onChange={(e) => setUpiId(e.target.value)} placeholder="username@upi"
                        className="w-full bg-white border border-dark/10 rounded-xl px-4 py-2.5 text-dark text-sm placeholder-dark/30 focus:border-brand focus:outline-none transition"
                        required={paymentMethod === 'UPI (Google Pay / PhonePe)'} />
                    </div>
                  </div>
                )}
                {paymentMethod === 'Card Payment' && (
                  <div className="space-y-3">
                    <div>
                      <label htmlFor="card-num" className="block text-xs font-semibold uppercase tracking-wider text-dark/60 mb-1">Card Number</label>
                      <input id="card-num" type="text" value={cardNumber} placeholder="4111 2222 3333 4444"
                        onChange={(e) => {
                          const v = e.target.value.replace(/\s/g, '').replace(/\D/g, '').substring(0, 16)
                          const parts = v.match(/.{1,4}/g) || []
                          setCardNumber(parts.join(' '))
                        }}
                        className="w-full bg-white border border-dark/10 rounded-xl px-4 py-2.5 text-dark text-sm placeholder-dark/30 focus:border-brand focus:outline-none transition"
                        required={paymentMethod === 'Card Payment'} />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="card-exp" className="block text-xs font-semibold uppercase tracking-wider text-dark/60 mb-1">Expiry</label>
                        <input id="card-exp" type="text" value={cardExpiry} placeholder="MM/YY"
                          onChange={(e) => {
                            const v = e.target.value.replace(/\D/g, '').substring(0, 4)
                            setCardExpiry(v.length >= 2 ? v.substring(0, 2) + '/' + v.substring(2) : v)
                          }}
                          className="w-full bg-white border border-dark/10 rounded-xl px-4 py-2.5 text-dark text-sm placeholder-dark/30 focus:border-brand focus:outline-none transition"
                          required={paymentMethod === 'Card Payment'} />
                      </div>
                      <div>
                        <label htmlFor="card-cvv" className="block text-xs font-semibold uppercase tracking-wider text-dark/60 mb-1">CVV</label>
                        <input id="card-cvv" type="password" value={cardCvv} placeholder="•••"
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').substring(0, 4))}
                          className="w-full bg-white border border-dark/10 rounded-xl px-4 py-2.5 text-dark text-sm placeholder-dark/30 focus:border-brand focus:outline-none transition"
                          required={paymentMethod === 'Card Payment'} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {errorMsg && <p className="text-red-500 text-sm font-semibold text-center bg-red-50 p-2.5 rounded-xl border border-red-100">⚠️ {errorMsg}</p>}

              <div className="flex items-center justify-center gap-1.5 text-xs text-dark/40">
                <FaShieldAlt className="text-green-600" /> Secured 256-bit encrypted checkout
              </div>
              <button type="submit" className="btn-brand w-full justify-center py-4 text-base font-bold cursor-pointer">
                {paymentMethod === 'Cash on Delivery' ? 'Place Order (Cash)' : 'Pay & Place Order'}
              </button>
            </form>
          )}

          {/* ─── STEP 3: Processing ─── */}
          {step === 3 && (
            <div className="text-center py-16 flex flex-col items-center justify-center space-y-6">
              <div className="relative w-20 h-20">
                <div className="absolute inset-0 rounded-full border-4 border-brand/20 border-t-brand animate-spin" />
                <FaShieldAlt size={32} className="absolute inset-0 m-auto text-brand" />
              </div>
              <div>
                <h4 className="font-display font-bold text-xl text-dark mb-2">Securing Your Transaction</h4>
                <p className="text-sm text-dark/55 animate-pulse">{processingText}</p>
              </div>
              <div className="w-48 h-1.5 bg-dark/5 rounded-full overflow-hidden">
                <div className="h-full bg-brand rounded-full w-3/4 animate-pulse" />
              </div>
            </div>
          )}

          {/* ─── STEP 4: Success ─── */}
          {step === 4 && (
            <div className="text-center py-6 flex flex-col items-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                <FaCheckCircle size={36} />
              </div>
              <h4 className="font-display font-bold text-2xl text-dark mb-2">Order Placed!</h4>
              <p className="text-dark/60 mb-6 text-sm max-w-sm">
                Your order has been confirmed and is being prepared. Track it live in <strong>My Orders</strong>.
              </p>

              {placedOrder && (
                <div className="bg-cream rounded-2xl p-4 w-full text-left space-y-2 border border-brand/10 mb-6 text-sm">
                  <h5 className="font-bold text-xs uppercase tracking-wider text-dark/40 mb-2">Items Ordered</h5>
                  {placedOrder.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-dark/80">
                      <span className="truncate max-w-[180px]">{item.itemName} × {item.quantity}</span>
                      <span className="font-bold">${item.subtotal.toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="border-t border-dark/5 pt-2 flex justify-between font-bold text-brand text-base">
                    <span>Total Paid</span>
                    <span>${placedOrder.totalAmount.toFixed(2)}</span>
                  </div>
                  <div className="text-xs text-dark/45 pt-1">
                    Payment: <strong className={placedOrder.paymentStatus === 'Paid' ? 'text-green-600' : 'text-amber-500'}>{paymentMethod} — {placedOrder.paymentStatus}</strong>
                  </div>
                </div>
              )}

              <div className="flex gap-3 w-full">
                <a href="#my-orders" onClick={onClose} className="btn-outline flex-1 justify-center py-3 text-sm cursor-pointer">
                  Track Order
                </a>
                <button onClick={onClose} className="btn-brand flex-1 justify-center py-3 text-sm cursor-pointer">
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
