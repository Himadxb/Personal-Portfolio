import { ArrowUpRight, ArrowUp } from 'lucide-react';

const contactItems = [
  { label: 'LinkedIn (preferred)', value: 'linkedin.com/in/rajab-shahzad', href: 'https://www.linkedin.com/in/rajab-shahzad/' },
  { label: 'Phone, UAE', value: '+971 54 498 8909', href: 'tel:+971544988909' },
  { label: 'Phone, Canada', value: '+1 403 827 4807', href: 'tel:+14038274807' },
  { label: 'GitHub', value: 'github.com/Himadxb', href: 'https://github.com/Himadxb' },
];

export const Contact = () => (
  <section id="contact" aria-labelledby="contact-h" className="py-24 px-4 md:px-8">
    <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-x-16 gap-y-10">
      <div>
        <h2 id="contact-h" className="section-heading">Get in touch</h2>
        <p className="text-[1.075rem] leading-relaxed text-ink-2 max-w-[52ch]">
          I am looking for entry-level roles in cybersecurity, IT support, network and systems administration, DevOps or junior development. If you have a role, a project or just want to talk security, get in touch.
        </p>
        <a
          href="https://www.linkedin.com/in/rajab-shahzad/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary mt-8"
        >
          Message me on LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>

      <dl className="border-t border-line self-start">
        {contactItems.map(({ label, value, href }) => {
          const external = href.startsWith('http');
          return (
            <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 border-b border-line">
              <dt className="text-sm text-subtle">{label}</dt>
              <dd>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="font-medium text-ink hover:text-brand hover:underline inline-flex items-center gap-1"
                >
                  {value}
                  {external && <ArrowUpRight size={14} className="text-subtle" aria-hidden="true" />}
                  {external && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              </dd>
            </div>
          );
        })}
      </dl>
    </div>

    <footer className="max-w-6xl mx-auto mt-24 pt-6 border-t border-line flex flex-wrap items-center justify-between gap-4 text-sm text-subtle">
      <p>&copy; {new Date().getFullYear()} Rajab Shahzad. Built with React and TypeScript, served with HSTS, CSP and strict security headers.</p>
      <a href="#home" className="inline-flex items-center gap-1 text-ink-2 hover:text-ink no-print">
        Back to top <ArrowUp size={14} aria-hidden="true" />
      </a>
    </footer>
  </section>
);
