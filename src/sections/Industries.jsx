import SectionHeading from '../components/SectionHeading';
import { INDUSTRIES } from '../data/industries';

export default function Industries() {
  return (
    <section id="industries" className="section-pad bg-[#F8FAFD] border-b border-[#D9E1EC]">
      <div className="container-leo space-y-10">
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Security Concepts for Different Environments."
          description="Eight property sectors showcasing privacy-conscious camera and access-management concepts focused on public thresholds and shared infrastructure."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INDUSTRIES.map((ind, idx) => (
            <article
              key={ind.id}
              className="group bg-white border border-[#D9E1EC] rounded-xl overflow-hidden flex flex-col hover:border-[#373B82]/50 transition-colors"
              data-aos="fade-up"
              data-aos-delay={(idx % 4) * 60}
            >
              <div className="relative aspect-[16/10] bg-[#1C2433] overflow-hidden">
                <img
                  src={ind.image}
                  alt={ind.alt}
                  loading="lazy"
                  className="w-full h-full object-cover leo-img-zoom"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-heading font-bold text-xl text-[#202837]">{ind.title}</h3>
                  <p className="mt-1.5 text-sm text-[#677486] leading-relaxed">
                    {ind.description}
                  </p>
                </div>
                <p className="pt-3 border-t border-[#EDF1F7] font-mono-tech text-[11px] text-[#373B82]">
                  Focus: {ind.focus}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
