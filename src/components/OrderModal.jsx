import { useState, useEffect } from 'react'
import { FaTimes, FaPlus, FaMinus, FaCheckCircle, FaSpinner, FaQrcode, FaCreditCard, FaMoneyBillWave, FaArrowLeft, FaShieldAlt } from 'react-icons/fa'

export default function OrderModal({ isOpen, onClose, foodItem, token }) {
  const [step, setStep] = useState(1) // 1: Delivery Details, 2: Payment Method, 3: Processing Payment, 4: Success
  const [quantity, setQuantity] = useState(1)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  
  // Payment info states
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery')
  const [upiId, setUpiId] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCvv, setCardCvv] = useState('')
  
  // UX states
  const [loading, setLoading] = useState(false)
  const [processingText, setProcessingText] = useState('Initializing transaction...')
  const [errorMsg, setErrorMsg] = useState(null)

  useEffect(() => {
    if (isOpen) {
      setStep(1)
      setQuantity(1)
      setName('')
      setPhone('')
      setAddress('')
      setPaymentMethod('Cash on Delivery')
      setUpiId('')
      setCardNumber('')
      setCardExpiry('')
      setCardCvv('')
      setErrorMsg(null)
    }
  }, [isOpen, foodItem])

  if (!isOpen || !foodItem) return null

  const numericPrice = parseFloat(foodItem.price.replace(/[^0-9.]/g, '')) || 0
  const totalPrice = (numericPrice * quantity).toFixed(2)

  // Step 1 validation & proceed
  const handleProceedToPayment = (e) => {
    e.preventDefault()
    setErrorMsg(null)
    if (!name.trim()) return setErrorMsg('Name is required.')
    if (!phone.trim() || phone.trim().length < 10) return setErrorMsg('Please enter a valid 10-digit phone number.')
    if (!address.trim()) return setErrorMsg('Delivery address is required.')
    
    setStep(2)
  }

  // Step 2 checkout execution (with simulated payment processing)
  const handleConfirmCheckout = async (e) => {
    e.preventDefault()
    setErrorMsg(null)

    // Form validations for online modes
    if (paymentMethod === 'UPI (Google Pay / PhonePe)') {
      if (!upiId.trim() || !upiId.includes('@')) {
        return setErrorMsg('Please enter a valid UPI ID (e.g., username@upi).')
      }
    } else if (paymentMethod === 'Card Payment') {
      if (cardNumber.replace(/\s/g, '').length < 16) {
        return setErrorMsg('Please enter a valid 16-digit credit card number.')
      }
      if (!cardExpiry.includes('/')) {
        return setErrorMsg('Expiry date should be in MM/YY format.')
      }
      if (cardCvv.length < 3) {
        return setErrorMsg('CVV must be 3 or 4 digits.')
      }
    }

    setStep(3)
    setLoading(true)

    // Stage 1: Simulating payment authorization
    setProcessingText('Connecting to secured payment gateway...')
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (paymentMethod !== 'Cash on Delivery') {
      setProcessingText('Authorizing transaction with your bank...')
      await new Promise((resolve) => setTimeout(resolve, 1000))
      
      setProcessingText('Payment authorized! finalising order details...')
      await new Promise((resolve) => setTimeout(resolve, 800))
    } else {
      setProcessingText('Confirming cash on delivery verification...')
      await new Promise((resolve) => setTimeout(resolve, 1000))
    }

    // Stage 2: Post to DB
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          address: address.trim(),
          itemName: foodItem.name,
          price: foodItem.price,
          quantity,
          paymentMethod,
          paymentStatus: paymentMethod === 'Cash on Delivery' ? 'Pending' : 'Paid',
        }),
      })

      const data = await response.json()
      if (response.ok) {
        setStep(4) // Success
      } else {
        setStep(2) // Roll back to payment choice
        setErrorMsg(data.message || 'Something went wrong. Please try again.')
      }
    } catch (err) {
      console.error('Checkout post error:', err)
      setStep(2)
      setErrorMsg('Network error. Failed to place order.')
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

      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl z-10 animate-fade-up border border-brand/5 max-h-[95vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-dark/5 bg-cream">
          <div className="flex items-center gap-2">
            {step === 2 && (
              <button 
                type="button"
                onClick={() => setStep(1)}
                className="text-dark/60 hover:text-brand transition-colors p-1.5 rounded-full hover:bg-dark/5 cursor-pointer mr-1"
                aria-label="Back to details"
              >
                <FaArrowLeft size={14} />
              </button>
            )}
            <h3 className="font-display font-bold text-xl text-dark">
              {step === 1 && 'Confirm Your Order'}
              {step === 2 && 'Select Payment Mode'}
              {step === 3 && 'Securing Checkout'}
              {step === 4 && 'Order Confirmed!'}
            </h3>
          </div>
          <button 
            onClick={onClose} 
            className="text-dark/40 hover:text-brand transition-colors p-1 rounded-full hover:bg-dark/5 cursor-pointer"
            aria-label="Close modal"
          >
            <FaTimes size={18} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {/* Step 1: Details & Quantity */}
          {step === 1 && (
            <form onSubmit={handleProceedToPayment} className="space-y-4">
              {/* Food Details summary card */}
              <div className="flex gap-4 p-3 bg-cream rounded-2xl border border-brand/5 mb-4">
                <img 
                  src={foodItem.image} 
                  alt={foodItem.name} 
                  className="w-20 h-20 object-cover rounded-xl shadow-sm flex-shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <h4 className="font-display font-bold text-lg text-dark truncate">{foodItem.name}</h4>
                  <p className="text-dark/45 text-xs mb-1">{foodItem.serves} &bull; {foodItem.time}</p>
                  <span className="text-brand font-bold text-base">{foodItem.price}</span>
                </div>
              </div>

              {/* Quantity selector */}
              <div className="flex items-center justify-between bg-dark/5 rounded-2xl p-3 border border-dark/5">
                <span className="font-medium text-dark text-sm">Select Quantity</span>
                <div className="flex items-center gap-4">
                  <button 
                    type="button"
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm text-dark hover:text-brand disabled:opacity-50 disabled:hover:text-dark transition cursor-pointer"
                  >
                    <FaMinus size={12} />
                  </button>
                  <span className="font-bold text-dark text-lg w-4 text-center">{quantity}</span>
                  <button 
                    type="button"
                    onClick={() => setQuantity(q => q + 1)}
                    className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm text-dark hover:text-brand transition cursor-pointer"
                  >
                    <FaPlus size={12} />
                  </button>
                </div>
              </div>

              {/* Customer details */}
              <div>
                <label htmlFor="order-name" className="block text-xs font-semibold uppercase tracking-wider text-dark/60 mb-1">
                  Delivery Name
                </label>
                <input
                  type="text"
                  id="order-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter recipient's name"
                  className="w-full bg-cream/30 border border-dark/10 rounded-2xl px-4 py-3 text-dark text-sm placeholder-dark/30 focus:border-brand focus:outline-none transition"
                  required
                />
              </div>

              <div>
                <label htmlFor="order-phone" className="block text-xs font-semibold uppercase tracking-wider text-dark/60 mb-1">
                  Contact Phone
                </label>
                <input
                  type="tel"
                  id="order-phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter 10-digit mobile number"
                  className="w-full bg-cream/30 border border-dark/10 rounded-2xl px-4 py-3 text-dark text-sm placeholder-dark/30 focus:border-brand focus:outline-none transition"
                  required
                />
              </div>

              <div>
                <label htmlFor="order-address" className="block text-xs font-semibold uppercase tracking-wider text-dark/60 mb-1">
                  Delivery Address
                </label>
                <textarea
                  id="order-address"
                  rows="3"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter complete house address & landmark"
                  className="w-full bg-cream/30 border border-dark/10 rounded-2xl px-4 py-3 text-dark text-sm placeholder-dark/30 focus:border-brand focus:outline-none transition resize-none"
                  required
                ></textarea>
              </div>

              {errorMsg && (
                <p className="text-red-500 text-sm font-semibold text-center bg-red-50 p-2 rounded-xl border border-red-100">
                  ⚠️ {errorMsg}
                </p>
              )}

              <div className="pt-4 border-t border-dark/5 flex justify-between items-center gap-4">
                <div>
                  <span className="text-xs text-dark/45 block">Subtotal</span>
                  <span className="font-display font-black text-2xl text-brand">${totalPrice}</span>
                </div>
                <button type="submit" className="btn-brand px-8 py-3.5 text-base cursor-pointer">
                  Proceed to Payment
                </button>
              </div>
            </form>
          )}

          {/* Step 2: Payment Selector */}
          {step === 2 && (
            <form onSubmit={handleConfirmCheckout} className="space-y-6">
              {/* Price Banner */}
              <div className="bg-cream rounded-2xl p-4 text-center border border-brand/10">
                <span className="text-xs text-dark/45 uppercase tracking-wider font-semibold block mb-0.5">Amount Payable</span>
                <span className="font-display font-black text-3xl text-brand">${totalPrice}</span>
              </div>

              {/* Payment Methods Grid */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'Cash on Delivery', label: 'Cash / COD', Icon: FaMoneyBillWave },
                  { id: 'UPI (Google Pay / PhonePe)', label: 'UPI / Scan', Icon: FaQrcode },
                  { id: 'Card Payment', label: 'Credit Card', Icon: FaCreditCard },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => { setPaymentMethod(item.id); setErrorMsg(null); }}
                    className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                      paymentMethod === item.id 
                        ? 'border-brand bg-brand/5 text-brand shadow-sm font-bold' 
                        : 'border-dark/10 bg-white text-dark/60 hover:text-dark hover:border-dark/20'
                    }`}
                  >
                    <item.Icon size={24} className="mb-2" />
                    <span className="text-xs">{item.label}</span>
                  </button>
                ))}
              </div>

              {/* Conditional Input Fields */}
              <div className="bg-cream/40 rounded-2xl p-4 border border-dark/5 min-h-[140px] flex flex-col justify-center">
                {/* Cash on Delivery Details */}
                {paymentMethod === 'Cash on Delivery' && (
                  <div className="text-center space-y-1.5 p-2">
                    <p className="font-semibold text-dark text-sm">Pay cash upon food delivery</p>
                    <p className="text-xs text-dark/50 max-w-xs mx-auto">
                      Ensure you have the exact change or can pay the delivery executive using any UPI code scanner.
                    </p>
                  </div>
                )}

                {/* UPI Details (mock phonepe/gpay) */}
                {paymentMethod === 'UPI (Google Pay / PhonePe)' && (
                  <div className="space-y-4">
                    {/* Simulated QR Code */}
                    <div className="text-center">
                      <svg className="w-24 h-24 mx-auto bg-white p-2 rounded-xl border border-dark/10 shadow-sm mb-2" viewBox="0 0 24 24" fill="none" stroke="#e8410a" strokeWidth="2.2">
                        <path d="M3 3h4v4H3zM3 17h4v4H3zM17 3h4v4h-4zM13 3h1M10 3h1v2h-1zM3 11h2M8 8h1v3M17 13h2v2h-2zM20 17h1v4h-1zM13 18h2M10 17h1" strokeLinecap="round" />
                      </svg>
                      <p className="text-[10px] text-dark/45 uppercase tracking-widest font-semibold">Scan QR using GPay, PhonePe, or Paytm</p>
                    </div>

                    <div className="h-px bg-dark/5 w-full"></div>

                    <div>
                      <label htmlFor="order-upi" className="block text-xs font-semibold uppercase tracking-wider text-dark/60 mb-1">
                        Or enter UPI ID
                      </label>
                      <input
                        type="text"
                        id="order-upi"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="username@upi"
                        className="w-full bg-white border border-dark/10 rounded-xl px-4 py-2.5 text-dark text-sm placeholder-dark/30 focus:border-brand focus:outline-none transition"
                        required={paymentMethod === 'UPI (Google Pay / PhonePe)'}
                      />
                    </div>
                  </div>
                )}

                {/* Card details */}
                {paymentMethod === 'Card Payment' && (
                  <div className="space-y-3">
                    <div>
                      <label htmlFor="card-num" className="block text-xs font-semibold uppercase tracking-wider text-dark/60 mb-1">
                        Card Number
                      </label>
                      <input
                        type="text"
                        id="card-num"
                        value={cardNumber}
                        onChange={(e) => {
                          // Format 1234 5678 1234 5678
                          const v = e.target.value.replace(/\s/g, '').replace(/[^0-9]/g, '').substring(0, 16)
                          const matches = v.match(/\d{4,16}/g)
                          const match = (matches && matches[0]) || ''
                          const parts = []
                          for (let i = 0, len = match.length; i < len; i += 4) {
                            parts.push(match.substring(i, i + 4))
                          }
                          setCardNumber(parts.length > 0 ? parts.join(' ') : v)
                        }}
                        placeholder="4111 2222 3333 4444"
                        className="w-full bg-white border border-dark/10 rounded-xl px-4 py-2.5 text-dark text-sm placeholder-dark/30 focus:border-brand focus:outline-none transition"
                        required={paymentMethod === 'Card Payment'}
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="card-exp" className="block text-xs font-semibold uppercase tracking-wider text-dark/60 mb-1">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          id="card-exp"
                          value={cardExpiry}
                          onChange={(e) => {
                            const v = e.target.value.replace(/[^0-9]/g, '').substring(0, 4)
                            if (v.length >= 2) {
                              setCardExpiry(v.substring(0, 2) + '/' + v.substring(2))
                            } else {
                              setCardExpiry(v)
                            }
                          }}
                          placeholder="MM/YY"
                          className="w-full bg-white border border-dark/10 rounded-xl px-4 py-2.5 text-dark text-sm placeholder-dark/30 focus:border-brand focus:outline-none transition"
                          required={paymentMethod === 'Card Payment'}
                        />
                      </div>
                      <div>
                        <label htmlFor="card-cvv" className="block text-xs font-semibold uppercase tracking-wider text-dark/60 mb-1">
                          CVV Code
                        </label>
                        <input
                          type="password"
                          id="card-cvv"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/g, '').substring(0, 4))}
                          placeholder="•••"
                          className="w-full bg-white border border-dark/10 rounded-xl px-4 py-2.5 text-dark text-sm placeholder-dark/30 focus:border-brand focus:outline-none transition"
                          required={paymentMethod === 'Card Payment'}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {errorMsg && (
                <p className="text-red-500 text-sm font-semibold text-center bg-red-50 p-2.5 rounded-xl border border-red-100">
                  ⚠️ {errorMsg}
                </p>
              )}

              {/* Secure transaction lock note */}
              <div className="flex items-center justify-center gap-1.5 text-xs text-dark/45">
                <FaShieldAlt className="text-green-600" />
                <span>Secured 256-bit encrypted checkout gateway</span>
              </div>

              {/* Action buttons */}
              <button
                type="submit"
                className="btn-brand w-full justify-center py-4 text-base font-bold cursor-pointer"
              >
                {paymentMethod === 'Cash on Delivery' ? 'Place Order (Cash)' : 'Pay & Confirm Order'}
              </button>
            </form>
          )}

          {/* Step 3: Simulated Payment Processing */}
          {step === 3 && (
            <div className="text-center py-16 px-4 flex flex-col items-center justify-center space-y-6 animate-pulse">
              <FaSpinner size={48} className="animate-spin text-brand" />
              <div className="space-y-2">
                <h4 className="font-display font-bold text-xl text-dark">Processing Secure Transaction</h4>
                <p className="text-sm text-dark/55 animate-bounce">{processingText}</p>
              </div>
              <div className="h-1.5 w-40 bg-dark/5 rounded-full overflow-hidden relative">
                <div className="absolute top-0 bottom-0 left-0 bg-brand w-1/2 rounded-full animate-[loading_1.5s_infinite_ease-in-out]"></div>
              </div>
            </div>
          )}

          {/* Step 4: Success */}
          {step === 4 && (
            <div className="text-center py-8 px-4 flex flex-col items-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4 animate-bounce">
                <FaCheckCircle size={36} />
              </div>
              <h4 className="font-display font-bold text-2xl text-dark mb-2">Order Confirmed!</h4>
              <p className="text-dark/60 mb-6 max-w-sm">
                Your order for <strong className="text-brand font-medium">{quantity}x {foodItem.name}</strong> has been successfully placed.
              </p>
              
              <div className="bg-cream rounded-2xl p-4 w-full text-left space-y-2 border border-brand/10 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-dark/55">Recipient Name:</span>
                  <span className="font-medium text-dark">{name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-dark/55">Payment Mode:</span>
                  <span className="font-medium text-brand font-semibold">{paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-dark/55">Payment Status:</span>
                  <span className="font-medium text-green-600 font-bold">
                    {paymentMethod === 'Cash on Delivery' ? 'COD (Pending)' : 'Paid'}
                  </span>
                </div>
                <div className="flex justify-between border-t border-dark/5 pt-2 font-bold text-base text-brand">
                  <span>Total Amount Paid:</span>
                  <span>${totalPrice}</span>
                </div>
              </div>

              <button onClick={onClose} className="btn-brand w-full justify-center py-3">
                Done & Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
