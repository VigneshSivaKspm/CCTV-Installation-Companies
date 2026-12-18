import { Info, Quote } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { TESTIMONIALS } from '../data/testimonials';
import { BRAND } from '../config/brand';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad bg-[#EDF1F7] border-b border-[#D9E1EC]">
      <div className="container-leo space-y-10">
        <SectionHeading
          eyebrow="Sample Customer Testimonials"
          title="Security Experiences Built Around Confidence."
          description="Fictional demonstration perspectives illustrating how homeowners, retail businesses and warehouse operators evaluate clear security planning."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <article
              key={item.id}
              className="bg-white border border-[#D9E1EC] rounded-xl p-6 flex flex-col justify-between space-y-5"
              data-aos="fade-up"
              data-aos-delay={idx * 70}
            >
              <div className="space-y-4">
                <Quote className="w-7 h-7 text-[#373B82]/35" aria-hidden="true" />
                <p className="text-sm sm:text-[15px] text-[#202837] leading-relaxed">
                  {item.quote}
                </p>
              </div>

              <div className="pt-4 border-t border-[#EDF1F7]">
                <p className="font-heading font-bold text-lg text-[#202837]">{item.label}</p>
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#373B82]">
                  {item.propertyType}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div
          className="flex items-start gap-2.5 rounded-lg bg-white border border-[#D9E1EC] p-4 text-xs sm:text-sm text-[#303847]"
          data-aos="fade-up"
        >
          <Info className="w-4 h-4 text-[#373B82] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="font-medium">{BRAND.notices.testimonialsDemo}</p>
        </div>
      </div>
    </section>
  );
}
