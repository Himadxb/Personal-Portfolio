import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';
import { Users, Car, Monitor, Zap } from 'lucide-react';

const roles = [
  {
    icon: Users,
    role: 'President, Student Council',
    org: 'Curtin University Dubai',
    period: 'Sep 2025 – Present',
    color: 'text-brand',
    bulletColor: 'bg-brand',
    bg: 'bg-brand/10 dark:bg-brand/20',
    border: 'border-brand/20',
    bullets: [
      'Represent student body and advocate for their needs.',
      'Coordinate council meetings and campus-wide events.',
    ],
  },
  {
    icon: Car,
    role: 'President, REVV Society',
    org: 'Curtin University Dubai',
    period: 'Jan 2025 – Present',
    color: 'text-accent',
    bulletColor: 'bg-accent',
    bg: 'bg-accent/10 dark:bg-accent/20',
    border: 'border-accent/20',
    bullets: [
      'Led and organized car club events, group drives, and exhibitions.',
      'Grew a strong automotive enthusiast network across the UAE.',
    ],
  },
  {
    icon: Monitor,
    role: 'Website & Design Officer – Communications',
    org: 'Curtin University Dubai',
    period: 'Sep 2024 – Sep 2025',
    color: 'text-sky-500',
    bulletColor: 'bg-sky-400 dark:bg-sky-300',
    bg: 'bg-sky-500/10 dark:bg-sky-500/20',
    border: 'border-sky-500/20',
    bullets: [
      'Updated the university events calendar, ensuring accurate and timely information.',
      'Designed and edited high-quality reels for @curtinlifedubai Instagram to engage students.',
    ],
  },
  {
    icon: Zap,
    role: 'Event Technology & Logistics Specialist',
    org: 'Freelance',
    period: 'Ongoing',
    color: 'text-amber-500',
    bulletColor: 'bg-amber-400 dark:bg-amber-300',
    bg: 'bg-amber-500/10 dark:bg-amber-500/20',
    border: 'border-amber-500/20',
    bullets: [
      'Deployed and managed end-to-end attendee registration infrastructure, engineering POS-driven check-in pipelines that processed thousands of entries with zero downtime across multiple high-profile events.',
      'Delivered mission-critical gate pass generation and credentialing systems at major regional productions: WOW Awards Middle East, Icons of Porsche, and Arabian Bike Week.',
    ],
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
        {roles.map(({ icon: Icon, role, org, period, color, bulletColor, bg, border, bullets }, i) => {
          const bulletDotClass = bulletColor;
          return (
          <SectionReveal key={role} delay={i * 120}>
            <div className={`glass-card p-8 h-full flex flex-col gap-5 hover:-translate-y-1 transition-transform duration-200 border ${border}`}>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bg}`}>
                <Icon className={`w-6 h-6 ${color}`} />
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                  <p className={`text-xs font-mono uppercase tracking-widest ${color}`}>{org}</p>
                  <span className="font-mono text-[11px] text-gray-400 dark:text-gray-500">{period}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{role}</h3>
                <ul className="space-y-2">
                  {bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className={`mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full ring-1 ring-white/40 ${bulletDotClass}`} />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SectionReveal>
        )})}
      </div>
    </div>
  </section>
);
