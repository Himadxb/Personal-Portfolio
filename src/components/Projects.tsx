import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';
import { SpotlightCard } from './SpotlightCard';
import { ImageIcon, VideoIcon, LayoutGrid, Code2 } from 'lucide-react';

interface MediaPlaceholderProps {
  type: 'image' | 'video' | 'gallery';
  label?: string;
  aspectRatio?: string;
}

const MediaPlaceholder = ({ type, label, aspectRatio = 'aspect-video' }: MediaPlaceholderProps) => {
  const icons = { image: ImageIcon, video: VideoIcon, gallery: LayoutGrid };
  const Icon = icons[type];
  const defaultLabels = { image: 'Image Placeholder', video: 'Video Placeholder', gallery: 'Image Gallery' };

  return (
    <div className={`media-placeholder ${aspectRatio} group relative`}>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <div className="p-3 rounded-xl bg-gray-200/60 dark:bg-white/5 border border-dashed border-gray-300 dark:border-gray-700 group-hover:border-brand/40 transition-colors">
          <Icon className="w-7 h-7 text-gray-400 dark:text-gray-600 group-hover:text-brand/60 transition-colors" />
        </div>
        <span className="text-[10px] font-mono tracking-widest uppercase text-gray-400 dark:text-gray-600 group-hover:text-brand/60 transition-colors">
          {label ?? defaultLabels[type]}
        </span>
        {type === 'gallery' && (
          <div className="flex gap-1.5 mt-1">
            {[1, 2, 3].map((n) => (
              <div key={n} className="w-10 h-7 rounded bg-gray-200 dark:bg-gray-800 border border-dashed border-gray-300 dark:border-gray-700" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const projects = [
  {
    title: 'CodeQuest',
    subtitle: 'University Capstone',
    tag: 'Full-Stack',
    tagColor: 'bg-brand/10 text-brand',
    icon: Code2,
    desc: 'Developed a gamified Python learning platform from the ground up, demonstrating the practical application of modern web technologies and full-stack development.',
    media: { type: 'image' as const, label: 'Add Project Screenshot / Demo Video' },
    tech: ['React', 'Node.js', 'Python', 'Firebase'],
  },
  {
    title: 'Synthetic Media & AI Production',
    subtitle: 'AI Research Project',
    tag: 'AI / ML',
    tagColor: 'bg-accent/10 text-accent',
    icon: VideoIcon,
    desc: 'Explored advanced AI-driven video production workflows. Developed automated pipelines for generating high-fidelity narrator videos from text scripts, integrating custom digital avatars and precise facial feature-swapping capabilities.',
    media: { type: 'video' as const, label: 'Add Demo Reel / Walkthrough Video' },
    tech: ['Python', 'AI Pipelines', 'Blender'],
  },
  {
    title: 'Ocean Nets to Floor Tiles',
    subtitle: 'Engineering Case Study',
    tag: 'Sustainability',
    tagColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    icon: LayoutGrid,
    desc: 'A physical engineering and manufacturing case study focused on sustainable design. Designed a process for recycling end-of-life fishing gear into 500mm modular flooring, utilizing polymer separation, shredding, and single-screw extrusion.',
    media: { type: 'gallery' as const, label: 'Add Project Documentation / Images' },
    tech: ['Manufacturing', '3D Printing', 'Polymer Engineering'],
  },
  {
    title: 'Web & Interactive Platforms',
    subtitle: 'Ongoing Development',
    tag: 'Web Dev',
    tagColor: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
    icon: Code2,
    desc: 'Leveraging React, Node.js, and Firebase to build responsive, user-focused web applications with modern UI/UX principles.',
    media: { type: 'image' as const, label: 'Add Platform Screenshot / Demo' },
    tech: ['React', 'Node.js', 'Firebase', 'Tailwind CSS'],
  },
];

export const Projects = () => (
  <section id="projects" className="py-24 px-4 md:px-8 bg-white dark:bg-[#080810]">
    <div className="max-w-7xl mx-auto">
      <SectionReveal>
        <SectionBadge label="Projects" />
        <h2 className="section-heading text-gray-900 dark:text-white mb-12">
          <BlurText text="Featured Work" />
        </h2>
      </SectionReveal>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map(({ title, subtitle, tag, tagColor, icon: Icon, desc, media, tech }) => (
          <SpotlightCard key={title} className="overflow-hidden flex flex-col">
            {/* Media placeholder */}
            <div className="p-4 pb-0">
              <MediaPlaceholder type={media.type} label={media.label} aspectRatio="aspect-video" />
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col gap-4 flex-1">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className={`text-xs font-mono uppercase tracking-widest px-2 py-0.5 rounded-full ${tagColor} bg-opacity-10 mb-2 inline-block`}>
                    {tag}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h3>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{subtitle}</p>
                </div>
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gray-100 dark:bg-white/5 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                </div>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1">{desc}</p>

              <div className="flex flex-wrap gap-2">
                {tech.map((t) => (
                  <span key={t} className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-white/5">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  </section>
);
