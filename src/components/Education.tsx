import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';
import { GraduationCap, BookOpen, Cpu } from 'lucide-react';

const details = [
  { icon: BookOpen, text: 'Built a strong technical foundation in full-stack development (React, Node.js, Python).' },
  { icon: Cpu, text: 'Demonstrated capability in conceptualizing and executing complex engineering and AI-driven projects.' },
];

export const Education = () => (
  <section id="education" className="py-24 px-4 md:px-8 bg-white dark:bg-[#080810]">
    <div className="max-w-6xl mx-auto">
      <SectionReveal>
        <SectionBadge label="Education" />
        <h2 className="section-heading text-gray-900 dark:text-white mb-12">
          <BlurText text="Academic Background" />
        </h2>
      </SectionReveal>

      <SectionReveal delay={150}>
        <div className="glass-card p-8 md:p-10 relative overflow-hidden">
          {/* Decorative gradient */}
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-brand/5 dark:bg-brand/10 blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-start gap-6 relative z-10">
            <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-brand/10 dark:bg-brand/20 flex items-center justify-center">
              <GraduationCap className="w-8 h-8 text-brand" />
            </div>

            <div className="flex-1">
              <p className="text-xs font-mono uppercase tracking-widest text-brand mb-2">
                Currently Enrolled
              </p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                Final-Year Information Technology Student
              </h3>
              <p className="text-base font-medium text-gray-500 dark:text-gray-400 mb-6">
                Curtin University Dubai
              </p>

              <div className="space-y-4">
                {details.map(({ icon: Icon, text }, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gray-100 dark:bg-white/5 flex items-center justify-center mt-0.5">
                      <Icon className="w-4 h-4 text-brand" />
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>
    </div>
  </section>
);
