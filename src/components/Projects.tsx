import type { ReactNode } from 'react';
import { LayoutGrid, Code2, FileText, ExternalLink, GitBranch, ShieldCheck, Bug, Gamepad2, Music } from 'lucide-react';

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
  <a
    href="/ocean-nets.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="group flex aspect-video w-full flex-col justify-between rounded-md border border-line bg-sunken p-6 hover:border-ink-2 transition-colors"
  >
    <FileText className="w-8 h-8 text-subtle" aria-hidden="true" />
    <div>
      <p className="font-semibold text-ink">Engineering report</p>
      <p className="text-sm text-subtle mt-0.5">PDF, 0.7 MB</p>
      <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand group-hover:underline">
        Open the full report <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
      </p>
    </div>
  </a>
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
      { href: 'https://rajab-soc.vercel.app/', label: 'Open the security portfolio' },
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
    tagColor: 'bg-info/10 text-info',
    icon: Gamepad2,
    desc: 'Built when open-source LLMs had only just been released, which made it a new idea at the time. You play a Stockfish bot with adjustable ELO and get live coaching and post-game analysis from a local Ollama model, with rule-based tips as a fallback. Covered by 32 unit tests.',
    tech: ['Python', 'PyQt6', 'Stockfish', 'Ollama'],
    links: [{ href: 'https://github.com/Himadxb/Chess', label: 'View on GitHub' }],
  },
  {
    title: 'Ocean Nets to Floor Tiles',
    subtitle: 'Engineering case study',
    tag: 'Sustainability',
    tagColor: 'bg-ok/10 text-ok',
    icon: LayoutGrid,
    desc: 'A physical engineering and manufacturing case study focused on sustainable design. Designed a process for recycling end-of-life fishing gear into 500mm modular flooring, utilizing polymer separation, shredding, and single-screw extrusion.',
    tech: ['Manufacturing', '3D Printing', 'Polymer Engineering'],
    media: <PdfCard />,
  },
  {
    title: 'Shahid Jewelers Website',
    subtitle: 'Client project',
    tag: 'Web Dev',
    tagColor: 'bg-info/10 text-info',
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
    tagColor: 'bg-bad/10 text-bad',
    icon: Bug,
    desc: 'Built custom Minecraft clients in Java and C#, and analysed existing ones with debugging and disassembly tools. It gave me hands-on practice with bytecode inspection, binary analysis and how client and server code interact.',
    tech: ['Java', 'C#', 'Reverse Engineering', 'Debugging'],
  },
  {
    title: 'React TypeScript Chess',
    subtitle: 'Frontend project',
    tag: 'Web Dev',
    tagColor: 'bg-warn/10 text-warn',
    icon: Code2,
    desc: 'A playable chess game built from scratch with full rules including castling, en passant, promotion and checkmate detection. Supports peer-to-peer multiplayer, a Stockfish bot with adjustable difficulty and match review.',
    tech: ['React', 'TypeScript', 'Tailwind', 'PeerJS'],
    links: [{ href: 'https://github.com/Himadxb/React-TypeScript-Chess', label: 'View on GitHub' }],
  },
];
const ProjectLinks = ({ links }: { links?: Project['links'] }) =>
  links ? (
    <div className="flex flex-wrap gap-x-5 gap-y-2">
      {links.map(({ href, label }) => {
        const internal = href.startsWith('#') || href.startsWith('/');
        return (
          <a
            key={href}
            href={href}
            {...(internal ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
          >
            {label}
            {!internal && <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />}
            {!internal && <span className="sr-only">(opens in a new tab)</span>}
          </a>
        );
      })}
    </div>
  ) : null;

const Tech = ({ tech }: { tech: string[] }) => (
  <p className="text-sm text-subtle">{tech.join(' · ')}</p>
);

export const Projects = () => {
  const featured = projects.filter((p) => p.featured);
  const other = projects.filter((p) => !p.featured);
  return (
    <section id="projects" aria-labelledby="projects-h" className="py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 id="projects-h" className="section-heading">Selected projects</h2>

        <div className="divide-y divide-line border-y border-line">
          {featured.map(({ title, subtitle, desc, media, tech, links }) => (
            <article key={title} className={`py-10 grid gap-8 ${media ? 'lg:grid-cols-[1.1fr_1fr]' : ''} items-start`}>
              {media && <div className="lg:order-2">{media}</div>}
              <div className="flex flex-col gap-4 max-w-[62ch]">
                <div>
                  <h3 className="text-2xl font-semibold text-ink tracking-tight">{title}</h3>
                  <p className="text-ink-2 mt-1">{subtitle}</p>
                </div>
                <p className="text-ink-2 leading-relaxed">{desc}</p>
                <Tech tech={tech} />
                <ProjectLinks links={links} />
              </div>
            </article>
          ))}
        </div>

        <h3 className="text-lg font-semibold text-ink mt-16 mb-6">Other work</h3>
        <div className="grid md:grid-cols-2 gap-px bg-line border border-line rounded-md overflow-hidden">
          {other.map(({ title, subtitle, desc, media, tech, links }) => (
            <article key={title} className="bg-surface p-6 flex flex-col gap-3">
              {media && <div className="mb-2">{media}</div>}
              <div>
                <h4 className="text-lg font-semibold text-ink">{title}</h4>
                <p className="text-sm text-subtle">{subtitle}</p>
              </div>
              <p className="text-ink-2 leading-relaxed text-[15px] flex-1">{desc}</p>
              <Tech tech={tech} />
              <ProjectLinks links={links} />
            </article>
          ))}
          <article className="bg-surface p-6 flex flex-col gap-3 justify-between">
            <div>
              <h4 className="text-lg font-semibold text-ink">More on GitHub</h4>
              <p className="text-ink-2 mt-2 text-[15px]">Open-source and ongoing builds.</p>
            </div>
            <a href="https://github.com/Himadxb" target="_blank" rel="noopener noreferrer" className="btn self-start">
              <GitBranch className="w-4 h-4" aria-hidden="true" /> github.com/Himadxb
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
};