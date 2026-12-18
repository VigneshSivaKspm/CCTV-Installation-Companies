import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const MAINTENANCE_POINTS = [
  'General camera condition review',
  'Image-quality assessment',
  'Compatible recording-equipment review',
  'Equipment connection assessment',
  'Appropriate software and firmware guidance',
  'Authorised-access review',
  'Storage-system condition assessment',
  'Professional system inspection',
];

export default function Maintenance() {
  return (
    <section id="maintenance" className="section-pad bg-[#EDF1F7] border-b border-[#D9E1EC]">
      <div className="container-leo grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5" data-aos="fade-right">
          <div className="rounded-xl overflow-hidden border border-[#D9E1EC] bg-[#1C2433] shadow-sm">
            <img
              src="/images/stage-maintenance.webp"
              alt="Electronic security technician inspecting CCTV recording hardware and cabling"
              loading="lazy"
              className="w-full aspect-[4/4] object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <SectionHeading
            eyebrow="CCTV Maintenance and System Support"
            title="Keep Your Security System Properly Maintained."
            description="Preventive inspection concepts help evaluate equipment condition, optical clarity and recording readiness over time."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" data-aos="fade-up">
            {MAINTENANCE_POINTS.map((point) => (
              <div
                key={point}
                className="flex items-center gap-2.5 bg-white border border-[#D9E1EC] rounded-lg px-4 py-3 text-sm text-[#202837]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#373B82] shrink-0" aria-hidden="true" />
                <span>{point}</span>
              </div>
            ))}
          </div>

          <div
            className="flex items-start gap-2.5 rounded-lg bg-white border border-[#D9E1EC] p-4 text-xs sm:text-sm text-[#677486]"
            data-aos="fade-up"
          >
            <Info className="w-4 h-4 text-[#373B82] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              Actual maintenance depends on equipment models, installation conditions and
              manufacturer instructions.
            </p>
          </div>

          <div data-aos="fade-up">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#373B82] hover:bg-[#2C306D] text-white text-sm font-semibold transition-colors"
            >
              <span>Explore CCTV Maintenance</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
