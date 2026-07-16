import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

interface Article {
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  delay: string;
}

export default function BlogPreview() {
  const articles: Article[] = [
    {
      title: "5 Signs Your Dog Needs More Daily Exercise",
      category: "Fitness & Play",
      date: "July 12, 2026",
      readTime: "5 min read",
      excerpt: "Is your dog behaving restlessly or chewing furniture? Learn how expanding their activity schedules can solve behavioral issues and foster healthy sleep.",
      image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80",
      delay: "delay-100",
    },
    {
      title: "A Beginner's Guide to Stress-Free Cat Grooming",
      category: "Grooming Tips",
      date: "July 8, 2026",
      readTime: "4 min read",
      excerpt: "Brushing luxurious coats, clipping sharp claws safely, and cleaning ears. Master the gentle techniques that keep felines feeling clean without the anxiety.",
      image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80",
      delay: "delay-200",
    },
    {
      title: "How to Choose the Right Sitter for Your Next Trip",
      category: "Travel Care",
      date: "June 28, 2026",
      readTime: "6 min read",
      excerpt: "Entrusting your companion's happiness to someone else is a big decision. Here is the ultimate checklist of qualifications, insurance, and background checks to review.",
      image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=600&q=80",
      delay: "delay-300",
    },
  ];

  return (
    <section id="blog-preview" className="w-full bg-white py-24 px-6 md:px-12 relative z-30 border-t border-[#1a3d1a]/5">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div className="text-left">
            <span className="text-xs font-bold tracking-widest text-[#E86A10] uppercase bg-[#E86A10]/10 px-3.5 py-1.5 rounded-full inline-block mb-3 animate-fade-in">
              CozyPaws Journal 📚
            </span>
            <h2 className="font-serif-display text-4xl md:text-5xl text-[#1a3d1a] leading-tight">
              Pet Care Tips & Articles
            </h2>
          </div>
          
          {/* Desktop link */}
          <button className="hidden md:flex items-center gap-2 text-sm font-bold text-[#1a3d1a] hover:text-[#E86A10] transition-colors duration-250 group pb-1 border-b border-transparent hover:border-[#E86A10] cursor-pointer">
            <span>View All Articles</span>
            <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((art, index) => (
            <ScrollReveal
              key={index}
              animationClass="animate-fade-up"
              delayClass={art.delay}
              className="group cursor-pointer flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-[#1a3d1a]/5 shadow-sm mb-5 bg-gray-50">
                <img
                  src={art.image}
                  alt={art.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                
                {/* Category Pill */}
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-[#1a3d1a] text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-sm">
                  {art.category}
                </span>
              </div>

              {/* Date / Read Time */}
              <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 mb-2">
                <span>{art.date}</span>
                <span>•</span>
                <span>{art.readTime}</span>
              </div>

              {/* Title */}
              <h3 className="font-semibold text-lg md:text-xl text-[#1a3d1a] line-clamp-2 leading-snug mb-3 group-hover:text-[#E86A10] transition-colors duration-250">
                {art.title}
              </h3>

              {/* Excerpt */}
              <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 mt-auto">
                {art.excerpt}
              </p>
            </ScrollReveal>
          ))}
        </div>

        {/* Mobile-only Link Button */}
        <div className="mt-12 text-center md:hidden">
          <button className="inline-flex items-center gap-2 bg-[#1a3d1a] hover:bg-[#2a5a2a] text-white font-bold text-xs px-6 py-3.5 rounded-full shadow-md transition-all active:scale-95 cursor-pointer">
            <span>View All Articles</span>
            <ArrowRight size={14} />
          </button>
        </div>

      </div>
    </section>
  );
}
