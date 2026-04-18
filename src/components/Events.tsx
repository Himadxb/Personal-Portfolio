import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';
import { TiltedCard } from './TiltedCard';
import { ImageIcon, VideoIcon, CalendarDays, Star, ChevronLeft, ChevronRight } from 'lucide-react';

type MediaItem =
  | { type: 'image'; src: string }
  | { type: 'video'; src: string };

const buildMedia = (folder: string, images: string[], videos: string[]): MediaItem[] => [
  ...images.map((f) => ({ type: 'image' as const, src: `/events/${folder}/${f}` })),
  ...videos.map((f) => ({ type: 'video' as const, src: `/events/${folder}/${f}` })),
];

// Fallback card for events without media assets yet.
const EmptyPlaceholder = ({ folder }: { folder: string }) => (
  <div className="aspect-[4/3] rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700
                  bg-gradient-to-br from-gray-100 to-gray-200/60 dark:from-gray-800/60 dark:to-gray-900/60
                  flex flex-col items-center justify-center gap-3 group/empty
                  hover:border-brand/40 transition-colors duration-300">
    <div className="flex gap-2">
      <div className="p-2 rounded-lg bg-gray-200/60 dark:bg-white/5 border border-dashed border-gray-300 dark:border-gray-700">
        <ImageIcon className="w-6 h-6 text-gray-400 dark:text-gray-600" />
      </div>
      <div className="p-2 rounded-lg bg-gray-200/60 dark:bg-white/5 border border-dashed border-gray-300 dark:border-gray-700">
        <VideoIcon className="w-6 h-6 text-gray-400 dark:text-gray-600" />
      </div>
    </div>
    <span className="text-[10px] font-mono tracking-widest uppercase text-gray-400 dark:text-gray-600 text-center px-4">
      Coming Soon
    </span>
    <span className="text-[9px] font-mono text-gray-300 dark:text-gray-700">
      /public/events/{folder}/
    </span>
  </div>
);

interface CarouselProps {
  media: MediaItem[];
  folder: string;
}

