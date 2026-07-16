import { useState } from "react";
import { Star, ArrowUpRight, Play, ArrowRight, Plus, Heart, Apple, Sparkles, Smile, Info, BookOpen } from "lucide-react";
import { Product, CartItem } from "./types";
import ProductDetailModal from "./components/ProductDetailModal";
import VideoReviewModal from "./components/VideoReviewModal";
import CartDrawer from "./components/CartDrawer";
import SearchOverlay from "./components/SearchOverlay";
import RatingBreakdownModal from "./components/RatingBreakdownModal";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import BlogPreview from "./components/BlogPreview";
import NewsletterFooter from "./components/NewsletterFooter";

// 1. CozyPaws Catalog (strictly mapped to the provided asset URLs)
const CATALOG: Product[] = [
  {
    id: "cozy-cat-house",
    name: "Cozy Cat House",
    price: 49.99,
    rating: 4.8,
    image: "https://polo-pecan-73837341.figma.site/_assets/v11/3e5158dad63d392ade022e81890edc9f54d750bc.png",
    description: "An elegant, structurally sound, insulated pet shelter designed to provide absolute warmth, safety, and security. Perfectly fits your indoor interior aesthetics.",
    category: "beds",
    features: [
      "Water-resistant oxford shell",
      "Ortho-memory foam removable cushion",
      "Insulated dual-entry feline dome",
      "Sturdy non-slip rubberized floor",
    ],
  },
  {
    id: "plush-cuddle-bed",
    name: "Luxury Orthopedic Bed",
    price: 79.99,
    rating: 4.9,
    image: "https://polo-pecan-73837341.figma.site/_assets/v11/81bd2e7a66b58f3d8f3ad78fd1ebf01af8dfdee1.png",
    description: "Ultra-soft orthopedic mattress utilizing gel-infused memory foam to support aching joints and maximize nap quality for pets.",
    category: "beds",
    features: [
      "High-density gel memory foam core",
      "Machine-washable removable zippered cover",
      "Eco-friendly hypoallergenic fibers",
    ],
  },
  {
    id: "organic-salmon-snacks",
    name: "Organic Salmon Treats",
    price: 15.49,
    rating: 4.7,
    image: "https://polo-pecan-73837341.figma.site/_assets/v11/8d44b25186ef45a5789c74668fb781cea4e1ff49.png",
    description: "Naturally dried organic wild salmon strips rich in Omega-3 acids. Promotes smooth shiny coats, healthy joints, and supports dental health.",
    category: "food",
    features: [
      "100% single-ingredient wild Salmon",
      "No artificial preservatives or fillers",
      "Improves gloss and density of pet coats",
    ],
  },
];

