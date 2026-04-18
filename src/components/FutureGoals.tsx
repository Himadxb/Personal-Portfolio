import { motion } from 'framer-motion';
import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';
import { ShieldCheck, Zap, ArrowRight } from 'lucide-react';

const goals = [
  {
    icon: ShieldCheck,
    title: 'Masters in Cyber Security',
    tag: 'Academic',
    tagColor: 'bg-brand/10 text-brand border-brand/20',
    iconBg: 'bg-brand/10 dark:bg-brand/20',
    iconColor: 'text-brand',
    accentColor: 'from-brand/5 to-transparent',
    desc: 'Pursuing a postgraduate specialisation in Cyber Security to deepen expertise in threat intelligence, network defence, and secure systems design. The goal is to bridge creative technology with enterprise-grade security architecture.',
    status: 'Pursuing',
  },
  {
    icon: Zap,
    title: 'RevvFest UAE',
    tag: 'Major Event',
    tagColor: 'bg-accent/10 text-accent border-accent/20',
    iconBg: 'bg-accent/10 dark:bg-accent/20',
    iconColor: 'text-accent',
    accentColor: 'from-accent/5 to-transparent',
    desc: 'Planning a flagship, large-scale automotive event across the UAE. RevvFest is designed to unite students, enthusiasts, exhibitors, and sponsors under one roof, celebrating car culture and establishing a premier annual platform for the regional automotive community.',
    status: 'In Planning',
  },
];

export const FutureGoals = () => (
  <section id="goals" className="py-24 px-4 md:px-8 bg-gray-50 dark:bg-[#0a0a14]">
    <div className="max-w-6xl mx-auto">
      <SectionReveal>
        <SectionBadge label="What's Next" />
        <h2 className="section-heading text-gray-900 dark:text-white mb-4">
          <BlurText text="Future Goals" />
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-12 max-w-xl">
          The next chapter. Where technology meets ambition.
        </p>
      </SectionReveal>

      <div className="grid md:grid-cols-2 gap-6">
        {goals.map(({ icon: Icon, title, tag, tagColor, iconBg, iconColor, accentColor, desc, status }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card p-8 md:p-10 flex flex-col gap-6 relative overflow-hidden hover:-translate-y-1 transition-transform duration-200"
          >
            {/* Background gradient accent */}
            <div className={`absolute top-0 right-0 w-48 h-48 rounded-full bg-gradient-to-br ${accentColor} blur-3xl pointer-events-none`} />

            <div className="flex items-start justify-between gap-4 relative z-10">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${iconBg}`}>
                <Icon className={`w-7 h-7 ${iconColor}`} />
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className={`text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full border ${tagColor}`}>
                  {tag}
                </span>
                <span className="text-[10px] font-mono text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                  {status}
                </span>
              </div>
            </div>

            <div className="relative z-10 flex-1">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{desc}</p>
            </div>

            <div className="relative z-10 flex items-center gap-2 text-xs font-mono text-gray-400 dark:text-gray-600">
              <ArrowRight className="w-3.5 h-3.5" />
              <span>More details coming soon</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
