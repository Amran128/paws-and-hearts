import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-8 items-center">
        
        {/* Text Content */}
        <div className="flex flex-col items-start z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[12px] uppercase tracking-[3px] text-orange-500 font-bold mb-4 block"
          >
            Every Soul Deserves a Story
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-[64px] font-display font-normal leading-[1.1] text-balance text-stone-900 mb-6"
          >
            Love has four paws &amp; <br className="hidden md:block" />
            a wet nose.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-[18px] leading-[1.6] text-stone-600 mb-8 max-w-[440px] text-balance"
          >
            We match forgotten hearts with forever homes. Discover the emotional journey of adoption and find the companion who is waiting just for you.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row w-full sm:w-auto"
          >
            <motion.button 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }} 
              className="cta-btn px-[36px] py-[18px] text-[16px] inline-flex items-center justify-center gap-2 outline-none"
            >
              Start Your Story <ArrowRight size={18} />
            </motion.button>
          </motion.div>
        </div>

        {/* Images Grid */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[500px] flex justify-center items-center w-full"
        >
          <motion.div 
            animate={{ 
              scale: [1, 1.05, 1],
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[300px] h-[300px] rounded-full top-[10%] right-[10%] z-0" 
            style={{ background: 'radial-gradient(circle, var(--color-orange-100) 0%, transparent 70%)' }}
          ></motion.div>
          
          <motion.div 
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-[340px] h-[440px] pill-mask overflow-hidden shadow-sm"
          >
            <img 
              src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=1200" 
              alt="Happy golden retrievers" 
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.8, delay: 0.8, type: "spring" }}
            className="absolute bottom-[52px] left-8 md:-left-[8px] bg-white p-4 rounded-[16px] shadow-[0_10px_30px_rgba(0,0,0,0.05)] z-20 cursor-pointer"
          >
            <p className="text-[12px] font-semibold text-orange-500 tracking-wider">SUCCESS STORY</p>
            <p className="text-[14px] italic mt-1 text-stone-900">"Bello changed my life..."</p>
          </motion.div>
          
          {/* Decorative element */}
          <motion.div 
            animate={{ 
              y: [-5, 5, -5],
              rotate: [12, 16, 12]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[20%] right-[30%] text-[40px] text-orange-500 opacity-15 font-serif z-0 select-none"
          >
            ♥
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
