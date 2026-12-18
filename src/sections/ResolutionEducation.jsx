import { useState } from 'react';
import { Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { RESOLUTION_CONCEPTS, QUALITY_FACTORS } from '../data/comparisons';

export default function ResolutionEducation() {
  const [activeRes, setActiveRes] = useState(RESOLUTION_CONCEPTS[1].id);
  const current =
    RESOLUTION_CONCEPTS.find((r) => r.id === activeRes) || RESOLUTION_CONCEPTS[1];

  return (
    <section id="resolution-education" className="section-pad bg-[#F8FAFD] border-b border-[#D9E1EC]">
      <div className="container-leo space-y-10">
        <SectionHeading
          eyebrow="Camera Resolution Education"
          title="Clarity Begins with the Right Understanding."
          description="Explore example nominal camera imaging categories. Actual real-world visual clarity depends on optics, lighting, sensor performance and placement."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" data-aos="fade-up">
          {/* Selector + Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5" role="tablist" aria-label="Resolution Categories">
              {RESOLUTION_CONCEPTS.map((res) => {
                const selected = res.id === current.id;
                return (
                  <button
                    key={res.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveRes(res.id)}
                    className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#373B82] text-white border-[#373B82]'
                        : 'bg-white text-[#202837] border-[#D9E1EC] hover:border-[#373B82]/40'
                    }`}
                  >
                    <span className="block font-heading font-bold text-2xl">{res.label}</span>
                    <span
                      className={`block font-mono-tech text-[10px] uppercase tracking-wider mt-0.5 ${
                        selected ? 'text-[#37C9DD]' : 'text-[#677486]'
                      }`}
                    >
                      Concept Tier
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="bg-white border border-[#D9E1EC] rounded-xl p-6 space-y-4">
              <div>
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[#373B82]">
                  {current.nominalDetail}
                </span>
                <h3 className="font-heading font-bold text-2xl text-[#202837] mt-1">
                  {current.title}
                </h3>
              </div>
              <p className="text-sm text-[#677486] leading-relaxed">{current.summary}</p>

              <div className="pt-4 border-t border-[#EDF1F7]">
                <h4 className="font-mono-tech text-[11px] uppercase tracking-wider text-[#303847] mb-2.5">
                  Factors Beyond Megapixels
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm text-[#303847]">
                  {QUALITY_FACTORS.map((f) => (
                    <div key={f} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#37C9DD]" aria-hidden="true" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Representative Static Architectural Image */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative rounded-xl overflow-hidden border border-[#D9E1EC] bg-[#111622] aspect-[16/10]">
              <img
                key={current.id}
                src={current.image}
                alt={current.alt}
                loading="lazy"
                className="w-full h-full object-cover animate-leo-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111622]/80 via-transparent to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider px-3 py-1 rounded bg-[#111622]/90 text-[#37C9DD] border border-white/15">
                  Representative Static Architectural Example • {current.label}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-white">
                <span className="font-heading font-bold text-lg">{current.title}</span>
                <span className="font-mono-tech text-xs text-[#C6D1E2]">{current.gridScale}</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-lg bg-[#EDF1F7] border border-[#D9E1EC] p-4 text-xs text-[#303847]">
              <Info className="w-4 h-4 text-[#373B82] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Illustrative architectural sample without identifiable individuals or vehicle
                plates. Nominal resolution alone does not guarantee identification ranges or
                low-light performance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
