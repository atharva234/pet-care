import { X, Heart, ShoppingBag, Star, Check } from "lucide-react";
import { useState } from "react";
import { Product } from "../types";

interface ProductDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
  onAddToCart: (product: Product, qty: number) => void;
  onToggleFavorite: (product: Product) => void;
  isFavorited: boolean;
}

export default function ProductDetailModal({
  isOpen,
  onClose,
  product,
  onAddToCart,
  onToggleFavorite,
  isFavorited,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("Sage Mint");
  const [added, setAdded] = useState(false);

  if (!isOpen) return null;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#1a3d1a]/40 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row shadow-2xl border border-emerald-500/10 z-10 animate-scale-in">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/95 text-gray-700 hover:text-red-500 flex items-center justify-center shadow-md transition-all active:scale-90"
        >
          <X size={18} />
        </button>

        {/* Product Image Area */}
        <div className="md:w-1/2 relative bg-[#EFFDF0] flex items-center justify-center p-6 md:p-8">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-auto max-h-[280px] object-contain hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <span className="absolute top-4 left-4 bg-[#E86A10] text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            Best Seller
          </span>
        </div>

        {/* Product Info Area */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-none">
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold text-[#E86A10] tracking-wider uppercase">
                {product.category}
              </span>
              <button 
                onClick={() => onToggleFavorite(product)}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  isFavorited ? "bg-red-50 text-red-500" : "bg-gray-100 text-gray-400 hover:text-red-500"
                }`}
              >
                <Heart size={16} fill={isFavorited ? "currentColor" : "none"} />
              </button>
            </div>

            <h2 className="font-serif-display text-2xl md:text-3xl text-[#1a3d1a] mt-1 leading-tight">
              {product.name}
            </h2>

            {/* Rating */}
            <div className="flex items-center gap-1.5 mt-2">
              <div className="flex text-[#E86A10]">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={14} 
                    fill={i < Math.floor(product.rating) ? "currentColor" : "none"} 
                    className="text-[#E86A10]"
                  />
                ))}
              </div>
              <span className="text-xs text-gray-500 font-medium">({product.rating} Rating)</span>
            </div>

            <p className="text-xs text-gray-600 mt-3 leading-relaxed">
              {product.description}
            </p>

            {/* Product Features */}
            <div className="mt-4 space-y-1.5">
              {product.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1a3d1a]" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* Color options */}
            <div className="mt-4">
              <p className="text-xs font-semibold text-gray-700">Colors: <span className="font-normal text-gray-500">{selectedColor}</span></p>
              <div className="flex gap-2 mt-1.5">
                {["Sage Mint", "Warm Oatmeal", "Terracotta"].map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-3 py-1 text-[10px] rounded-full border transition-all ${
                      selectedColor === color
                        ? "bg-[#1a3d1a] text-white border-[#1a3d1a]"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Favorites CTA */}
          <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between gap-4">
            <button 
              onClick={() => onToggleFavorite(product)}
              className={`w-full flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white font-medium text-xs transition-all shadow-md ${
                isFavorited 
                  ? "bg-red-600 hover:bg-red-700 scale-98" 
                  : "bg-[#E86A10] hover:bg-[#d45e0d] hover:scale-[1.02]"
              }`}
            >
              {isFavorited ? (
                <>
                  <Check size={16} />
                  <span>Saved to Favorites</span>
                </>
              ) : (
                <>
                  <Heart size={16} fill="none" />
                  <span>Save to Favorites</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
