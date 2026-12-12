import { motion } from 'framer-motion';
import { SectionReveal, SectionBadge } from './SectionReveal';
import { BlurText } from './BlurText';
import { Award } from 'lucide-react';

const awards = [
  {
    title: 'CCNA: Switching, Routing, and Wireless Essentials',
    issuer: 'Cisco',
    date: 'Issued Dec 2025',
    color: 'text-accent',
    bg: 'bg-accent/10 dark:bg-accent/20',
    border: 'border-accent/20',
  },
  {
    title: 'CCNA: Enterprise Networking, Security, and Automation',
    issuer: 'Cisco',
    date: 'Issued Dec 2025',
    color: 'text-rose-500',
    bg: 'bg-rose-500/10 dark:bg-rose-500/20',
    border: 'border-rose-500/20',
  },
  {
    title: 'CCNA: Introduction to Networks',
    issuer: 'Cisco',
    date: 'Issued Aug 2025',
    color: 'text-amber-500',
    bg: 'bg-amber-500/10 dark:bg-amber-500/20',
    border: 'border-amber-500/20',
  },
  {
    title: 'Microsoft Office Specialist: Word, Excel, PowerPoint, Access',
    issuer: 'Microsoft',
    date: 'Issued 2023',
    color: 'text-sky-500',
    bg: 'bg-sky-500/10 dark:bg-sky-500/20',
    border: 'border-sky-500/20',
  },
  {
    title: 'Curtin Dubai Student Council - 2025',
    issuer: 'Curtin University',
    date: 'Issued Nov 2025',
    credentialId: 'Credential ID: 697c4202e55109d4f39ef791',
    color: 'text-brand',
    bg: 'bg-brand/10 dark:bg-brand/20',
    border: 'border-brand/20',
  },
  {
    title: 'Curtin Dubai Student Council - 2024',
    issuer: 'Curtin University',
    date: 'Issued Nov 2024',
    credentialId: 'Credential ID: 67ec848de527ff56d91b684a',
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/10 dark:bg-indigo-500/20',
    border: 'border-indigo-500/20',
  },
  {
    title: 'Curtin Volunteers! Dubai - 2023',
    issuer: 'Curtin University',
    date: 'Issued Nov 2023',
    credentialId: 'Credential ID: 65a8cc913bbbd9686ba54db8',
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10 dark:bg-emerald-500/20',
    border: 'border-emerald-500/20',
  },
  {
    title: 'Curtin Volunteers! Dubai - 2022',
    issuer: 'Curtin University',
    date: 'Issued Nov 2022',
    credentialId: 'Credential ID: 63d3645a85a4305f4d980296',
    color: 'text-cyan-500',
    bg: 'bg-cyan-500/10 dark:bg-cyan-500/20',
    border: 'border-cyan-500/20',
  },
];

export const Awards = () => (
  <section id="awards" className="py-24 px-4 md:px-8 bg-white dark:bg-[#080810]">
    <div className="max-w-6xl mx-auto">
      <SectionReveal>
        <SectionBadge label="Awards & Certifications" />
        <h2 className="section-heading text-gray-900 dark:text-white mb-12">
          <BlurText text="Recognition" />
        </h2>
      </SectionReveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {awards.map(({ title, issuer, date, credentialId, color, bg, border }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`glass-card p-6 flex flex-col gap-4 border ${border} hover:-translate-y-1 transition-transform duration-200`}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bg}`}>
              <Award className={`w-6 h-6 ${color}`} />
            </div>
            <div>
              <p className={`text-xs font-mono uppercase tracking-widest mb-1 ${color}`}>{issuer}</p>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white leading-snug mb-2">{title}</h3>
              <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${bg} ${color}`}>{date}</span>
              {credentialId && (
                <p className="mt-2 text-[11px] font-mono text-gray-500 dark:text-gray-400">{credentialId}</p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
