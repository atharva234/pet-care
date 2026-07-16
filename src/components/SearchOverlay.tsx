import { X, Search, Sparkles, Star, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Product } from "../types";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export default function SearchOverlay({
  isOpen,
  onClose,
  products,
  onSelectProduct,
}: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  
  if (!isOpen) return null;

  const popularKeywords = ["Cat House", "Treats", "Plush Bed", "Organic", "Toy"];

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase()) || 
    p.category.toLowerCase().includes(query.toLowerCase()) ||
    p.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white">
      {/* Header Bar */}
      <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 flex-1 max-w-2xl mx-auto">
          <Search size={20} className="text-[#1a3d1a]/60" />
          <input 
            type="text" 
            placeholder="Search cozy beds, toys, organic treats..." 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full text-base font-medium text-gray-800 placeholder-gray-400 focus:outline-none"
            autoFocus
          />
        </div>
        <button 
          onClick={onClose}
          className="p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-black transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Main Area */}
      <div className="flex-1 overflow-y-auto px-6 py-8 max-w-3xl mx-auto w-full">
        {query === "" ? (
          /* Recommended / Popular Searches State */
          <div className="space-y-8 animate-fade-in">
            {/* Popular Tags */}
            <div>
              <p className="text-xs font-bold text-[#1a3d1a] uppercase tracking-wider mb-3">Popular Searches</p>
              <div className="flex flex-wrap gap-2">
                {popularKeywords.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-4 py-2 bg-[#EFFDF0] hover:bg-[#1a3d1a] hover:text-white rounded-full text-xs font-semibold text-[#1a3d1a] transition-all cursor-pointer"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Suggestions / Picks */}
            <div>
              <div className="flex items-center gap-2 mb-4 text-[#E86A10]">
                <Sparkles size={16} />
                <p className="text-xs font-bold uppercase tracking-wider">Top Featured Products</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {products.slice(0, 4).map((p) => (
                  <div 
                    key={p.id}
                    onClick={() => {
                      onSelectProduct(p);
                      onClose();
                    }}
                    className="flex items-center gap-3 p-3 rounded-2xl border border-gray-100 hover:border-emerald-500/20 hover:bg-[#EFFDF0]/40 cursor-pointer transition-all hover:scale-101 group"
                  >
                    <div className="w-12 h-12 bg-[#EFFDF0] rounded-xl flex items-center justify-center p-1.5 shrink-0">
                      <img src={p.image} alt={p.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-gray-800 truncate group-hover:text-[#1a3d1a]">{p.name}</h4>
                      <p className="text-[10px] text-gray-400 mt-0.5">${p.price.toFixed(2)}</p>
                    </div>
                    <ChevronRight size={14} className="text-gray-300 group-hover:text-[#1a3d1a] transition-colors" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Results State */
          <div className="space-y-6 animate-fade-in">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              Search Results ({filteredProducts.length})
            </p>

            {filteredProducts.length === 0 ? (
              <div className="py-12 text-center text-gray-500">
                <Search size={36} className="mx-auto text-gray-300 mb-3 stroke-[1.5]" />
                <h4 className="font-serif-display text-lg text-[#1a3d1a] font-bold">No products found</h4>
                <p className="text-xs text-gray-400 mt-1">Try keywords like 'bed', 'cat', 'treats', or 'dog'.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {filteredProducts.map((p) => (
                  <div 
                    key={p.id}
                    onClick={() => {
                      onSelectProduct(p);
                      onClose();
                    }}
                    className="flex items-center gap-4 py-3 cursor-pointer group hover:bg-[#EFFDF0]/20 rounded-xl px-2 -mx-2 transition-all"
                  >
                    <div className="w-14 h-14 bg-[#EFFDF0] rounded-xl flex items-center justify-center p-2 shrink-0">
                      <img src={p.image} alt={p.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-gray-800 group-hover:text-[#1a3d1a] truncate">{p.name}</h4>
                      <p className="text-[11px] text-gray-500 line-clamp-1 mt-0.5">{p.description}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-bold text-[#1a3d1a]">${p.price.toFixed(2)}</p>
                      <div className="flex items-center justify-end gap-1 mt-0.5 text-[#E86A10]">
                        <Star size={10} fill="currentColor" />
                        <span className="text-[10px] font-bold">{p.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
