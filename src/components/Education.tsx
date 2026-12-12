import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';
import { GraduationCap } from 'lucide-react';

const degrees = [
  {
    degree: 'Bachelor of Information Technology',
    institution: 'Curtin University Dubai',
    period: '2023 to Aug 2026',
    note: 'Graduated August 2026 with High Distinction. Earned three Cisco CCNA certifications and the Microsoft Office Specialist certification along the way.',
    highlight: true,
  },
  {
    degree: 'Foundation Studies (IT Stream)',
    institution: 'Curtin University Dubai',
    period: '2022 to 2023',
    note: 'Completed with High Distinction.',
    highlight: false,
  },
  {
    degree: 'IGCSE',
    institution: 'The Westminster School, Dubai',
    period: '2020 to 2021',
    note: 'Completed with High Distinction.',
    highlight: false,
  },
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

      <div className="relative">
        {/* Timeline vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-brand/40 via-brand/20 to-transparent hidden sm:block" />

        <div className="flex flex-col gap-6">
          {degrees.map(({ degree, institution, period, note, highlight }, i) => (
            <SectionReveal key={degree} delay={i * 150}>
              <div className="sm:pl-16 relative">
                {/* Timeline dot */}
                <div className={`absolute left-4 top-6 w-5 h-5 rounded-full border-2 border-brand hidden sm:flex items-center justify-center
                  ${highlight ? 'bg-brand' : 'bg-white dark:bg-[#080810]'}`}>
                  {highlight && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>

                <div className={`glass-card p-6 md:p-8 relative overflow-hidden ${highlight ? 'border-brand/30 dark:border-brand/40' : ''}`}>
                  {highlight && (
                    <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-brand/5 dark:bg-brand/10 blur-2xl pointer-events-none" />
                  )}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0
                        ${highlight ? 'bg-brand/10 dark:bg-brand/20' : 'bg-gray-100 dark:bg-white/5'}`}>
                        <GraduationCap className={`w-4 h-4 ${highlight ? 'text-brand' : 'text-gray-400'}`} />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-gray-900 dark:text-white">{degree}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{institution}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-brand bg-brand/10 dark:bg-brand/20 px-3 py-1 rounded-full self-start sm:self-auto flex-shrink-0">
                      {period}
                    </span>
                  </div>
                  {note && (
                    <p className="mt-2 ml-12 text-sm text-gray-500 dark:text-gray-400 italic">{note}</p>
                  )}
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);
