import { X, Play, Heart, MessageCircle, Share2, Star, Check, Award } from "lucide-react";
import { useState, FormEvent } from "react";
import { Review } from "../types";

interface VideoReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
}

export default function VideoReviewModal({
  isOpen,
  onClose,
  videoUrl,
}: VideoReviewModalProps) {
  const [likes, setLikes] = useState(1420);
  const [isLiked, setIsLiked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [comments, setComments] = useState<Review[]>([
    {
      id: "1",
      author: "Samantha K.",
      rating: 5,
      comment: "My cat literally refuses to sleep anywhere else now! Outstanding quality.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=60",
      date: "2 hours ago",
    },
    {
      id: "2",
      author: "Daniel Miller",
      rating: 4.8,
      comment: "Looks exactly like the video! Sturdy build and fast delivery.",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=60",
      date: "1 day ago",
    },
  ]);
  const [newComment, setNewComment] = useState("");

  if (!isOpen) return null;

  const handleLike = () => {
    if (isLiked) {
      setLikes(l => l - 1);
    } else {
      setLikes(l => l + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleAddComment = (e: FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const added: Review = {
      id: Date.now().toString(),
      author: "You",
      rating: 5,
      comment: newComment,
      avatar: "https://polo-pecan-73837341.figma.site/_assets/v11/e62173d41f91350a59628e8a9a55ae078a886fb9.png?w=128",
      date: "Just now",
    };

    setComments([added, ...comments]);
    setNewComment("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Main Theatre Box */}
      <div className="relative bg-zinc-950 rounded-3xl w-full max-w-4xl h-[85vh] overflow-hidden flex flex-col md:flex-row shadow-2xl border border-zinc-800 z-10 animate-scale-in text-white">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-8 h-8 rounded-full bg-black/50 hover:bg-black/80 text-white hover:text-red-400 flex items-center justify-center shadow-md transition-all active:scale-90"
        >
          <X size={18} />
        </button>

        {/* Video Player Side */}
        <div className="md:w-3/5 h-1/2 md:h-full relative bg-zinc-900 flex items-center justify-center">
          
          {/* Main Cover Image */}
          <img 
            src={videoUrl} 
            alt="Product Video Review" 
            className={`w-full h-full object-cover transition-opacity duration-500 ${isPlaying ? "opacity-85" : "opacity-40"}`}
            referrerPolicy="no-referrer"
          />

          {/* Animated Wave or Ambient Overlay representing video playback */}
          {isPlaying && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6">
              <div className="flex items-center gap-3 animate-pulse">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                <span className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                  Playing Review Segment (TikTok Demo)
                </span>
              </div>
              <p className="text-sm font-semibold text-white mt-1">
                "Our pup loved testing out CozyPaws pet essentials..."
              </p>
            </div>
          )}

          {/* Play/Pause Trigger Icon Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-16 h-16 rounded-full bg-[#E86A10]/90 text-white flex items-center justify-center hover:bg-[#E86A10] hover:scale-105 active:scale-95 transition-all shadow-2xl"
            >
              {isPlaying ? (
                <div className="flex gap-1.5 justify-center items-center">
                  <div className="w-1.5 h-6 bg-white rounded-full animate-bounce delay-100" />
                  <div className="w-1.5 h-6 bg-white rounded-full animate-bounce delay-200" />
                  <div className="w-1.5 h-6 bg-white rounded-full animate-bounce delay-300" />
                </div>
              ) : (
                <Play size={26} fill="white" className="ml-1" />
              )}
            </button>
          </div>
        </div>

        {/* Reviews and Engagement Side */}
        <div className="md:w-2/5 h-1/2 md:h-full bg-zinc-900 border-t md:border-t-0 md:border-l border-zinc-800 flex flex-col justify-between overflow-hidden">
          
          {/* Header section with Stats */}
          <div className="p-5 border-b border-zinc-800 shrink-0">
            <div className="flex items-center gap-2">
              <Award className="text-[#E86A10]" size={18} />
              <span className="text-xs font-bold text-[#E86A10] uppercase tracking-wider">Verified Customer Reel</span>
            </div>
            <h3 className="text-base font-bold text-white mt-1">Cozy Cat House Review</h3>
            
            {/* Action buttons bar */}
            <div className="flex items-center gap-6 mt-4">
              <button 
                onClick={handleLike}
                className="flex items-center gap-1.5 text-xs text-zinc-300 hover:text-red-400 transition-colors"
              >
                <Heart size={16} fill={isLiked ? "#f87171" : "none"} className={isLiked ? "text-red-400" : ""} />
                <span>{likes}</span>
              </button>
              <div className="flex items-center gap-1.5 text-xs text-zinc-300">
                <MessageCircle size={16} />
                <span>{comments.length} Comments</span>
              </div>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert("Link copied to clipboard!");
                }}
                className="flex items-center gap-1.5 text-xs text-zinc-300 hover:text-emerald-400 transition-colors ml-auto"
              >
                <Share2 size={14} />
                <span>Share</span>
              </button>
            </div>
          </div>

          {/* Comments List (Scrollable) */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {comments.map((comment) => (
              <div key={comment.id} className="flex gap-3 text-sm border-b border-zinc-800/50 pb-3">
                <img 
                  src={comment.avatar} 
                  alt={comment.author} 
                  className="w-8 h-8 rounded-full object-cover border border-zinc-700 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-zinc-200 text-xs">{comment.author}</span>
                    <span className="text-[10px] text-zinc-500">{comment.date}</span>
                  </div>
                  <div className="flex text-[#E86A10] items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={10} fill={i < Math.floor(comment.rating) ? "currentColor" : "none"} />
                    ))}
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed mt-1">
                    {comment.comment}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Add Comment Input Form */}
          <form onSubmit={handleAddComment} className="p-4 bg-zinc-950 border-t border-zinc-800 shrink-0 flex items-center gap-2">
            <input 
              type="text" 
              placeholder="Add your review comment..." 
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="flex-1 bg-zinc-900 border border-zinc-800 rounded-full px-4 py-2 text-xs focus:outline-none focus:border-[#E86A10] placeholder-zinc-500"
            />
            <button 
              type="submit"
              className="bg-[#E86A10] hover:bg-[#d45e0d] text-white px-4 py-2 rounded-full text-xs font-semibold transition-all active:scale-95"
            >
              Post
            </button>
          </form>

        </div>

      </div>
    </div>
  );
}
