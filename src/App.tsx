/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectGrid from './components/ProjectGrid';
import Contact from './components/Contact';
import { motion } from 'motion/react';

 export default function App() {
  return (
    <div className="relative selection:bg-brand selection:text-white overflow-x-hidden bg-surface text-text-main font-sans">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Statistics/About Mini Section */}
        <section className="py-24 bg-white/50 border-y border-black/5">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
            <Stat value="120+" label="Global Clients" />
            <Stat value="8" label="Years Experience" />
            <Stat value="45" label="Project Awards" />
            <Stat value="100%" label="Satisfaction" />
          </div>
        </section>

        <ProjectGrid />

        {/* Process Section */}
        <section id="process" className="py-32 px-6 max-w-7xl mx-auto overflow-hidden">
          <div className="text-center mb-24">
             <div className="inline-block px-4 py-1 bg-brand-teal text-white rounded-full text-[10px] font-bold uppercase tracking-widest mb-6">Workflow</div>
            <h2 className="text-6xl md:text-8xl font-display font-black tracking-tighter text-text-main">THE <span className="text-brand">BLUEPRINT.</span></h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
             <ProcessStep 
                num="01" 
                title="Discovery" 
                desc="Deep dive into your brand goals, target audience, and market landscape." 
                color="brand-teal"
              />
              <ProcessStep 
                num="02" 
                title="Iteration" 
                desc="Rapid prototyping and creative exploration to find the perfect visual solution." 
                color="brand"
              />
              <ProcessStep 
                num="03" 
                title="Delivery" 
                desc="Meticulous refinement and full-scale implementation across all platforms." 
                color="brand-blue"
              />
          </div>
        </section>

        <Contact />
      </main>

      <footer className="py-12 px-6 border-t border-black/5 bg-white/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="flex space-x-12">
            <div>
              <p className="text-[10px] font-black uppercase text-gray-400 mb-1">Status</p>
              <p className="text-sm font-bold flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Available for Projects
              </p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase text-gray-400 mb-1">Based In</p>
              <p className="text-sm font-bold">Brooklyn, NY</p>
            </div>
          </div>
          <div className="text-[10px] font-black tracking-widest opacity-30">© 2024 DESIGN CANVAS PORTFOLIO.</div>
        </div>
      </footer>
    </div>
  );
}

function Stat({ value, label }: { value: string, label: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center md:text-left"
    >
      <div className="text-5xl md:text-6xl font-display font-black tracking-tighter mb-2 text-text-main">{value}</div>
      <div className="text-[10px] uppercase font-black tracking-[0.2em] text-gray-400">{label}</div>
    </motion.div>
  );
}

function ProcessStep({ num, title, desc, color }: { num: string, title: string, desc: string, color: string }) {
  const colorClasses: Record<string, string> = {
    'brand-teal': 'border-brand-teal text-brand-teal',
    'brand': 'border-brand text-brand',
    'brand-blue': 'border-brand-blue text-brand-blue'
  };

  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className={`p-12 rounded-[2.5rem] border-2 bg-white ${colorClasses[color].split(' ')[0]} relative group transition-all hover:shadow-2xl hover:shadow-black/5`}
    >
      <div className={`text-8xl font-display font-black absolute top-4 right-4 opacity-[0.05] select-none group-hover:opacity-[0.1] transition-opacity ${colorClasses[color].split(' ')[1]}`}>
        {num}
      </div>
      <div className="relative z-10">
        <div className={`w-12 h-1 bg-current mb-8 opacity-40 ${colorClasses[color].split(' ')[1]}`} />
        <h3 className="text-3xl font-display font-black mb-4 tracking-tight text-text-main">{title}</h3>
        <p className="text-gray-500 font-medium leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
}

