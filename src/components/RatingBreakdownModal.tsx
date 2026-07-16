import { X, Star, Check, Sparkles, MessageSquare, ThumbsUp } from "lucide-react";
import { Review } from "../types";

interface RatingBreakdownModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RatingBreakdownModal({
  isOpen,
  onClose,
}: RatingBreakdownModalProps) {
  if (!isOpen) return null;

  const starsBreakdown = [
    { stars: 5, percentage: 88 },
    { stars: 4, percentage: 8 },
    { stars: 3, percentage: 2 },
    { stars: 2, percentage: 1 },
    { stars: 1, percentage: 1 },
  ];

  const featuredReviews: Review[] = [
    {
      id: "1",
      author: "Marcus Vance",
      rating: 5,
      comment: "Absolutely top-tier materials! The Cozy Cat House fits perfectly into our living room aesthetics, and our Persian cat immediately claimed it as hers.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=60",
      date: "3 days ago",
    },
    {
      id: "2",
      author: "Eleanor Vance",
      rating: 5,
      comment: "Superb packaging and customer support. The fabric of the beds is high-quality, fully washable, and extremely soft. Highly recommend CozyPaws!",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=60",
      date: "1 week ago",
    },
    {
      id: "3",
      author: "Robert C.",
      rating: 4.5,
      comment: "Highly functional and beautiful design. The shipping took about 3 days. My golden retriever is extremely happy with his new chew toys.",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=60",
      date: "2 weeks ago",
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#1a3d1a]/40 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Container Box */}
      <div className="relative bg-white rounded-3xl w-full max-w-xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl border border-emerald-500/10 z-10 animate-scale-in">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-gray-100 text-gray-500 hover:text-black flex items-center justify-center shadow-md transition-all active:scale-90"
        >
          <X size={18} />
        </button>

        {/* Header Block */}
        <div className="p-6 bg-[#EFFDF0] border-b border-emerald-500/10 shrink-0">
          <div className="flex items-center gap-2 text-[#E86A10] mb-1">
            <Sparkles size={16} />
            <span className="text-xs font-bold uppercase tracking-wider">Store Reputation</span>
          </div>
          <h3 className="font-serif-display text-2xl text-[#1a3d1a] font-bold">CozyPaws Reviews</h3>
          
          <div className="flex items-center gap-6 mt-4">
            <div className="text-center">
              <p className="text-4xl font-extrabold text-[#1a3d1a] leading-none">4.6</p>
              <div className="flex text-[#E86A10] mt-1.5 justify-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} fill={i < 4 ? "currentColor" : "none"} className="text-[#E86A10]" />
                ))}
              </div>
              <p className="text-[10px] text-gray-400 font-medium mt-1">98,420 ratings</p>
            </div>

            {/* Progress Bars */}
            <div className="flex-1 space-y-1">
              {starsBreakdown.map((row) => (
                <div key={row.stars} className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                  <span className="w-3 text-right">{row.stars}</span>
                  <Star size={10} fill="currentColor" className="text-[#E86A10] shrink-0" />
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#E86A10] rounded-full"
                      style={{ width: `${row.percentage}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-gray-400">{row.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scrollable Testimonials Feed */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#1a3d1a] uppercase tracking-wider mb-2">
            <MessageSquare size={14} />
            <span>Featured Customer Reviews</span>
          </div>

          {featuredReviews.map((review) => (
            <div key={review.id} className="text-sm bg-gray-50/50 rounded-2xl p-4 border border-gray-100 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <img src={review.avatar} alt={review.author} className="w-8 h-8 rounded-full object-cover border" />
                  <div>
                    <h5 className="font-semibold text-gray-800 text-xs">{review.author}</h5>
                    <div className="flex text-[#E86A10] items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={10} fill={i < Math.floor(review.rating) ? "currentColor" : "none"} />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-gray-400">{review.date}</span>
                  <div className="flex items-center gap-1 text-emerald-600 text-[10px] font-bold mt-0.5 justify-end">
                    <Check size={10} />
                    <span>Verified Buyer</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed italic">
                "{review.comment}"
              </p>
              <div className="flex items-center gap-1 text-[10px] text-gray-400 pt-1">
                <ThumbsUp size={10} />
                <span>Helpful (12)</span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer info badge */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 text-center shrink-0">
          <p className="text-[10px] text-gray-400 font-medium">
            🛡️ All comments are verified through post-purchase surveys.
          </p>
        </div>

      </div>
    </div>
  );
}
