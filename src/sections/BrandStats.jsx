import { Info } from 'lucide-react';
import { BRAND } from '../config/brand';

const STATS = [
  { label: 'Security Service Categories', value: '12+' },
  { label: 'Camera Equipment Concepts', value: '8+' },
  { label: 'Example Service Locations', value: '15+' },
  { label: 'Industry Applications', value: '8+' },
  { label: 'Illustrative Industry Experience', value: '10+ Years' },
];

export default function BrandStats() {
  return (
    <section
      id="capabilities"
      className="section-pad bg-[#111622] text-white border-b border-white/10 bg-tech-grid-dark"
    >
      <div className="container-leo space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4" data-aos="fade-up">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#37C9DD]">
              Sample Business Capabilities
            </span>
            <h2
              className="font-heading font-bold text-white mt-2"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              Illustrative Demonstration Metrics
            </h2>
          </div>
          <span className="font-mono-tech text-[11px] uppercase tracking-wider px-3 py-1.5 rounded bg-[#1C2433] border border-white/10 text-[#37C9DD] self-start md:self-auto">
            Fictional Presentation Figures
          </span>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-white/10 bg-[#1C2433] border border-white/10 rounded-xl overflow-hidden"
          data-aos="fade-up"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="p-6 flex flex-col justify-between space-y-2">
              <span className="font-heading font-bold text-4xl sm:text-5xl text-[#37C9DD] tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-[#DCE4F0] font-medium leading-snug">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <div
          className="flex items-start gap-2.5 rounded-lg bg-[#1C2433] border border-white/10 p-4 text-xs sm:text-sm text-[#B9C4D6]"
          data-aos="fade-up"
        >
          <Info className="w-4 h-4 text-[#37C9DD] shrink-0 mt-0.5" aria-hidden="true" />
          <p>{BRAND.notices.statsDemo}</p>
        </div>
      </div>
    </section>
  );
}
