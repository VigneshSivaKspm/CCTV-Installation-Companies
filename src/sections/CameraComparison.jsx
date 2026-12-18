import SectionHeading from '../components/SectionHeading';
import TechnologyComparison from '../components/TechnologyComparison';

export default function CameraComparison() {
  return (
    <section
      id="technology-comparison"
      className="section-pad bg-[#EDF1F7] border-b border-[#D9E1EC]"
    >
      <div className="container-leo space-y-10">
        <SectionHeading
          eyebrow="Analog CCTV vs IP Camera Systems"
          title="Understand Your Security Technology Options."
          description="Neither analog nor IP architecture is universally superior; the right architecture depends on existing infrastructure, compatibility and property requirements."
        />
        <TechnologyComparison />
      </div>
    </section>
  );
}
