import { CheckCircle2 } from 'lucide-react';

export default function SecurityPackageCard({ pkg, delay = 0 }) {
  return (
    <article
      className={`rounded-xl border p-6 flex flex-col justify-between transition-colors ${
        pkg.featured
          ? 'bg-[#111622] text-white border-[#37C9DD]/50 shadow-lg'
          : 'bg-white text-[#202837] border-[#D9E1EC] hover:border-[#373B82]/50'
      }`}
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={`font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1 rounded ${
              pkg.featured
                ? 'bg-[#37C9DD]/15 text-[#37C9DD]'
                : 'bg-[#E8EBF9] text-[#373B82]'
            }`}
          >
            Demo Package Concept
          </span>
        </div>

        <h3
          className={`font-heading font-bold text-2xl ${
            pkg.featured ? 'text-white' : 'text-[#202837]'
          }`}
        >
          {pkg.name}
        </h3>

        <div className="mt-3 pb-4 border-b border-current/10">
          <p
            className={`font-heading font-bold text-3xl ${
              pkg.featured ? 'text-[#37C9DD]' : 'text-[#373B82]'
            }`}
          >
            {pkg.cameraCount}
          </p>
          <p
            className={`text-xs mt-1 ${
              pkg.featured ? 'text-[#B9C4D6]' : 'text-[#677486]'
            }`}
          >
            Intended Concept: {pkg.intendedProperty}
          </p>
        </div>

        <div className="mt-4 space-y-2 text-xs">
          <p className={pkg.featured ? 'text-[#DCE4F0]' : 'text-[#303847]'}>
            <span className="font-mono-tech uppercase text-[10px] opacity-75 block">
              Architecture Concept
            </span>
            <span className="font-semibold">{pkg.systemType}</span>
          </p>
          <p className={pkg.featured ? 'text-[#DCE4F0]' : 'text-[#303847]'}>
            <span className="font-mono-tech uppercase text-[10px] opacity-75 block">
              Recording Concept
            </span>
            <span className="font-semibold">{pkg.recorder}</span>
          </p>
        </div>

        <ul className="mt-5 space-y-2.5">
          {pkg.components.map((comp) => (
            <li
              key={comp}
              className={`flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed ${
                pkg.featured ? 'text-[#C6D1E2]' : 'text-[#677486]'
              }`}
            >
              <CheckCircle2
                className={`w-4 h-4 shrink-0 mt-0.5 ${
                  pkg.featured ? 'text-[#37C9DD]' : 'text-[#373B82]'
                }`}
                aria-hidden="true"
              />
              <span>{comp}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-4 border-t border-current/10">
        <a
          href="#contact"
          className={`w-full inline-flex items-center justify-center px-4 py-2.5 rounded-md text-sm font-semibold transition-colors ${
            pkg.featured
              ? 'bg-[#373B82] hover:bg-[#464BA3] text-white border border-[#8F9BEB]/30'
              : 'bg-[#EDF1F7] hover:bg-[#373B82] text-[#202837] hover:text-white'
          }`}
        >
          Explore Demo Concept
        </a>
      </div>
    </article>
  );
}
