import { motion } from 'framer-motion';
import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';

const skills = {
  Technical: {
    color: 'bg-brand/10 dark:bg-brand/15 text-brand border-brand/20',
    items: [
      'HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Firebase',
      'C', 'Python', '3D Printing', 'Blender',
      'POS Systems', 'NFC Payment Operations', 'CRM',
      'SEO', 'Web Development', 'Web Design', 'Website Building',
      'Website Updating', 'Web Analytics', 'Performance Tracking',
      'Content Management', 'Web Content Writing', 'Web Content Creation',
      'Microsoft Project', 'Microsoft Office', 'Microsoft Excel', 'Microsoft Word', 'Microsoft PowerPoint',
    ],
  },
  Creative: {
    color: 'bg-accent/10 dark:bg-accent/15 text-accent border-accent/20',
    items: [
      'Photography & Videography',
      'Adobe Premiere Pro', 'CapCut', 'Canva',
      'UI/UX Design', 'UI', 'UIX',
      'Content Creation', 'Graphic Design', 'Poster Design',
      'Reel Creation', 'Video Editing', 'Video Production', 'Event Photography',
      'Social Media', 'Social Media Marketing', 'Social Media Management', 'Instagram Marketing',
      'Presentation Design',
    ],
  },
  'Leadership & Operations': {
    color: 'bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    items: [
      'Strategic Planning', 'Collaborative Leadership', 'Conflict Resolution',
      'Community Engagement', 'Community Building',
      'Organizational Leadership', 'Logistics Management', 'Budget Management',
      'Event Planning', 'Event Management', 'Event Coordination', 'Event Organizing', 'Event Staffing',
      'Volunteer Management', 'Team Leadership', 'Team Management', 'Team Collaboration', 'Team Coordination',
      'Crowd Control', 'Guideline Enforcement', 'Billing Process',
      'Project Management',
      'Leadership', 'Public Speaking',
      'Communication', 'Problem Solving', 'Analytical Skills', 'Critical Thinking',
      'Research Skills', 'Time Management', 'Attention to Detail', 'Adaptability',
      'Deadline Oriented',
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
