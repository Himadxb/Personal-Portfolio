import { SectionReveal } from './SectionReveal';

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
  <section id="skills" aria-labelledby="skills-h" className="py-20 px-4 md:px-8">
    <div className="max-w-6xl mx-auto">
      <SectionReveal>
        <h2 id="skills-h" className="section-heading">Skills and tools</h2>
      </SectionReveal>

      <SectionReveal>
        <dl className="divide-y divide-line border-y border-line">
          {skills.map(({ label, items }) => (
            <div key={label} className="grid sm:grid-cols-[11rem_1fr] gap-2 sm:gap-6 py-4">
              <dt className="text-sm font-medium text-ink pt-0.5">{label}</dt>
              <dd className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <span key={s} className="skill-pill">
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
