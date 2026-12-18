import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative bg-[#111622] text-white overflow-hidden border-b border-white/10">
      <div className="absolute inset-0">
        <img
          src="/images/hero-dome-entrance.webp"
          alt="Visible modern security camera mounted on contemporary commercial architecture"
          loading="lazy"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111622] via-[#111622]/90 to-[#111622]/80" />
      </div>

      <div className="container-leo section-pad relative z-10 text-center max-w-3xl mx-auto space-y-6">
        <span
          className="inline-block font-mono-tech text-xs uppercase tracking-[0.16em] text-[#37C9DD]"
          data-aos="fade-up"
        >
          Planned Electronic Security
        </span>
        <h2
          className="font-heading font-bold text-white leading-[1.08]"
          style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
          data-aos="fade-up"
          data-aos-delay="70"
        >
          Your Property Deserves
          <br />
          <span className="text-[#37C9DD]">Thoughtful Security.</span>
        </h2>
        <p
          className="text-base sm:text-lg text-[#C6D1E2] leading-relaxed"
          data-aos="fade-up"
          data-aos-delay="120"
        >
          Explore professionally planned CCTV and electronic security concepts designed around
          legitimate protection requirements, modern technology and responsible surveillance
          practices.
        </p>
        <div
          className="flex flex-wrap items-center justify-center gap-4 pt-2"
          data-aos="fade-up"
          data-aos-delay="170"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#373B82] hover:bg-[#464BA3] text-white font-semibold text-sm sm:text-[15px] border border-[#8F9BEB]/40 transition-colors"
          >
            <span>Plan Your Security System</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href="#solutions"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#1C2433] hover:bg-[#263044] text-white font-semibold text-sm sm:text-[15px] border border-white/15 hover:border-[#37C9DD]/50 transition-colors"
          >
            <span>Explore CCTV Solutions</span>
          </a>
        </div>
      </div>
    </section>
  );
}
