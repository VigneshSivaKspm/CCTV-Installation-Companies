import SectionHeading from '../components/SectionHeading';

const SCENARIOS = [
  {
    number: 'Scenario 1',
    title: 'Residential Entrance Security',
    requirement:
      'A homeowner explores suitable monitoring concepts for a property entrance.',
    approach:
      'General security objective discussion, privacy-conscious assessment and compatible equipment concepts.',
    image: '/images/env-residential.webp',
    alt: 'Fictional scenario showing contemporary residential property entrance',
  },
  {
    number: 'Scenario 2',
    title: 'Retail Property Security',
    requirement:
      'A retail business explores an electronic security system for appropriate public commercial areas.',
    approach:
      'Legitimate security requirement review, camera-system concepts and recording information.',
    image: '/images/env-retail.webp',
    alt: 'Fictional scenario showing commercial retail interior',
  },
  {
    number: 'Scenario 3',
    title: 'Warehouse Security Infrastructure',
    requirement:
      'A warehouse operator considers security equipment for appropriate entrance and commercial infrastructure areas.',
    approach:
      'Professional property assessment, suitable equipment selection concepts and maintenance planning.',
    image: '/images/env-warehouse.webp',
    alt: 'Fictional scenario showing warehouse facility aisle',
  },
];

export default function SecurityScenarios() {
  return (
    <section id="scenarios" className="section-pad bg-[#EDF1F7] border-b border-[#D9E1EC]">
      <div className="container-leo space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Security Solution Scenario Showcase"
            title="Exploring Security Solutions for Realistic Property Requirements."
            description="Three fictional demonstration scenarios illustrating structured planning across residential, retail and warehouse properties."
          />
          <span className="font-mono-tech text-xs uppercase tracking-wider px-3 py-1.5 rounded bg-white border border-[#D9E1EC] text-[#373B82] self-start md:self-auto shrink-0">
            Fictional Scenarios
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SCENARIOS.map((sc, idx) => (
            <article
              key={sc.number}
              className="bg-white border border-[#D9E1EC] rounded-xl overflow-hidden flex flex-col"
              data-aos="fade-up"
              data-aos-delay={idx * 80}
            >
              <div className="relative aspect-[16/10] bg-[#1C2433] overflow-hidden">
                <img
                  src={sc.image}
                  alt={sc.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1 rounded bg-[#111622]/90 text-[#37C9DD] border border-white/10">
                  {sc.number} • Fictional
                </span>
              </div>
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading font-bold text-2xl text-[#202837]">{sc.title}</h3>
                  <div className="mt-4 space-y-3 text-sm">
                    <div>
                      <span className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#373B82]">
                        Illustrative Requirement
                      </span>
                      <p className="text-[#303847] mt-1 leading-relaxed">{sc.requirement}</p>
                    </div>
                    <div className="pt-3 border-t border-[#EDF1F7]">
                      <span className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#373B82]">
                        Demonstrated Approach
                      </span>
                      <p className="text-[#677486] mt-1 leading-relaxed">{sc.approach}</p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
