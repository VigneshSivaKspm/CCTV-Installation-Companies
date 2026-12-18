import { useEffect, useState } from 'react';
import { Mail, Menu, ShieldCheck } from 'lucide-react';
import { BRAND } from '../config/brand';
import MobileMenu from './MobileMenu';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Utility Bar */}
      <div
        className={`bg-[#111622] text-[#C6D1E2] border-b border-white/10 transition-all duration-300 overflow-hidden ${
          scrolled ? 'max-h-0 opacity-0 border-b-0' : 'max-h-14 opacity-100'
        }`}
      >
        <div className="container-leo py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 text-[#E2E8F0] font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#37C9DD]" aria-hidden="true" />
              {BRAND.utilityItems[0]}
            </span>
            <span className="hidden md:inline text-white/25" aria-hidden="true">
              |
            </span>
            <span className="hidden sm:inline text-[#9BA8BC]">{BRAND.utilityItems[1]}</span>
          </div>
          <a
            href={`mailto:${BRAND.email}`}
            className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#37C9DD] hover:text-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{BRAND.email}</span>
          </a>
        </div>
      </div>

      {/* Main Navigation */}
      <div
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#111622]/95 backdrop-blur-md border-white/10 py-2.5 shadow-lg shadow-black/20'
            : 'bg-[#1C2433]/95 backdrop-blur-sm border-white/10 py-3.5'
        }`}
      >
        <div className="container-leo flex items-center justify-between gap-4">
          {/* Official Brand Logo + Name */}
          <a
            href="#home"
            className="flex items-center gap-3 shrink-0 group rounded focus-visible:outline-[#37C9DD]"
            aria-label={`${BRAND.name} Home`}
          >
            <span className="bg-white rounded-md p-1 flex items-center justify-center shrink-0 border border-white/20">
              <img
                src={BRAND.logoUrl}
                alt={`${BRAND.name} official logo`}
                className="h-8 w-auto sm:h-9 object-contain"
              />
            </span>
            <div className="flex flex-col leading-tight">
              <span className="font-heading font-bold text-lg sm:text-xl tracking-wide text-white whitespace-nowrap">
                {BRAND.name}
              </span>
              <span className="hidden sm:block font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#37C9DD]">
                Electronic Security Concepts
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden xl:flex items-center gap-6" aria-label="Primary Navigation">
            {BRAND.navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#D6DFEC] hover:text-[#37C9DD] transition-colors whitespace-nowrap py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Primary CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden lg:inline-flex items-center justify-center px-4 py-2.5 rounded-md bg-[#373B82] hover:bg-[#464BA3] text-white text-sm font-semibold border border-[#8F9BEB]/30 transition-colors whitespace-nowrap"
            >
              {BRAND.ctaLabel}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="xl:hidden inline-flex items-center justify-center p-2.5 rounded-md bg-[#111622] text-white border border-white/15 hover:border-[#37C9DD]/60 transition-colors"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
