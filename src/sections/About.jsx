import { Eye, Target } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

export default function About() {
  return (
    <section id="about" className="section-pad bg-[#F8FAFD] border-b border-[#D9E1EC]">
      <div className="container-leo grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-6">
          <SectionHeading
            eyebrow="About LEO CCTV & Security"
            title="Professional Security Begins with Thoughtful Planning."
          />

          <div className="space-y-4 text-sm sm:text-base text-[#303847] leading-relaxed" data-aos="fade-up">
            <p>
              <strong>LEO CCTV &amp; Security</strong> represents a contemporary electronic
              security solutions company concept focused on professionally planned CCTV systems,
              suitable equipment selection and responsible security practices.
            </p>
            <p>
              Our demonstration portfolio brings together residential and commercial camera
              installation, recording-system information, access-control concepts and ongoing
              maintenance considerations.
            </p>
            <p>
              Designed around clear communication, privacy awareness and professional security
              planning, LEO CCTV &amp; Security showcases how modern security systems may support
              legitimate property protection objectives.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2" data-aos="fade-up">
            <div className="bg-white border border-[#D9E1EC] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#373B82] font-mono-tech text-xs uppercase tracking-wider">
                <Target className="w-4 h-4" aria-hidden="true" />
                <span>Mission</span>
              </div>
              <p className="text-sm text-[#677486] leading-relaxed">
                To demonstrate professional electronic security solutions centred on thoughtful
                system planning, clear information and responsible surveillance practices.
              </p>
            </div>

            <div className="bg-white border border-[#D9E1EC] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#373B82] font-mono-tech text-xs uppercase tracking-wider">
                <Eye className="w-4 h-4" aria-hidden="true" />
                <span>Vision</span>
              </div>
              <p className="text-sm text-[#677486] leading-relaxed">
                To represent a modern security solutions destination where technology, professional
                service and privacy awareness come together.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4" data-aos="fade-left">
          <div className="rounded-xl overflow-hidden border border-[#D9E1EC] bg-[#1C2433] sm:col-span-2">
            <img
              src="/images/hero-dome-entrance.webp"
              alt="Contemporary building architecture equipped with visible security camera hardware"
              loading="lazy"
              className="w-full aspect-[16/9] object-cover"
            />
          </div>
          <div className="rounded-xl overflow-hidden border border-[#D9E1EC] bg-[#1C2433]">
            <img
              src="/images/technician-install.webp"
              alt="Professional technician installing electronic security equipment"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
          <div className="rounded-xl overflow-hidden border border-[#D9E1EC] bg-[#1C2433]">
            <img
              src="/images/cam-turret.webp"
              alt="Modern compact turret security camera hardware concept"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
