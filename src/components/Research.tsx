import { ExternalLink, ArrowRight, ChevronDown } from 'lucide-react';

const CASEBOOK = '/casebook.html';

interface Article {
  id: string;
  title: string;
  meta: string;
  lead: string;
  sections: { heading: string; paras: string[] }[];
  links: { href: string; label: string }[];
  disclosure: string;
}

const articles: Article[] = [
  {
    id: 'restart-pairs',
    title: 'Six restart records, three candidate incidents',
    meta: 'Home SOC field notes · December 2026',
    lead: 'One endpoint produced six records that looked like unexpected restarts. Opening six separate investigations would have meant reviewing the same evidence twice.',
    sections: [
      {
        heading: 'Start with the provider',
        paras: [
          'The Windows System log contains events from many providers. Even the same numeric ID can mean different things. My collector used the provider and event ID together. I included Kernel-Power 41 and EventLog 6008, two records that can describe different aspects of a restart.',
          'The scope was 14 complete UTC days, December 1 to 14. Across all seven event types, the collector returned 173 records. Three were Kernel-Power 41 and three were EventLog 6008. I kept the source log on the machine and worked with a small local record containing the time, category and record ID.',
        ],
      },
      {
        heading: 'Check whether the pairing depends on the cutoff',
        paras: [
          'I sorted the restart records in time order. For each 41, I looked for the closest unused 6008 within five minutes. A match could only be used once.',
          'All three pairs were ten seconds apart or less. I repeated the calculation at 30 seconds, one minute and ten minutes. The result stayed at three pairs.',
          'That is a useful sensitivity check, even for a small dataset. With tightly clustered reboots, the nearest unused match could be the wrong match. I would then compare boot boundaries and the preceding shutdown evidence before grouping the cases.',
        ],
      },
      {
        heading: 'What I would put in the handoff',
        paras: [
          'I would keep all six records and open three candidate reviews. I would leave the cause unresolved. Windows can write the record during the next startup, so the difference between the two timestamps cannot tell me how long the machine was down.',
          'The same window contained 20 selected Service Control Manager records. Only two were within five minutes either side of the recorded restarts. Grouping the remaining 18 into those cases would hide potentially unrelated service problems.',
          'The casebook compares all four pairing windows and summarizes the 14-day totals. It uses aggregates only. The separate Wazuh check uses a normalized JSON fixture and makes no claim about continuous monitoring of this endpoint.',
        ],
      },
    ],
    links: [
      { href: `${CASEBOOK}#cases`, label: 'Explore the casebook' },
      {
        href: 'https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/event-id-41-restart',
        label: 'Microsoft guidance on event 41',
      },
    ],
    disclosure: 'AI-assisted analysis and writing. Measurements come from a personal lab.',
  },
  {
    id: 'log-classifier',
    title: 'A log classifier scored 100%. Then I changed the test.',
    meta: 'Applied security research · December 2026',
    lead: 'My first test of a Naive Bayes classifier on Apache logs returned 500 correct labels out of 500. Before treating that as a success, I checked how many message formats the model had already seen. The answer was all six.',
    sections: [
      {
        heading: 'What the experiment measured',
        paras: [
          'I used the 2,000-row Apache sample from Loghub. It contains 1,405 notices and 595 errors. The task was to reproduce the existing severity label from the message text. It says nothing about whether an attack occurred.',
          'I excluded the severity field, timestamp, template ID and line number from the inputs. I also removed literal words such as error and notice. I compared a majority-class baseline with multinomial Naive Bayes and a classifier that compares each message to the aggregate word counts of each class using cosine similarity.',
        ],
      },
      {
        heading: 'Two ways to split the same file',
        paras: [
          'First, I trained on the first 1,500 rows and evaluated the remaining 500. Naive Bayes scored 100%. The cosine classifier missed four errors and scored 99.2%. Each template in the test set also appeared in training.',
          'Next, I reserved E2, E4, E5 and E6 for evaluation. The models trained on 1,375 rows from two other templates. No evaluation template was represented in training.',
          'On the 625 held-out messages, both text classifiers found just 12 of 56 errors. They also flagged all 569 notices as errors. Accuracy fell to 1.92%.',
        ],
      },
      {
        heading: 'Why the majority baseline looked better',
        paras: [
          'A model that called every held-out message a notice scored 91.04%. It missed every error. If someone had used that accuracy number alone to select a triage system, they would have chosen one that found none of the cases they cared about.',
          'I would keep the classifier out of an operational queue on this evidence. The second split is deliberately difficult and changes the label distribution, vocabulary and amount of training data together. It cannot isolate the effect of each change. With just six templates, the next useful test would use more independent services and report the number of false reviews per day.',
        ],
      },
    ],
    links: [
      { href: `${CASEBOOK}#research`, label: 'Compare both splits' },
      { href: 'https://github.com/logpai/loghub/tree/master/Apache', label: 'Loghub Apache dataset' },
    ],
    disclosure: 'AI-assisted research and writing. The results apply only to this sample and these two splits.',
  },
];

const ArticleLink = ({ href, label }: { href: string; label: string }) => {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
    >
      {label}
      {external ? <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" /> : <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
};

export const Research = () => (
  <section id="research" aria-labelledby="research-h" className="py-24 px-4 md:px-8">
    <div className="max-w-6xl mx-auto">
      <div className="max-w-[68ch]">
        <h2 id="research-h" className="section-heading !mb-3">Security research notes</h2>
        <p className="text-ink-2 leading-relaxed mb-12">
          Two write-ups from my home SOC lab. Both come from a personal lab, report measurement limits, and are not
          claims of live monitoring or a cloud deployment.{' '}
          <a href={CASEBOOK} className="text-brand font-medium hover:underline">Open the casebook</a>
        </p>
      </div>

      <div className="border-t border-line">
        {articles.map((a) => (
          <article
            key={a.id}
            id={a.id}
            aria-labelledby={`${a.id}-title`}
            className="scroll-mt-24 py-10 border-b border-line grid lg:grid-cols-[14rem_1fr] gap-x-12 gap-y-3"
          >
            <p className="text-sm text-subtle lg:pt-1.5">{a.meta}</p>
            <div className="max-w-[68ch]">
              <h3 id={`${a.id}-title`} className="text-2xl font-semibold text-ink tracking-tight">
                {a.title}
              </h3>
              <p className="text-sm text-subtle mt-1 mb-5">By Rajab Shahzad</p>
              <p className="text-[1.075rem] text-ink leading-relaxed">{a.lead}</p>

              <details className="group mt-5">
                <summary className="btn cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">Read the full note</span>
                  <span className="hidden group-open:inline">Collapse the note</span>
                  <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="mt-6">
                  {a.sections.map((s) => (
                    <div key={s.heading} className="mb-6">
                      <h4 className="text-lg font-semibold text-ink mb-2">{s.heading}</h4>
                      {s.paras.map((p) => (
                        <p key={p.slice(0, 30)} className="text-ink-2 leading-[1.75] mb-3">
                          {p}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </details>

              <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6">
                {a.links.map((l) => <ArticleLink key={l.href} {...l} />)}
              </div>
              <p className="text-sm text-subtle mt-5">{a.disclosure}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);