import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ImageIcon, VideoIcon, ChevronLeft, ChevronRight } from 'lucide-react';

type MediaItem =
  | { type: 'image'; src: string }
  | { type: 'video'; src: string };

const buildMedia = (folder: string, images: string[], videos: string[]): MediaItem[] => [
  ...images.map((f) => ({ type: 'image' as const, src: `/events/${folder}/${f}` })),
  ...videos.map((f) => ({ type: 'video' as const, src: `/events/${folder}/${f}` })),
];

// Fallback card for events without media assets yet.
const EmptyPlaceholder = ({ folder }: { folder: string }) => (
  <div className="aspect-[4/3] rounded-xl border-2 border-dashed border-line
                  bg-gradient-to-br from-gray-100 to-gray-200/60
                  flex flex-col items-center justify-center gap-3 group/empty
                  hover:border-brand/40 transition-colors duration-300">
    <div className="flex gap-2">
      <div className="p-2 rounded-lg bg-sunken border border-dashed border-line">
        <ImageIcon className="w-6 h-6 text-subtle" />
      </div>
      <div className="p-2 rounded-lg bg-sunken border border-dashed border-line">
        <VideoIcon className="w-6 h-6 text-subtle" />
      </div>
    </div>
    <span className="text-[10px] font-mono tracking-widest uppercase text-subtle text-center px-4">
      Coming Soon
    </span>
    <span className="sr-only">
      /public/events/{folder}/
    </span>
  </div>
);

interface CarouselProps {
  media: MediaItem[];
  folder: string;
  title: string;
}

const Carousel = ({ media, folder, title }: CarouselProps) => {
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
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={`${title} photos and videos`}
      tabIndex={total > 1 ? 0 : undefined}
      onKeyDown={(e) => { if (total < 2) return; if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); }}
      className="relative aspect-[4/3] rounded-md overflow-hidden bg-black group/gallery select-none"
    >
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
              alt={`${title}, photo ${current + 1} of ${total}`}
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




      {total > 1 && (
        <>
          <button
            onClick={() => go(-1)}
            aria-label="Previous item"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10
                       w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-sm
                       flex items-center justify-center text-white
                       sm:opacity-0 sm:group-hover/gallery:opacity-100 sm:group-focus-within/gallery:opacity-100 transition-opacity duration-200"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next item"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10
                       w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-sm
                       flex items-center justify-center text-white
                       sm:opacity-0 sm:group-hover/gallery:opacity-100 sm:group-focus-within/gallery:opacity-100 transition-opacity duration-200"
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
                aria-current={i === current ? 'true' : undefined}
                className={`rounded-full transition-all duration-200 relative before:absolute before:-inset-2 before:content-[''] ${
                  i === current
                    ? 'w-5 h-1.5 bg-white'
                    : m.type === 'video'
                    ? 'w-1.5 h-1.5 bg-white/70 hover:bg-white'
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
  <section id="events" aria-labelledby="events-h" className="py-24 px-4 md:px-8">
    <div className="max-w-6xl mx-auto">
      <h2 id="events-h" className="section-heading !mb-3">Events and community</h2>
      <p className="text-ink-2 mb-12 max-w-[62ch]">
        A track record of executing memorable experiences, from international motorsport events
        to campus-wide community gatherings.
      </p>

      <div className="grid md:grid-cols-2 gap-x-10 gap-y-14">
        {events.map(({ title, date, venue, desc, folder, images, videos, credits, upcoming }) => {
          const media = buildMedia(folder, images, videos);
          const eventCredits = credits ?? [];
          return (
            <article key={title} aria-labelledby={`ev-${folder}`} className="flex flex-col">
              <Carousel media={media} folder={folder} title={title} />
              <div className="pt-5 flex flex-col gap-2 flex-1">
                <p className="text-sm text-subtle">
                  {date} · {venue}
                  {upcoming && <span className="ml-2 inline-block px-1.5 py-px rounded border border-brand/40 text-brand text-xs font-medium align-middle">Upcoming</span>}
                </p>
                <h3 id={`ev-${folder}`} className="text-lg font-semibold text-ink leading-snug">{title}</h3>
                <p className="text-ink-2 leading-relaxed">{desc}</p>
                {eventCredits.length > 0 && (
                  <p className="text-sm text-subtle">
                    Photos by{' '}
                    {eventCredits.map((credit, idx) => (
                      <span key={credit.href}>
                        {idx > 0 ? ', ' : ''}
                        <a href={credit.href} target="_blank" rel="noopener noreferrer" className="underline decoration-line hover:text-ink">
                          @{credit.name}
                        </a>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);