import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';
import { Code2, Cpu, Users } from 'lucide-react';

const highlights = [
  { icon: Code2, label: 'Full-Stack Development', value: 'React · Node.js · Firebase' },
  { icon: Cpu, label: 'Media & Creative Tech', value: 'Media · 3D · Blender' },
  { icon: Users, label: 'Leadership', value: 'Student Council & REVV Society President' },
];

export const About = () => (
  <section id="about" className="py-24 px-4 md:px-8 bg-gray-50 dark:bg-[#0a0a14]">
    <div className="max-w-6xl mx-auto">
      <SectionReveal>
        <SectionBadge label="About Me" />
        <h2 className="section-heading text-gray-900 dark:text-white mb-12">
          <BlurText text="Who I Am" />
        </h2>
      </SectionReveal>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <SectionReveal delay={100}>
          <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400 mb-6">
            Final-year Information Technology student at Curtin University Dubai. Equipped with a
            strong foundation in coding and driven by a passion for continuous growth.
          </p>
          <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400 mb-6">
            Recognised as a dependable, team-oriented individual with clear and purposeful
            communication skills.
          </p>
          <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400 mb-6">
            Currently exploring Master's opportunities in Australia, Germany, and the Netherlands.
          </p>
          <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400">
            Diverse interests in music, basketball, cycling and skating help maintain balance,
            energy and creative inspiration.
          </p>
        </SectionReveal>

        <div className="flex flex-col gap-4">
          {highlights.map(({ icon: Icon, label, value }, i) => (
            <SectionReveal key={label} delay={200 + i * 120}>
              <div className="glass-card p-5 flex items-center gap-5 hover:-translate-y-1 transition-transform duration-200">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand/10 dark:bg-brand/20 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-brand" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-0.5">{label}</p>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">{value}</p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);
