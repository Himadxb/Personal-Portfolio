import { motion } from 'framer-motion';
import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';

const skills = {
  Technical: {
    color: 'bg-brand/10 dark:bg-brand/15 text-brand border-brand/20',
    items: [
      'HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Firebase',
      'C', 'Python', '3D Printing', 'Blender',
      'Microsoft Office Specialist', 'POS Systems', 'CRM',
    ],
  },
  Creative: {
    color: 'bg-accent/10 dark:bg-accent/15 text-accent border-accent/20',
    items: [
      'Photography & Videography',
      'Photoshop', 'Adobe Premiere', 'CapCut', 'Canva',
      'UI/UX Design', 'Content Creation',
    ],
  },
  'Soft Skills': {
    color: 'bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    items: [
      'Events Planning & Execution',
      'Project Management',
      'Leadership',
      'Time Management',
      'Teamwork',
    ],
  },
};

export const Skills = () => (
  <section id="skills" className="py-24 px-4 md:px-8 bg-gray-50 dark:bg-[#0a0a14]">
    <div className="max-w-6xl mx-auto">
      <SectionReveal>
        <SectionBadge label="Skills" />
        <h2 className="section-heading text-gray-900 dark:text-white mb-12">
          <BlurText text="Skills & Expertise" />
        </h2>
      </SectionReveal>

      <div className="space-y-14">
        {Object.entries(skills).map(([category, { color, items }], ci) => (
          <SectionReveal key={category} delay={ci * 150}>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 mb-5">
              {category}
            </p>
            <div className="flex flex-wrap gap-3">
              {items.map((skill, si) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: si * 0.05 }}
                  whileHover={{ scale: 1.06, y: -2 }}
                  className={`skill-pill border ${color}`}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </SectionReveal>
        ))}
      </div>
    </div>
  </section>
);
