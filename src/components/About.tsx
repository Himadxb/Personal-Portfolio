const highlights = [
  { label: 'Cybersecurity', value: 'Audits, hardening, pen testing, OWASP' },
  { label: 'Network & DevSecOps', value: '3x Cisco CCNA, Linux, Docker, CI/CD' },
  { label: 'Full-stack development', value: 'React, TypeScript, Node.js, Python' },
  { label: 'Leadership', value: 'Student Council President, REVV Society founder' },
];

export const About = () => (
  <section id="about" aria-labelledby="about-h" className="py-24 px-4 md:px-8">
    <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_20rem] gap-x-16 gap-y-10">
      <div>
        <h2 id="about-h" className="section-heading">About me</h2>
        <div className="space-y-5 text-[1.075rem] leading-[1.75] text-ink-2 max-w-[62ch]">
          <p>
            I graduated in August 2026 with a BSc in Information Technology (High Distinction) from Curtin University Dubai. My main focus is cybersecurity, and that is the work I want to do full time.
          </p>
          <p>
            At CALX I ran security audits and vulnerability assessments, hardened Linux and VPS servers and segmented networks behind firewalls. I also built a full company website and secured it against the OWASP Top 10, including XSS, SQL injection and CSRF.
          </p>
          <p>
            Next to that I am growing into network engineering, DevOps and DevSecOps. I hold three Cisco CCNA certifications, work with Docker, Git and CI/CD, and automate with Python and Ruby. Full-stack development is the supporting skill that lets me understand how things get built before I try to break them.
          </p>
          <p>
            I also led the Curtin Dubai Student Council for 3,000+ students and founded REVV Society. Outside of tech I enjoy music, basketball, cycling and skating.
          </p>
        </div>
      </div>

      <aside aria-label="At a glance" className="lg:pt-[4.25rem]">
        <dl className="border-t border-line">
          {highlights.map(({ label, value }) => (
            <div key={label} className="py-4 border-b border-line">
              <dt className="text-sm text-subtle">{label}</dt>
              <dd className="mt-1 font-medium text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  </section>
);
