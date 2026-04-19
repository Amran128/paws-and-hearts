import { motion } from "motion/react";
import { Heart, ArrowRight } from "lucide-react";

export function CtaSection() {
  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto bg-orange-500 rounded-[40px] p-12 md:p-20 relative overflow-hidden text-center soft-shadow">
        {/* Decorative pattern/circles instead of blurs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute -top-[150px] -right-[100px] w-[400px] h-[400px] rounded-full border border-white/20"></div>
          <div className="absolute -bottom-[200px] -left-[100px] w-[500px] h-[500px] rounded-full border border-white/10"></div>
          <div className="absolute top-[20%] left-[10%] text-[60px] text-white opacity-10 rotate-12 font-serif select-none">♥</div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-8 text-white backdrop-blur-sm">
            <Heart size={28} fill="currentColor" />
          </div>
          
          <h2 className="font-display text-4xl md:text-[56px] text-white font-normal leading-[1.1] mb-6">
            Ready to find your <br className="hidden md:block"/>
            <span className="italic text-orange-100">forever companion?</span>
          </h2>
          
          <p className="text-white/90 text-[16px] md:text-[18px] max-w-xl mx-auto mb-10 leading-[1.6]">
            Join thousands of happy families. Start your adoption journey today and give a deserving animal the home they've been waiting for.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-stone-900 text-white hover:bg-stone-800 px-[32px] py-[16px] rounded-full text-[15px] font-semibold flex items-center justify-center gap-2 shadow-md w-full sm:w-auto outline-none transition-colors">
              View Available Pets <ArrowRight size={18} />
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="border border-white/40 hover:border-white text-white px-[32px] py-[16px] rounded-full text-[15px] transition-colors font-medium w-full sm:w-auto outline-none">
              Become a Foster
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
