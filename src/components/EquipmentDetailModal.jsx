import { useEffect, useRef } from 'react';
import { ArrowRight, Info, X } from 'lucide-react';

export default function EquipmentDetailModal({ item, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!item) return undefined;
    const prevFocus = document.activeElement;
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      if (prevFocus && typeof prevFocus.focus === 'function') {
        prevFocus.focus();
      }
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="equipment-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#111622]/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-3xl bg-white rounded-xl border border-[#D9E1EC] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#111622] text-white border-b border-white/10">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#37C9DD]">
              {item.category} • Fictional Equipment Concept
            </span>
            <h3 id="equipment-modal-title" className="font-heading font-bold text-2xl">
              {item.name}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="p-2 rounded-md text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close specifications modal"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5 rounded-lg overflow-hidden bg-[#1C2433] border border-[#D9E1EC]">
              <img
                src={item.image}
                alt={item.alt}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>

            <div className="md:col-span-7 space-y-4">
              <div>
                <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[#373B82] mb-2">
                  Illustrative Technical Specifications
                </h4>
                <dl className="divide-y divide-[#EDF1F7] border border-[#D9E1EC] rounded-lg bg-[#F8FAFD]">
                  {Object.entries(item.specs).map(([key, val]) => (
                    <div key={key} className="px-4 py-2.5 flex flex-wrap justify-between gap-2 text-sm">
                      <dt className="text-[#677486] font-medium">{key}</dt>
                      <dd className="text-[#202837] font-mono-tech text-xs sm:text-sm font-medium text-right">
                        {val}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-lg border border-[#D9E1EC] p-4 bg-[#F8FAFD]">
              <h4 className="font-heading font-bold text-base text-[#202837] mb-1">
                General Application
              </h4>
              <p className="text-sm text-[#677486] leading-relaxed">{item.applications}</p>
            </div>
            <div className="rounded-lg border border-[#D9E1EC] p-4 bg-[#F8FAFD]">
              <h4 className="font-heading font-bold text-base text-[#202837] mb-1">
                Compatibility Considerations
              </h4>
              <p className="text-sm text-[#677486] leading-relaxed">{item.compatibilityNotes}</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-lg bg-[#E8EBF9] px-4 py-3 text-xs text-[#202837]">
            <Info className="w-4 h-4 text-[#373B82] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              Fictional demonstration equipment concept. Actual availability, pricing, network
              compatibility and verified specifications depend on real-world equipment selection and
              professional assessment.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#F8FAFD] border-t border-[#D9E1EC] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-md border border-[#D9E1EC] text-sm font-semibold text-[#303847] hover:bg-[#EDF1F7] transition-colors cursor-pointer"
          >
            Close
          </button>
          <a
            href="#contact"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#373B82] hover:bg-[#2C306D] text-white text-sm font-semibold transition-colors"
          >
            <span>Explore Consultation Demo</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
