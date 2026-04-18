import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';
import { HandHeart } from 'lucide-react';

const volunteering = [
  {
    role: 'Crew Member',
    org: 'The Hanging House',
    period: 'Feb 2025 · 1 mo',
    event: 'Nissan Kicks Launch Event',
    summary:
      'Handled client requests, coordinated cross-team tasks, supported setup, guest management, and live troubleshooting.',
  },
  {
    role: 'Event Technology Support',
    org: 'Dreamcast',
    period: 'Dec 2024 · 1 mo',
    event: 'AI Elevate (Harvard Business School and Digital Data Design Institution)',
    summary:
      'Operated POS registration check-ins, managed ushering and crowd movement, and supported event logistics execution.',
  },
  {
    role: 'Event Technology & Logistics Assistant',
    org: 'Dreamcast',
    period: 'Dec 2024 · 1 mo',
    event: "EWSN'2024 by Technology Innovation Institute",
    summary:
      'Managed ticketing and badge printing, built custom Excel-based attendee badges, and supported core operations.',
  },
  {
    role: 'Event Logistics Associate',
    org: 'Dreamcast',
    period: 'Nov 2024 · 1 mo',
    event: 'Icons of Porsche (IOP)',
    summary:
      'Supported clients, coordinated with teams, generated parking and gate passes via POS, and handled entry scanning.',
  },
  {
    role: 'Event Support Coordinator',
    org: 'ALN',
    period: 'Nov 2024 · 1 mo',
    event: 'African Legal Network at Dubai Business Bay',
    summary:
      'Managed registration, assisted ushering, and coordinated with media and logistics teams for smooth execution.',
  },
  {
    role: 'POS & Event Services Assistant',
    org: 'Dreamcast',
    period: 'Nov 2024 · 1 mo',
    event: 'Arabian Bike Week (RAK)',
    summary:
      'Managed NFC card sales, activations, top-ups, and purchases while supporting payment-system continuity on-site.',
  },
  {
    role: 'Show Director (Intern)',
    org: 'WOW Awards Middle East',
    period: 'Oct 2024 · 1 mo',
    event: 'WOW Awards Middle East at Conrad Hotel, Dubai',
    summary:
      'Oversaw event flow, refined show scripts, and managed deliverables with stakeholders under tight deadlines.',
  },
  {
    role: 'Volunteer',
    org: 'House of Rose Professional Pte. Ltd.',
    period: 'Sep 2024 · 1 mo',
    event: 'House of Rose at Anantara Hotel, Dubai',
    summary:
      'Handled attendee registration, ushering flow, and designed presentation slides for key event messaging.',
  },
  {
    role: 'Sales Assistant',
    org: 'BeingShe',
    period: 'Jun 2024 · 1 mo',
    event: 'BeingShe Panel Discussion at University of Birmingham, Dubai',
    summary:
      'Welcomed guests, managed registration and goodies, supported stage flow, and promoted membership information.',
  },
  {
    role: 'Volunteer',
    org: 'Curtin University Dubai',
    period: 'May 2024 · 1 mo',
    event: 'Hackathon Challenge',
    summary: 'Supported crowd control, ushering, and event deliverables.',
  },
  {
    role: 'Social Media Intern',
    org: 'Danube Sports World',
    period: 'Apr 2024 · 1 mo',
    event: 'Autism Transformation Carnival',
    summary:
      'Captured event photography with a participant-first approach for inclusive and meaningful documentation.',
  },
  {
    role: 'Volunteer',
    org: 'AIESEC',
    period: 'Mar 2023 · 1 mo',
    event: 'Secret Beach Cleanup, Dubai',
    summary: 'Contributed to environmental volunteering through public beach cleanup.',
  },
];

export const Volunteering = () => (
  <section id="volunteering" className="py-24 px-4 md:px-8 bg-white dark:bg-[#080810]">
    <div className="max-w-6xl mx-auto">
      <SectionReveal>
        <SectionBadge label="Volunteering" />
        <h2 className="section-heading text-gray-900 dark:text-white mb-4">
          <BlurText text="Community Contributions" />
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-12 max-w-3xl">
          Hands-on contributions across major events in logistics, registration technology, show operations, media support, and attendee experience.
        </p>
      </SectionReveal>

      <div className="grid md:grid-cols-2 gap-6">
        {volunteering.map(({ role, org, period, event, summary }, i) => (
          <SectionReveal key={`${role}-${event}`} delay={i * 80}>
            <div className="glass-card p-6 h-full border border-gray-200/60 dark:border-white/10 hover:-translate-y-1 transition-transform duration-200">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-brand/10 dark:bg-brand/20 flex items-center justify-center">
                    <HandHeart className="w-4 h-4 text-brand" />
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-brand">{org}</p>
                    <h3 className="text-base font-bold text-gray-900 dark:text-white">{role}</h3>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-gray-400 dark:text-gray-500">{period}</span>
              </div>

              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{event}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{summary}</p>
            </div>
          </SectionReveal>
        ))}
      </div>
    </div>
  </section>
);
