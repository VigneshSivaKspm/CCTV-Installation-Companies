import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const INDUSTRIAL_APPLICATIONS = [
  'Facility entrances',
  'Loading areas',
  'Appropriate shared operational spaces',
  'Warehouse access points',
  'Commercial vehicle entry arrangements',
  'General property security infrastructure',
];

export default function IndustrialSecurity() {
  return (
    <section
      id="industrial-security"
      className="section-pad bg-[#111622] text-white border-b border-white/10 bg-tech-grid-dark"
    >
      <div className="container-leo grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 order-2 lg:order-1" data-aos="fade-right">
          <div className="rounded-xl overflow-hidden border border-white/15 bg-[#1C2433] shadow-xl">
            <img
              src="/images/env-industrial.webp"
              alt="Industrial manufacturing and warehouse exterior security infrastructure"
              loading="lazy"
              className="w-full aspect-[16/11] object-cover"
            />
            <div className="p-4 bg-[#1C2433] border-t border-white/10 flex items-center justify-between gap-2">
              <span className="text-xs sm:text-sm text-[#DCE4F0]">
                Facility gates, loading docks &amp; operational perimeter concepts
              </span>
              <span className="font-mono-tech text-[11px] text-[#37C9DD]">Industrial Zone</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
          <SectionHeading
            dark
            eyebrow="Industrial Security Solutions"
            title="Intelligent Security Infrastructure for Complex Environments."
            description="Structured surveillance concepts designed for large warehouses, factories and logistics properties."
          />

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3" data-aos="fade-up">
            {INDUSTRIAL_APPLICATIONS.map((app) => (
              <li
                key={app}
                className="flex items-start gap-2.5 bg-[#1C2433] border border-white/10 rounded-lg px-4 py-3 text-sm text-[#DCE4F0]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#37C9DD] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{app}</span>
              </li>
            ))}
          </ul>

          <div
            className="flex items-start gap-2.5 rounded-lg bg-[#1C2433] border border-white/10 p-4 text-xs sm:text-sm text-[#B9C4D6]"
            data-aos="fade-up"
          >
            <Info className="w-4 h-4 text-[#37C9DD] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              Actual industrial surveillance requirements depend on the property’s purpose,
              operating conditions, legitimate security objectives and applicable privacy
              requirements.
            </p>
          </div>

          <div data-aos="fade-up">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#373B82] hover:bg-[#464BA3] text-white text-sm font-semibold border border-[#8F9BEB]/30 transition-colors"
            >
              <span>Explore Industrial Security</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
