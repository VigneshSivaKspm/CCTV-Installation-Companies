import { useState } from 'react';
import { Camera, HardDrive, Info, Layers } from 'lucide-react';
import { STATIC_CAMERA_VIEWS } from '../data/staticCameraViews';
import { BRAND } from '../config/brand';

export default function StaticSecurityPreview() {
  const [activeId, setActiveId] = useState(STATIC_CAMERA_VIEWS[0].id);
  const currentView =
    STATIC_CAMERA_VIEWS.find((v) => v.id === activeId) || STATIC_CAMERA_VIEWS[0];

  return (
    <div
      className="bg-[#111622] border border-white/10 rounded-xl overflow-hidden shadow-xl"
      data-aos="fade-up"
    >
      {/* Top Demonstration Interface Bar */}
      <div className="px-5 py-3.5 bg-[#1C2433] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Camera className="w-4 h-4 text-[#37C9DD]" aria-hidden="true" />
          <span className="font-heading font-bold text-base sm:text-lg text-white tracking-wide">
            Conceptual System Presentation — Static View Selector
          </span>
        </div>
        <span className="font-mono-tech text-[11px] uppercase tracking-widest px-3 py-1 rounded bg-[#373B82] text-white border border-[#8F9BEB]/40">
          {BRAND.notices.demoImageLabel}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Static Image Display Area */}
        <div className="lg:col-span-8 p-4 sm:p-6">
          <div className="relative rounded-lg overflow-hidden border border-white/15 bg-[#1C2433] aspect-[16/10]">
            <img
              key={currentView.id}
              src={currentView.image}
              alt={currentView.alt}
              className="w-full h-full object-cover animate-leo-image"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111622]/85 via-transparent to-[#111622]/40 pointer-events-none" />

            {/* Prominent Required Watermark/Badge */}
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
              <span className="inline-block font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded bg-[#111622]/90 text-[#37C9DD] border border-[#37C9DD]/50">
                {BRAND.notices.demoImageLabel}
              </span>
            </div>

            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="font-mono-tech text-xs text-[#37C9DD]">
                  {currentView.cameraName} — {currentView.zone}
                </p>
                <p className="text-xs sm:text-sm text-[#E2E8F0] mt-0.5">
                  {currentView.description}
                </p>
              </div>
              <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-white/10 text-white">
                Static Concept
              </span>
            </div>
          </div>

          {/* 4-Button Static View Switcher */}
          <div
            className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5"
            role="tablist"
            aria-label="Static demonstration camera views"
          >
            {STATIC_CAMERA_VIEWS.map((view) => {
              const active = view.id === currentView.id;
              return (
                <button
                  key={view.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(view.id)}
                  className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#373B82] border-[#8F9BEB]/60 text-white'
                      : 'bg-[#1C2433] border-white/10 text-[#B9C4D6] hover:border-[#37C9DD]/50 hover:text-white'
                  }`}
                >
                  <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#37C9DD]">
                    {view.cameraName}
                  </span>
                  <span className="block text-xs font-semibold truncate mt-0.5">
                    {view.zone}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Demonstration Information Panel */}
        <aside className="lg:col-span-4 bg-[#1C2433] border-t lg:border-t-0 lg:border-l border-white/10 p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#37C9DD]">
                Demonstration Information Panel
              </span>
              <h3 className="font-heading font-bold text-2xl text-white mt-1">
                {currentView.cameraName}
              </h3>
              <p className="text-sm text-[#B9C4D6] mt-1">{currentView.zone}</p>
            </div>

            <dl className="space-y-3 text-xs sm:text-sm border-t border-white/10 pt-4">
              <div className="flex items-start gap-2.5">
                <HardDrive className="w-4 h-4 text-[#37C9DD] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-[#8A97AC] font-mono-tech text-[11px] uppercase">
                    Example Recording-System Category
                  </dt>
                  <dd className="text-white font-medium mt-0.5">{currentView.systemCategory}</dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Layers className="w-4 h-4 text-[#8F9BEB] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-[#8A97AC] font-mono-tech text-[11px] uppercase">
                    Illustrative Camera Category
                  </dt>
                  <dd className="text-white font-medium mt-0.5">{currentView.cameraType}</dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Info className="w-4 h-4 text-[#37C9DD] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-[#8A97AC] font-mono-tech text-[11px] uppercase">
                    Environment Lighting Context
                  </dt>
                  <dd className="text-white font-medium mt-0.5">{currentView.lightingMode}</dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="rounded-lg bg-[#111622] border border-white/10 p-4 text-xs text-[#9BA8BC] leading-relaxed">
            This interface is a static frontend design demonstration using non-sensitive
            conceptual photographs. It contains no live feeds, remote camera access, network
            discovery, audio monitoring or video recording.
          </div>
        </aside>
      </div>
    </div>
  );
}
