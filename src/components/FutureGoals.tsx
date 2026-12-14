import { SectionReveal, SectionBadge } from './SectionReveal';
import { ShieldCheck, Network, Search, Workflow, GraduationCap, Zap } from 'lucide-react';

const roles = [
  { icon: Search, title: 'Security / SOC Analyst', note: 'Monitoring, triage, vulnerability assessment' },
  { icon: ShieldCheck, title: 'Junior Penetration Tester', note: 'Web and network testing with evidence-based reports' },
  { icon: Network, title: 'Network & Systems Administrator', note: 'CCNA-level routing, switching, hardening' },
  { icon: Workflow, title: 'DevSecOps / Security Engineer', note: 'Secure builds, automation, CI/CD' },
];

const later = [
  {
    icon: GraduationCap,
    title: 'Masters in Cyber Security',
    desc: 'Planning a postgraduate specialisation in threat intelligence, network defence and secure systems design.',
  },
  {
    icon: Zap,
    title: 'RevvFest UAE',
    desc: 'Planning a flagship automotive event for students, enthusiasts, exhibitors and sponsors.',
  },
];

export const FutureGoals = () => (
  <section id="goals" className="py-20 px-4 md:px-8 bg-white dark:bg-[#0a0c0f]">
    <div className="max-w-5xl mx-auto">
      <SectionReveal>
        <SectionBadge label="Seeking" />
        <h2 className="section-heading text-gray-900 dark:text-white mb-3">What I'm looking for</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-10 max-w-2xl">
          Graduate, junior and entry-level roles in IT and cybersecurity where I can test, harden and defend real systems.
          Open to full-time, internship and contract work.
        </p>
      </SectionReveal>

      <SectionReveal>
        <ul className="grid sm:grid-cols-2 gap-4 mb-14">
          {roles.map(({ icon: Icon, title, note }) => (
            <li key={title} className="glass-card p-5 flex gap-4">
              <Icon className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{note}</p>
              </div>
            </li>
          ))}
        </ul>
      </SectionReveal>

      <SectionReveal>
        <p className="text-xs font-mono uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4">Longer term</p>
        <div className="grid md:grid-cols-2 gap-4">
          {later.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex gap-4 border-l-2 border-brand/50 pl-4 py-1">
              <Icon className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionReveal>
    </div>
  </section>
);
