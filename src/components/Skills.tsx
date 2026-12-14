import { motion } from 'framer-motion';
import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';

const skills = {
  Cybersecurity: {
    color: 'bg-brand/10 dark:bg-brand/15 text-brand border-brand/20',
    items: [
      'Penetration Testing', 'Vulnerability Assessment', 'Security Auditing',
      'Server & Network Hardening', 'OWASP Top 10', 'XSS, SQLi & CSRF Protection',
      'SSL/TLS & Security Headers', 'Firewall Segmentation', 'Remediation Reporting',
    ],
  },
  'Security Tooling': {
    color: 'bg-red-500/10 dark:bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/20',
    items: [
      'Nmap', 'Burp Suite', 'Wireshark', 'Cisco Packet Tracer', 'OpenSSL',
      'fail2ban', 'ufw / iptables', 'SSH Key Management', 'curl & HTTP Analysis',
    ],
  },
  'Networking & Systems': {
    color: 'bg-sky-500/10 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/20',
    items: [
      'Cisco IOS', 'Routing & Switching', 'VLANs', 'Firewalls',
      'Linux', 'Windows Server', 'VPS Administration',
    ],
  },
  'DevOps & Automation': {
    color: 'bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    items: [
      'Docker', 'Git', 'CI/CD', 'Python', 'Ruby', 'Playwright',
      'AI Automation Workflows', 'MCP Integrations', 'Zapier',
    ],
  },
  Development: {
    color: 'bg-accent/10 dark:bg-accent/15 text-accent border-accent/20',
    items: [
      'TypeScript', 'JavaScript', 'React', 'Node.js', 'C#', 'C', 'SQL',
      'HTML5', 'CSS3', 'Firebase', 'REST APIs', 'Payment Gateway Integration', 'CRM Integration',
    ],
  },
  'Creative & Office Tools': {
    color: 'bg-amber-500/10 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/20',
    items: [
      'Photography & Videography', 'Adobe Premiere Pro', 'Photoshop', 'CapCut', 'Canva',
      'Blender', 'Microsoft Office Specialist',
    ],
  },
  'Leadership & Operations': {
    color: 'bg-rose-500/10 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/20',
    items: [
      'Team Leadership', 'Project Management', 'Event Planning', 'Budget Management',
      'Volunteer Management', 'Public Speaking', 'Stakeholder Communication', 'POS Systems',
    ],
  },
};

export const Skills = () => (
  <section id="skills" className="py-24 px-4 md:px-8 bg-gray-50 dark:bg-[#0a0a14]">
    <div className="max-w-6xl mx-auto">
      <SectionReveal>
        <SectionBadge label="Skills" />
        <h2 className="section-heading text-gray-900 dark:text-white mb-12">
          <BlurText text="Skills & Expertise" />
        </h2>
      </SectionReveal>

      <div className="space-y-14">
        {Object.entries(skills).map(([category, { color, items }], ci) => (
          <SectionReveal key={category} delay={ci * 150}>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 mb-5">
              {category}
            </p>
            <div className="flex flex-wrap gap-3">
              {items.map((skill, si) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: si * 0.05 }}
                  whileHover={{ scale: 1.06, y: -2 }}
                  className={`skill-pill border ${color}`}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </SectionReveal>
        ))}
      </div>
    </div>
  </section>
);
