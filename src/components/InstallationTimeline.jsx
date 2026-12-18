import { INSTALLATION_STAGES } from '../data/installationStages';

export default function InstallationTimeline() {
  return (
    <div className="relative">
      {/* Desktop horizontal guide line connecting stages */}
      <div
        className="hidden lg:block absolute top-[116px] left-6 right-6 h-[2px] bg-[#D9E1EC]"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
        {INSTALLATION_STAGES.map((item, idx) => (
          <article
            key={item.stage}
            className="bg-white border border-[#D9E1EC] rounded-xl overflow-hidden flex flex-col relative hover:border-[#373B82]/50 transition-colors"
            data-aos="fade-up"
            data-aos-delay={(idx % 4) * 70}
          >
            <div className="relative aspect-[16/10] bg-[#1C2433] overflow-hidden">
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 font-mono-tech text-xs font-semibold px-2.5 py-1 rounded bg-[#111622]/90 text-[#37C9DD] border border-white/15">
                Stage {item.stage}
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <h3 className="font-heading font-bold text-lg text-[#202837] leading-snug">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[#677486] leading-relaxed">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
