import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';
import { TiltedCard } from './TiltedCard';
import { ImageIcon, VideoIcon, CalendarDays, Star } from 'lucide-react';

interface EventMediaProps {
  label?: string;
}

const EventMedia = ({ label = 'Add Event Photos / Video' }: EventMediaProps) => (
  <div className="media-placeholder aspect-video group/media relative mb-0">
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
      <div className="flex gap-2">
        <div className="p-2 rounded-lg bg-gray-200/60 dark:bg-white/5 border border-dashed border-gray-300 dark:border-gray-700">
          <ImageIcon className="w-5 h-5 text-gray-400 dark:text-gray-600" />
        </div>
        <div className="p-2 rounded-lg bg-gray-200/60 dark:bg-white/5 border border-dashed border-gray-300 dark:border-gray-700">
          <VideoIcon className="w-5 h-5 text-gray-400 dark:text-gray-600" />
        </div>
      </div>
      <span className="text-[10px] font-mono tracking-widest uppercase text-gray-400 dark:text-gray-600 text-center px-4">
        {label}
      </span>
    </div>
  </div>
);

const events = [
  {
    title: '24H Endurance Race by Hankook',
    date: 'January 2025',
    venue: 'Dubai Autodrome',
    desc: 'Led a student trip to Dubai Autodrome. Coordinated logistics, registrations, and on-site engagement, including media competitions.',
    mediaLabel: 'Add Race Day Photos / Highlight Reel',
    upcoming: false,
  },
  {
    title: 'The Grand Picnic @ Safa Park',
    date: 'February 2025',
    venue: 'Safa Park, Dubai',
    desc: 'Organized student attendance at a massive automotive and lifestyle event to facilitate networking outside the campus environment.',
    mediaLabel: 'Add Event Gallery / Videos',
    upcoming: false,
  },
  {
    title: 'Desert Iftar, Revv x CurtinLife',
    date: 'March 2025',
    venue: 'Dubai Desert',
    desc: 'Co-led one of the largest student events of the year with 80–100 attendees. Introduced the first-ever student convoy and car meet at the university.',
    mediaLabel: 'Add Convoy & Iftar Photos / Recap Video',
    upcoming: false,
  },
  {
    title: 'Sharjah Classic Car Museum Visit',
    date: 'March 2025',
    venue: 'Sharjah, UAE',
    desc: 'Organized an educational visit focused on automotive history and design, connecting students with the cultural roots of the industry.',
    mediaLabel: 'Add Museum Visit Gallery',
    upcoming: false,
  },
  {
    title: 'Revv Cars & BBQ',
    date: 'October 2025',
    venue: 'Dubai, UAE',
    desc: 'Hosted a large-scale, drivers-only car meet with a convoy and BBQ to strengthen the core driver community and celebrate the society.',
    mediaLabel: 'Add Cars & BBQ Photos / Recap',
    upcoming: false,
  },
  {
    title: 'Dubai Baja International',
    date: 'Late 2025',
    venue: 'Dubai, UAE',
    desc: 'Coordinated student participation in an international off-road motorsport event, representing the university on a global stage.',
    mediaLabel: 'Add Off-Road Event Coverage',
    upcoming: false,
  },
  {
    title: 'Curtin Revv Fest',
    date: 'Late 2026',
    venue: 'Curtin University Dubai',
    desc: 'IN THE WORKS — Organizing a massive, multi-university car meet to celebrate automotive culture, create cross-campus engagement, and position the university as a regional hub for student-led automotive initiatives.',
    mediaLabel: 'Coming Soon — Media Will Drop Here',
    upcoming: true,
  },
];

export const Events = () => (
  <section id="events" className="py-24 px-4 md:px-8 bg-gray-50 dark:bg-[#0a0a14]">
    <div className="max-w-7xl mx-auto">
      <SectionReveal>
        <SectionBadge label="Events & Leadership" />
        <h2 className="section-heading text-gray-900 dark:text-white mb-4">
          <BlurText text="Community & Culture" />
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-12 max-w-xl">
          A track record of executing memorable experiences — from international motorsport events to campus-wide community gatherings.
        </p>
      </SectionReveal>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {events.map(({ title, date, venue, desc, mediaLabel, upcoming }) => (
          <TiltedCard key={title} className={`overflow-hidden flex flex-col ${upcoming ? 'ring-2 ring-accent/30 dark:ring-accent/40' : ''}`}>
            {/* Media placeholder */}
            <EventMedia label={mediaLabel} />

            {/* Content */}
            <div className="p-5 flex flex-col gap-3 flex-1">
              {/* Header row */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-bold text-gray-900 dark:text-white leading-snug">{title}</h3>
                </div>
                {upcoming && (
                  <span className="flex-shrink-0 flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium tracking-widest uppercase bg-accent/10 text-accent border border-accent/20">
                    <Star className="w-2.5 h-2.5" />
                    Upcoming
                  </span>
                )}
              </div>

              {/* Meta */}
              <div className="flex items-center gap-3 text-xs text-gray-400 dark:text-gray-500">
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5" />
                  {date}
                </span>
                <span className="w-px h-3 bg-gray-200 dark:bg-gray-700" />
                <span>{venue}</span>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1">{desc}</p>
            </div>
          </TiltedCard>
        ))}
      </div>
    </div>
  </section>
);
