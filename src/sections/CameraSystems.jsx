import SectionHeading from '../components/SectionHeading';
import CameraSelector from '../components/CameraSelector';

export default function CameraSystems() {
  return (
    <section
      id="camera-systems"
      className="section-pad bg-[#EDF1F7] border-b border-[#D9E1EC]"
    >
      <div className="container-leo space-y-10">
        <SectionHeading
          eyebrow="CCTV Camera Systems Showcase"
          title="Different Cameras. Different Security Requirements."
          description="Select any camera category below to inspect its form factor, general application context and professional site-assessment considerations."
        />
        <CameraSelector />
      </div>
    </section>
  );
}
