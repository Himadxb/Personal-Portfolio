import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';
import { Phone, MessageSquare, Globe, GitBranch, ArrowUpRight } from 'lucide-react';

const contactItems = [
  { icon: Phone, label: 'Phone (UAE)', value: '+971 54 498 8909', href: 'tel:+971544988909' },
  { icon: Phone, label: 'Phone (Canada)', value: '+1 403 827 4807', href: 'tel:+14038274807' },
  { icon: MessageSquare, label: 'Message', value: 'Message me on LinkedIn', href: 'https://www.linkedin.com/in/rajab-shahzad/' },
];

const socials = [
  {
    icon: Globe,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rajab-shahzad/',
    display: 'linkedin.com/in/rajab-shahzad',
  },
  {
    icon: GitBranch,
    label: 'GitHub',
    href: 'https://github.com/Himadxb',
    display: 'github.com/Himadxb',
  },
];

export const Contact = () => (
  <section id="contact" className="py-24 px-4 md:px-8 bg-gray-50 dark:bg-[#0a0a14]">
    <div className="max-w-4xl mx-auto text-center">
      <SectionReveal>
        <SectionBadge label="Contact" />
        <h2 className="section-heading text-gray-900 dark:text-white mb-4">
          <BlurText text="Let's build something together." />
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-14 max-w-lg mx-auto">
          I am looking for entry-level roles in cybersecurity, IT support, network and systems administration, DevOps or junior development. If you have a role, a project or just want to talk security, get in touch.
        </p>
      </SectionReveal>

      {/* Contact details */}
      <SectionReveal delay={100}>
        <div className="glass-card p-8 md:p-10 mb-8 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-brand/5 dark:bg-brand/10 blur-3xl pointer-events-none" />
          <div className="grid sm:grid-cols-3 gap-6 relative z-10">
            {contactItems.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-brand/10 dark:bg-brand/20 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-brand" aria-hidden="true" />
                </div>
                <p className="text-xs font-mono uppercase tracking-widest text-gray-400 dark:text-gray-500">{label}</p>
                {href ? (
                  <a
                    href={href}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-brand dark:hover:text-brand transition-colors"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* Socials */}
      <SectionReveal delay={200}>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {socials.map(({ icon: Icon, label, href, display }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 rounded-xl glass-card text-sm font-medium
                         text-gray-700 dark:text-gray-300 hover:text-brand dark:hover:text-brand
                         hover:-translate-y-1 transition-all duration-200 group w-full sm:w-auto justify-center"
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
              <span className="text-xs text-gray-400 font-mono hidden md:inline">{display}</span>
              <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          ))}
        </div>
      </SectionReveal>

      {/* Footer */}
      <SectionReveal delay={300}>
        <p className="mt-20 text-xs text-gray-500 font-mono">
          &copy; {new Date().getFullYear()} Rajab Shahzad · Built with React and TypeScript · Served with HSTS, CSP and strict security headers
        </p>
      </SectionReveal>
    </div>
  </section>
);
