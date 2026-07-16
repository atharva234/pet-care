import { PawPrint, ClipboardList, Calendar, Heart } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function HowItWorks() {
  const steps = [
    {
      icon: PawPrint,
      title: "Tell Us About Your Pet",
      description: "Share your companion's details, routines, and specialized needs.",
      delay: "delay-100",
    },
    {
      icon: ClipboardList,
      title: "Choose a Care Plan",
      description: "Select from flexible sitting, grooming, or veterinary packages.",
      delay: "delay-200",
    },
    {
      icon: Calendar,
      title: "Book a Trusted Caregiver",
      description: "Schedule with a background-checked, fully certified professional.",
      delay: "delay-300",
    },
    {
      icon: Heart,
      title: "Relax — We've Got It Covered",
      description: "Receive real-time photo updates and complete clinical backing.",
      delay: "delay-400",
    },
  ];

  return (
    <section id="how-it-works" className="w-full bg-white py-24 px-6 md:px-12 relative z-30 border-t border-[#1a3d1a]/5">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-bold tracking-widest text-[#E86A10] uppercase bg-[#E86A10]/10 px-3.5 py-1.5 rounded-full inline-block mb-3 animate-fade-in">
            The Process 🐾
          </span>
          <h2 className="font-serif-display text-4xl md:text-5xl text-[#1a3d1a] leading-tight mb-4">
            How CozyPaws Works
          </h2>
          <p className="text-gray-600 text-base md:text-lg">
            Your simple pathway to premium, personalized companion attention and complete peace of mind.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative">
          {/* Horizontal dashed line for desktop */}
          <div className="absolute top-[36px] left-[12.5%] right-[12.5%] border-t-2 border-dashed border-[#1a3d1a]/15 -z-0 hidden md:block" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <ScrollReveal
                  key={index}
                  animationClass="animate-fade-up"
                  delayClass={step.delay}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Icon Circle */}
                  <div className="relative w-[72px] h-[72px] rounded-full bg-[#EFFDF0] border-2 border-[#1a3d1a]/10 flex items-center justify-center text-[#1a3d1a] mb-6 shadow-sm group-hover:scale-105 group-hover:border-[#E86A10]/30 transition-all duration-300">
                    <IconComponent size={28} className="stroke-[1.75]" />
                    
                    {/* Number Badge */}
                    <div className="absolute -top-1 -right-1 bg-[#E86A10] text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-sm">
                      {index + 1}
                    </div>
                  </div>

                  {/* Text Content */}
                  <h3 className="font-semibold text-lg text-[#1a3d1a] mb-2 group-hover:text-[#E86A10] transition-colors duration-200">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm max-w-[220px] leading-relaxed">
                    {step.description}
                  </p>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
