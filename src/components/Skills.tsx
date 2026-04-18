import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "Technical",
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Firebase", "C", "Python", "3D Printing", "Blender"],
    color: "bg-blue-500/10 text-blue-300 border-blue-500/20"
  },
  {
    title: "Creative",
    skills: ["Photography & Videography", "Photoshop", "Premiere Pro", "CapCut", "Canva", "UI/UX Design"],
    color: "bg-violet-500/10 text-violet-300 border-violet-500/20"
  },
  {
    title: "Soft Skills",
    skills: ["Leadership", "Project & Event Management", "Communication", "Time Management"],
    color: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20"
  }
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 px-4 md:px-8 max-w-6xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-bold mb-16 text-white/90 text-center"
      >
        Skills & Expertise
      </motion.h2>
      
      <div className="space-y-16">
        {skillCategories.map((category, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.6 }}
          >
            <h3 className="text-xl font-medium text-white/80 mb-6 uppercase tracking-wider text-sm">{category.title}</h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, index) => (
                <motion.span
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className={`px-4 py-2 rounded-full border text-sm font-medium backdrop-blur-sm transition-colors cursor-default ${category.color} hover:bg-white/10 hover:text-white hover:border-white/20`}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
