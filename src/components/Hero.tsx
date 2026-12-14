import { lazy, Suspense, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, ShieldCheck, Network, GraduationCap, Award } from 'lucide-react';
import { BlurText } from './BlurText';

// three.js is heavy; load the particle field after first paint so text renders immediately.
const Particles = lazy(() => import('./Particles').then((m) => ({ default: m.Particles })));

const STATS = [
  { icon: GraduationCap, k: 'High Distinction', v: 'BSc IT, Curtin' },
  { icon: Award, k: '3x Cisco CCNA', v: 'ITN · SRWE · ENSA' },
  { icon: ShieldCheck, k: 'Pen testing', v: 'Audits + hardening' },
  { icon: Network, k: 'Networks', v: 'VLANs · ACLs · Firewalls' },
];

const LINES: { p?: string; t: string; c?: string }[] = [
  { p: '$', t: 'whoami' },
  { t: 'rajab.shahzad  // IT graduate, security-first', c: 'text-gray-300' },
  { p: '$', t: 'cat focus.txt' },
  { t: '- penetration testing & vulnerability assessment', c: 'text-gray-300' },
  { t: '- linux / vps hardening, network segmentation', c: 'text-gray-300' },
  { t: '- secure web (OWASP Top 10), DevSecOps, automation', c: 'text-gray-300' },
  { p: '$', t: 'curl -sI rajabshahzad.xyz | grep -i strict' },
  { t: 'strict-transport-security: max-age=63072000; includeSubDomains', c: 'text-emerald-400' },
  { p: '$', t: './open_to_work --roles "security, network, IT"' },
  { t: '[ok] available now', c: 'text-emerald-400' },
];

const Terminal = () => {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? LINES.length : 0);

  useEffect(() => {
    if (reduce || shown >= LINES.length) return;
    const id = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 900 : 260);
    return () => clearTimeout(id);
  }, [shown, reduce]);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0b0b14]/90 backdrop-blur-xl shadow-2xl shadow-brand/10 overflow-hidden text-left">
      <div className="flex items-center gap-2 px-4 h-9 border-b border-white/10">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        <span className="ml-2 font-mono text-[11px] text-gray-500">rajab@sec-lab: ~</span>
      </div>
      <pre className="p-4 font-mono text-[12px] sm:text-[12.5px] leading-6 min-h-[270px] whitespace-pre-wrap" aria-label="Terminal summary of Rajab's focus areas">
        {LINES.slice(0, shown).map((l, i) => (
          <div key={i} className={l.c ?? 'text-white'}>
            {l.p && <span className="text-brand-light mr-2 select-none">{l.p}</span>}
            {l.t}
          </div>
        ))}
        <span className="inline-block w-2 h-4 bg-brand-light/80 align-middle animate-pulse" aria-hidden="true" />
      </pre>
    </div>
  );
};

export const Hero = () => {
  const reduce = useReducedMotion();
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#080810]"
    >
      {!reduce && (
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <Suspense fallback={null}>
            <Particles
              particleCount={160}
              particleSpread={10}
              speed={0.08}
              particleColors={['#6366f1', '#a78bfa', '#34d399']}
              moveParticlesOnHover={false}
              particleHoverFactor={1}
              alphaParticles={false}
              particleBaseSize={90}
              sizeRandomness={1}
              cameraDistance={20}
              disableRotation={false}
            />
          </Suspense>
        </div>
      )}

      {/* Grid + vignette */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)',
        }}
      />
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 30%, rgba(8,8,16,0.9) 100%)' }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-[1.15fr_1fr] gap-12 items-center">
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full font-mono text-[11px] tracking-[0.18em] uppercase
                       text-emerald-300 bg-emerald-500/10 border border-emerald-500/25"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
            Open to security &amp; IT roles
          </motion.div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[0.95] mb-5 text-white">
            <BlurText text="Rajab Shahzad" delay={250} once />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-xl md:text-2xl font-semibold gradient-text mb-5"
          >
            Cybersecurity · Networking · DevSecOps
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-base md:text-lg text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8"
          >
            IT graduate with High Distinction from Curtin University Dubai. I find weak spots in systems,
            prove them with evidence, then harden them: penetration tests, Linux and network hardening,
            and secure web builds against the OWASP Top 10.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
            className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-10"
          >
            <button
              onClick={() => scrollTo('lab')}
              className="px-7 py-3 rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold
                         shadow-lg shadow-brand/25 hover:-translate-y-0.5 transition-all duration-200"
            >
              Open the Security Lab
            </button>
            <button
              onClick={() => scrollTo('experience')}
              className="px-7 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold
                         border border-white/15 hover:-translate-y-0.5 transition-all duration-200"
            >
              See experience
            </button>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="grid grid-cols-2 gap-3 max-w-xl mx-auto lg:mx-0"
          >
            {STATS.map(({ icon: Icon, k, v }) => (
              <li key={k} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-left">
                <Icon className="w-5 h-5 text-brand-light flex-shrink-0" aria-hidden="true" />
                <span>
                  <span className="block text-sm font-semibold text-white leading-tight">{k}</span>
                  <span className="block text-[11px] text-gray-400 font-mono">{v}</span>
                </span>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="w-full max-w-xl mx-auto"
        >
          <Terminal />
        </motion.div>
      </div>

      <button
        onClick={() => scrollTo('about')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-500 hover:text-white animate-float z-10 hidden md:block"
        aria-label="Scroll to About"
      >
        <ChevronDown className="w-6 h-6" />
      </button>
    </section>
  );
};
