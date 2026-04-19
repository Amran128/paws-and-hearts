import { motion } from "motion/react";
import { Quote } from "lucide-react";

export function SuccessStories() {
  const stories = [
    {
      name: "Sarah & Max",
      quote: "Max was so shy when we first met, but within weeks he blossomed. Adopting him was the best decision of my life.",
      image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&q=80&w=600"
    },
    {
      name: "The Miller Family",
      quote: "We were looking for a playmate for our kids, and Luna fit right in perfectly. The shelter guided us through everything step-by-step.",
      image: "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <section id="success-stories" className="py-24 px-6 bg-stone-100/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-[12px] font-bold text-orange-500 uppercase tracking-[3px] mb-4 block">Happy Tails</span>
            <h2 className="font-display text-4xl md:text-[48px] font-normal text-stone-900 leading-[1.1]">Love already <br/> found a way.</h2>
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="cta-btn px-[24px] py-[12px] text-[14px] outline-none">Read More Stories</motion.button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {stories.map((story, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -5 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.2, duration: 0.6, type: "spring", bounce: 0.3 }}
              className="bg-white p-8 md:p-10 rounded-[32px] soft-shadow flex flex-col sm:flex-row gap-8 items-center cursor-pointer transition-shadow hover:shadow-lg"
            >
              <div className="w-32 h-32 md:w-36 md:h-36 shrink-0 rounded-[24px] overflow-hidden bg-orange-100">
                <img src={story.image} alt={story.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="relative">
                <Quote className="absolute -top-6 -left-4 text-orange-100 w-12 h-12 -z-10 rotate-180" strokeWidth={1} />
                <p className="font-display italic text-[18px] md:text-[20px] text-stone-600 mb-6 leading-[1.5]">"{story.quote}"</p>
                <div className="text-[12px] font-bold uppercase tracking-[1.5px] text-orange-500">{story.name}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
