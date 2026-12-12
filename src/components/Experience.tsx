import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';
import { ShieldCheck, Globe, Users, Car, Monitor, Zap } from 'lucide-react';

const roles = [
  {
    icon: ShieldCheck,
    role: 'IT and Cybersecurity Associate',
    org: 'CALX International Auditing & Tax Agency',
    period: 'Jul to Oct 2026',
    color: 'text-brand',
    bulletColor: 'bg-brand',
    bg: 'bg-brand/10 dark:bg-brand/20',
    border: 'border-brand/20',
    bullets: [
      'Ran penetration tests, security audits and vulnerability assessments on servers, networks and internal systems, then wrote remediation reports that non-technical stakeholders could act on.',
      'Hardened Linux and VPS servers and segmented networks behind firewalls to shrink the attack surface.',
      'Built and validated AI automation workflows and Model Context Protocol (MCP) integrations used in day-to-day audit work.',
      'Wrote Python and Ruby scripts to automate repetitive IT and audit tasks and cut manual errors.',
    ],
  },
  {
    icon: Globe,
    role: 'Full-Stack Web Developer and UI/UX Security Intern',
    org: 'Real Content for Real People',
    period: 'Jun to Aug 2026',
    color: 'text-emerald-500',
    bulletColor: 'bg-emerald-400 dark:bg-emerald-300',
    bg: 'bg-emerald-500/10 dark:bg-emerald-500/20',
    border: 'border-emerald-500/20',
    bullets: [
      'Designed, built and deployed the company website end to end, from architecture and database design through post-launch support.',
      'Hardened it against XSS, SQL injection and CSRF, and set up secure authentication, session management, SSL/TLS and security headers.',
      'Set up a CRM and connected it to the site with Zapier workflows, and integrated APIs and payment gateways.',
      'Tested functionality and security before release, and tuned the site for speed, mobile use and SEO.',
    ],
  },
  {
    icon: Users,
    role: 'President, Student Council',
    org: 'Curtin University Dubai',
    period: 'Sep 2025 to Aug 2026',
    color: 'text-accent',
    bulletColor: 'bg-accent',
    bg: 'bg-accent/10 dark:bg-accent/20',
    border: 'border-accent/20',
    bullets: [
      'Led student governance for 3,000+ students and coordinated council initiatives and 20+ community events.',
      'Represented students at Academic Board meetings and supported 25+ societies and clubs.',
      'Mentored the six-member VP team and wrote a full handover document for the next president.',
    ],
  },
  {
    icon: Car,
    role: 'Founder and President, REVV Society',
    org: 'Curtin University Dubai',
    period: 'Jan 2025 to Present',
    color: 'text-amber-500',
    bulletColor: 'bg-amber-400 dark:bg-amber-300',
    bg: 'bg-amber-500/10 dark:bg-amber-500/20',
    border: 'border-amber-500/20',
    bullets: [
      'Founded the automotive society from scratch and grew it to 150+ members. It won Best Society in Semester 1, 2025.',
      'Ran car meetups, convoys, exhibitions and group drives, handling logistics, venues, sponsors and media.',
    ],
  },
  {
    icon: Monitor,
    role: 'Website & Design Officer, Communications',
    org: 'Curtin University Dubai',
    period: 'Sep 2024 to Sep 2025',
    color: 'text-sky-500',
    bulletColor: 'bg-sky-400 dark:bg-sky-300',
    bg: 'bg-sky-500/10 dark:bg-sky-500/20',
    border: 'border-sky-500/20',
    bullets: [
      'Updated the university events calendar, ensuring accurate and timely information.',
      'Designed and edited reels for the @curtinlifedubai Instagram account to engage students.',
    ],
  },
  {
    icon: Zap,
    role: 'Event Technology & Logistics Specialist',
    org: 'Freelance',
    period: 'Ongoing',
    color: 'text-rose-500',
    bulletColor: 'bg-rose-400 dark:bg-rose-300',
    bg: 'bg-rose-500/10 dark:bg-rose-500/20',
    border: 'border-rose-500/20',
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
