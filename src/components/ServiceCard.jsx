import { Check } from 'lucide-react';

export default function ServiceCard({ service, delay = 0 }) {
  return (
    <article
      className="group bg-white border border-[#D9E1EC] rounded-lg overflow-hidden flex flex-col hover:border-[#373B82]/50 transition-colors"
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <div className="relative aspect-[16/10] bg-[#1C2433] overflow-hidden">
        <img
          src={service.image}
          alt={service.alt}
          loading="lazy"
          className="w-full h-full object-cover leo-img-zoom"
        />
        <span className="absolute top-3 left-3 font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-[#111622]/85 text-[#37C9DD] border border-white/10">
          {service.categoryLabel}
        </span>
      </div>
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-heading font-bold text-xl text-[#202837]">{service.title}</h3>
          <p className="mt-2 text-sm text-[#677486] leading-relaxed">{service.description}</p>
        </div>
        <ul className="mt-4 pt-4 border-t border-[#EDF1F7] space-y-1.5">
          {service.highlights.map((pt) => (
            <li key={pt} className="flex items-center gap-2 text-xs text-[#303847]">
              <Check className="w-3.5 h-3.5 text-[#373B82] shrink-0" aria-hidden="true" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
