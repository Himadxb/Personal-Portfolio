import { motion } from 'framer-motion';
import { Layers, Bot, AppWindow } from 'lucide-react';

const projects = [
  {
    title: "Ocean Nets to Floor Tiles",
    description: "A physical engineering and manufacturing case study focused on sustainable design. Designed a process for recycling end-of-life fishing gear into 500mm modular flooring, utilizing polymer separation, shredding, and single-screw extrusion.",
    icon: <Layers className="w-8 h-8 text-blue-400" />,
  },
  {
    title: "Synthetic Media & AI Production",
    description: "Explored advanced AI-driven video production workflows. Developed automated pipelines for generating high-fidelity narrator videos from text scripts, integrating custom digital avatars and precise facial feature-swapping capabilities.",
    icon: <Bot className="w-8 h-8 text-violet-400" />,
  },
  {
    title: "Web & Interactive Platforms",
    description: "Leveraging React, Node.js, and Firebase to build responsive, user-focused web applications with modern UI/UX principles.",
    icon: <AppWindow className="w-8 h-8 text-indigo-400" />,
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 px-4 md:px-8 max-w-6xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-bold mb-12 text-white/90 text-center"
      >
        Featured Projects
      </motion.h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-white/10 transition-colors"></div>
            
            <div className="mb-6 bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center border border-white/10">
              {project.icon}
            </div>
            
            <h3 className="text-xl font-bold mb-4 text-white/90">{project.title}</h3>
            <p className="text-white/60 font-light leading-relaxed">
              {project.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
