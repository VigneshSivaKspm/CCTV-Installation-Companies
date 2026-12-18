import SectionHeading from '../components/SectionHeading';

const COMMERCIAL_SECTORS = [
  {
    title: 'Retail Stores',
    description:
      'Illustrative security concepts for appropriate entrances, sales floors and commercial areas.',
    image: '/images/env-retail.webp',
    alt: 'Modern retail store interior illustrating commercial camera planning',
  },
  {
    title: 'Offices',
    description:
      'Security solutions focused on legitimate property access and shared commercial areas.',
    image: '/images/env-office-reception.webp',
    alt: 'Contemporary office reception lobby with access and CCTV infrastructure',
  },
  {
    title: 'Restaurants and Hotels',
    description:
      'Illustrative security infrastructure for appropriate public and operational spaces.',
    image: '/images/env-hospitality.webp',
    alt: 'Modern hotel lobby architectural entrance',
  },
  {
    title: 'Commercial Complexes',
    description:
      'Conceptual camera and access-control systems for appropriate shared property environments.',
    image: '/images/env-corridor.webp',
    alt: 'Shared commercial building corridor and architectural hallway',
  },
  {
    title: 'Warehouses',
    description:
      'Security concepts addressing suitable entry areas, storage infrastructure and commercial operations.',
    image: '/images/env-warehouse.webp',
    alt: 'Clean modern warehouse interior storage aisles',
  },
];

export default function CommercialSecurity() {
  return (
    <section
      id="commercial-security"
      className="section-pad bg-[#EDF1F7] border-b border-[#D9E1EC]"
    >
      <div className="container-leo space-y-10">
        <SectionHeading
          eyebrow="Commercial Security Solutions"
          title="Supporting Safer, More Organised Business Environments."
          description="Privacy-conscious security concepts tailored to legitimate commercial entrances, shared walkways and operational infrastructure."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COMMERCIAL_SECTORS.map((item, idx) => (
            <article
              key={item.title}
              className={`bg-white border border-[#D9E1EC] rounded-xl overflow-hidden flex flex-col ${
                idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 70}
            >
              <div className="aspect-[16/10] bg-[#1C2433] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-heading font-bold text-xl text-[#202837]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#677486] leading-relaxed">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
