import { FaTimes, FaPlus, FaMinus, FaTrash, FaShoppingCart, FaArrowRight } from 'react-icons/fa'
import { useCart } from '../context/CartContext'

export default function CartDrawer({ onCheckout }) {
  const { cartItems, updateQty, removeFromCart, cartTotal, cartCount, isDrawerOpen, setIsDrawerOpen } = useCart()

  return (
    <>
      {/* Backdrop */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 bg-dark/50 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setIsDrawerOpen(false)}
        />
      )}

      {/* Drawer Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 shadow-2xl flex flex-col transition-transform duration-400 ease-in-out ${
          isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-dark/5 bg-cream flex-shrink-0">
          <div className="flex items-center gap-2">
            <FaShoppingCart className="text-brand" />
            <h3 className="font-display font-bold text-lg text-dark">Your Cart</h3>
            {cartCount > 0 && (
              <span className="bg-brand text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <button
            onClick={() => setIsDrawerOpen(false)}
            className="text-dark/40 hover:text-brand transition-colors p-1.5 rounded-full hover:bg-dark/5 cursor-pointer"
          >
            <FaTimes size={18} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-12">
              <div className="w-20 h-20 bg-brand/10 text-brand rounded-full flex items-center justify-center">
                <FaShoppingCart size={32} />
              </div>
              <h4 className="font-display font-bold text-xl text-dark">Your cart is empty</h4>
              <p className="text-dark/50 text-sm max-w-xs">
                Browse the menu and add items to start your order!
              </p>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="btn-brand text-sm px-6 py-2.5 cursor-pointer"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            cartItems.map((item) => {
              const price = parseFloat(String(item.price).replace(/[^0-9.]/g, '')) || 0
              const subtotal = (price * item.quantity).toFixed(2)
              return (
                <div
                  key={item._id}
                  className="flex gap-3 bg-cream/40 rounded-2xl p-3 border border-dark/5"
                >
                  {/* Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-xl flex-shrink-0"
                  />

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h5 className="font-bold text-sm text-dark truncate mb-0.5">{item.name}</h5>
                    <p className="text-brand font-bold text-sm">{item.price}</p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQty(item._id, -1)}
                        className="w-6 h-6 rounded-full bg-white border border-dark/10 flex items-center justify-center text-dark hover:text-brand hover:border-brand transition cursor-pointer"
                      >
                        <FaMinus size={10} />
                      </button>
                      <span className="font-bold text-sm text-dark w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQty(item._id, 1)}
                        className="w-6 h-6 rounded-full bg-white border border-dark/10 flex items-center justify-center text-dark hover:text-brand hover:border-brand transition cursor-pointer"
                      >
                        <FaPlus size={10} />
                      </button>
                    </div>
                  </div>

                  {/* Subtotal + Remove */}
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="text-dark/30 hover:text-red-500 transition-colors cursor-pointer p-1"
                    >
                      <FaTrash size={12} />
                    </button>
                    <span className="font-display font-bold text-brand text-base">${subtotal}</span>
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* Footer — total + checkout */}
        {cartItems.length > 0 && (
          <div className="border-t border-dark/5 p-5 flex-shrink-0 bg-white space-y-3">
            {/* Summary rows */}
            <div className="flex justify-between text-sm text-dark/60">
              <span>{cartCount} item{cartCount !== 1 ? 's' : ''}</span>
              <span>Subtotal</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-display font-black text-2xl text-dark">Total</span>
              <span className="font-display font-black text-2xl text-brand">${cartTotal.toFixed(2)}</span>
            </div>
            <button
              onClick={() => { setIsDrawerOpen(false); onCheckout() }}
              className="btn-brand w-full justify-center py-4 text-base font-bold cursor-pointer gap-3"
            >
              Proceed to Checkout <FaArrowRight />
            </button>
          </div>
        )}
      </div>
    </>
  )
}
