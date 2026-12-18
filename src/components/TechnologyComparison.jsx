import { TECH_COMPARISON_ROWS, SUITABILITY_FACTORS } from '../data/comparisons';

export default function TechnologyComparison() {
  return (
    <div className="space-y-8" data-aos="fade-in">
      {/* Side-by-side Equipment Visuals */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#D9E1EC] rounded-xl overflow-hidden flex flex-col sm:flex-row">
          <div className="sm:w-44 shrink-0 bg-[#1C2433]">
            <img
              src="/images/rec-dvr.webp"
              alt="Analog CCTV and DVR recording concept equipment"
              loading="lazy"
              className="w-full h-44 sm:h-full object-cover"
            />
          </div>
          <div className="p-5">
            <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#373B82]">
              Architecture 01
            </span>
            <h3 className="font-heading font-bold text-2xl text-[#202837] mt-1">
              Analog CCTV Concept
            </h3>
            <p className="mt-2 text-sm text-[#677486] leading-relaxed">
              Transmits video signals over compatible coaxial infrastructure into a Digital Video
              Recorder (DVR) concept, often evaluated when upgrading legacy cabling.
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#D9E1EC] rounded-xl overflow-hidden flex flex-col sm:flex-row">
          <div className="sm:w-44 shrink-0 bg-[#1C2433]">
            <img
              src="/images/rec-nvr.webp"
              alt="Network IP camera and NVR recording concept equipment"
              loading="lazy"
              className="w-full h-44 sm:h-full object-cover"
            />
          </div>
          <div className="p-5">
            <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#373B82]">
              Architecture 02
            </span>
            <h3 className="font-heading font-bold text-2xl text-[#202837] mt-1">
              IP Camera Concept
            </h3>
            <p className="mt-2 text-sm text-[#677486] leading-relaxed">
              Uses structured network cabling and compatible Network Video Recorders (NVR), suited
              to modular layouts with appropriate cybersecurity configuration.
            </p>
          </div>
        </div>
      </div>

      {/* Semantic Comparison Table */}
      <div className="bg-white border border-[#D9E1EC] rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <caption className="sr-only">
              Educational comparison between Analog CCTV Concepts and IP Camera Concepts
            </caption>
            <thead>
              <tr className="bg-[#111622] text-white">
                <th scope="col" className="px-6 py-4 font-heading font-bold text-base tracking-wide">
                  Consideration
                </th>
                <th scope="col" className="px-6 py-4 font-heading font-bold text-base tracking-wide">
                  Analog CCTV Concept
                </th>
                <th scope="col" className="px-6 py-4 font-heading font-bold text-base tracking-wide text-[#37C9DD]">
                  IP Camera Concept
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF1F7] text-sm">
              {TECH_COMPARISON_ROWS.map((row) => (
                <tr key={row.consideration} className="hover:bg-[#F8FAFD] transition-colors">
                  <th scope="row" className="px-6 py-4 font-semibold text-[#202837] whitespace-nowrap">
                    {row.consideration}
                  </th>
                  <td className="px-6 py-4 text-[#303847]">{row.analog}</td>
                  <td className="px-6 py-4 text-[#303847]">{row.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Suitability Disclaimer */}
      <div className="bg-[#EDF1F7] border border-[#D9E1EC] rounded-xl p-6">
        <h4 className="font-heading font-bold text-lg text-[#202837] mb-3">
          Actual Suitability Depends On:
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-sm text-[#303847]">
          {SUITABILITY_FACTORS.map((factor) => (
            <div key={factor} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#373B82] shrink-0" aria-hidden="true" />
              <span>{factor}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
