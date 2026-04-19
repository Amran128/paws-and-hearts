import { motion } from "motion/react";
import { Heart, Search, Menu } from "lucide-react";

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 glass"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer">
          <span className="font-display italic font-bold text-2xl text-orange-500 tracking-tight">Paws &amp; Tales.</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {["Adopt", "Our Mission", "Success Stories", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-[14px] font-medium text-stone-900 uppercase letter-spacing-[1px] hover:text-orange-500 transition-colors">
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="hidden md:flex items-center justify-center p-2 text-stone-600 hover:text-orange-500 hover:bg-orange-50 rounded-full transition-colors outline-none">
            <Search size={20} />
          </motion.button>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="hidden md:flex cta-btn px-[24px] py-[10px] text-[13px] outline-none">
            Donate
          </motion.button>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="md:hidden text-stone-900 p-2 outline-none">
            <Menu size={24} />
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
}
