import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';
import { Users, Car } from 'lucide-react';

const roles = [
  {
    icon: Users,
    role: 'Student Council President',
    org: 'Curtin University Dubai',
    desc: 'Leading student initiatives, bridging communication between the student body and university management, and executing large-scale campus events.',
    color: 'text-brand',
    bg: 'bg-brand/10 dark:bg-brand/20',
  },
  {
    icon: Car,
    role: 'President, REVV Society',
    org: 'Curtin University Dubai',
    desc: 'Organizing and leading automotive and community-driven events, fostering a strong network of enthusiasts across the UAE.',
    color: 'text-accent',
    bg: 'bg-accent/10 dark:bg-accent/20',
  },
];

export const Experience = () => (
  <section id="experience" className="py-24 px-4 md:px-8 bg-gray-50 dark:bg-[#0a0a14]">
    <div className="max-w-6xl mx-auto">
      <SectionReveal>
        <SectionBadge label="Experience" />
        <h2 className="section-heading text-gray-900 dark:text-white mb-12">
          <BlurText text="Roles & Leadership" />
        </h2>
      </SectionReveal>

      <div className="grid md:grid-cols-2 gap-6">
        {roles.map(({ icon: Icon, role, org, desc, color, bg }, i) => (
          <SectionReveal key={role} delay={i * 150}>
            <div className="glass-card p-8 h-full flex flex-col gap-5 hover:-translate-y-1 transition-transform duration-200">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${bg}`}>
                <Icon className={`w-7 h-7 ${color}`} />
              </div>
              <div>
                <p className={`text-xs font-mono uppercase tracking-widest mb-1 ${color}`}>{org}</p>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{role}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{desc}</p>
              </div>
            </div>
          </SectionReveal>
        ))}
      </div>
    </div>
  </section>
);
