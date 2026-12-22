import { useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import {
  LayoutDashboard, Bug, Workflow, ShieldCheck, Radar, Search, ChevronRight,
  CircleCheck, CircleAlert, RefreshCw, Lock, Info, X,
} from 'lucide-react';
import { SectionReveal } from './SectionReveal';
import { cn } from '../lib/utils';
import {
  findings, severityMeta, statusMeta, graphNodes, graphEdges, nodeMeta, edgeMeta,
  controls, timeline,
} from '../data/secops';
import type { Severity, GraphNode } from '../data/secops';

type TabId = 'overview' | 'findings' | 'graph' | 'hardening' | 'posture';

const TABS: { id: TabId; label: string; icon: typeof Bug }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'findings', label: 'Findings', icon: Bug },
  { id: 'graph', label: 'Attack path', icon: Workflow },
  { id: 'hardening', label: 'Hardening', icon: ShieldCheck },
  { id: 'posture', label: 'Live posture', icon: Radar },
];

const SEVERITIES: Severity[] = ['critical', 'high', 'medium', 'low'];

const panel = 'rounded-md border border-line bg-surface';
const label = 'text-xs font-medium text-subtle';

/* ---------------------------------- Overview ---------------------------------- */

const Overview = ({ onOpen }: { onOpen: (tab: TabId) => void }) => {
  const counts = SEVERITIES.map((s) => ({ s, n: findings.filter((f) => f.severity === s).length }));
  const closed = findings.filter((f) => f.status !== 'accepted').length;
  const before = controls.filter((c) => c.before).length;
  const after = controls.filter((c) => c.after).length;
  const pct = (n: number) => Math.round((n / controls.length) * 100);

  // Donut segments
  const total = findings.length;
  const R = 52;
  const C = 2 * Math.PI * R;
  const segments = counts.map(({ s, n }, i) => ({
    s,
    len: (n / total) * C,
    start: counts.slice(0, i).reduce((a, c) => a + (c.n / total) * C, 0),
  }));

  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { k: 'Findings', v: total, sub: `${counts[0].n} critical, ${counts[1].n} high` },
          { k: 'Closed', v: `${closed}/${total}`, sub: 'fixed and retested' },
          { k: 'Hardening', v: `${pct(before)}% → ${pct(after)}%`, sub: `${controls.length} benchmark controls` },
          { k: 'Mean CVSS', v: (findings.reduce((a, f) => a + f.cvss, 0) / total).toFixed(1), sub: 'before remediation' },
        ].map(({ k, v, sub }) => (
          <div key={k} className={cn(panel, 'p-4')}>
            <p className={label}>{k}</p>
            <p className="mt-1 text-2xl font-bold text-ink tabular-nums">{v}</p>
            <p className="text-xs text-subtle mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-4">
        <div className={cn(panel, 'p-5 lg:col-span-2 flex flex-col sm:flex-row items-center gap-6')}>
          <svg viewBox="0 0 140 140" className="w-36 h-36 flex-shrink-0 -rotate-90" role="img"
               aria-label={`Findings by severity: ${counts.map((c) => `${c.n} ${c.s}`).join(', ')}`}>
            <circle cx="70" cy="70" r={R} fill="none" strokeWidth="16" className="stroke-line" />
            {segments.map(({ s, len, start }) => (
              <circle key={s} cx="70" cy="70" r={R} fill="none" stroke={severityMeta[s].bar} strokeWidth="16"
                      strokeDasharray={`${len - 2} ${C - len + 2}`} strokeDashoffset={-start} />
            ))}
          </svg>
          <ul className="space-y-2 w-full">
            {counts.map(({ s, n }) => (
              <li key={s} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-ink-2">
                  <span className={cn('w-2.5 h-2.5 rounded-full', severityMeta[s].dot)} />
                  {severityMeta[s].label}
                </span>
                <span className="font-mono tabular-nums text-ink">{n}</span>
              </li>
            ))}
            <li className="pt-2">
              <button onClick={() => onOpen('findings')}
                      className="text-sm font-medium text-brand hover:text-brand-light inline-flex items-center gap-1">
                Open findings <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </li>
          </ul>
        </div>

        <div className={cn(panel, 'p-5 lg:col-span-3')}>
          <p className={cn(label, 'mb-4')}>Engagement timeline</p>
          <ol className="relative border-l border-line ml-1.5 space-y-3">
            {timeline.map(({ day, text }, i) => (
              <li key={day} className="pl-5 relative">
                <span className={cn('absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full',
                  i === timeline.length - 1 ? 'bg-ok' : 'bg-brand')} />
                <span className="font-mono text-xs text-subtle mr-2">{day}</span>
                <span className="text-sm text-ink-2">{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

/* ---------------------------------- Findings ---------------------------------- */

const Findings = () => {
  const [sev, setSev] = useState<Severity | 'all'>('all');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<string | null>('F-02');

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return findings.filter((f) =>
      (sev === 'all' || f.severity === sev) &&
      (!needle || [f.title, f.asset, f.cwe, f.owasp ?? '', f.category].join(' ').toLowerCase().includes(needle)));
  }, [sev, q]);

  return (
    <div className="grid gap-3">
      <div className="flex flex-col md:flex-row gap-3 md:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Search findings</span>
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-subtle" aria-hidden="true" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search title, asset, CWE, OWASP"
            className="w-full pl-9 pr-3 py-2 rounded-lg text-sm bg-surface border border-line
                       text-ink placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-brand/50"
          />
        </label>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by severity">
          {(['all', ...SEVERITIES] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSev(s)}
              aria-pressed={sev === s}
              className={cn('px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors',
                sev === s
                  ? 'bg-brand text-onbrand border-brand'
                  : 'border-line text-ink-2 hover:bg-sunken')}
            >
              {s === 'all' ? 'All' : severityMeta[s].label}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-subtle" aria-live="polite">
        {rows.length} of {findings.length} findings
      </p>

      <ul className={cn(panel, 'divide-y divide-line overflow-hidden')}>
        {rows.map((f) => {
          const isOpen = open === f.id;
          return (
            <li key={f.id}>
              <button
                onClick={() => setOpen(isOpen ? null : f.id)}
                aria-expanded={isOpen}
                aria-controls={`finding-${f.id}`}
                className="w-full text-left px-4 py-3 flex items-start gap-3 hover:bg-sunken transition-colors"
              >
                <ChevronRight className={cn('w-4 h-4 mt-1 flex-shrink-0 text-subtle transition-transform', isOpen && 'rotate-90')} aria-hidden="true" />
                <span className={cn('mt-0.5 text-[11px] font-semibold px-2 py-0.5 rounded-md border flex-shrink-0 w-[68px] text-center', severityMeta[f.severity].pill)}>
                  {severityMeta[f.severity].label}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-semibold text-ink">{f.title}</span>
                  <span className="block text-xs font-mono text-subtle truncate">{f.asset}</span>
                </span>
                <span className="hidden md:flex flex-col items-end gap-1 flex-shrink-0">
                  <span className={cn('text-[11px] px-2 py-0.5 rounded-md border', statusMeta[f.status].cls)}>
                    {statusMeta[f.status].label}
                  </span>
                  <span className="text-[11px] font-mono text-subtle">{f.cwe} · CVSS {f.cvss}</span>
                </span>
              </button>
              {isOpen && (
                <div id={`finding-${f.id}`} className="px-4 pb-5 pt-1 md:pl-[116px] grid lg:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-1.5 md:hidden">
                      <span className={cn('text-[11px] px-2 py-0.5 rounded-md border', statusMeta[f.status].cls)}>{statusMeta[f.status].label}</span>
                      <span className="text-[11px] font-mono text-subtle">{f.cwe} · CVSS {f.cvss}</span>
                    </div>
                    <p className="text-sm text-ink-2 leading-relaxed">{f.summary}</p>
                    {f.owasp && <p className="text-xs font-mono text-subtle">OWASP {f.owasp}</p>}
                    <div className="rounded-lg border border-ok/30 bg-ok/5 p-3">
                      <p className="text-[11px] font-mono uppercase tracking-widest text-ok mb-1">Remediation</p>
                      <p className="text-sm text-ink-2 leading-relaxed">{f.fix}</p>
                    </div>
                  </div>
                  <div>
                    <p className={cn(label, 'mb-1.5')}>Evidence</p>
                    <pre className="text-[11.5px] leading-relaxed font-mono p-3 rounded-lg bg-gray-950 text-gray-200 border border-white/10 overflow-x-auto whitespace-pre">
{f.evidence}
                    </pre>
                  </div>
                </div>
              )}
            </li>
          );
        })}
        {rows.length === 0 && (
          <li className="px-4 py-8 text-center text-sm text-subtle">No findings match that filter.</li>
        )}
      </ul>
    </div>
  );
};

/* -------------------------------- Attack graph -------------------------------- */

const NODE_W = 146;
const NODE_H = 34;

const AttackGraph = () => {
  const [sel, setSel] = useState<GraphNode | null>(graphNodes[0]);
  const byId = useMemo(() => Object.fromEntries(graphNodes.map((n) => [n.id, n])), []);

  const related = useMemo(() => {
    if (!sel) return new Set<string>();
    const s = new Set<string>([sel.id]);
    graphEdges.forEach((e) => {
      if (e.from === sel.id) s.add(e.to);
      if (e.to === sel.id) s.add(e.from);
    });
    return s;
  }, [sel]);

  const finding = sel?.findingId ? findings.find((f) => f.id === sel.findingId) : undefined;

  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-ink-2">
        {Object.entries(nodeMeta).map(([k, m]) => (
          <span key={k} className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm" style={{ background: m.color }} />{m.label}
          </span>
        ))}
        <span className="text-subtle hidden sm:inline">|</span>
        {Object.entries(edgeMeta).map(([k, c]) => (
          <span key={k} className="inline-flex items-center gap-1.5">
            <span className="w-4 h-0.5" style={{ background: c }} />{k}
          </span>
        ))}
      </div>

      <div className={cn(panel, 'overflow-x-auto bg-sunken')}>
        <svg viewBox="0 0 1000 400" className="min-w-[760px] w-full h-auto" role="group" aria-label="Attack path graph. Select a node to see details.">
          <defs>
            {Object.entries(edgeMeta).map(([k, c]) => (
              <marker key={k} id={`arrow-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill={c} />
              </marker>
            ))}
          </defs>
          {graphEdges.map((e) => {
            const a = byId[e.from];
            const b = byId[e.to];
            const x1 = a.x + NODE_W / 2;
            const x2 = b.x - NODE_W / 2 - 2;
            const mx = (x1 + x2) / 2;
            const active = sel && (e.from === sel.id || e.to === sel.id);
            return (
              <path key={`${e.from}-${e.to}`} d={`M ${x1} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${x2} ${b.y}`}
                    fill="none" stroke={edgeMeta[e.type]} strokeWidth={active ? 2.2 : 1.2}
                    strokeOpacity={sel && !active ? 0.25 : 0.85} markerEnd={`url(#arrow-${e.type})`} />
            );
          })}
          {graphNodes.map((n) => {
            const m = nodeMeta[n.kind];
            const dim = sel && !related.has(n.id);
            const isSel = sel?.id === n.id;
            const activate = () => setSel(n);
            return (
              <g
                key={n.id}
                transform={`translate(${n.x - NODE_W / 2}, ${n.y - NODE_H / 2})`}
                role="button"
                tabIndex={0}
                aria-pressed={isSel}
                aria-label={`${m.label}: ${n.label}`}
                onClick={activate}
                onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); activate(); } }}
                className="cursor-pointer focus:outline-none [&:focus-visible>rect]:stroke-brand-light"
                opacity={dim ? 0.35 : 1}
              >
                <rect width={NODE_W} height={NODE_H} rx="8" className="fill-surface"
                      stroke={isSel ? m.color : 'rgba(148,163,184,0.45)'} strokeWidth={isSel ? 2 : 1} />
                <rect width="4" height={NODE_H - 12} x="7" y="6" rx="2" fill={m.color} />
                <text x="18" y={NODE_H / 2 + 4} className="fill-ink" fontSize="11" fontFamily="IBM Plex Sans, sans-serif" fontWeight={600}>
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {sel && (
        <div className={cn(panel, 'p-4 flex items-start gap-3')} aria-live="polite">
          <span className="mt-1 w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: nodeMeta[sel.kind].color }} />
          <div className="flex-1">
            <p className={label}>{nodeMeta[sel.kind].label}</p>
            <p className="font-semibold text-ink">{sel.label}</p>
            <p className="text-sm text-ink-2 mt-1">{finding ? finding.summary : sel.detail}</p>
            {finding && (
              <p className="text-xs font-mono text-subtle mt-2">
                {finding.id} · {finding.cwe} · CVSS {finding.cvss} · {statusMeta[finding.status].label}
              </p>
            )}
          </div>
          <button onClick={() => setSel(null)} aria-label="Clear selection" className="p-1 rounded text-subtle hover:text-ink-2">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

/* --------------------------------- Hardening ---------------------------------- */

const Hardening = () => {
  const [view, setView] = useState<'before' | 'after'>('after');
  const passed = controls.filter((c) => c[view]).length;
  const score = Math.round((passed / controls.length) * 100);
  const scoreColor = score >= 80 ? '#10b981' : score >= 50 ? '#f59e0b' : '#ef4444';

  return (
    <div className="grid lg:grid-cols-3 gap-4">
      <div className={cn(panel, 'p-5 flex flex-col items-center justify-center gap-4')}>
        <div className="inline-flex rounded-lg border border-line p-0.5" role="group" aria-label="Benchmark state">
          {(['before', 'after'] as const).map((v) => (
            <button key={v} onClick={() => setView(v)} aria-pressed={view === v}
                    className={cn('px-4 py-1.5 rounded-md text-xs font-semibold capitalize transition-colors',
                      view === v ? 'bg-brand text-onbrand' : 'text-ink-2')}>
              {v}
            </button>
          ))}
        </div>
        <div className="relative w-40 h-40">
          <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90" aria-hidden="true">
            <circle cx="60" cy="60" r="50" fill="none" strokeWidth="10" className="stroke-line" />
            <circle cx="60" cy="60" r="50" fill="none" strokeWidth="10" stroke={scoreColor} strokeLinecap="round"
                    strokeDasharray={`${(score / 100) * 314} 314`} style={{ transition: 'stroke-dasharray .6s ease, stroke .6s' }} />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-black tabular-nums text-ink">{score}</span>
            <span className="text-xs text-subtle">{passed}/{controls.length} controls</span>
          </div>
        </div>
        <p className="text-xs text-center text-subtle max-w-[220px]">
          CIS-style benchmark of the lab estate, scored {view} remediation.
        </p>
      </div>

      <ul className={cn(panel, 'lg:col-span-2 divide-y divide-line')}>
        {controls.map((c) => {
          const ok = c[view];
          const changed = !c.before && c.after;
          return (
            <li key={c.control} className="px-4 py-2.5 flex items-center gap-3 text-sm">
              {ok
                ? <CircleCheck className="w-4 h-4 text-ok flex-shrink-0" aria-label="Pass" />
                : <CircleAlert className="w-4 h-4 text-bad flex-shrink-0" aria-label="Fail" />}
              <span className="w-16 flex-shrink-0 text-[11px] font-mono uppercase text-subtle">{c.area}</span>
              <span className="flex-1 text-ink">{c.control}</span>
              {view === 'after' && changed && (
                <span className="hidden sm:inline text-[10px] font-semibold px-1.5 py-0.5 rounded bg-ok/10 text-ok">FIXED</span>
              )}
              <span className="hidden sm:inline text-[11px] font-mono text-subtle w-24 text-right">{c.ref}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

/* -------------------------------- Live posture -------------------------------- */

const HEADER_CHECKS = [
  { h: 'strict-transport-security', name: 'HSTS', why: 'Forces HTTPS and blocks downgrade attacks.' },
  { h: 'content-security-policy', name: 'Content-Security-Policy', why: 'Limits where scripts, styles and frames may load from.' },
  { h: 'x-content-type-options', name: 'X-Content-Type-Options', why: 'Stops MIME sniffing.' },
  { h: 'x-frame-options', name: 'X-Frame-Options', why: 'Prevents clickjacking via framing.' },
  { h: 'referrer-policy', name: 'Referrer-Policy', why: 'Keeps full URLs from leaking to other sites.' },
  { h: 'permissions-policy', name: 'Permissions-Policy', why: 'Turns off camera, mic and other powerful APIs.' },
  { h: 'cross-origin-opener-policy', name: 'Cross-Origin-Opener-Policy', why: 'Isolates this page from cross-origin windows.' },
];

type ScanState = { status: 'idle' | 'scanning' | 'done' | 'error'; headers: Record<string, string | null>; ms?: number };

const grade = (n: number, of: number, https: boolean) => {
  const r = n / of;
  if (!https) return 'F';
  if (r === 1) return 'A+';
  if (r >= 0.85) return 'A';
  if (r >= 0.7) return 'B';
  if (r >= 0.5) return 'C';
  return 'D';
};

// Requests this page from the same origin and reads back the security headers the edge sent.
const scanHeaders = async (): Promise<ScanState> => {
  const t0 = performance.now();
  try {
    const res = await fetch(`/?posture=${Date.now()}`, { method: 'HEAD', cache: 'no-store' });
    const headers: Record<string, string | null> = {};
    HEADER_CHECKS.forEach(({ h }) => { headers[h] = res.headers.get(h); });
    return { status: 'done', headers, ms: Math.round(performance.now() - t0) };
  } catch {
    return { status: 'error', headers: {} };
  }
};

const LivePosture = () => {
  const [scan, setScan] = useState<ScanState>({ status: 'scanning', headers: {} });
  const https = typeof window !== 'undefined' && window.location.protocol === 'https:';

  useEffect(() => {
    let live = true;
    scanHeaders().then((s) => { if (live) setScan(s); });
    return () => { live = false; };
  }, []);

  const run = () => {
    setScan({ status: 'scanning', headers: {} });
    scanHeaders().then(setScan);
  };

  const present = HEADER_CHECKS.filter(({ h }) => scan.headers[h]).length;
  const g = scan.status === 'done' ? grade(present, HEADER_CHECKS.length, https) : '…';

  return (
    <div className="grid gap-4">
      <div className="flex items-start gap-3 rounded-lg border border-brand/30 bg-brand/5 p-3 text-sm text-ink-2">
        <Info className="w-4 h-4 mt-0.5 text-brand flex-shrink-0" aria-hidden="true" />
        <p>This tab is real, not a mock-up. Your browser just requested this page and is grading the security headers the server sent back. I configured them myself at the edge.</p>
      </div>
      <div className="grid lg:grid-cols-3 gap-4">
        <div className={cn(panel, 'p-5 flex flex-col items-center justify-center gap-2')}>
          <p className={label}>Header grade</p>
          <p className={cn('text-6xl font-black', g.startsWith('A') ? 'text-ok' : g === '…' ? 'text-subtle' : 'text-warn')}
             aria-live="polite">{g}</p>
          <p className="text-xs text-subtle flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            {https ? 'Served over HTTPS' : 'Not HTTPS (local preview)'}
            {scan.ms !== undefined && <span className="font-mono">· {scan.ms} ms</span>}
          </p>
          <button onClick={run} disabled={scan.status === 'scanning'}
                  className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-line
                             text-ink-2 hover:bg-sunken disabled:opacity-50">
            <RefreshCw className={cn('w-3.5 h-3.5', scan.status === 'scanning' && 'animate-spin')} aria-hidden="true" />
            Re-scan
          </button>
        </div>
        <ul className={cn(panel, 'lg:col-span-2 divide-y divide-line')}>
          {HEADER_CHECKS.map(({ h, name, why }) => {
            const v = scan.headers[h];
            const ok = !!v;
            return (
              <li key={h} className="px-4 py-2.5 flex items-start gap-3">
                {scan.status !== 'done'
                  ? <span className="w-4 h-4 mt-0.5 rounded-full border-2 border-line flex-shrink-0" aria-hidden="true" />
                  : ok
                    ? <CircleCheck className="w-4 h-4 mt-0.5 text-ok flex-shrink-0" aria-label="Present" />
                    : <CircleAlert className="w-4 h-4 mt-0.5 text-warn flex-shrink-0" aria-label="Missing" />}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink">{name}</p>
                  <p className="text-xs text-subtle">{why}</p>
                  {v && <p className="mt-1 text-[11px] font-mono text-ink-2 break-all line-clamp-2">{v}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      {scan.status === 'error' && <p className="text-sm text-bad">The scan request failed. Try Re-scan.</p>}
    </div>
  );
};

/* ---------------------------------- Shell ------------------------------------- */

export const SecOpsDashboard = () => {
  const [tab, setTab] = useState<TabId>('overview');
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({} as Record<TabId, HTMLButtonElement | null>);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = TABS.findIndex((t) => t.id === tab);
    const next = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    let j: number | undefined;
    if (next) j = (i + next + TABS.length) % TABS.length;
    if (e.key === 'Home') j = 0;
    if (e.key === 'End') j = TABS.length - 1;
    if (j === undefined) return;
    e.preventDefault();
    setTab(TABS[j].id);
    tabRefs.current[TABS[j].id]?.focus();
  };

  return (
    <section id="lab" className="py-24 px-4 md:px-8" aria-labelledby="lab-heading">
      <div className="max-w-6xl mx-auto">
        <SectionReveal>
          <h2 id="lab-heading" className="section-heading text-ink mb-4">
            How I run an engagement
          </h2>
          <p className="text-ink-2 max-w-3xl mb-10 leading-relaxed">
            An interactive console showing my workflow from scope to retest: every finding is tied to the evidence
            that proves it and the fix that closed it. The targets are a fictional lab (acme.lab) modelled on the
            audit and hardening work I did at CALX, so no client data is shown. The Live posture tab scans this site for real.
          </p>
        </SectionReveal>

        <SectionReveal delay={100}>
          <div className="rounded-md border border-line bg-canvas overflow-hidden">
            {/* Window bar */}
            <div className="flex items-center gap-3 px-4 h-11 border-b border-line bg-surface">
              <span className="text-sm font-medium text-ink truncate">Engagement 01 <span className="font-normal text-subtle">· acme.lab, fictional lab</span></span>
              <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-medium text-ok">
                <CircleCheck className="w-3.5 h-3.5" aria-hidden="true" />
                Retest complete
              </span>
            </div>

            <div className="flex flex-col lg:flex-row">
              {/* Sidebar / tab list */}
              <div
                role="tablist"
                aria-label="Dashboard views"
                aria-orientation="vertical"
                onKeyDown={onKey}
                className="flex lg:flex-col gap-1 p-2 lg:p-3 lg:w-52 border-b lg:border-b-0 lg:border-r border-line overflow-x-auto"
              >
                {TABS.map(({ id, label: l, icon: Icon }) => (
                  <button
                    key={id}
                    ref={(el) => { tabRefs.current[id] = el; }}
                    role="tab"
                    id={`tab-${id}`}
                    aria-selected={tab === id}
                    aria-controls={`panel-${id}`}
                    tabIndex={tab === id ? 0 : -1}
                    onClick={() => setTab(id)}
                    className={cn('flex items-center gap-2.5 px-3 py-2 rounded text-sm font-medium whitespace-nowrap transition-colors',
                      tab === id
                        ? 'bg-surface text-ink border border-line'
                        : 'text-ink-2 hover:text-ink border border-transparent')}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    {l}
                  </button>
                ))}
              </div>

              <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} tabIndex={0}
                   className="flex-1 min-w-0 p-4 md:p-6 focus:outline-none">
                {tab === 'overview' && <Overview onOpen={setTab} />}
                {tab === 'findings' && <Findings />}
                {tab === 'graph' && <AttackGraph />}
                {tab === 'hardening' && <Hardening />}
                {tab === 'posture' && <LivePosture />}
              </div>
            </div>
          </div>
          <p className="mt-3 text-xs text-subtle">
            Interface concept inspired by the open-source{' '}
            <a href="https://github.com/BaaRai/ARTEX" target="_blank" rel="noopener noreferrer" className="underline hover:text-brand">ARTEX</a>{' '}
            pentest platform (findings bound to evidence, exploration graph). Designed and built from scratch for this site.
          </p>
        </SectionReveal>
      </div>
    </section>
  );
};
