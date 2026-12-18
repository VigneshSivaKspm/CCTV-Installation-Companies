import { Info, MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { SERVICE_AREAS } from '../data/serviceAreas';

export default function ServiceAreas() {
  return (
    <section id="service-areas" className="section-pad bg-[#EDF1F7] border-b border-[#D9E1EC]">
      <div className="container-leo space-y-10">
        <SectionHeading
          eyebrow="Service Areas"
          title="Connecting Properties with Professional Security Concepts."
          description="Sample illustrative regional coverage across Tamil Nadu corridors. All locations represent conceptual demonstration areas rather than active branches."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" data-aos="fade-up">
          {/* Static Regional Schematic Illustration */}
          <div className="lg:col-span-6 bg-[#111622] border border-white/10 rounded-xl p-6 text-white relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[#37C9DD]">
                Illustrative Regional Network Map
              </span>
              <span className="font-mono-tech text-[10px] px-2.5 py-1 rounded bg-[#1C2433] text-[#C6D1E2] border border-white/10">
                Static Concept
              </span>
            </div>

            <div className="relative w-full aspect-[16/11] bg-[#1C2433] rounded-lg border border-white/10 bg-tech-grid-dark overflow-hidden">
              {/* Connecting lines SVG */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                {SERVICE_AREAS.map((area) => (
                  <line
                    key={area.name}
                    x1="52"
                    y1="44"
                    x2={area.x}
                    y2={area.y}
                    stroke="rgba(55, 201, 221, 0.28)"
                    strokeWidth="0.45"
                    strokeDasharray="1.5 1.5"
                  />
                ))}
              </svg>

              {SERVICE_AREAS.map((area) => (
                <div
                  key={area.name}
                  style={{ left: `${area.x}%`, top: `${area.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                >
                  <span className="w-3 h-3 rounded-full bg-[#37C9DD] ring-4 ring-[#37C9DD]/20" />
                  <span className="mt-1 px-2 py-0.5 rounded bg-[#111622]/90 border border-white/15 font-mono-tech text-[10px] text-white whitespace-nowrap">
                    {area.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Illustrative City Cards */}
          <div className="lg:col-span-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SERVICE_AREAS.map((area) => (
                <div
                  key={area.name}
                  className="bg-white border border-[#D9E1EC] rounded-lg p-4 flex items-start gap-3"
                >
                  <MapPin className="w-4 h-4 text-[#373B82] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="font-heading font-bold text-lg text-[#202837] leading-tight">
                      {area.name}
                    </h3>
                    <p className="text-xs text-[#677486] mt-0.5">{area.region}</p>
                    <span className="inline-block mt-1 font-mono-tech text-[10px] uppercase tracking-wider text-[#373B82]">
                      {area.note}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2.5 rounded-lg bg-white border border-[#D9E1EC] p-4 text-xs text-[#303847]">
              <Info className="w-4 h-4 text-[#373B82] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Every listed city is an illustrative demonstration service area. No active branch
                offices, live geolocation or guaranteed response times are represented.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
