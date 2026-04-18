import { useState } from 'react';
import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';
import { SpotlightCard } from './SpotlightCard';
import { ImageIcon, LayoutGrid, Code2, FileText, ExternalLink } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Media placeholder helpers                                           */
/* ------------------------------------------------------------------ */

interface ImagePlaceholderProps {
  label?: string;
}

const ImagePlaceholder = ({ label = 'Add Project Screenshot' }: ImagePlaceholderProps) => (
  <div className="media-placeholder aspect-video group/ph relative">
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
      <div className="p-3 rounded-xl bg-gray-200/60 dark:bg-white/5 border border-dashed border-gray-300 dark:border-gray-700 group-hover/ph:border-brand/40 transition-colors">
        <ImageIcon className="w-7 h-7 text-gray-400 dark:text-gray-600 group-hover/ph:text-brand/60 transition-colors" />
      </div>
      <span className="text-[10px] font-mono tracking-widest uppercase text-gray-400 dark:text-gray-600">
        {label}
      </span>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/*  PDF Placeholder — drops in for Ocean Nets project                  */
/*  HOW TO USE: place your PDF in /public/ocean-nets.pdf               */
/*  Then replace <PdfPlaceholder> with:                                */
/*  <iframe src="/ocean-nets.pdf" className="w-full h-64 rounded-xl"/> */
/* ------------------------------------------------------------------ */

const PdfPlaceholder = () => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="w-full rounded-xl overflow-hidden border-2 border-dashed border-gray-300 dark:border-gray-700
                 hover:border-brand/50 transition-colors duration-300 aspect-[4/3] flex flex-col items-center
                 justify-center bg-gradient-to-br from-gray-100 to-gray-200/60 dark:from-gray-800/60 dark:to-gray-900/60
                 cursor-pointer group/pdf"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={`p-4 rounded-2xl border border-dashed transition-colors duration-300
        ${hovered ? 'border-brand/50 bg-brand/5' : 'border-gray-300 dark:border-gray-700 bg-gray-200/60 dark:bg-white/5'}`}>
        <FileText className={`w-10 h-10 transition-colors duration-300 ${hovered ? 'text-brand/70' : 'text-gray-400 dark:text-gray-600'}`} />
      </div>
      <p className={`mt-4 text-[10px] font-mono tracking-widest uppercase transition-colors duration-300
        ${hovered ? 'text-brand/60' : 'text-gray-400 dark:text-gray-600'}`}>
        PDF Report Placeholder
      </p>
      <p className="mt-2 text-[9px] font-mono text-gray-300 dark:text-gray-700 text-center px-6 leading-relaxed">
        Place your file at&nbsp;
        <code className="bg-gray-200 dark:bg-gray-800 px-1 py-0.5 rounded">public/ocean-nets.pdf</code>
        <br />
        Then replace this block with an &lt;iframe&gt;
      </p>
    </div>
  );
};


/* ------------------------------------------------------------------ */
/*  Projects data — Synthetic Media removed, Ocean Nets gets PDF slot  */
/* ------------------------------------------------------------------ */

const projects = [
  {
    title: 'CodeQuest',
    subtitle: 'University Capstone',
    tag: 'Full-Stack',
    tagColor: 'bg-brand/10 text-brand',
    icon: Code2,
    desc: 'Developed a gamified Python learning platform from the ground up, demonstrating the practical application of modern web technologies and full-stack development.',
    tech: ['React', 'Node.js', 'Python', 'Firebase'],
    media: <ImagePlaceholder label="Add Project Screenshot / Demo Video" />,
  },
  {
    title: 'Ocean Nets to Floor Tiles',
    subtitle: 'Engineering Case Study',
    tag: 'Sustainability',
    tagColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    icon: LayoutGrid,
    desc: 'A physical engineering and manufacturing case study focused on sustainable design. Designed a process for recycling end-of-life fishing gear into 500mm modular flooring, utilizing polymer separation, shredding, and single-screw extrusion.',
    tech: ['Manufacturing', '3D Printing', 'Polymer Engineering'],
    // PDF placeholder — swap for <iframe src="/ocean-nets.pdf" ...> once you place the file in /public/
    media: <PdfPlaceholder />,
    pdfNote: true,
  },
  {
    title: 'Web & Interactive Platforms',
    subtitle: 'Ongoing Development',
    tag: 'Web Dev',
    tagColor: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
    icon: Code2,
    desc: 'Leveraging React, Node.js, HTML, CSS, JavaScript, and Firebase to build responsive, user-focused web applications with modern UI/UX principles.',
    tech: ['React', 'Node.js', 'Firebase', 'HTML', 'CSS', 'JavaScript'],
    media: <ImagePlaceholder label="Add Platform Screenshot / Demo" />,
  },
];

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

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
        {projects.map(({ title, subtitle, tag, tagColor, icon: Icon, desc, media, tech, pdfNote }) => (
          <SpotlightCard key={title} className="overflow-hidden flex flex-col">
            {/* Media / PDF area */}
            <div className="p-4 pb-0">{media}</div>

            {/* PDF how-to hint */}
            {pdfNote && (
              <div className="px-4 pt-2">
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-brand/70 bg-brand/5 border border-brand/10 rounded-lg px-3 py-1.5">
                  <ExternalLink className="w-3 h-3" />
                  <span>To embed your PDF: place it in <code className="font-bold">/public/</code> &amp; swap the placeholder for an &lt;iframe&gt;</span>
                </div>
              </div>
            )}

            {/* Content */}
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
      </div>
    </div>
  </section>
);
