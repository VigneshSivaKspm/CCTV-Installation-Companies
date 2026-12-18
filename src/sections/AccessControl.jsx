import { DoorClosed, KeyRound, MonitorSmartphone, ShieldCheck } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const ACCESS_CONCEPTS = [
  {
    title: 'Card-Based Access Concepts',
    description: 'Authorised credential readers for shared office doors and restricted utility rooms.',
    Icon: KeyRound,
  },
  {
    title: 'Electronic Door-Control Concepts',
    description: 'Fail-safe and safety-aligned electronic locking hardware concepts.',
    Icon: DoorClosed,
  },
  {
    title: 'Visitor Entry & Intercom Equipment',
    description: 'Structured front-desk and building-gate visitor verification intercoms.',
    Icon: MonitorSmartphone,
  },
  {
    title: 'Video Doorbells & Entry Management',
    description: 'Consent-aware doorway monitoring paired with commercial access workflows.',
    Icon: ShieldCheck,
  },
];

export default function AccessControl() {
  return (
    <section id="access-control" className="section-pad bg-[#F8FAFD] border-b border-[#D9E1EC]">
      <div className="container-leo space-y-10">
        <SectionHeading
          eyebrow="Access Control Concepts"
          title="Manage Access Thoughtfully."
          description="Actual access-control arrangements require appropriate professional configuration, authorisation and safety considerations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5" data-aos="fade-right">
            <div className="rounded-xl overflow-hidden border border-[#D9E1EC] bg-[#1C2433] shadow-sm">
              <img
                src="/images/access-control.webp"
                alt="Illustrative card-based electronic access-control reader at a commercial entrance"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-4 bg-white border-t border-[#D9E1EC] flex items-center justify-between text-xs">
                <span className="font-semibold text-[#202837]">
                  Illustrative Access Hardware Concept
                </span>
                <span className="font-mono-tech text-[#373B82]">Demonstration Only</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {ACCESS_CONCEPTS.map(({ title, description, Icon }, idx) => (
              <div
                key={title}
                className="bg-white border border-[#D9E1EC] rounded-xl p-5 space-y-3"
                data-aos="fade-up"
                data-aos-delay={idx * 70}
              >
                <div className="w-10 h-10 rounded-lg bg-[#E8EBF9] text-[#373B82] flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-heading font-bold text-xl text-[#202837]">{title}</h3>
                <p className="text-sm text-[#677486] leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
