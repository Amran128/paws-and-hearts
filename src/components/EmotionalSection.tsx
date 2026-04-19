import { motion } from "motion/react";

export function EmotionalSection() {
  return (
    <section className="py-24 px-6 bg-orange-100 text-stone-900 selection:bg-orange-500 selection:text-white">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-display text-4xl md:text-[56px] font-normal leading-tight tracking-tight mb-8 text-balance">
            Every pet has a story. <br className="hidden md:block" />
            <span className="text-orange-500 italic">You</span> can write their next chapter.
          </h2>
          <p className="text-[18px] md:text-[20px] text-stone-600 max-w-2xl mx-auto leading-[1.6]">
            When you adopt, you're not just bringing home an animal. You're giving a second chance, offering a safe haven, and gaining a friend whose gratitude is measured in wagging tails and soft purrs.
          </p>
        </motion.div>
        
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-stone-200 pt-12">
          {[
            { label: "Pets Saved", value: "2.5K+" },
            { label: "Volunteers", value: "340" },
            { label: "Partner Shelters", value: "18" },
            { label: "Happy Years", value: "12" },
          ].map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col items-center"
            >
              <span className="text-3xl md:text-[40px] font-display font-normal text-stone-900 mb-2">{stat.value}</span>
              <span className="text-[12px] font-bold text-orange-500 uppercase tracking-[2px]">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
