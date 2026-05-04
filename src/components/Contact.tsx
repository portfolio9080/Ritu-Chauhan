import { motion } from 'motion/react';
import { Mail, ArrowRight, Instagram, Linkedin, Twitter } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6">
      <div className="max-w-7xl mx-auto rounded-[3rem] bg-text-main p-12 md:p-24 overflow-hidden relative shadow-2xl shadow-brand/10">
        {/* Decor */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/30 blur-[150px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-blue/20 blur-[150px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />
        
        <div className="relative z-10 grid lg:grid-cols-2 gap-24">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-display font-black tracking-tighter mb-8 text-white"
            >
              HAVE A <span className="text-brand">VISION?</span>
            </motion.h2>
            <p className="text-white/60 text-xl font-medium leading-relaxed mb-12 max-w-lg">
              Currently accepting new projects and collaborations. Let's create something remarkable together.
            </p>

            <div className="flex flex-col gap-10">
              <a href="mailto:hello@designcanvas.com" className="flex items-center gap-6 group">
                <div className="w-20 h-20 rounded-full glass flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-all border-white/20">
                  <Mail size={32} className="text-white" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-black tracking-widest text-white/40 mb-1">Email Me At</p>
                  <p className="text-3xl font-display font-black text-white">hello@arivera.design</p>
                </div>
              </a>

              <div className="flex gap-4 pt-4">
                {[Instagram, Linkedin, Twitter].map((Icon, i) => {
                  const colors = ['hover:bg-brand', 'hover:bg-brand-blue', 'hover:bg-brand-teal'];
                  return (
                    <motion.a 
                      key={i}
                      href="#" 
                      whileHover={{ y: -8 }}
                      className={`w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white transition-all ${colors[i]}`}
                    >
                      <Icon size={20} />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="bg-white/5 p-8 rounded-[2rem] border border-white/10 backdrop-blur-sm">
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <InputGroup label="FULL NAME" placeholder="Alex Rivera" />
                <InputGroup label="EMAIL ADDRESS" placeholder="hello@example.com" />
              </div>
              <InputGroup label="PROJECT TYPE" placeholder="Branding, Web, App Design..." />
              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black tracking-widest text-white/40">MESSAGE</label>
                <textarea 
                  placeholder="Tell me about your bold idea..."
                  className="bg-white/10 border border-white/20 rounded-2xl p-6 h-40 focus:outline-none focus:border-brand transition-colors text-white text-sm"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-6 bg-brand text-white rounded-full font-black text-sm tracking-widest flex items-center justify-center gap-4 hover:bg-white hover:text-text-main transition-all group"
              >
                SEND PROPOSAL
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function InputGroup({ label, placeholder }: { label: string, placeholder: string }) {
  return (
    <div className="flex flex-col gap-3">
      <label className="text-[10px] font-black tracking-widest text-white/40">{label}</label>
      <input 
        type="text" 
        placeholder={placeholder}
        className="bg-white/10 border border-white/20 rounded-full px-8 py-5 focus:outline-none focus:border-brand transition-colors text-white text-sm"
      />
    </div>
  );
}
