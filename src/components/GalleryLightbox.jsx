import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function GalleryLightbox({ items, activeIndex, onClose, onNavigate }) {
  const closeBtnRef = useRef(null);
  const current = activeIndex >= 0 ? items[activeIndex] : null;

  useEffect(() => {
    if (!current) return undefined;
    const prevFocus = document.activeElement;
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + items.length) % items.length);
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
  }, [current, activeIndex, items.length, onClose, onNavigate]);

  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
    >
      <div
        className="fixed inset-0 bg-[#111622]/90 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-4xl bg-[#1C2433] border border-white/15 rounded-xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#111622] border-b border-white/10">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#37C9DD]">
              {current.category} • Illustrative Imagery ({activeIndex + 1}/{items.length})
            </span>
            <h3 id="lightbox-title" className="font-heading font-bold text-xl text-white">
              {current.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="p-2 rounded-md text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close gallery lightbox"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative bg-[#111622] flex items-center justify-center">
          <img
            src={current.image}
            alt={current.alt}
            className="w-full max-h-[65vh] object-contain"
          />

          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#111622]/80 text-white border border-white/20 hover:bg-[#373B82] transition-colors cursor-pointer"
            aria-label="Previous gallery image"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#111622]/80 text-white border border-white/20 hover:bg-[#373B82] transition-colors cursor-pointer"
            aria-label="Next gallery image"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-4 bg-[#1C2433] border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-[#DCE4F0]">{current.caption}</p>
          <span className="font-mono-tech text-[11px] text-[#37C9DD]">
            Illustrative Demonstration Image
          </span>
        </div>
      </div>
    </div>
  );
}
