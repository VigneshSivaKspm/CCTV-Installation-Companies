import { Database, HardDrive, LockKeyhole, Settings2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const RECORDING_TOPICS = [
  {
    title: 'Compatible DVR Concepts',
    description:
      'Digital Video Recorders designed to encode and store streams from compatible analog cameras.',
    Icon: HardDrive,
  },
  {
    title: 'Compatible NVR Concepts',
    description:
      'Network Video Recorders built to manage packetised video from structured IP cameras.',
    Icon: Database,
  },
  {
    title: 'Local Recording-Storage & Settings',
    description:
      'Surveillance-grade local storage drives configured around equipment-specific resolution and frame rates.',
    Icon: Settings2,
  },
  {
    title: 'Access & Retention Planning',
    description:
      'Authorised role-based playback controls and privacy-conscious data-retention policies.',
    Icon: LockKeyhole,
  },
];

export default function RecordingSystems() {
  return (
    <section
      id="recording-systems"
      className="section-pad bg-[#EDF1F7] border-b border-[#D9E1EC]"
    >
      <div className="container-leo grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-6">
          <SectionHeading
            eyebrow="CCTV Recording and Storage Information"
            title="Understand the Information Behind Your Security System."
            description="Actual storage requirements depend on equipment characteristics, recording settings and appropriate retention policies."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {RECORDING_TOPICS.map(({ title, description, Icon }, idx) => (
              <div
                key={title}
                className="bg-white border border-[#D9E1EC] rounded-xl p-5 space-y-2.5"
                data-aos="fade-up"
                data-aos-delay={idx * 65}
              >
                <Icon className="w-5 h-5 text-[#373B82]" aria-hidden="true" />
                <h3 className="font-heading font-bold text-lg text-[#202837]">{title}</h3>
                <p className="text-xs sm:text-sm text-[#677486] leading-relaxed">{description}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-[#303847] bg-white border border-[#D9E1EC] rounded-lg p-4">
            Recorded footage should always be handled responsibly with authorised access controls
            and appropriate retention schedules. No recording retrieval or account access exists on
            this demonstration site.
          </p>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5" data-aos="fade-left">
          <div className="bg-white border border-[#D9E1EC] rounded-xl overflow-hidden">
            <img
              src="/images/rec-dvr.webp"
              alt="Illustrative DVR recording unit hardware"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover bg-[#1C2433]"
            />
            <div className="p-4">
              <span className="font-mono-tech text-[11px] uppercase text-[#373B82]">
                Analog Architecture
              </span>
              <h4 className="font-heading font-bold text-lg text-[#202837]">
                DVR Hardware Concept
              </h4>
            </div>
          </div>

          <div className="bg-white border border-[#D9E1EC] rounded-xl overflow-hidden">
            <img
              src="/images/rec-nvr.webp"
              alt="Illustrative NVR network recording hardware in rack"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover bg-[#1C2433]"
            />
            <div className="p-4">
              <span className="font-mono-tech text-[11px] uppercase text-[#373B82]">
                IP Network Architecture
              </span>
              <h4 className="font-heading font-bold text-lg text-[#202837]">
                NVR Hardware Concept
              </h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
