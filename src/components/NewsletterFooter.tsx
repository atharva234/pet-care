import React, { useState } from "react";
import { ArrowRight, Instagram, Facebook, Twitter, Youtube } from "lucide-react";

export default function NewsletterFooter() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setIsSubmitted(true);
      setEmail("");
    }
  };

  return (
    <div className="w-full bg-[#0e240e] relative z-30">
      
      {/* 1. Inset Newsletter Card */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 -translate-y-12">
        <div className="bg-[#1a3d1a] text-white rounded-[32px] p-8 md:p-14 shadow-xl border border-white/5 relative overflow-hidden">
          
          {/* Subtle Decorative Blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#E86A10] rounded-full filter blur-[120px] opacity-15 -mr-20 -mt-20 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#EFFDF0] rounded-full filter blur-[120px] opacity-10 -ml-20 -mb-20 pointer-events-none"></div>

          <div className="max-w-2xl mx-auto text-center relative z-10">
            <h2 className="font-serif-display text-3xl md:text-4xl text-[#EFFDF0] leading-tight mb-4">
              Get Pet Care Tips in Your Inbox
            </h2>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8">
              Join 15,000+ passionate pet parents receiving curated nutrition guides, veterinary wisdom, and exclusive seasonal product savings.
            </p>

            {isSubmitted ? (
              <div className="bg-[#EFFDF0]/10 border border-[#EFFDF0]/20 rounded-2xl p-5 text-center animate-scale-in">
                <span className="text-2xl mb-2 block">🐾</span>
                <h4 className="font-serif-display text-lg text-[#EFFDF0] font-semibold mb-1">Welcome to the pack!</h4>
                <p className="text-xs text-gray-200">
                  You've successfully subscribed. Check your inbox soon for your exclusive welcome gift & care guide.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-3 text-[10px] uppercase tracking-wider font-bold text-[#E86A10] hover:underline"
                >
                  Subscribe another email
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 rounded-full bg-white text-[#1a3d1a] placeholder-gray-400 px-6 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E86A10] font-medium"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#E86A10] hover:bg-[#d45e0d] text-white font-bold text-sm px-7 py-3.5 flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 group shrink-0 cursor-pointer"
                >
                  <span>Subscribe</span>
                  <ArrowRight size={15} className="transform group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}

            <p className="text-gray-400 text-[10px] mt-4">
              We care about your privacy. Unsubscribe at any time with a single click.
            </p>
          </div>
        </div>
      </div>

      {/* 2. Deep Green Footer Section */}
      <footer className="text-gray-300 pt-8 pb-12 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          
          {/* Top Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
            
            {/* Column 1 (Logo & Tagline - spans 2 cols on mobile) */}
            <div className="col-span-2 text-left">
              <img
                src="https://polo-pecan-73837341.figma.site/_assets/v11/0ae29d6d9628bede667f90d57bebe81b8f1ec2bf.svg"
                alt="CozyPaws Logo"
                referrerPolicy="no-referrer"
                className="w-[140px] md:w-[170px] h-auto object-contain mb-5 brightness-0 invert"
              />
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed max-w-sm mb-6">
                Curating premium care, custom resting havens, and single-ingredient organic nourishment to make your companions thrive.
              </p>
              
              {/* Social Icons */}
              <div className="flex items-center gap-3">
                {[
                  { icon: Instagram, href: "#instagram" },
                  { icon: Facebook, href: "#facebook" },
                  { icon: Twitter, href: "#twitter" },
                  { icon: Youtube, href: "#youtube" }
                ].map((social, idx) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={idx}
                      href={social.href}
                      onClick={(e) => e.preventDefault()}
                      className="bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white w-9 h-9 rounded-full flex items-center justify-center border border-white/5 transition-all shadow-sm"
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Column 2 - Shop */}
            <div className="text-left">
              <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-5">Shop</h4>
              <ul className="space-y-3 text-xs md:text-sm font-medium">
                {["All Products", "New Arrivals", "Best Sellers", "Gift Cards"].map((link) => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase().replace(/\s+/g, "-")}`} onClick={(e) => e.preventDefault()} className="hover:text-white text-gray-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 - Care Services */}
            <div className="text-left">
              <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-5">Care Services</h4>
              <ul className="space-y-3 text-xs md:text-sm font-medium">
                {["Pet Sitting", "Grooming", "Vet Consults", "Training"].map((link) => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase().replace(/\s+/g, "-")}`} onClick={(e) => e.preventDefault()} className="hover:text-white text-gray-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4 - Company */}
            <div className="text-left">
              <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-5">Company</h4>
              <ul className="space-y-3 text-xs md:text-sm font-medium">
                {["About Us", "Careers", "Blog", "Contact"].map((link) => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase().replace(/\s+/g, "-")}`} onClick={(e) => e.preventDefault()} className="hover:text-white text-gray-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Divider */}
          <div className="border-t border-white/10 pt-8 mt-12 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            
            {/* Copyright */}
            <div className="text-xs text-gray-500 font-medium">
              &copy; {new Date().getFullYear()} CozyPaws. All rights reserved. Made with love for happy tails.
            </div>

            {/* Trust Badges / Payment Icons */}
            <div className="flex items-center gap-2 opacity-50 select-none">
              <div className="bg-white/10 text-[10px] font-bold px-2 py-1 rounded border border-white/5 tracking-wider">VISA</div>
              <div className="bg-white/10 text-[10px] font-bold px-2 py-1 rounded border border-white/5 tracking-wider">MC</div>
              <div className="bg-white/10 text-[10px] font-bold px-2 py-1 rounded border border-white/5 tracking-wider">AMEX</div>
              <div className="bg-white/10 text-[10px] font-bold px-2 py-1 rounded border border-white/5 tracking-wider">PAYPAL</div>
            </div>

          </div>

        </div>
      </footer>
    </div>
  );
}
