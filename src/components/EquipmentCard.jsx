import { Eye } from 'lucide-react';

export default function EquipmentCard({ item, onSelect, delay = 0 }) {
  return (
    <article
      className="group bg-white border border-[#D9E1EC] rounded-lg overflow-hidden flex flex-col justify-between hover:border-[#373B82]/50 transition-colors"
      data-aos="zoom-in"
      data-aos-delay={delay}
    >
      <div>
        <div className="relative aspect-[4/3] bg-[#1C2433] overflow-hidden">
          <img
            src={item.image}
            alt={item.alt}
            loading="lazy"
            className="w-full h-full object-cover leo-img-zoom"
          />
          <span className="absolute top-3 left-3 font-mono-tech text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#111622]/90 text-[#37C9DD] border border-white/15">
            Demo Concept
          </span>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between gap-2 text-xs font-mono-tech text-[#373B82]">
            <span>{item.category}</span>
            <span className="text-[#677486]">{item.specHighlight}</span>
          </div>
          <h3 className="font-heading font-bold text-xl text-[#202837] mt-1.5">{item.name}</h3>
          <p className="mt-2 text-sm text-[#677486] leading-relaxed">{item.shortDescription}</p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-2">
        <button
          type="button"
          onClick={() => onSelect(item)}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-[#373B82] text-[#373B82] hover:bg-[#373B82] hover:text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
        >
          <Eye className="w-4 h-4" aria-hidden="true" />
          <span>View Specifications</span>
        </button>
      </div>
    </article>
  );
}
