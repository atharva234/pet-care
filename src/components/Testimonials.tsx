import { Star } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

interface Testimonial {
  name: string;
  pet: string;
  quote: string;
  avatar: string;
  rating: number;
  delay: string;
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      name: "Sarah Jenkins",
      pet: "Owner of Milo, Golden Retriever",
      quote: "The sitter we booked through CozyPaws was absolutely incredible. They followed every single instruction for Milo and sent constant photo updates that gave us complete peace of mind!",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      delay: "delay-100",
    },
    {
      name: "Marcus Chen",
      pet: "Owner of Cleo, Tabby Cat",
      quote: "Finding reliable care for our elderly tabby, Cleo, was always a challenge. CozyPaws matched us with an experienced cat specialist who treated Cleo like royalty.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      delay: "delay-200",
    },
    {
      name: "Emily Watson",
      pet: "Owner of Barnaby, Angora Rabbit",
      quote: "Our rabbit Barnaby is quite nervous around new people, but his CozyPaws caregiver was so gentle, patient, and quiet. The daily logs were incredibly detailed and professional!",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      delay: "delay-300",
    },
    {
      name: "David Miller",
      pet: "Owner of Charlie, African Grey Parrot",
      quote: "Charlie is a bird with a big personality. The caregiver did an incredible job keeping him mentally stimulated, handled his complex diet, and kept everything tidy.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      delay: "delay-100",
    },
    {
      name: "Jessica Taylor",
      pet: "Owner of Bella & Max, Beagles",
      quote: "CozyPaws has changed how we travel. It's so easy to book background-checked sitters who genuinely love dogs. Our energetic pups were thoroughly exercised!",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      delay: "delay-200",
    },
    {
      name: "Robert Vance",
      pet: "Owner of Luna, Persian Cat",
      quote: "We booked the premium grooming and sitting combo for our fluffy cat, Luna. She came back looking absolutely pristine, happy, and fully relaxed. Ten out of ten service!",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      delay: "delay-300",
    },
  ];

  return (
    <section id="testimonials" className="w-full bg-[#EFFDF0] py-24 px-6 md:px-12 relative z-30 border-t border-[#1a3d1a]/5 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#E86A10] uppercase bg-[#E86A10]/10 px-3.5 py-1.5 rounded-full inline-block mb-3 animate-fade-in">
            Testimonials ✨
          </span>
          <h2 className="font-serif-display text-4xl md:text-5xl text-[#1a3d1a] leading-tight mb-4">
            Loved by Pets and Their People
          </h2>
          
          {/* Rating Strip */}
          <div className="flex items-center justify-center gap-2 mt-3 bg-white/65 backdrop-blur-sm w-fit mx-auto px-4 py-2 rounded-2xl border border-[#1a3d1a]/5 shadow-sm">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={15} className="fill-[#E86A10] text-[#E86A10]" />
              ))}
            </div>
            <span className="text-sm font-bold text-[#1a3d1a]">4.9 / 5.0</span>
            <span className="text-xs text-gray-500 font-medium">(2,300+ verified reviews)</span>
          </div>
        </div>

        {/* Testimonials Container */}
        {/* On mobile: horizontal scroll. On desktop: 2 rows of 3 columns */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 md:pb-0 md:grid md:grid-cols-3 md:gap-8 scrollbar-none">
          {testimonials.map((t, index) => (
            <ScrollReveal
              key={index}
              animationClass="animate-scale-in"
              delayClass={t.delay}
              className="min-w-[85vw] sm:min-w-[450px] md:min-w-0 snap-center"
            >
              <div className="bg-white rounded-3xl p-7 shadow-sm border border-[#1a3d1a]/5 flex flex-col justify-between h-full hover:shadow-md transition-shadow duration-300">
                <div>
                  {/* Star rating */}
                  <div className="flex items-center gap-0.5 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-[#E86A10] text-[#E86A10]" />
                    ))}
                  </div>
                  {/* Quote */}
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed italic mb-6">
                    "{t.quote}"
                  </p>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-100 pt-5 mt-auto">
                  {/* User Profile */}
                  <div className="flex items-center gap-3.5">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-full object-cover border border-[#1a3d1a]/5 bg-gray-50"
                    />
                    <div className="text-left">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-sm text-[#1a3d1a] leading-none">
                          {t.name}
                        </span>
                        {/* Verified Badge */}
                        <span className="inline-flex items-center justify-center bg-[#EFFDF0] border border-[#1a3d1a]/10 text-[#1a3d1a] w-4.5 h-4.5 rounded-full text-[10px] font-bold">
                          ✓
                        </span>
                      </div>
                      <span className="text-xs text-gray-500 font-medium block mt-1">
                        {t.pet}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
