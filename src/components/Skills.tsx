import { SectionReveal, SectionBadge } from './SectionReveal';

const skills: { label: string; items: string[] }[] = [
  {
    label: 'Security',
    items: ['Penetration testing', 'Vulnerability assessment', 'Server & network hardening', 'OWASP Top 10', 'TLS & security headers', 'Remediation reporting'],
  },
  {
    label: 'Tooling',
    items: ['Nmap', 'Burp Suite', 'Wireshark', 'Packet Tracer', 'OpenSSL', 'fail2ban', 'ufw / iptables'],
  },
  {
    label: 'Networking & systems',
    items: ['Cisco IOS', 'Routing & switching', 'VLANs', 'Firewalls', 'Linux', 'Windows Server'],
  },
  {
    label: 'Build & automate',
    items: ['TypeScript', 'React', 'Node.js', 'Python', 'C#', 'SQL', 'Docker', 'Git', 'CI/CD', 'Zapier'],
  },
  {
    label: 'Also',
    items: ['Team leadership', 'Project management', 'Event planning', 'Video & photo editing', 'Microsoft Office Specialist'],
  },
];

export const Skills = () => (
  <section id="skills" className="py-20 px-4 md:px-8 bg-gray-50 dark:bg-[#0d1014]">
    <div className="max-w-5xl mx-auto">
      <SectionReveal>
        <SectionBadge label="Skills" />
        <h2 className="section-heading text-gray-900 dark:text-white mb-10">Skills</h2>
      </SectionReveal>

      <SectionReveal>
        <dl className="divide-y divide-gray-200 dark:divide-white/10 border-y border-gray-200 dark:border-white/10">
          {skills.map(({ label, items }) => (
            <div key={label} className="grid sm:grid-cols-[11rem_1fr] gap-2 sm:gap-6 py-4">
              <dt className="text-xs font-mono uppercase tracking-widest text-gray-500 dark:text-gray-400 pt-1.5">{label}</dt>
              <dd className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <span key={s} className="skill-pill border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300">
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </SectionReveal>
    </div>
  </section>
);
