import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 bg-white border-t border-stone-200/50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center">
        {/* Text/Info Side */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[12px] font-bold text-orange-500 uppercase tracking-[3px] mb-4 block">Get in touch</span>
          <h2 className="font-display text-4xl md:text-[56px] font-normal text-stone-900 leading-[1.1] mb-6">
            Let's start your <br className="hidden md:block" />
            <span className="italic text-stone-600">adoption journey.</span>
          </h2>
          <p className="text-stone-600 text-[16px] leading-[1.7] mb-10 max-w-md">
            Have questions about a specific animal, our process, or how you can volunteer? Send us a message and our team will get back to you shortly.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-5">
              <div className="bg-stone-50 p-4 rounded-full border border-stone-100 text-orange-500 shrink-0 soft-shadow">
                <MapPin size={24} strokeWidth={1.5} />
              </div>
              <div className="pt-1">
                <h5 className="font-display text-[18px] text-stone-900 mb-1">Our Sanctuary</h5>
                <p className="text-[14px] text-stone-500 leading-relaxed">123 Rescue Lane, <br/> Portland, OR 97204</p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <div className="bg-stone-50 p-4 rounded-full border border-stone-100 text-orange-500 shrink-0 soft-shadow">
                <Mail size={24} strokeWidth={1.5} />
              </div>
              <div className="pt-1">
                <h5 className="font-display text-[18px] text-stone-900 mb-1">Email Us</h5>
                <p className="text-[14px] text-stone-500 leading-relaxed">hello@pawsandtales.org</p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <div className="bg-stone-50 p-4 rounded-full border border-stone-100 text-orange-500 shrink-0 soft-shadow">
                <Phone size={24} strokeWidth={1.5} />
              </div>
              <div className="pt-1">
                <h5 className="font-display text-[18px] text-stone-900 mb-1">Call Us</h5>
                <p className="text-[14px] text-stone-500 leading-relaxed">+1 (555) 123-4567</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form Side */}
        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="bg-stone-50 p-8 md:p-10 lg:p-12 rounded-[32px] border border-stone-200/60 relative overflow-hidden"
        >
          {/* Subtle decoration */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-orange-100/50 rounded-bl-[100px] z-0 pointer-events-none"></div>
          
          <form className="relative z-10 space-y-6">
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
               <div>
                 <label className="text-[12px] font-semibold text-stone-900 uppercase tracking-wide block mb-[10px]">First Name</label>
                 <input type="text" className="w-full bg-white border border-stone-200 rounded-2xl px-5 py-4 text-[14px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all shadow-sm" placeholder="Jane" />
               </div>
               <div>
                 <label className="text-[12px] font-semibold text-stone-900 uppercase tracking-wide block mb-[10px]">Last Name</label>
                 <input type="text" className="w-full bg-white border border-stone-200 rounded-2xl px-5 py-4 text-[14px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all shadow-sm" placeholder="Doe" />
               </div>
             </div>
             
             <div>
               <label className="text-[12px] font-semibold text-stone-900 uppercase tracking-wide block mb-[10px]">Email Address</label>
               <input type="email" className="w-full bg-white border border-stone-200 rounded-2xl px-5 py-4 text-[14px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all shadow-sm" placeholder="jane@example.com" />
             </div>

             <div>
               <label className="text-[12px] font-semibold text-stone-900 uppercase tracking-wide block mb-[10px]">Message</label>
               <textarea rows={4} className="w-full bg-white border border-stone-200 rounded-2xl px-5 py-4 text-[14px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all shadow-sm resize-none" placeholder="Tell us what you're looking for..."></textarea>
             </div>

             <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="button" className="w-full bg-stone-900 hover:bg-stone-800 text-white rounded-2xl py-4 flex items-center justify-center gap-2 text-[15px] font-medium shadow-md mt-4 outline-none transition-colors">
               Send Message <Send size={18} />
             </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
