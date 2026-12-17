import { SectionReveal, SectionBadge } from './SectionReveal';

const roles = [
  {
    role: 'IT and Cybersecurity Associate',
    org: 'CALX International Auditing & Tax Agency',
    period: 'Jul to Oct 2026',
    bullets: [
      'Ran penetration tests, security audits and vulnerability assessments on servers, networks and internal systems, then wrote remediation reports that non-technical stakeholders could act on.',
      'Hardened Linux and VPS servers and segmented networks behind firewalls to shrink the attack surface.',
      'Built and validated AI automation workflows and Model Context Protocol (MCP) integrations used in day-to-day audit work.',
      'Wrote Python and Ruby scripts to automate repetitive IT and audit tasks and cut manual errors.',
    ],
  },
  {
    role: 'Full-Stack Web Developer and UI/UX Security Intern',
    org: 'Real Content for Real People',
    period: 'Jun to Aug 2026',
    bullets: [
      'Designed, built and deployed the company website end to end, from architecture and database design through post-launch support.',
      'Hardened it against XSS, SQL injection and CSRF, and set up secure authentication, session management, SSL/TLS and security headers.',
      'Set up a CRM and connected it to the site with Zapier workflows, and integrated APIs and payment gateways.',
      'Tested functionality and security before release, and tuned the site for speed, mobile use and SEO.',
    ],
  },
  {
    role: 'President, Student Council',
    org: 'Curtin University Dubai',
    period: 'Sep 2025 to Aug 2026',
    bullets: [
      'Led student governance for 3,000+ students and coordinated council initiatives and 20+ community events.',
      'Represented students at Academic Board meetings and supported 25+ societies and clubs.',
      'Mentored the six-member VP team and wrote a full handover document for the next president.',
    ],
  },
  {
    role: 'Founder and President, REVV Society',
    org: 'Curtin University Dubai',
    period: 'Jan 2025 to Present',
    bullets: [
      'Founded the automotive society from scratch and grew it to 150+ members. It won Best Society in Semester 1, 2025.',
      'Ran car meetups, convoys, exhibitions and group drives, handling logistics, venues, sponsors and media.',
    ],
  },
  {
    role: 'Website & Design Officer, Communications',
    org: 'Curtin University Dubai',
    period: 'Sep 2024 to Sep 2025',
    bullets: [
      'Updated the university events calendar, ensuring accurate and timely information.',
      'Designed and edited reels for the @curtinlifedubai Instagram account to engage students.',
    ],
  },
  {
    role: 'Event Technology & Logistics Specialist',
    org: 'Freelance',
    period: 'Ongoing',
    bullets: [
      'Deployed and managed end-to-end attendee registration infrastructure, engineering POS-driven check-in pipelines that processed thousands of entries with zero downtime across multiple high-profile events.',
      'Delivered mission-critical gate pass generation and credentialing systems at major regional productions: WOW Awards Middle East, Icons of Porsche, and Arabian Bike Week.',
    ],
  },
];

export const Experience = () => (
  <section id="experience" className="py-24 px-4 md:px-8 bg-gray-50 dark:bg-[#0d1014]">
    <div className="max-w-6xl mx-auto">
      <SectionReveal>
        <SectionBadge label="Experience" />
        <h2 className="section-heading text-gray-900 dark:text-white mb-12">
          Roles & Leadership
        </h2>
      </SectionReveal>

      <div>
        {roles.map(({ role, org, period, bullets }) => (
          <article className="role" key={role}>
            <div>
              <p className="text-brand font-semibold">{org}</p>
              <p className="text-sm mt-2">{period}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">{role}</h3>
              <ul className="list-disc pl-5 space-y-2 marker:text-brand">
                {bullets.map(b => <li key={b}>{b}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
