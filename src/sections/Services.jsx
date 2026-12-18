import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import { SERVICE_CATEGORIES, SERVICES } from '../data/services';

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section id="solutions" className="section-pad bg-[#F8FAFD] border-b border-[#D9E1EC]">
      <div className="container-leo space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Service Portfolio"
            title="Complete Electronic Security Solutions."
            description="Twelve industry-specific electronic security concepts organised into camera installation, recording support and integrated property security."
          />

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter service categories">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#373B82] text-white border-[#373B82]'
                  : 'bg-white text-[#303847] border-[#D9E1EC] hover:border-[#373B82]/50'
              }`}
            >
              All 12 Concepts
            </button>
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#373B82] text-white border-[#373B82]'
                    : 'bg-white text-[#303847] border-[#D9E1EC] hover:border-[#373B82]/50'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Category Overview Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SERVICE_CATEGORIES.map((cat, idx) => (
            <div
              key={cat.id}
              className="rounded-lg bg-[#E8EBF9]/70 border border-[#D9E1EC] p-4"
              data-aos="fade-up"
              data-aos-delay={idx * 60}
            >
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#373B82]">
                Group 0{idx + 1}
              </span>
              <h3 className="font-heading font-bold text-lg text-[#202837] mt-0.5">{cat.title}</h3>
              <p className="text-xs sm:text-sm text-[#677486] mt-1">{cat.subtitle}</p>
            </div>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((service, idx) => (
            <ServiceCard key={service.id} service={service} delay={(idx % 3) * 70} />
          ))}
        </div>
      </div>
    </section>
  );
}
