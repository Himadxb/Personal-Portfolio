import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const volunteering = [
  { role: 'Crew Member', org: 'The Hanging House', period: 'Feb 2025', event: 'Nissan Kicks Launch Event', summary: 'Handled client requests, coordinated cross-team tasks, supported setup, guest management, and live troubleshooting.' },
  { role: 'Event Technology Support', org: 'Dreamcast', period: 'Dec 2024', event: 'AI Elevate (Harvard Business School and Digital Data Design Institution)', summary: 'Operated POS registration check-ins, managed ushering and crowd movement, and supported event logistics execution.' },
  { role: 'Event Technology & Logistics Assistant', org: 'Dreamcast', period: 'Dec 2024', event: "EWSN'2024 by Technology Innovation Institute", summary: 'Managed ticketing and badge printing, built custom Excel-based attendee badges, and supported core operations.' },
  { role: 'Event Logistics Associate', org: 'Dreamcast', period: 'Nov 2024', event: 'Icons of Porsche (IOP)', summary: 'Supported clients, coordinated with teams, generated parking and gate passes via POS, and handled entry scanning.' },
  { role: 'Event Support Coordinator', org: 'ALN', period: 'Nov 2024', event: 'African Legal Network at Dubai Business Bay', summary: 'Managed registration, assisted ushering, and coordinated with media and logistics teams for smooth execution.' },
  { role: 'POS & Event Services Assistant', org: 'Dreamcast', period: 'Nov 2024', event: 'Arabian Bike Week (RAK)', summary: 'Managed NFC card sales, activations, top-ups, and purchases while supporting payment-system continuity on-site.' },
  { role: 'Show Director (Intern)', org: 'WOW Awards Middle East', period: 'Oct 2024', event: 'WOW Awards Middle East at Conrad Hotel, Dubai', summary: 'Oversaw event flow, refined show scripts, and managed deliverables with stakeholders under tight deadlines.' },
  { role: 'Volunteer', org: 'House of Rose Professional Pte. Ltd.', period: 'Sep 2024', event: 'House of Rose at Anantara Hotel, Dubai', summary: 'Handled attendee registration, ushering flow, and designed presentation slides for key event messaging.' },
  { role: 'Sales Assistant', org: 'BeingShe', period: 'Jun 2024', event: 'BeingShe Panel Discussion at University of Birmingham, Dubai', summary: 'Welcomed guests, managed registration and goodies, supported stage flow, and promoted membership information.' },
  { role: 'Volunteer', org: 'Curtin University Dubai', period: 'May 2024', event: 'Hackathon Challenge', summary: 'Supported crowd control, ushering, and event deliverables.' },
  { role: 'Social Media Intern', org: 'Danube Sports World', period: 'Apr 2024', event: 'Autism Transformation Carnival', summary: 'Captured event photography with a participant-first approach for inclusive and meaningful documentation.' },
  { role: 'Volunteer', org: 'AIESEC', period: 'Mar 2023', event: 'Secret Beach Cleanup, Dubai', summary: 'Contributed to environmental volunteering through public beach cleanup.' },
];

const INITIAL = 5;

export const Volunteering = () => {
  const [all, setAll] = useState(false);
  const shown = all ? volunteering : volunteering.slice(0, INITIAL);
  return (
    <section id="volunteering" aria-labelledby="vol-h" className="py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 id="vol-h" className="section-heading !mb-3">Volunteering and event work</h2>
        <p className="text-ink-2 mb-10 max-w-[62ch]">
          Hands-on contributions across major events in logistics, registration technology, show operations, media support, and attendee experience.
        </p>

        <ul id="vol-list">
          {shown.map(({ role, org, period, event, summary }) => (
            <li key={`${role}-${event}`} className="role">
              <div>
                <p className="font-medium text-ink">{org}</p>
                <p className="text-sm text-subtle mt-1">{period}</p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-ink">{role} <span className="font-normal text-ink-2">· {event}</span></h3>
                <p className="mt-1.5 text-ink-2 max-w-[62ch]">{summary}</p>
              </div>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setAll((v) => !v)}
          aria-expanded={all}
          aria-controls="vol-list"
          className="btn mt-6"
        >
          {all ? 'Show fewer' : `Show all ${volunteering.length} roles`}
          <ChevronDown size={16} className={all ? 'rotate-180 transition-transform' : 'transition-transform'} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
