import { ArrowRight, CheckCircle2, Shield } from 'lucide-react';

const HIGHLIGHTS = [
  'CCTV Installation',
  'IP and Analog Camera Concepts',
  'Residential Security',
  'Commercial Surveillance Solutions',
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[#111622] text-white overflow-hidden bg-tech-grid-dark border-b border-white/10"
    >
      {/* Subtle architectural glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#373B82]/25 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/4 w-[360px] h-[360px] rounded-full bg-[#37C9DD]/10 blur-[100px]"
        aria-hidden="true"
      />

      <div className="container-leo py-14 sm:py-20 lg:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md bg-[#1C2433] border border-[#37C9DD]/30 animate-leo-rise">
              <Shield className="w-4 h-4 text-[#37C9DD]" aria-hidden="true" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.15em] text-[#37C9DD]">
                Intelligent Security, Thoughtfully Designed
              </span>
            </div>

            <div className="animate-leo-rise-delay-1">
              <h1
                className="font-heading font-bold leading-[1.03] tracking-tight text-white"
                style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.35rem)' }}
              >
                See More.
                <br />
                <span className="text-[#37C9DD]">Protect What Matters.</span>
              </h1>
              <div className="mt-4 h-[2px] w-24 bg-[#37C9DD] animate-leo-line" aria-hidden="true" />
            </div>

            <p className="text-base sm:text-lg text-[#C6D1E2] leading-relaxed max-w-xl animate-leo-rise-delay-2">
              Explore professionally planned CCTV installation, intelligent security systems and
              surveillance solutions designed around residential, commercial and industrial
              environments.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1 animate-leo-rise-delay-3">
              <a
                href="#solutions"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#373B82] hover:bg-[#464BA3] text-white font-semibold text-sm sm:text-[15px] border border-[#8F9BEB]/40 transition-colors"
              >
                <span>Explore Security Solutions</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#solution-finder"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#1C2433] hover:bg-[#263044] text-white font-semibold text-sm sm:text-[15px] border border-white/15 hover:border-[#37C9DD]/50 transition-colors"
              >
                <span>Plan Your CCTV System</span>
              </a>
            </div>

            {/* Supporting Highlights */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-white/10 animate-leo-rise-delay-3">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-xs sm:text-sm text-[#DCE4F0]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#37C9DD] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Cinematic Photography Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-xl overflow-hidden border border-white/15 bg-[#1C2433] shadow-2xl animate-leo-image">
              <img
                src="/images/hero-dome-entrance.webp"
                alt="Dome CCTV security camera installed on a contemporary architectural entrance"
                className="w-full aspect-[16/11] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111622]/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#37C9DD]">
                    Architectural Camera Integration
                  </span>
                  <p className="text-xs sm:text-sm text-white font-medium mt-0.5">
                    Visible dome surveillance concept at a modern building entrance
                  </p>
                </div>
              </div>
            </div>

            {/* Secondary Supporting Technician Card */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 sm:w-72 rounded-xl overflow-hidden border border-[#37C9DD]/35 bg-[#1C2433] shadow-2xl animate-leo-rise-delay-2">
              <div className="flex sm:block items-center">
                <img
                  src="/images/technician-install.webp"
                  alt="Professional technician installing and aligning a security camera"
                  className="w-28 h-24 sm:w-full sm:h-36 object-cover shrink-0"
                />
                <div className="p-3 sm:p-3.5 bg-[#111622]/95">
                  <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#37C9DD]">
                    Planned Installation
                  </span>
                  <p className="text-xs text-[#E2E8F0] font-medium mt-0.5 leading-snug">
                    Structured placement &amp; privacy-conscious alignment
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
