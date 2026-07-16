import { X, Trash2, ShoppingBag, ArrowRight, Sparkles, Check } from "lucide-react";
import { useState } from "react";
import { CartItem } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shipping = subtotal > 100 || subtotal === 0 ? 0 : 5.99;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    setCheckingOut(true);
    setTimeout(() => {
      setCheckingOut(false);
      setCheckoutSuccess(true);
      setTimeout(() => {
        setCheckoutSuccess(false);
        onClearCart();
        onClose();
      }, 3000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#1a3d1a]/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-emerald-500/10">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[#1a3d1a]">
              <ShoppingBag size={20} className="stroke-[2.5]" />
              <h2 className="font-serif-display text-xl font-bold">Shopping Cart</h2>
              <span className="bg-[#E86A10] text-white text-[10px] font-bold px-2 py-0.5 rounded-full ml-1">
                {cartItems.reduce((acc, i) => acc + i.quantity, 0)}
              </span>
            </div>
            <button 
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 hover:text-black transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Cart items / Checkout states */}
          {checkoutSuccess ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-[#EFFDF0]/50 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                <Check size={32} />
              </div>
              <h3 className="font-serif-display text-2xl text-[#1a3d1a] font-bold">Order Received!</h3>
              <p className="text-xs text-gray-600 mt-2 max-w-xs">
                Thank you for shopping at CozyPaws! We are preparing your pet's happiness package right now.
              </p>
              <div className="mt-6 flex items-center gap-2 text-[#E86A10] font-semibold text-xs bg-[#E86A10]/10 px-4 py-2 rounded-full">
                <Sparkles size={14} />
                <span>Earned 200 Loyalty Paws Points</span>
              </div>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 mb-4">
                <ShoppingBag size={28} />
              </div>
              <h3 className="text-gray-900 font-bold text-sm">Your cart is empty</h3>
              <p className="text-xs text-gray-400 mt-1 max-w-xs">
                Add premium cozy shelters, toys, or organic treats to reward your pet.
              </p>
              <button 
                onClick={onClose}
                className="mt-6 border border-[#1a3d1a]/20 text-[#1a3d1a] hover:bg-[#1a3d1a] hover:text-white font-medium text-xs px-5 py-2.5 rounded-full transition-all"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              {/* Scrollable Items Container */}
              <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-gray-100">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="flex gap-4 py-4 first:pt-0">
                    {/* Item Image */}
                    <div className="w-20 h-20 bg-[#EFFDF0] rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden p-2">
                      <img 
                        src={item.product.image} 
                        alt={item.product.name} 
                        className="w-full h-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between gap-2">
                          <h4 className="text-xs font-semibold text-gray-800 line-clamp-1">
                            {item.product.name}
                          </h4>
                          <button 
                            onClick={() => onRemoveItem(item.product.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors p-0.5 rounded"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <p className="text-[10px] text-gray-400 font-medium capitalize mt-0.5">
                          Category: {item.product.category}
                        </p>
                      </div>

                      {/* Quantity Selector & Price */}
                      <div className="flex items-center justify-between gap-4 mt-2">
                        <div className="flex items-center border border-gray-100 bg-gray-50/50 rounded-full py-0.5 px-1">
                          <button 
                            onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-xs text-gray-500 hover:bg-white transition-all"
                          >
                            -
                          </button>
                          <span className="w-6 text-center text-[11px] font-bold text-gray-800">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-xs text-gray-500 hover:bg-white transition-all"
                          >
                            +
                          </button>
                        </div>
                        <p className="text-xs font-bold text-[#1a3d1a]">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bill Details Block */}
              <div className="px-6 py-6 bg-gray-50 border-t border-gray-100 shrink-0 space-y-4">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal</span>
                    <span className="font-semibold text-gray-800">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Shipping</span>
                    <span className="font-semibold text-gray-800">
                      {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-[10px] text-emerald-600 text-right font-medium">
                      Add ${(100 - subtotal).toFixed(2)} more for FREE shipping!
                    </p>
                  )}
                  <div className="h-px bg-gray-200 my-2" />
                  <div className="flex justify-between text-sm text-gray-900 font-bold pt-1">
                    <span>Total Cost</span>
                    <span className="text-[#1a3d1a]">${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Checkout CTA */}
                <button 
                  onClick={handleCheckout}
                  disabled={checkingOut}
                  className="w-full bg-[#E86A10] hover:bg-[#d45e0d] disabled:bg-[#E86A10]/50 text-white font-medium text-xs py-3.5 rounded-full flex items-center justify-center gap-2 shadow-md transition-all hover:scale-[1.01]"
                >
                  {checkingOut ? (
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Securing Order...</span>
                    </div>
                  ) : (
                    <>
                      <span>Secure Checkout</span>
                      <ArrowRight size={14} />
                    </>
                  )}
                </button>
                <p className="text-[9px] text-center text-gray-400">
                  🔒 256-bit SSL encrypted & secure transactional network.
                </p>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
