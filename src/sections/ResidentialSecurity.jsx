import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const RESIDENTIAL_ZONES = [
  'Residential entrances',
  'Property boundaries',
  'Appropriate shared outdoor spaces',
  'Apartment access areas',
  'Common parking environments',
];

export default function ResidentialSecurity() {
  return (
    <section
      id="residential-security"
      className="section-pad bg-[#F8FAFD] border-b border-[#D9E1EC]"
    >
      <div className="container-leo grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-6">
          <SectionHeading
            eyebrow="Residential Security Solutions"
            title="Thoughtful Security for the Place You Call Home."
            description="Residential surveillance should be designed around legitimate security requirements while respecting the privacy of household members, visitors and neighbouring properties."
          />

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3" data-aos="fade-up">
            {RESIDENTIAL_ZONES.map((zone) => (
              <li
                key={zone}
                className="flex items-center gap-2.5 bg-white border border-[#D9E1EC] rounded-lg px-4 py-3 text-sm font-medium text-[#202837]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#373B82] shrink-0" aria-hidden="true" />
                <span>{zone}</span>
              </li>
            ))}
          </ul>

          <div
            className="flex items-start gap-2.5 rounded-lg bg-[#E8EBF9] p-4 text-xs sm:text-sm text-[#202837]"
            data-aos="fade-up"
          >
            <ShieldAlert className="w-4 h-4 text-[#373B82] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              Privacy-first framing focuses strictly on external entrances and common zones, never
              private rooms or neighbouring residences.
            </p>
          </div>

          <div data-aos="fade-up">
            <a
              href="#packages"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#373B82] hover:bg-[#2C306D] text-white text-sm font-semibold transition-colors"
            >
              <span>Explore Home Security Concepts</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-6" data-aos="fade-left">
          <div className="relative rounded-xl overflow-hidden border border-[#D9E1EC] bg-[#1C2433] shadow-lg">
            <img
              src="/images/env-residential.webp"
              alt="Contemporary residential entrance with a professionally mounted visible CCTV camera"
              loading="lazy"
              className="w-full aspect-[16/11] object-cover"
            />
            <div className="p-4 bg-[#111622] text-white flex items-center justify-between gap-3">
              <span className="text-xs sm:text-sm font-medium">
                Visible exterior entrance camera concept
              </span>
              <span className="font-mono-tech text-[11px] text-[#37C9DD]">
                Residential Architecture
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
