import { motion } from "motion/react";
import { Search, FileText, HeartHandshake, Home } from "lucide-react";

export function ProcessSection() {
  const steps = [
    { icon: Search, title: "Find your match", desc: "Browse our listings and find a companion that fits your lifestyle." },
    { icon: FileText, title: "Submit application", desc: "Fill out a quick form so we can understand your home environment." },
    { icon: HeartHandshake, title: "Meet & Greet", desc: "Spend time with the pet to ensure it's a perfect connection." },
    { icon: Home, title: "Bring them home", desc: "Complete the adoption and welcome your new best friend." }
  ];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto border-t border-stone-200/50">
      <div className="text-center mb-16">
        <span className="text-[12px] font-bold text-orange-500 uppercase tracking-[3px] mb-4 block">Simple Steps</span>
        <h2 className="font-display text-4xl md:text-[48px] font-normal text-stone-900 mb-4 text-balance">The path to your new friend</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
        <div className="hidden md:block absolute top-[48px] left-[10%] right-[10%] h-[1px] bg-stone-200 z-0"></div>
        {steps.map((step, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.6 }}
            className="flex flex-col items-center text-center relative z-10"
          >
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-stone-50 soft-shadow flex items-center justify-center mb-6 border border-stone-100 text-orange-500 relative z-10">
                <step.icon size={32} strokeWidth={1.5} />
              </div>
            </div>
            <h4 className="font-display text-[22px] text-stone-900 mb-2">{step.title}</h4>
            <p className="text-[14px] text-stone-600 leading-[1.6] max-w-[240px]">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
