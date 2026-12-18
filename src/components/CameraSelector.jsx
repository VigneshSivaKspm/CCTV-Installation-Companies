import { useState } from 'react';
import { CheckCircle2, Compass, Layers } from 'lucide-react';
import { CAMERA_SYSTEMS } from '../data/cameraSystems';

export default function CameraSelector() {
  const [selectedId, setSelectedId] = useState(CAMERA_SYSTEMS[0].id);
  const activeCamera = CAMERA_SYSTEMS.find((c) => c.id === selectedId) || CAMERA_SYSTEMS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch" data-aos="fade-up">
      {/* Category Selector List */}
      <div
        className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-2.5"
        role="tablist"
        aria-label="Camera System Categories"
      >
        {CAMERA_SYSTEMS.map((cam, index) => {
          const isSelected = cam.id === activeCamera.id;
          return (
            <button
              key={cam.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(cam.id)}
              className={`text-left px-4 py-3 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                isSelected
                  ? 'bg-[#373B82] text-white border-[#373B82] shadow-sm'
                  : 'bg-white text-[#202837] border-[#D9E1EC] hover:border-[#373B82]/50 hover:bg-[#F8FAFD]'
              }`}
            >
              <div className="min-w-0">
                <span
                  className={`block font-mono-tech text-[10px] uppercase tracking-wider ${
                    isSelected ? 'text-[#37C9DD]' : 'text-[#677486]'
                  }`}
                >
                  0{index + 1} / Category
                </span>
                <span className="block font-heading font-bold text-base sm:text-lg truncate">
                  {cam.name}
                </span>
              </div>
              <span
                className={`hidden lg:inline-block w-2 h-2 rounded-full shrink-0 ${
                  isSelected ? 'bg-[#37C9DD]' : 'bg-[#D9E1EC]'
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* Selected Camera Details Panel */}
      <div
        role="tabpanel"
        aria-label={activeCamera.name}
        className="lg:col-span-8 bg-[#111622] text-white rounded-xl border border-white/10 overflow-hidden grid grid-cols-1 md:grid-cols-12"
      >
        <div className="md:col-span-6 relative bg-[#1C2433] min-h-[260px] flex items-center justify-center overflow-hidden">
          <img
            key={activeCamera.id}
            src={activeCamera.image}
            alt={activeCamera.alt}
            className="w-full h-full object-cover animate-leo-image"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111622]/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <span className="inline-block font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1 rounded bg-[#111622]/90 text-[#37C9DD] border border-[#37C9DD]/30">
              {activeCamera.environment}
            </span>
          </div>
        </div>

        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#37C9DD]">
              Illustrative Camera Category
            </p>
            <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white mt-1">
              {activeCamera.name}
            </h3>
            <p className="mt-3 text-sm sm:text-[15px] text-[#C6D1E2] leading-relaxed">
              {activeCamera.description}
            </p>

            <div className="mt-5 pt-5 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#8F9BEB] mb-1.5">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Illustrative Application</span>
              </div>
              <p className="text-sm text-[#DCE4F0] leading-relaxed">
                {activeCamera.illustrativeApplication}
              </p>
            </div>

            <div className="mt-5 pt-5 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#37C9DD] mb-2.5">
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>Assessment Considerations</span>
              </div>
              <ul className="space-y-2">
                {activeCamera.assessmentConsiderations.map((note) => (
                  <li key={note} className="flex items-start gap-2 text-xs sm:text-sm text-[#B8C4D6]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#37C9DD] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="text-[11px] font-mono-tech text-[#8A97AC] border-t border-white/10 pt-4">
            Equipment suitability depends on verified site assessment. No universal compatibility
            or guaranteed coverage is claimed.
          </p>
        </div>
      </div>
    </div>
  );
}
