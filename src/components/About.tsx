import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';
import { ShieldCheck, Network, Code2, Users } from 'lucide-react';

const highlights = [
  { icon: ShieldCheck, label: 'Cybersecurity', value: 'Audits · Hardening · Pen Testing · OWASP' },
  { icon: Network, label: 'Network & DevSecOps', value: '3x Cisco CCNA · Linux · Docker · CI/CD' },
  { icon: Code2, label: 'Full-Stack Development', value: 'React · TypeScript · Node.js · Python' },
  { icon: Users, label: 'Leadership', value: 'Student Council President, REVV Society Founder' },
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
            I graduated in August 2026 with a BSc in Information Technology (High Distinction) from Curtin University Dubai. My main focus is cybersecurity, and that is the work I want to do full time.
          </p>
          <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400 mb-6">
            At CALX I ran security audits and vulnerability assessments, hardened Linux and VPS servers and segmented networks behind firewalls. I also built a full company website and secured it against the OWASP Top 10, including XSS, SQL injection and CSRF.
          </p>
          <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400 mb-6">
            Next to that I am growing into network engineering, DevOps and DevSecOps. I hold three Cisco CCNA certifications, work with Docker, Git and CI/CD, and automate with Python and Ruby. Full-stack development is the supporting skill that lets me understand how things get built before I try to break them.
          </p>
          <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400">
            I also led the Curtin Dubai Student Council for 3,000+ students and founded REVV Society. Outside of tech I enjoy music, basketball, cycling and skating.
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
