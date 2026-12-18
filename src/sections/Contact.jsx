import { Clock, Info, Mail, MapPin, Phone } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoSecurityEnquiry from '../components/DemoSecurityEnquiry';
import { BRAND } from '../config/brand';

export default function Contact() {
  return (
    <section id="contact" className="section-pad bg-[#EDF1F7] border-b border-[#D9E1EC]">
      <div className="container-leo space-y-10">
        <SectionHeading
          eyebrow="Contact and CCTV Installation Enquiry"
          title="Let’s Discuss Your Security Requirements."
          description="Explore the static consultation layout and demonstration contact placeholders below. No information is collected or transmitted."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column — Demonstration Contact Info + Static Service Centre Placeholder */}
          <div className="lg:col-span-5 space-y-6" data-aos="fade-up">
            <div className="bg-[#111622] text-white rounded-xl border border-white/10 p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-heading font-bold text-2xl">{BRAND.name}</h3>
                <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-[#1C2433] text-[#37C9DD] border border-white/10">
                  Demo Placeholders
                </span>
              </div>

              <dl className="space-y-4 text-sm text-[#C6D1E2]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#37C9DD] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[#8A97AC]">
                      Address (Fictional Placeholder)
                    </dt>
                    <dd className="mt-0.5 text-white">{BRAND.address}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#37C9DD] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[#8A97AC]">
                      Phone (Fictional Placeholder)
                    </dt>
                    <dd className="mt-0.5 font-mono-tech text-white">{BRAND.phone}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#37C9DD] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[#8A97AC]">
                      Email (Sample Contact)
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="font-mono-tech text-[#37C9DD] hover:underline"
                      >
                        {BRAND.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#37C9DD] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[#8A97AC]">
                      Business Hours (Fictional Placeholder)
                    </dt>
                    <dd className="mt-0.5 text-white">{BRAND.hours}</dd>
                  </div>
                </div>
              </dl>

              <div className="pt-4 border-t border-white/10 flex items-start gap-2 text-xs text-[#9BA8BC]">
                <Info className="w-4 h-4 text-[#37C9DD] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  All contact details and operating hours above are fictional demonstration
                  placeholders.
                </p>
              </div>
            </div>

            {/* Static Service Centre Location Placeholder (No Live Map API) */}
            <div className="bg-white border border-[#D9E1EC] rounded-xl p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-heading font-bold text-lg text-[#202837]">
                  Service-Centre Location Placeholder
                </h4>
                <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#E8EBF9] text-[#373B82]">
                  Static Graphic
                </span>
              </div>
              <div className="relative rounded-lg border border-[#D9E1EC] bg-[#1C2433] bg-tech-grid-dark h-44 flex flex-col items-center justify-center p-4 text-center">
                <div className="w-10 h-10 rounded-full bg-[#373B82] border-2 border-[#37C9DD] flex items-center justify-center text-white mb-2">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="font-heading font-bold text-base text-white">
                  Sample Electronic Security Service Centre
                </p>
                <p className="text-xs text-[#B9C4D6] mt-0.5">Tamil Nadu, India (Illustrative)</p>
              </div>
            </div>
          </div>

          {/* Right Column — Demonstration Consultation Interface */}
          <div className="lg:col-span-7">
            <DemoSecurityEnquiry />
          </div>
        </div>
      </div>
    </section>
  );
}
