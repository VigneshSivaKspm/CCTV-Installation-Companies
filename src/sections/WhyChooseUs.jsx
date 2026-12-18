import {
  BookOpen,
  Building2,
  ClipboardCheck,
  Cpu,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const ADVANTAGES = [
  {
    title: 'Diverse Security Equipment Concepts',
    description: 'Explore different camera categories and compatible recording-system concepts.',
    Icon: Cpu,
  },
  {
    title: 'Professional Installation Approach',
    description:
      'Illustrative planning and installation stages organised around actual property requirements.',
    Icon: ClipboardCheck,
  },
  {
    title: 'Residential and Commercial Solutions',
    description: 'Security service information for varied environments.',
    Icon: Building2,
  },
  {
    title: 'Clear Technical Information',
    description: 'Accessible descriptions of camera categories and general equipment considerations.',
    Icon: BookOpen,
  },
  {
    title: 'Responsible Security Practices',
    description: 'A privacy-conscious approach to legitimate surveillance objectives.',
    Icon: ShieldCheck,
  },
  {
    title: 'Maintenance-Focused Support',
    description: 'General information about ongoing equipment assessment and maintenance.',
    Icon: Wrench,
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section-pad bg-[#F8FAFD] border-b border-[#D9E1EC]">
      <div className="container-leo space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Why Choose LEO CCTV & Security"
              title="Security Solutions Built Around Clear Requirements."
              description="Structured planning, transparent technical guidance and privacy-conscious system architecture."
            />
          </div>
          <div className="lg:col-span-5" data-aos="fade-left">
            <div className="rounded-xl overflow-hidden border border-[#D9E1EC] bg-[#1C2433]">
              <img
                src="/images/cam-outdoor-ip.webp"
                alt="Precision mounted exterior security camera hardware"
                loading="lazy"
                className="w-full aspect-[16/9] object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADVANTAGES.map(({ title, description, Icon }, idx) => (
            <div
              key={title}
              className="bg-white border border-[#D9E1EC] rounded-xl p-6 space-y-3"
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 70}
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
    </section>
  );
}
