const roles = [
  { title: 'Security / SOC Analyst', note: 'Monitoring, triage, vulnerability assessment' },
  { title: 'Junior Penetration Tester', note: 'Web and network testing with evidence-based reports' },
  { title: 'Network & Systems Administrator', note: 'CCNA-level routing, switching, hardening' },
  { title: 'DevSecOps / Security Engineer', note: 'Secure builds, automation, CI/CD' },
];

const later = [
  { title: 'Masters in Cyber Security', desc: 'Planning a postgraduate specialisation in threat intelligence, network defence and secure systems design.' },
  { title: 'RevvFest UAE', desc: 'Planning a flagship automotive event for students, enthusiasts, exhibitors and sponsors.' },
];

export const FutureGoals = () => (
  <section id="goals" aria-labelledby="goals-h" className="py-20 px-4 md:px-8">
    <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.3fr] gap-x-16 gap-y-10">
      <div>
        <h2 id="goals-h" className="section-heading !mb-3">What I&rsquo;m looking for</h2>
        <p className="text-ink-2 max-w-[52ch]">
          Graduate, junior and entry-level roles in IT and cybersecurity where I can test, harden and defend real systems.
          Open to full-time, internship and contract work.
        </p>
        <h3 className="text-sm font-medium text-subtle mt-10 pb-3 border-b border-line">Longer term</h3>
        <ul>
          {later.map(({ title, desc }) => (
            <li key={title} className="py-4 border-b border-line">
              <p className="font-medium text-ink">{title}</p>
              <p className="text-sm text-ink-2 mt-1">{desc}</p>
            </li>
          ))}
        </ul>
      </div>
      <ul className="grid sm:grid-cols-2 gap-px bg-line border border-line rounded-md overflow-hidden self-start">
        {roles.map(({ title, note }) => (
          <li key={title} className="bg-surface p-5">
            <h3 className="font-semibold text-ink">{title}</h3>
            <p className="text-sm text-ink-2 mt-1">{note}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
