import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';
import { SpotlightCard } from './SpotlightCard';
import { LayoutGrid, Code2, FileText, ExternalLink, GitBranch } from 'lucide-react';
import { motion } from 'framer-motion';

// Embedded demo video card.
const YouTubeEmbed = ({ videoId, title }: { videoId: string; title: string }) => (
  <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
    <iframe
      src={`https://www.youtube.com/embed/${videoId}`}
      title={title}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      loading="lazy"
      className="w-full h-full border-0"
    />
  </div>
);

// PDF project card linking to the report in /public.
const PdfCard = () => (
  <motion.a
    href="/ocean-nets.pdf"
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.01 }}
    whileTap={{ scale: 0.99 }}
    className="flex aspect-video w-full flex-col items-center justify-center gap-5 rounded-xl
               bg-gradient-to-br from-emerald-950/40 via-gray-900/60 to-gray-900/80
               dark:from-emerald-950/50 dark:via-[#080810] dark:to-[#080810]
               border border-emerald-500/20 hover:border-emerald-500/40
               transition-all duration-300 cursor-pointer group/pdf"
  >
    <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 group-hover/pdf:bg-emerald-500/15 transition-colors">
      <FileText className="w-12 h-12 text-emerald-400" />
    </div>
    <div className="text-center">
      <p className="text-white font-semibold text-base mb-1">Engineering Report</p>
      <p className="text-gray-400 text-xs font-mono">ocean-nets.pdf</p>
    </div>
    <div className="flex items-center gap-2 px-5 py-2.5 rounded-full
                    bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30
                    text-emerald-300 text-sm font-medium transition-all duration-200
                    group-hover/pdf:translate-y-0 translate-y-0">
      <ExternalLink className="w-4 h-4" />
      Open Full Report
    </div>
  </motion.a>
);

const projects = [
  {
    title: 'CodeQuest',
    subtitle: 'University Capstone',
    tag: 'Full-Stack',
    tagColor: 'bg-brand/10 text-brand',
    icon: Code2,
    desc: 'Developed a gamified Python learning platform from the ground up, demonstrating the practical application of modern web technologies and full-stack development.',
    tech: ['React', 'Node.js', 'Python', 'Firebase'],
    media: <YouTubeEmbed videoId="Bg4MvEbe72I" title="CodeQuest Demo" />,
  },
  {
    title: 'Ocean Nets to Floor Tiles',
    subtitle: 'Engineering Case Study',
    tag: 'Sustainability',
    tagColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    icon: LayoutGrid,
    desc: 'A physical engineering and manufacturing case study focused on sustainable design. Designed a process for recycling end-of-life fishing gear into 500mm modular flooring, utilizing polymer separation, shredding, and single-screw extrusion.',
    tech: ['Manufacturing', '3D Printing', 'Polymer Engineering'],
    media: <PdfCard />,
  },
  {
    title: 'Web and Interactive Platforms',
    subtitle: 'Ongoing Development',
    tag: 'Web Dev',
    tagColor: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
    icon: Code2,
    desc: 'Leveraging React, Node.js, HTML, CSS, JavaScript, and Firebase to build responsive, user-focused web applications with modern UI/UX principles.',
    tech: ['React', 'Node.js', 'Firebase', 'HTML', 'CSS', 'JavaScript'],
    media: (
      <img
        src="/projects/web-dev.png"
        alt="Web and Interactive Platforms preview"
        className="aspect-video w-full rounded-xl object-cover"
        loading="lazy"
        decoding="async"
      />
    ),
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

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map(({ title, subtitle, tag, tagColor, icon: Icon, desc, media, tech }) => (
          <SpotlightCard key={title} className="overflow-hidden flex flex-col">
            <div className="p-4 pb-0">{media}</div>
            <div className="p-6 flex flex-col gap-4 flex-1">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className={`text-xs font-mono uppercase tracking-widest px-2 py-0.5 rounded-full ${tagColor} inline-block mb-2`}>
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
                  <span key={t} className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-gray-100 dark:bg-white/5
                                           text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-white/5">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        ))}

        <SpotlightCard className="overflow-hidden flex flex-col">
          <div className="p-6 flex flex-col gap-4 flex-1 justify-between">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 inline-block mb-2">
                  More Work
                </span>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">More Projects on GitHub</h3>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Open-source and ongoing builds</p>
              </div>
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gray-100 dark:bg-white/5 flex items-center justify-center">
                <GitBranch className="w-5 h-5 text-gray-500 dark:text-gray-400" />
              </div>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Checkout the GitHub for more projects and active development work.
            </p>

            <motion.a
              href="https://github.com/Himadxb"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-brand text-white text-sm font-semibold hover:bg-brand-dark transition-colors"
            >
              Checkout GitHub
              <ExternalLink className="w-4 h-4" />
            </motion.a>
          </div>
        </SpotlightCard>
      </div>
    </div>
  </section>
);
