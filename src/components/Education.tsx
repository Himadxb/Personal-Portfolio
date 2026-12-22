const degrees = [
  {
    degree: 'Bachelor of Information Technology',
    institution: 'Curtin University Dubai',
    period: '2023 to Aug 2026',
    note: 'Graduated August 2026 with High Distinction. Earned three Cisco CCNA certifications and the Microsoft Office Specialist certification along the way.',
  },
  {
    degree: 'Foundation Studies (IT Stream)',
    institution: 'Curtin University Dubai',
    period: '2022 to 2023',
    note: 'Completed with High Distinction.',
  },
  {
    degree: 'IGCSE',
    institution: 'The Westminster School, Dubai',
    period: '2020 to 2021',
    note: 'Completed with High Distinction.',
  },
];

export const Education = () => (
  <section id="education" aria-labelledby="edu-h" className="py-24 px-4 md:px-8">
    <div className="max-w-6xl mx-auto">
      <h2 id="edu-h" className="section-heading">Education</h2>
      <ol>
        {degrees.map(({ degree, institution, period, note }) => (
          <li key={degree} className="role">
            <div>
              <p className="font-medium text-ink">{institution}</p>
              <p className="text-sm text-subtle mt-1">{period}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-ink">{degree}</h3>
              <p className="mt-2 text-ink-2 max-w-[62ch]">{note}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
