import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Minimalist Branding',
    category: 'Visual Identity',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?q=80&w=2670&auto=format&fit=crop',
    size: 'tall'
  },
  {
    id: 2,
    title: 'Neon Pulse UI',
    category: 'Product Design',
    image: 'https://images.unsplash.com/photo-1614332287897-cdc485fa562d?q=80&w=2670&auto=format&fit=crop',
    size: 'wide'
  },
  {
    id: 3,
    title: 'Editorial Dreams',
    category: 'Print Media',
    image: 'https://images.unsplash.com/photo-1544256718-3bcf237f3974?q=80&w=2671&auto=format&fit=crop',
    size: 'small'
  },
  {
    id: 4,
    title: 'Abstract Motion',
    category: 'Animation',
    image: 'https://images.unsplash.com/photo-1634017833441-385006b533e7?q=80&w=2752&auto=format&fit=crop',
    size: 'small'
  },
  {
    id: 5,
    title: 'Cyberpunk Aesthetic',
    category: 'Concept Art',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop',
    size: 'wide'
  },
  {
    id: 6,
    title: 'Natural Harmony',
    category: 'Packaging',
    image: 'https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2658&auto=format&fit=crop',
    size: 'tall'
  }
];

export default function ProjectGrid() {
  return (
    <section id="work" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-20">
        <div className="max-w-2xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-display font-medium tracking-tighter mb-6"
          >
            SELECTED <span className="italic block md:inline font-light opacity-60">WORKS.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/40 text-lg leading-relaxed"
          >
            A curated selection of projects where branding meets strategic storytelling and meticulous design execution.
          </motion.p>
        </div>
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="hidden md:block text-xs font-bold tracking-widest opacity-30 pb-4"
        >
          VIEW ALL / [2024]
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  size: string;
}

function ProjectCard({ project, index, ...props }: { project: Project, index: number, key?: any }) {
  const sizeClasses = {
    small: 'md:col-span-2 aspect-square',
    wide: 'md:col-span-4 aspect-video',
    tall: 'md:col-span-3 aspect-[4/5]'
  };

  const bgColors = [
    'bg-brand',         // Orange
    'bg-brand-teal',    // Dark Teal
    'bg-brand-blue',    // Bright Blue
    'bg-brand-gold',    // Gold
  ];

  const bgColor = bgColors[index % bgColors.length];
  const isLightText = bgColor !== 'bg-brand-gold';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.1 }}
      className={`group relative overflow-hidden rounded-[2.5rem] p-8 flex flex-col justify-between group cursor-pointer border border-black/5 ${bgColor} ${sizeClasses[project.size as keyof typeof sizeClasses]}`}
    >
      {/* Decorative Overlays */}
      <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
        {index % 4 === 0 && <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-white rounded-full" />}
        {index % 4 === 1 && <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-16 bg-white rotate-45" />}
        {index % 4 === 2 && <div className="absolute -top-12 -left-12 w-32 h-32 border-[12px] border-white rounded-full" />}
        {index % 4 === 3 && <div className="absolute bottom-12 right-12 w-24 h-24 bg-text-main rounded-2xl rotate-12" />}
      </div>

      <div className="relative z-10">
        <span className={`text-[10px] font-black uppercase tracking-widest ${isLightText ? 'text-white/80' : 'text-black/60'}`}>
          {project.category}
        </span>
        <h3 className={`text-3xl font-display font-bold mt-2 tracking-tight ${isLightText ? 'text-white' : 'text-text-main'}`}>
          {project.title}
        </h3>
      </div>
      
      <div className="relative z-10 self-end w-12 h-12 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
        <ArrowUpRight size={24} className={isLightText ? `text-${bgColor.replace('bg-', '')}` : 'text-text-main'} />
      </div>

      {/* Image Reveal on Hover (Optional/Subtle) */}
      <img 
        src={project.image} 
        alt={project.title}
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-0 group-hover:opacity-40 transition-opacity pointer-events-none"
      />
    </motion.div>
  );
}
