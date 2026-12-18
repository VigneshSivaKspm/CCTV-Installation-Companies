import { useEffect } from 'react';
import { X, Mail } from 'lucide-react';
import { BRAND } from '../config/brand';

export default function MobileMenu({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      className="fixed inset-0 z-50 xl:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#111622]/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-[#111622] border-l border-white/15 shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <span className="bg-white rounded-md p-1 flex items-center justify-center shrink-0">
                <img
                  src={BRAND.logoUrl}
                  alt={`${BRAND.name} official logo`}
                  className="h-8 w-auto object-contain"
                />
              </span>
              <span className="font-heading font-bold text-lg text-white">
                {BRAND.name}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-md text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile Navigation Links">
            {BRAND.navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="px-3.5 py-3 rounded-md text-base font-medium text-[#E2E8F0] hover:bg-[#1C2433] hover:text-[#37C9DD] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-6 pt-6 border-t border-white/10">
            <a
              href="#contact"
              onClick={onClose}
              className="w-full inline-flex items-center justify-center px-5 py-3 rounded-md bg-[#373B82] hover:bg-[#464BA3] text-white font-semibold text-sm transition-colors border border-[#8F9BEB]/30"
            >
              {BRAND.ctaLabel}
            </a>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-white/10 space-y-2 text-xs text-[#9BA8BC]">
          <p className="font-mono-tech uppercase tracking-wider text-[#37C9DD]">
            Demonstration Contact
          </p>
          <a
            href={`mailto:${BRAND.email}`}
            className="inline-flex items-center gap-2 text-[#E2E8F0] hover:text-[#37C9DD]"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{BRAND.email}</span>
          </a>
          <p className="text-[11px] text-[#7E8CA0] leading-relaxed">
            No camera login or live surveillance access exists on this demonstration website.
          </p>
        </div>
      </div>
    </div>
  );
}
