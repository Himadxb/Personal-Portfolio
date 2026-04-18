import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';
import { TiltedCard } from './TiltedCard';
import { ImageIcon, VideoIcon, CalendarDays, Star, UploadCloud, ChevronLeft, ChevronRight } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Image carousel for events                                           */
/*  HOW TO ADD YOUR PHOTOS:                                             */
/*  1. Place photos in /public/events/<folder>/ (e.g. hankook-24h/)   */
/*  2. In the events array below, add the filenames to `images`:       */
/*     images: ['photo1.jpg', 'photo2.jpg', 'photo3.jpg']             */
/*  HOW TO ADD VIDEOS (YouTube):                                        */
/*  Use a video field: video: 'https://www.youtube.com/embed/VIDEO_ID' */
/* ------------------------------------------------------------------ */

interface EventGalleryProps {
  images: string[];
  folder: string;
  label?: string;
  video?: string;
}

const EventGallery = ({ images, folder, label, video }: EventGalleryProps) => {
  const [current, setCurrent] = useState(0);
  const total = images.length;

  const prev = () => setCurrent((i) => (i - 1 + total) % total);
  const next = () => setCurrent((i) => (i + 1) % total);

  // No media yet — show placeholder
  if (total === 0 && !video) {
    return (
      <div className="relative aspect-[4/3] rounded-xl overflow-hidden
                      bg-gradient-to-br from-gray-100 to-gray-200/60
                      dark:from-gray-800/60 dark:to-gray-900/60
                      border-2 border-dashed border-gray-300 dark:border-gray-700
                      hover:border-brand/40 transition-colors duration-300 group/empty">
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <div className="flex gap-2">
            <div className="p-2 rounded-lg bg-gray-200/60 dark:bg-white/5 border border-dashed border-gray-300 dark:border-gray-700">
              <ImageIcon className="w-6 h-6 text-gray-400 dark:text-gray-600 group-hover/empty:text-brand/50 transition-colors" />
            </div>
            <div className="p-2 rounded-lg bg-gray-200/60 dark:bg-white/5 border border-dashed border-gray-300 dark:border-gray-700">
              <VideoIcon className="w-6 h-6 text-gray-400 dark:text-gray-600 group-hover/empty:text-brand/50 transition-colors" />
            </div>
          </div>
          <span className="text-[10px] font-mono tracking-widest uppercase text-center text-gray-400 dark:text-gray-600 px-4 group-hover/empty:text-brand/50 transition-colors">
            {label ?? 'Add Event Photos / Videos'}
          </span>
          <div className="flex items-center gap-1 opacity-0 group-hover/empty:opacity-100 transition-opacity text-[9px] font-mono text-brand/50">
            <UploadCloud className="w-3 h-3" />
            <span>/public/events/{folder}/</span>
          </div>
        </div>
      </div>
    );
  }

  // Video embed
  if (video) {
    return (
      <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-black">
        <iframe
          src={video}
          title="Event video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full border-0"
        />
      </div>
    );
  }

  // Image carousel
  return (
    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-black group/gallery select-none">
      <AnimatePresence mode="wait">
        <motion.img
          key={current}
          src={`/events/${folder}/${images[current]}`}
          alt={`Event photo ${current + 1}`}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          draggable={false}
        />
      </AnimatePresence>

      {/* Gradient overlays for arrow visibility */}
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black/40 to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black/40 to-transparent pointer-events-none" />

      {/* Arrows */}
      {total > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous photo"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10
                       w-9 h-9 rounded-full bg-black/50 hover:bg-black/80
                       flex items-center justify-center text-white
                       opacity-0 group-hover/gallery:opacity-100
                       transition-all duration-200 hover:scale-110 backdrop-blur-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next photo"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10
                       w-9 h-9 rounded-full bg-black/50 hover:bg-black/80
                       flex items-center justify-center text-white
                       opacity-0 group-hover/gallery:opacity-100
                       transition-all duration-200 hover:scale-110 backdrop-blur-sm"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Photo counter badge */}
          <div className="absolute top-2.5 right-2.5 z-10 bg-black/60 backdrop-blur-sm text-white text-[11px] font-mono px-2.5 py-1 rounded-full">
            {current + 1} / {total}
          </div>

          {/* Dot indicators */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to photo ${i + 1}`}
                className={`rounded-full transition-all duration-200 ${
                  i === current
                    ? 'w-5 h-1.5 bg-white'
                    : 'w-1.5 h-1.5 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Events data                                                         */
/*  To add photos: populate the `images` array with filenames.         */
/*  Files go in /public/events/<folder>/                               */
/* ------------------------------------------------------------------ */
const events = [
  {
    title: '24H Endurance Race by Hankook',
    date: 'January 2025',
    venue: 'Dubai Autodrome',
    desc: 'Led a student trip to Dubai Autodrome. Coordinated logistics, registrations, and on-site engagement.',
    folder: 'hankook-24h',
    images: [] as string[], // e.g. ['photo1.jpg', 'photo2.jpg']
    upcoming: false,
  },
  {
    title: 'The Grand Picnic @ Safa Park',
    date: 'February 2025',
    venue: 'Safa Park, Dubai',
    desc: 'Organized student attendance at a massive automotive and lifestyle event to facilitate networking outside the campus.',
    folder: 'grand-picnic',
    images: [] as string[],
    upcoming: false,
  },
  {
    title: 'Desert Iftar, Revv x CurtinLife',
    date: 'March 2025',
    venue: 'Dubai Desert',
    desc: 'Co-led one of the largest student events of the year (80 to 100 attendees). Introduced the first-ever student convoy and car meet at the university.',
    folder: 'desert-iftar',
    images: [] as string[],
    upcoming: false,
  },
  {
    title: 'Sharjah Classic Car Museum Visit',
    date: 'March 2025',
    venue: 'Sharjah, UAE',
    desc: 'Organized an educational visit focused on automotive history and design.',
    folder: 'sharjah-museum',
    images: [] as string[],
    upcoming: false,
  },
  {
    title: 'Revv Cars and BBQ',
    date: 'October 2025',
    venue: 'Dubai, UAE',
    desc: 'Hosted a large-scale, drivers-only car meet with a convoy and BBQ to strengthen the core driver community.',
    folder: 'cars-bbq',
    images: [] as string[],
    upcoming: false,
  },
  {
    title: 'Dubai Baja International',
    date: 'Late 2025',
    venue: 'Dubai, UAE',
    desc: 'Coordinated student participation in an international off-road motorsport event.',
    folder: 'dubai-baja',
    images: [] as string[],
    upcoming: false,
  },
  {
    title: 'Curtin Revv Fest',
    date: 'Late 2026',
    venue: 'Curtin University Dubai',
    desc: 'IN THE WORKS: A large-scale, multi-university car meet that will bring together students, exhibitors, sponsors, and partners across the UAE.',
    folder: 'revvfest',
    images: [] as string[],
    upcoming: true,
  },
];

/* ------------------------------------------------------------------ */
/*  Section                                                             */
/* ------------------------------------------------------------------ */
export const Events = () => (
  <section id="events" className="py-24 px-4 md:px-8 bg-gray-50 dark:bg-[#0a0a14]">
    <div className="max-w-6xl mx-auto">
      <SectionReveal>
        <SectionBadge label="Events & Leadership" />
        <h2 className="section-heading text-gray-900 dark:text-white mb-4">
          <BlurText text="Community and Culture" />
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-12 max-w-xl">
          A track record of executing memorable experiences, from international motorsport events
          to campus-wide community gatherings.
        </p>
      </SectionReveal>

      {/* 2-column grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {events.map(({ title, date, venue, desc, folder, images, upcoming }) => (
          <TiltedCard
            key={title}
            className={`overflow-hidden flex flex-col ${upcoming ? 'ring-2 ring-accent/30 dark:ring-accent/40' : ''}`}
          >
            {/* Image gallery */}
            <div className="p-4 pb-0">
              <EventGallery images={images} folder={folder} />
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col gap-3 flex-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-snug flex-1 min-w-0">
                  {title}
                </h3>
                {upcoming && (
                  <span className="flex-shrink-0 flex items-center gap-1 px-2 py-0.5 rounded-full
                                   text-[10px] font-mono font-medium tracking-widest uppercase
                                   bg-accent/10 text-accent border border-accent/20">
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
