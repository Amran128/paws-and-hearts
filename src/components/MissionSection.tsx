import { motion } from "motion/react";
import { HandHeart, ShieldCheck } from "lucide-react";

export function MissionSection() {
  return (
    <section id="our-mission" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center">
        {/* Image side */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative order-2 md:order-1"
        >
          <div className="relative z-10 aspect-[3/4] w-full max-w-[400px] mx-auto rounded-[170px_170px_20px_20px] overflow-hidden border-8 border-white soft-shadow bg-orange-100">
            <img 
              src="https://images.unsplash.com/photo-1510771463146-e89e6e86560e?auto=format&fit=crop&q=80&w=800" 
              alt="Happy rescue dog resting in nature outdoors" 
              className="w-full h-full object-cover object-center filter saturate-[1.1] contrast-[1.05]"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Background accent circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full z-0" style={{ background: 'radial-gradient(circle, var(--color-orange-100) 0%, transparent 70%)' }}></div>
          
          {/* Floating badge */}
          <motion.div 
            animate={{ 
              y: [-8, 8, -8],
              x: [0, 8, 0]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-12 -right-4 md:-right-8 bg-white p-5 rounded-[24px] soft-shadow z-20 flex items-start gap-4 max-w-[240px]"
          >
            <div className="bg-orange-50 text-orange-500 p-3 rounded-full shrink-0">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="font-display font-bold text-[18px] text-stone-900 leading-tight mb-1">No-Kill Facility</h4>
              <p className="text-[12px] text-stone-600 leading-snug">Every animal is safe with us until they find a home.</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Text side */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="order-1 md:order-2"
        >
          <span className="text-[12px] font-bold text-orange-500 uppercase tracking-[3px] mb-4 block">Our Mission</span>
          <h2 className="font-display text-4xl md:text-[48px] lg:text-[56px] font-normal text-stone-900 leading-[1.1] mb-6">
            Creating families, <br className="hidden lg:block"/>
            <span className="italic text-stone-600">one paw at a time.</span>
          </h2>
          
          <div className="space-y-6 text-[16px] text-stone-600 leading-[1.7] mb-10">
            <p>
              Founded on the belief that love knows no breed or age, Paws &amp; Tales is dedicated to rescuing, rehabilitating, and rehoming abandoned animals to caring families.
            </p>
            <p>
              We work tirelessly to provide an environment where every animal is treated with dignity. We offer medical care, behavioral support, and a safe haven until they find the family they were destined for.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 items-center">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="cta-btn px-[32px] py-[16px] text-[14px] outline-none">
              Learn Our History
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center gap-3 text-stone-900 hover:text-orange-500 transition-colors font-medium text-[14px] outline-none">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-500">
                <HandHeart size={20} />
              </div>
              Join our volunteers
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
