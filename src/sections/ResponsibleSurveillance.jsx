import { EyeOff, FileCheck2, Lock, Scale, ShieldCheck, UserCheck } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const PRINCIPLES = [
  {
    title: 'Legitimate Security Objectives',
    description: 'Defining clear, proportionate property-protection goals before selecting hardware.',
    Icon: ShieldCheck,
  },
  {
    title: 'Appropriate Camera Placement',
    description: 'Positioning visible cameras on entrances and shared spaces, avoiding private rooms.',
    Icon: EyeOff,
  },
  {
    title: 'Respect for Personal Privacy',
    description: 'Protecting household members, visitors, staff and neighbouring properties.',
    Icon: UserCheck,
  },
  {
    title: 'Authorised Access Controls',
    description: 'Using unique credentials and role-restricted playback without default passwords.',
    Icon: Lock,
  },
  {
    title: 'Responsible Recording & Retention',
    description: 'Applying sensible storage durations and careful handling of recorded data.',
    Icon: FileCheck2,
  },
  {
    title: 'Notice, Consent & Maintenance',
    description: 'Clear signage awareness alongside ongoing firmware and security maintenance.',
    Icon: Scale,
  },
];

export default function ResponsibleSurveillance() {
  return (
    <section
      id="responsible-surveillance"
      className="section-pad bg-[#111622] text-white border-b border-white/10 bg-tech-grid-dark"
    >
      <div className="container-leo space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              dark
              eyebrow="Responsible Surveillance and Privacy"
              title="Security Should Respect Privacy."
              description="Thoughtful electronic security balances property awareness with clear ethical boundaries, authorised access hygiene and respect for personal dignity."
            />
          </div>
          <div className="lg:col-span-5" data-aos="fade-left">
            <div className="rounded-xl overflow-hidden border border-white/15 bg-[#1C2433]">
              <img
                src="/images/env-corridor.webp"
                alt="Clean architectural commercial corridor illustrating transparent, visible security design"
                loading="lazy"
                className="w-full aspect-[16/9] object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PRINCIPLES.map(({ title, description, Icon }, idx) => (
            <div
              key={title}
              className="bg-[#1C2433] border border-white/10 rounded-xl p-5 space-y-3"
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 70}
            >
              <div className="w-10 h-10 rounded-lg bg-[#373B82]/60 border border-[#37C9DD]/30 text-[#37C9DD] flex items-center justify-center">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-bold text-xl text-white">{title}</h3>
              <p className="text-sm text-[#B9C4D6] leading-relaxed">{description}</p>
            </div>
          ))}
        </div>

        <div
          className="rounded-lg bg-[#1C2433] border border-[#37C9DD]/25 p-5 text-xs sm:text-sm text-[#C6D1E2]"
          data-aos="fade-up"
        >
          Specific legal and privacy requirements depend on the applicable jurisdiction and
          intended use. Property owners should seek qualified professional advice and verify
          current applicable requirements before deploying surveillance equipment.
        </div>
      </div>
    </section>
  );
}
