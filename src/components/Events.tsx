import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';
import { TiltedCard } from './TiltedCard';
import { ImageIcon, VideoIcon, CalendarDays, Star, UploadCloud } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Media placeholder for events                                       */
/*  HOW TO ADD YOUR PHOTOS/VIDEOS:                                     */
/*                                                                     */
/*  1. IMAGES: Place your images inside /public/events/<event-folder>/ */
/*     Then replace the <EventMedia> component with:                   */
/*     <img src="/events/my-event/photo.jpg" className="w-full h-full  */
/*       object-cover rounded-xl" alt="event name" />                  */
/*                                                                     */
/*  2. VIDEOS (self-hosted): Replace with:                             */
/*     <video src="/events/my-event/video.mp4" controls               */
/*       className="w-full rounded-xl" />                              */
/*                                                                     */
/*  3. VIDEOS (YouTube/Vimeo embed): Replace with:                    */
/*     <iframe src="https://www.youtube.com/embed/VIDEO_ID"            */
/*       className="w-full aspect-video rounded-xl" allowFullScreen /> */
/* ------------------------------------------------------------------ */

interface EventMediaProps {
  label?: string;
}

const EventMedia = ({ label = 'Add Event Photos / Videos' }: EventMediaProps) => (
  <div className="relative aspect-video rounded-xl overflow-hidden
                  bg-gradient-to-br from-gray-100 to-gray-200/60 dark:from-gray-800/60 dark:to-gray-900/60
                  border-2 border-dashed border-gray-300 dark:border-gray-700
                  hover:border-brand/40 transition-colors duration-300 group/media">
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5">
      <div className="flex gap-2">
        <div className="p-2 rounded-lg bg-gray-200/60 dark:bg-white/5 border border-dashed border-gray-300 dark:border-gray-700">
          <ImageIcon className="w-5 h-5 text-gray-400 dark:text-gray-600 group-hover/media:text-brand/50 transition-colors" />
        </div>
        <div className="p-2 rounded-lg bg-gray-200/60 dark:bg-white/5 border border-dashed border-gray-300 dark:border-gray-700">
          <VideoIcon className="w-5 h-5 text-gray-400 dark:text-gray-600 group-hover/media:text-brand/50 transition-colors" />
        </div>
      </div>
      <span className="text-[10px] font-mono tracking-widest uppercase text-gray-400 dark:text-gray-600 text-center px-4 group-hover/media:text-brand/50 transition-colors">
        {label}
      </span>
      <div className="flex items-center gap-1 opacity-0 group-hover/media:opacity-100 transition-opacity text-[9px] font-mono text-brand/50">
        <UploadCloud className="w-3 h-3" />
        <span>Replace in Events.tsx</span>
      </div>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/*  Events data                                                         */
/* ------------------------------------------------------------------ */

const events = [
  {
    title: '24H Endurance Race by Hankook',
    date: 'January 2025',
    venue: 'Dubai Autodrome',
    desc: 'Led a student trip to Dubai Autodrome. Coordinated logistics, registrations, and on-site engagement.',
    mediaLabel: 'Add Race Day Photos / Highlight Reel',
    upcoming: false,
  },
  {
    title: 'The Grand Picnic @ Safa Park',
    date: 'February 2025',
    venue: 'Safa Park, Dubai',
    desc: 'Organized student attendance at a massive automotive and lifestyle event to facilitate networking outside the campus.',
    mediaLabel: 'Add Event Gallery / Videos',
    upcoming: false,
  },
  {
    title: 'Desert Iftar, Revv x CurtinLife',
    date: 'March 2025',
    venue: 'Dubai Desert',
    desc: 'Co-led one of the largest student events of the year (80–100 attendees). Introduced the first-ever student convoy and car meet at the university.',
    mediaLabel: 'Add Convoy & Iftar Photos / Recap Video',
    upcoming: false,
  },
  {
    title: 'Sharjah Classic Car Museum Visit',
    date: 'March 2025',
    venue: 'Sharjah, UAE',
    desc: 'Organized an educational visit focused on automotive history and design.',
    mediaLabel: 'Add Museum Visit Gallery',
    upcoming: false,
  },
  {
    title: 'Revv Cars & BBQ',
    date: 'October 2025',
    venue: 'Dubai, UAE',
    desc: 'Hosted a large-scale, drivers-only car meet with a convoy and BBQ to strengthen the core driver community.',
    mediaLabel: 'Add Cars & BBQ Photos / Recap Video',
    upcoming: false,
  },
  {
    title: 'Dubai Baja International',
    date: 'Late 2025',
    venue: 'Dubai, UAE',
    desc: 'Coordinated student participation in an international off-road motorsport event.',
    mediaLabel: 'Add Off-Road Event Coverage',
    upcoming: false,
  },
  {
    title: 'Curtin Revv Fest',
    date: 'Late 2026',
    venue: 'Curtin University Dubai',
    desc: 'IN THE WORKS — A large-scale, multi-university car meet that will bring together students, exhibitors, sponsors, and partners across the UAE.',
    mediaLabel: 'Coming Soon — Media Will Drop Here',
    upcoming: true,
  },
];

/* ------------------------------------------------------------------ */
/*  Section                                                             */
/* ------------------------------------------------------------------ */

export const Events = () => (
  <section id="events" className="py-24 px-4 md:px-8 bg-gray-50 dark:bg-[#0a0a14]">
    <div className="max-w-7xl mx-auto">
      <SectionReveal>
        <SectionBadge label="Events & Leadership" />
        <h2 className="section-heading text-gray-900 dark:text-white mb-4">
          <BlurText text="Community & Culture" />
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-12 max-w-xl">
          A track record of executing memorable experiences — from international motorsport events
          to campus-wide community gatherings.
        </p>
      </SectionReveal>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {events.map(({ title, date, venue, desc, mediaLabel, upcoming }) => (
          <TiltedCard
            key={title}
            className={`overflow-hidden flex flex-col ${upcoming ? 'ring-2 ring-accent/30 dark:ring-accent/40' : ''}`}
          >
            {/* Media placeholder */}
            <div className="p-4 pb-0">
              <EventMedia label={mediaLabel} />
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col gap-3 flex-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-bold text-gray-900 dark:text-white leading-snug flex-1 min-w-0">
                  {title}
                </h3>
                {upcoming && (
                  <span className="flex-shrink-0 flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium tracking-widest uppercase bg-accent/10 text-accent border border-accent/20">
                    <Star className="w-2.5 h-2.5" />
                    Upcoming
                  </span>
                )}
              </div>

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
