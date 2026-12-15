import type { ReactNode } from 'react';
import { SectionReveal, SectionBadge } from './SectionReveal';
import { SpotlightCard } from './SpotlightCard';
import { LayoutGrid, Code2, FileText, ExternalLink, GitBranch, ShieldCheck, Bug, Gamepad2, Music } from 'lucide-react';
import { motion } from 'framer-motion';

// Embedded demo video card.
const YouTubeEmbed = ({ videoId, title }: { videoId: string; title: string }) => (
  <div className="aspect-video w-full rounded-md overflow-hidden bg-black">
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${videoId}`}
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
               dark:from-emerald-950/50 dark:via-[#0a0c0f] dark:to-[#0a0c0f]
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

interface Project {
  title: string;
  subtitle: string;
  tag: string;
  tagColor: string;
  icon: typeof Code2;
  desc: string;
  tech: string[];
  media?: ReactNode;
  links?: { href: string; label: string }[];
  featured?: boolean;
}

const RcrpShot = () => (
  <img
    src="/projects/rcrp.jpg"
    alt="Real Content Real People website home page with the headline Real Content. Real People."
    className="aspect-video w-full rounded-md object-cover"
    loading="lazy"
    decoding="async"
  />
);

const projects: Project[] = [
  {
    title: 'Home SOC Casebook',
    subtitle: 'Windows event analysis, Wazuh fixture test, log-classifier research',
    tag: 'Featured · Security',
    tagColor: 'bg-brand/10 text-brand',
    icon: ShieldCheck,
    featured: true,
    desc: 'A casebook from my personal SOC lab: aggregated real Windows event data (14 days, 173 records), a controlled Wazuh test on a normalized JSON fixture, and independent Apache log research. It reports measurement limits and makes no claim of live monitoring or a cloud deployment.',
    tech: ['Windows Event Logs', 'Wazuh', 'Detection', 'Python'],
    links: [
      { href: 'https://h4h7uxec7yyyxca30gwj8ofld7.mausbot.page/', label: 'Open the casebook' },
      { href: '#research', label: 'Read the research notes' },
    ],
  },
  {
    title: 'Real Content Real People',
    subtitle: 'Company website, built from scratch',
    tag: 'Featured · Live',
    tagColor: 'bg-brand/10 text-brand',
    icon: ShieldCheck,
    featured: true,
    desc: 'Designed and built the full company website from scratch, from the UI and UX to the back end: a CRM, Zapier workflows, API integrations and online payments. Hardened it against XSS, SQL injection and CSRF, set up SSL/TLS and security headers, and tested it before launch.',
    tech: ['UI/UX', 'OWASP Top 10', 'SSL/TLS', 'CRM', 'Zapier', 'Payments'],
    media: <RcrpShot />,
    links: [{ href: 'https://www.realcontentrealpeople.com/', label: 'Open live site' }],
  },
  {
    title: 'CodeQuest',
    subtitle: 'University capstone',
    tag: 'Featured · Live',
    tagColor: 'bg-brand/10 text-brand',
    icon: Code2,
    featured: true,
    desc: 'A gamified Python learning platform with coding challenges that run live through the Judge0 API, Firebase login, XP and badge tracking, and a leaderboard. Built over 12 sprints with Git and Agile.',
    tech: ['React', 'Node.js', 'Firebase', 'Judge0'],
    media: <YouTubeEmbed videoId="Bg4MvEbe72I" title="CodeQuest Demo" />,
    links: [
      { href: 'https://dubai-t3-team-3-udxi.vercel.app/', label: 'Open live site' },
      { href: 'https://github.com/Himadxb/Capstone-Project-CodeQuest-INIT', label: 'View on GitHub' },
    ],
  },
  {
    title: 'Songless+ Multiplayer',
    subtitle: 'Real-time web game',
    tag: 'Featured · Live',
    tagColor: 'bg-brand/10 text-brand',
    icon: Music,
    featured: true,
    desc: 'A real-time multiplayer music guessing game with room codes, live player status and chat, and a Web Audio player with progressive clip lengths. Solo mode uses the same unlimited artist picker.',
    tech: ['Python', 'FastAPI', 'React', 'Web Audio'],
    links: [{ href: 'https://songlessplus.vercel.app/', label: 'Open live site' }],
  },
  {
    title: 'ChessC+ AI Coach',
    subtitle: 'Python desktop app, early open-source LLM build',
    tag: 'Python',
    tagColor: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
    icon: Gamepad2,
    desc: 'Built when open-source LLMs had only just been released, which made it a new idea at the time. You play a Stockfish bot with adjustable ELO and get live coaching and post-game analysis from a local Ollama model, with rule-based tips as a fallback. Covered by 32 unit tests.',
    tech: ['Python', 'PyQt6', 'Stockfish', 'Ollama'],
    links: [{ href: 'https://github.com/Himadxb/Chess', label: 'View on GitHub' }],
  },
  {
    title: 'Ocean Nets to Floor Tiles',
    subtitle: 'Engineering case study',
    tag: 'Sustainability',
    tagColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    icon: LayoutGrid,
    desc: 'A physical engineering and manufacturing case study focused on sustainable design. Designed a process for recycling end-of-life fishing gear into 500mm modular flooring, utilizing polymer separation, shredding, and single-screw extrusion.',
    tech: ['Manufacturing', '3D Printing', 'Polymer Engineering'],
    media: <PdfCard />,
  },
  {
    title: 'Shahid Jewelers Website',
    subtitle: 'Client project',
    tag: 'Web Dev',
    tagColor: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
    icon: Code2,
    desc: 'Built a business website for a jewelry store client using JavaScript, with a shop, a live gold rate ticker and a contact page.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    media: (
      <img
        src="/projects/web-dev.png"
        alt="Shahid Jewelers website home page with a dark hero image of a diamond bracelet"
        className="aspect-video w-full rounded-md object-cover"
        loading="lazy"
        decoding="async"
      />
    ),
    links: [{ href: 'https://github.com/Himadxb/Shahid-Jewelers-Website', label: 'View on GitHub' }],
  },
  {
    title: 'Minecraft Client Reverse Engineering',
    subtitle: 'Personal research',
    tag: 'Security',
    tagColor: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
    icon: Bug,
    desc: 'Built custom Minecraft clients in Java and C#, and analysed existing ones with debugging and disassembly tools. It gave me hands-on practice with bytecode inspection, binary analysis and how client and server code interact.',
    tech: ['Java', 'C#', 'Reverse Engineering', 'Debugging'],
  },
  {
    title: 'React TypeScript Chess',
    subtitle: 'Frontend project',
    tag: 'Web Dev',
    tagColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    icon: Code2,
    desc: 'A playable chess game built from scratch with full rules including castling, en passant, promotion and checkmate detection. Supports peer-to-peer multiplayer, a Stockfish bot with adjustable difficulty and match review.',
    tech: ['React', 'TypeScript', 'Tailwind', 'PeerJS'],
    links: [{ href: 'https://github.com/Himadxb/React-TypeScript-Chess', label: 'View on GitHub' }],
  },
];
export const Projects = () => (
  <section id="projects" className="py-24 px-4 md:px-8 bg-white dark:bg-[#0a0c0f]">
    <div className="max-w-7xl mx-auto">
      <SectionReveal>
        <SectionBadge label="Projects" />
        <h2 className="section-heading text-gray-900 dark:text-white mb-12">
          Featured Work
        </h2>
      </SectionReveal>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map(({ title, subtitle, tag, tagColor, icon: Icon, desc, media, tech, links }) => (
          <SpotlightCard key={title} className="overflow-hidden flex flex-col">
            {media && <div className="p-4 pb-0">{media}</div>}
            <div className="p-6 flex flex-col gap-4 flex-1">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className={`text-xs font-mono uppercase tracking-widest px-2 py-0.5 rounded ${tagColor} inline-block mb-2`}>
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

              {links && (
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {links.map(({ href, label }) => (
                    <a
                      key={href}
                      href={href}
                      {...(href.startsWith('#') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:text-brand-light transition-colors"
                    >
                      {label}
                      {!href.startsWith('#') && <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </SpotlightCard>
        ))}

        <SpotlightCard className="overflow-hidden flex flex-col">
          <div className="p-6 flex flex-col gap-4 flex-1 justify-between">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 inline-block mb-2">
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
              See my GitHub for more projects and active development work.
            </p>

            <motion.a
              href="https://github.com/Himadxb"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-brand text-onbrand text-sm font-semibold hover:bg-brand-dark transition-colors"
            >
              View GitHub
              <ExternalLink className="w-4 h-4" />
            </motion.a>
          </div>
        </SpotlightCard>
      </div>
    </div>
  </section>
);