const Carousel = ({ media, folder }: CarouselProps) => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const total = media.length;
  const videoRef = useRef<HTMLVideoElement>(null);

  if (total === 0) return <EmptyPlaceholder folder={folder} />;

  const go = (dir: 1 | -1) => {
    videoRef.current?.pause();
    setDirection(dir);
    setCurrent((i) => (i + dir + total) % total);
  };

  const item = media[current];
  const isImg = item.type === 'image';
  const isHardMutedEvent = folder === 'cars-bbq';
  const shouldFillVideo = folder === 'dubai-baja';
  const shouldContainImage = folder === 'revvfest';
  const imgCount = media.filter((m) => m.type === 'image').length;
  const vidCount = media.filter((m) => m.type === 'video').length;

  return (
    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-black group/gallery select-none">
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={{
            enter: (d: number) => ({ x: d * 60, opacity: 0 }),
            center: { x: 0, opacity: 1 },
            exit: (d: number) => ({ x: d * -60, opacity: 0 }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          {isImg ? (
            <img
              src={item.src}
              alt={`Photo ${current + 1}`}
              className={`w-full h-full ${shouldContainImage ? 'object-contain bg-black' : 'object-cover'}`}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          ) : (
            <video
              ref={videoRef}
              src={item.src}
              controls
              muted={isHardMutedEvent}
              onLoadedMetadata={() => {
                if (!isHardMutedEvent || !videoRef.current) return;
                videoRef.current.muted = true;
                videoRef.current.volume = 0;
              }}
              onVolumeChange={() => {
                if (!isHardMutedEvent || !videoRef.current) return;
                videoRef.current.muted = true;
                videoRef.current.volume = 0;
              }}
              playsInline
              preload="metadata"
              className={`w-full h-full bg-black ${shouldFillVideo ? 'object-cover' : 'object-contain'}`}
            />
          )}
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-black/50 to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-black/50 to-transparent pointer-events-none" />

      {total > 1 && (
        <>
          <button
            onClick={() => go(-1)}
            aria-label="Previous"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10
                       w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-sm
                       flex items-center justify-center text-white
                       opacity-0 group-hover/gallery:opacity-100
                       transition-all duration-200 hover:scale-110"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10
                       w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-sm
                       flex items-center justify-center text-white
                       opacity-0 group-hover/gallery:opacity-100
                       transition-all duration-200 hover:scale-110"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      <div className="absolute top-2.5 right-2.5 z-10 flex gap-1.5">
        <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono
                          backdrop-blur-sm bg-black/60 text-white`}>
          {isImg
            ? <><ImageIcon className="w-3 h-3" /> Photo</>
            : <><VideoIcon className="w-3 h-3" /> Video</>
          }
        </span>
        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono backdrop-blur-sm bg-black/60 text-white">
          {current + 1} / {total}
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10 px-3 pb-3 flex flex-col items-center gap-1.5">
        {(imgCount > 0 && vidCount > 0) && (
          <div className="flex gap-2 text-[9px] font-mono">
            <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-gray-300">
              {imgCount} photo{imgCount !== 1 ? 's' : ''}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-gray-300">
              {vidCount} video{vidCount !== 1 ? 's' : ''}
            </span>
          </div>
        )}

        {total > 1 && (
          <div className="flex gap-1.5 flex-wrap justify-center max-w-[90%]">
            {media.map((m, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); videoRef.current?.pause(); setCurrent(i); }}
                aria-label={`Go to item ${i + 1}`}
                className={`rounded-full transition-all duration-200 ${
                  i === current
                    ? 'w-5 h-1.5 bg-white'
                    : m.type === 'video'
                    ? 'w-1.5 h-1.5 bg-brand/70 hover:bg-brand'
                    : 'w-1.5 h-1.5 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const events = [
  {
    title: '24H Endurance Race by Hankook',
    date: 'January 2025',
    venue: 'Dubai Autodrome',
    desc: 'Led a student trip to Dubai Autodrome. Coordinated logistics, registrations, and on-site engagement.',
    folder: 'hankook-24h',
    images: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg',
    ],
    videos: [
      'VIDEO-2025-10-10-17-25-13.mp4',
      'VIDEO-2025-10-10-17-30-27.mp4',
    ],
    credits: [
      { name: 'framesbysree_ (Sreehari)', href: 'https://www.instagram.com/framesbysree_/' },
    ],
    upcoming: false,
  },
  {
    title: 'The Grand Picnic @ Safa Park',
    date: 'February 2025',
    venue: 'Safa Park, Dubai',
    desc: 'Organized student attendance at a massive automotive and lifestyle event to facilitate networking outside the campus.',
    folder: 'grand-picnic',
    images: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg',
      'PHOTO-2025-10-10-19-11-23.jpg',
      'PHOTO-2025-10-10-19-11-23(2).jpg',
      'PHOTO-2025-10-10-19-11-23(3).jpg',
      'PHOTO-2025-10-10-19-11-23(7).jpg',
    ],
    videos: [
      'VIDEO-2025-10-10-19-11-23.mp4',
      'VIDEO-2025-10-10-19-11-23(1).mp4',
      'VIDEO-2025-10-10-19-11-23(2).mp4',
      'VIDEO-2025-10-10-19-11-23(3).mp4',
    ],
    credits: [
      { name: 'garv._png', href: 'https://www.instagram.com/garv._png/' },
    ],
    upcoming: false,
  },
  {
    title: 'Desert Iftar, Revv x CurtinLife',
    date: 'March 2025',
    venue: 'Dubai Desert',
    desc: 'Co-led one of the largest student events of the year (80 to 100 attendees). Introduced the first-ever student convoy and car meet at the university.',
    folder: 'desert-iftar',
    images: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      '6.jpg',
      '7.jpg',
      '8.jpg',
      '9.jpg',
      '10.jpg',
      '11.jpg',
      'PHOTO-2026-01-20-21-50-31(11).jpg',
      'PHOTO-2026-01-27-19-04-05(1).jpg',
      'PHOTO-2026-01-27-19-04-05(2).jpg',
      'PHOTO-2026-01-27-19-04-05(4).jpg',
      'PHOTO-2026-01-27-19-04-05(5).jpg',
      'PHOTO-2026-01-27-19-04-05(6).jpg',
      'PHOTO-2026-01-27-19-04-05(10).jpg',
      'PHOTO-2026-01-27-19-04-05(13).jpg',
      'PHOTO-2026-01-27-19-04-05(14).jpg',
      'PHOTO-2026-01-27-19-04-05(15).jpg',
      'PHOTO-2026-01-27-19-04-05(17).jpg',
      'PHOTO-2026-01-27-19-04-05(18).jpg',
      'PHOTO-2026-01-27-19-04-06(14).jpg',
      'PHOTO-2026-01-27-19-04-06(25).jpg',
      'PHOTO-2026-01-27-19-04-06(26).jpg',
    ],
    videos: [],
    credits: [
      { name: 'framesbysree_ (Sreehari)', href: 'https://www.instagram.com/framesbysree_/' },
    ],
    upcoming: false,
  },
  {
    title: 'Sharjah Classic Car Museum Visit',
    date: 'March 2025',
    venue: 'Sharjah, UAE',
    desc: 'Organized an educational visit focused on automotive history and design.',
    folder: 'sharjah-museum',
    images: [
      '1.jpg',
      '2.jpg',
      '3.jpg',
      '4.jpg',
      'PHOTO-2026-01-27-19-17-36.jpg',
      'PHOTO-2026-01-27-19-17-36(3).jpg',
      'PHOTO-2026-01-27-19-17-36(6).jpg',
      'PHOTO-2026-01-27-19-17-36(7).jpg',
      'PHOTO-2026-01-27-19-17-36(8).jpg',
      'PHOTO-2026-01-27-19-17-36(9).jpg',
      'PHOTO-2026-01-27-19-17-36(10).jpg',
      'PHOTO-2026-01-27-19-17-36(11).jpg',
      'PHOTO-2026-01-27-19-17-36(12).jpg',
      'PHOTO-2026-01-27-19-17-36(13).jpg',
      'PHOTO-2026-01-27-19-17-36(15).jpg',
      'PHOTO-2026-01-27-19-17-36(16).jpg',
      'PHOTO-2026-01-27-19-17-36(17).jpg',
      'PHOTO-2026-01-27-19-17-36(18).jpg',
      'PHOTO-2026-01-27-19-17-36(20).jpg',
      'PHOTO-2026-01-27-19-17-37(1).jpg',
      'PHOTO-2026-01-27-19-17-37(2).jpg',
      'PHOTO-2026-01-27-19-17-37(3).jpg',
    ],
    videos: [],
    credits: [
      { name: 'framesbysree_ (Sreehari)', href: 'https://www.instagram.com/framesbysree_/' },
    ],
    upcoming: false,
  },
  {
    title: 'Revv Cars and BBQ',
    date: 'October 2025',
    venue: 'Dubai, UAE',
    desc: 'Hosted a large-scale, drivers-only car meet with a convoy and BBQ to strengthen the core driver community.',
    folder: 'cars-bbq',
    images: [
      '1.jpg',
      '2.jpg',
      '4.jpg',
      '5.jpg',
      '6.jpg',
      '8.jpg',
      '10.jpg',
    ],
    videos: [
      '3.mp4',
      '7.mp4',
      '9.mp4',
      '11.mp4',
      '12.mp4',
      '13.mp4',
      '14.mp4',
    ],
    credits: [
      { name: 'theyahyaamri', href: 'https://www.instagram.com/theyahyaamri/' }, 
      { name: 'framesbysree_ (Sreehari)', href: 'https://www.instagram.com/framesbysree_/' },
    ],
    upcoming: false,
  },
  {
    title: 'Dubai Baja International',
    date: 'Late 2025',
    venue: 'Dubai, UAE',
    desc: 'Coordinated student participation in an international off-road motorsport event.',
    folder: 'dubai-baja',
    images: [],
    videos: ['VIDEO-2026-01-14-12-10-36(7).mp4'],
    upcoming: false,
  },
  {
    title: 'Curtin Revv Fest',
    date: 'November 2026',
    venue: 'Curtin University Dubai',
    desc: 'Open for November 2026: A large-scale, multi-university car meet that will bring together students, exhibitors, sponsors, and partners across the UAE.',
    folder: 'revvfest',
    images: ['1.jpg'],
    videos: [],
    credits: [
      { name: 'theyahyaamri', href: 'https://www.instagram.com/theyahyaamri/' },
    ],
    upcoming: true,
  },
];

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

      <div className="grid md:grid-cols-2 gap-8">
        {events.map(({ title, date, venue, desc, folder, images, videos, credits, upcoming }) => {
          const media = buildMedia(folder, images, videos);
          const eventCredits = credits ?? [];
          return (
            <TiltedCard
              key={title}
              className={`overflow-hidden flex flex-col ${upcoming ? 'ring-2 ring-accent/30 dark:ring-accent/40' : ''}`}
            >
              <div className="p-4 pb-0">
                <Carousel media={media} folder={folder} />
              </div>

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
                {eventCredits.length > 0 && (
                  <p className="text-xs text-gray-400 dark:text-gray-500">
                    Photo credits:{' '}
                    {eventCredits.map((credit, idx) => (
                      <span key={credit.href}>
                        {idx > 0 ? ', ' : ''}
                        <a
                          href={credit.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-dotted hover:text-brand transition-colors"
                        >
                          @{credit.name}
                        </a>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </TiltedCard>
          );
        })}
      </div>
    </div>
  </section>
);
