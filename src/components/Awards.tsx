import { motion } from 'framer-motion';
import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';
import { Award } from 'lucide-react';

const awards = [
  {
    title: 'Curtin Dubai Student Council Badge',
    issuer: 'Curtin University Dubai',
    date: '2024',
    color: 'text-brand',
    bg: 'bg-brand/10 dark:bg-brand/20',
    border: 'border-brand/20',
  },
  {
    title: 'Curtin Volunteers! Dubai Badge',
    issuer: 'Curtin University Dubai',
    date: '2023',
    color: 'text-accent',
    bg: 'bg-accent/10 dark:bg-accent/20',
    border: 'border-accent/20',
  },
  {
    title: 'Certificate of Appreciation',
    issuer: 'BeingShe',
    date: 'May 2023',
    color: 'text-rose-500',
    bg: 'bg-rose-500/10 dark:bg-rose-500/20',
    border: 'border-rose-500/20',
  },
  {
    title: 'High Achievers Recognition',
    issuer: 'Curtin University Dubai',
    date: 'April 2023',
    color: 'text-amber-500',
    bg: 'bg-amber-500/10 dark:bg-amber-500/20',
    border: 'border-amber-500/20',
  },
];

export const Awards = () => (
  <section id="awards" className="py-24 px-4 md:px-8 bg-white dark:bg-[#080810]">
    <div className="max-w-6xl mx-auto">
      <SectionReveal>
        <SectionBadge label="Awards & Certifications" />
        <h2 className="section-heading text-gray-900 dark:text-white mb-12">
          <BlurText text="Recognition" />
        </h2>
      </SectionReveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {awards.map(({ title, issuer, date, color, bg, border }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`glass-card p-6 flex flex-col gap-4 border ${border} hover:-translate-y-1 transition-transform duration-200`}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bg}`}>
              <Award className={`w-6 h-6 ${color}`} />
            </div>
            <div>
              <p className={`text-xs font-mono uppercase tracking-widest mb-1 ${color}`}>{issuer}</p>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white leading-snug mb-2">{title}</h3>
              <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${bg} ${color}`}>{date}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
