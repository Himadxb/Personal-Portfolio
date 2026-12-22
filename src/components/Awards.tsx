const certifications = [
  { title: 'CCNA: Enterprise Networking, Security, and Automation', issuer: 'Cisco', date: 'Dec 2025' },
  { title: 'CCNA: Switching, Routing, and Wireless Essentials', issuer: 'Cisco', date: 'Dec 2025' },
  { title: 'CCNA: Introduction to Networks', issuer: 'Cisco', date: 'Aug 2025' },
  { title: 'Microsoft Office Specialist: Word, Excel, PowerPoint, Access', issuer: 'Microsoft', date: '2023' },
];

const recognition = [
  { title: 'Curtin Dubai Student Council, 2025', issuer: 'Curtin University', date: 'Nov 2025', credentialId: '697c4202e55109d4f39ef791' },
  { title: 'Curtin Dubai Student Council, 2024', issuer: 'Curtin University', date: 'Nov 2024', credentialId: '67ec848de527ff56d91b684a' },
  { title: 'Curtin Volunteers! Dubai, 2023', issuer: 'Curtin University', date: 'Nov 2023', credentialId: '65a8cc913bbbd9686ba54db8' },
  { title: 'Curtin Volunteers! Dubai, 2022', issuer: 'Curtin University', date: 'Nov 2022', credentialId: '63d3645a85a4305f4d980296' },
];

type Item = { title: string; issuer: string; date: string; credentialId?: string };

const List = ({ heading, items }: { heading: string; items: Item[] }) => (
  <div>
    <h3 className="text-sm font-medium text-subtle pb-3 border-b border-line">{heading}</h3>
    <ul>
      {items.map(({ title, issuer, date, credentialId }) => (
        <li key={title} className="py-4 border-b border-line grid grid-cols-[1fr_auto] gap-x-4">
          <div>
            <p className="font-medium text-ink leading-snug">{title}</p>
            <p className="text-sm text-ink-2 mt-1">
              {issuer}
              {credentialId && <span className="text-subtle"> · Credential ID <span className="font-mono text-[13px] break-all">{credentialId}</span></span>}
            </p>
          </div>
          <p className="text-sm text-subtle tabular-nums whitespace-nowrap">{date}</p>
        </li>
      ))}
    </ul>
  </div>
);

export const Awards = () => (
  <section id="awards" aria-labelledby="awards-h" className="py-24 px-4 md:px-8">
    <div className="max-w-6xl mx-auto">
      <h2 id="awards-h" className="section-heading">Certifications and recognition</h2>
      <div className="grid lg:grid-cols-2 gap-x-16 gap-y-12">
        <List heading="Certifications" items={certifications} />
        <List heading="Recognition" items={recognition} />
      </div>
    </div>
  </section>
);
