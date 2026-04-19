import { Heart, Instagram, Twitter, Facebook } from "lucide-react";
import { motion } from "motion/react";

export function Footer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { strayChildren: 0.1, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <footer className="bg-stone-50 border-t border-stone-200 text-stone-600 pt-20 pb-12 px-6 relative overflow-hidden">
      {/* Faded background watermark */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 0.03, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute -bottom-10 right-0 font-display italic text-[200px] md:text-[280px] leading-none text-stone-900 select-none z-0 pointer-events-none"
      >
        P&amp;T.
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="max-w-7xl mx-auto relative z-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <motion.div variants={itemVariants} className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="font-display italic font-bold text-3xl text-orange-500 tracking-tight">Paws &amp; Tales.</span>
            </div>
            <p className="text-[14px] leading-[1.8] max-w-sm mb-8 text-stone-600">
              Dedicated to matching forgotten hearts with forever homes. Every soul deserves a story filled with love, warmth, and a wagging tail.
            </p>
            <div className="flex gap-4">
              <motion.a whileHover={{ y: -3 }} href="#" className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center hover:border-orange-500 hover:text-orange-500 transition-colors bg-white shadow-sm">
                <Instagram size={18} />
              </motion.a>
              <motion.a whileHover={{ y: -3 }} href="#" className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center hover:border-orange-500 hover:text-orange-500 transition-colors bg-white shadow-sm">
                <Facebook size={18} />
              </motion.a>
              <motion.a whileHover={{ y: -3 }} href="#" className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center hover:border-orange-500 hover:text-orange-500 transition-colors bg-white shadow-sm">
                <Twitter size={18} />
              </motion.a>
            </div>
          </motion.div>

          {/* Links Column 1 */}
          <motion.div variants={itemVariants}>
            <h4 className="font-display text-[22px] text-stone-900 mb-6 font-normal">Explore</h4>
            <ul className="space-y-4 text-[13px] font-semibold uppercase tracking-[1px]">
              <li className="relative group"><a href="#adopt" className="hover:text-orange-500 transition-colors relative z-10">Available Pets</a><div className="absolute left-0 bottom-0 w-0 h-[1px] bg-orange-500 transition-all duration-300 group-hover:w-[30px]"></div></li>
              <li className="relative group"><a href="#our-mission" className="hover:text-orange-500 transition-colors relative z-10">Our Mission</a><div className="absolute left-0 bottom-0 w-0 h-[1px] bg-orange-500 transition-all duration-300 group-hover:w-[30px]"></div></li>
              <li className="relative group"><a href="#success-stories" className="hover:text-orange-500 transition-colors relative z-10">Success Stories</a><div className="absolute left-0 bottom-0 w-0 h-[1px] bg-orange-500 transition-all duration-300 group-hover:w-[30px]"></div></li>
              <li className="relative group"><a href="#" className="hover:text-orange-500 transition-colors relative z-10">Volunteer</a><div className="absolute left-0 bottom-0 w-0 h-[1px] bg-orange-500 transition-all duration-300 group-hover:w-[30px]"></div></li>
            </ul>
          </motion.div>

          {/* Links Column 2 */}
          <motion.div variants={itemVariants}>
            <h4 className="font-display text-[22px] text-stone-900 mb-6 font-normal">Contact</h4>
            <ul className="space-y-4 text-[13px] font-semibold uppercase tracking-[1px]">
              <li className="relative group"><a href="#" className="hover:text-orange-500 transition-colors relative z-10">Get in Touch</a><div className="absolute left-0 bottom-0 w-0 h-[1px] bg-orange-500 transition-all duration-300 group-hover:w-[30px]"></div></li>
              <li className="relative group"><a href="#" className="hover:text-orange-500 transition-colors relative z-10">Adoption Forms</a><div className="absolute left-0 bottom-0 w-0 h-[1px] bg-orange-500 transition-all duration-300 group-hover:w-[30px]"></div></li>
              <li className="relative group"><a href="#" className="hover:text-orange-500 transition-colors relative z-10">Privacy Policy</a><div className="absolute left-0 bottom-0 w-0 h-[1px] bg-orange-500 transition-all duration-300 group-hover:w-[30px]"></div></li>
              <li className="relative group"><a href="#" className="hover:text-orange-500 transition-colors relative z-10">Terms of Service</a><div className="absolute left-0 bottom-0 w-0 h-[1px] bg-orange-500 transition-all duration-300 group-hover:w-[30px]"></div></li>
            </ul>
          </motion.div>
        </div>

        {/* Footer Bottom Line */}
        <motion.div variants={itemVariants} className="border-t border-stone-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[13px] font-medium text-stone-500">
          <div>
            &copy; {new Date().getFullYear()} Paws &amp; Tales Rescue. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            Crafted with <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}><Heart size={14} className="text-orange-500 fill-orange-500" /></motion.div> for the animals
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
