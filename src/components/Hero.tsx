import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Decor */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-1/4 -left-20 w-96 h-96 bg-brand/30 blur-[120px] rounded-full pointer-events-none"
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-brand-blue/20 blur-[150px] rounded-full pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block px-6 py-2 bg-brand-blue text-white rounded-full text-xs font-bold uppercase tracking-wider mb-8"
        >
          Visual Strategist & Designer
        </motion.div>

        <h1 className="text-[12vw] md:text-[10vw] font-display font-black leading-[0.9] mb-8 tracking-tighter text-text-main">
          <motion.span
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="block"
          >
            MAKING <span className="text-brand">BOLD</span>
          </motion.span>
          <motion.span
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="block"
          >
            IDEAS
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="block"
          >
            DANCE.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="max-w-xl mx-auto text-lg md:text-xl font-medium text-gray-600 leading-relaxed mb-12"
        >
          I craft immersive brand identities and digital experiences for startups that aren't afraid to stand out from the noise.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <button className="px-10 py-5 bg-brand text-white rounded-full font-bold text-sm tracking-widest hover:bg-brand-teal transition-all shadow-xl shadow-brand/20">
            VIEW PORTFOLIO
          </button>
          <div className="flex items-center gap-4 text-left">
             <div className="flex -space-x-3">
              <div className="w-10 h-10 rounded-full border-2 border-surface bg-brand-gold"></div>
              <div className="w-10 h-10 rounded-full border-2 border-surface bg-brand-teal"></div>
              <div className="w-10 h-10 rounded-full border-2 border-surface bg-brand"></div>
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-[10px] font-black uppercase tracking-widest">50+ Happy Clients</span>
              <span className="text-[10px] text-gray-400 italic font-semibold">Across 12 countries</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
      >
        <div className="w-[1px] h-20 bg-gradient-to-b from-text-main to-transparent" />
        <span className="text-[10px] tracking-widest uppercase font-bold text-text-main">Scroll</span>
      </motion.div>
    </section>
  );
}