export default function App() {
  // 2. Application Interactivity State
  const [cart, setCart] = useState<CartItem[]>([
    { product: CATALOG[0], quantity: 1 } // Pre-load 1 Cozy Cat House so badge shows "1" initially
  ]);
  const [favorites, setFavorites] = useState<Product[]>([
    CATALOG[0], CATALOG[1], CATALOG[2] // Preload some to keep the favorites badge styled and interactive
  ]);
  const [favoritesCountOffset, setFavoritesCountOffset] = useState(1); // offset to make badge read exactly 4 initially

  // Modals / Overlays Visibility State
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product>(CATALOG[0]);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isRatingOpen, setIsRatingOpen] = useState(false);
  const [isExploreHovered, setIsExploreHovered] = useState(false);

  const handleExploreClick = () => {
    const target = document.getElementById("pet-care-guide");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const PET_TIPS = [
    { text: "Cats blink slowly at you as a sign of affection and trust. Try slow-blinking back to tell them you love them!", category: "Behavior & Connection" },
    { text: "Dog noses are wet because they secrete a special mucus that helps them absorb and interpret scents.", category: "Anatomy & Science" },
    { text: "Adding warm water or low-sodium bone broth to your dog or cat's kibble boosts their hydration and is highly palatable.", category: "Diet & Nutrition" },
    { text: "A sudden decrease in grooming behavior in cats is often an early sign of physical discomfort or arthritis.", category: "Health & Care" },
    { text: "Dogs have about 100 different facial expressions, most of which are made with their eyebrows!", category: "Communication" },
    { text: "Keep house plants like Lilies, Aloe Vera, and Ivy completely out of reach—they are highly toxic to both dogs and cats.", category: "Home Safety" },
    { text: "Interactive food puzzles slow down fast eaters and mimic natural hunting instincts, reducing anxiety.", category: "Mental Activity" }
  ];

  const [tipIndex, setTipIndex] = useState(0);
  const [checkedTasks, setCheckedTasks] = useState<boolean[]>([false, false, false, false, false]);

  const handleNextTip = () => {
    setTipIndex((prev) => (prev + 1) % PET_TIPS.length);
  };

  const handleToggleTask = (index: number) => {
    setCheckedTasks((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  const playPetSound = (soundType: 'bark' | 'meow' | 'squeak' | 'purr') => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      if (soundType === 'bark') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(320, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
      } else if (soundType === 'meow') {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        osc1.type = 'triangle';
        osc2.type = 'sawtooth';
        osc1.frequency.setValueAtTime(350, ctx.currentTime);
        osc1.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.15);
        osc1.frequency.exponentialRampToValueAtTime(450, ctx.currentTime + 0.35);
        osc2.frequency.setValueAtTime(353, ctx.currentTime);
        osc2.frequency.exponentialRampToValueAtTime(603, ctx.currentTime + 0.15);
        osc2.frequency.exponentialRampToValueAtTime(453, ctx.currentTime + 0.35);
        const osc2Gain = ctx.createGain();
        osc2Gain.gain.setValueAtTime(0.04, ctx.currentTime);
        osc2.connect(osc2Gain);
        osc2Gain.connect(gain);
        osc1.connect(gain);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        gain.connect(ctx.destination);
        osc1.start();
        osc2.start();
        osc1.stop(ctx.currentTime + 0.4);
        osc2.stop(ctx.currentTime + 0.4);
      } else if (soundType === 'squeak') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1500, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(1300, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.12);
      } else if (soundType === 'purr') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(38, ctx.currentTime);
        const mod = ctx.createOscillator();
        const modGain = ctx.createGain();
        mod.type = 'sine';
        mod.frequency.setValueAtTime(24, ctx.currentTime);
        modGain.gain.setValueAtTime(0.08, ctx.currentTime);
        mod.connect(modGain);
        modGain.connect(gain.gain);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 1.0);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        mod.start();
        osc.stop(ctx.currentTime + 1.0);
        mod.stop(ctx.currentTime + 1.0);
      }
    } catch (e) {
      console.warn(e);
    }
  };

  const completedCount = checkedTasks.filter(Boolean).length;
  const isCelebrationVisible = completedCount === 5;

  const currentTip = PET_TIPS[tipIndex].text;
  const currentTipCategory = PET_TIPS[tipIndex].category;

  // 3. Cart Actions
  const handleAddToCart = (product: Product, quantity: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // 4. Favorites Actions
  const handleToggleFavorite = (product: Product) => {
    setFavorites((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        // If removing, adjust offset to maintain state balance
        setFavoritesCountOffset(o => o - 1);
        return prev.filter((p) => p.id !== product.id);
      } else {
        setFavoritesCountOffset(o => o + 1);
        return [...prev, product];
      }
    });
  };

  const isFavorited = (product: Product) => {
    return favorites.some((p) => p.id === product.id);
  };

  // Derived Values
  const favoritesBadgeValue = favorites.length + favoritesCountOffset;
  const cartBadgeValue = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#EFFDF0] overflow-y-auto scroll-smooth relative">
      
      {/* HEADER SECTION (Shrink-0 to prevent vertical scroll) */}
      <header className="w-full px-4 md:px-12 py-3 shrink-0 relative z-30 flex items-center justify-between border-b border-[#1a3d1a]/5 bg-white/30 backdrop-blur-md">
        
        {/* Left Logo */}
        <div className="flex items-center animate-fade-in delay-100">
          <img 
            src="https://polo-pecan-73837341.figma.site/_assets/v11/0ae29d6d9628bede667f90d57bebe81b8f1ec2bf.svg" 
            alt="CozyPaws Logo" 
            className="w-[125px] h-[31px] md:w-[205px] md:h-[52px] object-contain cursor-pointer transition-transform hover:scale-102"
            onClick={() => {
              setSelectedProduct(CATALOG[0]);
              setIsDetailOpen(true);
            }}
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Center Nav Link Items (hidden below Tablet md) */}
        <nav className="hidden md:flex items-center gap-8 animate-fade-in delay-200">
          {["Home", "Delivery and payment", "Brands", "Blog"].map((link, idx) => {
            const isActive = link === "Home";
            return (
              <a 
                key={idx} 
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} 
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedProduct(CATALOG[0]);
                  setIsDetailOpen(true);
                }}
                className={`text-sm font-medium transition-colors hover:text-[#E86A10] relative py-1 group ${
                  isActive ? "text-gray-900" : "text-gray-600"
                }`}
              >
                {link}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-[#E86A10] transition-all duration-300 ${
                  isActive ? "w-full" : "w-0 group-hover:w-full"
                }`}></span>
              </a>
            );
          })}
        </nav>

        {/* Right Header Controls */}
        <div className="flex items-center gap-3 animate-fade-in delay-300">
          
          {/* Favorites (orange circle with badge) */}
          <button 
            onClick={() => setIsRatingOpen(true)}
            className="relative w-10 h-10 rounded-full bg-[#E86A10] hover:bg-[#d45e0d] text-white flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
          >
            <Star size={18} fill="white" className="text-white" />
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#E86A10] border-2 border-[#EFFDF0] text-white text-[10px] font-bold flex items-center justify-center shadow-sm">
              {favoritesBadgeValue}
            </span>
          </button>

        </div>
      </header>

      {/* MAIN HERO GRAPHIC SECTION (Flex-1 relative overflow-hidden) */}
      <main className="h-[calc(100vh-68px)] min-h-[640px] md:min-h-[740px] relative overflow-hidden z-20 shrink-0">

        {/* ==================================================================== */}
        {/* A. DESKTOP HERO VIEW (lg+) */}
        {/* ==================================================================== */}
        <div className="hidden lg:block absolute inset-0 w-full h-full">
          
          {/* Floating interactive background elements */}
          <div className="absolute top-[18%] left-[22%] text-[#E86A10] opacity-35 animate-float pointer-events-none z-10">
            <Heart size={32} className="fill-[#E86A10]/10 stroke-[1.5]" />
          </div>
          <div className="absolute top-[26%] right-[22%] text-[#1a3d1a] opacity-30 animate-float-delayed pointer-events-none z-10">
            <Sparkles size={36} className="fill-[#1a3d1a]/10 stroke-[1.5]" />
          </div>
          <div className="absolute top-[12%] right-[12%] text-[#E86A10] opacity-45 animate-float pointer-events-none z-10">
            <Star size={24} className="fill-[#E86A10]/15 stroke-[1.5]" />
          </div>
          <div className="absolute top-[38%] left-[8%] text-[#1a3d1a] opacity-30 animate-float-delayed pointer-events-none z-10">
            <Smile size={28} className="stroke-[1.5]" />
          </div>

          {/* Main Title Text layer */}
          <div className="relative flex flex-col items-center text-center z-20 px-12 pt-[5.4rem]">
            <h1 className="font-serif-display text-[#1a3d1a] text-[clamp(60px,7.5vw,110px)] leading-[0.95] tracking-tight text-shadow-glow">
              <span className="block overflow-hidden py-1">
                <span className="inline-block animate-word-pop delay-200">Everything</span>
              </span>
              <span className="block overflow-hidden py-1">
                <span className="inline-block animate-word-pop delay-350 mr-5">Your</span>
                <span className="inline-block animate-word-pop delay-450 mr-5">Pets</span>
                <span className="inline-block animate-word-pop delay-550">Love</span>
              </span>
            </h1>
          </div>

          {/* Left Product Card (Absolutely Positioned) */}
          <div className="absolute top-[50px] left-12 w-[clamp(160px,14vw,260px)] z-25 animate-slide-in-left delay-600">
            <div 
              onClick={() => {
                setSelectedProduct(CATALOG[0]);
                setIsDetailOpen(true);
              }}
              className="relative rounded-2xl overflow-hidden aspect-[260/257] group cursor-pointer shadow-md bg-white border border-[#1a3d1a]/5"
            >
              <img 
                src="https://polo-pecan-73837341.figma.site/_assets/v11/3e5158dad63d392ade022e81890edc9f54d750bc.png" 
                alt="Cozy Cat House" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <button className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-[#1a3d1a] hover:bg-[#2a5a2a] text-white flex items-center justify-center transition-colors shadow-md group/btn">
                <ArrowUpRight size={18} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </button>
            </div>
            <div className="mt-3">
              <h3 className="text-[clamp(12px,1.2vw,16px)] text-gray-700 font-medium">Cozy Cat House</h3>
            </div>
          </div>

          {/* Right Video Card (Absolutely Positioned) */}
          <div className="absolute top-[50px] right-12 w-[clamp(120px,10vw,177px)] z-25 animate-slide-in-right delay-700">
            <div 
              onClick={() => setIsVideoOpen(true)}
              className="relative rounded-2xl overflow-hidden aspect-[177/287] group cursor-pointer shadow-md bg-white border border-[#1a3d1a]/5"
            >
              <img 
                src="https://polo-pecan-73837341.figma.site/_assets/v11/76be6ec3a93a703b15e9cc01e764a4e3f9d7d2c0.png" 
                alt="Review Video" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex flex-col items-center justify-end p-3 text-center pb-4">
                <button className="w-11 h-11 rounded-full bg-[#1a3d1a] hover:bg-[#2a5a2a] text-white flex items-center justify-center transition-all shadow-lg group-hover:scale-110 mb-2">
                  <Play size={18} fill="white" className="ml-0.5" />
                </button>
                <p className="text-[clamp(9px,0.8vw,12px)] text-white font-medium leading-tight">
                  Watch Product Reviews on TikTok and YouTube
                </p>
              </div>
            </div>
          </div>

          {/* Bottom 3 Images Flex Panel with overlapping status pills */}
          <div className="absolute bottom-0 left-0 right-0 z-10 flex items-end justify-center w-full select-none pointer-events-none">
            
            {/* Left Image Column */}
            <div className="flex-1 max-h-[min(50vh,40vw)] relative overflow-hidden animate-photo-reveal delay-800 pointer-events-auto group">
              <img 
                src="https://polo-pecan-73837341.figma.site/_assets/v11/8d44b25186ef45a5789c74668fb781cea4e1ff49.png" 
                alt="Happy dog eating treats" 
                className="w-full h-auto block object-cover group-hover:scale-101 transition-transform duration-700" 
                referrerPolicy="no-referrer"
              />
              <div 
                onClick={() => setIsRatingOpen(true)}
                className="absolute left-10 bottom-[clamp(40px,6vh,80px)] bg-white/90 hover:bg-white backdrop-blur-md px-5 py-3 rounded-2xl shadow-lg border border-white/50 flex items-center gap-3 animate-scale-in delay-1000 cursor-pointer transition-all hover:scale-105"
              >
                <div className="flex -space-x-3">
                  <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://polo-pecan-73837341.figma.site/_assets/v11/e62173d41f91350a59628e8a9a55ae078a886fb9.png?w=128" alt="Avatar" referrerPolicy="no-referrer" />
                  <div className="w-8 h-8 rounded-full bg-[#1a3d1a] border-2 border-white flex items-center justify-center text-white shadow-inner">
                    <Plus size={14} className="stroke-[3]" />
                  </div>
                </div>
                <div>
                  <p className="text-xl font-bold text-[#1a3d1a] leading-none">98K+</p>
                  <p className="text-xs text-gray-500 font-semibold mt-0.5">Happy Pets</p>
                </div>
              </div>
            </div>

            {/* Center Image Column (Tallest) */}
            <div className="flex-[1.265] max-h-[min(65vh,52vw)] relative overflow-hidden animate-photo-reveal delay-600 pointer-events-auto group">
              <img 
                src="https://polo-pecan-73837341.figma.site/_assets/v11/96745c4e72ad5c5208e53a885df797fd82cd854a.png?h=1024" 
                alt="Lovely golden puppy" 
                className="w-full h-auto block object-cover group-hover:scale-101 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-[clamp(40px,6vh,80px)] flex flex-col items-center text-center w-full max-w-md px-4 animate-fade-up delay-1100">
                <h2 className="font-serif-display text-white text-3xl md:text-4xl drop-shadow-lg mb-4 leading-tight tracking-tight">
                  Best Products for Your Pet
                </h2>
                <button 
                  onClick={handleExploreClick}
                  onMouseEnter={() => setIsExploreHovered(true)}
                  onMouseLeave={() => setIsExploreHovered(false)}
                  className="bg-[#E86A10] hover:bg-[#d45e0d] text-white font-medium text-xs md:text-sm px-6 py-3 rounded-full flex items-center gap-2 shadow-lg transition-all hover:scale-105 active:scale-95 group/btn"
                >
                  <span>Explore More</span>
                  <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right Image Column */}
            <div className="flex-1 max-h-[min(50vh,40vw)] relative overflow-hidden animate-photo-reveal delay-900 pointer-events-auto group">
              <img 
                src="https://polo-pecan-73837341.figma.site/_assets/v11/81bd2e7a66b58f3d8f3ad78fd1ebf01af8dfdee1.png" 
                alt="Cute kittens cuddled" 
                className="w-full h-auto block object-cover group-hover:scale-101 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div 
                onClick={() => setIsRatingOpen(true)}
                className="absolute right-10 bottom-[clamp(40px,6vh,80px)] bg-white/90 hover:bg-white backdrop-blur-md px-5 py-3 rounded-2xl shadow-lg border border-white/50 flex items-center gap-3 animate-scale-in delay-1200 cursor-pointer transition-all hover:scale-105"
              >
                <div className="w-10 h-10 rounded-full bg-[#E86A10]/10 flex items-center justify-center text-[#E86A10] shadow-inner">
                  <Star size={20} fill="#E86A10" className="stroke-none" />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-xl font-bold text-[#1a3d1a] leading-none">4.6</span>
                    <span className="text-xs text-gray-400 font-bold">/ 5.0</span>
                  </div>
                  <p className="text-xs text-gray-500 font-semibold mt-0.5">Top Rated Store</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ==================================================================== */}
        {/* B. TABLET HERO VIEW (md to lg) */}
        {/* ==================================================================== */}
        <div className="hidden md:block lg:hidden absolute inset-0 w-full h-full">
          
          {/* Tablet Heading */}
          <div className="relative flex flex-col items-center text-center z-20 px-6 pt-[5rem]">
            <h1 className="font-serif-display text-[#1a3d1a] text-6xl md:text-7xl leading-[0.95] tracking-tight text-shadow-glow">
              <span className="block overflow-hidden py-1">
                <span className="inline-block animate-word-pop delay-200">Everything</span>
              </span>
              <span className="block overflow-hidden py-1">
                <span className="inline-block animate-word-pop delay-350 mr-4">Your</span>
                <span className="inline-block animate-word-pop delay-450 mr-4">Pets</span>
                <span className="inline-block animate-word-pop delay-550">Love</span>
              </span>
            </h1>
          </div>

          {/* Left Product Card */}
          <div className="absolute top-[80px] left-4 w-[160px] z-25 animate-slide-in-left delay-600">
            <div 
              onClick={() => {
                setSelectedProduct(CATALOG[0]);
                setIsDetailOpen(true);
              }}
              className="relative rounded-xl overflow-hidden aspect-[260/257] group cursor-pointer shadow-md bg-white border border-[#1a3d1a]/5"
            >
              <img 
                src="https://polo-pecan-73837341.figma.site/_assets/v11/3e5158dad63d392ade022e81890edc9f54d750bc.png" 
                alt="Cozy Cat House" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <button className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-[#1a3d1a] hover:bg-[#2a5a2a] text-white flex items-center justify-center transition-all shadow-md">
                <ArrowUpRight size={14} />
              </button>
            </div>
            <div className="mt-2 text-left">
              <h3 className="text-xs text-gray-700 font-semibold truncate">Cozy Cat House</h3>
            </div>
          </div>

          {/* Right Video Card */}
          <div className="absolute top-[80px] right-4 w-[120px] z-25 animate-slide-in-right delay-700">
            <div 
              onClick={() => setIsVideoOpen(true)}
              className="relative rounded-xl overflow-hidden aspect-[177/287] group cursor-pointer shadow-md bg-white border border-[#1a3d1a]/5"
            >
              <img 
                src="https://polo-pecan-73837341.figma.site/_assets/v11/76be6ec3a93a703b15e9cc01e764a4e3f9d7d2c0.png" 
                alt="TikTok Review" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent flex flex-col items-center justify-end p-2 text-center pb-3">
                <button className="w-8 h-8 rounded-full bg-[#1a3d1a] hover:bg-[#2a5a2a] text-white flex items-center justify-center transition-all shadow-md hover:scale-110 mb-1">
                  <Play size={12} fill="white" className="ml-0.5" />
                </button>
                <p className="text-[10px] text-white font-medium leading-tight">Reviews</p>
              </div>
            </div>
          </div>

          {/* Bottom images (max-height constrained: left 44vh, center 55vh, right 44vh) */}
          <div className="absolute bottom-0 left-0 right-0 z-10 flex items-end justify-center w-full select-none pointer-events-none">
            
            {/* Left Column */}
            <div className="flex-1 max-h-[44vh] relative overflow-hidden animate-photo-reveal delay-800 pointer-events-auto">
              <img 
                src="https://polo-pecan-73837341.figma.site/_assets/v11/8d44b25186ef45a5789c74668fb781cea4e1ff49.png" 
                alt="Dog" 
                className="w-full h-auto block object-cover" 
                referrerPolicy="no-referrer"
              />
              <div 
                onClick={() => setIsRatingOpen(true)}
                className="absolute left-4 bottom-[48px] bg-white/95 backdrop-blur-md px-3 py-2 rounded-xl shadow-md border border-white/50 flex items-center gap-2 animate-scale-in delay-1000 cursor-pointer"
              >
                <div className="flex -space-x-2">
                  <img className="w-6 h-6 rounded-full border border-white object-cover" src="https://polo-pecan-73837341.figma.site/_assets/v11/e62173d41f91350a59628e8a9a55ae078a886fb9.png?w=128" alt="Avatar" referrerPolicy="no-referrer" />
                  <div className="w-6 h-6 rounded-full bg-[#1a3d1a] border border-white flex items-center justify-center text-white">
                    <Plus size={10} className="stroke-[2.5]" />
                  </div>
                </div>
                <div>
                  <p className="text-sm font-extrabold text-[#1a3d1a] leading-none">98K+</p>
                </div>
              </div>
            </div>

            {/* Center Column */}
            <div className="flex-[1.265] max-h-[55vh] relative overflow-hidden animate-photo-reveal delay-600 pointer-events-auto">
              <img 
                src="https://polo-pecan-73837341.figma.site/_assets/v11/96745c4e72ad5c5208e53a885df797fd82cd854a.png?h=1024" 
                alt="Main" 
                className="w-full h-auto block object-cover" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-[48px] flex flex-col items-center text-center w-full px-4 animate-fade-up delay-1100">
                <h2 className="font-serif-display text-white text-2xl md:text-3xl drop-shadow-md mb-2.5 leading-tight font-bold">
                  Best Products for Your Pet
                </h2>
                <button 
                  onClick={handleExploreClick}
                  onMouseEnter={() => setIsExploreHovered(true)}
                  onMouseLeave={() => setIsExploreHovered(false)}
                  className="bg-[#E86A10] hover:bg-[#d45e0d] text-white font-semibold text-xs px-5 py-2.5 rounded-full flex items-center gap-1.5 shadow-md active:scale-95"
                >
                  <span>Explore More</span>
                  <ArrowRight size={12} />
                </button>
              </div>
            </div>

            {/* Right Column */}
            <div className="flex-1 max-h-[44vh] relative overflow-hidden animate-photo-reveal delay-900 pointer-events-auto">
              <img 
                src="https://polo-pecan-73837341.figma.site/_assets/v11/81bd2e7a66b58f3d8f3ad78fd1ebf01af8dfdee1.png" 
                alt="Cats" 
                className="w-full h-auto block object-cover" 
                referrerPolicy="no-referrer"
              />
              <div 
                onClick={() => setIsRatingOpen(true)}
                className="absolute right-4 bottom-[48px] bg-white/95 backdrop-blur-md px-3 py-2 rounded-xl shadow-md border border-white/50 flex items-center gap-2 animate-scale-in delay-1200 cursor-pointer"
              >
                <div className="w-6 h-6 rounded-full bg-[#E86A10]/10 flex items-center justify-center text-[#E86A10]">
                  <Star size={12} fill="#E86A10" className="stroke-none" />
                </div>
                <div>
                  <span className="text-sm font-extrabold text-[#1a3d1a] leading-none">4.6</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ==================================================================== */}
        {/* C. MOBILE HERO VIEW (below md) */}
        {/* ==================================================================== */}
        <div className="block md:hidden absolute inset-0 w-full h-full flex flex-col justify-between overflow-hidden p-3 pt-4">
          
          {/* Top Section */}
          <div className="text-center px-1 shrink-0">
            <h1 className="font-serif-display text-[#1a3d1a] text-[36px] leading-[1] tracking-tight animate-word-pop delay-200 font-semibold">
              Everything Your Pets Love
            </h1>
            <p className="text-[11px] text-gray-600 mt-2 max-w-[280px] mx-auto animate-fade-in delay-400 font-medium">
              Discover premium cozy houses, luxury beds, and treats curated especially for your furry family.
            </p>
            <div className="mt-3.5 flex justify-center animate-fade-up delay-500">
              <button 
                onClick={handleExploreClick}
                onMouseEnter={() => setIsExploreHovered(true)}
                onMouseLeave={() => setIsExploreHovered(false)}
                className="bg-[#E86A10] hover:bg-[#d45e0d] text-white font-bold text-xs px-5 py-2.5 rounded-full flex items-center gap-1.5 shadow-md active:scale-95"
              >
                <span>Explore More</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>

          {/* Two side-by-side cards */}
          <div className="flex gap-3 px-1 my-2 shrink-0">
            {/* Product Card */}
            <div 
              onClick={() => {
                setSelectedProduct(CATALOG[0]);
                setIsDetailOpen(true);
              }}
              className="flex-1 bg-white rounded-xl p-2 shadow-sm border border-[#1a3d1a]/5 flex flex-col justify-between cursor-pointer active:scale-98 transition-transform animate-slide-in-left delay-600"
            >
              <div className="relative rounded-lg overflow-hidden aspect-square bg-[#EFFDF0]">
                <img 
                  src="https://polo-pecan-73837341.figma.site/_assets/v11/3e5158dad63d392ade022e81890edc9f54d750bc.png" 
                  alt="Cozy Cat House" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-[#1a3d1a] text-white flex items-center justify-center shadow">
                  <ArrowUpRight size={11} className="stroke-[2.5]" />
                </div>
              </div>
              <div className="mt-1.5">
                <p className="text-[10px] text-gray-500 font-semibold truncate leading-none">Cozy Cat House</p>
              </div>
            </div>

            {/* Video Review Card */}
            <div 
              onClick={() => setIsVideoOpen(true)}
              className="flex-1 bg-white rounded-xl p-2 shadow-sm border border-[#1a3d1a]/5 flex flex-col justify-between cursor-pointer active:scale-98 transition-transform animate-slide-in-right delay-700"
            >
              <div className="relative rounded-lg overflow-hidden aspect-[3/4] bg-gray-50">
                <img 
                  src="https://polo-pecan-73837341.figma.site/_assets/v11/76be6ec3a93a703b15e9cc01e764a4e3f9d7d2c0.png" 
                  alt="TikTok Review" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col items-center justify-end p-1.5 text-center pb-2">
                  <div className="w-6 h-6 rounded-full bg-[#1a3d1a] text-white flex items-center justify-center mb-1 shadow-md">
                    <Play size={10} fill="white" className="ml-0.5" />
                  </div>
                  <p className="text-[9px] text-white font-bold leading-none">Video Reviews</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Bar Row */}
          <div className="bg-white/90 backdrop-blur-sm mx-1 py-2 px-3 rounded-xl border border-white/60 flex items-center justify-between shadow-sm shrink-0 animate-scale-in delay-1000">
            <div 
              onClick={() => setIsRatingOpen(true)}
              className="flex items-center gap-2 cursor-pointer active:opacity-80"
            >
              <div className="flex -space-x-2">
                <img className="w-5.5 h-5.5 rounded-full border border-white object-cover" src="https://polo-pecan-73837341.figma.site/_assets/v11/e62173d41f91350a59628e8a9a55ae078a886fb9.png?w=128" alt="Avatar" referrerPolicy="no-referrer" />
                <div className="w-5.5 h-5.5 rounded-full bg-[#1a3d1a] border border-white flex items-center justify-center text-white">
                  <Plus size={8} className="stroke-[3]" />
                </div>
              </div>
              <p className="text-[11px] font-bold text-[#1a3d1a]">98K+ Happy Pets</p>
            </div>
            
            <div className="h-4 w-px bg-gray-200"></div>

            <div 
              onClick={() => setIsRatingOpen(true)}
              className="flex items-center gap-1 cursor-pointer active:opacity-80"
            >
              <Star size={11} fill="#E86A10" className="text-[#E86A10] stroke-none" />
              <span className="text-[11px] font-bold text-[#1a3d1a]">4.6 Rating</span>
            </div>
          </div>

          {/* Bottom Images Flex (no constraint max-height) */}
          <div className="flex items-end w-full flex-1 max-h-[22vh] overflow-hidden select-none pointer-events-none mt-2 animate-photo-reveal delay-600">
            <img src="https://polo-pecan-73837341.figma.site/_assets/v11/8d44b25186ef45a5789c74668fb781cea4e1ff49.png" alt="Happy dog" className="flex-1 w-full object-cover max-h-full block" referrerPolicy="no-referrer" />
            <img src="https://polo-pecan-73837341.figma.site/_assets/v11/96745c4e72ad5c5208e53a885df797fd82cd854a.png?h=1024" alt="Cute puppy" className="flex-[1.265] w-full object-cover max-h-full block" referrerPolicy="no-referrer" />
            <img src="https://polo-pecan-73837341.figma.site/_assets/v11/81bd2e7a66b58f3d8f3ad78fd1ebf01af8dfdee1.png" alt="Kittens" className="flex-1 w-full object-cover max-h-full block" referrerPolicy="no-referrer" />
          </div>

        </div>

      </main>

      {/* ==================================================================== */}
      {/* PET CARE GUIDE & TIPS SECTION */}
      {/* ==================================================================== */}
      <section id="pet-care-guide" className="w-full py-20 px-6 md:px-12 bg-[#FAFDF9] border-t border-[#1a3d1a]/5 relative z-30 overflow-hidden">
        
        {/* Ambient background YouTube video strictly for this section */}
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0 select-none">
          <iframe
            src="https://www.youtube.com/embed/oD2OrBjqVtY?autoplay=1&mute=1&controls=0&loop=1&playlist=oD2OrBjqVtY&playsinline=1&showinfo=0&rel=0&iv_load_policy=3"
            title="Ambient Section Video"
            className="absolute top-1/2 left-1/2 w-[250vw] h-[250vh] -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full object-cover opacity-[0.30]"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            style={{ border: 'none' }}
          ></iframe>
          <div className="absolute inset-0 bg-[#FAFDF9]/50 backdrop-blur-[0.5px]"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in">
            <span className="text-xs font-bold tracking-widest text-[#E86A10] uppercase bg-[#E86A10]/10 px-3.5 py-1.5 rounded-full inline-block mb-4">
              Pet Wisdom Hub
            </span>
            <h2 className="font-serif-display text-4xl md:text-5xl text-[#1a3d1a] leading-tight tracking-tight">
              Essential Guide to Happy, Thriving Pets
            </h2>
            <div className="w-16 h-1 bg-[#E86A10] mx-auto my-6 rounded-full"></div>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              Our furry family members rely entirely on us for their physical wellness and emotional happiness. Here is a curated guide of vital elements to keep in mind every single day.
            </p>
          </div>

          {/* Interactive Care Grid (Bento Box style) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            
            {/* 1. Nutrition Card */}
            <div className="bg-[#EFFDF0]/90 backdrop-blur-md border border-[#1a3d1a]/5 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#1a3d1a] shadow-sm mb-5">
                  <Apple size={24} className="stroke-[2]" />
                </div>
                <h3 className="text-xl font-bold text-[#1a3d1a] mb-3">Optimal Nutrition</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  A balanced diet customized for their age, breed, and activity level is the foundation of lifelong health. 
                </p>
                <ul className="space-y-2 text-xs text-gray-700 font-medium">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E86A10]"></span>
                    Always provide clean, fresh running water.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E86A10]"></span>
                    Measure portions to prevent excessive weight gain.
                  </li>
                  <li className="flex items-center gap-2 text-red-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                    Strictly avoid chocolate, grapes, and onions.
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center text-xs text-gray-500 font-bold uppercase tracking-wider">
                Category: Physical Health
              </div>
            </div>

            {/* 2. Cozy Haven Card */}
            <div className="bg-white/90 backdrop-blur-md border border-[#1a3d1a]/5 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#E86A10] shadow-sm mb-5">
                  <Heart size={24} className="stroke-[2]" />
                </div>
                <h3 className="text-xl font-bold text-[#1a3d1a] mb-3">Safe & Cozy Haven</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Pets need a safe zone that protects them from external stressors, cold drafts, and loud noises.
                </p>
                <ul className="space-y-2 text-xs text-gray-700 font-medium">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1a3d1a]"></span>
                    Provide an insulated, comfortable bed or house.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1a3d1a]"></span>
                    Ensure the sleeping area remains draft-free.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1a3d1a]"></span>
                    Keep dangerous chemicals and cords completely hidden.
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center text-xs text-gray-500 font-bold uppercase tracking-wider">
                Category: Comfort & Safety
              </div>
            </div>

            {/* 3. Mind & Motion Card */}
            <div className="bg-[#EFFDF0]/90 backdrop-blur-md border border-[#1a3d1a]/5 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#1a3d1a] shadow-sm mb-5">
                  <Sparkles size={24} className="stroke-[2]" />
                </div>
                <h3 className="text-xl font-bold text-[#1a3d1a] mb-3">Mind & Motion</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Mental boredom is as draining as physical exhaustion. Engaging play prevents anxiety and destructive behaviors.
                </p>
                <ul className="space-y-2 text-xs text-gray-700 font-medium">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E86A10]"></span>
                    Dedicate 15–30 minutes to interactive playtime daily.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E86A10]"></span>
                    Utilize puzzle feeders to stimulate natural curiosity.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E86A10]"></span>
                    Rotate toys regularly to keep them fresh and exciting.
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center text-xs text-gray-500 font-bold uppercase tracking-wider">
                Category: Activity & Mind
              </div>
            </div>

          </div>

          {/* Interactive Section: Daily Care Checklist & Tip Generator */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12 bg-white/90 backdrop-blur-md rounded-3xl p-8 border border-gray-100 shadow-sm relative overflow-hidden">
            
            {/* Checklist */}
            <div className="relative">
              <div className="flex items-center gap-2.5 mb-6">
                <BookOpen size={20} className="text-[#E86A10]" />
                <h3 className="text-lg font-bold text-[#1a3d1a]">Daily Care Commitment Checklist</h3>
              </div>
              <p className="text-xs text-gray-400 font-bold mb-3 uppercase tracking-wider">Check off as you complete today:</p>
              
              {/* Pet Parent Score Progress Tracker */}
              <div className="mb-6 bg-[#EFFDF0] p-4 rounded-2xl border border-[#1a3d1a]/5 flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs font-bold text-[#1a3d1a]">
                  <span>Today's Pet Parent Commitment</span>
                  <span>{completedCount * 20}% Score 🐾</span>
                </div>
                <div className="w-full bg-white/80 h-3 rounded-full overflow-hidden border border-gray-100">
                  <div 
                    className="h-full bg-gradient-to-r from-[#1a3d1a] to-[#E86A10] transition-all duration-500 rounded-full"
                    style={{ width: `${completedCount * 20}%` }}
                  />
                </div>
                <span className="text-[10px] text-gray-500 font-medium">
                  {completedCount === 0 && "Let's start taking care of our companion! 👍"}
                  {completedCount > 0 && completedCount < 3 && "Great start! Your companion says thank you! ❤️"}
                  {completedCount >= 3 && completedCount < 5 && "Almost there! You're an amazing pet parent! ✨"}
                  {completedCount === 5 && "🐾 Super Pet Parent Certified! All requirements satisfied! 🎉"}
                </span>
              </div>

              <div className="space-y-3">
                {[
                  { text: "Refilled all water bowls with cold, fresh water." },
                  { text: "Checked resting spots/beds for clean linens and proper warmth." },
                  { text: "Gave them high-quality food measured to correct portions." },
                  { text: "Spent at least 20 minutes playing and grooming together." },
                  { text: "Inspected ears, teeth, and paws for any signs of irritation." }
                ].map((item, idx) => (
                  <label 
                    key={idx} 
                    onClick={() => handleToggleTask(idx)}
                    className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all duration-300 ${
                      checkedTasks[idx] 
                        ? "bg-[#EFFDF0]/75 border-[#1a3d1a]/20 shadow-inner translate-x-1" 
                        : "bg-[#FAFDF9] border-gray-100 shadow-sm hover:bg-white hover:border-gray-200"
                    }`}
                  >
                    <input 
                      type="checkbox" 
                      checked={checkedTasks[idx]}
                      onChange={() => {}} // handled by parent click
                      className="mt-0.5 rounded border-gray-300 text-[#1a3d1a] focus:ring-[#1a3d1a] w-4.5 h-4.5 accent-[#1a3d1a] pointer-events-none" 
                    />
                    <span className={`text-xs md:text-sm font-medium leading-normal transition-all ${
                      checkedTasks[idx] ? "text-gray-500 line-through" : "text-gray-700"
                    }`}>
                      {item.text}
                    </span>
                  </label>
                ))}
              </div>

              {/* Complete Celebration Modal Overlay */}
              {isCelebrationVisible && (
                <div className="absolute inset-0 bg-[#1a3d1a]/95 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center p-6 text-center text-white z-20 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-[#E86A10] flex items-center justify-center text-white text-3xl shadow-lg mb-4 animate-bounce">
                    🐾
                  </div>
                  <h4 className="font-serif-display text-xl md:text-2xl mb-2 text-[#EFFDF0]">Super Pet Parent Certified!</h4>
                  <p className="text-xs text-gray-300 max-w-sm mb-5 leading-relaxed">
                    You completed all 5 daily commitment points! Your companion is sending a giant digital cuddle. Keep up the extraordinary care!
                  </p>
                  <button 
                    onClick={() => setCheckedTasks([false, false, false, false, false])}
                    className="bg-white hover:bg-[#EFFDF0] text-[#1a3d1a] font-bold text-xs px-5 py-2.5 rounded-full shadow transition-all active:scale-95"
                  >
                    Reset & Start Fresh
                  </button>
                </div>
              )}
            </div>

            {/* Care Wisdom Tip Generator & Soundboard */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-6">
                  <Smile size={20} className="text-[#1a3d1a]" />
                  <h3 className="text-lg font-bold text-[#1a3d1a]">Interactive Care Wisdom & Sounds</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Click the button below to retrieve random care wisdom insights and scientific quick facts to help you better understand your companion.
                </p>

                {/* Generated Wisdom Display */}
                <div className="bg-[#EFFDF0] border border-[#1a3d1a]/5 p-5 rounded-2xl shadow-inner min-h-[110px] flex flex-col justify-between transition-all">
                  <p className="text-[#1a3d1a] font-serif-display text-base md:text-lg italic leading-relaxed">
                    "{currentTip}"
                  </p>
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block mt-3">
                    Insight category: {currentTipCategory}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex">
                <button 
                  onClick={handleNextTip}
                  className="bg-[#1a3d1a] hover:bg-[#2a5a2a] text-white font-semibold text-xs px-5 py-3 rounded-full flex items-center gap-2 shadow-md transition-all active:scale-95"
                >
                  <Sparkles size={14} />
                  <span>Reveal Next Tip</span>
                </button>
              </div>

              {/* Soundboard widget */}
              <div className="mt-6 border-t border-gray-100 pt-5">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles size={15} className="text-[#E86A10]" />
                  <p className="text-xs font-bold text-[#1a3d1a] uppercase tracking-wider">Playful Pet Soundboard</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { type: 'bark', label: 'Woof Bark 🐕', color: 'hover:bg-amber-50 border-amber-100 text-amber-800' },
                    { type: 'meow', label: 'Cute Meow 🐈', color: 'hover:bg-orange-50 border-orange-100 text-orange-800' },
                    { type: 'squeak', label: 'Squeaky Toy 🦴', color: 'hover:bg-red-50 border-red-100 text-red-800' },
                    { type: 'purr', label: 'Cozy Purr 🐾', color: 'hover:bg-emerald-50 border-emerald-100 text-emerald-800' }
                  ].map((btn) => (
                    <button
                      key={btn.type}
                      onClick={() => playPetSound(btn.type as any)}
                      className={`border border-gray-150 bg-white ${btn.color} text-[11px] font-bold py-2.5 px-3 rounded-xl transition-all shadow-sm active:scale-95 text-center flex items-center justify-center gap-1 cursor-pointer`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ==================================================================== */}
      {/* COZYPAWS USER JOURNEY & UTILITY SECTIONS */}
      {/* ==================================================================== */}
      <HowItWorks />
      <Testimonials />
      <BlogPreview />
      <NewsletterFooter />

      {/* ==================================================================== */}
      {/* OVERLAY & DRAWER MODALS */}
      {/* ==================================================================== */}
      
      {/* 1. Global Search Panel overlay */}
      <SearchOverlay 
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={CATALOG}
        onSelectProduct={(p) => {
          setSelectedProduct(p);
          setIsDetailOpen(true);
        }}
      />

      {/* 2. Side Sliding Shopping Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* 3. Product Info Detail Modal */}
      <ProductDetailModal 
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        product={selectedProduct}
        onAddToCart={handleAddToCart}
        onToggleFavorite={handleToggleFavorite}
        isFavorited={isFavorited(selectedProduct)}
      />

      {/* 4. Social Video Reel Theatre Modal */}
      <VideoReviewModal 
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoUrl="https://polo-pecan-73837341.figma.site/_assets/v11/76be6ec3a93a703b15e9cc01e764a4e3f9d7d2c0.png"
      />

      {/* 5. Store Rating reputation / testimonials breakdown modal */}
      <RatingBreakdownModal 
        isOpen={isRatingOpen}
        onClose={() => setIsRatingOpen(false)}
      />

      {/* 6. Animated Peeking Dog Character Graphic - Breaking the Fourth Wall! */}
      <div 
        className={`fixed right-0 top-[65%] -translate-y-1/2 z-50 pointer-events-none transition-all duration-500 ease-out transform ${
          isExploreHovered 
            ? "translate-x-0 opacity-100" 
            : "translate-x-[110px] opacity-90"
        }`}
      >
        <svg 
          width="160" 
          height="150" 
          viewBox="0 0 160 150" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-lg"
        >
          {/* Dog Tail - visible even when mostly translated out! */}
          <path 
            d="M 60 100 C 45 102, 10 90, 15 72 C 16 65, 24 67, 24 74 C 21 84, 45 88, 60 88 Z" 
            fill="#D4732E" 
            className={isExploreHovered ? "animate-tail-wag" : ""}
          />
          
          {/* Main Body Background */}
          <ellipse cx="110" cy="95" rx="35" ry="25" fill="#E88A43" />
          
          {/* Soft White chest patch */}
          <ellipse cx="105" cy="95" rx="20" ry="15" fill="#FFF3E3" />

          {/* Dog Head */}
          <circle cx="85" cy="75" r="30" fill="#E88A43" />
          
          {/* Snout patch */}
          <ellipse cx="73" cy="84" rx="14" ry="10" fill="#FFF3E3" />
          
          {/* Cute Nose */}
          <polygon points="68,79 76,79 72,84" fill="#2C1B11" />
          <path d="M 72 84 L 72 89 C 72 91, 74 92, 76 92 M 72 89 C 72 91, 70 92, 68 92" stroke="#2C1B11" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          
          {/* Left Floppy Ear */}
          <path 
            d="M 60 60 C 50 60, 42 75, 46 86 C 48 90, 56 90, 58 82 Z" 
            fill="#D4732E" 
            className={isExploreHovered ? "animate-ear-flop-left" : ""}
          />
          
          {/* Right Floppy Ear */}
          <path 
            d="M 110 60 C 120 60, 128 75, 124 86 C 122 90, 114 90, 112 82 Z" 
            fill="#D4732E" 
            className={isExploreHovered ? "animate-ear-flop-right" : ""}
          />

          {/* Eyes looking directly at the user (breaking 4th wall!) */}
          <circle cx="70" cy="66" r="4.5" fill="#2C1B11" />
          <circle cx="92" cy="66" r="4.5" fill="#2C1B11" />
          
          {/* Eye Highlights */}
          <circle cx="68.5" cy="64.5" r="1.5" fill="white" />
          <circle cx="90.5" cy="64.5" r="1.5" fill="white" />

          {/* Cute Eyebrows */}
          <path d="M 65 59 C 68 56, 73 57, 75 59" stroke="#2C1B11" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M 87 59 C 89 56, 94 57, 97 59" stroke="#2C1B11" strokeWidth="1.5" strokeLinecap="round" fill="none" />

          {/* Front Paws grabbing the screen edge */}
          <rect x="135" y="55" width="25" height="16" rx="8" fill="#FFF3E3" stroke="#D4732E" strokeWidth="1.5" />
          <rect x="135" y="90" width="25" height="16" rx="8" fill="#FFF3E3" stroke="#D4732E" strokeWidth="1.5" />
          
          {/* Paw Details (Claws) */}
          <line x1="148" y1="55" x2="148" y2="71" stroke="#D4732E" strokeWidth="1" />
          <line x1="153" y1="55" x2="153" y2="71" stroke="#D4732E" strokeWidth="1" />
          <line x1="148" y1="90" x2="148" y2="106" stroke="#D4732E" strokeWidth="1" />
          <line x1="153" y1="90" x2="153" y2="106" stroke="#D4732E" strokeWidth="1" />
        </svg>
      </div>

    </div>
  );
}
